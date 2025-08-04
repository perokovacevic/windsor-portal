
'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';
import OptimizedImage from '../components/OptimizedImage';
import Link from 'next/link';

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'sr' | 'fr' | 'de' | 'es'>('en');

  const featuredArticles = [
    {
      id: 1,
      title: language === 'en' ? 'The Future of Digital Art' :
             language === 'sr' ? 'Будућност дигиталне уметности' :
             language === 'fr' ? 'L\'avenir de l\'art numérique' :
             language === 'de' ? 'Die Zukunft der digitalen Kunst' :
             'El futuro del arte digital',
      excerpt: language === 'en' ? 'Exploring how technology is reshaping creative expression and artistic boundaries in the modern world.' :
               language === 'sr' ? 'Истраживање како технологија мења креативно изражавање и уметничке границе у модерном свету.' :
               language === 'fr' ? 'Explorer comment la technologie transforme l\'expression créative et les frontières artistiques dans le monde moderne.' :
               language === 'de' ? 'Erforschen, wie Technologie den kreativen Ausdruck und künstlerische Grenzen in der modernen Welt neu gestaltet.' :
               'Explorando cómo la tecnología está remodelando la expresión creativa y los límites artísticos en el mundo moderno.',
      category: language === 'en' ? 'Art' : 
                language === 'sr' ? 'Уметност' :
                language === 'fr' ? 'Art' :
                language === 'de' ? 'Kunst' :
                'Arte',
      image: 'https://readdy.ai/api/search-image?query=futuristic%20digital%20art%20technology%20creative%20expression%20modern%20artistic%20innovation%20contemporary%20minimalist%20clean%20elegant%20background&width=600&height=400&seq=feat1&orientation=landscape',
      date: '2024-01-15',
      author: 'Pero Kovacevic'
    },
    {
      id: 2,
      title: language === 'en' ? 'Breaking: New Media Landscape' :
             language === 'sr' ? 'Актуелно: Нови медијски пејзаж' :
             language === 'fr' ? 'Actualité : Nouveau paysage média' :
             language === 'de' ? 'Aktuell: Neues Medienlandschaft' :
             'Noticias: Nuevo paisaje mediático',
      excerpt: language === 'en' ? 'Analysis of how streaming services and digital platforms are transforming entertainment consumption patterns.' :
               language === 'sr' ? 'Анализа како стриминг сервиси и дигиталне платформе трансформишу образце конзумирања забаве.' :
               language === 'fr' ? 'Analyse de la façon dont les services de streaming et les plateformes numériques transforment les modalités de consommation de divertissement.' :
               language === 'de' ? 'Analyse, wie Streaming-Dienste und digitale Plattformen die Unterhaltungsverbrauchsmuster verändern.' :
               'Análisis de cómo los servicios de streaming y las plataformas digitales están transformando los patrones de consumo de entretenimiento.',
      category: language === 'en' ? 'TV' : 
                language === 'sr' ? 'ТВ' :
                language === 'fr' ? 'Télévision' :
                language === 'de' ? 'Fernsehen' :
                'Televisión',
      image: 'https://readdy.ai/api/search-image?query=modern%20media%20landscape%20streaming%20entertainment%20digital%20transformation%20television%20broadcasting%20minimalist%20clean%20professional%20background&width=600&height=400&seq=feat2&orientation=landscape',
      date: '2024-01-14',
      author: 'Pero Kovacevic'
    },
    {
      id: 3,
      title: language === 'en' ? 'Economic Trends and Market Deals' :
             language === 'sr' ? 'Економски трендови и тржишне понуде' :
             language === 'fr' ? 'Tendances économiques et offres de marché' :
             language === 'de' ? 'Wirtschaftstrends und Marktangebote' :
             'Tendencias económicas y ofertas del mercado',
      excerpt: language === 'en' ? 'Comprehensive look at emerging market opportunities and exclusive deals shaping consumer behavior.' :
               language === 'sr' ? 'Свеобухватан поглед на нове тржишне прилике и ексклузивне понуде које обликују понашање потрошача.' :
               language === 'fr' ? 'Regard complet sur les opportunités de marché émergentes et les offres exclusives qui façonnent le comportement des consommateurs.' :
               language === 'de' ? 'Umfassender Blick auf aufkommende Marktmöglichkeiten und exklusive Angebote, die das Verbraucherverhalten prägen.' :
               'Visión general de las oportunidades de mercado emergentes y las ofertas exclusivas que dan forma al comportamiento del consumidor.',
      category: language === 'en' ? 'Deals' : 
                language === 'sr' ? 'Понуде' :
                language === 'fr' ? 'Offres' :
                language === 'de' ? 'Angebote' :
                'Ofertas',
      image: 'https://readdy.ai/api/search-image?query=economic%20trends%20market%20deals%20business%20opportunities%20financial%20analysis%20modern%20minimalist%20clean%20professional%20background&width=600&height=400&seq=feat3&orientation=landscape',
      date: '2024-01-13',
      author: 'Pero Kovacevic'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header language={language} />

      {/* Hero Section */}
      <section 
        className="relative h-[600px] bg-cover bg-center flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=modern%20editorial%20journalism%20magazine%20publishing%20bilingual%20content%20creation%20contemporary%20minimalist%20clean%20professional%20elegant%20background%20with%20subtle%20texture&width=1200&height=600&seq=hero1&orientation=landscape')`
        }}
      >
        <div className="w-full max-w-6xl mx-auto px-6">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              {language === 'en' ? 'Modern Multilingual Magazine & Blog' : 
               language === 'sr' ? 'Модеран Вишејезични Магазин и Блог' :
               language === 'fr' ? 'Magazine et Blog Multilingue Moderne' :
               language === 'de' ? 'Modernes Mehrsprachiges Magazin & Blog' :
               'Revista y Blog Multilingüe Moderno'
              }
            </h1>
            <p className="text-xl mb-8 leading-relaxed">
              {language === 'en' ? 'Discover insightful news, captivating art, engaging TV content, and exclusive deals. Your gateway to quality multilingual journalism and creative expression.' :
               language === 'sr' ? 'Откријте проницљиве вести, задивљујућу уметност, занимљив ТВ садржај и ексклузивне понуде. Ваш пролаз у квалитетно вишејезично новинарство и креативно изражавање.' :
               language === 'fr' ? 'Découvrez des actualités perspicaces, de l\'art captivant, du contenu TV engageant et des offres exclusives. Votre passerelle vers un journalisme multilingue de qualité et l\'expression créative.' :
               language === 'de' ? 'Entdecken Sie aufschlussreiche Nachrichten, fesselnde Kunst, ansprechende TV-Inhalte und exklusive Angebote. Ihr Tor zu qualitativ hochwertigem mehrsprachigem Journalismus und kreativer Expression.' :
               'Descubre noticias perspicaces, arte cautivador, contenido de TV atractivo y ofertas exclusivas. Tu puerta de entrada al periodismo multilingüe de calidad y la expresión creativa.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/articles"
                className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                {language === 'en' ? 'Explore Articles' : 
                 language === 'sr' ? 'Истражи чланке' :
                 language === 'fr' ? 'Explorer les Articles' :
                 language === 'de' ? 'Artikel Erkunden' :
                 'Explorar Artículos'
                }
              </Link>
              <Link
                href="/auth"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                {language === 'en' ? 'Join Community' : 
                 language === 'sr' ? 'Придружи се заједници' :
                 language === 'fr' ? 'Rejoindre la Communauté' :
                 language === 'de' ? 'Community Beitreten' :
                 'Unirse a la Comunidad'
                }
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles - with OptimizedImage */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Featured Articles' : 
               language === 'sr' ? 'Издвојени чланци' :
               language === 'fr' ? 'Articles en Vedette' :
               language === 'de' ? 'Hauptartikel' :
               'Artículos Destacados'
              }
            </h2>
            <p className="text-lg text-gray-600">
              {language === 'en' ? 'Latest insights and stories from our editorial team' :
               language === 'sr' ? 'Најновији увиди и приче од нашег едиторског тима' :
               language === 'fr' ? 'Les derniers aperçus et histoires de notre équipe éditoriale' :
               language === 'de' ? 'Neueste Erkenntnisse und Geschichten von unserem Redaktionsteam' :
               'Últimas perspectivas e historias de nuestro equipo editorial'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.slice(0, 3).map((article) => (
              <article key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                <div className="h-48 relative">
                  <OptimizedImage
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                    <time className="text-gray-500 text-sm">{article.date}</time>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">by {article.author}</span>
                    <Link
                      href={`/articles/${article.id}`}
                      className="text-gray-900 font-medium hover:underline cursor-pointer"
                    >
                      {language === 'en' ? 'Read More' : 
                       language === 'sr' ? 'Прочитај више' :
                       language === 'fr' ? 'Lire Plus' :
                       language === 'de' ? 'Mehr Lesen' :
                       'Leer Más'
                      }
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {language === 'en' ? 'Explore Categories' : 
               language === 'sr' ? 'Истражи категорије' :
               language === 'fr' ? 'Explorer les Catégories' :
               language === 'de' ? 'Kategorien erkunden' :
               'Explorar Categorías'
              }
            </h2>
            <p className="text-lg text-gray-600">
              {language === 'en' ? 'Dive deep into our curated content sections' :
               language === 'sr' ? 'Заронитe дубоко у наше курираних садржаја' :
               language === 'fr' ? 'Plongez dans nos sections de contenu curatoriales' :
               language === 'de' ? 'Tauchen Sie tief in unsere kuratierten Inhalte ein' :
               'Sumérgete en nuestras secciones de contenido curado'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[ 
              {
                name: language === 'en' ? 'News & Views' : 
                       language === 'sr' ? 'Вести и Ставови' :
                       language === 'fr' ? 'Actualités et Opinions' :
                       language === 'de' ? 'Nachrichten und Meinungen' :
                       'Noticias y Opiniones',
                href: '/news',
                icon: 'ri-newspaper-line',
                description: language === 'en' ? 'Latest news and expert analysis' : 
                           language === 'sr' ? 'Најновије вести и експертске анализе' :
                           language === 'fr' ? 'Dernières actualités et analyses d\'experts' :
                           language === 'de' ? 'Neueste Nachrichten und Expertenanalysen' :
                           'Últimas noticias y análisis de expertos',
                image: 'https://readdy.ai/api/search-image?query=news%20journalism%20reporting%20current%20events%20modern%20minimalist%20clean%20professional%20newspaper%20background&width=400&height=300&seq=cat1&orientation=portrait'
              },
              {
                name: language === 'en' ? 'Art' : 
                       language === 'sr' ? 'Уметност' :
                       language === 'fr' ? 'Art' :
                       language === 'de' ? 'Kunst' :
                       'Arte',
                href: '/art',
                icon: 'ri-palette-line',
                description: language === 'en' ? 'Creative expressions and artistic insights' : 
                           language === 'sr' ? 'Креативно изражавање и уметнички увиди' :
                           language === 'fr' ? 'Expressions créatives et perspectives artistiques' :
                           language === 'de' ? 'Kreative Ausdrucksformen und künstlerische Einblicke' :
                           'Expresiones creativas e ideas artísticas',
                image: 'https://readdy.ai/api/search-image?query=contemporary%20art%20creative%20expression%20artistic%20beauty%20modern%20minimalist%20clean%20elegant%20gallery%20background&width=400&height=300&seq=cat2&orientation=portrait'
              },
              {
                name: language === 'en' ? 'TV' : 
                       language === 'sr' ? 'ТВ' :
                       language === 'fr' ? 'Télévision' :
                       language === 'de' ? 'Fernsehen' :
                       'Televisión',
                href: '/tv',
                icon: 'ri-tv-2-line',
                description: language === 'en' ? 'Entertainment and media coverage' : 
                           language === 'sr' ? 'Забава и медијско покривање' :
                           language === 'fr' ? 'Divertissement et couverture médiatique' :
                           language === 'de' ? 'Unterhaltung und Medienberichterstattung' :
                           'Entretenimiento y cobertura mediática',
                image: 'https://readdy.ai/api/search-image?query=television%20entertainment%20media%20streaming%20shows%20modern%20minimalist%20clean%20cinematic%20background&width=400&height=300&seq=cat3&orientation=portrait'
              },
              {
                name: language === 'en' ? 'Deals' : 
                       language === 'sr' ? 'Понуде' :
                       language === 'fr' ? 'Offres' :
                       language === 'de' ? 'Angebote' :
                       'Ofertas',
                href: '/deals',
                icon: 'ri-price-tag-3-line',
                description: language === 'en' ? 'Exclusive offers and market insights' : 
                           language === 'sr' ? 'Ексклузивне понуде и тржишни увиди' :
                           language === 'fr' ? 'Offres exclusives et perspectives de marché' :
                           language === 'de' ? 'Exklusive Angebote und Markteinsichten' :
                           'Ofertas exclusivas e perspectivas del mercado',
                image: 'https://readdy.ai/api/search-image?query=deals%20offers%20shopping%20commerce%20modern%20minimalist%20clean%20professional%20market%20background&width=400&height=300&seq=cat4&orientation=portrait'
              }
            ].map((category) => (
              <Link key={category.name} href={category.href} className="group">
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="relative h-48 overflow-hidden">
                    <OptimizedImage
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full mb-2">
                        <i className={`${category.icon} text-gray-900`}></i>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-gray-600">
                      {category.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter language={language} />
      <Footer language={language} />
    </div>
  );
}
