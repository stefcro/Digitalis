import { Code } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import DigitalisLogo from "@/assets/Digitalis Logo.png";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <img
              src={DigitalisLogo}
              alt="Digitalis Logo"
              className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center"
            />
            <span className="text-xl font-bold">Digitalis</span>
          </div>

          <p className="text-gray-400 mb-6">
            Професионални веб-сајтови за вашиот бизнис - модерни, брзи,
            ефективни
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://www.facebook.com/profile.php?id=61573559005978"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <SiFacebook size={24} />
            </a>
            <a
              href="https://www.instagram.com/digitalisagencija/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <SiInstagram size={24} />
            </a>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500 text-sm">
              © 2024 Digitalis. Сите права задржани.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
