import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, Download, Send, Sparkles, Star, Github, Facebook, Linkedin } from 'lucide-react'

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0)
  const roles = [
    'Full Stack Developer',
    'UI/UX Designer',
    'Database Administrator',
    'Web Developer'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float animation-delay-400"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float animation-delay-600"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-6 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg">
              <Sparkles className="text-primary animate-pulse" size={20} />
              <span className="text-sm font-semibold text-gray-700">Dean's Lister - Ranked 1</span>
              <Star className="text-accent" size={16} fill="currentColor" />
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-gray-900 block mb-2">Hi, I'm</span>
              <span className="text-gradient block">Mary Anne Q. Ampo</span>
            </h1>

            {/* Dynamic Role */}
            <div className="h-16 sm:h-20 flex items-center justify-center lg:justify-start">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700 text-center lg:text-left animate-pulse">
                {roles[currentRole]}
              </h2>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Passionate Full Stack Developer and UI/UX Designer with expertise in creating 
              innovative web solutions. Dean's Lister Ranked #1 at MOIST with a proven track record 
              of delivering exceptional projects.
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-xs sm:text-sm">
              <a href="tel:09926496095" className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-lg hover:shadow-lg hover:bg-white transition-all duration-300 group">
                <Phone size={16} className="text-primary group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-gray-700 font-medium">09926496095</span>
              </a>
              <a href="mailto:ampomary01@gmail.com" className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-lg hover:shadow-lg hover:bg-white transition-all duration-300 group">
                <Mail size={16} className="text-secondary group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-gray-700 font-medium break-all">ampomary01@gmail.com</span>
              </a>
              <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-lg">
                <MapPin size={16} className="text-accent flex-shrink-0" />
                <span className="text-gray-700 font-medium">Sugbongcogon, Misamis Oriental</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
              <a
                href="https://github.com/MaryAnneAmpo"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg group"
                title="GitHub - MaryAnneAmpo"
                aria-label="Visit my GitHub profile"
              >
                <Github size={20} className="text-gray-700 group-hover:text-white transition-colors" />
              </a>
              <a
                href="https://www.facebook.com/neza.batistil"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg group"
                title="Facebook - Mary Anne Q. Ampo"
                aria-label="Visit my Facebook profile"
              >
                <Facebook size={20} className="text-gray-700 group-hover:text-white transition-colors" />
              </a>
              <a
                href="mailto:ampomary01@gmail.com"
                className="p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg group"
                title="Email - ampomary01@gmail.com"
                aria-label="Send me an email"
              >
                <Mail size={20} className="text-gray-700 group-hover:text-white transition-colors" />
              </a>
              <a
                href="tel:09926496095"
                className="p-3 sm:p-4 bg-white/80 backdrop-blur-sm rounded-full hover:bg-green-500 hover:text-white transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg group"
                title="Phone - 09926496095"
                aria-label="Call me"
              >
                <Phone size={20} className="text-gray-700 group-hover:text-white transition-colors" />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col xs:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-4 w-full xs:w-auto">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold shadow-lg hover:shadow-glow transform hover:scale-105 active:scale-95 transition-all duration-300 text-sm sm:text-base"
              >
                <Send size={18} className="sm:w-5 sm:h-5" />
                <span>Get In Touch</span>
              </a>
              <a
                href="#projects"
                className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white text-gray-700 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300 text-sm sm:text-base"
              >
                <Download size={18} className="sm:w-5 sm:h-5" />
                <span>View Projects</span>
              </a>
            </div>
          </div>

          {/* Right Content - Photo */}
          <div className="flex justify-center lg:justify-end animate-slide-up animation-delay-200 mt-8 lg:mt-0">
            <div className="relative group">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-75 blur-2xl group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Photo Container */}
              <div className="relative w-64 h-64 xs:w-72 xs:h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse"></div>
                <div className="absolute inset-2 bg-white rounded-full overflow-hidden shadow-2xl">
                  <img
                    src="/profile.png"
                    alt="Mary Anne Q. Ampo - Full Stack Developer"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="eager"
                  />
                </div>
                
                {/* Floating Badges */}
                <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl animate-bounce-slow">
                  <Star className="text-accent" size={24} fill="currentColor" />
                </div>
                <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 bg-white rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl animate-bounce-slow animation-delay-400">
                  <Sparkles className="text-primary" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <a href="#about" className="flex flex-col items-center gap-2 text-gray-600 hover:text-primary transition-colors">
            <span className="text-sm font-medium">Scroll Down</span>
            <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
              <div className="w-1 h-3 bg-current rounded-full animate-bounce"></div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
