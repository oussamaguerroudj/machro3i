export interface Artisan {
  id: string;
  name: string;
  specialty: string;
  image: string;
  distance: number;
  rating: number;
  reviewCount: number;
  location: string;
  bio: string;
  services: string[];
  portfolio: string[];
  hourlyRate: number;
  availability: {
    date: string;
    slots: string[];
  }[];
  reviews: Review[];
  products: Product[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export const mockArtisans: Artisan[] = [
  {
    id: "1",
    name: "Ahmed Benali",
    specialty: "Menuisier / Carpenter",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    distance: 2.3,
    rating: 4.8,
    reviewCount: 47,
    location: "Alger Centre",
    bio: "Menuisier passionné avec 15 ans d'expérience dans la fabrication de meubles sur mesure et la restauration d'antiquités.",
    services: ["Meubles sur mesure", "Restauration", "Menuiserie générale"],
    portfolio: [
      "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600&h=400&fit=crop"
    ],
    hourlyRate: 2500,
    availability: [
      { date: "2025-04-25", slots: ["09:00", "14:00", "16:00"] },
      { date: "2025-04-26", slots: ["10:00", "15:00"] },
      { date: "2025-04-28", slots: ["09:00", "11:00", "14:00", "16:00"] }
    ],
    reviews: [
      {
        id: "r1",
        author: "Fatima K.",
        rating: 5,
        comment: "Excellent travail ! Très professionnel et à l'écoute.",
        date: "2025-04-15"
      },
      {
        id: "r2",
        author: "Karim M.",
        rating: 4,
        comment: "Bon artisan, délais respectés.",
        date: "2025-04-10"
      }
    ],
    products: [
      {
        id: "p1",
        name: "Table en bois massif",
        price: 45000,
        image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=400&h=400&fit=crop",
        description: "Table artisanale en chêne massif"
      }
    ]
  },
  {
    id: "2",
    name: "Amina Zerrouki",
    specialty: "Potière / Potter",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    distance: 3.7,
    rating: 4.9,
    reviewCount: 89,
    location: "Bab Ezzouar",
    bio: "Artiste céramiste spécialisée dans la poterie traditionnelle et contemporaine. Chaque pièce est unique.",
    services: ["Poterie artisanale", "Céramique", "Cours de poterie"],
    portfolio: [
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=600&h=400&fit=crop"
    ],
    hourlyRate: 2000,
    availability: [
      { date: "2025-04-24", slots: ["10:00", "14:00"] },
      { date: "2025-04-25", slots: ["09:00", "11:00", "15:00"] },
      { date: "2025-04-27", slots: ["10:00", "14:00", "16:00"] }
    ],
    reviews: [
      {
        id: "r3",
        author: "Rania B.",
        rating: 5,
        comment: "Magnifique travail ! J'adore mes nouvelles poteries.",
        date: "2025-04-18"
      }
    ],
    products: [
      {
        id: "p2",
        name: "Vase artisanal",
        price: 8500,
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop",
        description: "Vase en céramique fait main"
      },
      {
        id: "p3",
        name: "Service à thé",
        price: 15000,
        image: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=400&h=400&fit=crop",
        description: "Service à thé traditionnel (6 pièces)"
      }
    ]
  },
  {
    id: "3",
    name: "Youcef Boudiaf",
    specialty: "Forgeron / Blacksmith",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    distance: 5.2,
    rating: 4.7,
    reviewCount: 34,
    location: "Hussein Dey",
    bio: "Forgeron traditionnel spécialisé dans les grilles, portails et objets décoratifs en fer forgé.",
    services: ["Fer forgé", "Portails", "Rampes d'escalier"],
    portfolio: [
      "https://images.unsplash.com/photo-1601980986925-4e79ba2f01c4?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1565183997392-2f7af71d9e75?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=400&fit=crop"
    ],
    hourlyRate: 3000,
    availability: [
      { date: "2025-04-26", slots: ["08:00", "13:00"] },
      { date: "2025-04-27", slots: ["08:00", "10:00", "15:00"] }
    ],
    reviews: [
      {
        id: "r4",
        author: "Nassim D.",
        rating: 5,
        comment: "Superbe portail, travail soigné !",
        date: "2025-04-12"
      }
    ],
    products: []
  },
  {
    id: "4",
    name: "Leila Hamidi",
    specialty: "Tisserande / Weaver",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
    distance: 4.1,
    rating: 4.9,
    reviewCount: 62,
    location: "Kouba",
    bio: "Artisane textile spécialisée dans le tissage traditionnel algérien. Création de tapis, couvertures et textiles d'art.",
    services: ["Tissage traditionnel", "Tapis artisanaux", "Restauration textile"],
    portfolio: [
      "https://images.unsplash.com/photo-1601369066994-5d0af3129e60?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1603917092797-51d15ce1bbfe?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1604762524889-bcf8fa25bc89?w=600&h=400&fit=crop"
    ],
    hourlyRate: 2200,
    availability: [
      { date: "2025-04-25", slots: ["10:00", "14:00", "16:00"] },
      { date: "2025-04-28", slots: ["09:00", "11:00"] }
    ],
    reviews: [
      {
        id: "r5",
        author: "Sarah L.",
        rating: 5,
        comment: "Tapis magnifique, travail d'exception !",
        date: "2025-04-16"
      }
    ],
    products: [
      {
        id: "p4",
        name: "Tapis berbère",
        price: 35000,
        image: "https://images.unsplash.com/photo-1601369066994-5d0af3129e60?w=400&h=400&fit=crop",
        description: "Tapis berbère fait main 2x3m"
      }
    ]
  },
  {
    id: "5",
    name: "Malik Ziani",
    specialty: "Maroquinier / Leather Craftsman",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
    distance: 6.8,
    rating: 4.6,
    reviewCount: 28,
    location: "El Biar",
    bio: "Artisan maroquinier créant des sacs, ceintures et accessoires en cuir de qualité supérieure.",
    services: ["Maroquinerie sur mesure", "Réparation cuir", "Gravure"],
    portfolio: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=400&fit=crop"
    ],
    hourlyRate: 2800,
    availability: [
      { date: "2025-04-24", slots: ["09:00", "14:00"] },
      { date: "2025-04-26", slots: ["10:00", "15:00"] }
    ],
    reviews: [
      {
        id: "r6",
        author: "Omar F.",
        rating: 4,
        comment: "Bon travail, beau sac en cuir.",
        date: "2025-04-11"
      }
    ],
    products: [
      {
        id: "p5",
        name: "Sac en cuir",
        price: 12000,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop",
        description: "Sac à main en cuir véritable"
      }
    ]
  },
  {
    id: "6",
    name: "Nadia Messaoudi",
    specialty: "Bijoutière / Jewelry Maker",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    distance: 3.2,
    rating: 5.0,
    reviewCount: 71,
    location: "Hydra",
    bio: "Créatrice de bijoux artisanaux en argent et pierres naturelles. Chaque pièce raconte une histoire.",
    services: ["Bijoux sur mesure", "Réparation", "Gravure"],
    portfolio: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=400&fit=crop"
    ],
    hourlyRate: 3500,
    availability: [
      { date: "2025-04-27", slots: ["11:00", "15:00"] },
      { date: "2025-04-28", slots: ["10:00", "14:00", "16:00"] }
    ],
    reviews: [
      {
        id: "r7",
        author: "Lina A.",
        rating: 5,
        comment: "Bijoux sublimes, artisanat de grande qualité !",
        date: "2025-04-20"
      }
    ],
    products: [
      {
        id: "p6",
        name: "Collier en argent",
        price: 8000,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
        description: "Collier artisanal en argent 925"
      }
    ]
  }
];

export const mockMessages: Message[] = [
  {
    id: "m1",
    senderId: "1",
    senderName: "Ahmed Benali",
    content: "Bonjour ! Je serais disponible demain pour discuter de votre projet.",
    timestamp: "2025-04-23T10:30:00",
    isRead: false
  },
  {
    id: "m2",
    senderId: "2",
    senderName: "Amina Zerrouki",
    content: "Merci pour votre intérêt ! Le vase sera prêt la semaine prochaine.",
    timestamp: "2025-04-23T09:15:00",
    isRead: true
  }
];
