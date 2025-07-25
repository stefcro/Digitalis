import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {

  return (
    <section id="контакт" className="py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Контактирајте не</h2>
          <p className="text-xl text-gray-300">
            Стапете во контакт со нас преку телефон или email за вашите дигитален маркетинг потреби
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto">
          <div className="slide-up">
            <h3 className="text-2xl font-bold mb-8 text-center">Стапете во контакт</h3>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-lg mx-auto">
              <a 
                href="tel:+38970123456"
                className="flex flex-col items-center p-6 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors group"
              >
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="text-white" size={24} />
                </div>
                <p className="text-gray-300 text-sm mb-2">Телефон</p>
                <p className="text-xl font-semibold text-center">+389 70 123 456</p>
              </a>
              
              <a 
                href="mailto:info@digitalis.mk"
                className="flex flex-col items-center p-6 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors group"
              >
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="text-white" size={24} />
                </div>
                <p className="text-gray-300 text-sm mb-2">Email</p>
                <p className="text-xl font-semibold text-center">info@digitalis.mk</p>
              </a>
            </div>
            
            <div className="flex items-center justify-center mt-8">
              <div className="flex items-center text-gray-300">
                <MapPin className="mr-2" size={20} />
                <span>Лондонска бб, Скопје, 1000</span>
              </div>
            </div>
            
            {/* Business meeting scene for trust */}
            <div className="mt-12">
              <img 
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
                alt="Professional business consultation meeting" 
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
