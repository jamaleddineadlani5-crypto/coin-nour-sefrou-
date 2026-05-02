import { MenuItem, CategoryInfo } from './types';

export const CATEGORIES: CategoryInfo[] = [
  { id: 'juices', label: 'Fresh Juices', labelAr: 'عصائر طازجة' },
  { id: 'drinks', label: 'Hot & Cold Drinks', labelAr: 'مشروبات ساخنة وباردة' },
  { id: 'meals', label: 'Main Meals', labelAr: 'وجبات رئيسية' },
  { id: 'desserts', label: 'Desserts', labelAr: 'حلويات' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Avocado Almond Smoothy',
    nameAr: 'سموثي الأفوكادو باللوز',
    description: 'Fresh avocado with almonds and pure honey.',
    descriptionAr: 'أفوكادو طازج مع اللوز والعسل الحر.',
    price: 35,
    image: 'https://images.unsplash.com/photo-1570535492196-03612869fb23?q=80&w=600&auto=format&fit=crop',
    category: 'juices'
  },
  {
    id: '2',
    name: 'Traditional Mint Tea',
    nameAr: 'شاي مغربي أصيل',
    description: 'Refreshing Moroccan mint tea served with style.',
    descriptionAr: 'شاي مغربي منعش بالنعناع يقدم بشكل راقي.',
    price: 15,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop',
    category: 'drinks'
  },
  {
    id: '3',
    name: 'Nourish Chicken Salad',
    nameAr: 'سلطة الدجاج المغذية',
    description: 'Grilled chicken breast with seasonal greens and nuts.',
    descriptionAr: 'صدر دجاج مشوي مع خضروات موسمية ومكسرات.',
    price: 65,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
    category: 'meals'
  },
  {
    id: '4',
    name: 'Traditional Tajine',
    nameAr: 'طاجين مغربي أصيل',
    description: 'Slow-cooked lamb with apricots and prunes.',
    descriptionAr: 'لحم مطهو ببطء مع المشمش والبرقوق.',
    price: 85,
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f3a707?q=80&w=600&auto=format&fit=crop',
    category: 'meals'
  }
];

export const CONTACT_INFO = {
  phone: '+212 600 000 000',
  whatsapp: '+212 600 000 000', // Update with real WhatsApp
  email: 'nour@coinnour.ma',
  address: 'Sefrou, Morocco - Near the city center',
  addressAr: 'صفرو، المغرب - بالقرب من وسط المدينة',
  hours: {
    weekdays: '08:00 AM - 11:00 PM',
    weekends: '08:00 AM - 12:00 AM',
    weekdaysAr: '08:00 صباحاً - 11:00 مساءً',
    weekendsAr: '08:00 صباحاً - 12:00 منتصف الليل'
  }
};
