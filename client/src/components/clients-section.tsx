// Using direct image URLs for deployment compatibility

export default function ClientsSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-100 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Наши клиенти</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Веќе соработуваме со успешни компании кои им веруваат на нашите услуги
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 items-center justify-items-center">
          {/* Structural Logo */}
          <a 
            href="https://www.structural.mk" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300"
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYVPppq82TtahKGIc1XMQv3i9gFZRC6GJuUw&s" 
                alt="Structural company logo" 
                className="w-24 h-24 object-contain"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">STRUCTURAL</h3>
              <p className="text-sm text-gray-500">Архитектурска фирма</p>
            </div>
          </a>
          
          {/* Megatehna Logo */}
          <a 
            href="https://www.megatehna.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300"
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <div className="w-80 h-40 bg-white rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-700 mb-1">МЕГАТЕХНА</div>
                  <div className="text-sm text-gray-600">Материјали за мебел и оков</div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">МЕГАТЕХНА</h3>
              <p className="text-sm text-gray-500">Материјали за мебел и оков</p>
            </div>
          </a>
          
          {/* Premium Finance Logo */}
          <a 
            href="https://www.premiumfinance.mk" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300"
          >
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <div className="w-48 h-32 bg-white rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-700 mb-1">PREMIUM Finance</div>
                  <div className="text-xs text-gray-600">Финансиски услуги</div>
                </div>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">PREMIUM Finance</h3>
              <p className="text-sm text-gray-500">Финансиски услуги</p>
            </div>
          </a>
        </div>
        
        <div className="text-center mt-12 max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-2 flex justify-center md:justify-start">
                <img 
                  src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&h=687&q=80" 
                  alt="Marija Petrovska - Marketing Director" 
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-200"
                />
              </div>
              <div className="md:col-span-10 text-center md:text-left">
                <p className="text-gray-600 italic text-lg mb-4 leading-relaxed">
                  "Благодарение на Digitalis, имаме доста пофункционален сајт. Нивниот тим направи некои клучни промени на нашиот сајт со подобра on-page SEO структура, и за 3 месеци имаме 55% повеќе посети."
                </p>
                <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                  <div className="flex text-yellow-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  </div>
                  <span className="text-sm text-gray-500">5/5</span>
                </div>
                <p className="text-sm text-gray-500">- Маркетинг директор, Мегатехна</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}