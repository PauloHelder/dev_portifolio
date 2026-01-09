
export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'automation' | 'ai';
  icon: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
