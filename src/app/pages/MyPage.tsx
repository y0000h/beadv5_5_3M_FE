import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../components/ui/alert-dialog";
import { Film, ArrowLeft, User, Mail, Phone, Camera, Lock, Trash2, Sun, Moon, History, MessageSquare, Star, Coins } from "lucide-react";
import { toast } from "sonner";
import { Header } from "../components/ui/header";

import { useMyPageData } from "../hooks/useMovies";

export function MyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const initialTab = location.state?.tab || "profile";
  
  const { watchedMovies, cookieHistory, setCookieHistory, userReviews, loading } = useMyPageData();
  
  const [profile, setProfile] = useState({
    nickname: "영화팬123",
    email: "user@example.com",
    phone: "010-1234-5678",
    avatar: "",
  });
  const [ownCookies, setOwnCookies] = useState(45);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const handleUpdateProfile = () => {
    toast.success("프로필이 업데이트되었습니다.");
  };

  const handleRefund = (id: number, amount: number) => {
    setCookieHistory(prev => prev.map(item => 
      item.id === id ? { ...item, status: "환불됨" as const } : item
    ));
    setOwnCookies(prev => prev + amount);
    toast.success(`${amount} 쿠키가 환불되었습니다.`, { icon: "🍪" });
  };

  const handleChangePassword = () => {
    toast.success("비밀번호가 변경되었습니다.");
  };

  const handleDeleteAccount = () => {
    toast.success("회원 탈퇴가 완료되었습니다.");
    navigate("/");
  };

  const handleCreatorApply = () => {
    toast.success("크리에이터 신청이 완료되었습니다.");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <Header title="마이페이지" showBackButton />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-[1100px] mx-auto">
          <Tabs defaultValue={initialTab} className="flex flex-col md:flex-row gap-8 items-start w-full relative">
            {/* Sidebar Left */}
            <TabsList className={`flex flex-col justify-start h-auto w-full md:w-64 md:sticky md:top-28 shrink-0 border rounded-2xl p-3 shadow-sm gap-2 transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <TabsTrigger value="profile" className={`justify-start px-5 py-4 text-base font-semibold transition-all rounded-xl text-left shadow-none data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white ${isDark ? "text-slate-300 data-[state=inactive]:hover:bg-slate-800" : "text-slate-600 data-[state=inactive]:hover:bg-purple-50"}`}>
                <User className="w-5 h-5 mr-3" />
                프로필 설정
              </TabsTrigger>
              <TabsTrigger value="watched" className={`justify-start px-5 py-4 text-base font-semibold transition-all rounded-xl text-left shadow-none data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white ${isDark ? "text-slate-300 data-[state=inactive]:hover:bg-slate-800" : "text-slate-600 data-[state=inactive]:hover:bg-purple-50"}`}>
                <Film className="w-5 h-5 mr-3" />
                시청 기록
              </TabsTrigger>
              <TabsTrigger value="cookies" className={`justify-start px-5 py-4 text-base font-semibold transition-all rounded-xl text-left shadow-none data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white ${isDark ? "text-slate-300 data-[state=inactive]:hover:bg-slate-800" : "text-slate-600 data-[state=inactive]:hover:bg-purple-50"}`}>
                <Coins className="w-5 h-5 mr-3" />
                쿠키 사용 내역
              </TabsTrigger>
              <TabsTrigger value="reviews" className={`justify-start px-5 py-4 text-base font-semibold transition-all rounded-xl text-left shadow-none data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white ${isDark ? "text-slate-300 data-[state=inactive]:hover:bg-slate-800" : "text-slate-600 data-[state=inactive]:hover:bg-purple-50"}`}>
                <MessageSquare className="w-5 h-5 mr-3" />
                리뷰 관리
              </TabsTrigger>
              <TabsTrigger value="creator" className={`justify-start px-5 py-4 text-base font-semibold transition-all rounded-xl text-left shadow-none data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white ${isDark ? "text-slate-300 data-[state=inactive]:hover:bg-slate-800" : "text-slate-600 data-[state=inactive]:hover:bg-purple-50"}`}>
                <Camera className="w-5 h-5 mr-3" />
                크리에이터 신청
              </TabsTrigger>
              <TabsTrigger value="account" className={`justify-start px-5 py-4 text-base font-semibold transition-all rounded-xl text-left shadow-none data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white ${isDark ? "text-slate-300 data-[state=inactive]:hover:bg-slate-800" : "text-slate-600 data-[state=inactive]:hover:bg-purple-50"}`}>
                <Lock className="w-5 h-5 mr-3" />
                계정 관리
              </TabsTrigger>
            </TabsList>

            {/* Main Content Right */}
            <div className="flex-1 w-full min-w-0">
              {/* Profile Header */}
              <Card className={`mb-8 transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="relative">
                      <Avatar className="w-24 h-24 shadow-md">
                        <AvatarImage src={profile.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white text-3xl font-bold flex items-center justify-center">
                          {profile.nickname[0]}
                        </AvatarFallback>
                      </Avatar>
                      <button className="absolute bottom-0 right-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 hover:scale-105 transition-all shadow-lg border-2 border-white dark:border-slate-900">
                        <Camera className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    <div>
                      <h2 className={`text-3xl font-extrabold mb-1 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>{profile.nickname}</h2>
                      <p className={`flex items-center gap-2 transition-colors font-medium ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                        <Mail className="w-4 h-4" />
                        {profile.email}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Profile Settings */}
              <TabsContent value="profile" className="mt-0 outline-none">
                <Card className={`transition-all ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                  <CardHeader>
                    <CardTitle className={`transition-colors text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>프로필 정보</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nickname" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>닉네임</Label>
                      <Input
                        id="nickname"
                        value={profile.nickname}
                        onChange={(e) => setProfile({ ...profile, nickname: e.target.value })}
                        className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>이메일</Label>
                      <div className="flex items-center gap-3">
                        <Mail className={`w-5 h-5 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`} />
                        <Input
                          id="email"
                          value={profile.email}
                          disabled
                          className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800/50 border-slate-700 text-slate-400 cursor-not-allowed" : "bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed"}`}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>연락처</Label>
                      <div className="flex items-center gap-3">
                        <Phone className={`w-5 h-5 transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`} />
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                        />
                      </div>
                    </div>
                    <div className="pt-4">
                      <Button onClick={handleUpdateProfile} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/30 px-8 py-6 rounded-xl text-lg font-bold w-full md:w-auto transition-transform hover:scale-105">
                        프로필 업데이트
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Watched Movies */}
              <TabsContent value="watched" className="mt-0 outline-none">
                <Card className={`transition-all ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                  <CardHeader>
                    <CardTitle className={`transition-colors text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>시청한 영화</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {watchedMovies.map((movie) => (
                        <div
                          key={movie.id}
                          className="cursor-pointer group flex flex-col items-center"
                          onClick={() => navigate(`/movie/${movie.id}`)}
                        >
                          <div className="relative overflow-hidden rounded-xl shadow-md w-full aspect-[2/3] mb-3">
                            <img
                              src={movie.poster}
                              alt={movie.title}
                              className="w-full h-full object-cover group-hover:scale-110 group-hover:opacity-80 transition-all duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                          <p className={`text-base font-bold truncate w-full text-center transition-colors group-hover:text-purple-500 ${isDark ? "text-white" : "text-slate-900"}`}>{movie.title}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Cookie Usage History */}
              <TabsContent value="cookies" className="mt-0 outline-none">
                <Card className={`transition-all ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                  <CardHeader>
                    <CardTitle className={`transition-colors flex items-center gap-2 text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      <History className="w-6 h-6 text-purple-500" />
                      쿠키 사용 내역
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {cookieHistory.map((history) => {
                        const isUpcoming = new Date(history.playDate).getTime() > new Date("2026-03-19T14:20:00").getTime();
                        const isRefundable = isUpcoming && history.status === "사용";
                        
                        return (
                          <div key={history.id} className={`p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all ${isDark ? "bg-slate-800/30 border-slate-800 hover:bg-slate-800/50" : "bg-white border-slate-100 shadow-sm hover:shadow-md"}`}>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className={`text-lg font-bold transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                                  {history.movieTitle}
                                </span>
                                {history.status === "환불됨" && (
                                  <Badge className="bg-red-500/10 text-red-500 border-red-500/20 px-2 py-0 text-xs">환불됨</Badge>
                                )}
                              </div>
                              <div className={`text-sm font-medium transition-colors ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                                사용 일시: {history.date} • 상영 예정: {history.playDate}
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <span className={`text-xl font-black ${history.status === "환불됨" ? "text-slate-400 line-through" : "text-purple-600"}`}>
                                  -{history.amount}
                                </span>
                                <span className={`text-sm font-bold ${isDark ? "text-slate-500" : "text-slate-400"}`}>쿠키</span>
                              </div>
                              {isRefundable && (
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="outline" className="border-red-500 text-red-500 hover:bg-red-50 font-bold px-4 rounded-xl">
                                      환불하기
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent className={isDark ? "bg-slate-900 border-slate-800" : "bg-white"}>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle className={isDark ? "text-white" : "text-slate-900"}>쿠키를 환불하시겠습니까?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        상영 시작 전이므로 {history.amount} 쿠키가 즉시 반환됩니다. 환불 후에는 입장이 불가능합니다.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel className={isDark ? "bg-slate-800 text-white border-none" : ""}>취소</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => handleRefund(history.id, history.amount)}
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                      >
                                        환불 승인
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Review Management */}
              <TabsContent value="reviews" className="mt-0 outline-none">
                <Card className={`transition-all ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                  <CardHeader>
                    <CardTitle className={`transition-colors flex items-center gap-2 text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                      <MessageSquare className="w-6 h-6 text-purple-500" />
                      리뷰 관리
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {userReviews.map((review) => (
                        <div key={review.id} className={`p-6 rounded-2xl border transition-all ${isDark ? "bg-slate-800/30 border-slate-800" : "bg-slate-50 border-slate-100 shadow-sm"}`}>
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className={`text-lg font-bold transition-colors mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{review.movieTitle}</h4>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-300 fill-slate-300"}`} />
                                ))}
                                <span className={`text-xs font-bold ml-2 ${isDark ? "text-slate-500" : "text-slate-400"}`}>{review.date}</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="ghost" className={`font-bold ${isDark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>수정</Button>
                              <Button size="sm" variant="ghost" className={`font-bold text-red-500 hover:text-red-600 hover:bg-red-50`}>삭제</Button>
                            </div>
                          </div>
                          <p className={`text-base font-medium leading-relaxed ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                            {review.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Creator Application */}
              <TabsContent value="creator" className="mt-0 outline-none">
                <Card className={`transition-all ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                  <CardHeader>
                    <CardTitle className={`transition-colors text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>크리에이터 신청</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className={`text-lg transition-colors ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                      크리에이터로 활동하여 자신의 영화를 업로드하고 수익을 창출하세요.
                    </p>
                    <div className="space-y-2">
                      <Label htmlFor="creator-phone" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>전화번호 인증</Label>
                      <div className="flex gap-3">
                        <Input
                          id="creator-phone"
                          placeholder="010-0000-0000"
                          className={`flex-1 transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                        />
                        <Button variant="outline" className={`py-6 px-6 font-bold ${isDark ? "hover:bg-slate-800" : "border-slate-300 text-slate-700 hover:bg-purple-50 hover:text-purple-600"}`} onClick={() => toast.success("인증번호가 발송되었습니다.")}>
                          인증 요청
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="verification" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>인증번호</Label>
                      <Input
                        id="verification"
                        placeholder="인증번호 입력"
                        className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                      />
                    </div>
                    <div className="pt-4">
                      <Button onClick={handleCreatorApply} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/30 px-8 py-6 rounded-xl text-lg font-bold w-full md:w-auto transition-transform hover:scale-105">
                        크리에이터 신청
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Account Management */}
              <TabsContent value="account" className="mt-0 outline-none">
                <div className="space-y-8">
                  <Card className={`transition-all ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm hover:shadow-md"}`}>
                    <CardHeader>
                      <CardTitle className={`flex items-center gap-3 transition-colors text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                        <Lock className="w-6 h-6 text-purple-500" />
                        비밀번호 변경
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="current-password" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>현재 비밀번호</Label>
                        <Input
                          id="current-password"
                          type="password"
                          className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="new-password" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>새 비밀번호</Label>
                        <Input
                          id="new-password"
                          type="password"
                          className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password" className={`font-semibold transition-colors ${isDark ? "text-white" : "text-slate-700"}`}>비밀번호 확인</Label>
                        <Input
                          id="confirm-password"
                          type="password"
                          className={`transition-colors py-6 text-base ${isDark ? "bg-slate-800 border-slate-700 text-white focus:border-purple-500" : "bg-slate-50 border-slate-300 text-slate-900 focus:border-purple-500"}`}
                        />
                      </div>
                      <div className="pt-4">
                        <Button onClick={handleChangePassword} className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/20 px-8 py-6 rounded-xl text-lg font-bold w-full md:w-auto transition-transform hover:scale-105">
                          비밀번호 변경
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className={`transition-all ${isDark ? "bg-slate-900/50 border-red-900/50" : "bg-red-50/30 border-red-200 shadow-sm hover:shadow-md"}`}>
                    <CardHeader>
                      <CardTitle className="text-red-500 flex items-center gap-3 text-2xl font-bold">
                        <Trash2 className="w-6 h-6" />
                        회원 탈퇴
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <p className={`text-lg transition-colors ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                        회원 탈퇴 시 모든 구독 기록과 구매 데이터가 영구적으로 삭제되며, 복구할 수 없습니다.
                      </p>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" className="py-6 px-8 rounded-xl text-lg font-bold bg-red-600 hover:bg-red-700 transition-all hover:scale-105 shadow-lg shadow-red-500/20">
                            회원 탈퇴
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className={`transition-all border-none shadow-2xl ${isDark ? "bg-slate-900" : "bg-white"}`}>
                          <AlertDialogHeader>
                            <AlertDialogTitle className={`text-2xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>정말 탈퇴하시겠습니까?</AlertDialogTitle>
                            <AlertDialogDescription className={`text-base ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                              이 작업은 되돌릴 수 없습니다. 모든 데이터가 영구적으로 삭제됩니다.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter className="mt-4">
                            <AlertDialogCancel className={`py-6 px-6 rounded-xl font-bold transition-colors ${isDark ? "bg-slate-800 text-white border-slate-700 hover:bg-slate-700" : "bg-slate-100 text-slate-900 border-slate-300 hover:bg-slate-200"}`}>
                              취소
                            </AlertDialogCancel>
                            <AlertDialogAction
                              onClick={handleDeleteAccount}
                              className="py-6 px-6 rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white"
                            >
                              탈퇴하기
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
