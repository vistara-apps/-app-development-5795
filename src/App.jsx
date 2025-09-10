import React, { useState } from 'react'
import AppShell from './components/AppShell'
import MentorDiscovery from './components/MentorDiscovery'
import ProjectShowcase from './components/ProjectShowcase'
import AgentChat from './components/AgentChat'
import UserProfile from './components/UserProfile'
import { mockUser, mockMentors, mockProjects } from './data/mockData'

function App() {
  const [currentView, setCurrentView] = useState('mentors')
  const [selectedMentor, setSelectedMentor] = useState(null)
  const [user, setUser] = useState(mockUser)
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleMentorConnect = (mentor) => {
    setSelectedMentor(mentor)
    setIsChatOpen(true)
  }

  const handleChatClose = () => {
    setIsChatOpen(false)
    setSelectedMentor(null)
  }

  const renderContent = () => {
    switch (currentView) {
      case 'mentors':
        return <MentorDiscovery mentors={mockMentors} onMentorConnect={handleMentorConnect} />
      case 'projects':
        return <ProjectShowcase projects={mockProjects} user={user} />
      case 'profile':
        return <UserProfile user={user} setUser={setUser} />
      default:
        return <MentorDiscovery mentors={mockMentors} onMentorConnect={handleMentorConnect} />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppShell currentView={currentView} setCurrentView={setCurrentView} user={user}>
        {renderContent()}
      </AppShell>
      
      {isChatOpen && selectedMentor && (
        <AgentChat 
          mentor={selectedMentor} 
          user={user}
          onClose={handleChatClose}
        />
      )}
    </div>
  )
}

export default App