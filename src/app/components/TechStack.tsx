import { motion } from "motion/react";
import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLanguage, translations } from "../lib/translations";

const technologiesData = {
  crm: [
    { name: "Bitrix24", category: "Platform" },
    { name: "1C", category: "ERP" }
  ],
  integration: [
    { name: "REST API", category: "Integration" },
    { name: "Webhooks", category: "Integration" },
    { name: "MQTT", category: "Protocol" }
  ],
  backend: [
    { name: "PHP", category: "Backend" },
    { name: "MySQL", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "SQL", category: "Database" }
  ],
  infrastructure: [
    { name: "Linux", category: "Infrastructure" },
    { name: "Docker", category: "DevOps" },
    { name: "Redis", category: "Cache" }
  ],
  architecture: [
    { name: "BPMN", category: "Methodology" },
    { name: "System Architecture", category: "Design" },
    { name: "Microservices", category: "Pattern" }
  ],
  frontend: [
    { name: "JavaScript", category: "Frontend" },
    { name: "React", category: "Framework" },
    { name: "Node.js", category: "Runtime" }
  ]
};

export function TechStack() {
  const { language } = useLanguage();
  const t = translations[language].tech;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section id="tech" className="py-32 px-6 relative bg-white overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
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
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(technologiesData).map(([key, techs], categoryIndex) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 px-2">
                {t.categories[key as keyof typeof t.categories]}
              </h3>
              <div className="flex flex-wrap gap-4">
                {techs.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="group bg-white rounded-xl px-6 py-4 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="text-gray-900 font-semibold group-hover:text-blue-600 transition-colors">
                      {tech.name}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
