"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    name: "Onboarding Optimization",
    score: 92,
    risk: "Revenue Risk",
    trend: "+24%",
    owner: "Growth Product",

    executiveSummary:
      "Customer onboarding friction is increasing and impacting activation, enterprise conversion, and support escalation volume.",

    businessImpact: [
      "12% onboarding drop-off increase",
      "$1.2M estimated annual revenue impact",
      "18% of enterprise prospects affected",
    ],

    opportunities: [
      {
        name: "Reduce signup friction",

        issue: {
          title: "Users abandon onboarding before completion",

          summary:
            "Users are dropping out during onboarding because the setup flow feels too long and overly technical for first-time users.",

          solutions: [
            "Reduce required onboarding fields",
            "Add guided onboarding walkthrough",
            "Introduce progress indicators",
            "Auto-fill company information",
          ],
        },

        prdLink: null,
      },

      {
        name: "Auto-fill company data",

        issue: {
          title: "Manual company setup slows onboarding",

          summary:
            "Users spend too much time manually entering company information during setup.",

          solutions: [
            "Integrate company lookup API",
            "Auto-suggest company details",
            "Save onboarding progress automatically",
          ],
        },

        prdLink: null,
      },
    ],

    signalClusters: [
      {
        theme: "Onboarding Friction",

        reasoning:
          "Users struggle with onboarding due to complexity and unclear setup flows.",
      },

      {
        theme: "Setup Complexity",

        reasoning:
          "Enterprise onboarding workflows are creating operational friction and customer confusion.",
      },
    ],
  },

  {
    id: 2,
    name: "Payment Reliability",
    score: 88,
    risk: "Customer Friction",
    trend: "+18%",
    owner: "Platform Payments",

    executiveSummary:
      "Payment reliability issues are impacting transaction success rates and increasing support volume across enterprise accounts.",

    businessImpact: [
      "8% checkout failure increase",
      "Support escalations up 31%",
      "$850K at-risk transaction volume",
    ],

    opportunities: [
      {
        name: "Retry failed payments",

        issue: {
          title: "Checkout failures reduce conversion",

          summary:
            "Users experience intermittent payment failures during checkout without clear recovery paths.",

          solutions: [
            "Add automatic payment retries",
            "Improve payment error messaging",
            "Add fallback payment methods",
          ],
        },

        prdLink: null,
      },

      {
        name: "Improve error handling",

        issue: {
          title: "Payment errors lack clarity",

          summary:
            "Users receive unclear payment failure messages that do not explain how to resolve the issue.",

          solutions: [
            "Improve payment error copy",
            "Add troubleshooting guidance",
            "Provide retry CTA",
          ],
        },

        prdLink: "/prd/payment-reliability",
      },
    ],

    signalClusters: [
      {
        theme: "Payment Failures",

        reasoning:
          "Recurring checkout failures are impacting transaction completion rates.",
      },

      {
        theme: "Checkout Recovery Issues",

        reasoning:
          "Customers are abandoning purchases after payment retry failures.",
      },
    ],
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  const [selectedIssue, setSelectedIssue] = useState<any | null>(null);

  const [editedSummary, setEditedSummary] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  const openIssueModal = (issue: any) => {
    setSelectedIssue(issue);
    setEditedSummary(issue.summary);
    setIsEditing(false);
  };

  const closeModal = () => {
    setSelectedIssue(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* LEFT SIDEBAR */}
      <div className="w-1/3 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            Strategic Initiatives
          </h2>

          <button className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
            + Add
          </button>
        </div>

        <div className="space-y-3">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`p-4 rounded border cursor-pointer transition ${
                selectedProject.id === project.id
                  ? "bg-blue-100 border-blue-500"
                  : "bg-white border-gray-200 hover:bg-gray-50"
              }`}
            >
              <div className="font-semibold text-gray-900">
                {project.name}
              </div>

              <div className="text-sm text-gray-700 mt-1">
                Strategic Score: {project.score}
              </div>

              <div className="text-xs text-red-600 font-medium mt-2">
                {project.risk}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          {selectedProject.name}
        </h1>

        {/* EXECUTIVE SUMMARY */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Executive Summary
            </h2>

            <div className="text-sm font-semibold text-green-600">
              Organizational Demand Signals {selectedProject.trend}
            </div>
          </div>

          <div className="text-gray-700 leading-relaxed">
            {selectedProject.executiveSummary}
          </div>
        </div>

        {/* BUSINESS IMPACT */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Business Impact
          </h2>

          <div className="space-y-3">
            {selectedProject.businessImpact.map((impact, idx) => (
              <div
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800"
              >
                {impact}
              </div>
            ))}
          </div>
        </div>

        {/* ALIGNMENT */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Strategic Alignment
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="text-sm text-gray-500 mb-1">
                Alignment Strength
              </div>

              <div className="text-lg font-bold text-green-600">
                High
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <div className="text-sm text-gray-500 mb-1">
                Initiative Owner
              </div>

              <div className="text-lg font-bold text-gray-900">
                {selectedProject.owner}
              </div>
            </div>
          </div>
        </div>

        {/* OPPORTUNITIES */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Strategic Opportunities
          </h2>

          <div className="space-y-4">
            {selectedProject.opportunities.map((feature, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex justify-between items-center mb-3">
                  <div className="font-semibold text-gray-900">
                    {idx + 1}. {feature.name}
                  </div>

                  <div className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                    {selectedProject.risk}
                  </div>
                </div>

                <div className="flex gap-6 text-sm">
                  <button
                    onClick={() => openIssueModal(feature.issue)}
                    className="text-blue-600 hover:underline"
                  >
                    Opportunity Analysis
                  </button>

                  {feature.prdLink ? (
                    <a
                      href={feature.prdLink}
                      className="text-blue-600 hover:underline"
                    >
                      View Investment Brief
                    </a>
                  ) : (
                    <a
                      href="#"
                      className="text-blue-600 hover:underline"
                    >
                      Generate Investment Brief
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SIGNAL THEMES */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Organizational Demand Signals
          </h2>

          <div className="space-y-4">
            {selectedProject.signalClusters.map((cluster, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm"
              >
                <div className="font-semibold text-gray-900 mb-3">
                  {cluster.theme}
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-700 mb-4">
                  <div className="bg-gray-100 p-2 rounded">
                    📌 Jira: 3
                  </div>

                  <div className="bg-gray-100 p-2 rounded">
                    🎧 Support: 2
                  </div>

                  <div className="bg-gray-100 p-2 rounded">
                    💬 Interviews: 1
                  </div>

                  <div className="bg-gray-100 p-2 rounded">
                    📊 Behavioral signals: 2
                  </div>

                  <div className="bg-gray-100 p-2 rounded">
                    ✉️ Email: 1
                  </div>

                  <div className="bg-gray-100 p-2 rounded">
                    🧑‍💼 CRM: 1
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 text-gray-700">
                  {cluster.reasoning}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {selectedIssue && (
        <div className="fixed inset-0 backdrop-blur-md bg-black/10 flex items-center justify-center z-50">
          <div className="bg-white w-[700px] rounded-2xl shadow-2xl p-6">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Opportunity Analysis
              </h2>

              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* ISSUE */}
            <div className="mb-4">
              <div className="text-sm font-semibold text-gray-500 mb-1">
                Strategic Opportunity
              </div>

              <div className="text-lg font-semibold text-gray-900">
                {selectedIssue.title}
              </div>
            </div>

            {/* SUMMARY */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <div className="text-sm font-semibold text-gray-500">
                  Executive Context
                </div>

                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Edit
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditing(false)}
                    className="text-blue-600 text-sm hover:underline"
                  >
                    Save
                  </button>
                )}
              </div>

              {isEditing ? (
                <textarea
                  value={editedSummary}
                  onChange={(e) => setEditedSummary(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 min-h-[120px]"
                />
              ) : (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-700">
                  {editedSummary}
                </div>
              )}
            </div>

            {/* SOLUTIONS */}
            <div className="mb-6">
              <div className="text-sm font-semibold text-gray-500 mb-3">
                Recommended Strategic Actions
              </div>

              <div className="space-y-3">
                {selectedIssue.solutions.map(
                  (solution: string, idx: number) => (
                    <div
                      key={idx}
                      className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-gray-800"
                    >
                      {solution}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-4">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Generate Investment Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}