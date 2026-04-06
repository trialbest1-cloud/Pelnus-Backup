import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function DPM() {
  const { t } = useTranslation();
  const responsibilities = t('dpm.responsibilities.items', { returnObjects: true }) as string[];

  return (
    <div className="w-full">
      <section className="relative h-[420px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/backprof.png')" }}
        >
          <div className="absolute inset-0 bg-blue-950/80"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">{t('dpm.hero.title')}</h1>
            <p className="text-lg max-w-3xl mx-auto">{t('dpm.hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl space-y-16">
          <div className="rounded-3xl border border-gray-200 p-10 shadow-sm bg-slate-50">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">{t('dpm.overview.title')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{t('dpm.overview.text')}</p>
          </div>

          <div className="rounded-3xl border border-gray-200 p-10 shadow-sm bg-blue-50">
            <h3 className="text-2xl font-semibold text-blue-950 mb-4">{t('dpm.responsibilities.title')}</h3>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              {responsibilities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-gray-200 p-10 shadow-sm bg-slate-50">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">{t('dpm.hero.title')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{t('dpm.overview.text')}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
