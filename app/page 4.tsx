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
    <div className="min-h-screen bg-gray-100 flex">

      {/* LEFT: Projects */}
      <div className="w-1/3 bg-white border-r border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Ranked Projects
        </h2>

        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`p-3 rounded cursor-pointer border transition ${
                selectedProject.id === project.id
                  ? "bg-blue-100 border-blue-500"
                  : "bg-white border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="font-semibold text-gray-900">
                {project.name}
              </div>

              <div className="text-sm text-gray-700">
                Score: {project.score}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT: Features */}
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {selectedProject.name}
        </h2>

        <p className="text-gray-700 mb-6">
          Ranked feature breakdown
        </p>

        <div className="space-y-3">
          {selectedProject.features.map((feature, idx) => (
            <div
              key={idx}
              className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm"
            >
              <div className="font-medium text-gray-900">
                {idx + 1}. {feature}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
