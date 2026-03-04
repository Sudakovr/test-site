import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { ArrowLeft, CheckCircle, Users, Clock } from "lucide-react";
import { useLanguage, translations } from "../lib/translations";
import { getCaseById } from "../lib/casesData";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";

export function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  const t = translations[language].cases;

  const caseStudy = getCaseById(id || '', language);

  if (!caseStudy) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen flex items-center justify-center px-6 pt-32">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'ru' ? 'Кейс не найден' : 'Case Not Found'}
            </h1>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <ArrowLeft className="w-4 h-4" />
              {language === 'ru' ? 'Вернуться на главную' : 'Back to Home'}
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/#cases"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {language === 'ru' ? 'Назад к кейсам' : 'Back to Cases'}
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-block px-4 py-2 rounded-full bg-blue-50 border border-blue-200 mb-6">
              <span className="text-sm text-blue-700 font-medium">
                {t.categories[caseStudy.category as keyof typeof t.categories]}
              </span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {caseStudy.shortDescription}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-6 mb-12 pb-12 border-b border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500">{t.scale}</div>
                <div className="text-lg font-semibold text-gray-900">{caseStudy.scale}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-100">
                <Clock className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <div className="text-sm text-gray-500">{language === 'ru' ? 'Длительность' : 'Duration'}</div>
                <div className="text-lg font-semibold text-gray-900">{caseStudy.duration} {t.duration}</div>
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ru' ? 'Описание проекта' : 'Project Description'}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {caseStudy.description}
            </p>
          </motion.section>

          {/* Business Task */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ru' ? 'Бизнес-задача' : 'Business Challenge'}
            </h2>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 border border-blue-100">
              <p className="text-lg text-gray-700 leading-relaxed">
                {caseStudy.businessTask}
              </p>
            </div>
          </motion.section>

          {/* Architecture */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ru' ? 'Архитектура решения' : 'Solution Architecture'}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {caseStudy.architecture}
            </p>
          </motion.section>

          {/* Technologies */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {t.technologies}
            </h2>
            <div className="flex flex-wrap gap-3">
              {caseStudy.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 font-medium hover:border-blue-300 hover:shadow-md transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>

          {/* Implemented */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ru' ? 'Что было реализовано' : 'What Was Implemented'}
            </h2>
            <div className="space-y-3">
              {caseStudy.implemented.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Results */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              {language === 'ru' ? 'Результаты' : 'Results'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {caseStudy.results.map((result, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 font-medium">{result}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {language === 'ru' 
                  ? 'Хотите реализовать похожий проект?' 
                  : 'Want to Implement a Similar Project?'}
              </h3>
              <p className="text-gray-600 mb-6">
                {language === 'ru'
                  ? 'Давайте обсудим архитектуру вашего решения'
                  : "Let's discuss your solution architecture"}
              </p>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
              >
                {language === 'ru' ? 'Связаться' : 'Get in Touch'}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}