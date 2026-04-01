import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { useTranslations } from "next-intl";

type NavbarProps = {
    isAr: boolean;
}
export const Navbar = ({isAr}: NavbarProps)=>{
    const t = useTranslations('HomePage');
    return (
              <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#E5E3DC]">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#1D4E89] flex items-center justify-center">
              <span className="text-white text-[13px] font-bold">{isAr ? 'م' : 'M'}</span>
            </div>
            <span className="font-semibold text-[15px]">
              {isAr ? 'مفوّضي' : 'Moubassiri'}
            </span>
          </div>

          {/* Center links */}
          <div className="hidden md:flex items-center gap-7 text-[13.5px] text-[#666]">
            <a href="#how" className="hover:text-[#1C1C1A] transition-colors">
              {isAr ? 'كيف يعمل' : 'Comment ça marche'}
            </a>
            <a href="#features" className="hover:text-[#1C1C1A] transition-colors">
              {t('nav.search')}
            </a>
            <a href="#cta" className="hover:text-[#1C1C1A] transition-colors">
              {t('nav.forCommissioners')}
            </a>
          </div>

          {/* Auth */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block text-[13.5px] text-[#555] hover:text-[#1C1C1A] transition-colors">
              {t('nav.login')}
            </Link>
            <Link
              href="/register"
              className="bg-[#1D4E89] text-white text-[13px] font-medium px-4 py-2 rounded-lg hover:bg-[#163d6e] transition-colors"
            >
              {t('nav.register')}
            </Link>
          </div>
        </div>
      </nav>
    )
}