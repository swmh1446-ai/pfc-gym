export interface GymProgram {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl: string;
  tagline: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  avatarUrl: string;
  isLocal?: boolean;
}

export interface EquipmentItem {
  name: string;
  category: "Strength" | "Cardio" | "Free Weights";
  description: string;
  features: string[];
}

export interface Trainer {
  name: string;
  role: string;
  certifications: string[];
  specialty: string;
  imageUrl: string;
}
