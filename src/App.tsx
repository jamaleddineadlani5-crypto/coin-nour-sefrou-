/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageCircle, Instagram, Clock, MapPin, Menu as MenuIcon, X } from 'lucide-react';

import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import { CONTACT_INFO } from './constants';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');

  const toggleLang = () => setLang(prev => prev === 'ar' ? 'en' : 'ar');

  const navLinks = [
    { title: 'الرئيسية', titleEn: 'Home', path: '/' },
    { title: 'المنيو', titleEn: 'Menu', path: '/menu' },
    { title: 'معرض الصور', titleEn: 'Gallery', path: '/gallery' },
    { title: 'قصتنا', titleEn: 'About', path: '/about' },
    { title: 'اتصل بنا', titleEn: 'Contact', path: '/contact' },
  ];

  return (
    <Router>
      <div className={`min-h-screen flex flex-col ${lang === 'ar' ? 'font-serif' : 'font-sans'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <ScrollToTop />
        
        {/* Navigation */}
        <header className="sticky top-0 z-40 bg-[var(--color-brand-cream)]/80 backdrop-blur-md border-b border-gray-200">
          <nav className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-[var(--color-brand-olive)] flex items-center gap-2">
              <span className="serif">COIN NOUR</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className="text-sm font-medium hover:text-[var(--color-brand-orange)] transition-colors"
                >
                  {lang === 'ar' ? link.title : link.titleEn}
                </Link>
              ))}
              <button 
                onClick={toggleLang}
                className="px-3 py-1 border border-gray-300 rounded-full text-xs hover:bg-gray-100 transition-all"
              >
                {lang === 'ar' ? 'English' : 'العربية'}
              </button>
              <Link to="/contact" className="btn-primary py-2 text-sm">
                {lang === 'ar' ? 'حجز طاولة' : 'Book a Table'}
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
              <MenuIcon className="w-6 h-6" />
            </button>
          </nav>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 z-50 bg-white p-6 flex flex-col md:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-xl font-bold serif text-[var(--color-brand-olive)]">COIN NOUR</span>
                <button onClick={() => setIsMenuOpen(false)}><X /></button>
              </div>
              <div className="flex flex-col gap-6 text-2xl font-serif">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path} 
                    to={link.path} 
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:text-[var(--color-brand-orange)]"
                  >
                    {lang === 'ar' ? link.title : link.titleEn}
                  </Link>
                ))}
                <button 
                  onClick={() => { toggleLang(); setIsMenuOpen(false); }}
                  className="text-left text-sm opacity-60"
                >
                  {lang === 'ar' ? 'Show in English' : 'عرض بالعربية'}
                </button>
              </div>
              <div className="mt-auto pt-8 border-t border-gray-100">
                <p className="text-sm text-gray-500 mb-4">{lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}</p>
                <div className="flex gap-4">
                  <a href={`tel:${CONTACT_INFO.phone}`} className="p-3 bg-gray-100 rounded-full"><Phone size={20} /></a>
                  <a href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\s+/g, '')}`} className="p-3 bg-green-100 text-green-600 rounded-full"><MessageCircle size={20} /></a>
                  <a href="#" className="p-3 bg-pink-100 text-pink-600 rounded-full"><Instagram size={20} /></a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/menu" element={<Menu lang={lang} />} />
            <Route path="/gallery" element={<Gallery lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
          </Routes>
        </main>

        <footer className="bg-gray-900 text-gray-400 py-16 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <h3 className="text-white text-xl font-bold serif tracking-wider">COIN NOUR</h3>
              <p className="text-sm leading-relaxed">
                {lang === 'ar' 
                  ? 'وجهتكم المفضلة في مدينة صفرو لتناول ألذ الوجبات والعصائر الطازجة في أجواء راقية وهادئة.' 
                  : 'Your favorite destination in Sefrou for the most delicious meals and fresh juices in a sophisticated and quiet atmosphere.'}
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-medium">{lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}</h4>
              <ul className="space-y-2 text-sm">
                {navLinks.map(link => (
                  <li key={link.path}><Link to={link.path} className="hover:text-white transition-colors">{lang === 'ar' ? link.title : link.titleEn}</Link></li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-medium">{lang === 'ar' ? 'ساعات العمل' : 'Opening Hours'}</h4>
              <div className="text-sm space-y-2">
                <p className="flex items-center gap-2 flex-row-reverse"><Clock size={16} /> <span>{lang === 'ar' ? 'الإثنين - الجمعة' : 'Mon - Fri'}: {lang === 'ar' ? CONTACT_INFO.hours.weekdaysAr : CONTACT_INFO.hours.weekdays}</span></p>
                <p className="flex items-center gap-2 flex-row-reverse"><Clock size={16} /> <span>{lang === 'ar' ? 'السبت - الأحد' : 'Sat - Sun'}: {lang === 'ar' ? CONTACT_INFO.hours.weekendsAr : CONTACT_INFO.hours.weekends}</span></p>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-medium">{lang === 'ar' ? 'تواصل معنا' : 'Contact'}</h4>
              <div className="text-sm space-y-2">
                <p className="flex items-center gap-2 flex-row-reverse"><MapPin size={16} /> <span>{lang === 'ar' ? CONTACT_INFO.addressAr : CONTACT_INFO.address}</span></p>
                <p className="flex items-center gap-2 flex-row-reverse"><Phone size={16} /> <span>{CONTACT_INFO.phone}</span></p>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Coin Nour. All rights reserved.
          </div>
        </footer>

        {/* WhatsApp Floating Button */}
        <a 
          href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\s+/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
      </div>
    </Router>
  );
}
