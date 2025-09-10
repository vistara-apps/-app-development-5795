import React, { useState } from 'react'
import { X, Plus, Minus } from 'lucide-react'

const CreateProjectDialog = ({ isOpen, onClose, onCreateProject }) => {
  const [formData, setFormData] = useState({
    projectName: '',
    description: '',
    teamMembers: [''],
    repoLink: '',
    demoLink: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanedData = {
      ...formData,
      teamMembers: formData.teamMembers.filter(member => member.trim())
    }
    onCreateProject(cleanedData)
    setFormData({
      projectName: '',
      description: '',
      teamMembers: [''],
      repoLink: '',
      demoLink: ''
    })
  }

  const addTeamMember = () => {
    setFormData(prev => ({
      ...prev,
      teamMembers: [...prev.teamMembers, '']
    }))
  }

  const removeTeamMember = (index) => {
    setFormData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.filter((_, i) => i !== index)
    }))
  }

  const updateTeamMember = (index, value) => {
    setFormData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.map((member, i) => i === index ? value : member)
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-text-primary">Create New Project</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Project Name *
            </label>
            <input
              type="text"
              required
              value={formData.projectName}
              onChange={(e) => setFormData(prev => ({ ...prev, projectName: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter project name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Describe your project"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Team Members (Farcaster usernames)
            </label>
            {formData.teamMembers.map((member, index) => (
              <div key={index} className="flex items-center space-x-2 mb-2">
                <span className="text-text-secondary">@</span>
                <input
                  type="text"
                  value={member}
                  onChange={(e) => updateTeamMember(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="username"
                />
                {formData.teamMembers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTeamMember(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Minus size={16} />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addTeamMember}
              className="flex items-center space-x-1 text-primary hover:text-blue-700 text-sm"
            >
              <Plus size={14} />
              <span>Add team member</span>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Repository Link
            </label>
            <input
              type="url"
              value={formData.repoLink}
              onChange={(e) => setFormData(prev => ({ ...prev, repoLink: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="https://github.com/..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Demo Link
            </label>
            <input
              type="url"
              value={formData.demoLink}
              onChange={(e) => setFormData(prev => ({ ...prev, demoLink: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="https://your-demo.com"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="button-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button-primary flex-1"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateProjectDialog