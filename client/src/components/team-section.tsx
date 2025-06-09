export default function TeamSection() {
  return (
    <section id="тим" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Запознајте го нашиот тим</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Експерти во дигитален маркетинг и веб развој со над 5 години искуство
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Team Member 1 */}
          <div className="text-center group slide-up">
            <img 
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
              alt="Professional headshot of young caucasian male tech developer with glasses" 
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover group-hover:scale-105 transition-transform shadow-lg"
            />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Марко Петровски</h3>
            <p className="text-primary font-medium mb-2">Главен дизајнер</p>
            <p className="text-gray-600 text-sm">5+ години искуство во UX/UI дизајн и frontend развој</p>
          </div>
          
          {/* Team Member 2 */}
          <div className="text-center group slide-up">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
              alt="Professional headshot of digital marketing specialist" 
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover group-hover:scale-105 transition-transform"
            />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ана Стојановска</h3>
            <p className="text-primary font-medium mb-2">SEO стручњак</p>
            <p className="text-gray-600 text-sm">Специјалист за SEO оптимизација и дигитален маркетинг</p>
          </div>
          
          {/* Team Member 3 */}
          <div className="text-center group slide-up">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
              alt="Professional headshot of business development manager" 
              className="w-32 h-32 rounded-full mx-auto mb-4 object-cover group-hover:scale-105 transition-transform"
            />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Стефан Николовски</h3>
            <p className="text-primary font-medium mb-2">Ads менаџер</p>
            <p className="text-gray-600 text-sm">Google Ads и Facebook Ads сертифициран стручњак</p>
          </div>
        </div>
        
        {/* Business meeting scene */}
        <div className="mt-16 text-center fade-in">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400" 
            alt="Professional business meeting showing team collaboration" 
            className="w-full h-64 object-cover rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
