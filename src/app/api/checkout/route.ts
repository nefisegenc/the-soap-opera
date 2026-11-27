import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { CURRENCY, MAX_QUANTITY, getProduct, getUnitAmount } from '@/lib/products';
import { getShippingCost, isShippingCountry } from '@/lib/shipping';
import * as translations from '@/locales';
import { DEFAULT_LANGUAGE } from '@/lib/i18n';

// Site languages; Stripe Checkout opens in the same language
const CHECKOUT_LOCALES = ['tr', 'en', 'nl', 'de', 'fr', 'es', 'it'] as const;

type CheckoutRequest = {
    items?: { id?: unknown; quantity?: unknown }[];
    locale?: unknown;
    country?: unknown;
};

export async function POST(request: Request) {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey) {
        return NextResponse.json({ error: 'Checkout is not configured' }, { status: 503 });
    }

    let body: CheckoutRequest;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    // The cart picks the destination up front so the shipping fee shown there is the one charged
    if (!isShippingCountry(body.country)) {
        return NextResponse.json({ error: 'Invalid country' }, { status: 400 });
    }
    const country = body.country;
    const locale = CHECKOUT_LOCALES.find((code) => code === body.locale);
    const t = translations[locale ?? 'en'];

    const origin = new URL(request.url).origin;
    let subtotal = 0;
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    // Prices always come from the catalog, never from the request
    for (const item of Array.isArray(body.items) ? body.items.slice(0, 20) : []) {
        const product = typeof item?.id === 'string' ? getProduct(item.id) : undefined;
        const quantity = Number(item?.quantity);
        if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
            return NextResponse.json({ error: 'Invalid cart' }, { status: 400 });
        }
        const unitAmount = getUnitAmount(product, quantity);
        subtotal += unitAmount * quantity;
        lineItems.push({
            quantity,
            price_data: {
                currency: CURRENCY,
                unit_amount: unitAmount,
                product_data: {
                    name: product.name,
                    description: product.weight,
                    images: [new URL(product.images[0], origin).toString()],
                },
            },
        });
    }

    if (lineItems.length === 0) {
        return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const shippingCost = getShippingCost(country, subtotal);

    try {
        const stripe = new Stripe(secretKey);
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            line_items: lineItems,
            locale: locale ?? 'auto',
            shipping_address_collection: { allowed_countries: [country] },
            shipping_options: [
                {
                    shipping_rate_data: {
                        type: 'fixed_amount',
                        fixed_amount: { amount: shippingCost, currency: CURRENCY },
                        display_name: shippingCost === 0 ? t.cart.shipping_free : t.cart.shipping_standard,
                    },
                },
            ],
            phone_number_collection: { enabled: true },
            // Discount codes (e.g. from printed cards) are Stripe promotion codes, entered on the payment page
            allow_promotion_codes: true,
            // Back to the site in the shopper's language
            success_url: `${origin}/${locale ?? DEFAULT_LANGUAGE}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/${locale ?? DEFAULT_LANGUAGE}#products`,
        });
        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('Stripe checkout session could not be created', error);
        return NextResponse.json({ error: 'Checkout failed' }, { status: 502 });
    }
}
