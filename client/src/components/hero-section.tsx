import { Button } from "@/components/ui/button";
import { Rocket, Play } from "lucide-react";
import { ClientPortrait1, ClientPortrait2, ClientPortrait3 } from "./client-portraits";
import { SiGoogle, SiFacebook } from "react-icons/si";
import { Award, Shield } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-20 pb-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 fade-in">
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-green-700 text-sm font-medium">Достапни за нови проекти</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="flex -space-x-2">
                <img 
                  src="https://randomuser.me/api/portraits/men/32.jpg" 
                  alt="Satisfied business client" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&h=687&q=80" 
                  alt="Professional white woman in her 30s business owner" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img 
                  src="https://randomuser.me/api/portraits/men/76.jpg" 
                  alt="Professional male entrepreneur" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              </div>
              <span className="text-sm text-gray-600 ml-2">100+ задоволни клиенти</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <span className="text-primary">комплетни дигитални решенија</span><br />
            за раст на вашиот бизнис онлајн
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Ние сме дигитална агенција која ви гарантира раст преку со стратешко SEO, Meta реклами и управување социјални мрежи.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={() => scrollToSection('контакт')}
              className="bg-primary text-white px-8 py-4 text-lg font-semibold hover:bg-secondary transition-colors shadow-lg"
              size="lg"
            >
              <Rocket className="mr-2" size={20} />
              Започни сега
            </Button>
            <Button 
              onClick={() => scrollToSection('услуги')}
              variant="outline"
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 text-lg font-semibold hover:border-primary hover:text-primary transition-colors"
              size="lg"
            >
              <Play className="mr-2" size={20} />
              Погледни услуги
            </Button>
          </div>
          
          {/* Results Graphics */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-5xl w-full border border-gray-100">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                {/* SEO Results */}
                <div className="text-center">
                  <div className="text-sm text-gray-500 mb-2">SEO Органски сообраќај</div>
                  <div className="text-3xl font-bold text-green-600 mb-1">+137%</div>
                  <div className="text-xs text-gray-400">за 6 месеци</div>
                </div>
                
                {/* Meta Ads Results */}
                <div className="text-center">
                  <div className="text-sm text-gray-500 mb-2">Meta Ads ROAS</div>
                  <div className="text-3xl font-bold text-blue-600 mb-1">4.8x</div>
                  <div className="text-xs text-gray-400">возврат на инвестиција</div>
                </div>
                
                {/* Social Media Results */}
                <div className="text-center">
                  <div className="text-sm text-gray-500 mb-2">Социјални мрежи ангажман</div>
                  <div className="text-3xl font-bold text-purple-600 mb-1">+250%</div>
                  <div className="text-xs text-gray-400">активни следбеници</div>
                </div>
              </div>
              
              {/* Growth Chart */}
              <div className="relative h-48 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6">
                <div className="absolute inset-0 flex items-end justify-between px-6 pb-6">
                  {/* Before bars */}
                  <div className="flex items-end space-x-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-t opacity-60"></div>
                    <div className="w-8 h-12 bg-gray-300 rounded-t opacity-60"></div>
                    <div className="w-8 h-6 bg-gray-300 rounded-t opacity-60"></div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center">
                    <svg className="w-16 h-8 text-primary" fill="currentColor" viewBox="0 0 64 32">
                      <path d="M2 16 L52 16 M46 10 L52 16 L46 22" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  
                  {/* After bars */}
                  <div className="flex items-end space-x-2">
                    <div className="w-8 h-24 bg-green-500 rounded-t shadow-lg"></div>
                    <div className="w-8 h-32 bg-blue-500 rounded-t shadow-lg"></div>
                    <div className="w-8 h-28 bg-purple-500 rounded-t shadow-lg"></div>
                  </div>
                </div>
                
                {/* Labels */}
                <div className="absolute bottom-1 left-6 right-6 flex justify-between text-xs text-gray-500">
                  <span>Пред</span>
                  <span>По 6 месеци</span>
                </div>
              </div>
              
              {/* Bottom metrics */}
              <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                <div>
                  <div className="text-lg font-semibold text-gray-800">2,500+</div>
                  <div className="text-xs text-gray-500">нови посетители месечно</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-800">850+</div>
                  <div className="text-xs text-gray-500">квалитетни лидови</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-800">24/7</div>
                  <div className="text-xs text-gray-500">мониторинг кампањи</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Trust signals */}
          <div className="flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 items-center opacity-60 max-w-4xl">
              <div className="flex items-center justify-center">
                <SiGoogle className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">Google Ads сертификат</span>
              </div>
              <div className="flex items-center justify-center">
                <SiFacebook className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">Meta Marketing Partner</span>
              </div>
              <div className="flex items-center justify-center">
                <Award className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">50+ успешни кампањи</span>
              </div>
              <div className="flex items-center justify-center">
                <Shield className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">Гарантирани резултати</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
