import { Code2, Database, Palette, Globe, Languages, Heart } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code2,
      gradient: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'Bootstrap', level: 88 },
        { name: 'React.js', level: 80 }
      ]
    },
    {
      title: 'Backend Development',
      icon: Database,
      gradient: 'from-primary to-secondary',
      skills: [
        { name: 'PHP', level: 90 },
        { name: 'MySQL', level: 88 },
        { name: 'MongoDB', level: 75 },
        { name: 'Server Management', level: 82 }
      ]
    },
    {
      title: 'Design & Multimedia',
      icon: Palette,
      gradient: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Adobe Photoshop', level: 92 },
        { name: 'Figma', level: 85 },
        { name: 'UI/UX Design', level: 88 },
        { name: 'Video Production', level: 80 }
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: Globe,
      gradient: 'from-green-500 to-teal-500',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'VS Code', level: 90 },
        { name: 'Microsoft Office', level: 95 },
        { name: 'Troubleshooting', level: 88 }
      ]
    }
  ]

  const languages = [
    { name: 'English', level: 'Proficient', flag: '🇺🇸' },
    { name: 'Filipino', level: 'Native', flag: '🇵🇭' }
  ]

  const interests = [
    'Graphic & Multimedia Design',
    'Web & Mobile Development',
    'UI/UX & Visual Storytelling',
    'Exploring New Technologies',
    'Design Trends'
  ]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My technical skills and professional competencies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className="bg-glass rounded-3xl p-8 shadow-xl hover:shadow-glow transform hover:-translate-y-2 transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 bg-gradient-to-r ${category.gradient} rounded-xl text-white`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                        <span className="text-sm font-semibold text-primary">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${category.gradient} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Languages & Interests */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Languages */}
          <div className="bg-glass rounded-3xl p-8 shadow-xl animate-slide-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl text-white">
                <Languages size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Languages</h3>
            </div>
            <div className="space-y-4">
              {languages.map((lang, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{lang.flag}</span>
                    <span className="font-semibold text-gray-900">{lang.name}</span>
                  </div>
                  <span className="px-3 py-1 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary rounded-full text-sm font-semibold">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className="bg-glass rounded-3xl p-8 shadow-xl animate-slide-up animation-delay-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl text-white">
                <Heart size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Interests</h3>
            </div>
            <div className="space-y-3">
              {interests.map((interest, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white/50 rounded-xl hover:bg-white/80 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
                  <span className="text-gray-700">{interest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
