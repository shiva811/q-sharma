
export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  description: string[];
  link?: string;
}

export interface Education {
  degree: string;
  institution: string;
  country?: string;
  period: string;
  details?: string;
  link?: string;
}

export interface Publication {
  year: string;
  title: string;
  journal?: string;
  authors?: string;
  link?: string;
  type: 'Paper' | 'Book Chapter' | 'Reviewer' | 'Thesis' | 'Conference';
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Recommendation {
  name: string;
  title: string;
  email: string;
}
