import { Palette, Search, Megaphone, Check } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="услуги" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Наши услуги</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Сеопфатни дигитални решенија кои ќе го зголемат вашиот онлајн присуство и продажба
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Web Design Service */}
          <div className="group hover:shadow-xl transition-all duration-300 p-8 rounded-2xl border border-gray-100 hover:border-primary/20 slide-up">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
              <Palette className="text-2xl text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Веб дизајн</h3>
            <p className="text-gray-600 mb-6">
              Модерни, респонзивни веб-сајтови кои се прилагодени за сите уреди. 
              Фокус на корисничко искуство и конверзии.
            </p>
            <img 
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Web design mockup showing modern website layouts" 
              className="w-full h-32 object-cover rounded-lg mb-4"
            />
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Респонзивен дизајн
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                Брзо вчитување
              </li>
              <li className="flex items-center text-sm text-gray-600">
                <Check className="text-green-500 mr-2" size={16} />
                SEO оптимизирано
              </li>
            </ul>
          </div>
          
          {/* Additional Services Banner for SEO and Paid Ads */}
          <div className="md:col-span-2 mb-8">
            <div className="bg-orange-500 text-white px-4 py-2 rounded-t-2xl text-center font-semibold text-sm">
              додатни услуги
            </div>
            <div className="grid md:grid-cols-2 gap-8 bg-orange-50 p-6 rounded-b-2xl border border-orange-200">
              {/* SEO Service */}
              <div className="group hover:shadow-xl transition-all duration-300 p-8 rounded-2xl border border-gray-100 hover:border-primary/20 slide-up bg-white">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors">
                  <Search className="text-2xl text-green-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">SEO оптимизација</h3>
                <p className="text-gray-600 mb-6">
                  Подобрување на рангирањето на Google и зголемување на органскиот сообраќај 
                  за подобра видливост.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                  alt="SEO analytics dashboard showing traffic growth" 
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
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
                    Месечни извештаи
                  </li>
                </ul>
              </div>
              
              {/* Paid Ads Service */}
              <div className="group hover:shadow-xl transition-all duration-300 p-8 rounded-2xl border border-gray-100 hover:border-primary/20 slide-up bg-white">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-200 transition-colors">
                  <Megaphone className="text-2xl text-amber-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Платени реклами</h3>
                <p className="text-gray-600 mb-6">
                  Google Ads и Facebook/Meta реклами за брзи резултати и поголем досег 
                  до вашата целна група.
                </p>
                <img 
                  src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                  alt="Digital advertising dashboard with campaign metrics" 
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-600">
                    <Check className="text-green-500 mr-2" size={16} />
                    Google Ads кампањи
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <Check className="text-green-500 mr-2" size={16} />
                    Facebook/Instagram реклами
                  </li>
                  <li className="flex items-center text-sm text-gray-600">
                    <Check className="text-green-500 mr-2" size={16} />
                    A/B тестирање
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
