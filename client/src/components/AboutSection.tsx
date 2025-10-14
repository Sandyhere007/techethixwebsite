import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Lightbulb, Target, Users } from "lucide-react";

interface Milestone {
  year: string;
  title: string;
  description: string;
}

const milestones: Milestone[] = [
  {
    year: "2020",
    title: "The Beginning",
    description: "Founded with a vision to make ethical technology accessible to all businesses"
  },
  {
    year: "2022",
    title: "Rapid Growth",
    description: "Expanded our team and services, helping 50+ businesses transform digitally"
  },
  {
    year: "2024",
    title: "Industry Leader",
    description: "Recognized as a trusted partner for SMEs seeking ethical tech solutions"
  }
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-card via-background to-muted/20 relative overflow-hidden" id="about">
      {/* Decorative background */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            About Techethix
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Born from a belief in ethical innovation, we're dedicated to supporting SMEs and startups with technology that prioritizes both progress and principles.
          </p>
        </motion.div>

        {/* Core Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Lightbulb, title: "Innovation", description: "Cutting-edge solutions for modern challenges" },
            { icon: Target, title: "Ethics First", description: "Transparent and responsible technology practices" },
            { icon: Users, title: "Partnership", description: "Your success is our success" }
          ].map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.05,
                  rotateY: 5 
                }}
              >
                <Card className="p-6 text-center hover-elevate active-elevate-2 transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <motion.div 
                    className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 relative z-10"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground relative z-10">{value.title}</h3>
                  <p className="text-sm text-muted-foreground relative z-10">{value.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="font-serif text-3xl font-bold text-center mb-12 text-foreground">Our Journey</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20 md:left-1/2 md:-translate-x-1/2" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <Card className="p-6 hover-elevate active-elevate-2 transition-all duration-300 group relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="font-bold text-2xl text-primary mb-2 relative z-10">{milestone.year}</div>
                      <h4 className="font-semibold text-lg mb-2 text-foreground relative z-10">{milestone.title}</h4>
                      <p className="text-sm text-muted-foreground relative z-10">{milestone.description}</p>
                    </Card>
                  </div>
                  
                  <div className="w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/50 z-10 absolute left-8 md:left-1/2 md:-translate-x-1/2" />
                  
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
