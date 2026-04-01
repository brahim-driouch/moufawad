import { getTranslations } from "next-intl/server";



export const CommissionerCta = async ({isAr}: {isAr: boolean})=>{
  const t = await getTranslations('HomePage');
    return  (
          <section id="cta" className="py-20 px-5">
        <div className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden bg-[#1D4E89] rounded-3xl px-8 py-14 text-center text-white">
            {/* Gold top border */}
            <div className={`absolute top-0 ${isAr ? 'right-0' : 'left-0'} w-2/3 h-[3px] bg-gradient-to-r from-[#C9A84C] to-transparent`} />
            {/* Decorative circles */}
            <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/5" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/90 text-[13px] px-4 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                {isAr ? 'للمفوضين القضائيين' : 'Pour les commissaires'}
              </div>

              <h2 className={`text-[1.85rem] font-bold mb-4 ${!isAr && 'serif italic'}`}>
                {t('cta.title')}
              </h2>
              <p className="text-white/75 text-[1.05rem] leading-relaxed mb-9 max-w-lg mx-auto">
                {t('cta.subtitle')}
              </p>

              <button className="cta-btn bg-[#C9A84C] text-white font-semibold px-8 py-4 rounded-xl text-[15px] transition-colors shadow-lg shadow-black/25">
                {t('cta.button')}
              </button>
              <p className="text-white/40 text-[12.5px] mt-4">{t('cta.note')}</p>
            </div>
          </div>
        </div>
      </section>
    )
}