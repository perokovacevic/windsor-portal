
'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface NewsletterProps {
  language: 'en' | 'sr' | 'fr' | 'de' | 'es';
}

export default function Newsletter({ language }: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError('');

    try {
      const { error } = await supabase
        .from('newsletter_subscriptions')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') { // Unique violation
          setError(language === 'en' ? 'This email is already subscribed.' : 'Овај имејл је већ претплаћен.');
        } else {
          throw error;
        }
      } else {
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 5000);
      }
    } catch (error: any) {
      console.error('Newsletter subscription error:', error);
      setError(language === 'en' ? 'Failed to subscribe. Please try again.' : 'Неуспешна претплата. Покушајте поново.');
    }

    setLoading(false);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          {language === 'en' ? 'Stay Updated with Our Newsletter' : 
           language === 'sr' ? 'Будите у току са нашим билтеном' :
           language === 'fr' ? 'Restez informé avec notre newsletter' :
           language === 'de' ? 'Bleiben Sie mit unserem Newsletter auf dem Laufenden' :
           'Mantente actualizado con nuestro boletín'
          }
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          {language === 'en' ? 'Get the latest news, articles, and exclusive content delivered to your inbox.' :
           language === 'sr' ? 'Примите најновије вести, чланке и ексклузивни садржај директно у ваш имејл.' :
           language === 'fr' ? 'Recevez les dernières actualités, articles et contenu exclusif dans votre boîte mail.' :
           language === 'de' ? 'Erhalten Sie die neuesten Nachrichten, Artikel und exklusive Inhalte in Ihrem Postfach.' :
           'Recibe las últimas noticias, artículos y contenido exclusivo en tu bandeja de entrada.'
          }
        </p>
        
        {subscribed ? (
          <div className="bg-white rounded-xl p-8 shadow-lg border">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <i className="ri-check-line text-2xl text-green-600"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {language === 'en' ? 'Thank you for subscribing!' : 
               language === 'sr' ? 'Хвала што сте се претплатили!' :
               language === 'fr' ? 'Merci de vous être abonné!' :
               language === 'de' ? 'Danke für Ihr Abonnement!' :
               '¡Gracias por suscribirte!'
              }
            </h3>
            <p className="text-gray-600">
              {language === 'en' ? 'You will receive our latest updates in your inbox.' :
               language === 'sr' ? 'Добићете наше најновије ажурирања у вашем имејлу.' :
               language === 'fr' ? 'Vous recevrez nos dernières mises à jour dans votre boîte mail.' :
               language === 'de' ? 'Sie erhalten unsere neuesten Updates in Ihrem Postfach.' :
               'Recibirás nuestras últimas actualizaciones en tu bandeja de entrada.'
              }
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto" id="newsletter-subscription">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  language === 'en' ? 'Enter your email' : 
                  language === 'sr' ? 'Унесите ваш имејл' :
                  language === 'fr' ? 'Entrez votre email' :
                  language === 'de' ? 'E-Mail eingeben' :
                  'Ingresa tu email'
                }
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                required
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    {language === 'en' ? 'Subscribing...' : 
                     language === 'sr' ? 'Претплаћујемо...' :
                     language === 'fr' ? 'Abonnement...' :
                     language === 'de' ? 'Abonnieren...' :
                     'Suscribiendo...'
                    }
                  </div>
                ) : (
                  language === 'en' ? 'Subscribe' : 
                  language === 'sr' ? 'Претплати се' :
                  language === 'fr' ? 'S\'abonner' :
                  language === 'de' ? 'Abonnieren' :
                  'Suscribirse'
                )}
              </button>
            </div>
            {error && (
              <p className="mt-4 text-red-600 text-sm">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
