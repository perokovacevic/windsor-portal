'use client';

import { useState } from 'react';
import Link from 'next/link';
import LanguageToggle from './LanguageToggle';

interface MenuItem {
  name: string;
  nameSerbian: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: {
    name: string;
    nameSerbian: string;
    href: string;
    image: string;
  }[];
}

const menuItems: MenuItem[] = [
  {
    name: 'News & Views',
    nameSerbian: 'Вести и Ставови',
    href: '/news',
    hasDropdown: true,
    dropdownItems: [
      {
        name: 'Breaking News',
        nameSerbian: 'Најновије Вести',
        href: '/news/breaking',
        image: 'https://readdy.ai/api/search-image?query=modern%20breaking%20news%20journalism%20newspaper%20headlines%20digital%20media%20contemporary%20clean%20minimalist%20background&width=400&height=250&seq=news1&orientation=landscape'
      },
      {
        name: 'Opinion & Analysis',
        nameSerbian: 'Мишљења и Анализе',
        href: '/news/opinion',
        image: 'https://readdy.ai/api/search-image?query=thoughtful%20analysis%20opinion%20journalism%20writing%20editorial%20modern%20minimalist%20clean%20professional%20background&width=400&height=250&seq=news2&orientation=landscape'
      },
      {
        name: 'World News',
        nameSerbian: 'Светске Вести',
        href: '/news/world',
        image: 'https://readdy.ai/api/search-image?query=world%20global%20news%20international%20journalism%20map%20globe%20modern%20minimalist%20clean%20professional%20background&width=400&height=250&seq=news3&orientation=landscape'
      }
    ]
  },
  {
    name: 'Art',
    nameSerbian: 'Уметност',
    href: '/art',
    hasDropdown: true,
    dropdownItems: [
      {
        name: 'Visual Arts',
        nameSerbian: 'Визуелне Уметности',
        href: '/art/visual',
        image: 'https://readdy.ai/api/search-image?query=contemporary%20visual%20arts%20painting%20sculpture%20gallery%20museum%20modern%20artistic%20minimalist%20clean%20elegant%20background&width=400&height=250&seq=art1&orientation=landscape'
      },
      {
        name: 'Performance',
        nameSerbian: 'Перформанс',
        href: '/art/performance',
        image: 'https://readdy.ai/api/search-image?query=performance%20art%20theater%20dance%20stage%20artistic%20expression%20modern%20minimalist%20clean%20elegant%20background&width=400&height=250&seq=art2&orientation=landscape'
      },
      {
        name: 'Digital Art',
        nameSerbian: 'Дигитална Уметност',
        href: '/art/digital',
        image: 'https://readdy.ai/api/search-image?query=digital%20art%20technology%20creative%20design%20modern%20artistic%20minimalist%20clean%20futuristic%20background&width=400&height=250&seq=art3&orientation=landscape'
      }
    ]
  },
  {
    name: 'TV',
    nameSerbian: 'ТВ',
    href: '/tv',
    hasDropdown: true,
    dropdownItems: [
      {
        name: 'Shows & Series',
        nameSerbian: 'Серије и Емисије',
        href: '/tv/shows',
        image: 'https://readdy.ai/api/search-image?query=television%20shows%20series%20entertainment%20streaming%20modern%20minimalist%20clean%20cinematic%20background&width=400&height=250&seq=tv1&orientation=landscape'
      },
      {
        name: 'Documentaries',
        nameSerbian: 'Документарци',
        href: '/tv/documentaries',
        image: 'https://readdy.ai/api/search-image?query=documentary%20film%20cinema%20education%20knowledge%20modern%20minimalist%20clean%20professional%20background&width=400&height=250&seq=tv2&orientation=landscape'
      },
      {
        name: 'Reviews',
        nameSerbian: 'Рецензије',
        href: '/tv/reviews',
        image: 'https://readdy.ai/api/search-image?query=media%20reviews%20criticism%20entertainment%20analysis%20modern%20minimalist%20clean%20professional%20background&width=400&height=250&seq=tv3&orientation=landscape'
      }
    ]
  },
  {
    name: 'Deals',
    nameSerbian: 'Понуде',
    href: '/deals',
    hasDropdown: true,
    dropdownItems: [
      {
        name: 'Tech Deals',
        nameSerbian: 'Технологија',
        href: '/deals/tech',
        image: 'https://readdy.ai/api/search-image?query=technology%20deals%20gadgets%20electronics%20modern%20minimalist%20clean%20contemporary%20background&width=400&height=250&seq=deals1&orientation=landscape'
      },
      {
        name: 'Book Deals',
        nameSerbian: 'Књиге',
        href: '/deals/books',
        image: 'https://readdy.ai/api/search-image?query=books%20literature%20reading%20deals%20modern%20minimalist%20clean%20elegant%20library%20background&width=400&height=250&seq=deals2&orientation=landscape'
      },
      {
        name: 'Travel Deals',
        nameSerbian: 'Путовања',
        href: '/deals/travel',
        image: 'https://readdy.ai/api/search-image?query=travel%20vacation%20deals%20tourism%20modern%20minimalist%20clean%20wanderlust%20background&width=400&height=250&seq=deals3&orientation=landscape'
      }
    ]
  },
  {
    name: 'Business Directory',
    nameSerbian: 'Бизнис Директоријум',
    href: '/business'
  }
];

export default function Header({ language }: { language: 'en' | 'sr' }) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-[\'Pacifico\'] text-gray-900">
            logo
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="text-gray-700 hover:text-gray-900 font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  {language === 'en' ? item.name : item.nameSerbian}
                </Link>

                {item.hasDropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-100 p-4">
                    <div className="grid grid-cols-1 gap-3">
                      {item.dropdownItems?.map((dropItem) => (
                        <Link
                          key={dropItem.name}
                          href={dropItem.href}
                          className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <img
                            src={dropItem.image}
                            alt={language === 'en' ? dropItem.name : dropItem.nameSerbian}
                            className="w-16 h-10 object-cover rounded mr-3"
                          />
                          <span className="text-gray-700 hover:text-gray-900 font-medium">
                            {language === 'en' ? dropItem.name : dropItem.nameSerbian}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <LanguageToggle />
            <Link
              href="/auth"
              className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {language === 'en' ? 'Login' : 'Пријави се'}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
