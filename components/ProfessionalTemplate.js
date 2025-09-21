export default function ProfessionalTemplate({ personalInfo, projects, skills }) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-900 text-white p-8">
          <div className="flex items-center">
            <img 
              src={personalInfo.image} 
              alt={personalInfo.name}
              className="h-24 w-24 rounded-full object-cover border-4 border-white/20"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <div className="h-24 w-24 rounded-full bg-white/20 flex items-center justify-center hidden">
              <span className="text-2xl">👔</span>
            </div>
            <div className="ml-6">
              <h1 className="text-3xl font-bold">{personalInfo.name}</h1>
              <p className="text-gray-300 mt-2">{personalInfo.title}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* About */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">About Me</h2>
            <p className="text-gray-600 leading-relaxed">{personalInfo.bio}</p>
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Skills</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {skills.map((skill, index) => (
                <div key={index} className="bg-gray-100 p-3 rounded-lg text-center">
                  <span className="text-gray-700 font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Featured Projects</h2>
            <div className="space-y-6">
              {projects.map(project => (
                <div key={project.id} className="border-l-4 border-gray-600 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 mt-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-block mt-3 text-blue-600 hover:underline">
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center text-gray-600 hover:text-blue-600">
                <span className="mr-3">📧</span> {personalInfo.email}
              </a>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-600">
                <span className="mr-3">💼</span> LinkedIn
              </a>
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-600">
                <span className="mr-3">🐱</span> GitHub
              </a>
              <a href={`https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-600">
                <span className="mr-3">🌐</span> Website
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}