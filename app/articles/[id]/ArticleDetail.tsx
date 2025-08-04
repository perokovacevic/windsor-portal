'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import OptimizedImage from '../../../components/OptimizedImage';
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
  profiles?: {
    name: string;
  };
}

interface ArticleDetailProps {
  articleId: string;
}

export default function ArticleDetail({ articleId }: ArticleDetailProps) {
  const [language, setLanguage] = useState<'en' | 'sr'>('en');
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [articleId]);

  const fetchArticle = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select(`
          *,
          profiles (name)
        `)
        .eq('id', articleId)
        .eq('published', true)
        .single();

      if (error) throw error;
      setArticle(data);
    } catch (error) {
      console.error('Error fetching article:', error);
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

  if (!article) {
    return (
      <div className="min-h-screen bg-white">
        <Header language={language} />
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {language === 'en' ? 'Article Not Found' : 'Чланак није пронађен'}
          </h1>
          <p className="text-gray-600 mb-8">
            {language === 'en' 
              ? 'The article you are looking for does not exist or has been removed.'
              : 'Чл��нак који тражите не постоји или је уклоњен.'
            }
          </p>
          <Link href="/articles">
            <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
              {language === 'en' ? 'View All Articles' : 'Погледај све чланке'}
            </button>
          </Link>
        </div>
        <Footer language={language} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />
      
      <article className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-6">
          <Link href="/articles">
            <button className="text-gray-600 hover:text-gray-900 cursor-pointer mb-4">
              ← {language === 'en' ? 'Back to Articles' : 'Назад на чланке'}
            </button>
          </Link>
        </div>

        {article.image_url && (
          <div className="mb-8 h-96 relative rounded-xl overflow-hidden">
            <OptimizedImage
              src={article.image_url}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
        )}

        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {article.title}
          </h1>
          <div className="flex items-center justify-between text-gray-600">
            <div className="flex items-center">
              <span>{language === 'en' ? 'by' : 'од'} {article.profiles?.name || 'Anonymous'}</span>
            </div>
            <time suppressHydrationWarning={true}>
              {new Date(article.created_at).toLocaleDateString(language === 'en' ? 'en-CA' : 'sr-RS')}
            </time>
          </div>
        </header>

        <div className="prose max-w-none">
          <div className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
            {article.content}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500 cursor-pointer">
                <i className="ri-heart-line"></i>
                <span>{language === 'en' ? 'Like' : 'Свиђа ми се'}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 cursor-pointer">
                <i className="ri-share-line"></i>
                <span>{language === 'en' ? 'Share' : 'Подели'}</span>
              </button>
            </div>
            <Link href="/articles">
              <button className="bg-gray-100 text-gray-900 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap">
                {language === 'en' ? 'More Articles' : 'Више чланака'}
              </button>
            </Link>
          </div>
        </div>
      </article>

      <Footer language={language} />
    </div>
  );
}