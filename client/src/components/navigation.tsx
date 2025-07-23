import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TrendingUp, Menu, X } from "lucide-react";
import DigitalisLogo from "@/assets/Pink Beige Soft Abstract Korean Vibe Cake Bakery Logo (1)_1753207560673 (copy).png";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <img
              src={DigitalisLogo}
              alt="Digitalis Logo"
              className="w-10 h-10 rounded-full object-contain"
            />
            <span className="text-xl font-bold text-gray-900">Digitalis</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("услуги")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Услуги
            </button>
            <button
              onClick={() => scrollToSection("резултати")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Резултати
            </button>
            <button
              onClick={() => scrollToSection("цени")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Цени
            </button>
            <button
              onClick={() => scrollToSection("тим")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              Тим
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-gray-600 hover:text-primary transition-colors"
            >
              ЧП
            </button>
            <Button
              onClick={() => scrollToSection("контакт")}
              className="bg-primary text-white hover:bg-secondary"
            >
              Контакт
            </Button>
          </div>

          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("услуги")}
                className="text-gray-600 hover:text-primary transition-colors text-left"
              >
                Услуги
              </button>
              <button
                onClick={() => scrollToSection("резултати")}
                className="text-gray-600 hover:text-primary transition-colors text-left"
              >
                Резултати
              </button>
              <button
                onClick={() => scrollToSection("цени")}
                className="text-gray-600 hover:text-primary transition-colors text-left"
              >
                Цени
              </button>
              <button
                onClick={() => scrollToSection("тим")}
                className="text-gray-600 hover:text-primary transition-colors text-left"
              >
                Тим
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-gray-600 hover:text-primary transition-colors text-left"
              >
                ЧП
              </button>
              <Button
                onClick={() => scrollToSection("контакт")}
                className="bg-primary text-white hover:bg-secondary w-fit"
              >
                Контакт
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
