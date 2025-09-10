import React, { useState } from 'react'
import { Edit, Plus, X } from 'lucide-react'

const UserProfile = ({ user, setUser }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    bio: user.bio,
    skills: [...user.skills],
    mentorForSkills: [...user.mentorForSkills]
  })
  const [newSkill, setNewSkill] = useState('')
  const [newMentorSkill, setNewMentorSkill] = useState('')

  const handleSave = () => {
    setUser(prev => ({
      ...prev,
      ...editForm
    }))
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditForm({
      bio: user.bio,
      skills: [...user.skills],
      mentorForSkills: [...user.mentorForSkills]
    })
    setIsEditing(false)
  }

  const addSkill = (type) => {
    const skill = type === 'learning' ? newSkill : newMentorSkill
    if (!skill.trim()) return

    setEditForm(prev => ({
      ...prev,
      [type === 'learning' ? 'skills' : 'mentorForSkills']: [...prev[type === 'learning' ? 'skills' : 'mentorForSkills'], skill.trim()]
    }))

    if (type === 'learning') {
      setNewSkill('')
    } else {
      setNewMentorSkill('')
    }
  }

  const removeSkill = (type, index) => {
    setEditForm(prev => ({
      ...prev,
      [type === 'learning' ? 'skills' : 'mentorForSkills']: prev[type === 'learning' ? 'skills' : 'mentorForSkills'].filter((_, i) => i !== index)
    }))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-text-primary">My Profile</h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="button-outline flex items-center space-x-2"
          >
            <Edit size={16} />
            <span>Edit Profile</span>
          </button>
        )}
      </div>

      {/* Profile Card */}
      <div className="card">
        <div className="flex items-start space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-semibold text-xl">
              {user.username.charAt(0).toUpperCase()}
            </span>
          </div>
          
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-text-primary mb-1">@{user.username}</h3>
            {isEditing ? (
              <textarea
                value={editForm.bio}
                onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                rows={3}
                placeholder="Tell others about yourself..."
              />
            ) : (
              <p className="text-text-secondary">{user.bio}</p>
            )}
          </div>
        </div>

        {/* Learning Skills */}
        <div className="mb-6">
          <h4 className="font-medium text-text-primary mb-3 flex items-center justify-between">
            Learning Skills
            {isEditing && (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add skill"
                  className="px-2 py-1 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-primary"
                  onKeyPress={(e) => e.key === 'Enter' && addSkill('learning')}
                />
                <button
                  onClick={() => addSkill('learning')}
                  className="text-primary hover:text-blue-700"
                >
                  <Plus size={16} />
                </button>
              </div>
            )}
          </h4>
          <div className="flex flex-wrap gap-2">
            {(isEditing ? editForm.skills : user.skills).map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary bg-opacity-10 text-primary text-sm rounded-full font-medium flex items-center space-x-1"
              >
                <span>{skill}</span>
                {isEditing && (
                  <button
                    onClick={() => removeSkill('learning', index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={12} />
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Mentoring Skills */}
        <div className="mb-6">
          <h4 className="font-medium text-text-primary mb-3 flex items-center justify-between">
            Mentoring Skills
            {isEditing && (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newMentorSkill}
                  onChange={(e) => setNewMentorSkill(e.target.value)}
                  placeholder="Add skill"
                  className="px-2 py-1 text-sm border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-primary"
                  onKeyPress={(e) => e.key === 'Enter' && addSkill('mentoring')}
                />
                <button
                  onClick={() => addSkill('mentoring')}
                  className="text-primary hover:text-blue-700"
                >
                  <Plus size={16} />
                </button>
              </div>
            )}
          </h4>
          <div className="flex flex-wrap gap-2">
            {(isEditing ? editForm.mentorForSkills : user.mentorForSkills).map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-accent bg-opacity-10 text-accent text-sm rounded-full font-medium flex items-center space-x-1"
              >
                <span>{skill}</span>
                {isEditing && (
                  <button
                    onClick={() => removeSkill('mentoring', index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={12} />
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className="flex space-x-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleCancel}
              className="button-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="button-primary flex-1"
            >
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card text-center">
          <div className="text-2xl font-semibold text-primary mb-1">{user.projects?.length || 0}</div>
          <div className="text-text-secondary">Projects</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-accent mb-1">{user.skills.length}</div>
          <div className="text-text-secondary">Learning Skills</div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-semibold text-green-500 mb-1">{user.mentorForSkills.length}</div>
          <div className="text-text-secondary">Mentoring Skills</div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile