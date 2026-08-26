import ApplicationForm from "@/components/ApplicationForm";
import { Scroll, Shield, Sword } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      {/* Hero background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div className="fixed inset-0 bg-black/60 z-0" />

      {/* Animated particles */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full opacity-60 animate-pulse"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${2 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-10 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center items-center gap-4 mb-6">
            <Sword className="text-amber-400 w-8 h-8" />
            <div className="h-px w-16 bg-amber-400/60" />
            <Shield className="text-amber-400 w-10 h-10" />
            <div className="h-px w-16 bg-amber-400/60" />
            <Sword className="text-amber-400 w-8 h-8 scale-x-[-1]" />
          </div>

          <h1 className="text-5xl md:text-6xl font-black text-amber-300 tracking-widest uppercase mb-3 drop-shadow-[0_2px_12px_rgba(251,191,36,0.5)]">
            Стражи Вердикта
          </h1>
          <div className="h-px w-64 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4" />
          <p className="text-amber-100/80 text-lg tracking-wide max-w-xl mx-auto">
            Заполните свиток заявки, чтобы вступить в ряды легендарных искателей приключений
          </p>
          <div className="h-px w-64 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-4" />

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {["Воины", "Маги", "Лучники", "Паладины", "Друиды", "Следопыты"].map((cls) => (
              <span
                key={cls}
                className="px-3 py-1 text-xs font-semibold text-amber-300 border border-amber-500/40 rounded-full bg-amber-900/20 backdrop-blur-sm tracking-wider"
              >
                {cls}
              </span>
            ))}
          </div>
        </header>

        {/* Form card */}
        <div className="relative">
          {/* Decorative corners */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-amber-400/70 rounded-tl-sm z-20" />
          <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-amber-400/70 rounded-tr-sm z-20" />
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-amber-400/70 rounded-bl-sm z-20" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-amber-400/70 rounded-br-sm z-20" />

          <div className="bg-stone-950/80 backdrop-blur-md border border-amber-700/40 rounded-lg shadow-[0_0_60px_rgba(0,0,0,0.8)] p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <Scroll className="text-amber-400 w-6 h-6 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-amber-300 tracking-wide uppercase">
                Свиток Заявителя
              </h2>
              <div className="flex-1 h-px bg-amber-700/40" />
            </div>

            <ApplicationForm />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-amber-900/60 text-sm">
          <p>© Гильдия Героев · Все права защищены · Основана в 3-ю эпоху</p>
        </footer>
      </div>
    </main>
  );
}
