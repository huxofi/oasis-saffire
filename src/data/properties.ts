export interface Property {
  id: string;
  name: string;
  location: string;
  developer: string;
  price: string;
  delivery: string;
  image: string;
  featured?: boolean;
  type: 'villa' | 'penthouse' | 'apartment';
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'Palace Villas Ostra',
    location: 'The Oasis',
    developer: 'EMAAR',
    price: 'From AED 13.1M',
    delivery: 'Oct 2029',
    image: '/lovable-uploads/palace-villas.jpg',
    featured: true,
    type: 'villa'
  },
  {
    id: '2',
    name: 'Rivera at The Valley',
    location: 'The Valley',
    developer: 'EMAAR',
    price: 'From AED 4.8M',
    delivery: 'Dec 2028',
    image: '/lovable-uploads/rivera-valley.jpg',
    featured: true,
    type: 'villa'
  },
  {
    id: '3',
    name: 'The Mural by Beyond',
    location: 'Dubai Maritime City',
    developer: 'Omniyat',
    price: 'From AED 2.47M',
    delivery: 'Mar 2029',
    image: '/lovable-uploads/mural-beyond.jpg',
    type: 'apartment'
  },
  {
    id: '4',
    name: 'Sol Levante',
    location: 'JVT',
    developer: 'SOL Properties',
    price: 'From AED 739k',
    delivery: 'Sep 2028',
    image: '/lovable-uploads/sol-levante.jpg',
    type: 'apartment'
  },
  {
    id: '5',
    name: 'Grand Polo Club & Resort',
    location: 'Dubailand',
    developer: 'EMAAR',
    price: 'From AED 5.1M',
    delivery: 'Mar 2029',
    image: '/lovable-uploads/grand-polo.jpg',
    featured: true,
    type: 'villa'
  },
  {
    id: '6',
    name: 'Jumeirah Asora Bay',
    location: 'Jumeirah',
    developer: 'Meraas',
    price: 'From AED 45M',
    delivery: 'Jan 2028',
    image: '/lovable-uploads/asora-bay.jpg',
    featured: true,
    type: 'penthouse'
  },
  {
    id: '7',
    name: 'Mr. C Residences',
    location: 'Downtown Dubai',
    developer: 'Alta',
    price: 'From AED 8.1M',
    delivery: 'Dec 2026',
    image: '/lovable-uploads/mr-c.jpg',
    type: 'penthouse'
  },
  {
    id: '8',
    name: 'Karl Lagerfeld Villas',
    location: 'Meydan',
    developer: 'Taraf Holding',
    price: 'From AED 17M',
    delivery: 'Oct 2027',
    image: '/lovable-uploads/karl-lagerfeld.jpg',
    featured: true,
    type: 'villa'
  }
];
