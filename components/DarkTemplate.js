export default function DarkTemplate({ personalInfo, projects, skills }) {
  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto bg-gray-800 rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 to-blue-900 p-8">
          <div className="text-center">
            <img 
              src={personalInfo.image} 
              alt={personalInfo.name}
              className="h-32 w-32 mx-auto rounded-full object-cover border-4 border-purple-500/30"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="h-32 w-32 mx-auto rounded-full bg-purple-500/20 flex items-center justify-center hidden">
              <span className="text-4xl">🌙</span>
            </div>
            <h1 className="text-3xl font-bold text-white mt-4">{personalInfo.name}</h1>
            <p className="text-purple-200 mt-2">{personalInfo.title}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* About */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">About Me</h2>
            <p className="text-gray-300 leading-relaxed">{personalInfo.bio}</p>
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-purple-600 text-white px-4 py-2 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-4">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map(project => (
                <div key={project.id} className="bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="text-gray-300 mt-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="bg-purple-500 text-white px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-block mt-3 text-purple-300 hover:text-purple-100">
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Contact Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center text-gray-300 hover:text-white">
                <span className="mr-3">📧</span> {personalInfo.email}
              </a>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-300 hover:text-white">
                <span className="mr-3">💼</span> LinkedIn
              </a>
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-300 hover:text-white">
                <span className="mr-3">🐱</span> GitHub
              </a>
              <a href={`https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-300 hover:text-white">
                <span className="mr-3">🌐</span> Website
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}