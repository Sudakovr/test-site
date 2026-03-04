export const casesData = {
  ru: [
    // Внедрение Bitrix24
    {
      id: 'enterprise-bitrix24-500',
      category: 'bitrix24',
      title: 'Корпоративное внедрение Bitrix24',
      shortDescription: 'Полномасштабное развертывание CRM для производственной компании',
      description: 'Проект по внедрению корпоративного портала Bitrix24 для крупной производственной компании с распределенной структурой.',
      businessTask: 'Компании требовалось единое цифровое пространство для управления продажами, производством и взаимодействием между отделами. Существующие разрозненные системы создавали проблемы с прозрачностью процессов и обменом данными.',
      architecture: 'Спроектирована масштабируемая архитектура на базе Bitrix24 On-Premise с кастомными модулями для производства, интеграцией с системой учета и телефонией. Реализована микросервисная архитектура для интеграций через REST API.',
      technologies: ['Bitrix24 On-Premise', 'REST API', 'Docker', 'Linux', 'PHP', 'MySQL'],
      implemented: [
        'Настройка CRM с кастомными воронками продаж',
        'Автоматизация производственных процессов',
        'Интеграция с телефонией и email',
        'Корпоративный портал с документооборотом',
        'Система отчетности и аналитики',
        'Обучение персонала'
      ],
      results: [
        'Увеличение скорости обработки заказов на 40%',
        'Снижение времени согласований на 60%',
        'Единая база клиентов и контрактов',
        'Прозрачность всех бизнес-процессов'
      ],
      scale: '500+ пользователей',
      duration: 6
    },
    {
      id: 'bitrix24-crm-customization',
      category: 'bitrix24',
      title: 'Кастомная разработка Bitrix24',
      shortDescription: 'Индивидуальное CRM-решение для производства',
      description: 'Разработка специализированного CRM-решения с пользовательскими сущностями для производственной компании.',
      businessTask: 'Стандартный функционал Bitrix24 не покрывал специфические требования производственного учета и контроля качества продукции.',
      architecture: 'Разработана расширенная архитектура CRM с кастомными сущностями, автоматизированными процессами контроля качества и специализированными модулями для производственного планирования.',
      technologies: ['Bitrix24', 'PHP', 'MySQL', 'JavaScript', 'REST API'],
      implemented: [
        'Кастомные сущности для производственного учета',
        'Модуль контроля качества',
        'Автоматизация производственных заказов',
        'Система планирования производства',
        'Интеграция со складским учетом'
      ],
      results: [
        'Полная автоматизация производственного цикла',
        'Снижение брака на 25%',
        'Оптимизация складских запасов',
        'Повышение эффективности планирования'
      ],
      scale: '150 пользователей',
      duration: 5
    },
    {
      id: 'corporate-portal-1000',
      category: 'bitrix24',
      title: 'Корпоративный портал',
      shortDescription: 'Внутренний портал с HR и документооборотом',
      description: 'Внедрение корпоративного портала для крупной компании с распределенной структурой и множеством филиалов.',
      businessTask: 'Необходимость централизованного управления HR-процессами, документооборотом и корпоративными коммуникациями для территориально распределенной компании.',
      architecture: 'Спроектирована многофилиальная архитектура портала с централизованным управлением, ролевой моделью доступа и интеграцией с существующими системами учета.',
      technologies: ['Bitrix24', 'Интранет', 'PHP', 'REST API', 'LDAP'],
      implemented: [
        'HR-модуль с управлением персоналом',
        'Электронный документооборот',
        'База знаний компании',
        'Корпоративная социальная сеть',
        'Система задач и проектов',
        'Интеграция с Active Directory'
      ],
      results: [
        'Единое цифровое пространство для всех сотрудников',
        'Сокращение времени на HR-процессы на 50%',
        'Ускорение документооборота в 3 раза',
        'Повышение вовлеченности персонала'
      ],
      scale: '1000+ сотрудников',
      duration: 8
    },
    // Интеграции систем
    {
      id: 'crm-1c-integration',
      category: 'integrations',
      title: 'Интеграция CRM с 1C',
      shortDescription: 'Двусторонняя синхронизация с системой учета',
      description: 'Проект интеграции Bitrix24 CRM с системой учета 1С:Предприятие для торговой компании.',
      businessTask: 'Необходимость синхронизации данных между CRM и бухгалтерской системой, устранение дублирования ввода данных и ошибок при передаче информации.',
      architecture: 'Разработана архитектура двусторонней синхронизации через REST API с очередью задач, обработкой конфликтов и системой логирования.',
      technologies: ['Bitrix24', '1C:Предприятие', 'REST API', 'PHP', 'Webhooks'],
      implemented: [
        'Двусторонняя синхронизация клиентов',
        'Автоматическая передача заказов в 1С',
        'Синхронизация остатков товаров',
        'Обработка конфликтов данных',
        'Система мониторинга интеграции'
      ],
      results: [
        'Исключение ручного ввода данных',
        'Синхронизация в реальном времени',
        'Снижение ошибок учета на 95%',
        'Ускорение обработки заказов на 60%'
      ],
      scale: '200 пользователей',
      duration: 4
    },
    {
      id: 'multi-system-integration',
      category: 'integrations',
      title: 'Интеграция множественных систем',
      shortDescription: 'Объединение CRM, ERP и внешних сервисов',
      description: 'Комплексный проект интеграции Bitrix24 с несколькими внешними системами для создания единого информационного пространства.',
      businessTask: 'Компания использовала множество разрозненных систем: CRM, ERP, складской учет, интернет-магазин. Требовалась их интеграция для обмена данными.',
      architecture: 'Спроектирована централизованная интеграционная шина на базе REST API с адаптерами для каждой системы, обеспечивающая надежный обмен данными.',
      technologies: ['Bitrix24', 'REST API', '1C', 'Webhooks', 'Message Queue', 'PHP'],
      implemented: [
        'Интеграция с интернет-магазином',
        'Синхронизация с 1С',
        'Интеграция складского учета',
        'Подключение службы доставки',
        'Единая система отчетности'
      ],
      results: [
        'Единое информационное пространство',
        'Автоматизация обмена данными',
        'Сокращение операционных затрат на 30%',
        'Повышение точности данных'
      ],
      scale: '300 пользователей',
      duration: 6
    },
    // Корпоративные веб-решения
    {
      id: 'corporate-website-portal',
      category: 'web',
      title: 'Корпоративный веб-портал',
      shortDescription: 'Разработка многофункционального веб-портала',
      description: 'Создание корпоративного веб-портала с личным кабинетом клиентов, интеграцией с CRM и системой электронного документооборота.',
      businessTask: 'Необходимость создания современного веб-портала для взаимодействия с клиентами, обеспечения доступа к документам и истории взаимодействий.',
      architecture: 'Разработана масштабируемая архитектура портала с личными кабинетами, интеграцией с Bitrix24 CRM через API и системой электронного документооборота.',
      technologies: ['PHP', 'JavaScript', 'MySQL', 'REST API', 'Bitrix24 API'],
      implemented: [
        'Личный кабинет клиента',
        'Электронный документооборот',
        'Интеграция с CRM',
        'Система уведомлений',
        'Мобильная версия'
      ],
      results: [
        'Повышение качества обслуживания клиентов',
        'Сокращение времени обработки запросов на 40%',
        'Увеличение лояльности клиентов',
        'Автоматизация рутинных процессов'
      ],
      scale: 'B2B портал',
      duration: 5
    },
    // Инженерные проекты
    {
      id: 'iot-smart-home-integration',
      category: 'engineering',
      title: 'Интеграция IoT умного дома',
      shortDescription: 'Интеграция IoT-платформы с CRM',
      description: 'Проект интеграции IoT-платформы управления умными устройствами с CRM-системой для автоматизации клиентской поддержки.',
      businessTask: 'Компании требовалось автоматизировать обработку обращений от датчиков умных устройств и интегрировать мониторинг с системой поддержки клиентов.',
      architecture: 'Спроектирована система интеграции IoT-платформы с Bitrix24 через MQTT и REST API с автоматическим созданием обращений при аномалиях.',
      technologies: ['REST API', 'MQTT', 'Bitrix24', 'IoT Devices', 'Node.js', 'WebSockets'],
      implemented: [
        'Интеграция с IoT-платформой',
        'Автоматическое создание обращений',
        'Мониторинг устройств в реальном времени',
        'Dashboard для управления',
        'Система уведомлений'
      ],
      results: [
        'Автоматизация обработки инцидентов',
        'Сокращение времени реакции на 70%',
        'Проактивное обслуживание клиентов',
        'Повышение качества сервиса'
      ],
      scale: '100+ устройств',
      duration: 4
    },
    {
      id: 'business-process-automation',
      category: 'bitrix24',
      title: 'Автоматизация бизнес-процессов',
      shortDescription: 'Комплексная автоматизация процессов компании',
      description: 'Проект по моделированию и автоматизации ключевых бизнес-процессов компании с использованием BPMN.',
      businessTask: 'Необходимость оптимизации и автоматизации согласований, документооборота и межотдельческой координации.',
      architecture: 'Проведен анализ и моделирование процессов по методологии BPMN, спроектирована система автоматизации на базе Bitrix24.',
      technologies: ['Bitrix24', 'BPMN', 'Бизнес-процессы', 'Автоматизация'],
      implemented: [
        'Моделирование процессов по BPMN',
        'Автоматизация согласований',
        'Электронный документооборот',
        'Система контроля сроков',
        'Уведомления и эскалации'
      ],
      results: [
        'Сокращение времени согласований на 65%',
        'Повышение прозрачности процессов',
        'Исключение потери документов',
        'Контроль исполнительской дисциплины'
      ],
      scale: '300 пользователей',
      duration: 3
    }
  ],
  en: [
    // Bitrix24 Implementation
    {
      id: 'enterprise-bitrix24-500',
      category: 'bitrix24',
      title: 'Enterprise Bitrix24 Implementation',
      shortDescription: 'Full-scale CRM deployment for manufacturing company',
      description: 'Enterprise portal implementation project for a large manufacturing company with distributed structure.',
      businessTask: 'The company needed a unified digital space for sales management, production, and inter-departmental interaction. Existing disparate systems created problems with process transparency and data exchange.',
      architecture: 'Designed scalable architecture based on Bitrix24 On-Premise with custom modules for production, integration with accounting system and telephony. Implemented microservice architecture for REST API integrations.',
      technologies: ['Bitrix24 On-Premise', 'REST API', 'Docker', 'Linux', 'PHP', 'MySQL'],
      implemented: [
        'CRM setup with custom sales funnels',
        'Production process automation',
        'Telephony and email integration',
        'Corporate portal with document flow',
        'Reporting and analytics system',
        'Staff training'
      ],
      results: [
        '40% increase in order processing speed',
        '60% reduction in approval time',
        'Unified customer and contract database',
        'Full business process transparency'
      ],
      scale: '500+ users',
      duration: 6
    },
    {
      id: 'bitrix24-crm-customization',
      category: 'bitrix24',
      title: 'Custom Bitrix24 Development',
      shortDescription: 'Tailored CRM solution for manufacturing',
      description: 'Development of specialized CRM solution with custom entities for manufacturing company.',
      businessTask: 'Standard Bitrix24 functionality did not cover specific requirements for production accounting and quality control.',
      architecture: 'Developed extended CRM architecture with custom entities, automated quality control processes, and specialized modules for production planning.',
      technologies: ['Bitrix24', 'PHP', 'MySQL', 'JavaScript', 'REST API'],
      implemented: [
        'Custom entities for production accounting',
        'Quality control module',
        'Production order automation',
        'Production planning system',
        'Warehouse accounting integration'
      ],
      results: [
        'Complete production cycle automation',
        '25% reduction in defects',
        'Optimized inventory levels',
        'Improved planning efficiency'
      ],
      scale: '150 users',
      duration: 5
    },
    {
      id: 'corporate-portal-1000',
      category: 'bitrix24',
      title: 'Corporate Portal',
      shortDescription: 'Internal portal with HR and document flow',
      description: 'Corporate portal implementation for large company with distributed structure and multiple branches.',
      businessTask: 'Need for centralized management of HR processes, document flow, and corporate communications for geographically distributed company.',
      architecture: 'Designed multi-branch portal architecture with centralized management, role-based access model, and integration with existing accounting systems.',
      technologies: ['Bitrix24', 'Intranet', 'PHP', 'REST API', 'LDAP'],
      implemented: [
        'HR module with personnel management',
        'Electronic document flow',
        'Company knowledge base',
        'Corporate social network',
        'Task and project system',
        'Active Directory integration'
      ],
      results: [
        'Unified digital space for all employees',
        '50% reduction in HR process time',
        '3x faster document flow',
        'Increased employee engagement'
      ],
      scale: '1000+ employees',
      duration: 8
    },
    // System Integrations
    {
      id: 'crm-1c-integration',
      category: 'integrations',
      title: 'CRM Integration with 1C',
      shortDescription: 'Bidirectional synchronization with accounting system',
      description: 'Integration project of Bitrix24 CRM with 1C:Enterprise accounting system for trading company.',
      businessTask: 'Need for data synchronization between CRM and accounting system, eliminating duplicate data entry and transfer errors.',
      architecture: 'Developed bidirectional synchronization architecture via REST API with task queue, conflict handling, and logging system.',
      technologies: ['Bitrix24', '1C:Enterprise', 'REST API', 'PHP', 'Webhooks'],
      implemented: [
        'Bidirectional customer synchronization',
        'Automatic order transfer to 1C',
        'Product inventory synchronization',
        'Data conflict handling',
        'Integration monitoring system'
      ],
      results: [
        'Eliminated manual data entry',
        'Real-time synchronization',
        '95% reduction in accounting errors',
        '60% faster order processing'
      ],
      scale: '200 users',
      duration: 4
    },
    {
      id: 'multi-system-integration',
      category: 'integrations',
      title: 'Multi-System Integration',
      shortDescription: 'Unifying CRM, ERP and external services',
      description: 'Complex integration project of Bitrix24 with multiple external systems to create unified information space.',
      businessTask: 'Company used multiple disparate systems: CRM, ERP, warehouse management, e-commerce. Integration was required for data exchange.',
      architecture: 'Designed centralized integration bus based on REST API with adapters for each system, ensuring reliable data exchange.',
      technologies: ['Bitrix24', 'REST API', '1C', 'Webhooks', 'Message Queue', 'PHP'],
      implemented: [
        'E-commerce integration',
        '1C synchronization',
        'Warehouse management integration',
        'Delivery service connection',
        'Unified reporting system'
      ],
      results: [
        'Unified information space',
        'Automated data exchange',
        '30% reduction in operational costs',
        'Improved data accuracy'
      ],
      scale: '300 users',
      duration: 6
    },
    // Enterprise Web Solutions
    {
      id: 'corporate-website-portal',
      category: 'web',
      title: 'Corporate Web Portal',
      shortDescription: 'Development of multifunctional web portal',
      description: 'Creation of corporate web portal with customer personal accounts, CRM integration, and electronic document management system.',
      businessTask: 'Need to create modern web portal for customer interaction, providing access to documents and interaction history.',
      architecture: 'Developed scalable portal architecture with personal accounts, Bitrix24 CRM API integration, and electronic document management system.',
      technologies: ['PHP', 'JavaScript', 'MySQL', 'REST API', 'Bitrix24 API'],
      implemented: [
        'Customer personal account',
        'Electronic document flow',
        'CRM integration',
        'Notification system',
        'Mobile version'
      ],
      results: [
        'Improved customer service quality',
        '40% reduction in request processing time',
        'Increased customer loyalty',
        'Automated routine processes'
      ],
      scale: 'B2B portal',
      duration: 5
    },
    // Engineering Projects
    {
      id: 'iot-smart-home-integration',
      category: 'engineering',
      title: 'Smart Home IoT Integration',
      shortDescription: 'IoT platform integration with CRM',
      description: 'Integration project of IoT smart device management platform with CRM system for customer support automation.',
      businessTask: 'Company needed to automate processing of smart device sensor requests and integrate monitoring with customer support system.',
      architecture: 'Designed IoT platform integration with Bitrix24 via MQTT and REST API with automatic ticket creation on anomalies.',
      technologies: ['REST API', 'MQTT', 'Bitrix24', 'IoT Devices', 'Node.js', 'WebSockets'],
      implemented: [
        'IoT platform integration',
        'Automatic ticket creation',
        'Real-time device monitoring',
        'Management dashboard',
        'Notification system'
      ],
      results: [
        'Automated incident handling',
        '70% reduction in response time',
        'Proactive customer service',
        'Improved service quality'
      ],
      scale: '100+ devices',
      duration: 4
    },
    {
      id: 'business-process-automation',
      category: 'bitrix24',
      title: 'Business Process Automation',
      shortDescription: 'Comprehensive company process automation',
      description: 'Project for modeling and automating key business processes using BPMN.',
      businessTask: 'Need to optimize and automate approvals, document flow, and inter-departmental coordination.',
      architecture: 'Conducted analysis and modeling of processes using BPMN methodology, designed automation system based on Bitrix24.',
      technologies: ['Bitrix24', 'BPMN', 'Business Processes', 'Automation'],
      implemented: [
        'Process modeling with BPMN',
        'Approval automation',
        'Electronic document flow',
        'Deadline control system',
        'Notifications and escalations'
      ],
      results: [
        '65% reduction in approval time',
        'Increased process transparency',
        'Eliminated document loss',
        'Improved discipline control'
      ],
      scale: '300 users',
      duration: 3
    }
  ]
};

export function getCaseById(id: string, language: 'ru' | 'en') {
  return casesData[language].find(c => c.id === id);
}

export function getCasesByCategory(category: string, language: 'ru' | 'en') {
  return casesData[language].filter(c => c.category === category);
}
