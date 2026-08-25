import { db } from "@/db";
import { applications } from "@/db/schema";
import { desc } from "drizzle-orm";
import { Shield, Scroll, Users } from "lucide-react";
import AdminTable from "@/components/AdminTable";

export const dynamic = "force-dynamic";

async function getApplications() {
  return db.select().from(applications).orderBy(desc(applications.createdAt));
}

export default async function AdminPage() {
  const apps = await getApplications();

  const pending = apps.filter((a) => a.status === "pending").length;
  const approved = apps.filter((a) => a.status === "approved").length;
  const rejected = apps.filter((a) => a.status === "rejected").length;

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      {/* Top bar */}
      <header className="bg-stone-900 border-b border-amber-700/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="text-amber-400 w-7 h-7" />
            <div>
              <h1 className="text-xl font-black text-amber-300 tracking-wider uppercase">
                Совет Гильдии
              </h1>
              <p className="text-stone-500 text-xs">Управление заявками</p>
            </div>
          </div>
          <a
            href="/"
            className="flex items-center gap-2 px-4 py-2 text-sm text-amber-400 border border-amber-700/50 rounded-lg hover:bg-amber-900/20 transition-colors"
          >
            <Scroll className="w-4 h-4" />
            На главную
          </a>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Всего заявок" value={apps.length} color="amber" icon={<Users className="w-5 h-5" />} />
          <StatCard label="На рассмотрении" value={pending} color="yellow" icon="⏳" />
          <StatCard label="Одобрено" value={approved} color="emerald" icon="✅" />
          <StatCard label="Отклонено" value={rejected} color="red" icon="❌" />
        </div>

        {/* Table */}
        <div className="bg-stone-900/80 border border-amber-700/20 rounded-xl shadow-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-800 flex items-center gap-3">
            <Scroll className="text-amber-500 w-5 h-5" />
            <h2 className="font-bold text-amber-300 tracking-wide uppercase text-sm">
              Список заявителей
            </h2>
          </div>

          {apps.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-stone-600">
              <Scroll className="w-12 h-12 mb-4 opacity-30" />
              <p className="text-lg">Заявок пока нет</p>
              <p className="text-sm mt-1">Ждём отважных героев...</p>
            </div>
          ) : (
            <AdminTable applications={apps} />
          )}
        </div>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  color,
  icon,
}: {
  label: string;
  value: number;
  color: "amber" | "yellow" | "emerald" | "red";
  icon: React.ReactNode;
}) {
  const colorMap = {
    amber: "text-amber-400 border-amber-700/30 bg-amber-900/10",
    yellow: "text-yellow-400 border-yellow-700/30 bg-yellow-900/10",
    emerald: "text-emerald-400 border-emerald-700/30 bg-emerald-900/10",
    red: "text-red-400 border-red-700/30 bg-red-900/10",
  };
  return (
    <div className={`rounded-xl border p-4 ${colorMap[color]}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-stone-400 text-xs uppercase tracking-wider">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <p className="text-3xl font-black">{value}</p>
    </div>
  );
}
