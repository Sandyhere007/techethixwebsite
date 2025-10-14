import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Code2, Brain, MessageSquare, Palette, LucideIcon } from "lucide-react";

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

const services: Service[] = [
  {
    title: "Web & App Development",
    description: "Custom websites and applications built with modern technologies",
    icon: Code2,
    features: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"]
  },
  {
    title: "AI & Automation",
    description: "Intelligent solutions to streamline your business operations",
    icon: Brain,
    features: ["Process Automation", "AI Integration", "Data Analytics"]
  },
  {
    title: "IT Consultancy",
    description: "Expert guidance for your digital transformation journey",
    icon: MessageSquare,
    features: ["Strategy Planning", "Tech Stack Selection", "Security Audit"]
  },
  {
    title: "Digital Transformation",
    description: "Comprehensive branding and digital presence enhancement",
    icon: Palette,
    features: ["Brand Strategy", "Digital Marketing", "Cloud Migration"]
  }
];

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
      }
    },
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#0a1628] via-[#0f1e33] to-[#1a2942] relative overflow-hidden" id="services">
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-white">
            Our Services
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  y: -12, 
                  scale: 1.05,
                  rotateZ: index % 2 === 0 ? 2 : -2,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card className="p-8 h-full hover-elevate active-elevate-2 transition-all duration-300 group relative overflow-hidden bg-card/80 backdrop-blur-sm border-primary/20">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    <motion.div 
                      className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-7 h-7 text-primary" />
                    </motion.div>
                    
                    <h3 className="font-serif text-xl font-semibold mb-3 text-white">
                      {service.title}
                    </h3>
                    
                    <p className="text-white/70 mb-4 text-sm">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-white/60 flex items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
