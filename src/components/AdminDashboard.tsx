"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Eye,
  EyeOff,
  LogOut,
  Phone,
  RefreshCw,
  Search,
} from "lucide-react";
import { Container } from "./Container";
import { CustomSelect } from "./CustomSelect";
import { Logo } from "./Logo";
import type { CallSubmission, SubmissionStatus } from "@/lib/submissions-store";

const TIME_FILTERS = [
  { label: "All Times", value: "all" },
  { label: "Morning", value: "morning" },
  { label: "Afternoon", value: "afternoon" },
  { label: "Evening", value: "evening" },
  { label: "Flexible", value: "flexible" },
];

export function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [submissions, setSubmissions] = useState<CallSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>("all");

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/admin/submissions", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) {
        setLoadError("Failed to load submissions.");
        return;
      }
      const data = (await res.json()) as {
        submissions: CallSubmission[];
      };
      setSubmissions(data.submissions ?? []);
    } catch {
      setLoadError("Network error while loading submissions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchSubmissions();
    }
  }, [authenticated, fetchSubmissions]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Invalid credentials.");
        return;
      }

      setPassword("");
      setAuthenticated(true);
    } catch {
      setLoginError("Unable to sign in right now.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setSubmissions([]);
  };

  const handleToggleStatus = async (item: CallSubmission) => {
    const nextStatus: SubmissionStatus = item.status === "new" ? "called" : "new";
    setSubmissions((prev) =>
      prev.map((row) => (row.id === item.id ? { ...row, status: nextStatus } : row)),
    );

    try {
      const res = await fetch("/api/admin/submissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status: nextStatus }),
      });
      if (!res.ok) {
        await fetchSubmissions();
      }
    } catch {
      await fetchSubmissions();
    }
  };

  const handleExportCsv = () => {
    if (filteredSubmissions.length === 0) return;

    const escapeCsv = (value: string) => `"${value.replace(/"/g, '""')}"`;

    const headers = [
      "Submitted Date",
      "Status",
      "Restaurant Name",
      "Contact Name",
      "Phone",
      "Location",
      "Preferred Call Time",
      "Notes",
    ];

    const rows = filteredSubmissions.map((item) => [
      new Date(item.createdAt).toLocaleString(),
      item.status,
      item.restaurantName,
      item.name,
      item.phone,
      item.location,
      item.preferredTime,
      item.notes || "",
    ]);

    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map((cell) => escapeCsv(String(cell))).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `ajax-digitech-leads-${dateStamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (
        timeFilter !== "all" &&
        !item.preferredTime.toLowerCase().includes(timeFilter)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.restaurantName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q)
      );
    });
  }, [submissions, searchQuery, timeFilter, statusFilter]);

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-bg py-10">
        <Container size="wide" className="flex items-center justify-between">
          <Link href="/" aria-label="Back to Ajax Digitech portfolio">
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-body transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to Site</span>
          </Link>
        </Container>

        <Container size="narrow" className="my-auto py-16">
          <div className="mx-auto max-w-md border border-hairline p-8 md:p-10">
            <p className="eyebrow mb-3">/// Admin Access</p>
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-white">
              Sign in
            </h1>
            <p className="mt-2 text-sm font-light text-body">
              View and manage restaurant call requests.
            </p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              <div>
                <label htmlFor="admin-email" className="stat-title mb-2 block text-body">
                  Username
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="stat-title mb-2 block text-body">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full rounded-none border border-hairline bg-white/[0.03] px-4 py-3 pr-11 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 inline-flex w-11 items-center justify-center text-body transition-colors hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {loginError && (
                <p
                  role="alert"
                  className="border border-silver/30 bg-white/[0.03] px-4 py-2.5 text-xs text-ink"
                >
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="btn-premium disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{loggingIn ? "Signing In..." : "Sign In"}</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </form>
          </div>
        </Container>

        <div />
      </div>
    );
  }

  const newCount = submissions.filter((s) => s.status === "new").length;

  return (
    <div className="min-h-screen bg-bg pb-16 md:pb-20">
      <header className="hairline-b sticky top-0 z-30 bg-bg/95 backdrop-blur-md">
        <Container size="wide" className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Link href="/" aria-label="Back to Ajax Digitech portfolio">
                <Logo />
              </Link>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-silver sm:inline">
                /// Call Submissions
              </span>
            </div>

            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 border border-hairline px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-body transition-colors hover:border-silver/40 hover:text-white sm:hidden"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Site</span>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-2.5">
            <Link
              href="/"
              className="hidden min-h-[40px] items-center justify-center gap-1.5 border border-hairline px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-body transition-colors hover:border-silver/40 hover:text-white sm:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Site</span>
            </Link>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredSubmissions.length === 0}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-hairline px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-silver transition-colors hover:border-silver/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:tracking-[0.2em]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="truncate">Export CSV</span>
            </button>

            <button
              type="button"
              onClick={fetchSubmissions}
              disabled={loading}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-hairline px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-body transition-colors hover:border-silver/40 hover:text-white disabled:opacity-50 sm:px-3.5 sm:tracking-[0.2em]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 shrink-0 ${loading ? "animate-spin" : ""}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-divider px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-ink transition-colors hover:border-silver/50 hover:text-white sm:px-3.5 sm:tracking-[0.2em]"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </Container>
      </header>

      <Container size="wide" className="pt-8 md:pt-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-2">/// Incoming Leads</p>
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-white md:text-4xl">
              Call Requests
            </h1>
          </div>

          <div className="grid grid-cols-2 items-center border border-hairline sm:flex sm:gap-6 sm:px-5 sm:py-3">
            <div className="px-4 py-3 sm:p-0">
              <span className="stat-caption block">Total</span>
              <span className="font-display text-xl font-bold text-white">
                {submissions.length}
              </span>
            </div>
            <div className="border-l border-hairline px-4 py-3 sm:border-l sm:pl-6 sm:py-0">
              <span className="stat-caption block">New</span>
              <span className="font-display text-xl font-bold text-silver">{newCount}</span>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 grid gap-3 border border-hairline p-3 sm:mt-8 sm:p-4 md:grid-cols-[1fr_220px_auto] md:items-center md:gap-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-body"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by restaurant, name, phone, or city..."
              className="min-h-[44px] w-full rounded-none border border-hairline bg-white/[0.03] py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-body/50 transition-colors focus:border-silver/50 focus:outline-none"
            />
          </div>

          <CustomSelect
            ariaLabel="Filter by preferred call time"
            value={timeFilter}
            options={TIME_FILTERS}
            onChange={setTimeFilter}
          />

          <div className="grid grid-cols-3 gap-1 border border-hairline p-1 md:flex">
            {(["all", "new", "called"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`min-h-[36px] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  statusFilter === status
                    ? "bg-white/[0.08] text-white"
                    : "text-body hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {loadError && (
          <p className="mt-6 border border-silver/30 px-4 py-3 text-sm text-ink">
            {loadError}
          </p>
        )}

        {/* Submissions List */}
        <div className="mt-6 border border-hairline">
          {loading && submissions.length === 0 ? (
            <p className="p-8 text-center text-sm font-light text-body md:p-10">
              Loading call requests...
            </p>
          ) : filteredSubmissions.length === 0 ? (
            <p className="p-8 text-center text-sm font-light text-body md:p-10">
              No call submissions match your current filter.
            </p>
          ) : (
            filteredSubmissions.map((item, idx) => (
              <div
                key={item.id}
                className={`grid gap-4 p-5 md:grid-cols-12 md:items-center md:gap-5 md:p-6 ${
                  idx > 0 ? "hairline-t" : ""
                }`}
              >
                <div className="md:col-span-4">
                  <p className="eyebrow mb-1">{item.location}</p>
                  <h2 className="font-display text-xl font-bold text-white">
                    {item.restaurantName}
                  </h2>
                  <p className="mt-1 text-sm font-light text-body">{item.name}</p>
                </div>

                <div className="space-y-1 md:col-span-3">
                  <a
                    href={`tel:${item.phone}`}
                    className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-silver" strokeWidth={1.5} aria-hidden="true" />
                    <span>{item.phone}</span>
                  </a>
                  <p className="font-mono text-[11px] text-silver">{item.preferredTime}</p>
                </div>

                <div className="md:col-span-3">
                  {item.notes ? (
                    <p className="text-xs font-light leading-relaxed text-body">
                      {item.notes}
                    </p>
                  ) : (
                    <span className="text-xs font-light text-body/50">No notes</span>
                  )}
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-body/70">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex pt-1 md:col-span-2 md:justify-end md:pt-0">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(item)}
                    className={`inline-flex min-h-[40px] w-full items-center justify-center gap-2 border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors md:w-auto ${
                      item.status === "called"
                        ? "border-silver/40 bg-white/[0.05] text-white"
                        : "border-hairline text-silver hover:border-silver/40 hover:text-white"
                    }`}
                  >
                    {item.status === "called" && (
                      <Check className="h-3 w-3 text-silver" strokeWidth={2} aria-hidden="true" />
                    )}
                    <span>{item.status === "called" ? "Called" : "Mark Called"}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </Container>
    </div>
  );
}
