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
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
                  alt="Satisfied business client" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
                  alt="Happy female business owner" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150" 
                  alt="Professional male entrepreneur" 
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              </div>
              <span className="text-sm text-gray-600 ml-2">100+ задоволни клиенти</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Професионални<br />
            <span className="text-primary">веб-сајтови</span> за<br />
            вашиот бизнис
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Креираме модерни, брзи и ефективни веб-сајтови кои ќе го подигнат вашиот бизнис на следното ниво. 
            Дизајн, SEO и маркетинг - сè на едно место.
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
          
          {/* Trust signals */}
          <div className="flex justify-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 items-center opacity-60 max-w-4xl">
              <div className="flex items-center justify-center">
                <SiGoogle className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">Google Partner</span>
              </div>
              <div className="flex items-center justify-center">
                <SiFacebook className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">Meta Partner</span>
              </div>
              <div className="flex items-center justify-center">
                <Award className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">5+ години искуство</span>
              </div>
              <div className="flex items-center justify-center">
                <Shield className="text-3xl text-gray-400 mr-3" />
                <span className="text-base text-gray-500">SSL и безбедност</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
