import { Search, Megaphone, Users, Check, TrendingUp, Target, Clock } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="услуги" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">3 чекори до <em>предвидлив раст</em></h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Наш докажан систем за претворање на податоци во профит со стратешко SEO, таргетирани реклами и управување социјални мрежи
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* SEO Service */}
          <div className="group hover:shadow-xl transition-all duration-300 p-8 rounded-2xl border border-gray-100 hover:border-primary/20 slide-up">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
              <Search className="text-2xl text-green-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">SEO оптимизација</h3>
            <p className="text-gray-600 mb-6">
              Докажани SEO стратегии кои ќе го зголемат вашиот органски сообраќај и ќе ве рангираат повисоко на Google.
            </p>
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Просечен раст во сообраќај</span>
                <div className="flex items-center">
                  <TrendingUp className="text-green-500 mr-1" size={16} />
                  <span className="font-bold text-green-600">+127%</span>
                </div>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Анализа на клучни зборови
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                On-page оптимизација
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Технички SEO аудит
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                АЕО (Answer Engine Optimization)
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Локално SEO стратегија (Google Business/Maps)
              </li>
            </ul>
          </div>
          
          {/* Meta Ads Service */}
          <div className="group hover:shadow-xl transition-all duration-300 p-8 rounded-2xl border border-gray-100 hover:border-primary/20 slide-up">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors">
              <Target className="text-2xl text-blue-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Meta реклами</h3>
            <p className="text-gray-600 mb-6">
              Прецизно таргетирани Facebook и Instagram реклами кои донесуваат квалитетни водачи и зголемуваат продажби.
            </p>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Просечен ROAS</span>
                <div className="flex items-center">
                  <TrendingUp className="text-blue-500 mr-1" size={16} />
                  <span className="font-bold text-blue-600">4.2x</span>
                </div>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Facebook/Instagram Ads
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Audience истражување
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                A/B тестирање креативи
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Ретаргетинг кампањи
              </li>
            </ul>
          </div>
          
          {/* Social Media Management */}
          <div className="group hover:shadow-xl transition-all duration-300 p-8 rounded-2xl border border-gray-100 hover:border-primary/20 slide-up">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-200 transition-colors">
              <Users className="text-2xl text-purple-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Водење на социјални мрежи</h3>
            <p className="text-gray-600 mb-6">
              Професионално управување на вашите социјални профили, креирање на квалитетни содржини со распоред и календар за објавување.
            </p>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">До</span>
                <div className="flex items-center">
                  <Clock className="text-purple-500 mr-1" size={16} />
                  <span className="font-bold text-purple-600">3 објави неделно</span>
                </div>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Стратегија на содржина
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Дизајн на објави
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Месечен календар на објави на соц. мрежи
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Аналитика и извештаи
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
