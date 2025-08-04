'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function EventsPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [activeFilter, setActiveFilter] = useState('all');

  const events = [
    {
      id: 1,
      title: language === 'en' ? 'Windsor Winter Festival' : 'Виндзор зимски фестивал',
      description: language === 'en' 
        ? 'Join us for a magical winter celebration featuring ice sculptures, live music, and local vendors.'
        : 'Придружите нам се за магичну зимску прославу са ледenim скулптурама, живом музиком и локалним продавцима.',
      date: '2024-02-15',
      time: '10:00 AM - 8:00 PM',
      location: 'Dieppe Gardens',
      category: 'festival',
      price: language === 'en' ? 'Free' : 'Бесплатно',
      image: 'https://readdy.ai/api/search-image?query=winter%20festival%20ice%20sculptures%20music%20celebration%20outdoor%20community%20event%20snow%20lights%20festive%20atmosphere%20Windsor%20Ontario%20Canada&width=600&height=400&seq=event1&orientation=landscape'
    },
    {
      id: 2,
      title: language === 'en' ? 'Local Business Networking Night' : 'Ноћ умрежавања локалних бизниса',
      description: language === 'en'
        ? 'Connect with local entrepreneurs and business owners. Great opportunity to grow your network.'
        : 'Повежите се са локалним предузетницима и власницима бизниса. Одлична прилика да проширите вашу мрежу.',
      date: '2024-02-20',
      time: '6:00 PM - 9:00 PM',
      location: 'Caesar\'s Windsor',
      category: 'business',
      price: '$25',
      image: 'https://readdy.ai/api/search-image?query=business%20networking%20event%20professional%20meeting%20conference%20elegant%20venue%20people%20connecting%20modern%20minimalist%20clean%20background&width=600&height=400&seq=event2&orientation=landscape'
    },
    {
      id: 3,
      title: language === 'en' ? 'Art Gallery Opening' : 'Отварање уметничке галерије',
      description: language === 'en'
        ? 'Discover works by local Windsor artists in this exciting new exhibition showcasing contemporary art.'
        : 'Откријте дела локалних Виндзор уметника у овој узбудљивој новој изложби савремене уметности.',
      date: '2024-02-25',
      time: '7:00 PM - 10:00 PM',
      location: 'Art Gallery of Windsor',
      category: 'culture',
      price: language === 'en' ? 'Free' : 'Бесплатно',
      image: 'https://readdy.ai/api/search-image?query=contemporary%20art%20gallery%20opening%20exhibition%20paintings%20sculptures%20modern%20artistic%20space%20elegant%20minimalist%20clean%20professional%20background&width=600&height=400&seq=event3&orientation=landscape'
    },
    {
      id: 4,
      title: language === 'en' ? 'Community Clean-Up Day' : 'Дан чишћења заједнице',
      description: language === 'en'
        ? 'Help keep Windsor beautiful! Join volunteers for a community-wide cleanup initiative.'
        : 'Помозите да Виндзор остане леп! Придружите се волонтерима у иницијативи чишћења заједнице.',
      date: '2024-03-02',
      time: '9:00 AM - 2:00 PM',
      location: 'Various Locations',
      category: 'community',
      price: language === 'en' ? 'Free' : 'Бесплатно',
      image: 'https://readdy.ai/api/search-image?query=community%20cleanup%20volunteers%20environment%20green%20initiative%20people%20working%20together%20outdoor%20clean%20park%20nature%20teamwork%20Windsor&width=600&height=400&seq=event4&orientation=landscape'
    },
    {
      id: 5,
      title: language === 'en' ? 'Food & Wine Festival' : 'Фестивал хране и вина',
      description: language === 'en'
        ? 'Taste the best of Windsor\'s culinary scene with local restaurants and wineries.'
        : 'Пробајте најбоље од Виндзорове кулинарске сцене са локалним ресторанима и винаријама.',
      date: '2024-03-10',
      time: '12:00 PM - 8:00 PM',
      location: 'Assumption Park',
      category: 'festival',
      price: '$35',
      image: 'https://readdy.ai/api/search-image?query=food%20wine%20festival%20outdoor%20tasting%20gourmet%20cuisine%20local%20restaurants%20elegant%20dining%20culinary%20event%20modern%20minimalist%20clean%20background&width=600&height=400&seq=event5&orientation=landscape'
    },
    {
      id: 6,
      title: language === 'en' ? 'Tech Startup Pitch Competition' : 'Такмичење у презентацији техничких стартапа',
      description: language === 'en'
        ? 'Watch local entrepreneurs pitch their innovative ideas to investors and industry experts.'
        : 'Гледајте како локални предузетници презентују своје иновативне идеје инвеститорима и стручњацима.',
      date: '2024-03-15',
      time: '5:00 PM - 8:00 PM',
      location: 'University of Windsor',
      category: 'business',
      price: language === 'en' ? 'Free' : 'Бесплатно',
      image: 'https://readdy.ai/api/search-image?query=startup%20pitch%20competition%20technology%20innovation%20entrepreneurs%20presentation%20modern%20professional%20conference%20venue%20clean%20minimalist%20background&width=600&height=400&seq=event6&orientation=landscape'
    }
  ];

  const filters = [
    { key: 'all', en: 'All Events', sr: 'Сви догађаји' },
    { key: 'festival', en: 'Festivals', sr: 'Фестивали' },
    { key: 'business', en: 'Business', sr: 'Бизнис' },
    { key: 'culture', en: 'Culture', sr: 'Култура' },
    { key: 'community', en: 'Community', sr: 'Заједница' }
  ];

  const filteredEvents = activeFilter === 'all' 
    ? events 
    : events.filter(event => event.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />
      
      <section 
        className="relative h-[400px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://readdy.ai/api/search-image?query=Windsor%20Ontario%20community%20events%20festival%20celebration%20outdoor%20gathering%20people%20modern%20minimalist%20clean%20professional%20background&width=1200&height=400&seq=eventshero&orientation=landscape')`
        }}
      >
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-4">
              {language === 'en' ? 'Windsor Events' : 'Виндзор догађаји'}
            </h1>
            <p className="text-xl">
              {language === 'en'
                ? 'Discover what\'s happening in our vibrant community'
                : 'Откријте шта се дешава у нашој живахној заједници'
              }
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap gap-4 mb-12">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeFilter === filter.key
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {language === 'en' ? filter.en : filter.sr}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {language === 'en' ? event.category : 
                        event.category === 'festival' ? 'фестивал' :
                        event.category === 'business' ? 'бизнис' :
                        event.category === 'culture' ? 'култура' : 'заједница'
                      }
                    </span>
                    <span className="text-gray-600 font-semibold">{event.price}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <i className="ri-calendar-line mr-2"></i>
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-time-line mr-2"></i>
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="ri-map-pin-line mr-2"></i>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex items-center justify-between">
                    <button className="text-gray-900 font-medium hover:underline cursor-pointer">
                      {language === 'en' ? 'Learn More' : 'Сазнај више'}
                    </button>
                    <button className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                      {language === 'en' ? 'Register' : 'Региструј се'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/dashboard/events"
              className="bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              {language === 'en' ? 'Submit Your Event' : 'Пошаљите ваш догађај'}
            </Link>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}