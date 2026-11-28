import crypto from 'node:crypto';
import { Buffer } from 'node:buffer';
import process from 'node:process';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  GEM_PACKS,
  PROMO_CODES,
  SUBSCRIPTION_PLANS,
} from '../src/data/pricing.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(express.json({ limit: '64kb' }));
app.use(express.urlencoded({ extended: true, limit: '64kb' }));

// Origin-checked CORS headers (avoids wildcard CORS on authenticated endpoints)
app.use((req, res, next) => {
  const origin = req.headers.origin;
  const configuredAppUrl = process.env.APP_URL;
  if (
    origin &&
    (!configuredAppUrl ||
      origin === configuredAppUrl ||
      origin.startsWith('http://localhost:') ||
      origin.startsWith('http://127.0.0.1:'))
  ) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

// Optional Supabase Admin client (using server-only SUPABASE_SERVICE_ROLE_KEY)
const supabaseUrl =
  process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || '';
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabaseAdmin: SupabaseClient | null =
  supabaseUrl && supabaseServiceRoleKey
    ? createClient(supabaseUrl, supabaseServiceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

export interface PaymentOrderRecord {
  id: string;
  user_id: string | null;
  item_type: 'subscription' | 'gems';
  item_id: string;
  billing_cycle: 'monthly' | 'yearly' | null;
  provider: string;
  amount_uzs: number;
  amount_usd: number;
  gems_to_grant: number;
  status: 'pending' | 'paid' | 'cancelled';
  external_tx_id: string | null;
  created_at: string;
  payme_create_time?: number;
  payme_perform_time?: number;
  payme_cancel_time?: number;
  payme_reason?: number | null;
}

// In-memory order store fallback when Supabase Service Role is not configured
const memoryOrders = new Map<string, PaymentOrderRecord>();

const VALID_PROVIDERS = new Set([
  'click',
  'payme',
  'uzum',
  'stripe',
  'visa_mc',
  'uzcard_humo',
]);

/**
 * Resolves authoritative server-side pricing for any subscription plan or gem pack.
 * Never trusts client-supplied amounts.
 */
export function resolveServerCatalogItem(
  itemId: string,
  billingCycle?: string,
  promoCode?: string
): {
  itemType: 'subscription' | 'gems';
  itemId: string;
  billingCycle: 'monthly' | 'yearly' | null;
  amountUzs: number;
  amountUsd: number;
  gemsToGrant: number;
  title: string;
} | null {
  const plan = SUBSCRIPTION_PLANS.find(
    (p: { id: string }) => p.id === itemId && p.id !== 'free'
  );
  if (plan) {
    const cycle: 'monthly' | 'yearly' =
      billingCycle === 'monthly' ? 'monthly' : 'yearly';
    const baseUzs =
      cycle === 'yearly' ? plan.yearlyTotalUzs : plan.monthlyUzs;
    const baseUsd =
      cycle === 'yearly' ? plan.yearlyTotalUsd : plan.monthlyUsd;

    const cleanPromo = promoCode ? String(promoCode).trim().toUpperCase() : '';
    const promo =
      cleanPromo && Object.prototype.hasOwnProperty.call(PROMO_CODES, cleanPromo)
        ? (PROMO_CODES as Record<string, { discountPercent: number }>)[cleanPromo]
        : null;
    const discountRate = promo ? promo.discountPercent / 100 : 0;

    const amountUzs = Math.max(0, Math.round(baseUzs * (1 - discountRate)));
    const amountUsd = Math.max(
      0,
      Number((baseUsd * (1 - discountRate)).toFixed(2))
    );

    return {
      itemType: 'subscription',
      itemId: plan.id,
      billingCycle: cycle,
      amountUzs,
      amountUsd,
      gemsToGrant: plan.id === 'family' ? 300 : 150,
      title: `${plan.name} (${cycle === 'yearly' ? 'Yillik' : 'Oylik'})`,
    };
  }

  const gemPack = GEM_PACKS.find((g: { id: string }) => g.id === itemId);
  if (gemPack) {
    return {
      itemType: 'gems',
      itemId: gemPack.id,
      billingCycle: null,
      amountUzs: gemPack.priceUzs,
      amountUsd: gemPack.priceUsd,
      gemsToGrant: gemPack.gems + (gemPack.bonus || 0),
      title: `${gemPack.title} (+${gemPack.gems + (gemPack.bonus || 0)} olmos)`,
    };
  }

  return null;
}

async function getOrderById(orderId: string): Promise<PaymentOrderRecord | null> {
  const mem = memoryOrders.get(orderId);
  if (mem) return mem;

  if (supabaseAdmin) {
    const { data, error } = await supabaseAdmin
      .from('payment_orders')
      .select('*')
      .eq('id', orderId)
      .maybeSingle();

    if (!error && data) {
      const resolved = resolveServerCatalogItem(
        data.item_id,
        data.billing_cycle || undefined
      );
      const record: PaymentOrderRecord = {
        id: data.id,
        user_id: data.user_id,
        item_type: data.item_type,
        item_id: data.item_id,
        billing_cycle: data.billing_cycle,
        provider: data.provider,
        amount_uzs: data.amount_uzs,
        amount_usd: resolved?.amountUsd ?? 0,
        gems_to_grant: resolved?.gemsToGrant ?? 0,
        status: data.status,
        external_tx_id: data.external_tx_id,
        created_at: data.created_at,
      };
      memoryOrders.set(orderId, record);
      return record;
    }
  }
  return null;
}

async function fulfillPaidOrder(
  order: PaymentOrderRecord,
  externalTxId: string
): Promise<void> {
  const alreadyPaid = order.status === 'paid';
  order.status = 'paid';
  order.external_tx_id = externalTxId;
  memoryOrders.set(order.id, order);

  if (!supabaseAdmin || alreadyPaid) return;

  await supabaseAdmin
    .from('payment_orders')
    .update({
      status: 'paid',
      external_tx_id: externalTxId,
    })
    .eq('id', order.id);

  if (!order.user_id) return;

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('gems, is_super, hearts')
    .eq('id', order.user_id)
    .maybeSingle();

  const currentGems = Number(profile?.gems ?? 500);
  const nextGems = currentGems + (order.gems_to_grant || 0);

  if (order.item_type === 'subscription') {
    await supabaseAdmin
      .from('profiles')
      .update({
        is_super: true,
        hearts: 5,
        last_heart_lost_at: null,
        gems: nextGems,
        updated_at: new Date().toISOString(),
      })
      .eq('id', order.user_id);
  } else if (order.item_type === 'gems') {
    await supabaseAdmin
      .from('profiles')
      .update({
        gems: nextGems,
        updated_at: new Date().toISOString(),
      })
      .eq('id', order.user_id);
  }
}

async function markOrderCancelled(
  order: PaymentOrderRecord,
  externalTxId: string
): Promise<void> {
  order.status = 'cancelled';
  order.external_tx_id = externalTxId;
  memoryOrders.set(order.id, order);

  if (supabaseAdmin) {
    await supabaseAdmin
      .from('payment_orders')
      .update({
        status: 'cancelled',
        external_tx_id: externalTxId,
      })
      .eq('id', order.id);
  }
}

function timingSafeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// ============================================================================
// 1. CREATE CHECKOUT ENDPOINT
// ============================================================================
app.post('/api/payments/create-checkout', async (req: Request, res: Response) => {
  try {
    const { itemId, billingCycle, provider = 'click', promoCode, userId } =
      req.body || {};

    if (!itemId || typeof itemId !== 'string') {
      res.status(400).json({ error: 'Invalid itemId' });
      return;
    }

    const normalizedProvider = String(provider).toLowerCase();
    if (!VALID_PROVIDERS.has(normalizedProvider)) {
      res.status(400).json({ error: 'Unsupported payment provider' });
      return;
    }

    const catalogItem = resolveServerCatalogItem(itemId, billingCycle, promoCode);
    if (!catalogItem) {
      res.status(400).json({
        error:
          'Unknown itemId. Expected one of: super, family, gems-250, gems-750, gems-2000',
      });
      return;
    }

    let orderId = crypto.randomUUID();
    const validUuid =
      typeof userId === 'string' &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        userId
      )
        ? userId
        : null;

    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('payment_orders')
        .insert({
          user_id: validUuid,
          item_type: catalogItem.itemType,
          item_id: catalogItem.itemId,
          billing_cycle: catalogItem.billingCycle,
          provider: normalizedProvider,
          amount_uzs: catalogItem.amountUzs,
          status: 'pending',
        })
        .select('id')
        .single();

      if (!error && data?.id) {
        orderId = data.id;
      }
    }

    const orderRecord: PaymentOrderRecord = {
      id: orderId,
      user_id: validUuid,
      item_type: catalogItem.itemType,
      item_id: catalogItem.itemId,
      billing_cycle: catalogItem.billingCycle,
      provider: normalizedProvider,
      amount_uzs: catalogItem.amountUzs,
      amount_usd: catalogItem.amountUsd,
      gems_to_grant: catalogItem.gemsToGrant,
      status: 'pending',
      external_tx_id: null,
      created_at: new Date().toISOString(),
    };
    memoryOrders.set(orderId, orderRecord);

    const amountUzs = catalogItem.amountUzs;

    // 1. Payme Live Redirect URL
    if (normalizedProvider === 'payme' && process.env.PAYME_MERCHANT_ID) {
      const paymeParams = `m=${process.env.PAYME_MERCHANT_ID};ac.order_id=${orderId};a=${amountUzs * 100}`;
      const encoded = Buffer.from(paymeParams, 'utf8').toString('base64');
      const checkoutUrl = `https://checkout.paycom.uz/${encoded}`;
      res.json({ mode: 'live', orderId, amountUzs, checkoutUrl });
      return;
    }

    // 2. Click Up Live Redirect URL
    if (
      normalizedProvider === 'click' &&
      process.env.CLICK_SERVICE_ID &&
      process.env.CLICK_MERCHANT_ID
    ) {
      const params = new URLSearchParams({
        service_id: process.env.CLICK_SERVICE_ID,
        merchant_id: process.env.CLICK_MERCHANT_ID,
        amount: String(amountUzs),
        transaction_param: orderId,
      });
      const checkoutUrl = `https://my.click.uz/services/pay?${params.toString()}`;
      res.json({ mode: 'live', orderId, amountUzs, checkoutUrl });
      return;
    }

    // 3. Uzum Pay Live Redirect URL
    if (normalizedProvider === 'uzum' && process.env.UZUM_SERVICE_ID) {
      const params = new URLSearchParams({
        serviceId: process.env.UZUM_SERVICE_ID,
        orderId,
        amount: String(amountUzs * 100),
      });
      const checkoutUrl = `https://www.apelsin.uz/open-service?${params.toString()}`;
      res.json({ mode: 'live', orderId, amountUzs, checkoutUrl });
      return;
    }

    // 4. Stripe Live Checkout Session URL (for Stripe / Visa / Mastercard)
    if (
      (normalizedProvider === 'stripe' || normalizedProvider === 'visa_mc') &&
      process.env.STRIPE_SECRET_KEY
    ) {
      const appUrl = process.env.APP_URL || 'http://localhost:3000';
      const unitAmountCents = Math.max(50, Math.round(catalogItem.amountUsd * 100));
      const body = new URLSearchParams({
        mode: 'payment',
        success_url: `${appUrl}/?payment=success&order_id=${encodeURIComponent(orderId)}`,
        cancel_url: `${appUrl}/?payment=cancelled&order_id=${encodeURIComponent(orderId)}`,
        'line_items[0][price_data][currency]': 'usd',
        'line_items[0][price_data][unit_amount]': String(unitAmountCents),
        'line_items[0][price_data][product_data][name]': catalogItem.title,
        'line_items[0][quantity]': '1',
        'metadata[order_id]': orderId,
      });

      const stripeRes = await fetch(
        'https://api.stripe.com/v1/checkout/sessions',
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: body.toString(),
        }
      );

      if (stripeRes.ok) {
        const sessionData = (await stripeRes.json()) as {
          id?: string;
          url?: string;
        };
        if (sessionData.url) {
          res.json({
            mode: 'live',
            orderId,
            amountUzs,
            checkoutUrl: sessionData.url,
          });
          return;
        }
      }
    }

    // Automatic Sandbox fallback when merchant env vars are not configured
    res.json({
      mode: 'sandbox',
      orderId,
      amountUzs,
    });
  } catch (err) {
    console.error('[payments/create-checkout] Error:', err);
    res.status(500).json({ error: 'Failed to create payment checkout' });
  }
});

// ============================================================================
// 2. PAYME MERCHANT API JSON-RPC WEBHOOK
// ============================================================================
app.post('/api/webhooks/payme', async (req: Request, res: Response) => {
  const { id: rpcId = null, method, params = {} } = req.body || {};

  const paymeSecret = process.env.PAYME_SECRET_KEY || '';
  const authHeader = req.headers.authorization || '';

  if (!paymeSecret || !authHeader.startsWith('Basic ')) {
    res.status(200).json({
      id: rpcId,
      error: {
        code: -32504,
        message: {
          uz: 'Avtorizatsiya xatosi',
          ru: 'Недостаточно привилегий',
          en: 'Insufficient privileges',
        },
      },
    });
    return;
  }

  const decodedCreds = Buffer.from(
    authHeader.slice('Basic '.length).trim(),
    'base64'
  ).toString('utf8');
  const colonIdx = decodedCreds.indexOf(':');
  const providedKey =
    colonIdx >= 0 ? decodedCreds.slice(colonIdx + 1) : decodedCreds;

  if (!timingSafeCompare(providedKey, paymeSecret)) {
    res.status(200).json({
      id: rpcId,
      error: {
        code: -32504,
        message: {
          uz: 'Avtorizatsiya xatosi',
          ru: 'Недостаточно привилегий',
          en: 'Insufficient privileges',
        },
      },
    });
    return;
  }

  try {
    if (method === 'CheckPerformTransaction') {
      const orderId = params?.account?.order_id;
      const amountTiyin = Number(params?.amount || 0);
      const order = orderId ? await getOrderById(String(orderId)) : null;

      if (!order) {
        res.json({
          id: rpcId,
          error: {
            code: -31050,
            message: {
              uz: 'Buyurtma topilmadi',
              ru: 'Заказ не найден',
              en: 'Order not found',
            },
          },
        });
        return;
      }

      if (order.amount_uzs * 100 !== amountTiyin) {
        res.json({
          id: rpcId,
          error: {
            code: -31001,
            message: {
              uz: "Noto'g'ri summa",
              ru: 'Неверная сумма',
              en: 'Incorrect amount',
            },
          },
        });
        return;
      }

      res.json({
        id: rpcId,
        result: { allow: true },
      });
      return;
    }

    if (method === 'CreateTransaction') {
      const orderId = params?.account?.order_id;
      const txId = String(params?.id || '');
      const amountTiyin = Number(params?.amount || 0);
      const order = orderId ? await getOrderById(String(orderId)) : null;

      if (!order) {
        res.json({
          id: rpcId,
          error: {
            code: -31050,
            message: {
              uz: 'Buyurtma topilmadi',
              ru: 'Заказ не найден',
              en: 'Order not found',
            },
          },
        });
        return;
      }

      if (order.amount_uzs * 100 !== amountTiyin) {
        res.json({
          id: rpcId,
          error: {
            code: -31001,
            message: {
              uz: "Noto'g'ri summa",
              ru: 'Неверная сумма',
              en: 'Incorrect amount',
            },
          },
        });
        return;
      }

      order.external_tx_id = txId;
      order.payme_create_time = order.payme_create_time || Date.now();
      memoryOrders.set(order.id, order);

      res.json({
        id: rpcId,
        result: {
          create_time: order.payme_create_time,
          transaction: order.id,
          state: 1,
        },
      });
      return;
    }

    if (method === 'PerformTransaction') {
      const txId = String(params?.id || '');
      let targetOrder: PaymentOrderRecord | null = null;
      for (const ord of memoryOrders.values()) {
        if (ord.external_tx_id === txId || ord.id === txId) {
          targetOrder = ord;
          break;
        }
      }

      if (!targetOrder && supabaseAdmin) {
        const { data } = await supabaseAdmin
          .from('payment_orders')
          .select('*')
          .eq('external_tx_id', txId)
          .maybeSingle();
        if (data?.id) {
          targetOrder = await getOrderById(data.id);
        }
      }

      if (!targetOrder) {
        res.json({
          id: rpcId,
          error: {
            code: -31003,
            message: {
              uz: 'Tranzaksiya topilmadi',
              ru: 'Транзакция не найдена',
              en: 'Transaction not found',
            },
          },
        });
        return;
      }

      await fulfillPaidOrder(targetOrder, txId);
      targetOrder.payme_perform_time =
        targetOrder.payme_perform_time || Date.now();

      res.json({
        id: rpcId,
        result: {
          transaction: targetOrder.id,
          perform_time: targetOrder.payme_perform_time,
          state: 2,
        },
      });
      return;
    }

    if (method === 'CancelTransaction') {
      const txId = String(params?.id || '');
      const reason = Number(params?.reason ?? 1);
      let targetOrder: PaymentOrderRecord | null = null;
      for (const ord of memoryOrders.values()) {
        if (ord.external_tx_id === txId || ord.id === txId) {
          targetOrder = ord;
          break;
        }
      }

      if (!targetOrder) {
        res.json({
          id: rpcId,
          error: {
            code: -31003,
            message: {
              uz: 'Tranzaksiya topilmadi',
              ru: 'Транзакция не найдена',
              en: 'Transaction not found',
            },
          },
        });
        return;
      }

      const wasPaid = targetOrder.status === 'paid';
      await markOrderCancelled(targetOrder, txId);
      targetOrder.payme_cancel_time =
        targetOrder.payme_cancel_time || Date.now();
      targetOrder.payme_reason = reason;

      res.json({
        id: rpcId,
        result: {
          transaction: targetOrder.id,
          cancel_time: targetOrder.payme_cancel_time,
          state: wasPaid ? -2 : -1,
        },
      });
      return;
    }

    res.json({
      id: rpcId,
      error: {
        code: -32601,
        message: {
          uz: 'Metod topilmadi',
          ru: 'Метод не найден',
          en: 'Method not found',
        },
      },
    });
  } catch (err) {
    console.error('[webhooks/payme] Error:', err);
    res.json({
      id: rpcId,
      error: {
        code: -32400,
        message: {
          uz: 'Tizim xatosi',
          ru: 'Системная ошибка',
          en: 'System error',
        },
      },
    });
  }
});

// ============================================================================
// 3. CLICK PREPARE (action=0) & COMPLETE (action=1) WEBHOOK
// ============================================================================
app.post('/api/webhooks/click', async (req: Request, res: Response) => {
  try {
    const {
      click_trans_id = '',
      service_id = '',
      merchant_trans_id = '',
      merchant_prepare_id = '',
      amount = '',
      action = '',
      error: clickError = '0',
      sign_time = '',
      sign_string = '',
    } = req.body || {};

    const clickSecret = process.env.CLICK_SECRET_KEY || '';
    if (!clickSecret || !sign_string) {
      res.json({
        error: -1,
        error_note: 'SIGN CHECK FAILED',
      });
      return;
    }

    const actionNum = Number(action);
    const payloadToHash =
      actionNum === 1
        ? `${click_trans_id}${service_id}${clickSecret}${merchant_trans_id}${merchant_prepare_id}${amount}${action}${sign_time}`
        : `${click_trans_id}${service_id}${clickSecret}${merchant_trans_id}${amount}${action}${sign_time}`;

    const expectedSign = crypto
      .createHash('md5')
      .update(payloadToHash)
      .digest('hex');

    if (
      !timingSafeCompare(
        expectedSign.toLowerCase(),
        String(sign_string).toLowerCase()
      )
    ) {
      res.json({
        error: -1,
        error_note: 'SIGN CHECK FAILED',
      });
      return;
    }

    const order = await getOrderById(String(merchant_trans_id));
    if (!order) {
      res.json({
        error: -5,
        error_note: 'Order does not exist',
      });
      return;
    }

    if (Math.round(Number(amount)) !== order.amount_uzs) {
      res.json({
        error: -2,
        error_note: 'Incorrect parameter amount',
      });
      return;
    }

    if (order.status === 'paid') {
      res.json({
        error: -4,
        error_note: 'Already paid',
      });
      return;
    }

    // action = 0 -> Prepare
    if (actionNum === 0) {
      order.external_tx_id = String(click_trans_id);
      memoryOrders.set(order.id, order);
      res.json({
        click_trans_id,
        merchant_trans_id: order.id,
        merchant_prepare_id: order.id,
        error: 0,
        error_note: 'Success',
      });
      return;
    }

    // action = 1 -> Complete
    if (actionNum === 1) {
      if (Number(clickError) < 0) {
        await markOrderCancelled(order, String(click_trans_id));
        res.json({
          click_trans_id,
          merchant_trans_id: order.id,
          merchant_confirm_id: order.id,
          error: -9,
          error_note: 'Transaction cancelled',
        });
        return;
      }

      await fulfillPaidOrder(order, String(click_trans_id));
      res.json({
        click_trans_id,
        merchant_trans_id: order.id,
        merchant_confirm_id: order.id,
        error: 0,
        error_note: 'Success',
      });
      return;
    }

    res.json({
      error: -3,
      error_note: 'Action not found',
    });
  } catch (err) {
    console.error('[webhooks/click] Error:', err);
    res.json({
      error: -8,
      error_note: 'Error in request from click',
    });
  }
});

// Start standalone Express server when executed directly via `npm run server`
const isMainModule =
  typeof process.argv[1] === 'string' &&
  (process.argv[1].endsWith('server/index.ts') ||
    process.argv[1].endsWith('server\\index.ts'));

if (isMainModule) {
  app.listen(PORT, () => {
    console.log(
      `[LingoUz Payment Server] Listening on http://localhost:${PORT}`
    );
  });
}

export default app;
