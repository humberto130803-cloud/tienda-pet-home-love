export const siteConfig = {
  name: 'Tienda Pet Home Love',
  tagline: 'Porque tu mascota merece lo mejor',
  slogan: 'Amor, cuidado y calidad para tus compañeros peludos',
  description:
    'Tu tienda de confianza para todo lo que necesitan tus mascotas. Alimentos premium, accesorios, juguetes y mucho más en el corazón de Panamá.',

  location: {
    address: 'Calle Pino, Panamá',
    city: 'Ciudad de Panamá',
    country: 'Panamá',
    mapQuery: 'Tienda+Pet+Home+Love+Calle+Pino+Panama',
  },

  contact: {
    phone: null,
    whatsapp: null,
    whatsappMessage:
      'Hola%2C%20me%20gustar%C3%ADa%20saber%20m%C3%A1s%20sobre%20sus%20productos%20para%20mascotas.',
    email: null,
    instagram: null,
    facebook: null,
  },

  hours: [
    { day: 'Lunes – Viernes', time: 'Por confirmar' },
    { day: 'Sábado', time: 'Por confirmar' },
    { day: 'Domingo', time: 'Por confirmar' },
  ],

  services: [
    {
      id: 'alimentos',
      title: 'Alimentos Premium',
      description:
        'Nutrición balanceada y de alta calidad para perros, gatos, aves, peces y más. Marcas reconocidas y opciones naturales.',
      icon: 'food',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9a36955?w=600&q=80',
    },
    {
      id: 'accesorios',
      title: 'Accesorios & Juguetes',
      description:
        'Camas cómodas, correas, arneses, transportadoras y juguetes para que tu mascota esté siempre feliz.',
      icon: 'accessories',
      image: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=600&q=80',
    },
    {
      id: 'higiene',
      title: 'Higiene & Cuidado',
      description:
        'Shampoos, cepillos, perfumes, ropa y todo para que tu mascota luzca y se sienta increíble.',
      icon: 'hygiene',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80',
    },
    {
      id: 'salud',
      title: 'Salud & Bienestar',
      description:
        'Suplementos vitamínicos, antiparasitarios y productos especializados para el bienestar integral de tu mascota.',
      icon: 'health',
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80',
    },
    {
      id: 'ropa',
      title: 'Moda & Ropa',
      description:
        'Outfits adorables, disfraces y accesorios de moda para que tu mascota se vea de lo mejor.',
      icon: 'clothing',
      image: 'https://images.unsplash.com/photo-1611003229116-7e0f1b5e41f3?w=600&q=80',
    },
    {
      id: 'asesoria',
      title: 'Asesoría Nutricional',
      description:
        'Orientación personalizada para elegir la mejor alimentación según la raza, edad y condición de salud de tu mascota.',
      icon: 'advice',
      image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
    },
  ],

  categories: [
    { name: 'Perros', emoji: '🐕', description: 'Todo para tu fiel compañero' },
    { name: 'Gatos', emoji: '🐈', description: 'Mimo y confort felino' },
    { name: 'Aves', emoji: '🦜', description: 'Colorido y alegre hogar' },
    { name: 'Peces', emoji: '🐠', description: 'Mundo acuático perfecto' },
  ],

  whyUs: [
    {
      title: 'Amor por los Animales',
      description:
        'Somos amantes de las mascotas. Cada producto que ofrecemos está seleccionado con cuidado y devoción.',
      icon: 'heart',
    },
    {
      title: 'Productos de Calidad',
      description:
        'Solo trabajamos con marcas de confianza y productos que garantizan el bienestar de tus compañeros.',
      icon: 'star',
    },
    {
      title: 'Atención Personalizada',
      description:
        'Te ayudamos a elegir lo mejor para tu mascota. Nuestro equipo está listo para orientarte con cariño.',
      icon: 'care',
    },
    {
      title: 'Precios Accesibles',
      description:
        'Creemos que el amor no debe ser un lujo. Precios justos y opciones para todos los bolsillos.',
      icon: 'price',
    },
  ],

  reviews: [
    {
      name: 'María González',
      text: 'Excelente atención y productos de muy buena calidad. Mi perrito quedó feliz con su nueva cama. ¡Los recomiendo totalmente!',
      rating: 5,
      pet: '🐕',
    },
    {
      name: 'Carlos Rodríguez',
      text: 'Los mejores precios del sector. Siempre encuentro todo lo que necesito para mis mascotas. Un lugar con mucho amor.',
      rating: 5,
      pet: '🐈',
    },
    {
      name: 'Ana Martínez',
      text: 'Me encanta la variedad de productos que tienen. El servicio es muy amable y profesional. ¡Mi gato está feliz!',
      rating: 5,
      pet: '🐈',
    },
  ],

  faq: [
    {
      q: '¿Qué tipos de mascotas atienden?',
      a: 'Tenemos productos para perros, gatos, aves, peces, conejos y muchas otras mascotas. ¡Pregunta por tu compañero favorito!',
    },
    {
      q: '¿Ofrecen entregas a domicilio?',
      a: 'Consulta con nosotros sobre disponibilidad de delivery en tu zona de Panamá. Estamos trabajando para llegar a más hogares.',
    },
    {
      q: '¿Tienen asesoría en nutrición animal?',
      a: 'Sí, contamos con orientación para ayudarte a elegir el alimento ideal según la raza, edad y necesidades de tu mascota.',
    },
    {
      q: '¿Cómo puedo saber si un producto es adecuado para mi mascota?',
      a: 'Nuestro equipo está listo para orientarte. Visítanos o escríbenos para recibir atención personalizada.',
    },
    {
      q: '¿Aceptan pagos con tarjeta?',
      a: 'Por favor consulta directamente con la tienda sobre los métodos de pago disponibles al momento de tu visita.',
    },
  ],

  images: {
    hero: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=1920&q=80',
    hero2: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1920&q=80',
    about: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900&q=80',
    cta: 'https://images.unsplash.com/photo-1530126483408-aa533e55bdb2?w=1200&q=80',
    dog1: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80',
    cat1: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80',
    dog2: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
    store: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=900&q=80',
  },

  developer: 'Axiom Software & AI Solutions',
  developerUrl: 'https://axiomsais.org',
}
