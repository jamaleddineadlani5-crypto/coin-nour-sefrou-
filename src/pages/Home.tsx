import { motion } from 'motion/react';
import { ArrowRight, Star, Utensils, Coffee, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS } from '../constants';

interface HomeProps {
  lang: 'ar' | 'en';
}

export default function Home({ lang }: HomeProps) {
  const featuredItems = MENU_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2000&auto=format&fit=crop" 
            alt="Restaurant Atmosphere" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-4 border border-white/30 rounded-full text-xs uppercase tracking-widest mb-6">
              {lang === 'ar' ? 'مرحباً بكم في كوين نور' : 'Welcome to Coin Nour'}
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[0.9]">
              {lang === 'ar' ? 'تجربة مذاق لا تُنسى في قلب صفرو' : 'Unforgettable Taste in the Heart of Sefrou'}
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-light">
              {lang === 'ar' 
                ? 'نقدم لكم أجود أنواع العصائر الطازجة والوجبات العصرية بلمسة مغربية أصيلة.' 
                : 'We offer you the finest fresh juices and modern meals with an authentic Moroccan touch.'}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/menu" className="btn-primary bg-[var(--color-brand-orange)] border-none">
                {lang === 'ar' ? 'استعرض المنيو' : 'Explore Menu'}
              </Link>
              <Link to="/contact" className="px-8 py-3 rounded-full border border-white/50 hover:bg-white hover:text-black transition-all">
                {lang === 'ar' ? 'احجز الآن' : 'Book Now'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-6">
              <Coffee size={24} />
            </div>
            <h3 className="text-2xl font-serif">{lang === 'ar' ? 'مشروبات مختارة' : 'Specialty Drinks'}</h3>
            <p className="text-gray-500 leading-relaxed">
              {lang === 'ar' 
                ? 'استمتع بتشكيلة واسعة من القهوة المختصة والعصائر الطبيعية 100%.' 
                : 'Enjoy a wide selection of specialty coffee and 100% natural juices.'}
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <Leaf size={24} />
            </div>
            <h3 className="text-2xl font-serif">{lang === 'ar' ? 'مكونات طازجة' : 'Fresh Ingredients'}</h3>
            <p className="text-gray-500 leading-relaxed">
              {lang === 'ar' 
                ? 'نحرص دائماً على اختيار أفضل المكونات المحلية الطازجة يومياً.' 
                : 'We always make sure to choose the best fresh local ingredients daily.'}
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Utensils size={24} />
            </div>
            <h3 className="text-2xl font-serif">{lang === 'ar' ? 'وجبات عصرية' : 'Modern Meals'}</h3>
            <p className="text-gray-500 leading-relaxed">
              {lang === 'ar' 
                ? 'قائمة طعام متنوعة تجمع بين الحداثة والتقاليد لإرضاء جميع الأذواق.' 
                : 'A diverse menu that combines modernity and tradition to satisfy all tastes.'}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 px-4 bg-[var(--color-brand-cream)]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <span className="text-[var(--color-brand-orange)] uppercase tracking-widest text-xs font-bold mb-2 block">
                {lang === 'ar' ? 'من مطبخنا' : 'From Our Kitchen'}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif">{lang === 'ar' ? 'أطباقنا المميزة' : 'Our Signature Dishes'}</h2>
            </div>
            <Link to="/menu" className="flex items-center gap-2 text-[var(--color-brand-olive)] font-medium hover:underline">
              {lang === 'ar' ? 'عرض المنيو الكامل' : 'View Full Menu'} <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-organic group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                    {item.price} DH
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-serif mb-2">{lang === 'ar' ? item.nameAr : item.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">
                    {lang === 'ar' ? item.descriptionAr : item.description}
                  </p>
                  <Link to="/menu" className="text-sm font-bold uppercase tracking-widest text-[var(--color-brand-olive)] hover:text-[var(--color-brand-orange)] transition-colors">
                    {lang === 'ar' ? 'اطلب الآن' : 'Order Now'}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Google Reviews */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">{lang === 'ar' ? 'ماذا يقول زباؤننا' : 'What Our Customers Say'}</h2>
          <div className="flex justify-center gap-1 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
          </div>
          <p className="mt-2 text-sm text-gray-500">4.9/5 based on 200+ Google Reviews</p>
        </div>

        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="inline-block w-80 p-8 bg-gray-50 rounded-3xl shrink-0 whitespace-normal">
              <p className="text-gray-600 mb-6 italic italic text-sm">
                "{lang === 'ar' 
                  ? 'تجربة رائعة، الخدمة سريعة والأكل في منتهى اللذة. أنصح الجميع بتجربة عصير الأفوكادو الخاص بهم!' 
                  : 'Great experience, fast service and delicious food. I recommend everyone to try their special avocado juice!'}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--color-brand-olive)] rounded-full flex items-center justify-center text-white font-bold">
                  {i}
                </div>
                <div>
                  <p className="font-bold text-sm">Customer {i}</p>
                  <p className="text-xs text-gray-400">Local Guide</p>
                </div>
              </div>
            </div>
          ))}
          {/* Repeat for seamless marquee */}
          {[1, 2, 3, 4, 5].map((i) => (
             <div key={`copy-${i}`} className="inline-block w-80 p-8 bg-gray-50 rounded-3xl shrink-0 whitespace-normal">
             <p className="text-gray-600 mb-6 italic italic text-sm">
               "{lang === 'ar' 
                 ? 'تجربة رائعة، الخدمة سريعة والأكل في منتهى اللذة. أنصح الجميع بتجربة عصير الأفوكادو الخاص بهم!' 
                 : 'Great experience, fast service and delicious food. I recommend everyone to try their special avocado juice!'}"
             </p>
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-[var(--color-brand-olive)] rounded-full flex items-center justify-center text-white font-bold">
                 {i}
               </div>
               <div>
                 <p className="font-bold text-sm">Customer {i}</p>
                 <p className="text-xs text-gray-400">Local Guide</p>
               </div>
             </div>
           </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-[var(--color-brand-olive)] rounded-[40px] p-12 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              {lang === 'ar' ? 'هل أنت مستعد لتجربة فريدة؟' : 'Ready for a unique experience?'}
            </h2>
            <p className="text-white/70 mb-12 max-w-xl mx-auto">
              {lang === 'ar' 
                ? 'انضم إلينا اليوم واستمتع بأفضل الأطباق والعصائر في صفرو. نحن بانتظارك!' 
                : 'Join us today and enjoy the best dishes and juices in Sefrou. We are waiting for you!'}
            </p>
            <Link to="/contact" className="inline-block bg-white text-[var(--color-brand-olive)] px-10 py-4 rounded-full font-bold hover:bg-[var(--color-brand-orange)] hover:text-white transition-all">
              {lang === 'ar' ? 'احجز طاولتك الآن' : 'Book Your Table Now'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
