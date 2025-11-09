import { Heart, Palette, Code2, Lightbulb } from 'lucide-react'

const About = () => {
  const interests = [
    {
      icon: Palette,
      title: 'Graphic Design',
      description: 'Adobe Photoshop & multimedia design'
    },
    {
      icon: Code2,
      title: 'Web Development',
      description: 'Full-stack web & mobile applications'
    },
    {
      icon: Lightbulb,
      title: 'UI/UX Design',
      description: 'User-centered design & prototyping'
    },
    {
      icon: Heart,
      title: 'Visual Storytelling',
      description: 'Creating engaging digital experiences'
    }
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Passionate developer with a love for creating beautiful and functional web experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-slide-up">
            <div className="bg-glass rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Who I Am</h3>
              <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                <p>
                  I'm <span className="font-semibold text-primary">Mary Anne Q. Ampo</span>, a dedicated 
                  Full Stack Developer and UI/UX Designer currently pursuing my Bachelor of Science in 
                  Information Technology at Misamis Oriental Institute of Science and Technology (MOIST).
                </p>
                <p>
                  As a <span className="font-semibold text-secondary">Dean's Lister ranked #1</span> for 
                  both my 2nd and 3rd year, I've consistently demonstrated excellence in academics while 
                  developing practical skills in web development, database management, and graphic design.
                </p>
                <p>
                  I specialize in creating innovative web solutions using modern technologies like 
                  <span className="font-semibold text-accent"> React.js, PHP, MySQL, MongoDB</span>, and various 
                  design tools including <span className="font-semibold text-primary">Adobe Photoshop and Figma</span>. 
                  My passion lies in building user-friendly applications that solve real-world problems.
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-glass rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                <div className="text-3xl font-bold text-gradient">3+</div>
                <div className="text-sm text-gray-600 mt-1">Years Experience</div>
              </div>
              <div className="bg-glass rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                <div className="text-3xl font-bold text-gradient">4+</div>
                <div className="text-sm text-gray-600 mt-1">Projects</div>
              </div>
              <div className="bg-glass rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                <div className="text-3xl font-bold text-gradient">6+</div>
                <div className="text-sm text-gray-600 mt-1">Certificates</div>
              </div>
            </div>
          </div>

          {/* Right Content - Interests */}
          <div className="space-y-4 animate-slide-up animation-delay-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">My Interests</h3>
            {interests.map((interest, index) => {
              const Icon = interest.icon
              return (
                <div
                  key={index}
                  className="bg-glass rounded-2xl p-6 hover:shadow-glow transform hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-r from-primary to-secondary rounded-xl text-white">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{interest.title}</h4>
                      <p className="text-gray-600 text-sm">{interest.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
