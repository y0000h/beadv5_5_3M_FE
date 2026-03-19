import { ReactNode } from "react";
import { useNavigate } from "react-router";
import { useTheme } from "next-themes";
import { Button } from "./button";
import { Film, ArrowLeft, Sun, Moon } from "lucide-react";

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  backUrl?: string | number;
  children?: ReactNode;
  rightElement?: ReactNode;
}

export function Header({ title, showBackButton, backUrl, children, rightElement }: HeaderProps) {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className={`border-b sticky top-0 z-50 transition-colors duration-300 ${isDark ? "bg-slate-900 border-slate-800 backdrop-blur-md" : "bg-white/80 border-slate-200 backdrop-blur-md"}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 md:gap-8 min-w-0">
            {showBackButton && (
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-full transition-colors shrink-0 ${isDark ? "text-white hover:bg-slate-800" : "text-slate-900 hover:bg-slate-200"}`}
                onClick={() => navigate(backUrl as any || -1)}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
            )}
            <div 
              className="flex items-center gap-2 cursor-pointer group shrink-0" 
              onClick={() => navigate("/main")}
            >
              <Film className="w-8 h-8 text-purple-500 group-hover:scale-110 transition-transform" />
              <div className="flex flex-col">
                <span className={`text-xl font-bold tracking-tighter transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                  CineStream
                </span>
                {title && (
                  <span className={`text-[10px] font-bold uppercase tracking-widest text-purple-500 leading-none`}>
                    {title}
                  </span>
                )}
              </div>
            </div>
            {children}
          </div>
          <div className="flex items-center gap-2 shrink-0">
             {rightElement}
             <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className={`transition-colors rounded-full ${isDark ? "text-yellow-400 hover:text-yellow-300 hover:bg-slate-800" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
