export interface Hotspot {
  id: string;
  x: number; // percentage left (0-100)
  y: number; // percentage top (0-100)
  title: string;
  body: string;
}

export interface Era {
  id: string;
  order: number;
  period: string; // e.g. "2600–1900 BCE"
  title: string;
  tagline: string;
  narrative: string; // 100-200 words, storytelling voice
  heroImageId: string;
  supportingImageIds: string[];
  hotspots: Hotspot[]; // 3-5
  accent: "marigold" | "peacockTeal" | "sindoorMaroon" | "goldLeaf";
}

export interface GalleryItem {
  id: string;
  imageId: string;
  title: string;
  location: string;
  category: "landscapes" | "culture" | "festivals" | "food" | "heritage";
  caption: string;
  story: string;
  size: "lg" | "md" | "sm";
  ambient?: "temple" | "ocean" | "market";
}

export interface Activity {
  time: "morning" | "afternoon" | "evening";
  title: string;
  location: string;
  notes: string;
}

export interface DayPlan {
  dayNumber: number;
  theme: string;
  activities: Activity[];
  foodRecommendation: string[];
  estimatedDayCostINR: number;
}

export interface StayRecommendation {
  name: string;
  type: string;
  priceRangeINR: string;
}

export interface Itinerary {
  destination: string;
  bestTimeToVisit: string;
  totalBudgetINR: number;
  days: DayPlan[];
  transportTips: string[];
  stayRecommendations: StayRecommendation[];
  source?: "live" | "cached";
}

export interface QuizQuestion {
  id: string;
  imageId: string;
  crop: {
    x: number; // percentage offset
    y: number;
    scale: number;
  };
  question: string;
  options: string[];
  answerIndex: number;
  funFact: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}
