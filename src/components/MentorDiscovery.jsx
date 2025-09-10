import React, { useState } from 'react'
import ProfileCard from './ProfileCard'
import { Search, Filter } from 'lucide-react'

const MentorDiscovery = ({ mentors, onMentorConnect }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')

  const allSkills = [...new Set(mentors.flatMap(mentor => mentor.mentorForSkills))]
  
  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.bio.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSkill = !selectedSkill || mentor.mentorForSkills.includes(selectedSkill)
    return matchesSearch && matchesSkill
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-text-primary mb-2">Find Your Mentor</h2>
        <p className="text-text-secondary">Connect with experienced professionals in your field</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search mentors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
          <select
            value={selectedSkill}
            onChange={(e) => setSelectedSkill(e.target.value)}
            className="pl-10 pr-8 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none bg-white min-w-[150px]"
          >
            <option value="">All Skills</option>
            {allSkills.map(skill => (
              <option key={skill} value={skill}>{skill}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map(mentor => (
          <ProfileCard
            key={mentor.userId}
            user={mentor}
            variant="mentor"
            onConnect={() => onMentorConnect(mentor)}
          />
        ))}
      </div>

      {filteredMentors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">No mentors found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

export default MentorDiscovery