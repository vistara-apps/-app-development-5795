import React, { useState } from 'react'
import ProjectCard from './ProjectCard'
import CreateProjectDialog from './CreateProjectDialog'
import { Plus } from 'lucide-react'

const ProjectShowcase = ({ projects, user }) => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [userProjects, setUserProjects] = useState(projects.filter(p => p.teamMembers.includes(user.username)))

  const handleCreateProject = (projectData) => {
    const newProject = {
      projectId: Date.now().toString(),
      teamMembers: [user.username, ...projectData.teamMembers],
      ...projectData
    }
    setUserProjects([newProject, ...userProjects])
    setIsCreateDialogOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-text-primary mb-2">My Projects</h2>
          <p className="text-text-secondary">Showcase your collaborative work and achievements</p>
        </div>
        
        <button
          onClick={() => setIsCreateDialogOpen(true)}
          className="button-primary flex items-center space-x-2"
        >
          <Plus size={16} />
          <span>Create Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      {userProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userProjects.map(project => (
            <ProjectCard key={project.projectId} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FolderOpen size={24} className="text-text-secondary" />
          </div>
          <h3 className="text-lg font-medium text-text-primary mb-2">No projects yet</h3>
          <p className="text-text-secondary mb-4">Start by creating your first collaborative project</p>
          <button
            onClick={() => setIsCreateDialogOpen(true)}
            className="button-primary"
          >
            Create Your First Project
          </button>
        </div>
      )}

      {/* All Projects Section */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-xl font-semibold text-text-primary mb-4">Explore Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.teamMembers.includes(user.username)).slice(0, 6).map(project => (
            <ProjectCard key={project.projectId} project={project} variant="explore" />
          ))}
        </div>
      </div>

      <CreateProjectDialog
        isOpen={isCreateDialogOpen}
        onClose={() => setIsCreateDialogOpen(false)}
        onCreateProject={handleCreateProject}
      />
    </div>
  )
}

export default ProjectShowcase