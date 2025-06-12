import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, MessageCircle } from "lucide-react";

export default function PricingSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="цени" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Веб дизајн ценовник</h2>
          <p className="text-xl text-gray-600">
            Без скриени трошоци - еве ги нашите цени за веб дизајн и маркетинг услуги
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 - Initial Payment */}
          <div className="relative">
            {/* Promotional Banner */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg z-10">
              ПРОМОТИВНО
            </div>
            <Card className="overflow-hidden shadow-xl slide-up border-2 border-blue-200 mt-3">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center p-6">
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-2">
                Чекор 1
              </div>
              <h3 className="text-2xl font-bold mb-2">Почетна уплата</h3>
              <p className="text-blue-100">Еднократна цена за креација на сајтот и врзување со ваш домен</p>
            </div>
            
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">6,000</div>
                <div className="text-xl text-gray-600 mb-1">MKD</div>
                <div className="text-sm text-gray-500">еднократна уплата</div>
              </div>
              
              <h4 className="font-bold text-lg mb-4">Што е вклучено:</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Статичен веб-сајт со повеќе секции</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Професионален дизајн</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Респонзивен за сите уреди</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>SEO оптимизација</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Контакт форма</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>SSL сертификат</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Google Analytics</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          </div>

          {/* Step 2 - Monthly Maintenance */}
          <Card className="overflow-hidden shadow-xl slide-up border-2 border-emerald-200">
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white text-center p-6">
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-2">
                Чекор 2
              </div>
              <h3 className="text-2xl font-bold mb-2">Месечно одржување</h3>
              <p className="text-emerald-100">Континуирана грижа за вашиот сајт</p>
            </div>
            
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">1,300</div>
                <div className="text-xl text-gray-600 mb-1">MKD</div>
                <div className="text-sm text-gray-500">месечно (минимум 12 месеци)</div>
              </div>
              
              <h4 className="font-bold text-lg mb-4">Месечно одржување:</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Хостинг и домен</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Технички суппорт</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Безбедносни ажурирања</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Бекап на податоци</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Брза поддршка</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Мали измени</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Step 3 - Optional Services */}
          <div className="relative">
            {/* Optional Banner */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg z-10">
              ОПЦИОНАЛНО
            </div>
            <Card className="overflow-hidden shadow-xl slide-up border-2 border-purple-200 mt-3">
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-center p-6">
                <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-2">
                  Чекор 3
                </div>
                <h3 className="text-2xl font-bold mb-2">Дополнителни услуги</h3>
                <p className="text-purple-100">Напредни дигитални решенија</p>
              </div>
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="text-4xl font-bold text-gray-900 mb-2">Custom</div>
                  <div className="text-xl text-gray-600 mb-1">цена</div>
                  <div className="text-sm text-gray-500">според потребите</div>
                </div>
                
                <h4 className="font-bold text-lg mb-4">Дополнителни услуги:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Meta Ads управување</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Управување социјални мрежи</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Напреден технички SEO</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Google Maps SEO</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Копирајтинг за блог/услуги</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>UX дизајн</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-gray-50 p-6 rounded-xl mb-8">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Вкупна цена за првата година:</h4>
            <div className="text-3xl font-bold text-primary">21,600 MKD</div>
            <p className="text-gray-600 text-sm mt-2">6,000 MKD почетно + 12 × 1,300 MKD месечно</p>
          </div>
          
          <Button 
            onClick={() => scrollToSection('контакт')}
            className="bg-primary text-white px-8 py-4 text-lg font-semibold hover:bg-secondary transition-colors shadow-lg"
            size="lg"
          >
            <MessageCircle className="mr-2" size={20} />
            Побарај понуда сега
          </Button>
          <p className="text-sm text-gray-500 mt-3">Без обврски - слободна консултација</p>
        </div>
      </div>
    </section>
  );
}
