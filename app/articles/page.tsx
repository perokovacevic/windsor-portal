'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import OptimizedImage from '../../components/OptimizedImage';
import Link from 'next/link';

interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  image_url: string | null;
  author_id: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
  profiles?: {
    name: string;
  };
}

export default function ArticlesPage() {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { key: 'all', en: 'All Articles', sr: 'Сви чланци' },
    { key: 'news', en: 'News', sr: 'Вести' },
    { key: 'community', en: 'Community', sr: 'Заједница' },
    { key: 'business', en: 'Business', sr: 'Бизнис' },
    { key: 'culture', en: 'Culture', sr: 'Култура' },
    { key: 'sports', en: 'Sports', sr: 'Спорт' }
  ];

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select(`
          *,
          profiles (name)
        `)
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setArticles(data || []);
    } catch (error) {
      console.error('Error fetching articles:', error);
    }
    setLoading(false);
  };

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
      
      <section 
        className="relative h-[400px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://readdy.ai/api/search-image?query=modern%20journalism%20newsroom%20editorial%20content%20publishing%20bilingual%20articles%20community%20news%20professional%20clean%20minimalist%20background&width=1200&height=400&seq=articleshero&orientation=landscape')`
        }}
      >
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="text-white">
            <h1 className="text-5xl font-bold mb-4">
              {language === 'en' ? 'Community Articles' : 'Чланци заједнице'}
            </h1>
            <p className="text-xl">
              {language === 'en'
                ? 'Stories that matter to our Windsor community'
                : 'Приче које су важне за нашу Виндзор заједницу'
              }
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-6 py-3 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === category.key
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {language === 'en' ? category.en : category.sr}
              </button>
            ))}
          </div>

          {articles.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <i className="ri-article-line text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {language === 'en' ? 'No articles yet' : 'Још нема чланака'}
              </h3>
              <p className="text-gray-600 mb-6">
                {language === 'en' 
                  ? 'Be the first to share a story with our community!'
                  : 'Будите први који ће поделити причу са нашом заједницом!'
                }
              </p>
              <Link href="/dashboard/create">
                <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                  {language === 'en' ? 'Write Article' : 'Напиши чланак'}
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <article key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="h-48 relative">
                    <OptimizedImage
                      src={article.image_url || `https://readdy.ai/api/search-image?query=article%20news%20editorial%20content%20journalism%20modern%20minimalist%20clean%20professional%20background%20Windsor%20community&width=600&height=400&seq=art-${article.id}&orientation=landscape`}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt || article.content.substring(0, 150) + '...'}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">
                        {language === 'en' ? 'by' : 'од'} {article.profiles?.name || 'Anonymous'}
                      </span>
                      <Link href={`/articles/${article.id}`}>
                        <button className="text-gray-900 font-medium hover:underline cursor-pointer">
                          {language === 'en' ? 'Read More' : 'Прочитај више'}
                        </button>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/dashboard/create">
              <button className="bg-gray-100 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap">
                {language === 'en' ? 'Share Your Story' : 'Поделите вашу причу'}
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}