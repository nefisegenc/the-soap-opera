'use client';

import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import CartDrawer from '@/components/CartDrawer';
import type { Language } from '@/lib/i18n';

export default function Providers({ language, children }: { language: Language; children: React.ReactNode }) {
    return (
        <LanguageProvider language={language}>
            <CartProvider>
                {children}
                <CartDrawer />
            </CartProvider>
        </LanguageProvider>
    );
}
