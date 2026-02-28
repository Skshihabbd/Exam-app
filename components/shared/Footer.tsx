import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaGlobe, FaShieldAlt } from 'react-icons/fa';
import { AiOutlineCopyright } from 'react-icons/ai';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Line 1: Brand & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-gray-50">
          <div className="flex flex-col items-center md:items-start gap-1">
            <h2 className="text-2xl font-black tracking-tighter text-gray-900">
              Infinity<span className="text-red-600">Loop</span>
            </h2>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
              <FaGlobe className="w-3 h-3 text-red-600" />
              Empowering Minds Globally
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-white hover:bg-[#1877F2] transition-all duration-300 shadow-sm">
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-white hover:bg-[#E4405F] transition-all duration-300 shadow-sm">
              <FaInstagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-white hover:bg-black transition-all duration-300 shadow-sm">
              <FaTwitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:text-white hover:bg-[#CD201F] transition-all duration-300 shadow-sm">
              <FaYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Line 2: Copyright & Meta */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex items-center gap-6 text-gray-400">
            <span className="flex items-center gap-1.5">
              <FaShieldAlt className="w-3 h-3 text-blue-600" /> Secure SSL
            </span>
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
          </div>

          <div className="text-gray-300 flex items-center gap-1 font-medium">
            <AiOutlineCopyright className="w-3.5 h-3.5" /> 2026 YourAcademy. Built for Excellence.
          </div>
        </div>

      </div>
    </footer>
  );
}