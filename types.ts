
export interface BlogPost {
  id: string; // Using slug as ID
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  imageUrl: string;
  categories: string[];
}