import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import VisionTeamSection from "@/components/VisionTeamSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  //todo: remove mock functionality - Team members data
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

  //todo: remove mock functionality - Projects data
  const projects = [
    {
      title: "E-Commerce Platform for LocalMart",
      description: "Built a complete online shopping experience with inventory management, payment processing, and real-time analytics for a growing local retailer.",
      technologies: ["React", "Node.js", "Stripe", "MongoDB"]
    },
    {
      title: "AI Chatbot for CustomerCare Inc",
      description: "Developed an intelligent customer service chatbot that reduced response times by 70% and improved customer satisfaction scores.",
      technologies: ["Python", "TensorFlow", "OpenAI", "FastAPI"]
    },
    {
      title: "Digital Transformation for StartupHub",
      description: "Comprehensive migration to cloud infrastructure with automated workflows, saving 40% on operational costs.",
      technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"]
    }
  ];

  //todo: remove mock functionality - Testimonials data
  const testimonials = [
    {
      name: "John Anderson",
      role: "CEO",
      company: "LocalMart",
      content: "Techethix transformed our business completely. Their ethical approach and technical expertise gave us the confidence to go digital."
    },
    {
      name: "Maria Garcia",
      role: "Operations Manager",
      company: "CustomerCare Inc",
      content: "The AI solution they built has been a game-changer. Our team can now focus on complex issues while the chatbot handles routine queries efficiently."
    },
    {
      name: "David Kim",
      role: "Founder",
      company: "StartupHub",
      content: "Working with Techethix felt like having a trusted partner, not just a vendor. They truly understood our needs and delivered beyond expectations."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation onContactClick={scrollToContact} />
      <HeroSection onCTAClick={scrollToContact} />
      <VisionTeamSection teamMembers={teamMembers} />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection projects={projects} testimonials={testimonials} />
      <ContactSection />
      <Footer />
    </div>
  );
}
