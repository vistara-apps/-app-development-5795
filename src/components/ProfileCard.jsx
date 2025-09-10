import React from 'react'
import { MessageCircle, Star, Users } from 'lucide-react'

const ProfileCard = ({ user, variant = 'learner', onConnect }) => {
  const isMentor = variant === 'mentor'

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200 animate-fade-in">
      <div className="flex items-start space-x-3 mb-3">
        <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-semibold">
            {user.username.charAt(0).toUpperCase()}
          </span>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary truncate">@{user.username}</h3>
          <p className="text-sm text-text-secondary mt-1 line-clamp-2">{user.bio}</p>
        </div>
      </div>

      {/* Skills */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-text-primary mb-2">
          {isMentor ? 'Mentoring Skills' : 'Learning Skills'}
        </h4>
        <div className="flex flex-wrap gap-1">
          {(isMentor ? user.mentorForSkills : user.skills).slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-accent bg-opacity-10 text-accent text-xs rounded-full font-medium"
            >
              {skill}
            </span>
          ))}
          {(isMentor ? user.mentorForSkills : user.skills).length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-full font-medium">
              +{(isMentor ? user.mentorForSkills : user.skills).length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      {isMentor && (
        <div className="flex items-center space-x-4 mb-4 text-sm text-text-secondary">
          <div className="flex items-center space-x-1">
            <Star size={14} className="text-yellow-500" />
            <span>4.8</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users size={14} />
            <span>24 mentees</span>
          </div>
        </div>
      )}

      {/* Action Button */}
      {isMentor && onConnect && (
        <button
          onClick={onConnect}
          className="button-primary w-full flex items-center justify-center space-x-2"
        >
          <MessageCircle size={16} />
          <span>Connect</span>
        </button>
      )}

      {!isMentor && user.projects && user.projects.length > 0 && (
        <div className="text-sm text-text-secondary">
          <span className="font-medium">{user.projects.length}</span> project{user.projects.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}

export default ProfileCard