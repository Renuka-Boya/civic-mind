/**
 * @file src/components/dashboard/ReportTimeline.tsx
 * @description Report status tracker for citizen reports (pre-AI / pre-allotment stage).
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, FileText, Clock, ShieldAlert, CheckCircle } from "lucide-react";
import { CivicReport } from "@/types";

interface ReportTimelineProps {
  report: CivicReport;
}

export default function ReportTimeline({ report }: ReportTimelineProps) {
  const status = (report.status || "submitted").toLowerCase();
  const isSubmitted = true;
  const isUnderReview = status !== "draft";
  const isAssigned = !!report.ai?.assignment?.officerId;
  const isResolved = status === "resolved" || status === "closed";

  const steps = [
    {
      id: "submitted",
      label: "Report Submitted",
      description: "Issue details and evidence saved.",
      icon: FileText,
      isCompleted: isSubmitted,
    },
    {
      id: "queued",
      label: "Recorded in Queue",
      description: "Logged in municipal registry.",
      icon: Clock,
      isCompleted: isUnderReview,
    },
    {
      id: "allotment",
      label: "Officer Allotment",
      description: isAssigned
        ? "Assigned to municipal officer."
        : "Pending (scheduled for upcoming phase).",
      icon: ShieldAlert,
      isCompleted: isAssigned,
    },
    {
      id: "resolved",
      label: "Resolution",
      description: isResolved
        ? "Incident resolved and closed."
        : "Awaiting resolution workflow.",
      icon: CheckCircle,
      isCompleted: isResolved,
    },
  ];

  let foundCurrent = false;
  const mappedSteps = steps.map((step) => {
    let isCurrent = false;
    if (!step.isCompleted && !foundCurrent) {
      isCurrent = true;
      foundCurrent = true;
    }
    return { ...step, isCurrent };
  });

  const completedCount = mappedSteps.filter((s) => s.isCompleted).length;

  return (
    <div className="w-full rounded-2xl clay-card p-6">
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        Report Progress
      </h3>

      <div className="relative flex flex-col gap-6 pl-8 md:pl-0 md:flex-row md:justify-between md:gap-4 md:items-start">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-200 hidden md:block z-0" />
        <div className="absolute top-5 left-0 right-0 h-0.5 hidden md:block z-0 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-blue-500"
            initial={{ width: "0%" }}
            animate={{ width: `${(completedCount / mappedSteps.length) * 100}%` }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />
        </div>

        {mappedSteps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.id}
              className="relative z-10 flex md:flex-col items-start md:items-center gap-3 md:gap-2 flex-1 md:text-center"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shrink-0 transition-all ${
                  step.isCompleted
                    ? "bg-emerald-500 border-emerald-500 text-white shadow-md"
                    : step.isCurrent
                      ? "bg-white border-blue-500 text-blue-600 shadow-sm"
                      : "bg-slate-100 border-slate-200 text-slate-400"
                }`}
              >
                {step.isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-extrabold text-slate-800">{step.label}</span>
                <span className="text-[11px] text-slate-500 leading-snug">{step.description}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
