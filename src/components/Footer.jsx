import { Heart, Mail, Phone, MapPin, Github, Facebook } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-lg">
                MA
              </div>
              <span className="text-xl sm:text-2xl font-bold text-gradient">Mary Anne Q. Ampo</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Full Stack Developer & UI/UX Designer passionate about creating innovative web solutions. 
              Dean's Lister Ranked #1 at MOIST.
            </p>
            <div className="flex items-center gap-2 text-gray-400">
              <span>Made with</span>
              <Heart size={16} className="text-primary fill-current animate-pulse" />
              <span>by Mary Anne Q. Ampo</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors duration-300 flex items-center gap-2"
                  >
                    <div className="w-1 h-1 rounded-full bg-primary"></div>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="tel:09926496095" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone size={18} />
                  <span>09926496095</span>
                </a>
              </li>
              <li>
                <a href="mailto:ampomary01@gmail.com" className="flex items-center gap-3 hover:text-primary transition-colors break-all">
                  <Mail size={18} />
                  <span>ampomary01@gmail.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="flex-shrink-0 mt-1" />
                <span>Sugbongcogon, Misamis Oriental</span>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-4">Connect With Me</h4>
              <div className="flex gap-3">
                <a
                  href="https://github.com/MaryAnneAmpo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
                  title="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.facebook.com/neza.batistil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 rounded-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-110"
                  title="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="mailto:ampomary01@gmail.com"
                  className="p-3 bg-white/10 rounded-lg hover:bg-primary transition-all duration-300 transform hover:scale-110"
                  title="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Mary Anne Q. Ampo. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Built with React.js & Tailwind CSS</span>
              <span className="hidden md:inline">•</span>
              <span>Deployed on Vercel</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
