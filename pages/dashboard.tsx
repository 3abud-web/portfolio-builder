'use client';
import { useState, useRef } from 'react';
import ModernTemplate from '../components/ModernTemplate';
import MinimalTemplate from '../components/MinimalTemplate';
import CreativeTemplate from '../components/CreativeTemplate';
import ProfessionalTemplate from '../components/ProfessionalTemplate';
import DarkTemplate from '../components/DarkTemplate';
import GradientTemplate from '../components/GradientTemplate';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export default function Dashboard() {
  const [personalInfo, setPersonalInfo] = useState({
    name: "John Doe",
    title: "Full Stack Developer",
    bio: "Passionate developer with expertise in modern web technologies.",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "johndoe.dev",
    linkedin: "linkedin.com/in/johndoe",
    github: "github.com/johndoe",
    image: "/api/placeholder/150/150"
  });

  const [skills, setSkills] = useState(["React", "Node.js", "TypeScript", "Python", "AWS"]);
  const [newSkill, setNewSkill] = useState("");

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB"],
      link: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      link: "#"
    }
  ]);

  const [showPersonalInfoForm, setShowPersonalInfoForm] = useState(false);
  const [showDesignForm, setShowDesignForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const fileInputRef = useRef(null);

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    technologies: "",
    link: ""
  });

  const templates = [
    { id: "modern", name: "Modern", component: ModernTemplate, preview: "bg-gradient-to-br from-blue-500 to-indigo-600" },
    { id: "minimal", name: "Minimal", component: MinimalTemplate, preview: "bg-gray-100" },
    { id: "creative", name: "Creative", component: CreativeTemplate, preview: "bg-gradient-to-r from-purple-400 to-pink-400" },
    { id: "professional", name: "Professional", component: ProfessionalTemplate, preview: "bg-gradient-to-r from-gray-600 to-gray-800" },
    { id: "dark", name: "Dark", component: DarkTemplate, preview: "bg-gradient-to-r from-gray-900 to-black" },
    { id: "gradient", name: "Gradient", component: GradientTemplate, preview: "bg-gradient-to-r from-green-400 to-blue-500" }
  ];

  const TemplateComponent = templates.find(t => t.id === selectedTemplate)?.component || ModernTemplate;

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const addProject = () => {
    if (newProject.title.trim() && newProject.description.trim()) {
      const project = {
        id: editingProject ? editingProject.id : Date.now(),
        title: newProject.title,
        description: newProject.description,
        technologies: newProject.technologies.split(',').map(t => t.trim()).filter(t => t),
        link: newProject.link
      };

      if (editingProject) {
        setProjects(projects.map(p => p.id === editingProject.id ? project : p));
      } else {
        setProjects([...projects, project]);
      }

      setNewProject({ title: "", description: "", technologies: "", link: "" });
      setEditingProject(null);
      setShowProjectForm(false);
    }
  };

  const editProject = (project) => {
    setNewProject({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(', '),
      link: project.link
    });
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const removeProject = (projectId) => {
    setProjects(projects.filter(p => p.id !== projectId));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPersonalInfo({...personalInfo, image: e.target.result});
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const generatePortfolioHTML = () => {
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
      .profile-img-container { position: relative; margin: 0 auto 20px; width: 120px; height: 120px; }
      .profile-img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 4px solid #e5e7eb; }
      .profile-placeholder { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; background: #e5e7eb; display: flex; justify-content: center; align-items: center; font-size: 24px; }
      .section { margin-bottom: 40px; padding-bottom: 40px; border-bottom: 1px solid #e5e7eb; }
      .skills { display: flex; flex-wrap: wrap; gap: 10px; }
      .skill-tag { background: #f3f4f6; padding: 8px 16px; border-radius: 6px; }
      .project { margin-bottom: 30px; }
      .contact-links { display: flex; flex-wrap: wrap; gap: 20px; }
      .contact-links a { color: #4b5563; text-decoration: none; display: flex; align-items: center; gap: 8px; }
      .contact-links a:hover { color: #000; }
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
        <div class="header">
          <div class="profile-img-container">
            <img src="${data.personalInfo.image}" alt="${data.personalInfo.name}" class="profile-img"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
            <div class="profile-placeholder" style="display: none;">👤</div>
          </div>
          <h1>${data.personalInfo.name}</h1>
          <p>${data.personalInfo.title}</p>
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
            <div class="project">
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
    </body>
    </html>
  `
      },
      creative: {
  styles: `
    <style>
      body { font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #8b5cf6, #ec4899); margin: 0; padding: 0; }
      .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
      .portfolio-card { background: rgba(255,255,255,0.95); backdrop-filter: blur(10px); border-radius: 24px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
      .header { text-align: center; padding: 40px; background: linear-gradient(135deg, #7c3aed, #db2777); color: white; }
      .profile-img-container { position: relative; margin: 0 auto 20px; width: 140px; height: 140px; }
      .profile-img { width: 100%; height: 100%; border-radius: 50%; border: 4px solid rgba(255,255,255,0.3); object-fit: cover; }
      .profile-placeholder { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; justify-content: center; align-items: center; font-size: 32px; }
      .section { padding: 30px; }
      .skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }
      .skill-tag { background: linear-gradient(135deg, #ede9fe, #fce7f3); color: #7c3aed; padding: 10px; border-radius: 20px; text-align: center; }
      .project-card { background: rgba(255,255,255,0.8); padding: 20px; border-radius: 16px; margin-bottom: 20px; border-left: 4px solid #8b5cf6; }
      .contact-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
      .contact-links a { color: #6b7280; text-decoration: none; padding: 15px; background: rgba(255,255,255,0.8); border-radius: 12px; display: flex; align-items: center; gap: 10px; transition: all 0.3s; }
      .contact-links a:hover { background: #fff; color: #8b5cf6; transform: translateY(-2px); }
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
            <div class="profile-img-container">
              <img src="${data.personalInfo.image}" alt="${data.personalInfo.name}" class="profile-img"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
              <div class="profile-placeholder" style="display: none;">🎨</div>
            </div>
            <h1>${data.personalInfo.name}</h1>
            <p>${data.personalInfo.title}</p>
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
                ${project.link !== '#' ? `<a href="${project.link}" style="color: #8b5cf6; text-decoration: none;">View Project →</a>` : ''}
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
      professional: {
        styles: `
          <style>
            body { font-family: 'Inter', sans-serif; background: #f8fafc; margin: 0; padding: 0; }
            .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
            .portfolio-card { background: white; box-shadow: 0 4px 20px rgba(0,0,0,0.1); border-radius: 12px; overflow: hidden; }
            .header { background: linear-gradient(to right, #4b5563, #1f2937); color: white; padding: 40px; }
            .profile-img { width: 140px; height: 140px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.2); object-fit: cover; }
            .section { padding: 30px; border-bottom: 1px solid #e5e7eb; }
            .skills { display: flex; flex-wrap: wrap; gap: 10px; }
            .skill-tag { background: #e5e7eb; color: #374151; padding: 6px 14px; border-radius: 6px; font-weight: 500; }
            .project-card { background: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #4b5563; }
            .contact-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; }
            .contact-links a { color: #4b5563; text-decoration: none; padding: 12px; background: #f9fafb; border-radius: 6px; display: flex; align-items: center; gap: 10px; transition: all 0.3s; }
            .contact-links a:hover { background: #e5e7eb; color: #1f2937; }
          </style>
        `,
        template: (data) => `
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>${data.personalInfo.name} - Professional Portfolio</title>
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
                    <div style="display: none; width: 140px; height: 140px; border-radius: 50%; background: rgba(255,255,255,0.1); 
                      justify-content: center; align-items: center; font-size: 32px;">💼</div>
                    <div>
                      <h1 style="margin: 0; font-size: 2.5em;">${data.personalInfo.name}</h1>
                      <p style="margin: 10px 0 0 0; opacity: 0.9; font-size: 1.2em;">${data.personalInfo.title}</p>
                    </div>
                  </div>
                </div>

                <div class="section">
                  <h2>Professional Summary</h2>
                  <p>${data.personalInfo.bio}</p>
                </div>

                <div class="section">
                  <h2>Core Competencies</h2>
                  <div class="skills">
                    ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                  </div>
                </div>

                <div class="section">
                  <h2>Key Projects</h2>
                  ${data.projects.map(project => `
                    <div class="project-card">
                      <h3>${project.title}</h3>
                      <p>${project.description}</p>
                      <div style="margin: 15px 0;">
                        ${project.technologies.map(tech => `<span class="skill-tag">${tech}</span>`).join('')}
                      </div>
                      ${project.link !== '#' ? `<a href="${project.link}" style="color: #4b5563; text-decoration: none; font-weight: 500;">View Project →</a>` : ''}
                    </div>
                  `).join('')}
                </div>

                <div class="section" style="border-bottom: none;">
                  <h2>Contact Information</h2>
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
      dark: {
        styles: `
          <style>
            body { font-family: 'Inter', sans-serif; background: #0f172a; color: #e2e8f0; margin: 0; padding: 0; }
            .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
            .portfolio-card { background: #1e293b; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
            .header { background: linear-gradient(to right, #7c3aed, #4f46e5); padding: 40px; }
            .profile-img { width: 140px; height: 140px; border-radius: 50%; border: 4px solid rgba(255,255,255,0.2); object-fit: cover; }
            .section { padding: 30px; border-bottom: 1px solid #334155; }
            .skills { display: flex; flex-wrap: wrap; gap: 10px; }
            .skill-tag { background: #4f46e5; color: white; padding: 6px 14px; border-radius: 20px; font-size: 14px; }
            .project-card { background: #334155; padding: 20px; border-radius: 12px; margin-bottom: 16px; border-left: 4px solid #7c3aed; }
            .contact-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; }
            .contact-links a { color: #cbd5e1; text-decoration: none; padding: 12px; background: #334155; border-radius: 8px; display: flex; align-items: center; gap: 10px; transition: all 0.3s; }
            .contact-links a:hover { background: #4f46e5; color: white; }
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
                    <div style="display: none; width: 140px; height: 140px; border-radius: 50%; background: rgba(255,255,255,0.1); 
                      justify-content: center; align-items: center; font-size: 32px;">🌙</div>
                    <div>
                      <h1 style="margin: 0; font-size: 2.5em;">${data.personalInfo.name}</h1>
                      <p style="margin: 10px 0 0 0; opacity: 0.8; font-size: 1.2em;">${data.personalInfo.title}</p>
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
                      ${project.link !== '#' ? `<a href="${project.link}" style="color: #818cf8; text-decoration: none;">View Project →</a>` : ''}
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
      gradient: {
  styles: `
    <style>
      body { font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #86efac, #93c5fd); margin: 0; padding: 0; }
      .container { max-width: 1000px; margin: 0 auto; padding: 20px; }
      .portfolio-card { background: rgba(255,255,255,0.9); backdrop-filter: blur(10px); border-radius: 20px; overflow: hidden; box-shadow: 0 15px 35px rgba(0,0,0,0.1); }
      .header { background: linear-gradient(135deg, #4ade80, #3b82f6); color: white; padding: 40px; text-align: center; }
      .profile-img-container { position: relative; margin: 0 auto 20px; width: 140px; height: 140px; }
      .profile-img { width: 100%; height: 100%; border-radius: 50%; border: 4px solid rgba(255,255,255,0.3); object-fit: cover; }
      .profile-placeholder { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; justify-content: center; align-items: center; font-size: 32px; }
      .section { padding: 30px; }
      .skills { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
      .skill-tag { background: linear-gradient(135deg, #bbf7d0, #bfdbfe); color: #065f46; padding: 6px 16px; border-radius: 20px; font-weight: 500; }
      .project-card { background: rgba(255,255,255,0.8); padding: 20px; border-radius: 12px; margin-bottom: 16px; border: 2px solid #e5e7eb; }
      .contact-links { display: flex; flex-wrap: wrap; gap: 15px; justify-content: center; }
      .contact-links a { color: #374151; text-decoration: none; padding: 12px 20px; background: rgba(255,255,255,0.8); border-radius: 25px; display: flex; align-items: center; gap: 8px; transition: all 0.3s; }
      .contact-links a:hover { background: white; transform: translateY(-2px); box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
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
            <div class="profile-img-container">
              <img src="${data.personalInfo.image}" alt="${data.personalInfo.name}" class="profile-img"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
              <div class="profile-placeholder" style="display: none;">🌈</div>
            </div>
            <h1>${data.personalInfo.name}</h1>
            <p>${data.personalInfo.title}</p>
          </div>

          <div class="section">
            <h2 style="text-align: center;">About Me</h2>
            <p style="text-align: center;">${data.personalInfo.bio}</p>
          </div>

          <div class="section">
            <h2 style="text-align: center;">Skills</h2>
            <div class="skills">
              ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
          </div>

          <div class="section">
            <h2 style="text-align: center;">Featured Projects</h2>
            ${data.projects.map(project => `
              <div class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div style="margin: 15px 0; display: flex; flex-wrap: wrap; gap: 8px;">
                  ${project.technologies.map(tech => `<span class="skill-tag">${tech}</span>`).join('')}
                </div>
                ${project.link !== '#' ? `<a href="${project.link}" style="color: #3b82f6; text-decoration: none; font-weight: 500;">View Project →</a>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="section" style="border-bottom: none;">
            <h2 style="text-align: center;">Contact Me</h2>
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
      }
    };

    const config = templateConfigs[selectedTemplate] || templateConfigs.modern;
    const html = config.template({
      personalInfo,
      projects,
      skills,
      styles: config.styles
    });

    return html;
  };

  const downloadPortfolio = async () => {
    const zip = new JSZip();
    
    // Generate HTML content for the selected template
    const htmlContent = generatePortfolioHTML();
    
    // Create CSS file
    const cssContent = `
      /* Additional CSS styles */
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: 'Inter', sans-serif; line-height: 1.6; }
      .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
      @media (max-width: 768px) { 
        .container { padding: 15px; } 
        .header { padding: 20px !important; }
        .header > div { flex-direction: column; text-align: center; gap: 20px !important; }
        .contact-links { flex-direction: column; }
      }
    `;
    
    // Create JavaScript file
    const jsContent = `
      document.addEventListener('DOMContentLoaded', function() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          });
        });
        
        // Add animation to elements
        const animateOnScroll = () => {
          const elements = document.querySelectorAll('.project-card, .skill-tag');
          elements.forEach(el => {
            const position = el.getBoundingClientRect();
            if (position.top < window.innerHeight - 100) {
              el.style.opacity = '1';
              el.style.transform = 'translateY(0)';
            }
          });
        };
        
        // Initialize animations
        document.querySelectorAll('.project-card, .skill-tag').forEach(el => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(20px)';
          el.style.transition = 'all 0.6s ease';
        });
        
        window.addEventListener('scroll', animateOnScroll);
        animateOnScroll();
      });
    `;

    // Add files to zip
    zip.file("index.html", htmlContent);
    zip.file("styles.css", cssContent);
    zip.file("script.js", jsContent);
    zip.file("README.txt", `
PORTFOLIO FILES
===============

1. index.html - Main portfolio page
2. styles.css - Additional styles
3. script.js - Interactive functionality

To view your portfolio:
- Open index.html in a web browser
- Or upload these files to a web server

Your portfolio includes:
- Personal information
- ${projects.length} projects
- ${skills.length} skills
- Contact information

Generated on: ${new Date().toLocaleDateString()}
    `);

    // Generate and download zip
    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, `${personalInfo.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.zip`);
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Portfolio Builder Dashboard</h1>
      <p className="mb-6 text-gray-600">This is a demo version. In the full version, you would be able to edit all sections.</p>
      
      <button onClick={downloadPortfolio} className="bg-blue-600 text-white px-4 py-2 rounded-lg mb-8">
        Download Portfolio as ZIP
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Template Preview */}
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Portfolio Preview</h2>
          <div className="border rounded-lg overflow-hidden">
            <TemplateComponent personalInfo={personalInfo} projects={projects} skills={skills} />
          </div>
        </div>

        {/* Right Column - Quick Actions */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          
          {/* Edit Personal Info Section */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-lg font-semibold mb-2">Edit Personal Info</h3>
            <p className="text-gray-600 mb-4">Update your personal information</p>
            
            {showPersonalInfoForm ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    value={personalInfo.name}
                    onChange={(e) => setPersonalInfo({...personalInfo, name: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <input
                    type="text"
                    value={personalInfo.title}
                    onChange={(e) => setPersonalInfo({...personalInfo, title: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Bio</label>
                  <textarea
                    value={personalInfo.bio}
                    onChange={(e) => setPersonalInfo({...personalInfo, bio: e.target.value})}
                    className="w-full p-2 border rounded"
                    rows="3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Profile Image</label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <div className="flex items-center gap-4">
                    <button
                      onClick={triggerFileInput}
                      className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Upload Image
                    </button>
                    {personalInfo.image && (
                      <div className="w-12 h-12 rounded-full overflow-hidden border">
                        <img 
                          src={personalInfo.image} 
                          alt="Preview" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
                <button 
                  onClick={() => setShowPersonalInfoForm(false)}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save Changes
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowPersonalInfoForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Edit Personal Info
              </button>
            )}
          </div>

          {/* Skills Section */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-lg font-semibold mb-2">Edit Skills</h3>
            <p className="text-gray-600 mb-4">Add or remove skills</p>
            
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 p-2 border rounded"
                placeholder="Add new skill"
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              />
              <button 
                onClick={addSkill}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Add
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <div key={index} className="bg-gray-100 px-3 py-1 rounded-full flex items-center">
                  <span className="text-sm">{skill}</span>
                  <button 
                    onClick={() => removeSkill(skill)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Social Links Section */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-lg font-semibold mb-2">Social Links</h3>
            <p className="text-gray-600 mb-4">Update your social media profiles</p>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={personalInfo.email}
                  onChange={(e) => setPersonalInfo({...personalInfo, email: e.target.value})}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">LinkedIn</label>
                <input
                  type="url"
                  value={personalInfo.linkedin}
                  onChange={(e) => setPersonalInfo({...personalInfo, linkedin: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="linkedin.com/in/username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">GitHub</label>
                <input
                  type="url"
                  value={personalInfo.github}
                  onChange={(e) => setPersonalInfo({...personalInfo, github: e.target.value})}
                  className="w-full p-2 border rounded"
                  placeholder="github.com/username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Website</label>
                <input
                  type="url"
                  value={personalInfo.website}
                  onChange={(e) => setPersonalInfo({...personalInfo, website: e.target.value})}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-lg font-semibold mb-2">Projects</h3>
            <p className="text-gray-600 mb-4">Manage your projects</p>
            
            {showProjectForm ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Project Title</label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                    className="w-full p-2 border rounded"
                    placeholder="Project Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    className="w-full p-2 border rounded"
                    rows="3"
                    placeholder="Project description..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Technologies (comma-separated)</label>
                  <input
                    type="text"
                    value={newProject.technologies}
                    onChange={(e) => setNewProject({...newProject, technologies: e.target.value})}
                    className="w-full p-2 border rounded"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Project Link</label>
                  <input
                    type="url"
                    value={newProject.link}
                    onChange={(e) => setNewProject({...newProject, link: e.target.value})}
                    className="w-full p-2 border rounded"
                    placeholder="https://example.com"
                  />
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={addProject}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    {editingProject ? 'Update Project' : 'Add Project'}
                  </button>
                  <button 
                    onClick={() => {
                      setShowProjectForm(false);
                      setEditingProject(null);
                      setNewProject({ title: "", description: "", technologies: "", link: "" });
                    }}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                {projects.map((project, index) => (
                  <div key={project.id} className="mb-4 p-3 bg-gray-50 rounded flex justify-between items-start">
                    <div>
                      <h4 className="font-medium">{project.title}</h4>
                      <p className="text-sm text-gray-600">{project.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => editProject(project)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => removeProject(project.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => setShowProjectForm(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
                >
                  + Add New Project
                </button>
              </>
            )}
          </div>

          {/* Customize Design Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-2">Customize Design</h3>
            <p className="text-gray-600 mb-4">Choose from multiple templates</p>
            
            {showDesignForm ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {templates.map(template => (
                    <div 
                      key={template.id}
                      className={`border-2 rounded-lg p-3 cursor-pointer ${
                        selectedTemplate === template.id ? 'border-blue-500' : 'border-gray-200'
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <div className={`h-20 rounded mb-2 flex items-center justify-center ${template.preview}`}>
                        <span className="text-white font-semibold">{template.name}</span>
                      </div>
                      <p className="text-center text-sm font-medium">{template.name}</p>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowDesignForm(false)}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Apply Template
                  </button>
                  <button 
                    onClick={() => setShowDesignForm(false)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setShowDesignForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Customize Design
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}