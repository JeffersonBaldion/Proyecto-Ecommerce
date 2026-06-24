import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Air Max Alpha Core',
    brand: 'Nike',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
    description: 'Los Air Max Alpha Core combinan lo último en tecnología de amortiguación Air Max con una estructura ultraligera. Ideales para entrenamientos de alta intensidad y carreras urbanas diarias. Brindan excelente estabilidad lateral.',
    category: 'Running',
    color: ['Rojo Carmesi', 'Negro Obsidiana', 'Blanco Puro'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.8,
    reviewsCount: 3,
    featured: true,
    stock: 12,
    reviews: [
      {
        id: 'rev-1-1',
        userName: 'Mateo Fernández',
        rating: 5,
        comment: 'Comodísimos para correr por asfalto. La amortiguación se siente impecable y el color rojo es espectacular en vivo.',
        date: '2026-05-12'
      },
      {
        id: 'rev-1-2',
        userName: 'Sofía Martínez',
        rating: 4,
        comment: 'Me encanta el diseño y el peso casi nulo. Pedí talla 39 y me queda perfecta.',
        date: '2026-05-28'
      },
      {
        id: 'rev-1-3',
        userName: 'Alejandro Pérez',
        rating: 5,
        comment: 'Calidad excelente, típica de la marca. Llevo dos semanas entrenando a diario con ellos y la suela sigue intacta.',
        date: '2026-06-02'
      }
    ]
  },
  {
    id: 'prod-2',
    name: 'Ultraboost Light Storm',
    brand: 'Adidas',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
    description: 'Presentamos la tecnología de retorno de energía definitiva con Boost Light. Diseñados para brindar un ajuste tipo calcetín con Primeknit+, manteniendo tus pies secos, cómodos y seguros en cualquier condición meteorológica.',
    category: 'Running',
    color: ['Multicolor Pastel', 'Blanco Neon', 'Gris Plata'],
    sizes: [37, 38, 39, 40, 41, 42],
    rating: 4.9,
    reviewsCount: 3,
    featured: true,
    stock: 8,
    reviews: [
      {
        id: 'rev-2-1',
        userName: 'Camila Rojas',
        rating: 5,
        comment: 'Estéticamente son una obra de arte. La comodidad del Boost es inigualable, se siente como caminar en nubes.',
        date: '2026-04-18'
      },
      {
        id: 'rev-2-2',
        userName: 'Daniel Romero',
        rating: 5,
        comment: 'Zapatillas premium de verdad. El ajuste Primeknit envuelve el pie perfectamente sin apretar de más.',
        date: '2026-05-15'
      },
      {
        id: 'rev-2-3',
        userName: 'Valentina Santos',
        rating: 4,
        comment: 'Súper ligeras. El precio es elevado pero vale totalmente la pena por la comodidad que ofrecen.',
        date: '2026-06-11'
      }
    ]
  },
  {
    id: 'prod-3',
    name: 'Jordan Retro High Midnight',
    brand: 'Jordan',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80',
    description: 'El clásico atemporal del parqué llevado a las calles. Fabricados en cuero de grano entero con detalles premium y la clásica amortiguación Air-Sole encapsulada para mantener el estilo retro y la comodidad en todo momento.',
    category: 'Basketball',
    color: ['Negro Carbono', 'Gris Humo', 'Blanco/Negro'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    rating: 4.7,
    reviewsCount: 2,
    featured: true,
    stock: 5,
    reviews: [
      {
        id: 'rev-3-1',
        userName: 'Lucas Silva',
        rating: 5,
        comment: 'De colección. El cuero es de buenísima calidad, el tallaje es normal. Combinan con todo.',
        date: '2026-05-20'
      },
      {
        id: 'rev-3-2',
        userName: 'Santiago Vega',
        rating: 4,
        comment: 'Increíble silueta clásica. Al inicio el cuero se siente un poco rígido, pero tras un par de usos se adaptan perfectamente.',
        date: '2026-06-05'
      }
    ]
  },
  {
    id: 'prod-4',
    name: 'RS-X Cyber Retro',
    brand: 'Puma',
    price: 109.99,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
    description: 'Vuelve el volumen retrofuturista de los años 80 con un toque cibernético de los videojuegos. La tecnología Running System de Puma ofrece una amortiguación excepcional con una entresuela de PU ligera y llamativa.',
    category: 'Lifestyle',
    color: ['Blanco/Verde Tech', 'Blanco/Rosa', 'Negro/Fluorescente'],
    sizes: [36, 37, 38, 39, 40, 41, 42],
    rating: 4.5,
    reviewsCount: 2,
    featured: false,
    stock: 15,
    reviews: [
      {
        id: 'rev-4-1',
        userName: 'Isabela Cruz',
        rating: 4,
        comment: 'Estilo chunky muy bonito. Son súper cómodas y la plataforma da buena altura sin sentirse pesadas.',
        date: '2026-05-01'
      },
      {
        id: 'rev-4-2',
        userName: 'Andrés López',
        rating: 5,
        comment: 'La plantilla es sumamente blanda. Me las pongo para caminatas largas y el pie de verdad descansa mucho.',
        date: '2026-05-22'
      }
    ]
  },
  {
    id: 'prod-5',
    name: 'Classic Vintage Classic',
    brand: 'Reebok',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80',
    description: 'El ADN original del atletismo minimalista. Una silueta elegante construida en piel suave con la icónica marca Reebok lateral. Una zapatilla sobria, cómoda y perfecta para un guardarropa casual minimalista.',
    category: 'Lifestyle',
    color: ['Blanco Crudo', 'Blanco/Goma', 'Azul Marino'],
    sizes: [37, 38, 39, 40, 41, 42, 43],
    rating: 4.6,
    reviewsCount: 2,
    featured: false,
    stock: 20,
    reviews: [
      {
        id: 'rev-5-1',
        userName: 'Gabriel Ortiz',
        rating: 4,
        comment: 'Básicos indispensables. El cuero vintage tiene un aspecto genial y la suela de caramelo (gum sole) es perfecta.',
        date: '2026-04-10'
      },
      {
        id: 'rev-5-2',
        userName: 'Laura Méndez',
        rating: 5,
        comment: 'Son súper fáciles de limpiar. Son comodísimas y el diseño atemporal nunca pasa de moda.',
        date: '2026-05-18'
      }
    ]
  },
  {
    id: 'prod-6',
    name: 'ZoomX VaporFly Pro',
    brand: 'Nike',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80',
    description: 'La zapatilla de competición para maratón por excelencia. Equipadas con espuma ZoomX reactiva y una placa de fibra de carbono Flyplate que te impulsa hacia adelante en cada paso. Prepárate para batir todos tus récords personales.',
    category: 'Running',
    color: ['Verde Neon/Azul', 'Naranja Electrico', 'Blanco Carbono'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.9,
    reviewsCount: 2,
    featured: true,
    stock: 4,
    reviews: [
      {
        id: 'rev-6-1',
        userName: 'Esteban Delgado',
        rating: 5,
        comment: 'De verdad sientes el impulso hacia adelante en cada zancada. Es como tener resortes. Bajé mi marca personal de 10K con ellas.',
        date: '2026-06-01'
      },
      {
        id: 'rev-6-2',
        userName: 'Paula Benítez',
        rating: 5,
        comment: 'Zapatillas de carreras insuperables. Son frágiles en cuanto a durabilidad por la espuma suave, pero el rendimiento es increíble.',
        date: '2026-06-15'
      }
    ]
  },
  {
    id: 'prod-7',
    name: 'Air Jordan 1 Blue Lagoon',
    brand: 'Jordan',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=500&q=80',
    description: 'La combinación perfecta de herencia histórica de la NBA y el espíritu fresco del océano. Confeccionadas con paneles de nubuck y cuero pulido en azul celeste y blanco nítido, ofrecen el clásico ajuste alto de los 80.',
    category: 'Basketball',
    color: ['Azul Celeste/Blanco', 'Azul Rey/Negro', 'Blanco/Gris'],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    rating: 4.8,
    reviewsCount: 2,
    featured: false,
    stock: 6,
    reviews: [
      {
        id: 'rev-7-1',
        userName: 'Joaquín Castro',
        rating: 5,
        comment: 'El color celeste es increíble, llama mucho la atención en la calle. Un par icónico en mi armario.',
        date: '2026-05-15'
      },
      {
        id: 'rev-7-2',
        userName: 'Patricia Suárez',
        rating: 4,
        comment: 'Muy cómodas e ideales para vestir a media bota. No dudes en comprarlas si las pillas en stock.',
        date: '2026-06-08'
      }
    ]
  },
  {
    id: 'prod-8',
    name: 'Charged Rogue Swift',
    brand: 'Under Armour',
    price: 94.99,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
    description: 'Logra tu mejor tiempo con la amortiguación híbrida doble de Charged Cushioning y Micro G. Ofrece la combinación ideal de absorción de impactos, estabilidad en el talón e impulso inicial activo.',
    category: 'Training',
    color: ['Negro/Naranja Cobalto', 'Gris Humo', 'Azul Marino'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.4,
    reviewsCount: 2,
    featured: false,
    stock: 18,
    reviews: [
      {
        id: 'rev-8-1',
        userName: 'Diego Castillo',
        rating: 4,
        comment: 'Muy estables para el gimnasio. Excelentes para sentadillas y saltos de cajón. El material es bastante transpirable.',
        date: '2026-05-10'
      },
      {
        id: 'rev-8-2',
        userName: 'Marta Gil',
        rating: 5,
        comment: 'Relación calidad-precio asombrosa. Un calzado sólido para crossfit o entrenamiento funcional pesado.',
        date: '2026-05-30'
      }
    ]
  },
  {
    id: 'prod-9',
    name: 'Pegasus Boost Infinity',
    brand: 'Nike',
    price: 139.99,
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=500&q=80',
    description: 'El clásico caballo de batalla con las mejores especificaciones de amortiguación. Un calzado duradero perfecto tanto para principiantes como para maratonistas profesionales.',
    category: 'Running',
    color: ['Blanco/Naranja', 'Negro/Gris', 'Azul Neon'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.7,
    reviewsCount: 1,
    featured: false,
    stock: 14,
    reviews: [
      {
        id: 'rev-9-1',
        userName: 'Pedro Alcázar',
        rating: 5,
        comment: 'Un clásico que nunca falla. El soporte del talón es impecable.',
        date: '2026-06-10'
      }
    ]
  },
  {
    id: 'prod-10',
    name: 'NMD City Explorer',
    brand: 'Adidas',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=500&q=80',
    description: 'Zapatilla urbana de alta gama que fusiona la comodidad de la entresuela Boost con un estilo minimalista. Diseñadas para exploradores urbanos que valoran la elegancia y el soporte.',
    category: 'Lifestyle',
    color: ['Gris Eclipse', 'Negro Mate', 'Blanco Invierno'],
    sizes: [37, 38, 39, 40, 41, 42, 43],
    rating: 4.6,
    reviewsCount: 1,
    featured: false,
    stock: 11,
    reviews: [
      {
        id: 'rev-10-1',
        userName: 'Carolina Herrera',
        rating: 4,
        comment: 'Me encanta el diseño futurista y se siente súper cómodo para andar todo el día.',
        date: '2026-04-25'
      }
    ]
  },
  {
    id: 'prod-11',
    name: 'Air Jordan 4 Tech Grey',
    brand: 'Jordan',
    price: 219.99,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
    description: 'Regresa uno de los modelos más cotizados por los sneakerheads. Con sus característicos paneles de malla y soportes laterales que cambiaron la historia del calzado.',
    category: 'Basketball',
    color: ['Gris Cemento', 'Negro/Rojo', 'Blanco/Azul'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    rating: 4.9,
    reviewsCount: 1,
    featured: true,
    stock: 3,
    reviews: [
      {
        id: 'rev-11-1',
        userName: 'Federico Rojas',
        rating: 5,
        comment: 'Espectacular pieza de colección. 100% auténticos acabados retro.',
        date: '2026-06-12'
      }
    ]
  },
  {
    id: 'prod-12',
    name: 'Clyde All-Pro Clyde',
    brand: 'Puma',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
    description: 'Inspiradas en el legendario estilo de Walt Frazier. Equipadas con amortiguación ProFoam+ de alta respuesta y tracción direccional excelente para cortes rápidos.',
    category: 'Basketball',
    color: ['Blanco/Rojo', 'Negro/Oro', 'Azul Eléctrico'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.5,
    reviewsCount: 1,
    featured: false,
    stock: 9,
    reviews: [
      {
        id: 'rev-12-1',
        userName: 'Carlos Duarte',
        rating: 4,
        comment: 'La suela agarra genial en la duela. Perfectas para bases corredores.',
        date: '2026-05-14'
      }
    ]
  },
  {
    id: 'prod-13',
    name: 'Club C 85 Vintage',
    brand: 'Reebok',
    price: 84.99,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80',
    description: 'El estilo icónico de las canchas de tenis de los ochenta. La suave piel tiza y la entresuela de EVA ligera te dan el balance perfecto de herencia y durabilidad.',
    category: 'Lifestyle',
    color: ['Tiza/Verde', 'Tiza/Azul', 'Blanco Completo'],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    rating: 4.8,
    reviewsCount: 1,
    featured: false,
    stock: 25,
    reviews: [
      {
        id: 'rev-13-1',
        userName: 'Juliana Díaz',
        rating: 5,
        comment: 'Las zapatillas más combinables del mundo. El cuero es súper maleable.',
        date: '2026-06-03'
      }
    ]
  },
  {
    id: 'prod-14',
    name: 'Project Rock 5 Iron',
    brand: 'Under Armour',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
    description: 'Creadas en colaboración con Dwayne Johnson. Diseñadas para que rompas tus marcas de levantamiento de peso con la base UA TriBase de máxima estabilidad.',
    category: 'Training',
    color: ['Negro Hierro', 'Gris Metal', 'Oro/Negro'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    rating: 4.7,
    reviewsCount: 1,
    featured: true,
    stock: 7,
    reviews: [
      {
        id: 'rev-14-1',
        userName: 'Ramiro Valenzuela',
        rating: 5,
        comment: 'Excelentes para Crossfit pesado y levantamiento olímpico. Brutal soporte.',
        date: '2026-05-27'
      }
    ]
  },
  {
    id: 'prod-15',
    name: 'Metcon 9 Amp',
    brand: 'Nike',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
    description: 'El estándar de oro para el entrenamiento funcional de alta exigencia. La placa Hyperlift en el talón es aún más grande para darte la mayor estabilidad posible en sentadillas.',
    category: 'Training',
    color: ['Camuflado/Volt', 'Gris/Rojo', 'Negro Absoluto'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.6,
    reviewsCount: 1,
    featured: false,
    stock: 13,
    reviews: [
      {
        id: 'rev-15-1',
        userName: 'Sebastián Mora',
        rating: 4,
        comment: 'Insuperable estabilidad lateral. Las inserciones plásticas protegen genial del roce de soga.',
        date: '2026-06-07'
      }
    ]
  },
  {
    id: 'prod-16',
    name: 'Forum Low Retro Luxe',
    brand: 'Adidas',
    price: 109.99,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
    description: 'El icónico modelo de básquet de los ochenta regresa con su clásica correa tobillera extraíble de velcro y un diseño de piel de grano entero súper suave.',
    category: 'Lifestyle',
    color: ['Blanco/Azul Rey', 'Blanco/Negro', 'Rosa Pastel'],
    sizes: [36, 37, 38, 39, 40, 41, 42],
    rating: 4.5,
    reviewsCount: 1,
    featured: false,
    stock: 15,
    reviews: [
      {
        id: 'rev-16-1',
        userName: 'Erick Castillo',
        rating: 4,
        comment: 'Muy estéticas y resistentes. El velcro de tobillo les da muchísima personalidad.',
        date: '2026-05-19'
      }
    ]
  },
  {
    id: 'prod-17',
    name: 'Max Aura 5 Jump',
    brand: 'Jordan',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=500&q=80',
    description: 'Zapatillas de basket de gran durabilidad inspiradas en el ADN retro del AJ3. La unidad Air visible en el talón absorbe el impacto de tus saltos con elegancia.',
    category: 'Basketball',
    color: ['Blanco/Rojo Toro', 'Negro/Gris', 'Negro Completo'],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    rating: 4.7,
    reviewsCount: 1,
    featured: false,
    stock: 10,
    reviews: [
      {
        id: 'rev-17-1',
        userName: 'Tomás Vargas',
        rating: 5,
        comment: 'Uso diario y juego recreativo. Una de las siluetas más cómodas.',
        date: '2026-06-11'
      }
    ]
  },
  {
    id: 'prod-18',
    name: 'Nano X3 Adventure',
    brand: 'Reebok',
    price: 139.99,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80',
    description: 'El calzado de entrenamiento definitivo ahora adaptado para exteriores. Cuenta con suela con tacos de alta tracción y un chasis protector robusto para resistir todo.',
    category: 'Training',
    color: ['Verde Oliva/Negro', 'Terracota/Gris', 'Azul Océano'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.6,
    reviewsCount: 1,
    featured: false,
    stock: 12,
    reviews: [
      {
        id: 'rev-18-1',
        userName: 'Mariana Fuentes',
        rating: 4,
        comment: 'Excelentes para entrenar fuera del gym o senderos rocosos rápidos.',
        date: '2026-05-31'
      }
    ]
  },
  {
    id: 'prod-19',
    name: 'Deviate Nitro Elite 2',
    brand: 'Puma',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
    description: 'La obra maestra de carreras de Puma. Súper infundida con la espuma Nitrogenada Nitro Elite y una placa de fibra de carbono PowerPlate para un despegue enérgico.',
    category: 'Running',
    color: ['Naranja Flúor', 'Azul Eléctrico', 'Blanco/Negro'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.9,
    reviewsCount: 1,
    featured: true,
    stock: 5,
    reviews: [
      {
        id: 'rev-19-1',
        userName: 'Roberto Giraldo',
        rating: 5,
        comment: 'La espuma Nitro Elite es mágica. Súper reactivo y se siente súper liviano.',
        date: '2026-06-02'
      }
    ]
  },
  {
    id: 'prod-20',
    name: 'TriBase Reign 5 Pro',
    brand: 'Under Armour',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
    description: 'Domina tu entrenamiento diario con este calzado de gran estabilidad. La parte superior de UA Warp te asegura un bloqueo del pie inigualable en cualquier dirección.',
    category: 'Training',
    color: ['Blanco/Gris', 'Negro/Rojo', 'Azul Marino/Verde'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.4,
    reviewsCount: 1,
    featured: false,
    stock: 14,
    reviews: [
      {
        id: 'rev-20-1',
        userName: 'Claudio Quiroga',
        rating: 4,
        comment: 'Muy estables y delgadas en la suela, ideal para sentir el suelo al levantar peso.',
        date: '2026-05-18'
      }
    ]
  },
  {
    id: 'prod-21',
    name: 'Air Max 90 Infrared',
    brand: 'Nike',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
    description: 'El clásico atemporal de Tinker Hatfield. Manteniendo los elementos de diseño originales que enamoraron al mundo con sus acentos radiantes en color Infrared.',
    category: 'Lifestyle',
    color: ['Blanco/Gris/Infrared', 'Negro Completo', 'Azul Marino'],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    rating: 4.8,
    reviewsCount: 1,
    featured: true,
    stock: 8,
    reviews: [
      {
        id: 'rev-21-1',
        userName: 'Ángela Paredes',
        rating: 5,
        comment: 'Espectacular reedición de un clásico. Comodidad excelente y estilo brutal.',
        date: '2026-06-15'
      }
    ]
  },
  {
    id: 'prod-22',
    name: 'Supernova Bounce Run',
    brand: 'Adidas',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=500&q=80',
    description: 'Zapatilla de running de nivel de entrada con una entresuela híbrida Bounce y Boost. Proporciona una transición del pie sumamente suave y con excelente durabilidad.',
    category: 'Running',
    color: ['Blanco/Verde', 'Gris/Azul', 'Rosa/Negro'],
    sizes: [37, 38, 39, 40, 41, 42],
    rating: 4.3,
    reviewsCount: 1,
    featured: false,
    stock: 16,
    reviews: [
      {
        id: 'rev-22-1',
        userName: 'Rodrigo Flores',
        rating: 4,
        comment: 'Excelente relación calidad-precio para entrenar un par de veces por semana.',
        date: '2026-05-11'
      }
    ]
  },
  {
    id: 'prod-23',
    name: 'Air Jordan 11 Cherry',
    brand: 'Jordan',
    price: 224.99,
    image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=500&q=80',
    description: 'El icónico cuero de charol brillante característico del AJ11 ahora en una vibrante combinación en rojo cereza y blanco translúcido.',
    category: 'Basketball',
    color: ['Blanco/Rojo Cereza', 'Espacio profundo', 'Plata Metal'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.9,
    reviewsCount: 1,
    featured: true,
    stock: 4,
    reviews: [
      {
        id: 'rev-23-1',
        userName: 'Leonardo Peña',
        rating: 5,
        comment: 'El charol brilla hermoso. Calzan perfecto y se ven elegantes en la cancha.',
        date: '2026-06-14'
      }
    ]
  },
  {
    id: 'prod-24',
    name: 'Suede Classic XXI',
    brand: 'Puma',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=500&q=80',
    description: 'La zapatilla de gamuza premium preferida por generaciones de iconos de la música y la calle. Con sutiles detalles en oro foil en los laterales.',
    category: 'Lifestyle',
    color: ['Negro/Blanco', 'Azul/Blanco', 'Rojo/Blanco'],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    rating: 4.7,
    reviewsCount: 1,
    featured: false,
    stock: 30,
    reviews: [
      {
        id: 'rev-24-1',
        userName: 'Gisela Montenegro',
        rating: 5,
        comment: 'La gamuza es muy fina y suave. El diseño nunca pasa de moda.',
        date: '2026-05-24'
      }
    ]
  },
  {
    id: 'prod-25',
    name: 'Zig Kinetica 3 Spectrum',
    brand: 'Reebok',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80',
    description: 'Equipada con la innovadora suela en zigzag que canaliza y devuelve la energía cinética de cada paso. Cuenta con un patrón exterior de espectro degradado espectacular.',
    category: 'Training',
    color: ['Negro/Multicolor', 'Blanco/Azul Spectrum', 'Gris Neon'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.5,
    reviewsCount: 1,
    featured: false,
    stock: 14,
    reviews: [
      {
        id: 'rev-25-1',
        userName: 'Hugo Sánchez',
        rating: 4,
        comment: 'Amortiguación muy futurista y de gran retorno de energía. Ideal para saltos.',
        date: '2026-06-08'
      }
    ]
  },
  {
    id: 'prod-26',
    name: 'Charged Assert 10',
    brand: 'Under Armour',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
    description: 'Perfectas para corredores que necesitan transpirabilidad adicional y una entresuela de carga de espuma sólida que les dé un impulso dinámico adicional.',
    category: 'Running',
    color: ['Gris/Blanco', 'Negro/Verde', 'Azul Real'],
    sizes: [39, 40, 41, 42, 43, 44],
    rating: 4.3,
    reviewsCount: 1,
    featured: false,
    stock: 22,
    reviews: [
      {
        id: 'rev-26-1',
        userName: 'Beatriz Londoño',
        rating: 4,
        comment: 'Súper livianas y bien ventiladas para correr al mediodía.',
        date: '2026-04-30'
      }
    ]
  },
  {
    id: 'prod-27',
    name: 'Giannis Immortality 3',
    brand: 'Nike',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=500&q=80',
    description: 'Zapatillas de básquetbol ligeras óptimas para jugadores con un estilo de juego veloz y cambios de dirección bruscos inspirados en Giannis Antetokounmpo.',
    category: 'Basketball',
    color: ['Blanco/Azul/Negro', 'Rosa/Neon', 'Gris Antracita'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    rating: 4.6,
    reviewsCount: 1,
    featured: false,
    stock: 11,
    reviews: [
      {
        id: 'rev-27-1',
        userName: 'Esteban Ortiz',
        rating: 4,
        comment: 'Excelente estabilidad y ligereza en el talón. Espectacular diseño moderno.',
        date: '2026-05-14'
      }
    ]
  },
  {
    id: 'prod-28',
    name: 'Duramo Speed Active',
    brand: 'Adidas',
    price: 84.99,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80',
    description: 'Equipadas con amortiguación Lightstrike que te impulsa a dar el máximo esfuerzo en carreras de corta y mediana distancia. Fabricadas con una mezcla de materiales reciclados.',
    category: 'Running',
    color: ['Azul Eléctrico', 'Blanco Puro', 'Negro/Naranja'],
    sizes: [37, 38, 39, 40, 41, 42],
    rating: 4.4,
    reviewsCount: 1,
    featured: false,
    stock: 17,
    reviews: [
      {
        id: 'rev-28-1',
        userName: 'Laura Restrepo',
        rating: 5,
        comment: 'Excelente opción intermedia para entrenamientos semanales en el parque.',
        date: '2026-06-03'
      }
    ]
  },
  {
    id: 'prod-29',
    name: 'TRX Pro Extreme Fit',
    brand: 'Under Armour',
    price: 114.99,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=500&q=80',
    description: 'Perfectas para rutinas de agilidad en gimnasio o entrenamientos multifuncionales intensos. El chasis externo estabiliza de raíz el tobillo en cualquier levantamiento o flexión.',
    category: 'Training',
    color: ['Negro Absoluto', 'Gris/Fucsia', 'Verde Militar'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    rating: 4.5,
    reviewsCount: 1,
    featured: false,
    stock: 15,
    reviews: [
      {
        id: 'rev-29-1',
        userName: 'Álvaro Delgado',
        rating: 4,
        comment: 'Gran combinación de ligereza y soporte rígido para saltos laterales.',
        date: '2026-05-09'
      }
    ]
  },
  {
    id: 'prod-30',
    name: 'Royal Complete Clean',
    brand: 'Reebok',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80',
    description: 'Estilo clásico y corte de perfil bajo que nunca pasa de moda. Un diseño minimalista en blanco nítido que combina a la perfección con jeans, bermudas o faldas.',
    category: 'Lifestyle',
    color: ['Blanco/Gris', 'Blanco/Negro', 'Negro/Goma'],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    rating: 4.6,
    reviewsCount: 1,
    featured: false,
    stock: 24,
    reviews: [
      {
        id: 'rev-30-1',
        userName: 'Clara Domínguez',
        rating: 5,
        comment: 'Clásicos hermosos. La plantilla Memory Tech es increíblemente mullida.',
        date: '2026-06-18'
      }
    ]
  }
];
