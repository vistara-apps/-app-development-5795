// Mock data for development
export const mockUser = {
  userId: "1",
  fid: "123456",
  username: "alex_dev",
  bio: "Full-stack developer passionate about blockchain and AI. Always learning, always building.",
  skills: ["React", "Solidity", "Python", "Node.js"],
  mentorForSkills: ["JavaScript", "Web Development"],
  projects: [],
  notifications: []
}

export const mockMentors = [
  {
    userId: "2",
    fid: "234567",
    username: "sarah_blockchain",
    bio: "Senior Smart Contract Engineer at ConsenSys. Helping developers navigate the Web3 space.",
    skills: ["Solidity", "Web3", "DeFi"],
    mentorForSkills: ["Solidity", "Smart Contracts", "DeFi", "Web3"],
    projects: [],
    notifications: []
  },
  {
    userId: "3",
    fid: "345678",
    username: "mike_ai",
    bio: "ML Engineer turned entrepreneur. Building the future of AI-powered applications.",
    skills: ["Machine Learning", "Python", "TensorFlow"],
    mentorForSkills: ["Machine Learning", "Python", "AI", "Data Science"],
    projects: [],
    notifications: []
  },
  {
    userId: "4",
    fid: "456789",
    username: "jessica_mobile",
    bio: "Mobile app developer with 8+ years experience. React Native enthusiast.",
    skills: ["React Native", "iOS", "Android"],
    mentorForSkills: ["React Native", "Mobile Development", "React", "iOS"],
    projects: [],
    notifications: []
  },
  {
    userId: "5",
    fid: "567890",
    username: "david_design",
    bio: "Product designer and frontend developer. Bridging design and code seamlessly.",
    skills: ["UI/UX", "Figma", "React"],
    mentorForSkills: ["UI/UX Design", "Product Design", "Frontend", "Design Systems"],
    projects: [],
    notifications: []
  },
  {
    userId: "6",
    fid: "678901",
    username: "emma_backend",
    bio: "Backend architect specializing in scalable systems and microservices.",
    skills: ["Node.js", "AWS", "Docker"],
    mentorForSkills: ["Backend Development", "System Architecture", "Cloud", "DevOps"],
    projects: [],
    notifications: []
  }
]

export const mockProjects = [
  {
    projectId: "1",
    projectName: "DeFi Portfolio Tracker",
    description: "A comprehensive dashboard for tracking DeFi investments across multiple protocols with real-time yield calculations.",
    teamMembers: ["alex_dev", "sarah_blockchain"],
    repoLink: "https://github.com/team/defi-tracker",
    demoLink: "https://defi-tracker-demo.com",
    mentorId: "sarah_blockchain"
  },
  {
    projectId: "2",
    projectName: "AI Study Buddy",
    description: "An AI-powered study companion that generates personalized quizzes and learning paths based on user progress.",
    teamMembers: ["mike_ai", "jessica_mobile"],
    repoLink: "https://github.com/team/ai-study-buddy",
    demoLink: "https://ai-study-buddy.com",
    mentorId: "mike_ai"
  },
  {
    projectId: "3",
    projectName: "Community Garden App",
    description: "Mobile app connecting local gardeners to share resources, tips, and organize community events.",
    teamMembers: ["jessica_mobile", "david_design"],
    repoLink: "https://github.com/team/garden-app",
    demoLink: "https://garden-app-demo.com",
    mentorId: "david_design"
  },
  {
    projectId: "4",
    projectName: "Code Review Bot",
    description: "GitHub bot that provides automated code reviews and suggests improvements using machine learning.",
    teamMembers: ["emma_backend", "mike_ai"],
    repoLink: "https://github.com/team/code-review-bot",
    demoLink: null,
    mentorId: "emma_backend"
  },
  {
    projectId: "5",
    projectName: "NFT Marketplace",
    description: "Decentralized marketplace for digital art with custom smart contracts and IPFS integration.",
    teamMembers: ["sarah_blockchain", "david_design"],
    repoLink: "https://github.com/team/nft-marketplace",
    demoLink: "https://nft-marketplace-demo.com",
    mentorId: "sarah_blockchain"
  }
]