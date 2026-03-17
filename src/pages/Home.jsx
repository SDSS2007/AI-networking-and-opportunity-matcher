import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, Target, Brain, ExternalLink, GraduationCap, Briefcase, Trophy, BookOpen } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Semantic analysis connects your unique background to the best-fit opportunities."
  },
  {
    icon: Target,
    title: "Personalized Results",
    description: "Every recommendation is tailored to your skills, interests, and experience."
  },
  {
    icon: Sparkles,
    title: "Clear Explanations",
    description: "Understand exactly why each opportunity is a great match for you."
  }
];

const categories = [
  { icon: Briefcase, label: "Internships", color: "bg-blue-50 text-blue-600" },
  { icon: BookOpen, label: "Research", color: "bg-purple-50 text-purple-600" },
  { icon: Trophy, label: "Competitions", color: "bg-amber-50 text-amber-600" },
  { icon: GraduationCap, label: "Scholarships", color: "bg-emerald-50 text-emerald-600" }
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              AI-Powered Opportunity Discovery
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              Find Your Perfect
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Opportunity
              </span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover internships, research programs, competitions, and scholarships 
              that match your unique skills and interests — powered by AI.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/Profile">
                <Button size="lg" className="h-14 px-10 text-base font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  Start Matching
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Category pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-3"
          >
            {categories.map((cat) => (
              <div key={cat.label} className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full ${cat.color} text-sm font-medium`}>
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <p className="mt-3 text-muted-foreground">Three simple steps to your next big opportunity</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative group"
            >
              <div className="bg-card rounded-2xl border p-8 h-full hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-muted-foreground">
          AI Student Opportunity Matcher — Built with semantic AI matching
        </div>
      </footer>
    </div>
  );
}