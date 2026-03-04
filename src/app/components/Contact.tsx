import { motion } from "motion/react";
import { Mail, Send, Linkedin, FileText } from "lucide-react";
import { useLanguage, translations } from "../lib/translations";

const contactMethodsData = [
  {
    icon: Mail,
    value: "roman.sudakov@example.com",
    href: "mailto:roman.sudakov@example.com",
    gradient: "from-blue-500 to-cyan-600"
  },
  {
    icon: Send,
    value: "@romansudakov",
    href: "https://t.me/romansudakov",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    icon: Linkedin,
    value: "Roman Sudakov",
    href: "https://linkedin.com/in/romansudakov",
    gradient: "from-blue-600 to-cyan-500"
  },
  {
    icon: FileText,
    valueKey: "downloadCV",
    href: "#",
    gradient: "from-cyan-600 to-blue-500"
  }
];

export function Contact() {
  const { language } = useLanguage();
  const t = translations[language].contact;

  return (
    <section id="contact" className="py-32 px-6 relative bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactMethodsData.map((method, index) => {
            const labels = [t.email, t.telegram, t.linkedin, t.resume];
            const displayValue = method.valueKey ? t[method.valueKey as keyof typeof t] : method.value;
            
            return (
              <motion.a
                key={index}
                href={method.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${method.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10 flex items-center gap-6">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${method.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="text-sm text-gray-500 mb-1">{labels[index]}</div>
                    <div className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {displayValue}
                    </div>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 border border-blue-200">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              {t.ctaTitle}
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              {t.ctaText}
            </p>
            <motion.a
              href="mailto:roman.sudakov@example.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg transition-all shadow-lg shadow-blue-500/25"
            >
              <Mail className="w-5 h-5" />
              {t.startConversation}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
