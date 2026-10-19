// Shipping rules shared by the cart and the checkout API, amounts in cents.
// Free within the Netherlands, a flat fee elsewhere, free everywhere from the threshold up.

// EU member states + Türkiye
export const SHIPPING_COUNTRIES = [
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
    'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'TR',
] as const;

export type ShippingCountry = (typeof SHIPPING_COUNTRIES)[number];

export const FREE_SHIPPING_COUNTRY: ShippingCountry = 'NL';
export const FREE_SHIPPING_THRESHOLD = 7500;
export const SHIPPING_FEE = 1000;

export const isShippingCountry = (value: unknown): value is ShippingCountry =>
    SHIPPING_COUNTRIES.some((code) => code === value);

export const getShippingCost = (country: ShippingCountry, subtotal: number) =>
    country === FREE_SHIPPING_COUNTRY || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
