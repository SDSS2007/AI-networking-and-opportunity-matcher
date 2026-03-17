import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import FilterBar from "../components/results/FilterBar";
import OpportunityCard from "../components/results/OpportunityCard";

export default function Results() {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const stored = sessionStorage.getItem("matchResults");
    if (stored) {
      setRecommendations(JSON.parse(stored));
    } else {
      navigate("/Profile");
    }
  }, [navigate]);

  const filtered = filter === "All"
    ? recommendations
    : recommendations.filter(r => r.opportunity?.type === filter);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <Link to="/Profile">
              <Button variant="ghost" size="sm" className="-ml-2 text-muted-foreground mb-2">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Edit Profile
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Your Matches</h1>
                <p className="text-sm text-muted-foreground">
                  {recommendations.length} opportunities matched to your profile
                </p>
              </div>
            </div>
          </div>
          <Link to="/Profile">
            <Button variant="outline" size="sm" className="rounded-lg">
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Re-match
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <FilterBar activeFilter={filter} onFilterChange={setFilter} />
        </motion.div>

        {/* Results */}
        <div className="space-y-4">
          {filtered.length > 0 ? (
            filtered.map((rec, i) => (
              <OpportunityCard
                key={rec.opportunity?.id || i}
                opportunity={rec.opportunity}
                matchScore={rec.matchScore}
                explanation={rec.explanation}
                index={i}
              />
            ))
          ) : (
            <div className="text-center py-16 text-muted-foreground">
              <p>No opportunities found for this filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}