'use client';

import Link from 'next/link';

interface FooterProps {
  language: 'en' | 'sr';
}

export default function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-['Pacifico'] mb-4">logo</h3>
            <p className="text-gray-400 mb-4">
              {language === 'en' 
                ? 'Modern bilingual blog and magazine covering news, art, TV, and exclusive deals.'
                : 'Модеран двојезични блог и магазин који покрива вести, уметност, ТВ и ексклузивне понуде.'
              }
            </p>
            <div className="text-gray-400 text-sm">
              <p>Pero Kovacevic</p>
              <p>perokovacevic@gmail.com</p>
              <p>+1 519-791-7910</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">
              {language === 'en' ? 'Categories' : 'Категорије'}
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/news" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'News & Views' : 'Вести и Ставови'}
              </Link></li>
              <li><Link href="/art" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'Art' : 'Уметност'}
              </Link></li>
              <li><Link href="/tv" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'TV' : 'ТВ'}
              </Link></li>
              <li><Link href="/deals" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'Deals' : 'Понуде'}
              </Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">
              {language === 'en' ? 'Quick Links' : 'Брзи Линкови'}
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'About' : 'О нама'}
              </Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'Contact' : 'Контакт'}
              </Link></li>
              <li><Link href="/auth" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'Login' : 'Пријави се'}
              </Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors cursor-pointer">
                {language === 'en' ? 'Dashboard' : 'Табла'}
              </Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">
              {language === 'en' ? 'Connect' : 'Повежи се'}
            </h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-twitter-fill text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-linkedin-fill text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Pero Kovacevic. {language === 'en' ? 'All rights reserved.' : 'Сва права задржана.'}</p>
        </div>
      </div>
    </footer>
  );
}