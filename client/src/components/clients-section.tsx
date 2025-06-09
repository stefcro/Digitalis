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
              <svg width="120" height="80" viewBox="0 0 120 80" className="text-purple-300">
                <g stroke="currentColor" strokeWidth="2">
                  {/* Three stacked diamond shapes */}
                  <path d="M60 10 L80 20 L60 30 L40 20 Z" />
                  <path d="M60 25 L80 35 L60 45 L40 35 Z" />
                  <path d="M60 40 L80 50 L60 60 L40 50 Z" />
                </g>
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">STRUCTURAL</h3>
              <p className="text-sm text-gray-500">Архитектурска фирма</p>
            </div>
          </div>
          
          {/* Megatehna Logo */}
          <div className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300">
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <svg width="140" height="40" viewBox="0 0 140 40" className="text-orange-500">
                <g fill="currentColor">
                  {/* Arrow-like symbol */}
                  <path d="M10 20 L20 15 L20 17 L25 17 L25 23 L20 23 L20 25 Z" />
                  {/* Company name */}
                  <text x="35" y="25" fontSize="14" fontWeight="bold" fill="currentColor">
                    МЕГАТЕХНА
                  </text>
                </g>
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-1">МЕГАТЕХНА</h3>
              <p className="text-sm text-gray-500">Техничка компанија</p>
            </div>
          </div>
          
          {/* Premium Finance Logo */}
          <div className="flex flex-col items-center space-y-4 group hover:scale-105 transition-transform duration-300">
            <div className="bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow">
              <svg width="100" height="80" viewBox="0 0 100 80" className="text-green-600">
                <g fill="currentColor">
                  {/* P-like symbol */}
                  <path d="M20 15 L20 65 L25 65 L25 42 L40 42 C48 42 52 38 52 30 C52 22 48 15 40 15 Z M25 20 L40 20 C44 20 47 23 47 30 C47 37 44 37 40 37 L25 37 Z" />
                  {/* D-like symbol */}
                  <path d="M60 15 L60 65 L75 65 C83 65 88 60 88 40 C88 20 83 15 75 15 Z M65 20 L75 20 C80 20 83 23 83 40 C83 57 80 60 75 60 L65 60 Z" />
                </g>
              </svg>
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