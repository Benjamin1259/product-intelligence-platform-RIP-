"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    name: "Onboarding Optimization",
    score: 92,
    features: [
      "Reduce signup friction",
      "Auto-fill company data",
      "Guided setup wizard",
      "Progress tracking UI",
    ],
  },
  {
    id: 2,
    name: "Payment Reliability",
    score: 84,
    features: [
      "Retry failed payments",
      "Improve error handling",
      "Add payment fallback methods",
    ],
  },
  {
    id: 3,
    name: "Enterprise Integration",
    score: 78,
    features: [
      "SSO integration",
      "API key management",
      "Audit logs dashboard",
    ],
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* LEFT: Projects */}
      <div className="w-1/3 bg-white border-r p-6">
        <h2 className="text-xl font-bold mb-4">
          Ranked Projects
        </h2>

        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`p-3 rounded cursor-pointer border ${
                selectedProject.id === project.id
                  ? "bg-blue-50 border-blue-400"
                  : "bg-white"
              }`}
            >
              <div className="font-medium">
                {project.name}
              </div>
              <div className="text-sm text-gray-500">
                Score: {project.score}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Features */}
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-2">
          {selectedProject.name}
        </h2>

        <p className="text-gray-500 mb-6">
          Ranked feature breakdown
        </p>

        <div className="space-y-3">
          {selectedProject.features.map((feature, idx) => (
            <div
              key={idx}
              className="p-4 bg-white rounded-xl shadow"
            >
              <div className="font-medium">
                {idx + 1}. {feature}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
