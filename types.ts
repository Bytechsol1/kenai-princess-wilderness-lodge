export interface Review {
  id: string;
  author: string;
  location: string;
  date: string;
  title: string;
  content: string;
  rating: number; // 1-5
  source: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Appetizer' | 'Main' | 'Dessert' | 'Drink';
  image?: string;
}

export interface Restaurant {
  name: string;
  description: string;
  type: 'Fine Dining' | 'Casual' | 'Bar';
  menu: MenuItem[];
}

export interface Hours {
  day: string;
  time: string;
}