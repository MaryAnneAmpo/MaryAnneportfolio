import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react'

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Misamis Oriental Institute of Science and Technology',
      location: 'Sta. Cruz, Cogon, Balingasag, Misamis Oriental',
      period: '2022 - 2025',
      awards: [
        '2nd Year - Dean\'s Lister, Ranked 1',
        '3rd Year - Dean\'s Lister, Ranked 1'
      ],
      color: 'from-primary to-secondary'
    },
    {
      degree: 'Senior High School',
      school: 'Misamis Oriental Institute of Science and Technology',
      location: 'Sta. Cruz, Cogon, Balingasag, Misamis Oriental',
      period: '2020 - 2022',
      awards: ['Graduated - With Honor'],
      color: 'from-secondary to-accent'
    },
    {
      degree: 'Junior High School',
      school: 'Sugbongcogon National High School',
      location: 'Sugbongcogon, Misamis Oriental',
      period: '2016 - 2020',
      awards: ['Grade 7 - Grade 10: With Honor'],
      color: 'from-accent to-primary'
    },
    {
      degree: 'Elementary',
      school: 'Alicomohan Elementary School',
      location: 'Alicomohan, Sugbongcogon, Misamis Oriental',
      period: '2015 - 2016',
      awards: ['Graduated - 3rd Honorable Mention'],
      color: 'from-primary to-accent'
    }
  ]

  return (
    <section id="education" className="py-20 px-4 bg-white/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My academic journey and achievements
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent"></div>

          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg z-10"></div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:pl-16'} ml-16 md:ml-0`}>
                  <div className="bg-glass rounded-3xl p-8 shadow-xl hover:shadow-glow transform hover:-translate-y-2 transition-all duration-300 animate-slide-up">
                    {/* Period Badge */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${edu.color} text-white rounded-full text-sm font-semibold mb-4`}>
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>

                    {/* Degree */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>

                    {/* School */}
                    <div className="flex items-center gap-2 text-gray-700 mb-2 justify-start md:justify-end">
                      <GraduationCap size={20} className="text-primary" />
                      <span className="font-semibold">{edu.school}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-gray-600 mb-4 justify-start md:justify-end">
                      <MapPin size={16} className="text-secondary" />
                      <span className="text-sm">{edu.location}</span>
                    </div>

                    {/* Awards */}
                    <div className="space-y-2">
                      {edu.awards.map((award, i) => (
                        <div key={i} className="flex items-start gap-2 justify-start md:justify-end">
                          <Award size={16} className="text-accent mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{award}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
