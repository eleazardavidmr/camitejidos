import { Product, Review } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Llavero Amigurumi',
    description: 'Pequeño compañero tejido para llevar tus llaves con estilo.',
    detailedDescription: 'Este tierno llavero de abejita está tejido con hilo 100% de algodón mercerizado de alta calidad. Cada abejita es elaborada a mano pacientemente, cuidando que el relleno sea suave y firme a la vez, lo que la hace sumamente resistente al uso diario. Es ideal para decorar tus llaves, bolsos o mochilas.',
    price: 15000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaO1Sj0b7lwwru4OGHrTQcZvyaNQzFhGgG9DW5wj-OxmR0GfParc7-wnuqYsZ7vvXkm-dkOaYKlbmxVshEFQ6Aa35B01w6e1uKP6MUHhLwAP7DtLHd3oVz794ZxwD5JvzkmSG4dFS7htkLdkbZZaH7wtjBxgY4jQ1Lf8JMRcpHjGXP9FrmGJGtGdg3xl73BJxlIi_QfdxeBOev2fpgHIyhEyizgeRrcdatMCBe9xPCzXodrKr4b5YdXNVP8ibjlusF86Ck_iwr6kOw',
    category: 'amigurumis',
    features: ['Tejido 100% a mano', 'Hilo de algodón mercerizado antialérgico', 'Medida aproximada: 6 cm de largo', 'Argolla metálica de gran durabilidad incluida', 'Perfecto para obsequiar'],
    rating: 4.9,
    sizeOptions: ['Estándar'],
    colorOptions: [
      { name: 'Amarillo & Negro clásico', hex: '#EAB308' },
      { name: 'Rosado Pastel', hex: '#F472B6' },
      { name: 'Azul Cielo', hex: '#60A5FA' }
    ]
  },
  {
    id: '2',
    name: 'Flores Tejidas',
    description: 'Flores eternas que nunca se marchitan, hechas punto a punto.',
    detailedDescription: 'Un hermoso arreglo de pequeñas rosas y flores silvestres en maceta o en tallo individual. Representan el detalle romántico perfecto que alegrará cualquier habitación permanentemente. Elaboradas con hilaza premium con consistencia que evita la deformación con el paso del tiempo.',
    price: 20000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2sZ6cmwqu5PS0nt8tgF2SYnVPsdWyVz6CpHGxi0qENGZuHszyLrl7i-1Ow8iQjCLG1u0mwsMIbFnNA5F5rdUFcY6l6nUG1_DDWfusQTlIIIUcss52P8Lu8atDVqE_JoXotsQh-3mIEOgy890pJgvRAdeIejNn5hzp1u12r6ROuS9dAHaRGQVGq-kuCygWmLHhT8FxkljlRa82HJ2RYlLWTERmmsj5q6sezWaT0zxyhYepUHGWCxOKSXPLbuAHsKgVg_mZqeXbI8UD',
    category: 'flores',
    features: ['No se marchitan nunca', 'Incluye soporte rígido interno en el tallo', 'Colores vivos y resistentes a la luz', 'Lavable a mano delicadamente', 'Hecho con hilaza de microfibra de tacto de seda'],
    rating: 5.0,
    sizeOptions: ['Tallo individual', 'Macetita decorativa'],
    colorOptions: [
      { name: 'Durazno suave & Rosa', hex: '#FDBA74' },
      { name: 'Rojo Pasión', hex: '#DC2626' },
      { name: 'Amarillo Girasol', hex: '#FBBF24' }
    ]
  },
  {
    id: '3',
    name: 'Bikini Crochet',
    description: 'Diseño artesanal ajustado a tu medida para brillar al sol.',
    detailedDescription: 'Siente la frescura y la exclusividad del tejido a mano. Este bikini a crochet está elaborado con hilos de algodón elástico especiales para trajes de baño que no retienen agua excesiva y se ajustan al cuerpo con precisión. Su patrón entrelazado tupido garantiza discreción y un encanto veraniego inigualable.',
    price: 80000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfRHk0x1cTkQQO8cg74BTbwogvMcJi4OCkTEFrKXuJBVstlVgCghr7YrVDAdrqTR6dgYcr09UenaYJI2FnmT9goFZX1bjd0sef-x_kSRFn3OcQnFkgCcOaCTBEVPc82ch4icA220CWs6laT1ijNfruRwmic21ViGjKvYoiU6OiOSsYb3hB1lriEJC2bDYVhoTAgyeTx2DMcU_v5-lCBNEsRzKElSOF4C4SjMtQyfAsSUUy5eHxsHJM6e9z6ESwct5BW9fn2YafYZGY',
    category: 'bikinis',
    features: ['Hebra especial de secado rápido', 'Revestimiento interno de lycra opcional para máxima comodidad', 'Copas moldeables incluidas', 'Ajustable con lazos trenzados artesanales', 'Tejido denso que no trasparenta'],
    rating: 4.8,
    sizeOptions: ['XS', 'S', 'M', 'L'],
    colorOptions: [
      { name: 'Terracota Boho', hex: '#C2410C' },
      { name: 'Crudo Natural', hex: '#F5F5F4' },
      { name: 'Negro Elegante', hex: '#1C1917' },
      { name: 'Verde Oliva', hex: '#3F6212' }
    ]
  },
  {
    id: '4',
    name: 'Amigurumi Personalizado',
    description: 'Tus personajes favoritos transformados en ternura tejida.',
    detailedDescription: '¿Quieres a tu mascota, personaje de anime, un osito clásico o tu propio retrato en crochet? Lo tejemos por ti. Enviando una referencia creamos una obra tridimensional tierna, con detalles cosidos firmemente ideales para niños y coleccionistas.',
    price: 50000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCA6MQkJPA0thfnNpS-KuhPiqyFfqkk5PLC3Y0q1eD_EwNs824IEoXwu3B7MjviQBVdmcYERtPjjEosHMdsBrU6_RBVyQa4bSPg5tQWk_HlpEdmx9fxiWrbsNX0iC31ht92tOLmG1Q8DcbdRbTyWfaMWQIjuBi7s2EUgXtMJ0g3xOTm-A9PLu_CRo-ycurdJm2BxECcRnXkhrIFvdCF2WyJaz7QqWvh77pkhxwdUvpABa7_cv87144-CDy5ABjJk5mNBRePOwQAX6GE',
    category: 'amigurumis',
    features: ['Diseño 100% adaptado a tu referencia', 'Ojos de seguridad con broche posterior a prueba de niños', 'Relleno de fibra siliconada que recupera su forma después de lavarse', 'Hilos con certificación de seguridad textil'],
    rating: 5.0,
    sizeOptions: ['Pequeño (10-15 cm)', 'Mediano (20-25 cm)', 'Grande (30-35 cm)'],
    colorOptions: [
      { name: 'Oso Clásico / Ropa Personalizable', hex: '#8B5A2B' },
      { name: 'Colores a elegir bajo tu idea', hex: '#E8D5C0' }
    ]
  },
  {
    id: '5',
    name: 'Llavero Decorativo',
    description: 'Detalles sutiles para personalizar tus bolsos y accesorios.',
    detailedDescription: 'Llaveros tipo correa trenzada, motivos florales mini o plumas boho con hilos texturizados de algodón de primera. Dan un toque chic, rústico y sumamente hogareño a tus llaves del carro, cartera o diario íntimo.',
    price: 12000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3IbhUfyK_tDoRYWCJTZCHM6ipRXso5Bbi4K0hHHgLvc_GYQtPYECBlQ7My7WL0yNMnM3lN4GXIQLdJGcy1d3TKdxIMYhFfGiIOIB0tlLMIc6pRoHyaVn3aKlHtuUA2--L7ZiFAqjkcJ1cGmOuoyYL4b65aYWM7kpsgmoGjYMQhXMAoOkRY6Q1XTFyUyIVnWkFptMe7iXpmItw2HkTZ2x4ZvwQ15yrK7Fn554-pOiIryq_Ljlkq6FDNt5k-DUTNMkKByn2mbOXrgKs',
    category: 'llaveros',
    features: ['Trenzado firme resistente al roce', 'Mosquetón dorado o plateado clásico a elegir', 'Colores pastel combinables', 'Hecho con hilos recuperados sustentables'],
    rating: 4.7,
    sizeOptions: ['Estándar (10-12 cm)'],
    colorOptions: [
      { name: 'Lila / Melocotón / Menta tricolor', hex: '#D8B4FE' },
      { name: 'Rosa Pastel', hex: '#F9A8D4' },
      { name: 'Menta Fresco', hex: '#A7F3D0' }
    ]
  },
  {
    id: '6',
    name: 'Ramo de Flores Tejidas',
    description: 'Un regalo inolvidable que conserva su belleza para siempre.',
    detailedDescription: 'Nuestro artículo estrella de regalos. Un buqué florido premium armado delicadamente por Cami, envuelto en papel kraft grueso de diseñador con un elegante moño satinado. Contiene un girasol central majestuoso, tulipanes esponjosos y espigas de lavanda perfumadas.',
    price: 55000,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0hNxMI4foySPhGmQ_xTyg7Fc4zDH6QEIvIpbQN6L79S96TYq-HnDqPtQIwF9EabQTCy-K5km7ZPAiA7CvrapxX-p9u2MKCDvtLLwGA5Yk8ayik0HoREdzSFDkACzRV1EFjP6HuK2DLugASZXG6ObHjG9jkhSqMkoR_NlhazBmDfpqs2edbBkBgY6Hpi24R2e4mpN1OztN4QlpCTV9rBCJsPv7W4TGMjUrfeKoJOSG1goxIvxmHp76tmsd8axBygyQjZTSMy6Wjc50',
    category: 'flores',
    features: ['Estructura rígida de ramo que se sostiene de pie', 'Combinación variada de 7 a 9 flores a mano', 'Envoltura de lujo en papel resistente al agua', 'Tarjeta de regalo manuscrita opcional sin costo extra'],
    rating: 5.0,
    sizeOptions: ['Ramo Mediano (7 piezas)', 'Ramo Grande Imperial (12 piezas)'],
    colorOptions: [
      { name: 'Girasoles & Lavanda mixta', hex: '#F59E0B' },
      { name: 'Tulipanes rosados & eucalipto', hex: '#EC4899' }
    ]
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Mariana G.',
    rating: 5,
    comment: 'El amigurumi que pedí para mi sobrina superó mis expectativas. La calidad del tejido es increíble y se nota el amor en cada detalle.',
    date: 'Hace 3 días',
    avatarColor: 'bg-rose-100 text-rose-700',
    isVerified: true
  },
  {
    id: '2',
    name: 'Laura S.',
    rating: 5,
    comment: 'Mi bikini a medida es perfecto. Se ajusta muy bien y el material es súper suave. Sin duda volveré a pedir.',
    date: 'Hace 1 semana',
    avatarColor: 'bg-orange-100 text-orange-700',
    isVerified: true
  },
  {
    id: '3',
    name: 'Paula V.',
    rating: 5,
    comment: 'El ramo de flores tejidas fue el regalo perfecto para mi mamá. Le encantó saber que nunca se van a marchitar. ¡Hermoso trabajo!',
    date: 'Hace 2 semanas',
    avatarColor: 'bg-pink-100 text-pink-700',
    isVerified: true
  }
];

export const FAQS = [
  {
    question: '¿Hacen envíos a toda Colombia? ¿Cuánto tardan?',
    answer: '¡Sí! Realizamos envíos nacionales de manera segura mediante transportadoras reconocidas como Servientrega e Interrapidísimo. Para ciudades principales (como Bogotá, Medellín, Cali, Barranquilla) toma de 2 a 3 días hábiles tras terminar el tejido. El costo ronda entre $10.000 y $15.000 COP, o es gratis para compras superiores a $120.000 COP.'
  },
  {
    question: '¿Cómo puedo lavar y cuidar mis piezas de crochet?',
    answer: 'Para que duren perfectas toda la vida, te recomendamos: 1) Lavarlas siempre a mano con agua fría y jabón suave para prendas delicadas. 2) No retorcer ni exprimir con fuerza; presiona con suavidad con una toalla para retirar el exceso de agua. 3) Secar sobre una superficie plana a la sombra (nunca colgarlas mojadas o se estirarán, ni las viertas en la secadora térmica).'
  },
  {
    question: '¿Con cuánta anticipación debo hacer un encargo personalizado?',
    answer: 'El tejido a mano requiere su tiempo. Para llaveros pequeños o flores individuales, el tiempo aproximado es de 3 a 5 días. Para bikinis completos o amigurumis personalizados medianos, toma entre 8 y 12 días calendario según la complejidad y la agenda de pedidos. Si lo necesitas para un regalo con fecha puntual, te sugerimos pedirlo con un mínimo de 2 semanas de anticipación.'
  },
  {
    question: '¿Qué formas de pago aceptan?',
    answer: 'Aceptamos transferencias por Bancolombia, Nequi, Daviplata y pagos directos con tarjetas mediante links seguros de pago. Al momento de coordinar tu pedido personalizado por WhatsApp o Instagram, te daremos las instrucciones de pago. Usualmente se abona el 50% de anticipo para separar insumos y agenda, y el 50% sobrante al concluir la pieza antes del envío.'
  }
];
