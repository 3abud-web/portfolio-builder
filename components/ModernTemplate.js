export default function TemplateName({ personalInfo, projects, skills }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:flex-shrink-0 bg-gradient-to-r from-blue-500 to-indigo-600 p-8 text-white md:w-1/3">
            <div className="text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <img 
                  src={personalInfo.image} 
                  alt={personalInfo.name}
                  className="h-32 w-32 rounded-full object-cover border-4 border-white/20"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="h-32 w-32 rounded-full bg-white/20 flex items-center justify-center hidden">
                  <span className="text-4xl">👤</span>
                </div>
              </div>
              <h1 className="text-2xl font-bold mt-4">{personalInfo.name}</h1>
              <p className="mt-2 text-blue-100">{personalInfo.title}</p>
            </div>
          </div>
          <div className="p-8 md:w-2/3">
            <h2 className="text-xl font-semibold text-gray-800">About Me</h2>
            <p className="mt-4 text-gray-600">{personalInfo.bio}</p>
            
            <h2 className="text-xl font-semibold text-gray-800 mt-6">Skills</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div className="p-8 border-t">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map(project => (
              <div key={project.id} className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-lg text-gray-800">{project.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.link} className="inline-block mt-3 text-blue-600 text-sm hover:underline">
                  View Project →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="p-8 border-t bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact Me</h2>
          <div className="flex flex-wrap gap-4">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center text-gray-600 hover:text-blue-600">
              <span className="mr-2">📧</span> Email
            </a>
            <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-600">
              <span className="mr-2">💼</span> LinkedIn
            </a>
            <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-600">
              <span className="mr-2">🐱</span> GitHub
            </a>
            <a href={`https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-600 hover:text-blue-600">
              <span className="mr-2">🌐</span> Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}