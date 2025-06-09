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
          <div className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300">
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
          </div>
          
          {/* Megatehna Logo */}
          <div className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300">
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=80&fit=crop&crop=center" 
                alt="Megatehna company logo" 
                className="w-32 h-12 object-contain"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">МЕГАТЕХНА</h3>
              <p className="text-sm text-gray-500">Мебелски материјали</p>
            </div>
          </div>
          
          {/* Premium Finance Logo */}
          <div className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300">
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=80&fit=crop&crop=center" 
                alt="Premium Finance company logo" 
                className="w-24 h-16 object-contain"
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">PREMIUM</h3>
              <p className="text-sm text-gray-500">Финансиски услуги</p>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 italic">
            "Благодарение на Digitalis, нашиот онлајн присуство се зголеми за 300%"
          </p>
          <p className="text-sm text-gray-500 mt-2">- Генерален директор, Premium Finance</p>
        </div>
      </div>
    </section>
  );
}