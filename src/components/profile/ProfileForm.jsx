import React from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Sparkles, Code, Heart, BookOpen, Rocket } from "lucide-react";

const fields = [
  {
    key: "skills",
    label: "Skills",
    icon: Code,
    placeholder: "e.g. Python, Machine Learning, React, Data Analysis, TensorFlow",
    description: "Technical and soft skills you've developed"
  },
  {
    key: "interests",
    label: "Interests",
    icon: Heart,
    placeholder: "e.g. Healthcare AI, Climate Tech, Robotics, Natural Language Processing",
    description: "Fields and topics you're passionate about"
  },
  {
    key: "courses",
    label: "Courses Taken",
    icon: BookOpen,
    placeholder: "e.g. Deep Learning, Computer Vision, Data Structures, Linear Algebra",
    description: "Relevant courses from your academic background"
  },
  {
    key: "projects",
    label: "Past Projects",
    icon: Rocket,
    placeholder: "e.g. Built an image classification model using CNNs for detecting pneumonia in chest X-rays. Developed a recommendation system for an e-commerce platform.",
    description: "Describe your most relevant projects"
  }
];

export default function ProfileForm({ profile, onChange, onSubmit, isLoading }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      {fields.map((field) => (
        <div key={field.key} className="space-y-2">
          <Label className="flex items-center gap-2 text-sm font-medium">
            <field.icon className="w-4 h-4 text-primary" />
            {field.label}
          </Label>
          <p className="text-xs text-muted-foreground">{field.description}</p>
          <Textarea
            value={profile[field.key]}
            onChange={(e) => onChange(field.key, e.target.value)}
            placeholder={field.placeholder}
            className="min-h-[80px] resize-none rounded-xl border-border/60 focus:border-primary/40 transition-colors"
            required
          />
        </div>
      ))}
      
      <Button
        type="submit"
        size="lg"
        disabled={isLoading}
        className="w-full h-14 text-base font-semibold rounded-xl shadow-lg shadow-primary/20"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing Your Profile...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Find Opportunities
          </span>
        )}
      </Button>
    </form>
  );
}