import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    "Collections": [
      "Men's Ready-to-Wear",
      "Women's Ready-to-Wear",
      "Accessories",
      "Casa Collection",
      "Gift Cards"
    ],
    "Services": [
      "Personal Shopping",
      "Alterations",
      "Care Instructions",
      "Repair Service",
      "Size Guide"
    ],
    "Company": [
      "About Us",
      "Careers",
      "Press",
      "Sustainability",
      "Contact"
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#" },
    { icon: <Instagram className="w-5 h-5" />, href: "#" },
    { icon: <Twitter className="w-5 h-5" />, href: "#" },
    { icon: <Youtube className="w-5 h-5" />, href: "#" }
  ];

  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold mb-4 tracking-wide">
              LORO PIANA
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed mb-6">
              Exceptional quality and timeless elegance. Discover the world's 
              finest cashmere and luxury textiles crafted with century-old expertise.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center text-stone-300 hover:bg-stone-700 hover:text-white transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-lg font-medium mb-4 tracking-wide">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-stone-300 hover:text-white transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="border-t border-stone-800 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-stone-400" />
              <div>
                <p className="text-sm font-medium">Flagship Store</p>
                <p className="text-stone-300 text-sm">Via Montenapoleone 27, Milan</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-stone-400" />
              <div>
                <p className="text-sm font-medium">Customer Service</p>
                <p className="text-stone-300 text-sm">+39 02 777 0991</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-stone-400" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-stone-300 text-sm">info@loropiana.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-stone-400 text-sm mb-4 md:mb-0">
            <p>&copy; 2024 Loro Piana. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap gap-6 text-stone-400 text-sm">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Cookies
            </a>
            <span className="text-stone-600">
              Project Lead: Bolt Assistant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;