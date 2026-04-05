import { ThemeToggle } from "@/components/ThemeToggle";
import { Board } from "@/components/Board";
import Image from "next/image";
import logoIcon from "./avengers2_logo.png";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-sm">
              <Image src={logoIcon} alt="KanBanify Logo" width={32} height={32} className="rounded-md object-contain" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300">
              KanBanify
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>
      
      <main className="flex flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <Board />
      </main>
    </div>
  );
}
