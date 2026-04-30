import { MapPin, Twitter, Facebook, Youtube, Instagram } from 'lucide-react';

const NikeFooter = () => {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
              Find a Store
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Become a Member
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Sign Up for Email
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Send Us Feedback
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Student Discounts
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 - Get Help */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
              Get Help
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Order Status
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Delivery
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Payment Options
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Contact Us On Nike.com Inquiries
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Contact Us On All Other Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - About Nike */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider mb-4 md:mb-6">
              About Nike
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  News
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Investors
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-xs md:text-sm transition-colors">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Social Icons */}
          <div className="lg:flex lg:justify-end">
            <div className="flex gap-3 md:gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Left Side - Location and Copyright */}
            <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} />
                <span className="text-xs">Pakistan</span>
              </div>
              <p className="text-xs text-gray-400">
                © 2026 Nike, Inc. All Rights Reserved
              </p>
            </div>

            {/* Right Side - Legal Links */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">
                Guides
              </a>
              <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">
                Terms of Sale
              </a>
              <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">
                Terms of Use
              </a>
              <a href="#" className="text-xs text-gray-400 hover:text-white transition-colors">
                Nike Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default NikeFooter;