import { useState } from "react";
import { useTheme } from "next-themes";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";
import { Film, User, Cookie, LogOut, Sparkles, Video, ChevronRight } from "lucide-react";
import { Header } from "../components/ui/header";
import { useMovies, useUpcomingMovies } from "../hooks/useMovies";
import { toast } from "sonner";

export function MainPage() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { movies, loading: moviesLoading } = useMovies();
  const { movies: upcomingMovies, loading: upcomingLoading } = useUpcomingMovies();
  const [cookies] = useState(45);
  const [isCreator, setIsCreator] = useState(false);
  const isDark = theme === "dark";

  const handleLogout = () => {
    toast.success("로그아웃 되었습니다.");
    navigate("/");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <Header
        rightElement={
          <div className="flex items-center gap-3">
            {isCreator ? (
              <Button
                variant="outline"
                className={`border-purple-500 font-bold transition-colors ${isDark ? "text-purple-400 hover:bg-purple-900/40" : "text-purple-600 hover:bg-purple-50"}`}
                onClick={() => navigate("/creator")}
              >
                <Video className="w-4 h-4 mr-2" />
                크리에이터 관리
              </Button>
            ) : (
              <Button
                variant="outline"
                className={`border-purple-500 font-bold transition-colors ${isDark ? "text-purple-400 hover:bg-purple-900/40" : "text-purple-600 hover:bg-purple-50"}`}
                onClick={() => navigate("/mypage", { state: { tab: "creator" } })}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                크리에이터 신청
              </Button>
            )}
            <div 
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full border cursor-pointer transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}
              onClick={() => navigate("/cookies")}
            >
              <Cookie className="w-4 h-4 text-amber-400" />
              <span className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-700"}`}>{cookies}</span>
              <span className="text-purple-500 font-bold text-xs">+</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/mypage")}
              className={`transition-colors rounded-full ${isDark ? "text-slate-400 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}
            >
              <User className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className={`transition-colors rounded-full ${isDark ? "text-red-400 hover:text-red-300" : "text-red-600 hover:text-red-700"}`}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        }
      >
        <nav className="hidden md:flex gap-6 ml-4">
          <Button
            variant="ghost"
            className={`hover:text-purple-400 transition-colors ${isDark ? "text-white" : "text-slate-700"}`}
            onClick={() => navigate("/search")}
          >
            둘러보기
          </Button>
          <Button
            variant="ghost"
            className={`hover:text-purple-400 transition-colors ${isDark ? "text-white" : "text-slate-700"}`}
            onClick={() => navigate("/all-movies")}
          >
            모든 영화
          </Button>
        </nav>
      </Header>

      <main className="container mx-auto px-6 py-8">
        {/* Creator Toggle */}
        <div className="mb-8 flex items-center justify-between bg-slate-100 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
           <div className="flex items-center gap-2">
             <Video className="w-5 h-5 text-purple-500" />
             <span className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>크리에이터 모드 미리보기 (임시 토글)</span>
           </div>
           <Switch checked={isCreator} onCheckedChange={setIsCreator} />
        </div>

        {/* Hero Section */}
        <section className="mb-12 relative rounded-3xl overflow-hidden aspect-[21/9] flex items-center shadow-2xl group">
          <img
            src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1600&h=600&fit=crop"
            alt="Hero Movie"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
          <div className="relative z-10 px-12 max-w-2xl">
            <Badge className="mb-4 bg-purple-600 text-white border-none px-3 py-1">지금 가장 핫한 영화</Badge>
            <h2 className="text-6xl font-black text-white mb-4 tracking-tighter">밤의 속삭임</h2>
            <p className="text-slate-200 text-lg mb-8 leading-relaxed">
              조용한 시골 마을, 한 탐정이 가려진 진실을 파헤칩니다. 
              숨막히는 긴장감과 반전의 연속, CineStream 단독 상영.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 h-14 px-8 text-lg font-bold text-white shadow-xl shadow-purple-900/20 transition-transform active:scale-95" onClick={() => navigate("/movie/1")}>
                관람하기
              </Button>
              <Button size="lg" variant="ghost" className="h-14 px-8 text-lg font-bold border border-white/40 text-white hover:bg-white/10 backdrop-blur-md transition-all active:scale-95">
                정보 보기
              </Button>
            </div>
          </div>
        </section>

        {/* Now Showing Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <h3 className={`text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>현재 상영 중인 영화</h3>
            </div>
            <Button variant="ghost" className="font-bold text-purple-500 hover:text-purple-400" onClick={() => navigate("/all-movies")}>
              전체 보기 →
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {moviesLoading ? (
               Array(6).fill(0).map((_, i) => (
                 <div key={i} className="aspect-[2/3] animate-pulse bg-slate-200 dark:bg-slate-800 rounded-2xl" />
               ))
            ) : (
              movies.map((movie) => (
                <Card
                  key={movie.id}
                  className={`group cursor-pointer border-none transition-all duration-300 hover:-translate-y-2 bg-transparent shadow-none`}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                >
                  <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-purple-500/20">
                    <img
                      src={movie.poster}
                      alt={movie.title.toString()}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <Button className={`w-full font-bold shadow-lg ${isDark ? "bg-white text-slate-950 hover:bg-slate-200" : "bg-purple-600 text-white hover:bg-purple-700"}`}>
                        티켓 예매
                      </Button>
                    </div>
                  </div>
                  <div>
                    <h4 className={`font-bold text-lg truncate mb-1 transition-colors group-hover:text-purple-500 ${isDark ? "text-white" : "text-slate-900"}`}>{movie.title}</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">{movie.genre}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-amber-400 font-bold">★</span>
                        <span className={isDark ? "text-slate-300" : "text-slate-700"}>{movie.rating}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>

        {/* Upcoming Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Video className="w-6 h-6 text-purple-500" />
              <h3 className={`text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>상영 예정작</h3>
            </div>
            <Button variant="ghost" className="font-bold text-slate-500 hover:text-slate-400">
              달력 보기
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingLoading ? (
               Array(4).fill(0).map((_, i) => (
                 <div key={i} className="h-32 animate-pulse bg-slate-200 dark:bg-slate-800 rounded-2xl" />
               ))
            ) : (
              upcomingMovies.map((movie) => (
                <Card
                  key={movie.id}
                  className={`overflow-hidden border-none transition-all duration-300 hover:shadow-xl ${isDark ? "bg-slate-900" : "bg-white shadow-md border-slate-100 hover:border-purple-200"}`}
                  onClick={() => navigate(`/movie/${movie.id}`)}
                >
                  <div className="flex h-32">
                    <div className="w-24 shrink-0">
                      <img src={movie.poster} alt={movie.title.toString()} className="w-full h-full object-cover" />
                    </div>
                    <CardContent className="p-4 flex flex-col justify-between min-w-0">
                      <div>
                        <h4 className={`font-bold truncate mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{movie.title}</h4>
                        <p className="text-xs text-slate-500 truncate">{movie.creator} • {movie.genre}</p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5">
                          <Badge variant="outline" className="text-[10px] h-5 border-purple-500/30 text-purple-500">OPEN D-7</Badge>
                          <span className={`text-[10px] font-bold ${isDark ? "text-slate-400" : "text-slate-600"}`}>{movie.schedule}</span>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))
            )}
          </div>
        </section>

        {/* Banner Section */}
        <section className={`rounded-3xl p-12 text-center relative overflow-hidden shadow-2xl transition-colors duration-500 ${isDark ? "bg-gradient-to-br from-purple-900/40 via-indigo-900/40 to-blue-900/40 border border-white/5" : "bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600"}`}>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 relative z-10 tracking-tight">당신의 이야기를 영화로 만드세요</h2>
          <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto relative z-10 font-medium">
            전 세계 사람들에게 당신의 감동을 전하고, 
            당당한 크리에이터가 되어보세요. CineStream이 함께합니다.
          </p>
          <Button size="lg" className={`h-14 px-12 text-xl font-black relative z-10 shadow-xl transition-transform hover:scale-105 ${isDark ? "bg-white text-purple-900 hover:bg-slate-100" : "bg-white text-purple-600 hover:bg-slate-100"}`} onClick={() => navigate("/mypage", { state: { tab: "creator" } })}>
            지금 시작하기
          </Button>
        </section>
      </main>
    </div>
  );
}