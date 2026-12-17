// Textos de la landing. Los hallazgos vienen del trabajo de investigación con padres (Design Thinking, 2026).

export const navLinks = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#ninos', label: 'Para niños' },
  { href: '#padres', label: 'Para padres' },
  { href: '#precios', label: 'Precios' },
  { href: '#preguntas', label: 'Preguntas' },
] as const;

export const problems = [
  {
    title: 'Poco tiempo en casa',
    text: 'Las jornadas largas dejan pocos minutos para sentarse a leer con los hijos.',
  },
  {
    title: 'Las pantallas ganan',
    text: 'Videos y juegos son más inmediatos que un libro, y la lectura queda para después.',
  },
  {
    title: '¿Qué libro le doy?',
    text: 'Elegir lecturas adecuadas para su edad y sus gustos no es fácil.',
  },
  {
    title: '¿Está funcionando?',
    text: 'Es difícil saber si de verdad entiende lo que lee y si el hábito avanza.',
  },
] as const;

export const steps = [
  {
    title: 'Crea el perfil de tu hijo',
    text: 'Indica su edad y lo que le gusta. Lectoria arma una biblioteca a su medida.',
  },
  {
    title: 'Elige una aventura con Tori',
    text: 'Tori, nuestra búho guía, le recomienda libros y le explica las palabras difíciles.',
  },
  {
    title: 'Lee, juega y gana premios',
    text: 'Cada capítulo termina con una trivia. Los puntos se canjean por premios que tú eliges.',
  },
] as const;

export const kidFeatures = [
  {
    icon: 'library',
    title: 'Una biblioteca mágica',
    text: 'Cuentos ilustrados y clásicos para cada edad, organizados por mundos: aventura, fantasía, animales y misterio.',
    tone: 'sky',
  },
  {
    icon: 'puzzle',
    title: 'Trivias y misiones',
    text: 'Al terminar un capítulo, preguntas divertidas que confirman que entendió lo que leyó.',
    tone: 'grape',
  },
  {
    icon: 'flame',
    title: 'Rachas que motivan',
    text: 'Leer un ratito cada día mantiene la racha encendida y desbloquea sorpresas.',
    tone: 'sun',
  },
  {
    icon: 'gift',
    title: 'Cofre de tesoros',
    text: 'Puntos y gemas para personalizar su avatar: gafas de explorador, sombreros y más.',
    tone: 'berry',
  },
] as const;

export const parentFeatures = [
  {
    icon: 'chart',
    title: 'Progreso claro',
    text: 'Minutos leídos, libros terminados y porcentaje de comprensión, en un solo vistazo.',
  },
  {
    icon: 'target',
    title: 'Misiones a tu medida',
    text: 'Asigna un libro, una fecha límite y una recompensa real, como una salida al cine.',
  },
  {
    icon: 'clock',
    title: 'Tiempo de pantalla bajo control',
    text: 'Define un límite diario y un descanso nocturno. La app se pausa sola.',
  },
  {
    icon: 'lock',
    title: 'Zona de padres con PIN',
    text: 'Tus ajustes, compras y recompensas quedan protegidos con un PIN que solo tú conoces.',
  },
] as const;

export const books = [
  { title: 'Cuentos de la selva', author: 'Horacio Quiroga', age: '8 a 12 años', world: 'Animales', colors: ['#34be9c', '#0f766e'] },
  { title: 'El patito feo', author: 'Hans Christian Andersen', age: '5 a 7 años', world: 'Fantasía', colors: ['#fbbf24', '#f59e0b'] },
  { title: 'Pinocho', author: 'Carlo Collodi', age: '7 a 10 años', world: 'Aventura', colors: ['#f472b6', '#be185d'] },
  { title: 'Alicia en el país de las maravillas', author: 'Lewis Carroll', age: '9 a 12 años', world: 'Fantasía', colors: ['#8b5cf6', '#5b21b6'] },
  { title: 'El libro de la selva', author: 'Rudyard Kipling', age: '9 a 12 años', world: 'Aventura', colors: ['#22c55e', '#166534'] },
  { title: 'Caperucita Roja', author: 'Charles Perrault', age: '5 a 7 años', world: 'Misterio', colors: ['#f87171', '#b91c1c'] },
] as const;

export const research = [
  { value: '14', label: 'familias entrevistadas' },
  { value: '2', label: 'especialistas en psicología infantil' },
  { value: '2', label: 'rondas de pruebas con padres' },
] as const;

export const insights = [
  'Temen que insistir demasiado termine alejando a sus hijos de los libros.',
  'Quieren ser vistos como compañeros de lectura, no solo como quienes exigen.',
  'Les frustra no tener más tiempo para acompañar la lectura en casa.',
] as const;

export const plans = [
  {
    name: 'Explorador',
    price: '0',
    period: 'para siempre',
    description: 'Para conocer Lectoria.',
    features: ['1 perfil de lector', '5 libros al mes', 'Tori con 10 preguntas al día', 'Misiones básicas'],
    highlighted: false,
  },
  {
    name: 'Familiar',
    price: '9.90',
    period: 'al mes',
    description: 'Todo para formar el hábito.',
    features: [
      '1 perfil de lector',
      'Biblioteca completa',
      'Tori sin límites',
      'Trivias, rachas y cofre de premios',
      'Panel de padres y control de pantalla',
    ],
    highlighted: true,
  },
  {
    name: 'Familiar Plus',
    price: '19.90',
    period: 'al mes',
    description: 'Para familias con varios lectores.',
    features: [
      'Hasta 4 perfiles de lector',
      'Todo lo del plan Familiar',
      'Retos en familia',
      'Reporte semanal por correo',
    ],
    highlighted: false,
  },
] as const;

export const faqs = [
  {
    question: '¿Para qué edades es Lectoria?',
    answer:
      'Para niños de 5 a 12 años. La biblioteca, las trivias y la forma en que Tori conversa se adaptan a la edad de cada lector.',
  },
  {
    question: '¿De dónde vienen los libros?',
    answer:
      'Usamos obras de dominio público y cuentos ilustrados con licencias abiertas que permiten compartirlos. Cada libro se revisa antes de entrar a la biblioteca y muestra los créditos de su autor.',
  },
  {
    question: '¿Es seguro que mi hijo hable con Tori?',
    answer:
      'Tori solo conversa sobre lecturas, palabras y preguntas de los libros. No pide datos personales y desde el panel de padres puedes revisar sus conversaciones.',
  },
  {
    question: '¿Cómo controlo el tiempo de pantalla?',
    answer:
      'Desde la zona de padres defines un límite diario de minutos y un horario de descanso nocturno. Al llegar al límite, la app se pausa hasta el día siguiente.',
  },
  {
    question: '¿Puedo cancelar cuando quiera?',
    answer: 'Sí. La suscripción es mensual y puedes cancelarla en cualquier momento, sin penalidades.',
  },
  {
    question: '¿Cuándo estará disponible?',
    answer:
      'Lectoria está en desarrollo. Si te unes a la lista de espera, te avisaremos primero y tendrás un precio especial de lanzamiento.',
  },
] as const;
