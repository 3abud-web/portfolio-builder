export default function TemplateName({ personalInfo, projects, skills }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 p-8">
      <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <div className="text-center">
            <img 
              src={personalInfo.image} 
              alt={personalInfo.name}
              className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-white/30"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6 hidden">
              <span className="text-3xl text-white">✨</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800">{personalInfo.name}</h1>
            <p className="text-lg text-pink-600 mt-2">{personalInfo.title}</p>
          </div>
          
          <div className="mt-8 bg-white/80 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">About Me</h2>
            <p className="text-gray-600">{personalInfo.bio}</p>
          </div>
          
          <div className="mt-6 bg-white/80 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {skills.map((skill, index) => (
                <span key={index} className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-4 py-2 rounded-full text-center">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-white/80 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Featured Projects</h2>
            <div className="space-y-4">
              {projects.map(project => (
                <div key={project.id} className="border-l-4 border-pink-400 pl-4 py-2">
                  <h3 className="font-semibold text-lg text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-block mt-2 text-pink-600 text-sm hover:underline">
                    View Project →
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 bg-white/80 rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact Me</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center text-gray-600 hover:text-pink-600">
                <span className="mr-2">📧</span> {personalInfo.email}
              </a>
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-pink-600">
                <span className="mr-2">💼</span> LinkedIn
              </a>
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-pink-600">
                <span className="mr-2">🐱</span> GitHub
              </a>
              <a href={`https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-pink-600">
                <span className="mr-2">🌐</span> Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}