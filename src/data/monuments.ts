import type { Monument } from '../types';

export const monuments: Monument[] = [
  {
    id: 'malik-sahrng',
    title: 'Malik Sahrng Masjid and Maqbara',
    location: 'Ahmedabad',
    country: 'India',
    category: 'Mosque',
    description: 'An exquisite example of Indo-Islamic architecture featuring intricate stone lattice work and elegant domes.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80',
    builtDate: '1450s',
    architecturalStyle: 'Indo-Islamic',
    commissionedBy: 'Malik Sahrng',
    unescoStatus: false,
    history: 'The Malik Sahrng Masjid and Maqbara complex represents a significant period in Gujarati architecture during the 15th century. Built by Malik Sahrng, a noble in the court of Sultan Mahmud Begada, this complex showcases the perfect blend of Islamic architectural principles with local Indian craftsmanship. The mosque features intricate stone lattice work (jalis), elegant pillared halls, and beautifully carved domes that demonstrate the sophisticated engineering capabilities of medieval Indian artisans. The mausoleum (maqbara) attached to the mosque is particularly notable for its detailed geometric patterns and calligraphic inscriptions that adorn the walls and ceilings.',
    quote: {
      text: 'Architecture is the thoughtful making of space.',
      author: 'Louis Kahn'
    },
    coordinates: {
      lat: 23.0225,
      lng: 72.5714
    },
    nearbyMonuments: [
      {
        id: 'sarkhej-jama',
        title: 'Sarkhej Jama Masjid',
        distance: '8.5 km',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=100&q=80'
      },
      {
        id: 'adalaj-stepwell',
        title: 'Adalaj Stepwell',
        distance: '12.3 km',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=100&q=80'
      }
    ]
  },
  {
    id: 'dariya-khan',
    title: 'Dariya Khan Gumbad',
    location: 'Ahmedabad',
    country: 'India',
    category: 'Tomb',
    description: 'A magnificent tomb structure renowned for its intricate stone carvings and architectural details.',
    image: 'https://images.unsplash.com/photo-1592639296346-560c37a8f724?w=800&q=80',
    builtDate: '1450s',
    architecturalStyle: 'Gujarat Sultanate',
    commissionedBy: 'Dariya Khan',
    unescoStatus: false,
    history: 'Dariya Khan Gumbad stands as a testament to the architectural prowess of the Gujarat Sultanate period. This octagonal tomb structure is adorned with some of the finest stone carvings seen in medieval Indian architecture. The exterior features elaborate geometric patterns, floral motifs, and Arabic calligraphy that create a mesmerizing visual experience. The interior chamber is equally impressive, with its ornate ceiling and detailed cornices. The tomb represents the syncretic culture of medieval Gujarat, where Hindu craftsmen worked under Muslim patronage to create unique architectural masterpieces that blended both traditions.',
    coordinates: {
      lat: 23.0300,
      lng: 72.5800
    },
    nearbyMonuments: [
      {
        id: 'malik-sahrng',
        title: 'Malik Sahrng Masjid',
        distance: '3.2 km',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=100&q=80'
      }
    ]
  },
  {
    id: 'rani-rupmati',
    title: 'Rani Rupmati Masjid',
    location: 'Ahmedabad',
    country: 'India',
    category: 'Mosque',
    description: 'A beautiful mosque named after Rani Rupmati, showcasing the rich cultural heritage of medieval India.',
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&q=80',
    builtDate: '1430s',
    architecturalStyle: 'Indo-Islamic',
    commissionedBy: 'Mahmud Begada',
    unescoStatus: false,
    history: 'The Rani Rupmati Masjid is one of the most elegant mosques built during the reign of Sultan Mahmud Begada. Named after the queen, this mosque exemplifies the refined aesthetic sensibilities of the period. The structure features three domes supported by twelve pillars, creating a harmonious interior space. The minarets, though partially damaged over time, once stood tall as beacons of faith. The mosque is particularly noted for its delicate stone screens (jalis) that filter sunlight into beautiful patterns inside the prayer hall. This play of light and shadow creates a serene atmosphere perfect for contemplation and prayer.',
    quote: {
      text: 'Light is the magical ingredient that makes or breaks a space.',
      author: 'Benjamin Noriega-Ortiz'
    },
    coordinates: {
      lat: 23.0350,
      lng: 72.5650
    },
    nearbyMonuments: [
      {
        id: 'sarkhej-jama',
        title: 'Sarkhej Jama Masjid',
        distance: '6.8 km',
        image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=100&q=80'
      }
    ]
  },
  {
    id: 'sarkhej-jama',
    title: 'Sarkhej Jama Masjid',
    location: 'Sarkhej',
    country: 'India',
    category: 'Mosque',
    description: 'One of the most important architectural complexes of the Gujarat Sultanate period.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    builtDate: '1400s-1500s',
    architecturalStyle: 'Gujarat Sultanate',
    commissionedBy: 'Sultan Ahmed Shah',
    unescoStatus: true,
    history: 'The Sarkhej Jama Masjid is part of a vast architectural complex that includes mosques, mausoleums, pavilions, and a large water tank. Built over several generations of the Gujarat Sultanate, this complex reflects the evolution of Indo-Islamic architecture in the region. The main mosque features a vast prayer hall with numerous domes supported by intricately carved pillars. The nearby mausoleum of Sheikh Ahmed Khattu Ganj Baksh is a masterpiece of design, with its massive dome and elegant proportions. The entire complex is surrounded by a serene environment, with the large water tank (sarovar) adding to its spiritual ambiance.',
    quote: {
      text: 'Architecture should speak of its time and place, but yearn for timelessness.',
      author: 'Frank Gehry'
    },
    coordinates: {
      lat: 22.9933,
      lng: 72.5000
    },
    nearbyMonuments: [
      {
        id: 'malik-sahrng',
        title: 'Malik Sahrng Masjid',
        distance: '8.5 km',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=100&q=80'
      },
      {
        id: 'adalaj-stepwell',
        distance: '4.2 km',
        title: 'Adalaj Stepwell',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=100&q=80'
      }
    ]
  },
  {
    id: 'adalaj-stepwell',
    title: 'Adalaj Stepwell',
    location: 'Adalaj',
    country: 'India',
    category: 'Stepwell',
    description: 'A five-story underground stepwell and a magnificent example of ancient Indian engineering and architecture.',
    image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800&q=80',
    builtDate: '1499',
    architecturalStyle: 'Solanki Style',
    commissionedBy: 'Queen Rudabai',
    unescoStatus: true,
    history: 'The Adalaj Stepwell (Vav) is an architectural marvel built in 1499 by Queen Rudabai. This five-story underground structure served both utilitarian and spiritual purposes, providing water while also serving as a cool retreat from the harsh Gujarat heat. The stepwell features intricate carvings of Hindu deities, Islamic geometric patterns, and scenes from daily life, reflecting the syncretic culture of medieval Gujarat. The octagonal well at the bottom is surrounded by pillared halls with exquisite carvings on walls, pillars, and ceilings. The play of light and shadow through the openings creates a mesmerizing effect as one descends the steps.',
    quote: {
      text: 'Water is the driving force of all nature.',
      author: 'Leonardo da Vinci'
    },
    coordinates: {
      lat: 23.1667,
      lng: 72.5833
    },
    nearbyMonuments: [
      {
        id: 'sarkhej-jama',
        title: 'Sarkhej Jama Masjid',
        distance: '4.2 km',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=100&q=80'
      },
      {
        id: 'modhera-sun-temple',
        title: 'Modhera Sun Temple',
        distance: '95 km',
        image: 'https://images.unsplash.com/photo-1591782695697-5c8dc6e0ee50?w=100&q=80'
      }
    ]
  },
  {
    id: 'modhera-sun-temple',
    title: 'Sun Temple Modhera',
    location: 'Modhera',
    country: 'India',
    category: 'Temple',
    description: 'An ancient temple dedicated to Surya, the Sun God, where architecture meets astronomy in perfect harmony.',
    image: 'https://images.unsplash.com/photo-1591782695697-5c8dc6e0ee50?w=800&q=80',
    builtDate: '1026-1027 CE',
    architecturalStyle: 'Maru-Gurjara',
    commissionedBy: 'King Bhima I',
    unescoStatus: true,
    history: 'The Sun Temple at Modhera is one of the finest examples of Indian temple architecture. Built by King Bhima I of the Solanki dynasty, this temple is dedicated to Surya, the Sun God. The temple complex consists of three main components: the Surya Kund (a massive step tank), the Sabha Mandap (assembly hall), and the Guda Mandap (sanctum sanctorum). The temple is designed so that the first rays of the equinox sunrise fall directly on the deity in the innermost shrine. The intricate carvings depict scenes from the Ramayana, Mahabharata, and various aspects of medieval Indian life. The 52 intricately carved pillars in the assembly hall represent the 52 weeks of the year.',
    quote: {
      text: 'Architecture is the learned game, correct and magnificent, of forms assembled in the light.',
      author: 'Le Corbusier'
    },
    coordinates: {
      lat: 23.5833,
      lng: 72.1333
    },
    nearbyMonuments: [
      {
        id: 'adalaj-stepwell',
        title: 'Adalaj Stepwell',
        distance: '95 km',
        image: 'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=100&q=80'
      }
    ]
  },
  {
    id: 'gateway-india',
    title: 'Gateway of India',
    location: 'Mumbai',
    country: 'India',
    category: 'Monument',
    description: 'An iconic arch monument built during the British Raj, overlooking the Arabian Sea.',
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80',
    builtDate: '1924',
    architecturalStyle: 'Indo-Saracenic',
    commissionedBy: 'George Wittet',
    unescoStatus: false,
    history: 'The Gateway of India is one of Mumbai\'s most iconic landmarks, built to commemorate the visit of King George V and Queen Mary to Mumbai in 1911. Designed by Scottish architect George Wittet, the monument combines elements of Roman triumphal arches with 16th-century Gujarati architecture. The structure is made of yellow basalt and reinforced concrete, standing 26 meters tall. It served as the ceremonial entrance to India for viceroys and new governors, and ironically, was also where the last British troops departed from India in 1948, marking the end of British rule.',
    coordinates: {
      lat: 18.9220,
      lng: 72.8347
    },
    nearbyMonuments: [
      {
        id: 'malik-sahrng',
        title: 'Malik Sahrng Masjid',
        distance: '520 km',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=100&q=80'
      }
    ]
  },
  {
    id: 'rani-ki-vav',
    title: 'Rani Ki Vav',
    location: 'Patan',
    country: 'India',
    category: 'Stepwell',
    description: 'A UNESCO World Heritage Site and one of the finest stepwells in Gujarat, built by Queen Udayamati.',
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&q=80',
    builtDate: '1063',
    architecturalStyle: 'Maru-Gurjara',
    commissionedBy: 'Queen Udayamati',
    unescoStatus: true,
    history: 'Rani Ki Vav (Queen\'s Stepwell) is an intricately constructed stepwell situated in the town of Patan in Gujarat. Built by Queen Udayamati in memory of her husband King Bhimdev I in the 11th century, it is one of the largest and finest stepwells in India. The stepwell was buried under silt for centuries until it was excavated by the Archaeological Survey of India in the 1960s. The monument displays sculptures of Lord Vishnu in various forms, celestial nymphs, and intricate geometric patterns. The seven levels of stairs with sculptural panels of high artistic quality make it an exceptional example of subterranean architecture.',
    quote: {
      text: 'Architecture is not about space but about time.',
      author: 'Vito Acconci'
    },
    coordinates: {
      lat: 23.8500,
      lng: 72.1167
    },
    nearbyMonuments: [
      {
        id: 'modhera-sun-temple',
        title: 'Modhera Sun Temple',
        distance: '45 km',
        image: 'https://images.unsplash.com/photo-1591782695697-5c8dc6e0ee50?w=100&q=80'
      }
    ]
  }
];

export const getMonumentById = (id: string): Monument | undefined => {
  return monuments.find(monument => monument.id === id);
};

export const getMonumentsByCategory = (category: string): Monument[] => {
  if (category === 'All' || category === 'Ancient Gates') {
    if (category === 'Ancient Gates') {
      return monuments.filter(m => m.category === 'Monument');
    }
    return monuments;
  }
  const singularCategory = category.slice(0, -1); // Remove 's' from end
  return monuments.filter(monument => monument.category === singularCategory);
};

export const searchMonuments = (query: string): Monument[] => {
  const lowercaseQuery = query.toLowerCase();
  return monuments.filter(monument => 
    monument.title.toLowerCase().includes(lowercaseQuery) ||
    monument.description.toLowerCase().includes(lowercaseQuery) ||
    monument.location.toLowerCase().includes(lowercaseQuery)
  );
};

export const getAllCategories = (): string[] => {
  const categories = new Set(monuments.map(m => m.category));
  return Array.from(categories);
};
