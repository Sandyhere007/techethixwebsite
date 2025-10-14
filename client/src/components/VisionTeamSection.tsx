import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Linkedin, Mail } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  linkedin?: string;
  email?: string;
}

interface VisionTeamSectionProps {
  teamMembers: TeamMember[];
}

export default function VisionTeamSection({ teamMembers }: VisionTeamSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 bg-gradient-to-br from-card via-background to-card/50 relative overflow-hidden" id="vision">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Our Vision
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              At Techethix, we blend innovation with integrity. Our goal is to make technology accessible, ethical, and empowering for small and local businesses.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that every business deserves cutting-edge digital solutions built on a foundation of trust and transparency.
            </p>
          </motion.div>

          {/* Team */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="font-serif text-3xl font-bold mb-8 text-foreground">
              Meet Our Team
            </h3>
            <div className="grid gap-6">
              {teamMembers.map((member, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, rotateY: 2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="p-6 hover-elevate active-elevate-2 transition-all duration-300 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="flex items-start gap-4 relative z-10">
                      <Avatar className="w-16 h-16 border-2 border-primary/50 group-hover:border-primary transition-colors">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg text-foreground">{member.name}</h4>
                        <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                        <p className="text-sm text-muted-foreground mb-3">{member.bio}</p>
                        <div className="flex gap-3">
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                              data-testid={`link-linkedin-${index}`}
                            >
                              <Linkedin className="w-4 h-4" />
                            </a>
                          )}
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className="text-muted-foreground hover:text-primary transition-colors"
                              data-testid={`link-email-${index}`}
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
