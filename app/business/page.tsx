'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

interface Business {
  id: string;
  name: string;
  description: string | null;
  category: string;
  address: string;
  phone: string | null;
  email: string | null;
  website: string | null;
  hours: string | null;
  image_url: string | null;
  verified: boolean;
  rating: number;
}

export default function BusinessPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'all',
    'restaurant',
    'retail',
    'service',
    'healthcare',
    'automotive',
    'entertainment',
    'professional'
  ];

  const categoryNames = {
    all: language === 'en' ? 'All Categories' : 'Све категорије',
    restaurant: language === 'en' ? 'Restaurants' : 'Ресторани',
    retail: language === 'en' ? 'Retail' : 'Продавнице',
    service: language === 'en' ? 'Services' : 'Услуге',
    healthcare: language === 'en' ? 'Healthcare' : 'Здравство',
    automotive: language === 'en' ? 'Automotive' : 'Аутомотив',
    entertainment: language === 'en' ? 'Entertainment' : 'Забава',
    professional: language === 'en' ? 'Professional' : 'Професионалне услуге'
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const fetchBusinesses = async () => {
    try {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .order('name');

      if (error) throw error;
      setBusinesses(data || []);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    }
    setLoading(false);
  };

  const filteredBusinesses = businesses.filter(business => {
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (business.description && business.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header language={language} />
        <div className="flex items-center justify-center h-96">
          <div className="w-12 h-12 border-4 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer language={language} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />
      
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100"
               style={{backgroundImage: 'url(https://readdy.ai/api/search-image?query=Modern%20business%20district%20with%20glass%20buildings%2C%20professional%20atmosphere%2C%20clean%20architectural%20lines%2C%20bright%20daylight%2C%20minimal%20modern%20design%20aesthetic&width=1920&height=600&seq=business-hero&orientation=landscape)'}}>
        <div className="absolute inset-0 bg-white/70"></div>
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            {language === 'en' ? 'Windsor Business Directory' : 'Виндсор именик предузећа'}
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Discover local businesses, services, and everything Windsor has to offer our community.'
              : 'Откријте локална предузећа, услуге и све што Виндсор има да понуди нашој заједници.'
            }
          </p>
          <Link href="/business/add">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
              {language === 'en' ? 'Add Your Business' : 'Додајте своје предузеће'}
            </button>
          </Link>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className="flex-1">
              <input
                type="text"
                placeholder={language === 'en' ? 'Search businesses...' : 'Претражите предузећа...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
              />
            </div>
            <div className="md:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm pr-8"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {categoryNames[category as keyof typeof categoryNames]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredBusinesses.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <i className="ri-store-line text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'No businesses found' : 'Нема пронађених предузећа'}
              </h3>
              <p className="text-gray-600 mb-6">
                {language === 'en' 
                  ? 'Be the first to add a business to our directory!'
                  : 'Будите први који ће додати предузеће у наш именик!'
                }
              </p>
              <Link href="/business/add">
                <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                  {language === 'en' ? 'Add Business' : 'Додај предузеће'}
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBusinesses.map((business) => (
                <div key={business.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-48 bg-gray-200 relative">
                    {business.image_url ? (
                      <img
                        src={business.image_url}
                        alt={business.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div 
                        className="w-full h-full bg-cover bg-center"
                        style={{backgroundImage: `url(https://readdy.ai/api/search-image?query=Professional%20$%7Bbusiness.category%7D%20business%20storefront%2C%20clean%20modern%20interior%2C%20welcoming%20atmosphere%2C%20bright%20lighting%2C%20professional%20service%20environment&width=400&height=300&seq=biz-${business.id}&orientation=landscape)`}}
                      ></div>
                    )}
                    {business.verified && (
                      <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                        <i className="ri-verified-badge-fill mr-1"></i>
                        {language === 'en' ? 'Verified' : 'Верификовано'}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{business.name}</h3>
                      <div className="flex items-center">
                        <i className="ri-star-fill text-yellow-400 mr-1"></i>
                        <span className="text-sm font-medium text-gray-700">{business.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-1 capitalize">
                      {categoryNames[business.category as keyof typeof categoryNames]}
                    </p>
                    
                    {business.description && (
                      <p className="text-gray-700 mb-4 line-clamp-3">{business.description}</p>
                    )}
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center">
                        <i className="ri-map-pin-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                        {business.address}
                      </div>
                      
                      {business.phone && (
                        <div className="flex items-center">
                          <i className="ri-phone-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          <a href={`tel:${business.phone}`} className="hover:text-gray-900 cursor-pointer">
                            {business.phone}
                          </a>
                        </div>
                      )}
                      
                      {business.website && (
                        <div className="flex items-center">
                          <i className="ri-global-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          <a 
                            href={business.website.startsWith('http') ? business.website : `https://${business.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gray-900 cursor-pointer"
                          >
                            {language === 'en' ? 'Visit Website' : 'Посетите веб сајт'}
                          </a>
                        </div>
                      )}
                      
                      {business.hours && (
                        <div className="flex items-center">
                          <i className="ri-time-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                          {business.hours}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}