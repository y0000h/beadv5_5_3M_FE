import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { useTheme } from "next-themes";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Search, Compass, Flame, Star, Sparkles, PlayCircle, Sun, Moon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Header } from "../components/ui/header";

import { CATEGORIES, TRENDING_MOVIES, TOP_CREATORS, MOCK_ALL_MOVIES } from "../data/mockData";

export function SearchPage() {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategories, setActiveCategories] = useState<string[]>(["전체"]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleCategory = (cat: string) => {
    if (cat === "전체") {
      setActiveCategories(["전체"]);
      return;
    }

    setActiveCategories(prev => {
      const isSelected = prev.includes(cat);
      let next;
      if (isSelected) {
        next = prev.filter(c => c !== cat);
        if (next.length === 0) next = ["전체"];
      } else {
        next = [...prev.filter(c => c !== "전체"), cat];
      }
      return next;
    });
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const isSearchActive = searchQuery !== "" || (activeCategories.length > 0 && !activeCategories.includes("전체"));

  const filteredMovies = MOCK_ALL_MOVIES.filter(movie => {
    const matchesQuery = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        movie.creator.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategories.includes("전체") || activeCategories.includes(movie.genre);
    return matchesQuery && matchesCategory;
  });

  return (
    <div className={`min-h-screen pb-20 transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <Header title="둘러보기" showBackButton />

      <main className="container mx-auto px-6 py-8">
        {/* Search Hero */}
        <div className="max-w-3xl mx-auto mb-12 text-center scale-95 md:scale-100 transition-transform">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-6 drop-shadow-sm leading-tight">
            어떤 이야기를 찾고 계신가요?
          </h1>
          <div className={`relative group shadow-[0_0_40px_-15px_rgba(168,85,247,0.4)] ${!isDark && "shadow-[0_0_20px_-5px_rgba(168,85,247,0.2)]"} transition-all duration-500`}>
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-purple-400 group-focus-within:text-pink-500 transition-colors" />
            <Input
              placeholder="영화 제목, 크리에이터 제안 등..."
              className={`pl-14 py-8 text-lg rounded-2xl focus:ring-4 focus:ring-purple-500/20 transition-all ${isDark ? "bg-slate-900/80 border-slate-700/50 text-white placeholder:text-slate-500" : "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-sm"}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Categories */}
        <section className="mb-14 sticky top-20 z-10 -mx-6 px-6 py-2 bg-inherit backdrop-blur-md">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategories.includes(cat);
              return (
                <Button
                  key={cat}
                  variant={isSelected ? "default" : "outline"}
                  onClick={() => toggleCategory(cat)}
                  className={`rounded-full px-6 py-5 whitespace-nowrap snap-center transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-none shadow-lg shadow-purple-500/30 ring-2 ring-purple-500/20"
                      : (isDark ? "bg-slate-900 border-slate-700 text-slate-300 hover:text-white hover:border-purple-400" : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-purple-300 shadow-sm")
                  }`}
                >
                  {cat}
                </Button>
              );
            })}
          </div>
        </section>

        {!isSearchActive ? (
          <>
            {/* Trending Section */}
            <section className="mb-16">
              <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
                <div className="flex items-center gap-2">
                  <Flame className="w-6 h-6 text-orange-500" />
                  <h2 className={`text-2xl font-bold transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>이번 주 인기 급상승</h2>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`ml-2 w-8 h-8 rounded-full transition-colors ${isDark ? "bg-slate-800 text-white hover:bg-slate-700" : "bg-slate-200 text-slate-900 hover:bg-slate-300"}`}
                    onClick={() => navigate("/all-movies")}
                  >
                    <Plus className="w-5 h-5" />
                  </Button>
                </div>
                
                <div className="flex items-center gap-2 hidden sm:flex">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className={`rounded-full transition-colors ${isDark ? "bg-slate-900 border-slate-700 text-white hover:bg-slate-800" : "bg-white border-slate-200 text-slate-900 hover:bg-slate-50"}`}
                    onClick={() => scroll("left")}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className={`rounded-full transition-colors ${isDark ? "bg-slate-900 border-slate-700 text-white hover:bg-slate-800" : "bg-white border-slate-200 text-slate-900 hover:bg-slate-50"}`}
                    onClick={() => scroll("right")}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
              
              <div ref={scrollRef} className="flex gap-6 overflow-x-auto snap-x scrollbar-hide pb-6 px-2 -mx-2">
                {[...TRENDING_MOVIES, ...TRENDING_MOVIES].map((movie, idx) => (
                  <Card
                    key={`${movie.id}-${idx}`}
                    className={`min-w-[220px] max-w-[220px] md:min-w-[280px] md:max-w-[280px] shrink-0 snap-center cursor-pointer hover:border-purple-500 hover:-translate-y-2 transition-all duration-300 overflow-hidden group shadow-lg ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}
                    onClick={() => navigate(`/movie/${movie.id}`)}
                  >
                    <div className="aspect-[2/3] relative overflow-hidden">
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-110 group-hover:opacity-80 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <PlayCircle className="w-16 h-16 text-white drop-shadow-lg scale-75 group-hover:scale-100 transition-transform duration-300" />
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-slate-900/80 backdrop-blur-md text-amber-400 border border-slate-700 flex items-center gap-1 shadow-md">
                          <Star className="w-3 h-3 fill-amber-400" /> {movie.rating}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className={`p-5 transition-colors ${isDark ? "bg-gradient-to-b from-slate-900 to-slate-950" : "bg-white"}`}>
                      <h3 className={`font-bold text-lg mb-1 truncate transition-colors group-hover:text-purple-500 ${isDark ? "text-white" : "text-slate-900"}`}>{movie.title}</h3>
                      <div className="flex items-center justify-between mt-3">
                        <p 
                          className={`text-sm transition-colors user-select-none ${isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/creator/1`);
                          }}
                        >
                          {movie.creator}
                        </p>
                        <Badge variant="secondary" className={`${isDark ? "bg-slate-800 text-slate-300 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"} transition-colors`}>
                          {movie.genre}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <h2 className={`text-3xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>검색 결과</h2>
                <Badge variant="secondary" className="px-3 py-1 font-bold bg-purple-500/10 text-purple-500 border-purple-500/20">
                  {filteredMovies.length}개
                </Badge>
              </div>
              <Button variant="ghost" onClick={() => {
                setSearchQuery("");
                setActiveCategories(["전체"]);
              }} className="text-slate-500 hover:text-purple-500 transition-colors">
                초기화
              </Button>
            </div>

            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredMovies.map((movie) => (
                  <Card
                    key={movie.id}
                    className={`cursor-pointer hover:border-purple-500 hover:-translate-y-2 transition-all duration-300 overflow-hidden group shadow-md ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}
                    onClick={() => navigate(`/movie/${movie.id}`)}
                  >
                    <div className="aspect-[2/3] relative overflow-hidden">
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-110 group-hover:opacity-80 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <PlayCircle className="w-12 h-12 text-white drop-shadow-lg" />
                      </div>
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-slate-950/80 backdrop-blur-md text-amber-400 border border-slate-800 flex items-center gap-1 scale-75 origin-right">
                          <Star className="w-3 h-3 fill-amber-400" /> {movie.rating}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className={`font-bold text-base mb-1 truncate group-hover:text-purple-500 ${isDark ? "text-white" : "text-slate-900"}`}>{movie.title}</h3>
                      <p className={`text-xs ${isDark ? "text-slate-500" : "text-slate-400"} mb-3 truncate`}>{movie.creator}</p>
                      <Badge variant="outline" className={`text-[10px] ${isDark ? "border-slate-800 text-slate-400" : "border-slate-100 text-slate-500"}`}>
                        {movie.genre}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 px-6 rounded-3xl border-2 border-dashed border-slate-800/50 bg-slate-900/20 backdrop-blur-sm">
                <Compass className="w-20 h-20 text-slate-700 mx-auto mb-6 animate-bounce" />
                <h3 className={`text-2xl font-bold mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>결과를 찾을 수 없습니다</h3>
                <p className="text-slate-500 max-w-sm mx-auto">
                  다른 검색어를 입력하시거나 태그 필터를 변경하여 다시 시도해 보세요.
                </p>
                <Button 
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategories(["전체"]);
                  }}
                  variant="outline"
                  className="mt-8 border-purple-500/30 text-purple-500 hover:bg-purple-500/10"
                >
                  검색 초기화
                </Button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}