import { Code } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Code className="text-white text-sm" size={16} />
            </div>
            <span className="text-xl font-bold">ДигиталДизајн</span>
          </div>
          
          <p className="text-gray-400 mb-6">
            Професионални веб-сајтови за вашиот бизнис - модерни, брзи, ефективни
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <SiFacebook size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <SiInstagram size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <SiLinkedin size={24} />
            </a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm">
              © 2024 ДигиталДизајн. Сите права задржани.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
