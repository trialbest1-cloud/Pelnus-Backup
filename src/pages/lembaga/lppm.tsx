import { motion } from "motion/react";
import { useTranslation } from "react-i18next";

export default function LPPM() {
  const { t } = useTranslation();
  const focusItems = t('lembaga.lppm.focus.items', { returnObjects: true }) as string[];
  const goalItems = t('lembaga.lppm.goals.items', { returnObjects: true }) as string[];
  const commitmentTitle = t('lembaga.lppm.commitment.title');
  const commitmentText = t('lembaga.lppm.commitment.text');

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">{t('lembaga.lppm.hero.title')}</h1>
            <p className="text-lg max-w-3xl mx-auto">{t('lembaga.lppm.hero.subtitle')}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl space-y-16">
          <div className="rounded-3xl border border-gray-200 p-10 shadow-sm bg-slate-50">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">{t('lembaga.lppm.overview.title')}</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{t('lembaga.lppm.overview.text')}</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="bg-blue-950 text-white rounded-3xl p-10 shadow-xl">
              <h3 className="text-2xl font-semibold mb-4">{t('lembaga.lppm.focus.title')}</h3>
              <ul className="list-disc list-inside space-y-3 text-gray-100">
                {focusItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-semibold text-blue-950 mb-4">{t('lembaga.lppm.goals.title')}</h3>
              <ul className="list-decimal list-inside space-y-3 text-gray-700">
                {goalItems.map((item, idx) => (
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
