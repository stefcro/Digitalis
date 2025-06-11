
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Layout, Rocket, ArrowRight, MessageCircle } from "lucide-react";

export default function ConceptToWebSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const steps = [
    {
      number: "01",
      title: "Концептуализација",
      description: "Го анализираме вашиот бизнис, целната група и конкуренцијата за да создадеме јасна визија за вашиот веб-сајт.",
      icon: <Lightbulb className="text-yellow-500" size={40} />,
      color: "from-yellow-400 to-orange-500",
      bgColor: "bg-yellow-50",
      details: [
        "Бизнис анализа и истражување",
        "Дефинирање на целна група",
        "Конкурентска анализа",
        "Стратегија за бренд позиционирање"
      ]
    },
    {
      number: "02",
      title: "Креирање на дизајн",
      description: "Создаваме детален wireframe и визуелен дизајн што ги одразува вашите вредности и привлекува клиенти.",
      icon: <Layout className="text-blue-500" size={40} />,
      color: "from-blue-400 to-purple-500",
      bgColor: "bg-blue-50",
      details: [
        "Wireframe и архитектура",
        "Визуелен дизајн систем",
        "Респонзивен дизајн",
        "UX/UI оптимизација"
      ]
    },
    {
      number: "03",
      title: "Готов функционален сајт",
      description: "Го претвораме дизајнот во функционален, брз и SEO оптимизиран веб-сајт готов за лансирање.",
      icon: <Rocket className="text-green-500" size={40} />,
      color: "from-green-400 to-emerald-500",
      bgColor: "bg-green-50",
      details: [
        "Развој и програмирање",
        "SEO оптимизација",
        "Тестирање и дебагирање",
        "Лансирање и поддршка"
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 fade-in">
          <div className="inline-block bg-primary/10 px-4 py-2 rounded-full text-primary font-semibold text-sm mb-4">
            🚀 Комплетна услуга
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Немате веб-сајт?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Ќе го концептуализираме вашиот бизнис, ќе создадеме понуда и ќе направиме 
            комплетен веб дизајн од почеток до крај
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 z-0">
                  <ArrowRight className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 text-gray-400 bg-white rounded-full p-1" size={24} />
                </div>
              )}
              
              <Card className="relative overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group border-0 z-10">
                <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                
                <CardContent className="p-8 relative">
                  {/* Step Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`${step.bgColor} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                      {step.icon}
                    </div>
                    <div className="text-6xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors">
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {step.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-sm text-gray-600">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${step.color} mr-3 flex-shrink-0`}></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="max-w-4xl mx-auto overflow-hidden shadow-xl border-0">
            <div className="bg-gradient-to-r from-primary to-secondary p-8 text-white">
              <h3 className="text-3xl font-bold mb-4">Готови сте да започнете?</h3>
              <p className="text-xl opacity-90 mb-6">
                Од идеја до реалност - ние се грижиме за сè
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  onClick={() => scrollToSection('контакт')}
                  className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg"
                  size="lg"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Побарај бесплатна консултација
                </Button>
                <div className="text-sm opacity-80">
                  💡 Без обврски - дискутираме за вашата идеја
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">7-14</div>
                  <div className="text-sm text-gray-600">дена за завршување</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">100%</div>
                  <div className="text-sm text-gray-600">задоволни клиенти</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-sm text-gray-600">поддршка</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
