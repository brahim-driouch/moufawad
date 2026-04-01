import { IconCalendar, IconClock, IconFile, IconMap, IconShield, IconStar } from "@/utils/icons";
import { getTranslations } from "next-intl/server";




export const Features = async ({isAr}: {isAr: boolean})=>{

 const t = await getTranslations('Homepage');

 

const featureIcons: Record<string, React.ReactNode> = {
  map: <IconMap />,
  verified: <IconShield />,
  hours: <IconClock />,
  reviews: <IconStar />,
  appointment: <IconCalendar />,
  documents: <IconFile />,
};
  const featureKeys = ['map', 'verified', 'hours', 'reviews', 'appointment', 'documents'];


    return (
            <section id="features" className="py-20 px-5 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className={`text-[1.9rem] font-bold mb-3 ${!isAr && 'serif italic'}`}>
              {t('features.title')}
            </h2>
            <p className="text-[#666] text-[1.05rem]">{t('features.subtitle')}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featureKeys.map((key) => (
              <div
                key={key}
                className="feature-card group p-6 rounded-2xl border border-[#EDEAE2] bg-[#F7F6F2] transition-all duration-300 cursor-default"
              >
                <div
                  className="feat-icon w-11 h-11 rounded-xl bg-[#1D4E89]/8 text-[#1D4E89] flex items-center justify-center mb-4 transition-all duration-300"
                >
                  {featureIcons[key]}
                </div>
                <h3 className="font-semibold text-[15px] mb-1.5">
                  {t(`features.items.${key}.title`)}
                </h3>
                <p className="text-[#777] text-[13px] leading-relaxed">
                  {t(`features.items.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}