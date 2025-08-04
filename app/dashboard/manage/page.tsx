'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

interface Article {
  id: string;
  title: string;
  content: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

interface Business {
  id: string;
  name: string;
  category: string;
  verified: boolean;
  created_at: string;
}

export default function ManageContentPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [user, setUser] = useState<any>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('articles');

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    if (user) {
      await Promise.all([fetchArticles(user.id), fetchBusinesses(user.id)]);
    }
    setLoading(false);
  };

  const fetchArticles = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('author_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setArticles(data || []);
    } catch (error) {
      console.error('Error fetching articles:', error);
    }
  };

  const fetchBusinesses = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('owner_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBusinesses(data || []);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    }
  };

  const togglePublish = async (articleId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('articles')
        .update({ published: !currentStatus, updated_at: new Date().toISOString() })
        .eq('id', articleId);

      if (error) throw error;
      
      setArticles(articles.map(article => 
        article.id === articleId 
          ? { ...article, published: !currentStatus }
          : article
      ));
    } catch (error) {
      console.error('Error updating article:', error);
    }
  };

  const deleteArticle = async (articleId: string) => {
    if (!confirm(language === 'en' ? 'Are you sure you want to delete this article?' : 'Да ли сте сигурни да желите да обришете овај чланак?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', articleId);

      if (error) throw error;
      
      setArticles(articles.filter(article => article.id !== articleId));
    } catch (error) {
      console.error('Error deleting article:', error);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-white">
        <Header language={language} />
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Sign In Required' : 'Потребна је пријава'}
          </h1>
          <Link href="/auth">
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
              {language === 'en' ? 'Sign In' : 'Пријави се'}
            </button>
          </Link>
        </div>
        <Footer language={language} />
      </div>
    );
  }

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
      
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              {language === 'en' ? 'Manage Content' : 'Управљај садржајем'}
            </h1>
            <Link href="/dashboard">
              <button className="text-gray-600 hover:text-gray-900 cursor-pointer">
                ← {language === 'en' ? 'Back to Dashboard' : 'Назад на таблу'}
              </button>
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-lg border">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('articles')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer whitespace-nowrap ${
                    activeTab === 'articles'
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {language === 'en' ? 'Articles' : 'Чланци'} ({articles.length})
                </button>
                <button
                  onClick={() => setActiveTab('businesses')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer whitespace-nowrap ${
                    activeTab === 'businesses'
                      ? 'border-gray-900 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {language === 'en' ? 'Businesses' : 'Предузећа'} ({businesses.length})
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'articles' ? (
                <div className="space-y-4">
                  {articles.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <i className="ri-article-line text-2xl text-gray-400"></i>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {language === 'en' ? 'No articles yet' : 'Још нема чланака'}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        {language === 'en' ? 'Create your first article to get started.' : 'Направите ваш први чланак да почнете.'}
                      </p>
                      <Link href="/dashboard/create">
                        <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                          {language === 'en' ? 'Create Article' : 'Направи чланак'}
                        </button>
                      </Link>
                    </div>
                  ) : (
                    articles.map((article) => (
                      <div key={article.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{article.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              article.published 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {article.published 
                                ? (language === 'en' ? 'Published' : 'Објављен')
                                : (language === 'en' ? 'Draft' : 'Нацрт')
                              }
                            </span>
                            <span>{new Date(article.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => togglePublish(article.id, article.published)}
                            className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded cursor-pointer whitespace-nowrap"
                          >
                            {article.published 
                              ? (language === 'en' ? 'Unpublish' : 'Опозови')
                              : (language === 'en' ? 'Publish' : 'Објави')
                            }
                          </button>
                          <Link href={`/dashboard/edit/${article.id}`}>
                            <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-blue-600 cursor-pointer">
                              <i className="ri-edit-line"></i>
                            </button>
                          </Link>
                          <button
                            onClick={() => deleteArticle(article.id)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-600 cursor-pointer"
                          >
                            <i className="ri-delete-bin-line"></i>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {businesses.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                        <i className="ri-store-line text-2xl text-gray-400"></i>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {language === 'en' ? 'No businesses yet' : 'Још нема предузећа'}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        {language === 'en' ? 'Add your first business listing.' : 'Додајте ваш први бизнис листинг.'}
                      </p>
                      <Link href="/business/add">
                        <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                          {language === 'en' ? 'Add Business' : 'Додај предузеће'}
                        </button>
                      </Link>
                    </div>
                  ) : (
                    businesses.map((business) => (
                      <div key={business.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{business.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="capitalize">{business.category}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              business.verified 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {business.verified 
                                ? (language === 'en' ? 'Verified' : 'Верификован')
                                : (language === 'en' ? 'Pending' : 'На чекању')
                              }
                            </span>
                            <span>{new Date(business.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-blue-600 cursor-pointer">
                            <i className="ri-edit-line"></i>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer language={language} />
    </div>
  );
}