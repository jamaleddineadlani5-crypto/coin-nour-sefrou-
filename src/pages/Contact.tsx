import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

interface ContactProps {
  lang: 'ar' | 'en';
}

export default function Contact({ lang }: ContactProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert(lang === 'ar' ? 'شكراً لتواصلك معنا! سنرد عليك في أقرب وقت.' : 'Thank you for contacting us! We will get back to you soon.');
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">{lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}</h1>
          <p className="max-w-2xl mx-auto text-gray-500 leading-relaxed">
            {lang === 'ar' 
              ? 'سواء كنت ترغب في حجز طاولة أو لديك أي استفسار، فريقنا دائماً في الخدمة.' 
              : 'Whether you want to book a table or have any inquiry, our team is always at your service.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[var(--color-brand-orange)]">
                  <Phone size={20} />
                  <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'الهاتف' : 'Phone'}</h3>
                </div>
                <p className="text-xl font-serif">{CONTACT_INFO.phone}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[var(--color-brand-orange)]">
                  <Mail size={20} />
                  <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</h3>
                </div>
                <p className="text-lg">{CONTACT_INFO.email}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[var(--color-brand-orange)]">
                  <MapPin size={20} />
                  <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'العنوان' : 'Address'}</h3>
                </div>
                <p className="text-lg leading-relaxed">{lang === 'ar' ? CONTACT_INFO.addressAr : CONTACT_INFO.address}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[var(--color-brand-orange)]">
                  <Clock size={20} />
                  <h3 className="font-bold text-sm uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'ساعات العمل' : 'Hours'}</h3>
                </div>
                <div className="text-sm space-y-1">
                  <p>{lang === 'ar' ? 'الإثنين - الجمعة' : 'Mon - Fri'}: {lang === 'ar' ? CONTACT_INFO.hours.weekdaysAr : CONTACT_INFO.hours.weekdays}</p>
                  <p>{lang === 'ar' ? 'السبت - الأحد' : 'Sat - Sun'}: {lang === 'ar' ? CONTACT_INFO.hours.weekendsAr : CONTACT_INFO.hours.weekends}</p>
                </div>
              </div>
            </div>

            {/* Mock Map */}
            <div className="rounded-[40px] overflow-hidden bg-gray-200 h-80 relative shadow-inner">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-center p-8">
                  <div>
                    <MapPin size={48} className="mx-auto mb-4" />
                    <p>{lang === 'ar' ? 'خريطة جوجل ستظهر هنا' : 'Google Maps will appear here'}</p>
                    <p className="text-xs mt-2">{CONTACT_INFO.addressAr}</p>
                    <a 
                      href="https://www.google.com/maps/search/Sefrou+restaurants" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block mt-4 text-[var(--color-brand-olive)] font-bold hover:underline"
                    >
                        {lang === 'ar' ? 'افتح في الخرائط' : 'Open in Maps'}
                    </a>
                  </div>
               </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 md:p-12 rounded-[48px] shadow-sm border border-gray-100"
          >
            <h2 className="text-3xl font-serif mb-8">{lang === 'ar' ? 'أرسل لنا رسالة' : 'Send us a Message'}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--color-brand-olive)] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--color-brand-olive)] transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--color-brand-olive)] transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">{lang === 'ar' ? 'الرسالة' : 'Message'}</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[var(--color-brand-olive)] transition-all"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full btn-primary py-4 flex items-center justify-center gap-3"
              >
                {lang === 'ar' ? 'إرسال الرسالة' : 'Send Message'} <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
