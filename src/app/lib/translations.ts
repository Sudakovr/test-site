import { create } from 'zustand';

type Language = 'ru' | 'en';

interface LanguageStore {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useLanguage = create<LanguageStore>((set) => ({
  language: 'ru',
  setLanguage: (lang) => set({ language: lang }),
}));

export const translations = {
  ru: {
    nav: {
      home: 'Главная',
      expertise: 'Экспертиза',
      cases: 'Кейсы',
      about: 'О себе',
      tech: 'Технологии',
      contact: 'Контакты',
      contactBtn: 'Связаться'
    },
    hero: {
      badge: 'Solution Architect',
      name: 'Roman Sudakov',
      title: 'Solution Architect / Bitrix24 Enterprise Consultant',
      description: 'Проектирую и внедряю корпоративные CRM и порталы на базе Bitrix24, интеграции с 1С и внешними системами, автоматизирую бизнес-процессы компаний.',
      trustLine: '9+ лет опыта • 50+ реализованных проектов • CRM архитектура • System integrations',
      viewCases: 'Смотреть кейсы',
      contact: 'Связаться'
    },
    expertise: {
      title: 'Экспертиза',
      subtitle: 'Комплексные корпоративные решения от архитектуры до внедрения',
      items: [
        {
          title: 'Внедрение Bitrix24',
          description: 'Полный цикл внедрения корпоративных порталов и CRM.'
        },
        {
          title: 'Архитектура CRM систем',
          description: 'Проектирование масштабируемых CRM решений.'
        },
        {
          title: 'Интеграции корпоративных систем',
          description: 'Интеграции с 1С, REST API, телефонией и внешними сервисами.'
        },
        {
          title: 'Моделирование бизнес-процессов',
          description: 'BPMN, EPC, оптимизация процессов компании.'
        },
        {
          title: 'BI аналитика и дашборды',
          description: 'Аналитика данных и управленческая отчетность.'
        },
        {
          title: 'Архитектура решений',
          description: 'Проектирование устойчивых корпоративных систем.'
        }
      ]
    },
    cases: {
      title: 'Кейсы',
      subtitle: 'Реализованные проекты внедрения и интеграции',
      users: 'пользователей',
      duration: 'месяцев',
      technologies: 'Технологии',
      scale: 'Масштаб',
      viewDetails: 'Подробнее',
      categories: {
        bitrix24: 'Внедрение Bitrix24',
        integrations: 'Интеграции систем',
        web: 'Корпоративные веб-решения',
        engineering: 'Инженерные проекты и автоматизация'
      }
    },
    about: {
      title: 'О себе',
      stats: ['Лет опыта', 'Реализованных проектов', 'Пользователей', 'Успешных проектов'],
      text1: 'Solution Architect и руководитель проектов внедрения Bitrix24 с опытом работы более 9 лет.',
      text2: 'Специализируюсь на архитектуре CRM систем, интеграциях и автоматизации бизнес-процессов.',
      text3: 'Реализую корпоративные решения, которые позволяют компаниям оптимизировать процессы, повышать прозрачность бизнеса и масштабировать системы.',
      tags: ['Архитектура решений', 'CRM системы', 'Системные интеграции', 'Bitrix24 Expert']
    },
    tech: {
      title: 'Технологический стек',
      subtitle: 'Современные инструменты и технологии для корпоративных решений',
      categories: {
        crm: 'CRM / Platforms',
        integration: 'Integration',
        backend: 'Backend',
        infrastructure: 'Infrastructure',
        architecture: 'Architecture',
        frontend: 'Frontend'
      }
    },
    cta: {
      title: 'Готов обсудить архитектуру вашего проекта?',
      description: 'Помогу спроектировать и внедрить корпоративную систему на базе Bitrix24.',
      button: 'Обсудить проект'
    },
    contact: {
      title: 'Контакты',
      subtitle: 'Давайте обсудим архитектуру вашего корпоративного решения',
      email: 'Email',
      telegram: 'Telegram',
      linkedin: 'LinkedIn',
      resume: 'Резюме',
      downloadCV: 'Скачать CV',
      ctaTitle: 'Готовы трансформировать ваш бизнес?',
      ctaText: 'Давайте создадим корпоративное решение, которое принесет результаты и будет масштабироваться вместе с вашей организацией.',
      startConversation: 'Начать обсуждение'
    },
    footer: {
      copyright: '© 2026 Roman Sudakov. Solution Architect & Bitrix24 Enterprise Consultant.',
      subtitle: 'CRM архитектура • Системные интеграции • Автоматизация бизнес-процессов'
    }
  },
  en: {
    nav: {
      home: 'Home',
      expertise: 'Expertise',
      cases: 'Cases',
      about: 'About',
      tech: 'Tech Stack',
      contact: 'Contact',
      contactBtn: 'Contact'
    },
    hero: {
      badge: 'Solution Architect',
      name: 'Roman Sudakov',
      title: 'Solution Architect / Bitrix24 Enterprise Consultant',
      description: 'I design and implement enterprise CRM and portals based on Bitrix24, integrations with 1C and external systems, automate business processes of companies.',
      trustLine: '9+ years of experience • 50+ completed projects • CRM architecture • System integrations',
      viewCases: 'View Cases',
      contact: 'Contact'
    },
    expertise: {
      title: 'Expertise',
      subtitle: 'Comprehensive enterprise solutions from architecture to implementation',
      items: [
        {
          title: 'Bitrix24 Implementation',
          description: 'Full cycle of enterprise portals and CRM implementation.'
        },
        {
          title: 'CRM Systems Architecture',
          description: 'Design of scalable CRM solutions.'
        },
        {
          title: 'Enterprise System Integrations',
          description: 'Integration with 1C, REST API, telephony, and external services.'
        },
        {
          title: 'Business Process Modeling',
          description: 'BPMN, EPC, company process optimization.'
        },
        {
          title: 'BI Analytics & Dashboards',
          description: 'Data analytics and management reporting.'
        },
        {
          title: 'Solution Architecture',
          description: 'Design of resilient enterprise systems.'
        }
      ]
    },
    cases: {
      title: 'Case Studies',
      subtitle: 'Completed implementation and integration projects',
      users: 'users',
      duration: 'months',
      technologies: 'Technologies',
      scale: 'Scale',
      viewDetails: 'View Details',
      categories: {
        bitrix24: 'Bitrix24 Implementation',
        integrations: 'System Integrations',
        web: 'Enterprise Web Solutions',
        engineering: 'Engineering Projects & Automation'
      }
    },
    about: {
      title: 'About',
      stats: ['Years Experience', 'Projects Delivered', 'Users Supported', 'Success Rate'],
      text1: 'Solution Architect and Bitrix24 implementation project manager with over 9 years of experience.',
      text2: 'Specialized in CRM systems architecture, integrations, and business process automation.',
      text3: 'I deliver enterprise solutions that enable companies to optimize processes, increase business transparency, and scale systems.',
      tags: ['Solution Architecture', 'CRM Systems', 'System Integration', 'Bitrix24 Expert']
    },
    tech: {
      title: 'Technology Stack',
      subtitle: 'Modern tools and technologies for enterprise solutions',
      categories: {
        crm: 'CRM / Platforms',
        integration: 'Integration',
        backend: 'Backend',
        infrastructure: 'Infrastructure',
        architecture: 'Architecture',
        frontend: 'Frontend'
      }
    },
    cta: {
      title: 'Ready to Discuss Your Project Architecture?',
      description: 'I will help you design and implement an enterprise system based on Bitrix24.',
      button: 'Discuss Project'
    },
    contact: {
      title: 'Get in Touch',
      subtitle: "Let's discuss your enterprise solution architecture needs",
      email: 'Email',
      telegram: 'Telegram',
      linkedin: 'LinkedIn',
      resume: 'Resume',
      downloadCV: 'Download CV',
      ctaTitle: 'Ready to Transform Your Business?',
      ctaText: "Let's build enterprise-grade solutions that drive results and scale with your organization.",
      startConversation: 'Start a Conversation'
    },
    footer: {
      copyright: '© 2026 Roman Sudakov. Solution Architect & Bitrix24 Enterprise Consultant.',
      subtitle: 'CRM Architecture • System Integration • Business Process Automation'
    }
  }
};
