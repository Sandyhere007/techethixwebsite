import VisionTeamSection from '../VisionTeamSection';

export default function VisionTeamSectionExample() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Tech visionary with 15+ years in ethical AI and digital transformation.",
      linkedin: "#",
      email: "sarah@techethix.com"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      bio: "Full-stack expert passionate about building scalable solutions for SMEs.",
      linkedin: "#",
      email: "michael@techethix.com"
    },
    {
      name: "Emma Davis",
      role: "Head of Innovation",
      bio: "Leading our research in ethical automation and sustainable tech practices.",
      linkedin: "#",
      email: "emma@techethix.com"
    }
  ];

  return <VisionTeamSection teamMembers={teamMembers} />;
}
