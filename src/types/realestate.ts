export interface Project {
  id: string;
  code: string;
  title: string;
  category: string;
  area: string;
  location: string;
  delivery: string;
  image: string;
  blueprint: string;
  stats: {
    levels: number;
    units: number;
    cert: string;
    structuralType: string;
    height: string;
    efficiency: string;
  };
  features: string[];
}

export interface LayerBreakdown {
  id: string;
  title: string;
  tag: string;
  description: string;
  metrics: { label: string; value: string }[];
  color: string;
}
