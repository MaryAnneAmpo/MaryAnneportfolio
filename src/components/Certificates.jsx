import { Award, Clock, CheckCircle } from 'lucide-react'

const Certificates = () => {
  const certificates = [
    {
      title: 'Windows Server 2012 Training',
      issuer: 'ltfreetraining',
      duration: '9 hours and 24 minutes',
      type: 'Completion',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Dean\'s Lister Recognition',
      issuer: 'MOIST',
      duration: '2nd Year, 3rd Year',
      type: 'Recognition',
      color: 'from-primary to-secondary'
    },
    {
      title: 'Active Directory Training',
      issuer: 'ltfreetraining',
      duration: '14 hours and 51 minutes',
      type: 'Completion',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Microsoft Active Directory Objects',
      issuer: 'Microsoft',
      duration: 'Create and Manage AD Objects',
      type: 'Completion',
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'TOPCIT - Test of Practical Competency in IT',
      issuer: 'TOPCIT Organization',
      duration: 'Taken three times (2024-2025)',
      type: 'Participation',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'MongoDB Database Training',
      issuer: 'MongoDB University',
      duration: '11 hours',
      type: 'Completion',
      color: 'from-emerald-500 to-green-500'
    }
  ]

  return (
    <section id="certificates" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Certificates & Awards</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional certifications and academic recognitions
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-glass rounded-3xl p-6 shadow-xl hover:shadow-glow transform hover:-translate-y-2 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                <Award className="text-white" size={32} />
              </div>

              {/* Type Badge */}
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full text-xs font-semibold text-primary mb-3">
                <CheckCircle size={12} />
                <span>Certificate of {cert.type}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                {cert.title}
              </h3>

              {/* Issuer */}
              <p className="text-gray-600 font-medium mb-3">{cert.issuer}</p>

              {/* Duration */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock size={14} />
                <span>{cert.duration}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-glass rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-gradient mb-2">6+</div>
            <div className="text-gray-600">Certificates</div>
          </div>
          <div className="bg-glass rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-gradient mb-2">45+</div>
            <div className="text-gray-600">Training Hours</div>
          </div>
          <div className="bg-glass rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-gradient mb-2">2x</div>
            <div className="text-gray-600">Dean's Lister</div>
          </div>
          <div className="bg-glass rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-gradient mb-2">#1</div>
            <div className="text-gray-600">Class Rank</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certificates
