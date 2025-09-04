export interface Contractor {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  projects: number;
  location: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export const contractors: Contractor[] = [
  {
    id: 1,
    name: "Thomas Dubois",
    specialty: "Électricien",
    rating: 4.9,
    projects: 124,
    location: "Paris",
    image: "https://images.unsplash.com/photo-1580811846891-c9150d6a0604?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Sophie Martin",
    specialty: "Plombier",
    rating: 4.8,
    projects: 98,
    location: "Lyon",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Jean Leroy",
    specialty: "Maçon",
    rating: 4.7,
    projects: 156,
    location: "Marseille",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Marie Petit",
    specialty: "Architecte",
    rating: 4.9,
    projects: 87,
    location: "Toulouse",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Philippe Durand",
    specialty: "Peintre",
    rating: 4.6,
    projects: 112,
    location: "Bordeaux",
    image: "https://images.unsplash.com/photo-1621905251189-08b45249ff78?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Claire Fournier",
    specialty: "Carreleur",
    rating: 4.8,
    projects: 78,
    location: "Nantes",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marc Dupont",
    role: "Propriétaire",
    comment: "Grâce à cette plateforme, j'ai trouvé un excellent électricien en moins de 24 heures. Le travail a été impeccable et au prix annoncé.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Julie Moreau",
    role: "Gérante d'immeuble",
    comment: "Je gère plusieurs immeubles et ce site me fait gagner un temps précieux. Les artisans sont tous vérifiés et professionnels.",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Pierre Lambert",
    role: "Particulier",
    comment: "J'ai pu comparer rapidement plusieurs devis pour ma rénovation. Le système de notation m'a beaucoup aidé dans mon choix final.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export const services: Service[] = [
  {
    id: 1,
    title: "Recherche d'artisans",
    description: "Trouvez le professionnel idéal parmi notre vaste réseau d'artisans qualifiés et vérifiés.",
    icon: "search",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Devis comparatifs",
    description: "Recevez et comparez facilement plusieurs devis pour choisir la meilleure offre pour votre projet.",
    icon: "document",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Suivi de chantier",
    description: "Suivez l'avancement de vos travaux en temps réel et communiquez directement avec vos artisans.",
    icon: "chart",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "Paiement sécurisé",
    description: "Effectuez vos paiements en toute sécurité via notre plateforme avec déblocage des fonds après validation.",
    icon: "shield",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export const projectStats = [
  { id: 1, value: "15,000+", label: "Artisans qualifiés" },
  { id: 2, value: "45,000+", label: "Projets réalisés" },
  { id: 3, value: "98%", label: "Clients satisfaits" },
  { id: 4, value: "250+", label: "Villes couvertes" }
];
