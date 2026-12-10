import { Link } from "react-router-dom";
import {
  Code2,
  ShieldAlert,
  CheckCircle2,
  Activity,
  ArrowUpRight,
  Plus,
  Clock3,
} from "lucide-react";

import { mockReviews } from "../data/mockReviews";

const stats = [
  {
    title: "Total Reviews",
    value: "24",
    subtitle: "All code reviews",
    icon: Code2,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    title: "Issues Detected",
    value: "68",
    subtitle: "Across all reviews",
    icon: ShieldAlert,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    title: "Reviews Completed",
    value: "21",
    subtitle: "Successfully analyzed",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Active Agents",
    value: "4",
    subtitle: "Review specialists",
    icon: Activity,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-indigo-400">
            Welcome to your workspace
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Code Review Dashboard
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Monitor your code quality and AI review activity.
          </p>
        </div>

        <Link
          to="/new-review"
          className="flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
        >
          <Plus size={18} />
          New Review
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-white/10 bg-[#111116] p-5 transition hover:border-white/20"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{stat.title}</p>
                <div className={`rounded-lg p-2 ${stat.bg} ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-white">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-gray-500">{stat.subtitle}</p>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#111116] p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-white">Recent Reviews</h2>
              <p className="mt-1 text-sm text-gray-500">
                Your latest code analysis activity.
              </p>
            </div>

            <Link
              to="/history"
              className="flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300"
            >
              View all <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-6 space-y-3">
            {mockReviews.map((review) => (
              <div
                key={review.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/5 bg-white/[0.02] p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-indigo-500/10 p-3 text-indigo-400">
                    <Code2 size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-white">
                      {review.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {review.language} · {review.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-xs text-gray-400">
                    {review.issues} issues
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      review.severity === "High"
                        ? "bg-red-500/10 text-red-400"
                        : review.severity === "Medium"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-emerald-500/10 text-emerald-400"
                    }`}
                  >
                    {review.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#111116] p-6">
          <div className="flex items-center gap-2">
            <Activity size={19} className="text-indigo-400" />
            <h2 className="font-semibold text-white">Review Council</h2>
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Four specialized reviewers working together.
          </p>

          <div className="mt-6 space-y-5">
            {[
              ["Security Expert", "Checks vulnerabilities", "text-red-400"],
              ["Bug Expert", "Finds logical errors", "text-amber-400"],
              ["Quality Expert", "Improves code structure", "text-blue-400"],
              ["Senior Reviewer", "Creates final report", "text-purple-400"],
            ].map(([name, description, color]) => (
              <div key={name} className="flex items-center gap-3">
                <div className={`h-2 w-2 rounded-full bg-current ${color}`} />
                <div>
                  <p className="text-sm font-medium text-gray-200">{name}</p>
                  <p className="text-xs text-gray-500">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 rounded-lg border border-indigo-500/20 bg-indigo-500/5 p-4">
            <p className="text-sm font-medium text-indigo-300">
              Ready to review?
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-400">
              Submit your code and get multiple AI perspectives.
            </p>
            <Link
              to="/new-review"
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-indigo-500 py-2.5 text-sm font-medium text-white hover:bg-indigo-400"
            >
              Start a Review <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <div className="flex items-center gap-2 text-xs text-gray-600">
        <Clock3 size={14} />
        Dashboard currently displays sample data.
      </div>
    </div>
  );
}