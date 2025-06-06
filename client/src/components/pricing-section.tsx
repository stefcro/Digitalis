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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Транспарентни цени</h2>
          <p className="text-xl text-gray-600">
            Без скриени трошоци - сè е јасно и достапно за секој бизнис
          </p>
        </div>
        
        <Card className="overflow-hidden shadow-xl slide-up">
          <div className="bg-gradient-to-r from-primary to-secondary text-white text-center p-8">
            <h3 className="text-2xl font-bold mb-2">Комплетен веб-сајт пакет</h3>
            <p className="text-blue-100">Сè што ви треба за успешен онлајн присуство</p>
          </div>
          
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-gray-900 mb-2">12,000</div>
                  <div className="text-xl text-gray-600 mb-1">македонски денари</div>
                  <div className="text-sm text-gray-500">еднократна уплата</div>
                </div>
                
                <h4 className="font-bold text-lg mb-4">Што е вклучено:</h4>
                <ul className="space-y-3">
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
              </div>
              
              <div>
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold text-gray-900 mb-2">1,300</div>
                  <div className="text-xl text-gray-600 mb-1">македонски денари</div>
                  <div className="text-sm text-gray-500">месечно</div>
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
              </div>
            </div>
            
            <div className="text-center mt-8 pt-8 border-t border-gray-200">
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
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
