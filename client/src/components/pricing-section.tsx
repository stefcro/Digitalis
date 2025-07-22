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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Дигитален маркетинг <em>ценовник</em></h2>
          <p className="text-xl text-gray-600">
            3 јасни пакети за SEO, Meta реклами и управување социјални мрежи - без скриени трошоци
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Basic Plan */}
          <Card className="overflow-hidden shadow-xl slide-up border-2 border-green-200">
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white text-center p-6">
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-2">
                Основен пакет
              </div>
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <p className="text-green-100">Основно SEO + 1 објава неделно</p>
            </div>
            
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">14,500</div>
                <div className="text-xl text-gray-600 mb-1">MKD</div>
                <div className="text-sm text-gray-500">месечно</div>
              </div>
              
              <h4 className="font-bold text-lg mb-4">Што е вклучено:</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Основно SEO (5 клучни зборови)</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>1 објава неделно на социјални мрежи</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Месечен извештај за перформанси</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Google My Business оптимизација</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Основна Meta Ads консултација</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Professional Plan */}
          <div className="relative">
            {/* Most Popular Banner */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-semibold shadow-lg z-10">
              НАЈПОПУЛАРЕН
            </div>
            <Card className="overflow-hidden shadow-xl slide-up border-2 border-blue-200 mt-3">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center p-6">
                <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-2">
                  Професионален пакет
                </div>
                <h3 className="text-2xl font-bold mb-2">Growth</h3>
                <p className="text-blue-100">Напредно SEO + 2 објави неделно</p>
              </div>
              
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-gray-900 mb-2">24,500</div>
                  <div className="text-xl text-gray-600 mb-1">MKD</div>
                  <div className="text-sm text-gray-500">месечно</div>
                </div>
                
                <h4 className="font-bold text-lg mb-4">Што е вклучено:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Напредно SEO (15 клучни зборови)</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>2 објави неделно на социјални мрежи</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Meta Ads управување (до 15,000 MKD буџет)</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Неделни извештаи за перформанси</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Конкурентска анализа</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-green-500 mr-3" size={20} />
                    <span>Приоритетна поддршка</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Premium Plan */}
          <Card className="overflow-hidden shadow-xl slide-up border-2 border-purple-200">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white text-center p-6">
              <div className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-medium mb-2">
                Премиум пакет
              </div>
              <h3 className="text-2xl font-bold mb-2">Scale</h3>
              <p className="text-purple-100">Целосен SEO + 3 објави неделно</p>
            </div>
            
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-gray-900 mb-2">36,500</div>
                <div className="text-xl text-gray-600 mb-1">MKD</div>
                <div className="text-sm text-gray-500">месечно</div>
              </div>
              
              <h4 className="font-bold text-lg mb-4">Што е вклучено:</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Полн SEO пакет (30+ клучни зборови)</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>3 објави неделно на социјални мрежи</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Meta Ads управување (неограничен буџет)</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Google Ads менаџмент</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Дневни извештаи и оптимизации</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Стратегија за раст и scaling</span>
                </li>
                <li className="flex items-center">
                  <Check className="text-green-500 mr-3" size={20} />
                  <span>Директна комуникација</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl mb-8">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Сите пакети вклучуваат:</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center justify-center">
                <Check className="text-green-500 mr-2" size={16} />
                <span>Месечни детални извештаи</span>
              </div>
              <div className="flex items-center justify-center">
                <Check className="text-green-500 mr-2" size={16} />
                <span>A/B тестирање на кампањи</span>
              </div>
              <div className="flex items-center justify-center">
                <Check className="text-green-500 mr-2" size={16} />
                <span>Конкурентска анализа</span>
              </div>
              <div className="flex items-center justify-center">
                <Check className="text-green-500 mr-2" size={16} />
                <span>Стратегија за подобрување</span>
              </div>
            </div>
            <p className="text-lg font-bold text-primary">Договор за минимум 6 месеци</p>
          </div>
          
          <Button 
            onClick={() => scrollToSection('контакт')}
            className="bg-primary text-white px-8 py-4 text-lg font-semibold hover:bg-secondary transition-colors shadow-lg"
            size="lg"
          >
            <MessageCircle className="mr-2" size={20} />
            Побарај слободна консултација
          </Button>
          <p className="text-sm text-gray-500 mt-3">30-минутен повик за планирање стратегија - без обврски</p>
        </div>
      </div>
    </section>
  );
}
