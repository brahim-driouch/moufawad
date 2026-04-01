import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Navbar } from './components/Navbar';
import { getLocale, getTranslations } from 'next-intl/server';
import { Footer } from './components/Footer';
import { CommissionerCta } from './components/commissione-cta';
import { Features } from './components/Features';
import { IconPin, IconSearch } from '@/utils/icons';
import { HowItWorks } from './components/how-it-works';

const citiesFr = ['Casablanca', 'Rabat', 'Marrakech', 'Agadir', 'Fès', 'Tanger'];
const citiesAr = ['الدار البيضاء', 'الرباط', 'مراكش', 'أكادير', 'فاس', 'طنجة'];

// ── Page Component ────────────────────────────────────────────────────────────

export default async function HomePage() {
  const t = await getTranslations('HomePage');
  const locale = await  getLocale();
  const isAr = locale === 'ar';
  const cities = isAr ? citiesAr : citiesFr;



  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      lang={locale}
      className="min-h-screen bg-[#F7F6F2] text-[#1C1C1A]"
      style={{ fontFamily: isAr ? "'Noto Naskh Arabic', serif" : "'DM Sans', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Serif+Display:ital@0;1&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap');
        .serif { font-family: 'DM Serif Display', serif; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0%,100% { opacity:.3; } 50% { opacity:.6; } }
        .fade-up { animation: fadeUp .7s cubic-bezier(.22,1,.36,1) both; }
        .d1 { animation-delay:.05s; } .d2 { animation-delay:.15s; }
        .d3 { animation-delay:.25s; } .d4 { animation-delay:.35s; }
        .d5 { animation-delay:.45s; }
        .feature-card:hover .feat-icon { background: #1D4E89; color: white; }
        .feature-card:hover { border-color: rgba(29,78,137,.25); box-shadow: 0 8px 32px rgba(29,78,137,.08); }
        .city-pill:hover { border-color: #1D4E89; color: #1D4E89; background: rgba(29,78,137,.04); }
        .search-btn:hover { background: #163d6e; }
        .cta-btn:hover { background: #b8963f; }
        input::placeholder { color: #BBB; }
      `}</style>

      {/* ── Navbar ─────────────────────────────────────────────────────────── */}
      <Navbar isAr={isAr} />

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-16 pb-24 px-5">
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#1D4E89]/6 blur-3xl" style={{ animation: 'shimmer 5s ease infinite' }} />
          <div className="absolute bottom-0 right-[-100px] w-72 h-72 rounded-full bg-[#C9A84C]/7 blur-3xl" style={{ animation: 'shimmer 7s ease infinite 1s' }} />
          {/* Decorative grid dots */}
          <svg className="absolute inset-0 w-full h-full opacity-[.035]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#1D4E89" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="fade-up d1 inline-flex items-center gap-2 text-[13px] text-[#1D4E89] bg-[#1D4E89]/8 border border-[#1D4E89]/15 px-4 py-1.5 rounded-full mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1D4E89] inline-block" />
            {t('hero.badge')}
          </div>

          {/* Headline */}
          <h1 className={`fade-up d2 text-[2.6rem] md:text-[3.2rem] leading-[1.18] font-bold mb-5 ${isAr ? '' : 'serif italic'}`}>
            {isAr ? (
              <>
                ابحث عن أقرب{' '}
                <span className="text-[#1D4E89] not-italic">مفوض قضائي</span>{' '}
                إليك
              </>
            ) : (
              <>
                Trouvez un{' '}
                <span className="text-[#1D4E89]">commissaire judiciaire</span>{' '}
                près de vous
              </>
            )}
          </h1>

          <p className="fade-up d3 text-[1.05rem] text-[#666] mb-10 leading-relaxed max-w-xl mx-auto">
            {t('hero.subtitle')}
          </p>

          {/* Search bar */}
          <div className="fade-up d4 flex items-center gap-2 bg-white border border-[#DDD9CF] rounded-2xl p-2 shadow-xl shadow-black/[.06] max-w-xl mx-auto">
            <div className="flex-1 flex items-center gap-2.5 px-3">
              <span className="text-[#AAA] shrink-0"><IconPin /></span>
              <input
                type="text"
                placeholder={t('hero.searchPlaceholder')}
                className="flex-1 bg-transparent text-[14.5px] outline-none"
                style={{ textAlign: isAr ? 'right' : 'left' }}
              />
            </div>
            <button className="search-btn bg-[#1D4E89] text-white px-6 py-3 rounded-xl text-[13.5px] font-semibold transition-colors flex items-center gap-2 shrink-0">
              <IconSearch />
              {t('hero.searchButton')}
            </button>
          </div>

          {/* Quick cities */}
          <div className="fade-up d5 flex flex-wrap justify-center gap-2 mt-5">
            {cities.map((city) => (
              <button
                key={city}
                className="city-pill text-[12px] text-[#666] bg-white border border-[#E5E3DC] px-3.5 py-1.5 rounded-full transition-all duration-200"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats bar ──────────────────────────────────────────────────────── */}
      <section className="bg-[#1D4E89] py-11">
        <div className="max-w-4xl mx-auto px-5 grid grid-cols-3 divide-x divide-white/20" style={{ direction: 'ltr' }}>
          {[
            { value: '1508', label: t('stats.commissioners') },
            { value: '80+',  label: t('stats.cities') },
            { value: isAr ? 'مجاني' : 'Gratuit', label: t('stats.users') },
          ].map((s, i) => (
            <div key={i} className="text-center px-6">
              <div className="text-[2rem] font-bold text-white mb-0.5">{s.value}</div>
              <div className="text-[13px] text-white/65">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────────── */}
      <HowItWorks isAr={isAr} />

      {/* ── Features ───────────────────────────────────────────────────────── */}
      <Features isAr={isAr} />

      {/* ── Commissioner CTA ───────────────────────────────────────────────── */}
    
      <CommissionerCta isAr={isAr} />
      {/* ── Footer ─────────────────────────────────────────────────────────── */}
     <Footer isAr={isAr} />
    </div>
  );
}
