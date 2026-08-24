import React, { useState } from 'react';
import { Sparkles, MapPin, Mail, Phone, Shield, ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 text-gray-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Atelier Concierge Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          <div className="lg:col-span-6">
            <span className="font-cinzel text-2xl sm:text-3xl font-bold tracking-[0.25em] text-white block mb-2">
              LUMIÈRE
            </span>
            <p className="font-cormorant text-xl text-[#DFC283] italic mb-4">
              "L’art de la haute couture, réinventé pour le monde contemporain."
            </p>
            <p className="text-xs text-gray-400 max-w-md leading-relaxed">
              Founded on the belief that clothing is personal architecture. Each garment is meticulously hand-cut, 
              individually canvased, and tailored in limited edition drops from our Parisian and Milanese workshops.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold block mb-2">
              LUMIÈRE PRIVATE CIRCLE & ATELIER DROPS
            </span>
            <p className="text-xs text-gray-300 mb-4">
              Receive private invitations to seasonal Couture Week previews and bespoke fabric releases.
            </p>

            {isSubscribed ? (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Merci. You have been granted priority access to the Autumn Lookbook.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your private email address..."
                  className="w-full px-5 py-3 rounded-full bg-[#141414] border border-white/10 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-[#C5A059] font-sans"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B38E46] text-black text-xs font-bold tracking-wider uppercase hover:brightness-110 transition-all whitespace-nowrap shadow-lg shadow-[#C5A059]/20"
                >
                  Join Circle
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Mid Atelier Boutiques & Services */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/10 text-xs">
          
          <div>
            <span className="font-cinzel text-sm font-bold text-white uppercase tracking-wider block mb-4">
              Flagship Ateliers
            </span>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-1.5 hover:text-[#DFC283] transition-colors">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Paris • 14 Rue du Faubourg</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-[#DFC283] transition-colors">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Milan • Via Montenapoleone 8</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-[#DFC283] transition-colors">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Tokyo • Ginza 6-Chome</span>
              </li>
              <li className="flex items-center gap-1.5 hover:text-[#DFC283] transition-colors">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>New York • 780 Madison Avenue</span>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-cinzel text-sm font-bold text-white uppercase tracking-wider block mb-4">
              Bespoke Services
            </span>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer transition-colors">Made-to-Measure Commissions</li>
              <li className="hover:text-white cursor-pointer transition-colors">Private Virtual AI Stylist</li>
              <li className="hover:text-white cursor-pointer transition-colors">Monogramming & Crest Embroidery</li>
              <li className="hover:text-white cursor-pointer transition-colors">Fabric Archive Consultation</li>
            </ul>
          </div>

          <div>
            <span className="font-cinzel text-sm font-bold text-white uppercase tracking-wider block mb-4">
              Client Care
            </span>
            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer transition-colors">Complimentary Global Courier</li>
              <li className="hover:text-white cursor-pointer transition-colors">Lifetime Alterations Privilege</li>
              <li className="hover:text-white cursor-pointer transition-colors">Garment Preservation & Care</li>
              <li className="hover:text-white cursor-pointer transition-colors">Carbon-Neutral Delivery Charter</li>
            </ul>
          </div>

          <div>
            <span className="font-cinzel text-sm font-bold text-white uppercase tracking-wider block mb-4">
              Sustainability & Origin
            </span>
            <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
              100% of our silk and cashmere is sourced from regenerative family-owned estates with zero hazardous chemical treatments.
            </p>
            <span className="px-2.5 py-1 rounded bg-[#141414] text-[#DFC283] text-[10px] font-mono border border-white/10">
              GOTS & OEKO-TEX® CERTIFIED
            </span>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500 font-mono">
          <span>© 2026 LUMIÈRE ATELIER PARIS. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-300 cursor-pointer">PRIVACY POLICY</span>
            <span className="hover:text-gray-300 cursor-pointer">TERMS OF COMMISSION</span>
            <span className="hover:text-gray-300 cursor-pointer">PARIS FASHION SYNDICAT</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
