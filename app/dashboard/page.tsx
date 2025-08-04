'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function DashboardPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [user] = useState({
    name: 'John Smith',
    email: 'john@example.com',
    role: 'contributor',
    joinDate: '2024-01-01'
  });

  const [articles] = useState([
    {
      id: 1,
      title: 'Windsor Winter Festival 2024',
      status: 'published',
      views: 1250,
      category: 'Events',
      date: '2024-01-15'
    },
    {
      id: 2,
      title: 'New Business Opens on Ouellette Avenue',
      status: 'draft',
      views: 0,
      category: 'Business',
      date: '2024-01-14'
    },
    {
      id: 3,
      title: 'Community Garden Project Update',
      status: 'pending',
      views: 0,
      category: 'Community',
      date: '2024-01-13'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {language === 'en' ? 'Dashboard' : 'Табла'}
              </h1>
              <p className="text-gray-600 mt-2">
                {language === 'en' 
                  ? `Welcome back, ${user.name}` 
                  : `Добродошли назад, ${user.name}`
                }
              </p>
            </div>
            <Link
              href="/dashboard/create"
              className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {language === 'en' ? 'Create Article' : 'Направи чланак'}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-lg">
                  <i className="ri-article-line text-xl text-blue-600"></i>
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">12</h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'en' ? 'Total Articles' : 'Укупно чланака'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-lg">
                  <i className="ri-eye-line text-xl text-green-600"></i>
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">5.2K</h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'en' ? 'Total Views' : 'Укупно прегледа'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-lg">
                  <i className="ri-user-line text-xl text-purple-600"></i>
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">847</h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'en' ? 'Followers' : 'Пратиоци'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border">
              <div className="flex items-center">
                <div className="w-12 h-12 flex items-center justify-center bg-orange-100 rounded-lg">
                  <i className="ri-heart-line text-xl text-orange-600"></i>
                </div>
                <div className="ml-4">
                  <h3 className="text-2xl font-bold text-gray-900">234</h3>
                  <p className="text-gray-600 text-sm">
                    {language === 'en' ? 'Likes' : 'Свиђања'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg border">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {language === 'en' ? 'Your Articles' : 'Ваши чланци'}
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {articles.map((article) => (
                      <div key={article.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{article.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{article.category}</span>
                            <span>{article.date}</span>
                            <span>{article.views} {language === 'en' ? 'views' : 'прегледа'}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(article.status)}`}>
                            {language === 'en' ? article.status : 
                              article.status === 'published' ? 'објављен' :
                              article.status === 'draft' ? 'нацрт' : 'на чекању'
                            }
                          </span>
                          <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 cursor-pointer">
                            <i className="ri-more-2-line"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg border">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {language === 'en' ? 'Quick Actions' : 'Брзе акције'}
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <Link
                    href="/dashboard/create"
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 flex items-center justify-center bg-gray-900 text-white rounded-lg mr-3">
                      <i className="ri-add-line text-lg"></i>
                    </div>
                    <span className="font-medium text-gray-900">
                      {language === 'en' ? 'New Article' : 'Нови чланак'}
                    </span>
                  </Link>

                  <Link
                    href="/dashboard/events"
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg mr-3">
                      <i className="ri-calendar-line text-lg text-blue-600"></i>
                    </div>
                    <span className="font-medium text-gray-900">
                      {language === 'en' ? 'Add Event' : 'Додај догађај'}
                    </span>
                  </Link>

                  <Link
                    href="/dashboard/business"
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 flex items-center justify-center bg-green-100 rounded-lg mr-3">
                      <i className="ri-store-line text-lg text-green-600"></i>
                    </div>
                    <span className="font-medium text-gray-900">
                      {language === 'en' ? 'Business Listing' : 'Бизнис листинг'}
                    </span>
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg border">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {language === 'en' ? 'Recent Activity' : 'Недавне активности'}
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <p className="text-sm text-gray-900">
                          {language === 'en' ? 'Article published' : 'Чланак објављен'}
                        </p>
                        <p className="text-xs text-gray-500">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <p className="text-sm text-gray-900">
                          {language === 'en' ? 'New comment received' : 'Нови коментар примљен'}
                        </p>
                        <p className="text-xs text-gray-500">5 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3"></div>
                      <div>
                        <p className="text-sm text-gray-900">
                          {language === 'en' ? 'Profile updated' : 'Профил ажуриран'}
                        </p>
                        <p className="text-xs text-gray-500">1 day ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer language={language} />
    </div>
  );
}