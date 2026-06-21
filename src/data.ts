import { GymProgram, Review, EquipmentItem, Trainer } from "./types";

export const GYM_CONTACT_INFO = {
  name: "PFC Unisex Gym Malakpet",
  phone: "07416769922",
  phoneDisplay: "+91 74167 69922",
  address: "2nd Floor, Zudio Building, opp. metro pillar no:1456, Anand Nagar Colony, New Malakpet, Hyderabad, Telangana 500036",
  addressDisplay: "2nd Floor, Zudio Building, Opp. Metro Pillar 1456",
  area: "Anand Nagar Colony, New Malakpet, Hyderabad",
  telegram: "",
  instagram: "https://www.instagram.com/pfc_gym_malakpet/", // Clean fallback/mock
  whatsapp: "https://wa.me/917416769922",
  googleMapsLink: "https://maps.google.com/?q=PFC+Unisex+Gym+Malakpet+opp+metro+pillar+1456+Hyderabad",
  totalReviews: 93,
  averageRating: 4.9,
  timings: [
    { days: "Monday - Saturday", hours: "05:30 AM - 10:00 PM" },
    { days: "Sunday", hours: "Closed" }
  ]
};

export const GYM_PROGRAMS: GymProgram[] = [
  {
    id: "strength-training",
    title: "Heavy Strength & Bodybuilding",
    description: "Build serious muscle and core strength with our high-end plate-loaded machines, premium heavy dumbbells, power cages, and professional guidance.",
    iconName: "Dumbbell",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    tagline: "Unleash Your Inner Beast"
  },
  {
    id: "cardio-endurance",
    title: "High-Intensity Cardio & Shred",
    description: "Burn calories and build heart strength on our multi-mode commercial treadmills, cross-trainers, and spinning cycles designed for maximum athletic performance.",
    iconName: "Activity",
    imageUrl: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800",
    tagline: "Shred and Fuel Your Core"
  },
  {
    id: "personal-training",
    title: "1-on-1 Elite Personal Coaching",
    description: "Accelerate your fitness goals with custom exercise programs, form corrections, progress-tracking metrics, and personal attention from our certified coaches.",
    iconName: "UserCheck",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800",
    tagline: "Tailored to Your Ambitions"
  },
  {
    id: "unisex-fitness-community",
    title: "Safe & Welcoming Unisex Space",
    description: "Enjoy a comfortable, friendly, and non-intimidating training culture designed for both men and women. We empower every level, from beginners to elite lifters.",
    iconName: "Users",
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800",
    tagline: "Stronger Together"
  },
  {
    id: "weight-management",
    title: "Weight Loss & Transformation",
    description: "Turn your goals into realistic lifestyle changes. Combine targeted functional exercises, high-intensity intervals, and supportive trainer feedback to stay on track.",
    iconName: "TrendingDown",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    tagline: "Rewrite Your Physical Limits"
  }
];

export const GYM_EQUIPMENT: EquipmentItem[] = [
  {
    name: "Independent Plate-Loaded Chest Press",
    category: "Strength",
    description: "Ensures ergonomic natural motion path to isolate and develop pectoral muscles safely with individual arm movements.",
    features: ["Biomechanical pivot points", "Double-grip handlebars", "Accommodates ultra-heavy plates"]
  },
  {
    name: "Olympic Triple-Tier Squat & Power Racks",
    category: "Strength",
    description: "Solid steel cage with standard spotting arms, band pegs, and multi-angle pull-up handles for safe lifts.",
    features: ["Heavy-duty commercial safety racks", "Integrated plate-storage horns", "Multi-grip chin bar"]
  },
  {
    name: "Dual-Cable Functional Trainer & Lat Pulldown",
    category: "Strength",
    description: "Allows dozens of isolation exercises with smooth high-speed cables and adjustable cable ratios.",
    features: ["Dual weight stack stacks", "Swivel pulleys", "Full dynamic attachments kit"]
  },
  {
    name: "Commercial Treadmills with Shock Absorption",
    category: "Cardio",
    description: "Advanced deck shock absorption system protecting joints while simulating natural outdoor track running.",
    features: ["Up to 20 km/h speed capacity", "Adjustable elevation incline levels", "Heart monitor grip controls"]
  },
  {
    name: "Premium Crosstrainers / Elliptical Trainers",
    category: "Cardio",
    description: "Zero-impact total body conditioning with preset muscle targeting programs and heavy flywheels.",
    features: ["Fluid stride path", "Interactive fitness telemetry panels", "Multiple resistance levels"]
  },
  {
    name: "Heavy Rubber-Coated Pro-Style Dumbbells",
    category: "Free Weights",
    description: "Extensive professional range stretching up to heavy weights for elite progression and premium safe storage racks.",
    features: ["Solid steel handles with knurling", "Impact-resistant outer rubber", "Full weight intervals range"]
  }
];

export const REVIEWS_LIST: Review[] = [
  {
    id: "rev-1",
    author: "Mohammed Abdul",
    role: "Regular Member",
    rating: 5,
    text: "PFC Gym is hands down the best fitness center in Malakpet! The atmosphere is electric and energetic. Cleanliness is top-notch, and the equipment is modern and very well-maintained. The location right above the Zudio store makes it highly convenient.",
    date: "2 weeks ago",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-2",
    author: "Sneha Reddy",
    role: "Fitness Enthusiast",
    rating: 5,
    text: "As a woman, finding a comfortable and fully supportive unisex gym is super important. PFC Unisex Gym provides an exceptionally respectful, highly encouraging environment. The female trainers are amazing, and people of all age groups work out together happily.",
    date: "1 month ago",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-3",
    author: "Rahul Sharma",
    role: "Bodybuilder",
    rating: 5,
    text: "Great selection of heavy dumbbells and plate-loaded machines. Gym is situated on the 2nd floor, which gets lovely natural light. Trainers are always around to correct your posture, help you spot, and suggest better variations. Highly recommended!",
    date: "3 weeks ago",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "rev-4",
    author: "Farhan Khan",
    role: "Transformation Client",
    rating: 4.9,
    text: "Incredible guidance from the head fitness coaches here. I started my transformation journey 3 months ago, and with their regular weight loss regime and diet support, I am seeing major changes. The gym is super clean and smells fresh.",
    date: "2 months ago",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

export const GYM_TRAINERS: Trainer[] = [
  {
    name: "Coach Sohail Khan",
    role: "Head Strength Coach & Nutritionist",
    certifications: ["K11 Certified Trainer", "Sports Nutrition Specialist"],
    specialty: "High-End Transformation & Competition Styling",
    imageUrl: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=300"
  },
  {
    name: "Coach Priya",
    role: "Senior Fitness & Cardio Lead",
    certifications: ["ACE Personal Trainer", "Functional Conditioning Certified"],
    specialty: "Fat Loss, Posture Mechanics, HIIT Conditioning",
    imageUrl: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=300"
  }
];
