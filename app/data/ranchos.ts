export interface Rancho {
  id: string
  name: string
  location: string
  totalPrice: number
  capacity: number
  description: string
  amenities: string[]
  whatsapp?: string
  coverImage: string
  images: string[]
}

export const ranchos: Rancho[] = [
  {
    id: 'caubi',
    name: 'Rancho Caubi',
    location: 'Miguelópolis - SP',
    totalPrice: 3000,
    capacity: 20,
    description: 'Rancho às margens de um lago particular, com deque de madeira, quiosques para pescaria e momentos de descanso. Casa principal com ampla área de convivência, cozinha equipada e espaço externo com mesas para reunir o grupo todo.',
    amenities: ['5 quartos com ar-condicionado', 'Lago com deque e quiosques', 'Área de churrasco', 'Entrada a partir de quinta-feira à noite'],
    coverImage: '/images/ranchos/caubi/capa.jpg',
    images: [
      '/images/ranchos/caubi/01.jpg',
      '/images/ranchos/caubi/02.jpg',
      '/images/ranchos/caubi/03.jpg',
      '/images/ranchos/caubi/04.jpg',
      '/images/ranchos/caubi/05.jpg',
      '/images/ranchos/caubi/06.jpg',
      '/images/ranchos/caubi/07.jpg',
      '/images/ranchos/caubi/08.jpg',
      '/images/ranchos/caubi/09.jpg',
      '/images/ranchos/caubi/10.jpg',
      '/images/ranchos/caubi/11.jpg',
      '/images/ranchos/caubi/12.jpg',
      '/images/ranchos/caubi/13.jpg',
      '/images/ranchos/caubi/14.jpg',
      '/images/ranchos/caubi/15.jpg',
      '/images/ranchos/caubi/16.jpg',
      '/images/ranchos/caubi/17.jpg',
      '/images/ranchos/caubi/18.jpg',
      '/images/ranchos/caubi/19.jpg'
    ]
  },
  {
    id: 'munda-da-moda',
    name: 'Rancho Mundo da Moda',
    location: 'Miguelópolis - SP',
    totalPrice: 5500,
    capacity: 20,
    description: 'Rancho moderno às margens do lago, com piscina e deque com quiosque para curtir o pôr do sol. Área gourmet coberta com bar e churrasqueira, terraço amplo voltado para a água e 3 suítes para acomodar o grupo com conforto.',
    amenities: ['3 suítes', 'Piscina', 'Vista para o lago', 'Bar e churrasqueira cobertos', 'Deque com quiosque'],
    coverImage: '/images/ranchos/munda-da-moda/capa.png',
    images: [
      '/images/ranchos/munda-da-moda/01.png',
      '/images/ranchos/munda-da-moda/02.png',
      '/images/ranchos/munda-da-moda/03.png',
      '/images/ranchos/munda-da-moda/04.png',
      '/images/ranchos/munda-da-moda/05.png',
      '/images/ranchos/munda-da-moda/06.png',
      '/images/ranchos/munda-da-moda/07.png',
      '/images/ranchos/munda-da-moda/08.png',
      '/images/ranchos/munda-da-moda/09.png',
      '/images/ranchos/munda-da-moda/10.png',
      '/images/ranchos/munda-da-moda/11.png',
      '/images/ranchos/munda-da-moda/12.png',
      '/images/ranchos/munda-da-moda/13.png',
      '/images/ranchos/munda-da-moda/14.png',
      '/images/ranchos/munda-da-moda/15.png',
      '/images/ranchos/munda-da-moda/16.png',
      '/images/ranchos/munda-da-moda/17.png',
      '/images/ranchos/munda-da-moda/18.png'
    ]
  },
  {
    id: 'rio-azul',
    name: 'Rancho Rio Azul',
    location: 'Miguelópolis - SP',
    totalPrice: 7600,
    capacity: 20,
    description: 'Casa ampla à beira do lago, com piscina aquecida e hidromassagem em cascata, área gourmet completa com churrasqueira de alvenaria e acesso privativo à água com píer coberto e rampa para barcos. Estrutura pronta para hospedar o grupo todo com conforto, incluindo crianças.',
    amenities: ['4 suítes com ar-condicionado', 'Piscina aquecida com hidromassagem', 'Píer coberto e rampa para barcos', 'Churrasqueira de alvenaria, cervejeira e freezer', 'Cozinha completa'],
    coverImage: '/images/ranchos/rio-azul/capa.png',
    images: [
      '/images/ranchos/rio-azul/01.png',
      '/images/ranchos/rio-azul/02.png',
      '/images/ranchos/rio-azul/03.png',
      '/images/ranchos/rio-azul/04.png',
      '/images/ranchos/rio-azul/05.png',
      '/images/ranchos/rio-azul/06.png',
      '/images/ranchos/rio-azul/07.png'
    ]
  },
  {
    id: 'lagoa-azul',
    name: 'Rancho Lagoa Azul',
    location: 'Miguelópolis - SP',
    totalPrice: 6500,
    capacity: 30,
    description: 'Rancho às margens do Rio Grande, em um terreno de 6.000 m² de área verde. Acomoda até 30 pessoas em 6 suítes (5 com cama de casal e solteiro, 1 com cama de casal e beliche), todas com ventilador de teto. Piscina adulto, sala com TV 42", cozinha equipada e amplo espaço externo com quiosque, churrasqueira, píer e rampa para barcos.',
    amenities: ['6 suítes (8 banheiros)', 'Piscina adulto (1,40m)', 'Píer de cimento com rampa para barcos', 'Quiosque e área de churrasco', 'Mesa de bilhar e playground', 'Área de camping', 'Garagem para 5 carros', 'Portão elétrico, terreno todo murado', 'Aceita animais', 'TV por satélite, utensílios de cozinha completos'],
    coverImage: '/images/ranchos/lagoa-azul/capa.png',
    images: [
      '/images/ranchos/lagoa-azul/01.png',
      '/images/ranchos/lagoa-azul/02.png',
      '/images/ranchos/lagoa-azul/03.png',
      '/images/ranchos/lagoa-azul/04.png',
      '/images/ranchos/lagoa-azul/05.png',
      '/images/ranchos/lagoa-azul/06.png',
      '/images/ranchos/lagoa-azul/07.png',
      '/images/ranchos/lagoa-azul/08.png'
    ]
  },
  {
    id: 'castelo-1',
    name: 'Rancho Castelo 1',
    location: 'Miguelópolis - SP',
    totalPrice: 5200,
    capacity: 17,
    description: 'Rancho em área nobre da cidade, acesso quase todo asfaltado (apenas 200 metros de terra). Casa com sala equipada, cozinha completa e gerador de energia. Lazer com piscina em formato "L", quiosque dentro do rio com churrasqueira e rampa com guincho para barco.',
    amenities: ['1 suíte + 2 quartos (dormitórios com ar-condicionado)', 'Piscina adulto em "L"', 'Quiosque no rio com churrasqueira', 'Rampa para barco com guincho', 'Gerador de energia', 'Cozinha completa', '2 banheiros sociais (interno e externo)'],
    coverImage: '/images/ranchos/castelo-1/capa.png',
    images: [
      '/images/ranchos/castelo-1/01.png',
      '/images/ranchos/castelo-1/02.png',
      '/images/ranchos/castelo-1/03.png',
      '/images/ranchos/castelo-1/04.png',
      '/images/ranchos/castelo-1/05.png',
      '/images/ranchos/castelo-1/06.png',
      '/images/ranchos/castelo-1/07.png',
      '/images/ranchos/castelo-1/08.png',
      '/images/ranchos/castelo-1/09.png',
      '/images/ranchos/castelo-1/10.png',
      '/images/ranchos/castelo-1/11.png',
      '/images/ranchos/castelo-1/12.png'
    ]
  }
]
