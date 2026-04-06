import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function LPMI() {
  const { t } = useTranslation();
  const responsibilityItems = t('lembaga.lpmi.responsibilities.items', { returnObjects: true }) as string[];
  const principleItems = t('lembaga.lpmi.principles.items', { returnObjects: true }) as string[];
  const commitmentTitle = t('lembaga.lpmi.commitment.title');
  const commitmentText = t('lembaga.lpmi.commitment.text');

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">{t('lembaga.lpmi.hero.title')}</h1>
            <p className="text-lg max-w-3xl mx-auto">{t('lembaga.lpmi.hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl space-y-16">
          <div className="rounded-3xl border border-gray-200 p-10 shadow-sm bg-slate-50">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">{t('lembaga.lpmi.overview.title')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{t('lembaga.lpmi.overview.text')}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="bg-blue-950 text-white rounded-3xl p-10 shadow-xl">
              <h3 className="text-2xl font-semibold mb-4">{t('lembaga.lpmi.responsibilities.title')}</h3>
              <ul className="list-disc list-inside space-y-3 text-gray-100">
                {responsibilityItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-semibold text-blue-950 mb-4">{t('lembaga.lpmi.principles.title')}</h3>
              <ul className="list-decimal list-inside space-y-3 text-gray-700">
                {principleItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 p-10 shadow-sm bg-slate-50">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">{commitmentTitle}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{commitmentText}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
