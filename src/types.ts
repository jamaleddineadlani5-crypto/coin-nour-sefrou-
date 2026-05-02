export interface MenuItem {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  category: string;
}

export type Category = 'juices' | 'drinks' | 'meals' | 'desserts';

export interface CategoryInfo {
  id: Category;
  label: string;
  labelAr: string;
}
