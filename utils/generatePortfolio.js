export function generatePortfolioHTML(templateId, personalInfo, projects, skills) {
  const templateConfigs = {
    modern: {
      styles: `
        <style>
          body { font-family: 'Inter', sans-serif; background: linear-gradient(to bottom right, #f0f9ff, #e0f2fe); margin: 0; padding: 0; }
          .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
          .portfolio-card { background: white; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); overflow: hidden; }
          .header { background: linear-gradient(to right, #3b82f6, #6366f1); color: white; padding: 40px; }
          .profile-img { width: 150px; height: 150px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.3); object-fit: cover; }
          .section { padding: 30px; border-bottom: 1px solid #e5e7eb; }
          .skills { display: flex; flex-wrap: wrap; gap: 8px; }
          .skill-tag { background: #dbeafe; color: #1e40af; padding: 4px 12px; border-radius: 20px; font-size: 14px; }
          .project-card { background: #f8fafc; padding: 20px; border-radius: 12px; margin-bottom: 16px; }
          .contact-links { display: flex; flex-wrap: wrap; gap: 20px; }
          .contact-links a { color: #4b5563; text-decoration: none; display: flex; align-items: center; gap: 8px; }
          .contact-links a:hover { color: #3b82f6; }
        </style>
      `,
      template: (data) => `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${data.personalInfo.name} - Portfolio</title>
          <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
          ${data.styles}
        </head>
        <body>
          <div class="container">
            <div class="portfolio-card">
              <div class="header">
                <div style="display: flex; align-items: center; gap: 30px;">
                  <img src="${data.personalInfo.image}" alt="${data.personalInfo.name}" class="profile-img"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
                  <div style="display: none; width: 150px; height: 150px; border-radius: 50%; background: rgba(255,255,255,0.2); 
                    justify-content: center; align-items: center; font-size: 40px;">👤</div>
                  <div>
                    <h1 style="margin: 0; font-size: 2.5em;">${data.personalInfo.name}</h1>
                    <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 1.2em;">${data.personalInfo.title}</p>
                  </div>
                </div>
              </div>

              <div class="section">
                <h2>About Me</h2>
                <p>${data.personalInfo.bio}</p>
              </div>

              <div class="section">
                <h2>Skills</h2>
                <div class="skills">
                  ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
              </div>

              <div class="section">
                <h2>Featured Projects</h2>
                ${data.projects.map(project => `
                  <div class="project-card">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div style="margin: 15px 0;">
                      ${project.technologies.map(tech => `<span class="skill-tag">${tech}</span>`).join('')}
                    </div>
                    ${project.link !== '#' ? `<a href="${project.link}" style="color: #3b82f6; text-decoration: none;">View Project →</a>` : ''}
                  </div>
                `).join('')}
              </div>

              <div class="section" style="border-bottom: none;">
                <h2>Contact Me</h2>
                <div class="contact-links">
                  <a href="mailto:${data.personalInfo.email}">📧 ${data.personalInfo.email}</a>
                  <a href="https://${data.personalInfo.linkedin}" target="_blank">💼 LinkedIn</a>
                  <a href="https://${data.personalInfo.github}" target="_blank">🐱 GitHub</a>
                  <a href="https://${data.personalInfo.website}" target="_blank">🌐 Website</a>
                  ${data.personalInfo.phone ? `<a href="tel:${data.personalInfo.phone}">📞 ${data.personalInfo.phone}</a>` : ''}
                </div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    },
    minimal: {
      styles: `
        <style>
          body { font-family: 'Inter', sans-serif; background: #fff; color: #374151; line-height: 1.6; margin: 0; padding: 0; }
          .container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }
          .header { text-align: center; margin-bottom: 50px; }
          .profile-img { width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid #e5e7eb; }
          .section { margin-bottom: 40px; padding-bottom: 40px; border-bottom: 1px solid #e5e7eb; }
          .skills { display: flex; flex-wrap: wrap; gap: 10px; }
          .skill-tag { background: #f3f4f6; padding: 8px 16px; border-radius: 6px; }
          .project { margin-bottom: 30px; }
          .contact-links { display: flex; flex-wrap: wrap; gap: 20px; }
          .contact-links a { color: #4b5563; text-decoration: none; display: flex; align-items: center; gap: 8px; }
          .contact-links a:hover { color: #000; }
        </style>
      `,
      template: (data) => `...` // Similar structure for minimal template
    },
    creative: {
      styles: `
        <style>
          body { font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #8b5cf6, #ec4899); margin: 0; padding: 0; }
          .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
          .portfolio-card { background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); border-radius: 24px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
          .header { text-align: center; padding: 40px; background: linear-gradient(135deg, #7c3aed, #db2777); color: white; }
          .profile-img { width: 140px; height: 140px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.3); object-fit: cover; }
          .section { padding: 30px; }
          .skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }
          .skill-tag { background: linear-gradient(135deg, #ede9fe, #fce7f3); color: #7c3aed; padding: 10px; border-radius: 20px; text-align: center; }
          .project-card { background: rgba(255,255,255,0.8); padding: 20px; border-radius: 16px; margin-bottom: 20px; border-left: 4px solid #8b5cf6; }
          .contact-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
          .contact-links a { color: #6b7280; text-decoration: none; padding: 15px; background: rgba(255,255,255,0.8); border-radius: 12px; display: flex; align-items: center; gap: 10px; transition: all 0.3s; }
          .contact-links a:hover { background: #fff; color: #8b5cf6; transform: translateY(-2px); }
        </style>
      `,
      template: (data) => `...` // Similar structure for creative template
    }
  };

  const config = templateConfigs[templateId] || templateConfigs.modern;
  const html = config.template({
    personalInfo,
    projects,
    skills,
    styles: config.styles
  });

  return html;
}