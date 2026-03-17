import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, GraduationCap, Brain, Target } from "lucide-react";
import { Button } from "../components/ui/button";
import { base44 } from "../api/base44Client";

export default function SignIn() {
  const handleSignIn = () => {
    base44.auth.redirectToLogin(window.location.origin + "/Home");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary/90 to-accent flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            OpportunityAI
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-extrabold text-white leading-tight">
              Discover Your
              <br />
              Perfect Opportunity
            </h2>
            <p className="mt-4 text-white/70 text-lg leading-relaxed">
              AI-powered matching connects your unique background to internships, research programs, and competitions that truly fit you.
            </p>
          </motion.div>

          <div className="space-y-4">
            {[
              { icon: Brain, text: "Semantic AI matching — not just keywords" },
              { icon: Target, text: "Personalized explanations for every match" },
              { icon: GraduationCap, text: "Internships, research, scholarships & more" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-3 text-white/80"
              >
                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/40 text-xs">
          © 2026 OpportunityAI. All rights reserved.
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2 font-bold text-xl mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            OpportunityAI
          </div>

          <h1 className="text-3xl font-extrabold mb-2">Welcome back</h1>
          <p className="text-muted-foreground mb-10">
            Sign in to find opportunities matched to your profile.
          </p>

          <Button
            onClick={handleSignIn}
            size="lg"
            className="w-full h-13 text-base font-semibold rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Sign In to Continue
          </Button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            New here? An account will be created automatically after sign in.
          </p>
        </motion.div>
      </div>
    </div>
  );
}