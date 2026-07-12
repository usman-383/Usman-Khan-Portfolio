export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  icon: string; // Lucide icon name
  category: 'Languages' | 'Frontend' | 'Backend' | 'Tools' | 'Core Concepts';
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
}
