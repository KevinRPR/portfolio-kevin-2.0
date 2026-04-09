export const portfolioData = {
  personal: {
    name: 'Kevin Ricardo Palencia',
    role: 'Ingeniero de sistemas, full stack developer y arquitecto de soluciones',
    headline:
      'Construyo software empresarial, automatizacion, plataformas web y sistemas robustos enfocados en operacion real.',
    summary:
      'Soy ingeniero de sistemas con experiencia en desarrollo full stack, arquitectura de software, PostgreSQL, Linux, WordPress, automatizacion y soluciones empresariales. Me enfoco en productos funcionales, trazables, mantenibles y utiles para negocio.',
    location: 'Venezuela / Remote',
    availability: 'Disponible para trabajo remoto, freelance y proyectos por contrato.',
    email: 'fxkevinricardopalencia@gmail.com',
    ctaPrimary: 'Ver proyectos',
    ctaSecondary: 'Iniciar conversacion',
    badges: [
      'PHP',
      'PostgreSQL',
      'Laravel',
      'React',
      'Linux',
      'WordPress',
      'IA aplicada',
      'Arquitectura de software',
    ],
    metrics: [
      { label: 'Areas fuertes', value: '8+' },
      { label: 'Plataformas', value: 'ERP / Web / Automatizacion' },
      { label: 'Modo de trabajo', value: 'Arquitectura + ejecucion' },
    ],
  },

  highlights: [
    {
      title: 'Sistemas empresariales',
      text: 'Desarrollo plataformas para procesos administrativos, trazabilidad, recaudo, gestion condominal y operaciones.',
    },
    {
      title: 'Backend y bases de datos',
      text: 'Diseno logica de negocio, estructuras robustas, integridad de datos y consultas complejas en PostgreSQL.',
    },
    {
      title: 'Frontend con criterio',
      text: 'Construyo interfaces claras, usables y con identidad visual, sin perder foco en la comprension del negocio.',
    },
    {
      title: 'Infraestructura y operacion',
      text: 'Trabajo con Linux, despliegues, optimizacion, debugging y soluciones reales para entornos productivos.',
    },
  ],

  stackGroups: [
    {
      id: 'backend',
      label: 'Backend',
      tools: ['PHP', 'Laravel', 'APIs REST', 'Autenticacion', 'Logica de negocio'],
      detail:
        'Desarrollo backend orientado a negocio: modulos administrativos, flujos complejos, validacion, seguridad, automatizacion y reglas operativas.',
      useCases: [
        'Sistemas ERP y de gestion',
        'Backends para plataformas web',
        'Autenticacion y control de acceso',
        'Integraciones y automatizacion de procesos',
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      tools: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS', 'UI / UX'],
      detail:
        'Diseno interfaces con foco en claridad, jerarquia visual, experiencia de usuario y capacidad de comunicar valor tecnico desde la primera vista.',
      useCases: [
        'Portales administrativos',
        'Dashboards',
        'Landing pages y sitios corporativos',
        'Interfaces con identidad visual fuerte',
      ],
    },
    {
      id: 'database',
      label: 'Base de datos',
      tools: ['PostgreSQL', 'Consultas complejas', 'Modelado', 'Trazabilidad', 'Optimizacion'],
      detail:
        'Trabajo con estructuras de datos reales: relaciones, saldos, movimientos, auditoria, integridad y consultas exigentes.',
      useCases: [
        'Modelado relacional',
        'Sistemas contables y administrativos',
        'Reportes y procesos criticos',
        'Mantenimiento y rendimiento',
      ],
    },
    {
      id: 'infra',
      label: 'Infraestructura',
      tools: ['Linux', 'cPanel', 'WHM', 'Servidores', 'Deploy', 'Diagnostico'],
      detail:
        'Acompano el ciclo completo: aplicacion, servidor, configuracion, logs, incidencias, seguridad y continuidad operativa.',
      useCases: [
        'Configuracion y soporte de servidores',
        'Diagnostico de fallos',
        'Deploy y publicacion',
        'Entornos productivos web',
      ],
    },
    {
      id: 'cms',
      label: 'WordPress y web empresarial',
      tools: ['WordPress', 'WooCommerce', 'Customizacion', 'CSS', 'Optimizacion'],
      detail:
        'Construyo y adapto sitios web empresariales con foco en conversion, mantenimiento y experiencia visual consistente.',
      useCases: [
        'Sitios corporativos',
        'Paginas de servicios',
        'Sistemas basados en WordPress',
        'Optimizacion visual y funcional',
      ],
    },
    {
      id: 'ai',
      label: 'IA y automatizacion',
      tools: ['IA aplicada', 'Automatizacion', 'Integraciones', 'Productividad', 'Asistencia tecnica'],
      detail:
        'Aplico IA y automatizacion como herramienta practica para acelerar procesos, mejorar analisis y ampliar capacidades de producto.',
      useCases: [
        'Asistentes y flujos automaticos',
        'Generacion de contenido tecnico',
        'Automatizacion operativa',
        'Soporte a procesos complejos',
      ],
    },
  ],

  projects: [
    {
      id: 'vecinus',
      title: 'Vecinus',
      category: 'Plataforma de gestion condominal',
      role: 'Arquitectura, backend, frontend, logica de negocio y UX funcional',
      stack: ['PHP', 'PostgreSQL', 'Flutter', 'React', 'Vite', 'Linux'],
      challenge:
        'Disenar y estabilizar una plataforma con modulos administrativos, cuentas por cobrar, pagos, periodos contables, notificaciones y experiencia dual administrador / propietario.',
      solution:
        'Se estructuro una solucion orientada a procesos reales, con trazabilidad, reglas financieras, conciliacion, vistas administrativas y evolucion modular.',
      result:
        'Producto enfocado en operacion real, claridad funcional, automatizacion progresiva y escalabilidad del sistema.',
      status: 'Activo / en evolucion',
    },
    {
      id: 'sistemas-tributarios',
      title: 'Sistemas tributarios y de recaudo',
      category: 'Software empresarial',
      role: 'Backend, reglas de negocio, datos, reportes y arquitectura',
      stack: ['PHP', 'PostgreSQL', 'FPDF', 'DataTables'],
      challenge:
        'Implementar logica fiscal, declaraciones, pagos, validaciones, trazabilidad y generacion de documentos masivos.',
      solution:
        'Se desarrollaron modulos robustos con consultas complejas, generacion de reportes y control de procesos con foco en consistencia operativa.',
      result:
        'Soluciones capaces de soportar procesos administrativos complejos con reglas especificas del dominio.',
      status: 'Implementado / experiencia comprobable',
    },
    {
      id: 'web-corporativa',
      title: 'Sitios web corporativos y de producto',
      category: 'Web empresarial',
      role: 'Diseno, desarrollo, estructura, optimizacion y contenido tecnico',
      stack: ['WordPress', 'WooCommerce', 'HTML', 'CSS', 'JavaScript'],
      challenge:
        'Crear presencia digital clara, moderna y funcional para empresas con necesidades comerciales reales.',
      solution:
        'Se construyeron interfaces con mejor jerarquia visual, mejor comunicacion de valor y adaptacion tecnica a contextos de negocio.',
      result: 'Sitios mas comprensibles, vendibles y mantenibles.',
      status: 'Proyectos para clientes',
    },
  ],

  experience: [
    {
      title: 'Desarrollo full stack con foco en negocio',
      text:
        'Construyo soluciones desde la base de datos y la logica de negocio hasta la interfaz, la automatizacion y el despliegue.',
    },
    {
      title: 'Arquitectura orientada a procesos reales',
      text:
        'Trabajo sistemas donde importan la trazabilidad, los estados, la contabilidad operativa y la confiabilidad de los datos.',
    },
    {
      title: 'Consultoria tecnica y resolucion de problemas',
      text:
        'No solo programo: analizo, detecto cuellos de botella, aterrizo ideas y convierto requisitos complejos en sistemas utilizables.',
    },
    {
      title: 'Integracion entre tecnologia y presentacion',
      text:
        'Combino criterio tecnico con UX / UI suficiente para que el producto comunique bien lo que hace y por que importa.',
    },
  ],

  terminalCommands: {
    about:
      'Soy ingeniero de sistemas y desarrollador full stack. Construyo software empresarial, automatizacion, plataformas web y soluciones enfocadas en operacion real.',
    stack:
      'Stack principal: PHP, PostgreSQL, Laravel, React, Vite, Linux, WordPress, automatizacion e IA aplicada.',
    projects:
      'Trabajo en plataformas de gestion condominal, sistemas tributarios, soluciones administrativas y sitios empresariales con criterio tecnico.',
    services:
      'Puedo aportar en arquitectura, backend, frontend, bases de datos, debugging, despliegue, UX funcional y automatizacion.',
    cv:
      'La siguiente fase del portafolio incluira una ruta /cv optimizada para reclutadores, ATS e IA.',
    contact:
      'Puedes escribirme por email para oportunidades remotas, freelance o proyectos que requieran criterio tecnico serio.',
  },

  contact: {
    title: 'Iniciemos una conversacion seria.',
    subtitle:
      'Si buscas a alguien que entienda el problema, la arquitectura y la ejecucion, hablemos.',
    email: 'fxkevinricardopalencia@gmail.com',
    secondary:
      'Tambien se pueden anadir GitHub, LinkedIn, WhatsApp y un CV descargable en la siguiente iteracion.',
  },
};
