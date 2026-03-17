import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, Save, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { base44 } from "../api/base44Client";
import { Code, Heart, BookOpen, Rocket } from "lucide-react";
import { useToast } from "../components/ui/use-toast";

const fields = [
  { key: "profile_skills", label: "Skills", icon: Code, placeholder: "e.g. Python, Machine Learning, React, Data Analysis", description: "Technical and soft skills you've developed" },
  { key: "profile_interests", label: "Interests", icon: Heart, placeholder: "e.g. Healthcare AI, Climate Tech, Robotics", description: "Fields and topics you're passionate about" },
  { key: "profile_courses", label: "Courses Taken", icon: BookOpen, placeholder: "e.g. Deep Learning, Computer Vision, Data Structures", description: "Relevant courses from your academic background" },
  { key: "profile_projects", label: "Past Projects", icon: Rocket, placeholder: "e.g. Built an image classification model using CNNs...", description: "Describe your most relevant projects" },
];

export default function ProfileSettings() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState({
    profile_skills: "",
    profile_interests: "",
    profile_courses: "",
    profile_projects: "",
  });

 useEffect(() => {
  try {
    base44.auth.me().then((user) => {
      if (user) {
        setUserData({
          profile_skills: user.profile_skills || "",
          profile_interests: user.profile_interests || "",
          profile_courses: user.profile_courses || "",
          profile_projects: user.profile_projects || "",
        });
      }
      setIsLoading(false);
    }).catch(() => {
      setIsLoading(false);
    });
  } catch (error) {
    console.log(error);
    setIsLoading(false);
  }
}, []);

  const handleSave = async () => {
    setIsSaving(true);
    await base44.auth.updateMe(userData);
    setIsSaving(false);
    toast({ title: "Profile saved!", description: "Your profile has been updated successfully." });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">Profile Settings</h1>
        </div>
        <p className="text-muted-foreground mb-8">
          Update your skills and interests. Your saved profile will be pre-filled when you search for opportunities.
        </p>

        <div className="bg-card rounded-2xl border p-6 md:p-8 shadow-sm space-y-6">
          {fields.map((field) => (
            <div key={field.key} className="space-y-2">
              <Label className="flex items-center gap-2 text-sm font-medium">
                <field.icon className="w-4 h-4 text-primary" />
                {field.label}
              </Label>
              <p className="text-xs text-muted-foreground">{field.description}</p>
              <Textarea
                value={userData[field.key]}
                onChange={(e) => setUserData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
                className="min-h-[80px] resize-none rounded-xl border-border/60 focus:border-primary/40 transition-colors"
              />
            </div>
          ))}

          <Button
            onClick={handleSave}
            disabled={isSaving}
            size="lg"
            className="w-full h-12 text-base font-semibold rounded-xl"
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Save className="w-4 h-4" />
                Save Profile
              </span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}