export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  image: any;
  price: string;
}

export interface SkinType {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  tips: string[];
  image: any;
}