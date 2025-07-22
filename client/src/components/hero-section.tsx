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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left mb-8 fade-in">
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
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-12">
            <Button 
              onClick={() => scrollToSection('контакт')}
              className="bg-primary text-white px-8 py-4 text-lg font-semibold hover:bg-secondary transition-colors shadow-lg"
              size="lg"
            >
              <Rocket className="mr-2" size={20} />
              Добиј понуда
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
          
          {/* Trust signals */}
          <div className="flex justify-center lg:justify-start">
            <div className="grid grid-cols-2 gap-6 items-center opacity-60">
              <div className="flex items-center">
                <SiGoogle className="text-2xl text-gray-400 mr-2" />
                <span className="text-sm text-gray-500">Google Ads сертификат</span>
              </div>
              <div className="flex items-center">
                <SiFacebook className="text-2xl text-gray-400 mr-2" />
                <span className="text-sm text-gray-500">Meta Marketing Partner</span>
              </div>
              <div className="flex items-center">
                <Award className="text-2xl text-gray-400 mr-2" />
                <span className="text-sm text-gray-500">50+ успешни кампањи</span>
              </div>
              <div className="flex items-center">
                <Shield className="text-2xl text-gray-400 mr-2" />
                <span className="text-sm text-gray-500">Гарантирани резултати</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Animated Graphics */}
        <div className="hidden lg:flex justify-center items-center">
          <div className="relative w-full max-w-lg">
            {/* Main Results Dashboard */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 transform hover:scale-105 transition-transform duration-500">
              {/* Top Metrics */}
              <div className="grid grid-cols-3 gap-6 mb-8 text-center">
                <div className="animate-pulse">
                  <div className="text-xs text-gray-500 mb-2">SEO Traffic</div>
                  <div className="text-2xl font-bold text-green-600">+137%</div>
                </div>
                <div className="animate-pulse [animation-delay:0.5s]">
                  <div className="text-xs text-gray-500 mb-2">ROAS</div>
                  <div className="text-2xl font-bold text-blue-600">4.8x</div>
                </div>
                <div className="animate-pulse [animation-delay:1s]">
                  <div className="text-xs text-gray-500 mb-2">Engagement</div>
                  <div className="text-2xl font-bold text-purple-600">+250%</div>
                </div>
              </div>
              
              {/* Growth Chart Animation */}
              <div className="relative h-32 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-6">
                <div className="flex items-end justify-between h-full">
                  {/* Before bars - static */}
                  <div className="flex items-end space-x-1">
                    <div className="w-4 h-4 bg-gray-300 rounded-t"></div>
                    <div className="w-4 h-6 bg-gray-300 rounded-t"></div>
                    <div className="w-4 h-3 bg-gray-300 rounded-t"></div>
                  </div>
                  
                  {/* Arrow with pulse */}
                  <div className="flex items-center animate-pulse">
                    <svg className="w-8 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 12">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 6h20m-4-4l4 4-4 4" />
                    </svg>
                  </div>
                  
                  {/* After bars - animated growth */}
                  <div className="flex items-end space-x-1">
                    <div className="w-4 h-16 bg-green-500 rounded-t animate-bounce"></div>
                    <div className="w-4 h-20 bg-blue-500 rounded-t animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-4 h-18 bg-purple-500 rounded-t animate-bounce [animation-delay:0.4s]"></div>
                  </div>
                </div>
                
                {/* Timeline labels */}
                <div className="absolute -bottom-2 left-4 right-4 flex justify-between text-xs text-gray-500">
                  <span>Пред</span>
                  <span>По 6 месеци</span>
                </div>
              </div>
              
              {/* Service Icons with Animation */}
              <div className="flex justify-center space-x-8 mb-6">
                <div className="text-center transform hover:scale-110 transition-transform">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2 animate-pulse">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div className="text-xs text-gray-600">SEO</div>
                </div>
                
                <div className="text-center transform hover:scale-110 transition-transform" style={{animationDelay: '0.5s'}}>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2 animate-pulse">
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div className="text-xs text-gray-600">Meta Ads</div>
                </div>
                
                <div className="text-center transform hover:scale-110 transition-transform" style={{animationDelay: '1s'}}>
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-2 animate-pulse">
                    <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v4h2v-7H7v4H4v-4H2v7h2zm6-12c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm3 4.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm1.5 4.5c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2z"/>
                    </svg>
                  </div>
                  <div className="text-xs text-gray-600">SMM</div>
                </div>
              </div>
              
              {/* Bottom Achievement Badges */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-green-50 rounded-lg p-2">
                  <div className="text-sm font-semibold text-green-700">2,500+</div>
                  <div className="text-xs text-green-600">посетители</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-2">
                  <div className="text-sm font-semibold text-blue-700">850+</div>
                  <div className="text-xs text-blue-600">лидови</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-2">
                  <div className="text-sm font-semibold text-purple-700">24/7</div>
                  <div className="text-xs text-purple-600">мониторинг</div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-500 rounded-full animate-ping opacity-75"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full animate-pulse"></div>
            <div className="absolute top-1/2 -left-6 w-4 h-4 bg-purple-500 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
