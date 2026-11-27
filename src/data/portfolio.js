export const profile = {
  name: 'Kevin Palencia',
  title: 'Kevin Palencia · Desarrollador Full Stack',
  summary:
    'Desarrollo aplicaciones web con Laravel, PostgreSQL y React. Trabajo en Sumeki, un sistema de gestión comercial, y en Vecinus, una aplicación para condominios.',
  location: 'Venezuela',
  email: '',
  github: 'https://github.com/KevinRPR',
  linkedin: ''
};

export const skills = [
  'PHP', 'PostgreSQL', 'Laravel', 'Filament', 'Livewire',
  'React', 'JavaScript', 'Flutter', 'Firebase', 'Linux'
];

export const projects = [
  {
    title: 'Sumeki',
    description:
      'Sistema de gestión comercial en desarrollo: ventas y punto de venta, inventario, compras y tesorería. Laravel y PostgreSQL, con servicios de dominio para coordinar existencias y movimientos de dinero.',
    tags: ['Laravel', 'PostgreSQL', 'Filament', 'Livewire'],
    source: 'https://github.com/KevinRPR/portfolio-kevin-2.0/blob/main/docs/sumeki.md',
    sourceLabel: 'Ver caso de estudio'
  },
  {
    title: 'Vecinus',
    description:
      'App Flutter para residentes: consulta de deudas, reportes de pago con comprobantes, cola de reintentos y notificaciones. Consume un backend PHP independiente.',
    tags: ['Flutter', 'Dart', 'Firebase', 'API PHP'],
    source: 'https://github.com/KevinRPR/portfolio-kevin-2.0/blob/main/docs/vecinus.md',
    sourceLabel: 'Ver caso de estudio'
  },
  {
    title: 'Plotwist',
    description:
      'Explorador de libros con búsqueda, categorías y páginas de detalle. Integra Google Books en una interfaz React.',
    tags: ['React', 'JavaScript', 'Google Books API'],
    source: 'https://github.com/KevinRPR/Plotwist'
  }
];

export const services = [
  'Desarrollo de aplicaciones web',
  'Sistemas administrativos y comerciales',
  'Integración de bases de datos y APIs',
  'Mantenimiento y mejora de aplicaciones'
];
