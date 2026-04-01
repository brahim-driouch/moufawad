import Link from "next/link"
import { getTranslations } from "next-intl/server"

export const Footer = async ({isAr}: {isAr: boolean})=>{

    const t = await getTranslations('Footer')

    return (   <footer className="bg-[#111] text-white pt-14 pb-8 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#1D4E89] flex items-center justify-center">
                  <span className="text-white text-[13px] font-bold">{isAr ? 'م' : 'M'}</span>
                </div>
                <span className="font-semibold">{isAr ? 'مفوّضي' : 'Moubassiri'}</span>
              </div>
              <p className="text-white/45 text-[13px] leading-relaxed">
                {t('tagline')}
              </p>
            </div>

            {/* Useful links */}
            <div>
              <h4 className="text-[13px] font-semibold text-white/70 mb-4">{t('links.title')}</h4>
              <ul className="space-y-2.5 text-[13px] text-white/45">
                <li><a href="#" className="hover:text-white transition-colors">{t('links.search')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('links.forCommissioners')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('links.about')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('links.contact')}</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-[13px] font-semibold text-white/70 mb-4">{t('legal.title')}</h4>
              <ul className="space-y-2.5 text-[13px] text-white/45">
                <li><a href="#" className="hover:text-white transition-colors">{t('legal.privacy')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('legal.terms')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('legal.cookies')}</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-white/35 text-[12.5px]">
{t('copyright', { year: new Date().getFullYear() })}
            </p>
            <div className="flex items-center gap-5">
              {/* Language switcher */}
              <Link href="/" locale="fr" className="text-white/35 hover:text-white text-[12.5px] transition-colors">
                Français
              </Link>
              <Link href="/" locale="ar" className="text-white/35 hover:text-white text-[12.5px] transition-colors">
                العربية
              </Link>
            </div>
          </div>
        </div>
      </footer>)
}