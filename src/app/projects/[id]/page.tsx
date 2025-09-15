import React from "react";
import projects from "@/app/components/ProjectData";
import Image from "next/image";
import Link from "next/link";
import GradientButton from "@/app/components/GradientButton";

interface ProjectPageProps {
  params: Promise<{ id: string }>; // Now a Promise
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projectId = Number(id);
  const project = projects.find((p) => p.id === projectId);

  // Get next project for navigation
  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const prevProject = projects[currentIndex === 0 ? projects.length - 1 : currentIndex - 1];

  if (!project) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 text-black min-h-screen">
        <div className="main-container py-28 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center">
                <span className="text-white text-4xl">!</span>
              </div>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Project Not Found
            </h1>
            <p className="text-lg mb-4 text-gray-700">
              The project you&apos;re looking for doesn&apos;t exist in our portfolio.
            </p>
            <p className="text-sm text-gray-500 mb-12">
              Available projects: {projects.map(p => p.name).join(', ')}
            </p>
            <GradientButton text="← Back to Projects" link="/projects" classname="btn-light" />
          </div>
        </div>
      </div>
    );
  }

  // Helper function to get category display name and color
  const getCategoryInfo = (category: string) => {
    const categoryMap = {
      web: { name: "Web Development", color: "from-blue-100 to-blue-200 text-blue-800" },
      mobile: { name: "Mobile Development", color: "from-green-100 to-green-200 text-green-800" },
      backend: { name: "Backend Development", color: "from-purple-100 to-purple-200 text-purple-800" },
      fullstack: { name: "Full Stack Development", color: "from-orange-100 to-orange-200 text-orange-800" },
    };
    return categoryMap[category as keyof typeof categoryMap] || { name: category, color: "from-gray-100 to-gray-200 text-gray-800" };
  };

  const categoryInfo = getCategoryInfo(project.category);

  return (
    <div className="bg-white text-black min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="relative main-container py-20 lg:py-32">
          {/* Back Navigation */}
          <div className="mb-8 lg:mb-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-black transition-colors group"
            >
              <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Projects
            </Link>
          </div>

          {/* Project Header */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-medium">
                  Project #{project.id.toString().padStart(2, '0')}
                </span>
                <span className={`inline-block px-4 py-2 bg-gradient-to-r ${categoryInfo.color} rounded-full text-sm font-medium`}>
                  {categoryInfo.name}
                </span>
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 rounded-full text-sm font-medium">
                  {project.status}
                </span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent leading-tight">
                {project.name}
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed mb-8">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-4">
                {project.live && (
                  <GradientButton
                    text={project.category === 'mobile' ? 'View on Play Store' : 'View Live Project'}
                    link={project.live}
                    classname="btn-light"
                  />
                )}
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border-2 border-gray-200 rounded-full hover:border-gray-300 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                    </svg>
                    View on GitHub
                  </Link>
                )}
                {!project.live && !project.github && (
                  <button className="px-6 py-3 border-2 border-gray-200 rounded-full hover:border-gray-300 transition-colors flex items-center gap-2" disabled>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Private Repository
                  </button>
                )}
              </div>
            </div>

            {/* Project Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-200 to-purple-200 rounded-3xl blur-xl opacity-30"></div>
              <div className="relative bg-white p-2 rounded-2xl shadow-2xl">
                <Image
                  src={project.image}
                  width={600}
                  height={400}
                  alt={project.name}
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Details Section */}
      <div className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
        <div className="main-container">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Project Overview</h2>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {project.description}
                </p>

                <h3 className="text-2xl font-bold mb-4 text-gray-900">Key Features & Highlights</h3>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Category</h4>
                    <p className="text-gray-600">{categoryInfo.name}</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Status</h4>
                    <p className="text-gray-600">{project.status}</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Release Date</h4>
                    <p className="text-gray-600">{project.date}</p>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-gray-900 mb-2">Technologies</h4>
                    <p className="text-gray-600">{project.technologies.length} Technologies Used</p>
                  </div>
                </div>

                {project.category === 'mobile' && (
                  <>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">Mobile Application</h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      This mobile application showcases modern Android development practices with an
                      intuitive user interface and robust functionality. Available on Google Play Store
                      for download and testing.
                    </p>
                  </>
                )}

                {project.category === 'web' && (
                  <>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">Web Development</h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      This web application demonstrates modern web development techniques with responsive
                      design, optimal performance, and excellent user experience across all devices.
                    </p>
                  </>
                )}

                {project.category === 'backend' && (
                  <>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">Backend Architecture</h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      This backend solution provides robust API endpoints, secure data handling, and
                      scalable architecture following industry best practices and RESTful design principles.
                    </p>
                  </>
                )}

                {project.category === 'fullstack' && (
                  <>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">Full Stack Solution</h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                      This full-stack application combines frontend and backend technologies to deliver
                      a complete solution with seamless user experience and robust data management.
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 sticky top-8">
                <h3 className="text-xl font-bold mb-6 text-gray-900">Project Details</h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Category</h4>
                    <p className="text-gray-600">{categoryInfo.name}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Release Date</h4>
                    <p className="text-gray-600">{project.date}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Status</h4>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm ${project.status === 'Live' ? 'bg-green-100 text-green-800' :
                        project.status === 'Published' ? 'bg-blue-100 text-blue-800' :
                          project.status === 'Complete' ? 'bg-purple-100 text-purple-800' :
                            'bg-gray-100 text-gray-800'
                      }`}>
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Links</h4>
                    <div className="space-y-2">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          {project.category === 'mobile' ? 'Play Store' : 'Live Demo'}
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                          </svg>
                          GitHub Repository
                        </a>
                      )}
                      {!project.live && !project.github && (
                        <p className="text-gray-400 text-sm">No public links available</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Navigation */}
      <div className="py-20 bg-black text-white">
        <div className="main-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">More Projects</h2>
            <p className="text-gray-400">Explore other projects in our portfolio</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Previous Project */}
            <Link href={`/projects/${prevProject.id}`} className="group">
              <div className="bg-gray-900 rounded-2xl p-6 h-full hover:bg-gray-800 transition-colors">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous Project
                </div>
                <div className="flex gap-4">
                  <Image
                    src={prevProject.image}
                    width={80}
                    height={60}
                    alt={prevProject.name}
                    className="rounded-lg object-cover flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">
                      {prevProject.name}
                    </h3>
                    <p className="text-gray-400 text-sm">{getCategoryInfo(prevProject.category).name}</p>
                  </div>
                </div>
              </div>
            </Link>

            {/* Next Project */}
            <Link href={`/projects/${nextProject.id}`} className="group">
              <div className="bg-gray-900 rounded-2xl p-6 h-full hover:bg-gray-800 transition-colors">
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3 justify-end">
                  Next Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="flex gap-4">
                  <div className="text-right flex-grow">
                    <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">
                      {nextProject.name}
                    </h3>
                    <p className="text-gray-400 text-sm">{getCategoryInfo(nextProject.category).name}</p>
                  </div>
                  <Image
                    src={nextProject.image}
                    width={80}
                    height={60}
                    alt={nextProject.name}
                    className="rounded-lg object-cover flex-shrink-0"
                  />
                </div>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <GradientButton text="View All Projects" link="/projects" classname="" />
          </div>
        </div>
      </div>
    </div>
  );
}