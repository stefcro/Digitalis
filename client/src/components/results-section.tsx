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
            <div className="text-4xl font-bold text-gray-900 mb-2">137%</div>
            <p className="text-gray-600">Раст во органски посети</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="text-purple-600" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">250%+</div>
            <p className="text-gray-600">Ангажирани корисници на социјални мрежи</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Clock className="text-orange-600" size={32} />
            </div>
            <div className="text-4xl font-bold text-gray-900 mb-2">15-30</div>
            <p className="text-gray-600">Дена за првите резултати</p>
          </div>
        </div>
        
        {/* Case Study Preview */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Како постигнавме 137% раст во органски посети и 4.8x ROAS
              </h3>
              <p className="text-gray-600 mb-6">
                Со комбинација од докажани Meta реклами, локално SEO и стратешко управување на социјални мрежи, 
                постигнавме невероятни резултати за 6 месеци.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-green-600">+137%</div>
                  <p className="text-sm text-gray-600">Раст во органски посети</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">4.8x</div>
                  <p className="text-sm text-gray-600">ROAS од Meta реклами</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&h=600&q=80" 
                alt="Modern office building representing business growth" 
                className="h-64 w-full object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 mb-2">4.8x</div>
                    <p className="text-gray-600">ROAS од Meta реклами</p>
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