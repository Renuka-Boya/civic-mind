/**
 * @file src/app/(dashboard)/officer/page.tsx
 * @description Officer Dashboard preview page.
 * Displays sample municipal queue metrics and placeholder cases while live AI routing,
 * allotment, and field resolution workflows are under development for upcoming phases.
 */

"use client";

import Link from "next/link";
import { useAuth } from "@/providers/auth-provider";
import { RouteGuard } from "@/features/auth/components/route-guard";
import { Button } from "@/components/ui/button";
import {
  Clock,
  ClipboardList,
  Wrench,
  CheckCircle2,
  LogOut,
  Info,
  MapPin,
} from "lucide-react";

export const dynamic = "force-dynamic";

const SAMPLE_OFFICER_CASES = [
  {
    id: "CM-PREVIEW-101",
    title: "Pothole near Central Bus Junction",
    category: "Road Damage",
    location: "MG Road, Sector 4",
    severity: "High",
    status: "Queued (Preview)",
    reportedAt: "Sample • Today, 09:30 AM",
  },
  {
    id: "CM-PREVIEW-102",
    title: "Broken Streetlight Pole #18",
    category: "Street Light",
    location: "Park Avenue Lane 2",
    severity: "Medium",
    status: "Queued (Preview)",
    reportedAt: "Sample • Yesterday",
  },
  {
    id: "CM-PREVIEW-103",
    title: "Stormwater Drain Blockage",
    category: "Drainage",
    location: "Market Crossroad",
    severity: "Critical",
    status: "Queued (Preview)",
    reportedAt: "Sample • 2 days ago",
  },
];

export default function OfficerDashboardPage() {
  const { profile, logout } = useAuth();

  return (
    <RouteGuard allowedRoles={["officer"]}>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 relative overflow-x-hidden">
        {/* Ambient Background */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-65">
          <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-200/30 blur-[120px] animate-blob" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-emerald-200/20 blur-[150px] animate-blob animation-delay-2000" />
        </div>

        {/* Navigation Bar */}
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-3.5 max-w-6xl mx-auto bg-white/80 border border-white/60 backdrop-blur-2xl rounded-full mt-6 w-[92%] shadow-[0_8px_30px_rgb(163,177,198,0.2)]">
          <div className="flex items-center gap-6">
            <Link href="/" className="font-extrabold text-blue-600 tracking-wider flex items-center gap-1.5 select-none text-base">
              <span className="hidden sm:flex w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>CivicMind</span>
              <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700 px-2.5 py-0.5 rounded-full">
                Officer
              </span>
            </Link>
            <nav className="hidden md:flex bg-slate-100/80 p-1.5 rounded-full border border-slate-200/50 items-center gap-1 text-[10px] font-black uppercase tracking-widest">
              <span className="px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200/50 text-blue-600">
                Dashboard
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
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-700 text-xs font-bold font-mono">
                {profile?.displayName?.[0]?.toUpperCase() || "O"}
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
              Officer Workspace, {profile?.displayName || "Officer"}
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              Municipal field operations layout preview.
            </p>
          </div>

          {/* Under Development Banner */}
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 shadow-sm">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-extrabold">
                Preview Mode — Officer Allotment &amp; Investigation Under Development
              </span>
              <span className="text-xs text-blue-700 leading-relaxed">
                This dashboard currently displays sample placeholder data. Live issue allotment, AI triage, field investigation, and resolution tracking will be activated in upcoming project phases.
              </span>
            </div>
          </div>

          {/* Officer Profile Summary */}
          <div className="clay-card p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Officer Name</span>
              <span className="font-extrabold text-slate-700">{profile?.displayName || "Field Officer"}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Department</span>
              <span className="font-extrabold text-slate-700">{profile?.department || "General Municipal"}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Jurisdiction</span>
              <span className="font-extrabold text-slate-700">
                {[profile?.city, profile?.state].filter(Boolean).join(", ") || "Pending Assignment"}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Portal Mode</span>
              <span className="font-extrabold text-blue-600">Preview (Sample Data)</span>
            </div>
          </div>

          {/* Dummy KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-black uppercase tracking-wider">Pending Queue</span>
                <Clock className="w-4 h-4 text-amber-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">12</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample preview metric</span>
            </div>
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-black uppercase tracking-wider">Assigned Cases</span>
                <ClipboardList className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">0</span>
              <span className="text-[11px] text-slate-400 font-medium">Allotment disabled in phase</span>
            </div>
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-black uppercase tracking-wider">In Investigation</span>
                <Wrench className="w-4 h-4 text-purple-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">3</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample preview metric</span>
            </div>
            <div className="clay-card p-5 flex flex-col gap-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[10px] font-black uppercase tracking-wider">Resolved</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-2xl font-black text-slate-800">24</span>
              <span className="text-[11px] text-slate-400 font-medium">Sample preview metric</span>
            </div>
          </div>

          {/* Sample Queue List */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-800">Sample Municipal Queue (Preview)</h2>
              <span className="text-[10px] font-black uppercase tracking-wider bg-slate-200/70 text-slate-600 px-3 py-1 rounded-full">
                Dummy Data
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {SAMPLE_OFFICER_CASES.map((item) => (
                <div
                  key={item.id}
                  className="clay-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 bg-blue-100/70 px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{item.id}</span>
                      <span className="text-xs text-slate-400 font-semibold">{item.reportedAt}</span>
                    </div>
                    <h3 className="font-extrabold text-slate-800 text-base">{item.title}</h3>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {item.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      Severity: {item.severity}
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </RouteGuard>
  );
}
