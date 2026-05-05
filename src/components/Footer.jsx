import { Link } from 'react-router-dom'
import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <span className="block text-white font-bold text-lg leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>Shubheksha</span>
                <span className="block text-gray-400 text-xs tracking-widest uppercase">Foundation</span>
              </div>
            </div>
            <p className="text-accent-400 font-semibold italic text-lg mb-3">"Small Steps, Big Change"</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Dedicated to empowering communities through education, awareness, and social support across Uttar Pradesh.
            </p>
            {/* Social Links */}
            <div className="flex gap-3 mt-5">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Work', path: '/our-work' },
                { name: 'Get Involved', path: '/get-involved' },
                { name: 'Contact', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full group-hover:scale-125 transition-transform"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Programs */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 uppercase tracking-wider">Our Programs</h4>
            <ul className="space-y-3">
              {['Education & Literacy', 'Women Empowerment', 'Health Awareness', 'Environment', 'Social Welfare', 'Skill Development'].map(item => (
                <li key={item}>
                  <Link to="/our-work" className="text-gray-400 hover:text-primary-400 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-accent-500 rounded-full group-hover:scale-125 transition-transform"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:8318706024" className="flex items-start gap-3 text-gray-400 hover:text-primary-400 transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 text-primary-500 shrink-0" />
                  <div>
                    <p className="text-sm">+91 8318706024</p>
                    <p className="text-sm">+91 7355151599</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:shubhekshafoundation1426@gmail.com" className="flex items-start gap-3 text-gray-400 hover:text-primary-400 transition-colors group">
                  <Mail className="w-4 h-4 mt-0.5 text-primary-500 shrink-0" />
                  <span className="text-sm break-all">shubhekshafoundation1426@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary-500 shrink-0" />
                  <span className="text-sm">Jhansi, Uttar Pradesh, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Shubheksha Foundation. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for a better tomorrow
          </p>
        </div>
      </div>
    </footer>
  )
}
