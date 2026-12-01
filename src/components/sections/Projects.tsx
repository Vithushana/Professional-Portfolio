import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { portfolio } from "../data/portfolio";
import { ExternalLink, Rocket } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

export default function Projects() {
  return (
    <section id="projects" className="py-14 bg-gradient-to-b from-slate-50 via-indigo-50/30 to-purple-50/30">
      <Container>
        <SectionTitle title="Projects" subtitle="Selected work and additional projects" />

        <div className="grid gap-6 md:grid-cols-2">
          {portfolio.projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative flex flex-col overflow-hidden md:last:odd:col-span-2 rounded-2xl border border-indigo-100 bg-white/80 p-7 shadow-lg card-hover opacity-0-initial animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-bl-full bg-gradient-to-br from-indigo-100 to-purple-100 opacity-50"></div>
              <div className="relative flex flex-1 flex-col">
                <h3 className="flex items-start gap-2 text-xl md:text-2xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  <Rocket className="mt-0.5 md:mt-1 h-6 w-6 text-indigo-600" />
                  {project.title}
                </h3>
                {project.date && <p className="mt-2 text-sm font-semibold text-indigo-600">{project.date}</p>}
                <p className="mt-3 text-base leading-relaxed text-gray-600">{project.desc}</p>

                {project.tech.length > 0 && (
                  <div className="mb-4 mt-4 flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span key={technology} className="rounded-full border border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 px-3.5 py-1.5 text-sm font-medium text-indigo-700">
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                {(project.live || project.repo) && (
                  <div className="mt-auto flex gap-3 border-t border-gray-100 pt-4 text-base font-medium">
                    {project.live && (
                      <a className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 hover:underline" href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-5 w-5" /> Live Demo
                      </a>
                    )}
                    {project.repo && (
                      <a className="flex items-center gap-1.5 text-gray-700 hover:text-gray-900 hover:underline" href={project.repo} target="_blank" rel="noopener noreferrer">
                        <FaGithub className="h-4 w-4" /> View Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="mb-5 text-2xl font-bold text-gray-900">Additional Projects</h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolio.additionalProjects.map((project) => (
              <article key={project.title} className="flex flex-col items-start rounded-2xl border border-indigo-100 bg-white/70 p-6 shadow-md">
                <h4 className="text-lg font-bold text-gray-900">{project.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{project.desc}</p>
                {project.tech.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span key={technology} className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
                {project.repo && (
                  <a className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline" href={project.repo} target="_blank" rel="noopener noreferrer">
                    <FaGithub className="h-4 w-4" /> View Code
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
