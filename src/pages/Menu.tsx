import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, MENU_ITEMS } from '../constants';
import { Category } from '../types';

interface MenuProps {
  lang: 'ar' | 'en';
}

export default function Menu({ lang }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">{lang === 'ar' ? 'قائمة المأكولات' : 'Our Menu'}</h1>
          <p className="max-w-2xl mx-auto text-gray-500 leading-relaxed">
            {lang === 'ar' 
              ? 'اكتشف النكهات الفريدة التي نقدمها، من العصائر المنعشة إلى الأطباق المغربية والعالمية المحضرة بكل حب.' 
              : 'Discover the unique flavors we offer, from refreshing juices to Moroccan and international dishes prepared with love.'}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === 'all' 
                ? 'bg-[var(--color-brand-olive)] text-white' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            {lang === 'ar' ? 'الكل' : 'All'}
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id 
                  ? 'bg-[var(--color-brand-olive)] text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {lang === 'ar' ? cat.labelAr : cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="card-organic flex flex-col sm:flex-row h-full"
              >
                <div className="sm:w-1/3 h-48 sm:h-auto">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 sm:w-2/3 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold font-serif">{lang === 'ar' ? item.nameAr : item.name}</h3>
                    <span className="text-[var(--color-brand-orange)] font-bold">{item.price} DH</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 flex-grow">
                    {lang === 'ar' ? item.descriptionAr : item.description}
                  </p>
                  <div className="flex justify-between items-center text-xs uppercase tracking-widest text-[#5A5A40]">
                    <span>{lang === 'ar' ? CATEGORIES.find(c => c.id === item.category)?.labelAr : CATEGORIES.find(c => c.id === item.category)?.label}</span>
                    <button className="hover:underline font-bold transition-all">
                      {lang === 'ar' ? 'أضف للحجز' : 'Add to Order'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Special Menu Note */}
        <div className="mt-20 p-8 border border-dashed border-gray-300 rounded-[32px] text-center">
            <p className="text-gray-500 text-sm italic italic">
                {lang === 'ar' 
                    ? '* جميع عصائرنا يتم تحضيرها فورياً عند الطلب للحفاظ على القيمة الغذائية والمذاق الطازج.' 
                    : '* All our juices are prepared instantly upon request to maintain nutritional value and fresh taste.'}
            </p>
        </div>
      </div>
    </div>
  );
}
