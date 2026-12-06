/**
 * @file src/app/(dashboard)/admin/page.tsx
 * @description Admin Dashboard preview page.
 * Displays sample citywide KPIs, department distribution, and placeholder incidents while
 * AI analytics, routing overrides, and officer management are under development.
 */

"use client";

import Link from "next/link";
import { useAuth } from "@/providers/auth-provider";
import { RouteGuard } from "@/features/auth/components/route-guard";
import { Button } from "@/components/ui/button";
import {
  Building2,
  ClipboardList,
  Users,
  CheckCircle2,
  LogOut,
  Info,
  BarChart3,
} from "lucide-react";

export const dynamic = "force-dynamic";

const SAMPLE_DEPARTMENTS = [
  { name: "Roads & Infrastructure", activeIssues: 18, pendingReview: 7 },
  { name: "Sanitation & Waste", activeIssues: 14, pendingReview: 5 },
  { name: "Water & Drainage", activeIssues: 11, pendingReview: 4 },
  { name: "Street Lighting & Utilities", activeIssues: 9, pendingReview: 3 },
];

const SAMPLE_ADMIN_REPORTS = [
  {
    id: "CM-ADMIN-201",
    title: "Main Arterial Road Resurfacing Needed",
    department: "Roads & Infrastructure",
    city: "Hyderabad",
    status: "Queued (Preview)",
  },
  {
    id: "CM-ADMIN-202",
    title: "Overflowing Waste Bin Near Metro Gate",
    department: "Sanitation & Waste",
    city: "Hyderabad",
    status: "Queued (Preview)",
  },
  {
    id: "CM-ADMIN-203",
    title: "Water Main Leakage at Sector 9",
    department: "Water & Drainage",
    city: "Hyderabad",
    status: "Queued (Preview)",
  },
];

export default function AdminDashboardPage() {
  const { profile, logout } = useAuth();

  return (
    <RouteGuard allowedRoles={["admin"]}>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 relative overflow-x-hidden">
        {/* Ambient Background */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-65">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-200/30 blur-[120px] animate-blob" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-200/20 blur-[150px] animate-blob animation-delay-2000" />
        </div>

        {/* Navigation Bar */}
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-3.5 max-w-6xl mx-auto bg-white/80 border border-white/60 backdrop-blur-2xl rounded-full mt-6 w-[92%] shadow-[0_8px_30px_rgb(163,177,198,0.2)]">
          <div className="flex items-center gap-6">
            <Link href="/" className="font-extrabold text-blue-600 tracking-wider flex items-center gap-1.5 select-none text-base">
              <span className="hidden sm:flex w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>CivicMind</span>
              <span className="text-[10px] font-black uppercase tracking-widest bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                Admin
              </span>
            </Link>
            <nav className="hidden md:flex bg-slate-100/80 p-1.5 rounded-full border border-slate-200/50 items-center gap-1 text-[10px] font-black uppercase tracking-widest">
              <span className="px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200/50 text-blue-600">
                Overview
              </span>
              <Link href="/profile" className="px-4 py-2 rounded-full text-slate-500 hover:text-slate-800 transition-colors">
                Profile
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="flex items-center gap-2 hover:opacity-80 transition"
              title="View Profile"
            >
              <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-700 text-xs font-bold font-mono">
                {profile?.displayName?.[0]?.toUpperCase() || "A"}
              </div>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => logout()}
              className="text-slate-500 hover:bg-slate-100 rounded-full"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-6xl w-[92%] mx-auto pt-36 pb-20 flex flex-col gap-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-800">
              Admin Command Center, {profile?.displayName || "Administrator"}
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              Municipal oversight and executive analytics layout preview.
            </p>
          </div>

          {/* Under Development Banner */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-950 shadow-sm">
            <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-extrabold">
                Preview Mode — Live Analytics, Routing &amp; Officer Management Under Development
              </span>
              <span className="text-xs text-indigo-700 leading-relaxed">
                This console currently displays sample placeholder metrics. Automated AI triage, live department routing, officer allotment, and citywide analytics will be enabled in later timeline phases.
              </span>
            </div>
          </div>

          {/* Dummy Executive KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Total Reports</span>
                <ClipboardList className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">52</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample preview metric</span>
            </div>
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Departments</span>
                <Building2 className="w-4 h-4 text-purple-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">4</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample municipal divisions</span>
            </div>
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Registered Officers</span>
                <Users className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">16</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample preview metric</span>
            </div>
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Resolution Rate</span>
                <CheckCircle2 className="w-4 h-4 text-teal-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">78%</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample preview metric</span>
            </div>
          </div>

          {/* Department Overview (Dummy Data) */}
          <div className="clay-card p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                Department Overview (Sample Data)
              </h2>
              <span className="text-[10px] font-black uppercase tracking-wider bg-slate-200/70 text-slate-600 px-3 py-1 rounded-full">
                Dummy Data
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SAMPLE_DEPARTMENTS.map((dept) => (
                <div
                  key={dept.name}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-slate-800">{dept.name}</span>
                    <span className="text-xs text-slate-500">
                      {dept.pendingReview} pending review
                    </span>
                  </div>
                  <span className="text-sm font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                    {dept.activeIssues} issues
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sample Incidents */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-black text-slate-800">Sample Municipal Reports (Preview)</h2>
            <div className="flex flex-col gap-3">
              {SAMPLE_ADMIN_REPORTS.map((r) => (
                <div
                  key={r.id}
                  className="clay-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-slate-400">{r.id}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                        {r.department}
                      </span>
                    </div>
                    <span className="font-extrabold text-slate-800 text-sm">{r.title}</span>
                    <span className="text-xs text-slate-500">Jurisdiction: {r.city}</span>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200 w-fit">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </RouteGuard>
  );
}
