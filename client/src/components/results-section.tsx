import { TrendingUp, Users, Target, Clock } from "lucide-react";

export default function ResultsSection() {
  return (
    <section id="резултати" className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            120,000+ МКД <em>дополнителни приходи</em> од наши кампањи
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Помагаме на македонските бизниси да остваруваат мерливи резултати со стратешки дигитален маркетинг
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Target className="text-green-600" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">25+</div>
            <p className="text-gray-600">Успешни кампањи</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-blue-600" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">187%</div>
            <p className="text-gray-600">Просечен раст во сообраќај</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="text-purple-600" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">120,000+</div>
            <p className="text-gray-600">МКД дополнителни приходи</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Clock className="text-orange-600" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">90</div>
            <p className="text-gray-600">Дена за првите резултати</p>
          </div>
        </div>
        
        {/* Case Study Preview */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Како постигнавме +340% раст во онлајн продажби за локален ресторан
              </h3>
              <p className="text-gray-600 mb-6">
                Со комбинација од локално SEO, таргетирани Facebook реклами и стратешко управување на социјални мрежи, 
                постигнавме невероятни резултати за 6 месеци.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-green-600">+340%</div>
                  <p className="text-sm text-gray-600">Раст во онлајн нарачки</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">4.8x</div>
                  <p className="text-sm text-gray-600">ROAS од Meta реклами</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 h-64 rounded-xl opacity-20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 mb-2">340%</div>
                    <p className="text-gray-600">Раст во продажби</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}