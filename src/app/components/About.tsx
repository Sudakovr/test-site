import { motion } from "motion/react";
import { Award, Users, Briefcase, Code } from "lucide-react";
import { useLanguage, translations } from "../lib/translations";

const stats = [
  { icon: Award, value: "9+" },
  { icon: Briefcase, value: "50+" },
  { icon: Users, value: "1000+" },
  { icon: Code, value: "100%" }
];

const gradients = [
  "from-blue-500 to-cyan-600",
  "from-cyan-500 to-blue-600",
  "from-blue-600 to-cyan-500",
  "from-cyan-600 to-blue-500"
];

export function About() {
  const { language } = useLanguage();
  const t = translations[language].about;

  return (
    <section id="about" className="py-32 px-6 relative bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-b from-gray-900 to-gray-600 bg-clip-text text-transparent">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-200 text-center shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${gradients[index]} mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{t.stats[index]}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.text1}
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.text2}
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              {t.text3}
            </p>

            <div className="pt-6">
              <div className="flex flex-wrap gap-3">
                {t.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-full text-sm text-blue-700 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
