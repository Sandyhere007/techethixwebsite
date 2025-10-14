import PortfolioSection from '../PortfolioSection';

export default function PortfolioSectionExample() {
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

  return <PortfolioSection projects={projects} testimonials={testimonials} />;
}
