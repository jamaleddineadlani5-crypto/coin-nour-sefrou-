import { motion } from 'motion/react';

interface GalleryProps {
  lang: 'ar' | 'en';
}

const images = [
  { url: 'https://images.unsplash.com/photo-1544148103-0773bf10d330', title: 'Atmosphere' },
  { url: 'https://images.unsplash.com/photo-1570535492196-03612869fb23', title: 'Avocado Drink' },
  { url: 'https://images.unsplash.com/photo-1585238342024-78d387f3a707', title: 'Tajine' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de', title: 'Interior' },
  { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4', title: 'Dining' },
  { url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3', title: 'Tea Ceremony' },
  { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', title: 'Presentation' },
  { url: 'https://images.unsplash.com/photo-1550966842-2849a28b0761', title: 'Corner View' },
];

export default function Gallery({ lang }: GalleryProps) {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">{lang === 'ar' ? 'معرض الصور' : 'Gallery'}</h1>
          <p className="max-w-2xl mx-auto text-gray-500 leading-relaxed">
            {lang === 'ar' 
              ? 'لمحات من الأجواء الهادئة والأطباق الشهية التي تنتظركم في كوين نور.' 
              : 'Glimpses of the quiet atmosphere and delicious dishes that await you at Coin Nour.'}
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[32px] group"
            >
              <img 
                src={`${img.url}?auto=format&fit=crop&q=80&w=800`} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-lg font-serif border-b border-white pb-1">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
