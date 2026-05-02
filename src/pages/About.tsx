import { motion } from 'motion/react';

interface AboutProps {
  lang: 'ar' | 'en';
}

export default function About({ lang }: AboutProps) {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[var(--color-brand-orange)] uppercase tracking-widest text-xs font-bold mb-4 block">
              {lang === 'ar' ? 'قصتنا' : 'Our Story'}
            </span>
            <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
              {lang === 'ar' ? 'أكثر من مجرد مطعم.. إنه ركن للنور' : 'More than just a restaurant.. It is a corner of light'}
            </h1>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                {lang === 'ar' 
                  ? 'بدأت رحلة كوين نور (ركن النور) في قلب مدينة صفرو الجميلة، بدافع الشغف بتقديم تجربة طعام فريدة تجمع بين دفء التقاليد وعصرية المذاق.' 
                  : 'The journey of Coin Nour (Corner of Light) began in the heart of the beautiful city of Sefrou, driven by a passion to provide a unique dining experience that combines the warmth of traditions and the modernity of taste.'}
              </p>
              <p>
                {lang === 'ar' 
                  ? 'رؤيتنا هي أن نكون الوجهة المفضلة لكل من يبحث عن الجودة، النظافة، والأجواء الهادئة. نؤمن بأن كل وجبة هي قصة، ونحن هنا لنحكيها بأجمل المكونات.' 
                  : 'Our vision is to be the preferred destination for everyone looking for quality, cleanliness, and a quiet atmosphere. We believe that every meal is a story, and we are here to tell it with the most beautiful ingredients.'}
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[40px] overflow-hidden aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop" 
                alt="Restaurant Corner" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[var(--color-brand-olive)] rounded-full -z-10 opacity-20"></div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="bg-white rounded-[48px] p-12 md:p-24 shadow-sm border border-gray-100">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4">{lang === 'ar' ? 'قيمنا الأساسية' : 'Our Core Values'}</h2>
            <div className="h-1 w-20 bg-[var(--color-brand-orange)] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center">
              <h3 className="text-xl font-bold font-serif mb-4">{lang === 'ar' ? 'الجودة المطلقة' : 'Absolute Quality'}</h3>
              <p className="text-gray-500 text-sm">
                {lang === 'ar' ? 'لا نرضى بأقل من الكمال في اختيار المكونات وطريقة التقديم.' : 'We do not settle for less than perfection in choosing ingredients and presentation.'}
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold font-serif mb-4">{lang === 'ar' ? 'حسن الضيافة' : 'Hospitality'}</h3>
              <p className="text-gray-500 text-sm">
                {lang === 'ar' ? 'زوارنا هم ضيوف في بيتنا، نسعى دائماً لجعلهم يشعرون بالراحة والترحاب.' : 'Our visitors are guests in our home, we always strive to make them feel comfortable and welcomed.'}
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold font-serif mb-4">{lang === 'ar' ? 'دعم المحلي' : 'Supporting Local'}</h3>
              <p className="text-gray-500 text-sm">
                {lang === 'ar' ? 'نعتمد بشكل أساسي على منتجات مزارعي وتجار مدينة صفرو والنواحي.' : 'We rely mainly on the products of farmers and traders of Sefrou and its surroundings.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
