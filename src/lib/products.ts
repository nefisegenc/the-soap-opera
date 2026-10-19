// Product catalog shared by the storefront and the checkout API.
// Prices live here (in cents) so the server never trusts a price sent from the browser.
export type VolumePrice = { minQuantity: number; unitAmount: number };

export type Product = {
    id: string;
    name: string;
    unitAmount: number;
    // Lower unit prices for larger quantities, in ascending minQuantity order
    volumePrices: VolumePrice[];
    weight: string;
    images: string[];
};

export const CURRENCY = 'eur';
export const MAX_QUANTITY = 10;

export const QUIET_RITUAL: Product = {
    id: 'quiet-ritual',
    name: 'Quiet Ritual',
    unitAmount: 895,
    volumePrices: [
        { minQuantity: 4, unitAmount: 795 },
        { minQuantity: 6, unitAmount: 745 },
    ],
    weight: '150 g',
    images: [
        '/assets/quiet-ritual-1.jpg',
        '/assets/quiet-ritual-2.jpg',
        '/assets/quiet-ritual-3.jpg',
        '/assets/quiet-ritual-4.jpg',
        '/assets/quiet-ritual-5.jpg',
    ],
};

export const PRODUCTS: Product[] = [QUIET_RITUAL];

export const getProduct = (id: string) => PRODUCTS.find((product) => product.id === id);

export const getUnitAmount = (product: Product, quantity: number) =>
    product.volumePrices.reduce((amount, tier) => (quantity >= tier.minQuantity ? tier.unitAmount : amount), product.unitAmount);

// The next cheaper tier, to nudge the shopper towards it
export const getNextVolumePrice = (product: Product, quantity: number) =>
    product.volumePrices.find((tier) => quantity < tier.minQuantity && tier.minQuantity <= MAX_QUANTITY);
