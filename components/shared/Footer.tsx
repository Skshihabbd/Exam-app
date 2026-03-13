/* eslint-disable @next/next/no-img-element */
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaWhatsapp, FaGlobe } from 'react-icons/fa';
import { ShieldCheck, Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t-8 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-gray-800">
          
          {/* Column 1: Branding & Intro */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black tracking-tighter">
              Infinity<span className="text-red-600">Loop</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              বিসিএস, সরকারি চাকরি এবং একাডেমিক প্রস্তুতির এক বিশ্বস্ত নাম। আমরা প্রযুক্তি ও শিক্ষার সমন্বয়ে আপনার ক্যারিয়ার গড়তে প্রতিশ্রুতিবদ্ধ।
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-900 border border-gray-800 hover:bg-red-600 hover:border-red-600 transition-all duration-300">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-900 border border-gray-800 hover:bg-red-600 hover:border-red-600 transition-all duration-300">
                <FaLinkedinIn size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-900 border border-gray-800 hover:bg-red-600 hover:border-red-600 transition-all duration-300">
                <FaYoutube size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-900 border border-gray-800 hover:bg-red-600 hover:border-red-600 transition-all duration-300">
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Preparation Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-red-600 pl-3">Preparation</h3>
            <ul className="space-y-3 text-sm font-bold text-gray-400">
              <li><Link href="/" className="hover:text-red-600 transition-colors flex items-center gap-2 tracking-tight">BCS Question Bank <ExternalLink size={14}/></Link></li>
              <li><Link href="/" className="hover:text-red-600 transition-colors flex items-center gap-2 tracking-tight">Govt Job Solutions <ExternalLink size={14}/></Link></li>
              <li><Link href="/" className="hover:text-red-600 transition-colors flex items-center gap-2 tracking-tight">Academic Notes (9-12) <ExternalLink size={14}/></Link></li>
              <li><Link href="/" className="hover:text-red-600 transition-colors flex items-center gap-2 tracking-tight">Admission Circulars <ExternalLink size={14}/></Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-red-600 pl-3">Quick Links</h3>
            <ul className="space-y-3 text-sm font-bold text-gray-400">
              <li><Link href="/about" className="hover:text-red-600 transition-colors">Our Story</Link></li>
              <li><Link href="/ebooks" className="hover:text-red-600 transition-colors">E-Book Store</Link></li>
              <li><Link href="/login" className="hover:text-red-600 transition-colors">Join as Student</Link></li>
              <li><Link href="/" className="hover:text-red-600 transition-colors">Career Guidelines</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Trust */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase tracking-widest border-l-4 border-red-600 pl-3">Contact Us</h3>
            <div className="space-y-4 text-sm font-bold text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="text-red-600 shrink-0" size={20} />
                <span>Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-red-600 shrink-0" size={20} />
                <span>+880 1XXX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-red-600 shrink-0" size={20} />
                <span>support@infinityloop.com</span>
              </div>
              <div className="pt-4">
                <div className="bg-gray-900 p-4 border border-gray-800 flex items-center gap-3">
                  <ShieldCheck className="text-green-500" size={24} />
                  <div>
                    <p className="text-white text-[10px] uppercase font-black">Secure Platform</p>
                    <p className="text-[9px] text-gray-500">SSL ENCRYPTED SYSTEM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Secondary Links */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-500">
            © {currentYear} <span className="text-white">Infinity Loop</span>. All Rights Reserved.
          </p>
          
          <div className="flex items-center gap-8 text-[11px] font-black uppercase tracking-widest text-gray-500">
            <Link href="/" className="hover:text-red-600 transition-colors">Privacy</Link>
            <Link href="/" className="hover:text-red-600 transition-colors">Terms</Link>
            <Link href="/" className="hover:text-red-600 transition-colors">Refund</Link>
            <div className="hidden md:flex items-center gap-2 border-l border-gray-800 pl-8">
              <FaGlobe className="text-red-600" />
              <span className="text-white">Bangla / EN</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}