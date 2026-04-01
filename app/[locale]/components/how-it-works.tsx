import { getTranslations } from "next-intl/server";




export const HowItWorks = async ({isAr}: {isAr: boolean})=>{

const t = await getTranslations('HomePage');
  const stepKeys = ['search', 'compare', 'contact'];
  const stepNums =  ['1', '2', '3']

    return (
            <section id="how" className="py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className={`text-[1.9rem] font-bold mb-3 ${!isAr && 'serif italic'}`}>
              {t('howItWorks.title')}
            </h2>
            <p className="text-[#666] text-[1.05rem]">{t('howItWorks.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] h-px bg-[#E0DDD5] z-0" />

            {stepKeys.map((key, i) => (
              <div key={key} className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white border border-[#E5E3DC] shadow-sm flex items-center justify-center mx-auto mb-5">
                  <span className="text-2xl font-bold text-[#1D4E89]">{stepNums[i]}</span>
                </div>
                <h3 className="font-semibold text-[1rem] mb-2">
                  {t(`howItWorks.steps.${key}.title`)}
                </h3>
                <p className="text-[#777] text-[13.5px] leading-relaxed">
                  {t(`howItWorks.steps.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}