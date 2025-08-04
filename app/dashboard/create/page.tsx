
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CreateArticlePage() {
  const [language, setLanguage] = useState<'en' | 'sr' | 'fr' | 'de' | 'es'>('en');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    category: '',
    tags: '',
    published: false,
    article_language: 'en'
  });
  const router = useRouter();

  const categories = [
    { en: 'Windsor News', sr: 'Виндзор вести', fr: 'Nouvelles de Windsor', de: 'Windsor Nachrichten', es: 'Noticias de Windsor' },
    { en: 'Community Events', sr: 'Догађаји заједнице', fr: 'Événements Communautaires', de: 'Gemeinschaftsveranstaltungen', es: 'Eventos Comunitarios' },
    { en: 'Local Business', sr: 'Локални бизнис', fr: 'Entreprise Locale', de: 'Lokales Geschäft', es: 'Negocio Local' },
    { en: 'Arts & Culture', sr: 'Уметност и култура', fr: 'Arts et Culture', de: 'Kunst & Kultur', es: 'Artes y Cultura' },
    { en: 'Sports', sr: 'Спорт', fr: 'Sports', de: 'Sport', es: 'Deportes' },
    { en: 'Food & Dining', sr: 'Храна и ресторани', fr: 'Nourriture et Restauration', de: 'Essen & Gastronomie', es: 'Comida y Restaurantes' },
    { en: 'Real Estate', sr: 'Некретнине', fr: 'Immobilier', de: 'Immobilien', es: 'Bienes Raíces' },
    { en: 'Jobs', sr: 'Послови', fr: 'Emplois', de: 'Jobs', es: 'Trabajos' }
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
      setMessage(language === 'en' ? 'Please sign in to create articles.' : 'Молимо пријавите се да направите чланке.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase
        .from('articles')
        .insert([
          {
            title: formData.title,
            content: formData.content,
            excerpt: formData.excerpt || formData.content.substring(0, 200) + '...',
            author_id: user.id,
            published: formData.published,
            image_url: `https://readdy.ai/api/search-image?query=article%20content%20$%7BformData.category%7D%20modern%20editorial%20journalism%20news%20minimalist%20clean%20professional%20background&width=800&height=600&seq=article-${Date.now()}&orientation=landscape`
          }
        ])
        .select()
        .single();

      if (error) throw error;

      setMessage(language === 'en' ? 'Article created successfully!' : 'Чланак успешно направљен!');
      
      setTimeout(() => {
        router.push('/dashboard/manage');
      }, 2000);
    } catch (error: any) {
      console.error('Error creating article:', error);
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
                  ? 'You need to sign in to create articles.'
                  : 'Морате се пријавити да направите чланке.'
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
                {language === 'en' ? 'Create New Article' : 'Направи нови чланак'}
              </h1>
              <p className="text-gray-600 mt-2">
                {language === 'en' 
                  ? 'Share your story with the Windsor community'
                  : 'Поделите вашу причу са Виндзор заједницом'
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

          <form onSubmit={handleSubmit} id="create-article-form" className="bg-white rounded-xl shadow-lg border">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  {language === 'en' ? 'Article Details' : 'Детаљи чланка'}
                </h2>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="published"
                      checked={formData.published}
                      onChange={(e) => setFormData({...formData, published: e.target.checked})}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">
                      {language === 'en' ? 'Publish Immediately' : 'Објави одмах'}
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Article Language' : 'Језик чланка'}
                  </label>
                  <div className="flex flex-wrap gap-4">
                    {['en', 'sr', 'fr', 'de', 'es'].map((lang) => (
                      <label key={lang} className="flex items-center">
                        <input
                          type="radio"
                          name="article_language"
                          value={lang}
                          checked={formData.article_language === lang}
                          onChange={(e) => setFormData({...formData, article_language: e.target.value})}
                          className="mr-2"
                        />
                        <span className="text-sm">
                          {lang === 'en' ? 'English' : 
                           lang === 'sr' ? 'Српски' :
                           lang === 'fr' ? 'Français' :
                           lang === 'de' ? 'Deutsch' :
                           'Español'
                          }
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {language === 'en' ? 'Category' : 'Категорија'}
                  </label>
                  <div className="relative">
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
                        <option key={index} value={cat[language]}>
                          {cat[language]}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <i className="ri-arrow-down-s-line text-gray-400"></i>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Title' : 'Наслов'}
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder={language === 'en' ? 'Enter article title' : 'Унесите наслов чланка'}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Excerpt (Optional)' : 'Извод (Опционо)'}
                </label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({...formData, excerpt: e.target.value})}
                  placeholder={language === 'en' ? 'Brief description of your article' : 'Кратак опис вашег чланка'}
                  rows={3}
                  maxLength={200}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm resize-none"
                />
                <p className="text-sm text-gray-500 mt-1">
                  {formData.excerpt.length}/200 {language === 'en' ? 'characters' : 'карактера'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'en' ? 'Content' : 'Садржај'}
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  placeholder={language === 'en' 
                    ? 'Write your article content here...' 
                    : 'Напишите садржај вашег чланка овде...'
                  }
                  rows={15}
                  maxLength={5000}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm resize-none"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  {formData.content.length}/5000 {language === 'en' ? 'characters' : 'карактера'}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, published: false})}
                  className="text-gray-600 hover:text-gray-900 cursor-pointer"
                >
                  {language === 'en' ? 'Save as Draft' : 'Сачувај као нацрт'}
                </button>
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
                    language === 'en' ? 'Create Article' : 'Направи чланак'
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
