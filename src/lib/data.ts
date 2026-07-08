export interface App {
  id: string;
  name: string;
  icon: string;
  developer: string;
  category: string;
  rating: number;
  description: string;
  screenshots: string[];
  version: string;
  size: string;
  updated: string;
  featured: boolean;
  topRated: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const categories: Category[] = [
  { id: "productivity", name: "Productivity", icon: "productivity", description: "Tools to help you get things done faster" },
  { id: "games", name: "Games", icon: "games", description: "Fun and entertaining games for all ages" },
  { id: "education", name: "Education", icon: "education", description: "Learn something new every day" },
  { id: "tools", name: "Tools", icon: "tools", description: "Utility apps for everyday tasks" },
];

export const apps: App[] = [
  {
    id: "noteflow",
    name: "NoteFlow",
    icon: "note",
    developer: "AppStore Labs",
    category: "productivity",
    rating: 4.8,
    description: "A powerful note-taking app with real-time collaboration, markdown support, and seamless sync across all your devices. Organize your thoughts with notebooks, tags, and folders.",
    screenshots: ["note", "task", "calendar"],
    version: "3.2.1",
    size: "24 MB",
    updated: "2026-06-28",
    featured: true,
    topRated: true,
  },
  {
    id: "taskmaster",
    name: "TaskMaster",
    icon: "task",
    developer: "Productivity Inc.",
    category: "productivity",
    rating: 4.6,
    description: "Manage your tasks with ease. Set deadlines, priorities, and reminders. Integrated calendar view and team collaboration features.",
    screenshots: ["task", "calendar", "note"],
    version: "2.1.0",
    size: "18 MB",
    updated: "2026-07-01",
    featured: true,
    topRated: false,
  },
  {
    id: "calendara",
    name: "Calendara",
    icon: "calendar",
    developer: "AppStore Labs",
    category: "productivity",
    rating: 4.5,
    description: "Smart calendar app that integrates with your email, maps, and contacts. AI-powered scheduling suggests the best meeting times.",
    screenshots: ["calendar", "calendar", "calendar"],
    version: "5.0.2",
    size: "32 MB",
    updated: "2026-06-15",
    featured: false,
    topRated: true,
  },
  {
    id: "pixelquest",
    name: "PixelQuest",
    icon: "sword",
    developer: "GameForge",
    category: "games",
    rating: 4.9,
    description: "An epic retro-style adventure game with stunning pixel art. Explore dungeons, defeat monsters, and collect treasures in a vast open world.",
    screenshots: ["sword", "shield", "puzzle"],
    version: "1.4.3",
    size: "156 MB",
    updated: "2026-07-05",
    featured: true,
    topRated: true,
  },
  {
    id: "speedracer",
    name: "SpeedRacer",
    icon: "car",
    developer: "GameForge",
    category: "games",
    rating: 4.3,
    description: "High-octane racing game with realistic physics, customizable cars, and tracks from around the world. Multiplayer mode supports up to 8 players.",
    screenshots: ["car", "car", "car"],
    version: "2.0.1",
    size: "210 MB",
    updated: "2026-06-20",
    featured: false,
    topRated: false,
  },
  {
    id: "puzzler",
    name: "Puzzler",
    icon: "puzzle",
    developer: "Brain Games Co.",
    category: "games",
    rating: 4.7,
    description: "Hundreds of brain-teasing puzzles and riddles. New puzzles added weekly. Challenge your friends and compare scores on the leaderboard.",
    screenshots: ["puzzle", "puzzle", "puzzle"],
    version: "4.1.0",
    size: "45 MB",
    updated: "2026-07-02",
    featured: true,
    topRated: true,
  },
  {
    id: "lingua",
    name: "Lingua",
    icon: "globe",
    developer: "EduSoft",
    category: "education",
    rating: 4.7,
    description: "Learn over 30 languages with interactive lessons, speech recognition, and personalized learning paths. Perfect for beginners and advanced learners alike.",
    screenshots: ["globe", "globe", "globe"],
    version: "6.2.0",
    size: "89 MB",
    updated: "2026-07-03",
    featured: true,
    topRated: true,
  },
  {
    id: "mathgenius",
    name: "MathGenius",
    icon: "calculator",
    developer: "EduSoft",
    category: "education",
    rating: 4.4,
    description: "Fun math challenges for all ages. Adaptive difficulty adjusts to your skill level. Track your progress and earn achievements.",
    screenshots: ["calculator", "calculator", "calculator"],
    version: "3.0.5",
    size: "34 MB",
    updated: "2026-05-12",
    featured: false,
    topRated: false,
  },
  {
    id: "stargazer",
    name: "StarGazer",
    icon: "telescope",
    developer: "SpaceApps",
    category: "education",
    rating: 4.9,
    description: "Explore the night sky with this interactive astronomy app. Point your device at the sky to identify stars, planets, and constellations in real time.",
    screenshots: ["telescope", "telescope", "telescope"],
    version: "2.3.4",
    size: "67 MB",
    updated: "2026-06-30",
    featured: false,
    topRated: true,
  },
  {
    id: "securevault",
    name: "SecureVault",
    icon: "shield",
    developer: "Security Pro",
    category: "tools",
    rating: 4.8,
    description: "Your all-in-one password manager and digital vault. Securely store passwords, notes, and documents with end-to-end encryption.",
    screenshots: ["shield", "shield", "shield"],
    version: "4.0.3",
    size: "28 MB",
    updated: "2026-07-06",
    featured: true,
    topRated: true,
  },
  {
    id: "weatherpro",
    name: "WeatherPro",
    icon: "cloud",
    developer: "Weather Inc.",
    category: "tools",
    rating: 4.5,
    description: "Accurate weather forecasts with beautiful visualizations. Radar maps, hourly forecasts, severe weather alerts, and air quality index.",
    screenshots: ["cloud", "cloud", "cloud"],
    version: "7.1.2",
    size: "42 MB",
    updated: "2026-06-25",
    featured: false,
    topRated: false,
  },
  {
    id: "filehub",
    name: "FileHub",
    icon: "folder",
    developer: "CloudTech",
    category: "tools",
    rating: 4.2,
    description: "Cloud file manager that connects to Dropbox, Google Drive, OneDrive, and more. Preview, organize, and share files from a single interface.",
    screenshots: ["folder", "folder", "folder"],
    version: "1.8.6",
    size: "19 MB",
    updated: "2026-06-10",
    featured: false,
    topRated: false,
  },
];

export function getFeaturedApps(): App[] {
  return apps.filter((a) => a.featured);
}

export function getTopRatedApps(): App[] {
  return apps.filter((a) => a.topRated);
}

export function getAppsByCategory(categoryId: string): App[] {
  return apps.filter((a) => a.category === categoryId);
}

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getApp(id: string): App | undefined {
  return apps.find((a) => a.id === id);
}

export function searchApps(query: string): App[] {
  const q = query.toLowerCase();
  return apps.filter(
    (a) =>
      a.name.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.developer.toLowerCase().includes(q)
  );
}

export function getCategoryAppCount(categoryId: string): number {
  return apps.filter((a) => a.category === categoryId).length;
}
