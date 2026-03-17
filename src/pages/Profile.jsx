import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileForm from "../components/profile/ProfileForm";

export default function Profile() {
const navigate = useNavigate();

const [profile, setProfile] = useState({
skills: "",
interests: "",
courses: "",
projects: "",
});

const [isLoading, setIsLoading] = useState(false);

const handleChange = (key, value) => {
setProfile((prev) => ({ ...prev, [key]: value }));
};

const handleSubmit = async () => {
setIsLoading(true);

```
// Simulate AI processing delay
setTimeout(() => {
  const mockResults = [
    {
      title: "Google Software Engineering Internship",
      type: "Internship",
      organization: "Google",
      description:
        "Work on scalable React and distributed systems with global engineering teams.",
    },
    {
      title: "MIT Artificial Intelligence Research Program",
      type: "Research",
      organization: "MIT",
      description:
        "Participate in advanced machine learning and AI research projects.",
    },
    {
      title: "Global Web Development Hackathon",
      type: "Competition",
      organization: "Devpost",
      description:
        "Build innovative full-stack solutions and compete with developers worldwide.",
    },
  ];

  // store results for results page
  sessionStorage.setItem("matchResults", JSON.stringify(mockResults));

  navigate("/results");
}, 1500);
```

};

return (
  <div className="min-h-screen flex justify-center items-start pt-10 px-4">
    <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
      
      <h1 className="text-2xl font-semibold mb-6 text-center">
        Build Your Profile
      </h1>

      <ProfileForm
        profile={profile}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />

    </div>
  </div>
);
}