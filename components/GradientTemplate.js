export default function GradientTemplate({ personalInfo, projects, skills }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-400 to-blue-500 p-8 text-white text-center">
          <img 
            src={personalInfo.image} 
            alt={personalInfo.name}
            className="h-32 w-32 mx-auto rounded-full object-cover border-4 border-white/30"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="h-32 w-32 mx-auto rounded-full bg-white/30 flex items-center justify-center hidden">
            <span className="text-4xl">🌈</span>
          </div>
          <h1 className="text-4xl font-bold mt-4">{personalInfo.name}</h1>
          <p className="text-blue-100 text-lg mt-2">{personalInfo.title}</p>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* About */}
          <section className="mb-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">About Me</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{personalInfo.bio}</p>
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Skills</h2>
            <div className="flex justify-center flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span key={index} className="bg-gradient-to-r from-green-200 to-blue-200 text-gray-800 px-4 py-2 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map(project => (
                <div key={project.id} className="bg-white p-4 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 mt-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="bg-gradient-to-r from-green-100 to-blue-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-block mt-3 text-green-600 hover:text-green-700">
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Contact Me</h2>
            <div className="flex justify-center flex-wrap gap-6">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center text-gray-600 hover:text-green-600">
                <span className="mr-2">📧</span> Email
              </a>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-green-600">
                <span className="mr-2">💼</span> LinkedIn
              </a>
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-green-600">
                <span className="mr-2">🐱</span> GitHub
              </a>
              <a href={`https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-green-600">
                <span className="mr-2">🌐</span> Website
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}