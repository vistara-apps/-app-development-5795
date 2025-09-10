import React from 'react'
import { ExternalLink, Github, Users, Calendar } from 'lucide-react'

const ProjectCard = ({ project, variant = 'default' }) => {
  const isExplore = variant === 'explore'

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 animate-slide-up">
      <div className="mb-3">
        <h3 className="font-semibold text-text-primary mb-2">{project.projectName}</h3>
        <p className="text-sm text-text-secondary line-clamp-3">{project.description}</p>
      </div>

      {/* Team Members */}
      <div className="mb-3">
        <div className="flex items-center space-x-2 mb-2">
          <Users size={14} className="text-text-secondary" />
          <span className="text-sm font-medium text-text-secondary">Team</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {project.teamMembers.slice(0, 3).map((member, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-primary bg-opacity-10 text-primary text-xs rounded-full font-medium"
            >
              @{member}
            </span>
          ))}
          {project.teamMembers.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-full font-medium">
              +{project.teamMembers.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Mentor */}
      {project.mentorId && (
        <div className="mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent rounded-full"></div>
            <span className="text-sm text-text-secondary">Mentored by @{project.mentorId}</span>
          </div>
        </div>
      )}

      {/* Links */}
      <div className="flex items-center space-x-3 mt-4">
        {project.repoLink && (
          <a
            href={project.repoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-text-secondary hover:text-text-primary text-sm transition-colors"
          >
            <Github size={14} />
            <span>Code</span>
          </a>
        )}
        
        {project.demoLink && (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1 text-text-secondary hover:text-text-primary text-sm transition-colors"
          >
            <ExternalLink size={14} />
            <span>Demo</span>
          </a>
        )}
      </div>

      {isExplore && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          <button className="button-outline w-full text-sm">
            View Details
          </button>
        </div>
      )}
    </div>
  )
}

export default ProjectCard