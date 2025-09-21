export default function TemplateName({ personalInfo, projects, skills }) {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <img 
              src={personalInfo.image} 
              alt={personalInfo.name}
              className="h-24 w-24 rounded-full object-cover border-4 border-gray-200"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center hidden">
              <span className="text-2xl">👤</span>
            </div>
          </div>
          <h1 className="text-4xl font-light text-gray-800">{personalInfo.name}</h1>
          <p className="text-lg text-gray-600 mt-2">{personalInfo.title}</p>
        </header>
        
        <div className="border-t border-gray-200 pt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">About</h2>
          <p className="text-gray-600 leading-relaxed">{personalInfo.bio}</p>
        </div>
        
        <div className="border-t border-gray-200 pt-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 px-4 py-2 rounded">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Featured Projects</h2>
          <div className="space-y-6">
            {projects.map(project => (
              <div key={project.id} className="border-l-4 border-gray-300 pl-4">
                <h3 className="font-semibold text-lg text-gray-800">{project.title}</h3>
                <p className="text-gray-600 mt-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.link} className="inline-block mt-3 text-gray-600 text-sm hover:underline">
                  View project
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact Me</h2>
          <div className="flex flex-wrap gap-6">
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