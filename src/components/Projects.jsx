import { ExternalLink, Github, Users, Database, Layout, ShoppingCart } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'MOIST Alumni Online Tracking System',
      role: 'Project Leader',
      description: 'A comprehensive web-based system for managing alumni records and profiles with integrated admin dashboard.',
      features: [
        'Alumni registration and profile management',
        'Admin dashboard for records management',
        'Interactive reporting system',
        'Real-time data updates'
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      icon: Users,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Librewry Bistro POS System',
      role: 'Project Leader',
      description: 'Point of sale system designed for efficient transaction handling, order management, and sales tracking.',
      features: [
        'Transaction processing',
        'Inventory management',
        'Daily sales reporting',
        'User authentication system'
      ],
      technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      icon: ShoppingCart,
      gradient: 'from-primary to-secondary'
    },
    {
      title: 'Librewry Bistro Menu',
      role: 'Project Leader',
      description: 'Modern digital menu system with intuitive UI/UX design prototyped in Figma for enhanced user experience.',
      features: [
        'Interactive menu display',
        'Order management',
        'Modern UI/UX design',
        'Mobile-responsive interface'
      ],
      technologies: ['Figma', 'HTML', 'CSS', 'JavaScript'],
      icon: Layout,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Personal Portfolio Website',
      role: 'Developer',
      description: 'Responsive portfolio showcasing skills, projects, and contact information with optimized mobile view.',
      features: [
        'Responsive design',
        'Project showcase',
        'Contact form',
        'Mobile optimization'
      ],
      technologies: ['Bootstrap', 'CSS', 'HTML', 'JavaScript'],
      icon: Database,
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-white/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Showcasing my work and accomplishments
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <div
                key={index}
                className="bg-glass rounded-3xl overflow-hidden shadow-xl hover:shadow-glow transform hover:-translate-y-2 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Header */}
                <div className={`bg-gradient-to-r ${project.gradient} p-6 text-white`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                      <Icon size={32} />
                    </div>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                      {project.role}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-white/90 text-sm">{project.description}</p>
                </div>

                {/* Project Body */}
                <div className="p-6">
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary rounded-full text-xs font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <a
                      href="https://github.com/MaryAnneAmpo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                    >
                      <ExternalLink size={18} />
                      <span>View Demo</span>
                    </a>
                    <a
                      href="https://github.com/MaryAnneAmpo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transform hover:scale-105 transition-all duration-300"
                    >
                      <Github size={18} />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
