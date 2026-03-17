import React from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { Calendar, ExternalLink, Sparkles, Briefcase, BookOpen, Trophy, GraduationCap, Flame, Award } from "lucide-react";
import { format } from "date-fns";

const typeConfig = {
  Internship: { icon: Briefcase, color: "bg-blue-50 text-blue-700 border-blue-200" },
  Research: { icon: BookOpen, color: "bg-purple-50 text-purple-700 border-purple-200" },
  Competition: { icon: Trophy, color: "bg-amber-50 text-amber-700 border-amber-200" },
  Scholarship: { icon: GraduationCap, color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  Fellowship: { icon: Award, color: "bg-rose-50 text-rose-700 border-rose-200" },
  Hackathon: { icon: Flame, color: "bg-orange-50 text-orange-700 border-orange-200" },
};

function ScoreBadge({ score }) {
  const pct = Math.round(score * 100);
  let color = "text-muted-foreground bg-muted";
  if (pct >= 80) color = "text-emerald-700 bg-emerald-50";
  else if (pct >= 60) color = "text-blue-700 bg-blue-50";
  else if (pct >= 40) color = "text-amber-700 bg-amber-50";

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${color}`}>
      <Target className="w-3.5 h-3.5" />
      {pct}% Match
    </div>
  );
}

import { Target } from "lucide-react";

export default function OpportunityCard({ opportunity, matchScore, explanation, index }) {
  const config = typeConfig[opportunity.type] || typeConfig.Internship;
  const TypeIcon = config.icon;
  const deadlineDate = opportunity.deadline ? new Date(opportunity.deadline) : null;
  const isExpired = deadlineDate && deadlineDate < new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 border-border/60">
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Badge variant="outline" className={`${config.color} border text-xs font-medium`}>
                    <TypeIcon className="w-3 h-3 mr-1" />
                    {opportunity.type}
                  </Badge>
                  {deadlineDate && (
                    <Badge variant="outline" className={`text-xs ${isExpired ? "text-destructive border-destructive/30" : "text-muted-foreground"}`}>
                      <Calendar className="w-3 h-3 mr-1" />
                      {isExpired ? "Expired" : format(deadlineDate, "MMM d, yyyy")}
                    </Badge>
                  )}
                </div>
                <h3 className="text-lg font-semibold leading-tight">{opportunity.title}</h3>
                {opportunity.organization && (
                  <p className="text-sm text-muted-foreground mt-0.5">{opportunity.organization}</p>
                )}
              </div>
              <ScoreBadge score={matchScore} />
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5">
              {opportunity.skills_required?.split(",").map((skill) => (
                <span key={skill.trim()} className="px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                  {skill.trim()}
                </span>
              ))}
            </div>

            {/* AI Explanation */}
            <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="text-sm leading-relaxed text-foreground/80">{explanation}</p>
              </div>
            </div>

            {/* Apply */}
            <div className="flex justify-end">
              <a href={opportunity.application_link} target="_blank" rel="noopener noreferrer">
                <Button
                  size="sm"
                  disabled={isExpired}
                  className="rounded-lg font-medium"
                >
                  {isExpired ? "Expired" : "Apply Now"}
                  {!isExpired && <ExternalLink className="w-3.5 h-3.5 ml-1.5" />}
                </Button>
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}