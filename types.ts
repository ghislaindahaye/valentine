export interface LoveStoryItem {
  id: number;
  type: "image" | "text";
  content: string;
  title: string;
  date?: string;
}


export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}
