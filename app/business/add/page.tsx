'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

export default function AddBusinessPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    hours: ''
  });

  const categories = [
    { value: 'restaurant', label: language === 'en' ? 'Restaurant' : 'Ресторан' },
    { value: 'retail', label: language === 'en' ? 'Retail' : 'Продавница' },
    { value: 'service', label: language === 'en' ? 'Service' : 'Услуга' },
    { value: 'healthcare', label: language === 'en' ? 'Healthcare' : 'Здравство' },
    { value: 'automotive', label: language === 'en' ? 'Automotive' : 'Аутомотив' },
    { value: 'entertainment', label: language === 'en' ? 'Entertainment' : 'Забава' },
    { value: 'professional', label: language === 'en' ? 'Professional' : 'Професионално' }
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
      setMessage(language === 'en' ? 'Please sign in to add a business.' : 'Молимо пријавите се да додате предузеће.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase
        .from('businesses')
        .insert([
          {
            ...formData,
            owner_id: user.id,
            rating: 0.0,
            verified: false
          }
        ])
        .select()
        .single();

      if (error) throw error;

      setMessage(language === 'en' ? 'Business added successfully!' : 'Предузеће успешно додато!');
      setFormData({
        name: '',
        description: '',
        category: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        hours: ''
      });

      setTimeout(() => {
        window.location.href = '/business';
      }, 2000);
    } catch (error: any) {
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
                  ? 'You need to sign in to add your business to our directory.'
                  : 'Морате се пријавити да додате своје предузеће у наш именик.'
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
      
      <section className="py-16">
        <div className="max-w-2xl mx-auto px-6">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {language === 'en' ? 'Add Your Business' : 'Додајте своје предузеће'}
              </h1>
              <p className="text-gray-600">
                {language === 'en'
                  ? 'Join the Windsor business directory and connect with our community.'
                  : 'Придружите се Виндсор именику предузећа и повежите се са нашом заједницом.'
                }
              </p>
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

            <form onSubmit={handleSubmit} id="add-business-form" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Business Name *' : 'Назив предузећа *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Category *' : 'Категорија *'}
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm pr-8"
                    required
                  >
                    <option value="">
                      {language === 'en' ? 'Select a category' : 'Изаберите категорију'}
                    </option>
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Description' : 'Опис'}
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm resize-none"
                    placeholder={language === 'en' ? 'Describe your business...' : 'Опишите своје предузеће...'}
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {formData.description.length}/500 {language === 'en' ? 'characters' : 'карактера'}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Address *' : 'Адреса *'}
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Phone' : 'Телефон'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Email' : 'Имејл'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Website' : 'Веб сајт'}
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Business Hours' : 'Радно време'}
                  </label>
                  <input
                    type="text"
                    name="hours"
                    value={formData.hours}
                    onChange={(e) => setFormData({...formData, hours: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                    placeholder={language === 'en' ? 'Mon-Fri 9AM-6PM' : 'Пон-Пет 9-18h'}
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      {language === 'en' ? 'Adding...' : 'Додајемо...'}
                    </div>
                  ) : (
                    language === 'en' ? 'Add Business' : 'Додај предузеће'
                  )}
                </button>
                
                <Link href="/business">
                  <button type="button" className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap">
                    {language === 'en' ? 'Cancel' : 'Откажи'}
                  </button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}