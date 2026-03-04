import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight, Users, Clock, ArrowRight } from "lucide-react";
import { useLanguage, translations } from "../lib/translations";
import { casesData } from "../lib/casesData";

type Category = 'all' | 'bitrix24' | 'integrations' | 'web' | 'engineering';

export function CaseStudies() {
  const { language } = useLanguage();
  const t = translations[language].cases;
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const cases = casesData[language];
  const filteredCases = selectedCategory === 'all' 
    ? cases 
    : cases.filter(c => c.category === selectedCategory);

  const categories: Category[] = ['all', 'bitrix24', 'integrations', 'web', 'engineering'];

  return (
    <section id="cases" className="py-32 px-6 relative bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-b from-gray-900 to-gray-600 bg-clip-text text-transparent">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              {category === 'all' 
                ? (language === 'ru' ? 'Все проекты' : 'All Projects')
                : t.categories[category as keyof typeof t.categories]
              }
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCases.map((study, index) => (
            <motion.a
              key={study.id}
              href={`/case/${study.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Category Badge */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  {t.categories[study.category as keyof typeof t.categories]}
                </span>
              </div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4 pr-32">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {study.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {study.shortDescription}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-blue-50 border border-blue-100">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{study.scale}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-cyan-50 border border-cyan-100">
                      <Clock className="w-4 h-4 text-cyan-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{study.duration} {t.duration}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-2">{t.technologies}</div>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.slice(0, 4).map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                      {study.technologies.length > 4 && (
                        <span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                          +{study.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* View Details Button */}
                  <div className="pt-4 flex items-center gap-2 text-blue-600 font-medium group-hover:gap-3 transition-all">
                    <span>{t.viewDetails}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
