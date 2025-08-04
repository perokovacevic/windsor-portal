'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CreateEventPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date_time: '',
    location: '',
    category: '',
    price: '',
    organizer_info: ''
  });
  const router = useRouter();

  const categories = [
    { en: 'Festival', sr: 'Фестивал' },
    { en: 'Business', sr: 'Бизнис' },
    { en: 'Culture', sr: 'Култура' },
    { en: 'Community', sr: 'Заједница' },
    { en: 'Sports', sr: 'Спорт' },
    { en: 'Education', sr: 'Образовање' },
    { en: 'Entertainment', sr: 'Забава' },
    { en: 'Health', sr: 'Здравље' }
  ];

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setMessage(language === 'en' ? 'Please sign in to create events.' : 'Молимо пријавите се да направите догађај.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase
        .from('events')
        .insert([
          {
            title: formData.title,
            description: formData.description,
            date_time: formData.date_time,
            location: formData.location,
            organizer_id: user.id,
            image_url: `https://readdy.ai/api/search-image?query=community%20event%20$%7BformData.category%7D%20Windsor%20gathering%20celebration%20modern%20minimalist%20clean%20professional%20background&width=800&height=600&seq=event-${Date.now()}&orientation=landscape`
          }
        ])
        .select()
        .single();

      if (error) throw error;

      setMessage(language === 'en' ? 'Event created successfully!' : 'Догађај успешно направљен!');
      
      setTimeout(() => {
        router.push('/events');
      }, 2000);
    } catch (error: any) {
      console.error('Error creating event:', error);
      setMessage(error.message);
    }

    setLoading(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-white">
        <Header language={language} />
        
        <section className="py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <i className="ri-lock-line text-2xl text-gray-600"></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {language === 'en' ? 'Sign In Required' : 'Потребна је пријава'}
              </h1>
              <p className="text-gray-600 mb-6">
                {language === 'en' 
                  ? 'You need to sign in to create events.'
                  : 'Морате се пријавити да направите догађај.'
                }
              </p>
              <Link href="/auth">
                <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                  {language === 'en' ? 'Sign In' : 'Пријави се'}
                </button>
              </Link>
            </div>
          </div>
        </section>

        <Footer language={language} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />
      
      <div className="py-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {language === 'en' ? 'Create Community Event' : 'Направи догађај заједнице'}
              </h1>
              <p className="text-gray-600 mt-2">
                {language === 'en' 
                  ? 'Share an upcoming event with the Windsor community'
                  : 'Поделите предстојећи догађај са Виндзор заједницом'
                }
              </p>
            </div>
            <Link
              href="/dashboard"
              className="text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              {language === 'en' ? '← Back to Dashboard' : '← Назад на таблу'}
            </Link>
          </div>

          {message && (
            <div className={`mb-6 p-4 rounded-lg text-sm ${
              message.includes('successfully') || message.includes('успешно')
                ? 'bg-green-100 text-green-700 border border-green-200'
                : 'bg-red-100 text-red-700 border border-red-200'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} id="create-event-form" className="bg-white rounded-xl shadow-lg border">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">
                {language === 'en' ? 'Event Information' : 'Информације о догађају'}
              </h2>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Event Title' : 'Назив догађаја'}
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder={language === 'en' ? 'Enter event title' : 'Унесите назив догађаја'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Date & Time' : 'Датум и време'}
                  </label>
                  <input
                    type="datetime-local"
                    name="date_time"
                    value={formData.date_time}
                    onChange={(e) => setFormData({...formData, date_time: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Category' : 'Категорија'}
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm pr-8"
                    required
                  >
                    <option value="">
                      {language === 'en' ? 'Select Category' : 'Изаберите категорију'}
                    </option>
                    {categories.map((cat, index) => (
                      <option key={index} value={cat.en.toLowerCase()}>
                        {language === 'en' ? cat.en : cat.sr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Location' : 'Локација'}
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  placeholder={language === 'en' ? 'Enter event location' : 'Унесите локацију догађаја'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Description' : 'Опис'}
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder={language === 'en' 
                    ? 'Describe your event, what attendees can expect, any special requirements...' 
                    : 'Опишите ваш догађај, шта учесници могу очекивати, било које посебне захтеве...'
                  }
                  rows={6}
                  maxLength={1000}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm resize-none"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  {formData.description.length}/1000 {language === 'en' ? 'characters' : 'карактера'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Price/Fee' : 'Цена/Накнада'}
                  </label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    placeholder={language === 'en' ? 'Free, $25, etc.' : 'Бесплатно, $25, итд.'}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Contact Info' : 'Контакт информације'}
                  </label>
                  <input
                    type="text"
                    name="organizer_info"
                    value={formData.organizer_info}
                    onChange={(e) => setFormData({...formData, organizer_info: e.target.value})}
                    placeholder={language === 'en' ? 'Phone or email for inquiries' : 'Телефон или имејл за упите'}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <Link href="/events">
                  <button type="button" className="text-gray-600 hover:text-gray-900 cursor-pointer">
                    {language === 'en' ? 'Cancel' : 'Откажи'}
                  </button>
                </Link>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      {language === 'en' ? 'Creating...' : 'Стварамо...'}
                    </div>
                  ) : (
                    language === 'en' ? 'Create Event' : 'Направи догађај'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Footer language={language} />
    </div>
  );
}