'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { localePath } from '@/lib/i18n';

const Footer = () => {
    const { language, t } = useLanguage();

    return (
        <footer id="contact" className="bg-olive text-foam py-16">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h3 className="font-heading text-2xl mb-4">The Soap Opera</h3>
                        <p className="font-body text-foam/90 max-w-md leading-relaxed">
                            {t.footer.brand_description}
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-heading text-sm uppercase tracking-widest mb-6">{t.footer.explore}</h4>
                        <ul className="space-y-3">
                            <li><Link href={localePath(language, '/#products')} className="text-foam/90 hover:text-foam transition-colors text-sm">{t.footer.products}</Link></li>
                            <li><Link href={localePath(language, '/#about')} className="text-foam/90 hover:text-foam transition-colors text-sm">{t.footer.about}</Link></li>
                            <li><Link href={localePath(language, '/#sustainability')} className="text-foam/90 hover:text-foam transition-colors text-sm">{t.footer.sustainability}</Link></li>
                            <li><Link href={localePath(language, '/#ritual')} className="text-foam/90 hover:text-foam transition-colors text-sm">{t.footer.ritual}</Link></li>
                            <li><Link href={localePath(language, '/#blog')} className="text-foam/90 hover:text-foam transition-colors text-sm">{t.footer.blog}</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-sm uppercase tracking-widest mb-6">{t.footer.contact}</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="mailto:info@thesoapopera.co" className="flex items-center gap-3 text-foam/90 hover:text-foam transition-colors text-sm group">
                                    <Mail className="w-4 h-4" />
                                    <span>info@thesoapopera.co</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://instagram.com/thesoapopera.co" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foam/90 hover:text-foam transition-colors text-sm group">
                                    <Instagram className="w-4 h-4" />
                                    <span>@thesoapopera.co</span>
                                </a>
                            </li>
                            <li>
                                <a href="https://linkedin.com/company/thesoapopera/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foam/90 hover:text-foam transition-colors text-sm group">
                                    <Linkedin className="w-4 h-4" />
                                    <span>The Soap Opera</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-foam/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-foam/90 text-xs">
                        {t.footer.copyright}
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-2">
                        <Link href={localePath(language, '/privacy')} className="text-foam/90 hover:text-foam text-xs transition-colors">
                            {t.footer.privacy}
                        </Link>
                        <Link href={localePath(language, '/cookies')} className="text-foam/90 hover:text-foam text-xs transition-colors">
                            {t.footer.cookies}
                        </Link>
                        <Link href={localePath(language, '/kvkk')} className="text-foam/90 hover:text-foam text-xs transition-colors">
                            {t.footer.kvkk}
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
