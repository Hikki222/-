"use client";

import { useState } from "react";
import { Application } from "@/db/schema";
import { ChevronDown, ChevronUp, Eye } from "lucide-react";

interface AdminTableProps {
  applications: Application[];
}

const STATUS_MAP = {
  pending: { label: "На рассмотрении", cls: "text-yellow-400 bg-yellow-900/20 border-yellow-700/40" },
  approved: { label: "Одобрено", cls: "text-emerald-400 bg-emerald-900/20 border-emerald-700/40" },
  rejected: { label: "Отклонено", cls: "text-red-400 bg-red-900/20 border-red-700/40" },
};

export default function AdminTable({ applications: initialApps }: AdminTableProps) {
  const [apps, setApps] = useState<Application[]>(initialApps);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [loading, setLoading] = useState<number | null>(null);

  const handleStatus = async (id: number, status: "approved" | "rejected") => {
    setLoading(id);
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Ошибка");
      const data = await res.json();
      setApps((prev) => prev.map((a) => (a.id === id ? data.application : a)));
    } catch (e) {
      console.error(e);
      alert("Ошибка при обновлении статуса");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-stone-500 text-xs uppercase tracking-widest border-b border-stone-800">
            <th className="px-6 py-3 text-left">ID</th>
            <th className="px-6 py-3 text-left">Имя</th>
            <th className="px-6 py-3 text-left">Раса</th>
            <th className="px-6 py-3 text-left">Возраст</th>
            <th className="px-6 py-3 text-left">Рост</th>
            <th className="px-6 py-3 text-left">Статус</th>
            <th className="px-6 py-3 text-left">Дата</th>
            <th className="px-6 py-3 text-left">Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-800/60">
          {apps.map((app) => {
            const statusInfo = STATUS_MAP[app.status as keyof typeof STATUS_MAP] ?? STATUS_MAP.pending;
            const isExpanded = expanded === app.id;
            const isLoading = loading === app.id;

            return [
              <tr
                key={app.id}
                className="hover:bg-stone-800/30 transition-colors"
              >
                <td className="px-6 py-4 text-stone-500 font-mono">#{app.id}</td>
                <td className="px-6 py-4 font-semibold text-amber-200">
                  {app.firstName} {app.lastName}
                </td>
                <td className="px-6 py-4 text-stone-300">{app.race}</td>
                <td className="px-6 py-4 text-stone-400">{app.age} лет</td>
                <td className="px-6 py-4 text-stone-400">{app.height} см</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${statusInfo.cls}`}>
                    {statusInfo.label}
                  </span>
                </td>
                <td className="px-6 py-4 text-stone-500 text-xs">
                  {new Date(app.createdAt).toLocaleDateString("ru-RU", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setExpanded(isExpanded ? null : app.id)}
                      className="p-1.5 text-stone-400 hover:text-amber-400 transition-colors cursor-pointer"
                      title="Подробнее"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    {app.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleStatus(app.id, "approved")}
                          disabled={isLoading}
                          className="px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-700/50 rounded hover:bg-emerald-900/30 disabled:opacity-50 cursor-pointer transition-colors"
                        >
                          {isLoading ? "..." : "Одобрить"}
                        </button>
                        <button
                          onClick={() => handleStatus(app.id, "rejected")}
                          disabled={isLoading}
                          className="px-3 py-1 text-xs font-bold text-red-400 border border-red-700/50 rounded hover:bg-red-900/30 disabled:opacity-50 cursor-pointer transition-colors"
                        >
                          {isLoading ? "..." : "Отклонить"}
                        </button>
                      </>
                    )}
                    {app.status !== "pending" && (
                      <button
                        onClick={() => handleStatus(app.id, "approved" === app.status ? "rejected" : "approved")}
                        disabled={isLoading}
                        className="px-3 py-1 text-xs font-bold text-stone-400 border border-stone-700/50 rounded hover:bg-stone-800/50 disabled:opacity-50 cursor-pointer transition-colors"
                      >
                        {isLoading ? "..." : "Изменить"}
                      </button>
                    )}
                  </div>
                </td>
              </tr>,
              isExpanded && (
                <tr key={`${app.id}-detail`} className="bg-stone-900/40">
                  <td colSpan={8} className="px-8 py-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <DetailSection title="Происхождение" value={app.origin} />
                      <DetailSection title="Навыки" value={app.skills} />
                      <DetailSection title="Биография" value={app.biography} className="md:col-span-2" />
                    </div>
                  </td>
                </tr>
              ),
            ];
          })}
        </tbody>
      </table>
    </div>
  );
}

function DetailSection({
  title,
  value,
  className = "",
}: {
  title: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h4 className="text-xs font-bold text-amber-500/70 uppercase tracking-widest mb-2 flex items-center gap-2">
        <ChevronDown className="w-3 h-3" />
        {title}
      </h4>
      <p className="text-stone-300 text-sm leading-relaxed whitespace-pre-wrap">{value}</p>
    </div>
  );
}
