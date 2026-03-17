import React from "react";
import { Button } from "../ui/button";
import { Briefcase, BookOpen, Trophy, GraduationCap, Award, Flame, LayoutGrid } from "lucide-react";

const filters = [
  { value: "All", label: "All", icon: LayoutGrid },
  { value: "Internship", label: "Internships", icon: Briefcase },
  { value: "Research", label: "Research", icon: BookOpen },
  { value: "Competition", label: "Competitions", icon: Trophy },
  { value: "Scholarship", label: "Scholarships", icon: GraduationCap },
  { value: "Fellowship", label: "Fellowships", icon: Award },
  { value: "Hackathon", label: "Hackathons", icon: Flame },
];

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.value;
        return (
          <Button
            key={filter.value}
            variant={isActive ? "default" : "outline"}
            size="sm"
            onClick={() => onFilterChange(filter.value)}
            className={`rounded-full text-sm font-medium transition-all ${
              isActive ? "shadow-md shadow-primary/20" : "hover:bg-secondary"
            }`}
          >
            <filter.icon className="w-3.5 h-3.5 mr-1.5" />
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}   