import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useTheme } from "next-themes";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../components/ui/dialog";
import { Film, ArrowLeft, Star, Clock, Cookie, User, Calendar } from "lucide-react";
import { toast } from "sonner";
import { Header } from "../components/ui/header";

import { useMovieDetail } from "../hooks/useMovies";

const MOCK_SCHEDULES = [
  { id: 1, date: "2026-03-18", time: "14:00", seats: 45 },
  { id: 2, date: "2026-03-18", time: "19:00", seats: 32 },
  { id: 3, date: "2026-03-19", time: "15:00", seats: 50 },
  { id: 4, date: "2026-03-19", time: "20:00", seats: 28 },
];

const MOCK_REVIEWS = [
  { id: 1, user: "영화팬123", rating: 5, comment: "정말 감동적인 영화였습니다!", date: "2026-03-15" },
  { id: 2, user: "씨네마니아", rating: 4, comment: "연출이 인상적이네요.", date: "2026-03-14" },
  { id: 3, user: "무비러버", rating: 5, comment: "강추합니다!", date: "2026-03-13" },
];

export function MovieDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { movie, loading } = useMovieDetail(id);
  
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [selectedScheduleId, setSelectedScheduleId] = useState<number | null>(null);
  const [purchasedSchedules, setPurchasedSchedules] = useState<number[]>([]);
  const [ownCookies, setOwnCookies] = useState(45);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
        <h2 className="text-2xl font-bold mb-4">영화 정보를 찾을 수 없습니다.</h2>
        <Button onClick={() => navigate(-1)}>뒤로 가기</Button>
      </div>
    );
  }

  const handleSubmitReview = () => {
    if (!selectedRating) {
      toast.error("별점을 선택해주세요.");
      return;
    }
    if (!reviewText.trim()) {
      toast.error("리뷰 내용을 입력해주세요.");
      return;
    }
    toast.success("리뷰가 등록되었습니다.");
    setSelectedRating(0);
    setReviewText("");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <Header title="영화 상세" showBackButton />

      <main className="container mx-auto px-6 py-8">
        {/* Movie Info */}
        <div className="grid md:grid-cols-[300px_1fr] gap-8 mb-12">
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
              <h1 className={`text-4xl font-black mb-2 tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>{movie.title}</h1>
              <div className={`flex items-center gap-4 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                <div 
                  className="flex items-center gap-1 cursor-pointer hover:text-purple-500 transition-colors font-medium"
                  onClick={() => navigate(`/creator/1`)}
                >
                  <User className="w-4 h-4" />
                  <span>{movie.creator}</span>
                </div>
                <div className="flex items-center gap-1 font-medium">
                  <Clock className="w-4 h-4" />
                  <span>{movie.duration}분</span>
                </div>
                <div className="flex items-center gap-1 font-bold">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 border-none" />
                  <span className={isDark ? "text-white" : "text-slate-900"}>{movie.rating}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              {(movie.tags ?? ["추천"]).map((tag, index) => (
                <Badge key={index} variant="outline" className="text-purple-500 border-purple-500/50 bg-purple-500/5 px-3 py-1">
                  {tag}
                </Badge>
              ))}
            </div>

            <p className={`text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600 font-medium"}`}>
              {movie.description ?? "상세 설명이 준비 중입니다."}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-purple-100 shadow-sm"}`}>
                <Cookie className="w-6 h-6 text-amber-400" />
                <span className={`text-xl font-black ${isDark ? "text-white" : "text-purple-600"}`}>{movie.price ?? 5} <span className="text-sm font-bold opacity-70">쿠키</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Schedules */}
        <Card className={`border-none shadow-xl mb-8 transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <CardHeader className="border-b border-slate-800/10">
            <CardTitle className={`flex items-center gap-2 text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
              <Calendar className="w-6 h-6 text-purple-500" />
              상영 일정
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-2 gap-4">
              {MOCK_SCHEDULES.map((schedule) => {
                const isPurchased = purchasedSchedules.includes(schedule.id);
                return (
                  <div
                    key={schedule.id}
                    className={`p-5 rounded-2xl flex items-center justify-between cursor-pointer transition-all border ${
                      isDark 
                        ? "bg-slate-800/50 border-slate-800 hover:bg-slate-800 hover:border-purple-500/50" 
                        : "bg-slate-50 border-slate-100 hover:bg-purple-50 hover:border-purple-200 shadow-sm"
                    }`}
                    onClick={() => {
                      if (isPurchased) {
                        navigate(`/theater/${schedule.id}`);
                      } else {
                        setSelectedScheduleId(schedule.id);
                      }
                    }}
                  >
                    <div className="space-y-1">
                      <div className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>
                        {schedule.date} <span className="text-purple-500">{schedule.time}</span>
                      </div>
                      <div className={`text-sm font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        잔여 좌석: <span className="text-purple-500">{schedule.seats}</span>석
                      </div>
                    </div>
                    <Button 
                      className={`${isPurchased ? "bg-emerald-600 hover:bg-emerald-700" : "bg-purple-600 hover:bg-purple-700"} text-white font-bold px-6 rounded-xl shadow-lg shadow-purple-500/20`}
                    >
                      {isPurchased ? "입장하기" : "티켓구매"}
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Review Form */}
        <Card className={`border-none shadow-xl mb-8 transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <CardHeader>
            <CardTitle className={`text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>리뷰 작성</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex gap-3 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setSelectedRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-10 h-10 transition-colors ${
                        star <= selectedRating
                          ? "fill-yellow-400 text-yellow-400"
                          : (isDark ? "text-slate-700" : "text-slate-200")
                      }`}
                    />
                  </button>
                ))}
              </div>
              <Textarea
                placeholder="영화에 대한 솔직한 리뷰를 남겨주세요..."
                className={`min-h-[120px] rounded-2xl p-5 text-lg transition-colors ${
                  isDark 
                    ? "bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500" 
                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-purple-500"
                }`}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleSubmitReview} className="bg-purple-600 hover:bg-purple-700 text-white font-bold h-12 px-10 rounded-xl shadow-lg shadow-purple-500/20">
                리뷰 등록
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Review List */}
        <Card className={`border-none shadow-xl transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <CardHeader className="border-b border-slate-800/10">
            <CardTitle className={`text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>관람 리뷰</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {MOCK_REVIEWS.map((review) => (
              <div key={review.id} className={`p-6 rounded-2xl border transition-colors ${isDark ? "bg-slate-800/30 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>{review.user}</span>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : (isDark ? "text-slate-700" : "text-slate-200")}`} />
                      ))}
                    </div>
                  </div>
                  <span className={`text-sm font-medium ${isDark ? "text-slate-500" : "text-slate-400"}`}>{review.date}</span>
                </div>
                <p className={`text-lg leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>{review.comment}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>

      {/* Confirmation Dialog */}
      <Dialog open={selectedScheduleId !== null} onOpenChange={(open) => !open && setSelectedScheduleId(null)}>
        <DialogContent className={`sm:max-w-md border-none shadow-2xl rounded-3xl overflow-hidden p-0 ${isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"}`}>
          <div className="bg-purple-600 p-8 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <DialogHeader>
              <DialogTitle className="text-2xl font-black mb-1">티켓 구매</DialogTitle>
              <DialogDescription className="text-purple-100 font-medium opacity-90">
                해당 상영 일정의 티켓을 구매하시겠습니까? 쿠키가 소모됩니다.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-8 space-y-6">
            <div className={`space-y-4`}>
              <div className={`flex justify-between items-center p-5 rounded-2xl border transition-colors ${isDark ? "bg-slate-800/50 border-slate-800" : "bg-slate-50 border-slate-100"}`}>
                <span className={`font-bold ${isDark ? "text-slate-300" : "text-slate-600"}`}>보유 쿠키</span>
                <div className="flex items-center gap-2">
                  <Cookie className="w-5 h-5 text-amber-500" />
                  <span className="font-black text-2xl">{ownCookies}</span>
                </div>
              </div>
                  <div className={`flex justify-between items-center p-5 rounded-2xl border border-purple-500 transition-colors ${isDark ? "bg-purple-500/10" : "bg-purple-50"}`}>
                <span className="text-purple-600 font-black">소모 쿠키</span>
                <div className="flex items-center gap-2 text-purple-600">
                  <Cookie className="w-5 h-5" />
                  <span className="font-black text-2xl">-{movie.price ?? 5}</span>
                </div>
              </div>
              <div className="flex justify-between items-center px-4 pt-2">
                <span className={`text-sm font-bold opacity-60`}>결제 후 예상 잔액</span>
                <span className="font-bold text-xl">{ownCookies - (movie.price ?? 5)} <span className="text-xs opacity-60">쿠키</span></span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <span className="hidden"></span>
              <Button variant="ghost" className={`flex-1 h-14 rounded-2xl font-bold transition-colors ${isDark ? "text-slate-400 hover:bg-slate-800" : "text-slate-500 hover:bg-slate-100"}`} onClick={() => setSelectedScheduleId(null)}>
                취소하기
              </Button>
              <Button 
                className="flex-1 h-14 rounded-2xl font-black bg-purple-600 hover:bg-purple-700 text-white shadow-xl shadow-purple-500/30 transition-transform active:scale-95" 
                onClick={() => {
                  const price = movie.price ?? 5;
                  if (ownCookies < price) {
                    toast.error("쿠키가 부족합니다.");
                    return;
                  }
                  setOwnCookies(prev => prev - price);
                  setPurchasedSchedules(prev => [...prev, selectedScheduleId!]);
                  toast.success("티켓 구매가 완료되었습니다! 이제 상영관에 입장하실 수 있습니다.", { icon: "🎟️" });
                  setSelectedScheduleId(null);
                }}
              >
                결제 및 구매
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}