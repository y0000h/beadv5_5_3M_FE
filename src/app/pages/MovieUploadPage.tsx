import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { useTheme } from "next-themes";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Upload, CheckCircle2, Film, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Header } from "../components/ui/header";

const GENRES = ["액션", "로맨스", "스릴러", "드라마", "코미디", "SF", "판타지", "호러", "다큐멘터리", "애니메이션"];

export function MovieUploadPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const editMovie = location.state?.movie;
  const isEditMode = !!editMovie;

  const MOVIE_COUNT = 2; // 목업에서 현재 등록된 영화 개수
  const MAX_FILE_SIZE_MB = 2000; // 2GB

  const [uploadState, setUploadState] = useState<"idle" | "uploading" | "success">(isEditMode ? "success" : "idle");
  const [videoFile, setVideoFile] = useState<File | null>(isEditMode ? new File(["mock"], "existing_video.mp4") : null);
  const [posterFile, setPosterFile] = useState<File | null>(isEditMode ? new File(["mock"], "existing_poster.jpg") : null);
  
  const [calculatedBasePrice, setCalculatedBasePrice] = useState(isEditMode ? 5 : 0);

  const [form, setForm] = useState<{
    title: string;
    tags: string[];
    description: string;
    additionalPrice: number;
  }>({
    title: editMovie?.title || "",
    tags: editMovie?.genre ? [editMovie.genre] : [],
    description: editMovie?.description || (isEditMode ? "기존 입력된 멋진 영화 설명입니다." : ""),
    additionalPrice: isEditMode ? 10 : 0,
  });

  const toggleTag = (tag: string) => {
    setForm(prev => {
      const newTags = prev.tags.includes(tag) 
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag];
      return { ...prev, tags: newTags };
    });
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (MOVIE_COUNT >= 3) {
      toast.error("개인별 영상은 최대 3개까지만 등록 가능합니다.");
      return;
    }

    const file = e.target.files?.[0];
    if (file) {
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > MAX_FILE_SIZE_MB) {
        toast.error(`영상 용량 제한을 초과했습니다. (최대 ${MAX_FILE_SIZE_MB / 1000}GB)`);
        return;
      }

      setVideoFile(file);
      setUploadState("uploading");
      
      // 약간의 지연 후 업로드 완료 파악 모의
      toast.promise(
        new Promise((resolve) => setTimeout(resolve, 2500)),
        {
          loading: "영상을 서버에 업로드 중입니다...",
          success: () => {
            setUploadState("success");
            const calculated = Math.max(5, Math.ceil(fileSizeMB / 100) + 5);
            setCalculatedBasePrice(calculated);
            return "영상 업로드 성공! 다른 정보를 마저 기재해주세요.";
          },
          error: "업로드에 실패했습니다.",
        }
      );
    }
  };

  const handlePosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setPosterFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (uploadState !== "success") {
      toast.error("영상을 완전히 업로드한 뒤 등록할 수 있습니다.");
      return;
    }
    if (!form.title || !form.description || !posterFile) {
      toast.error("포스터, 제목, 설명 등 필수 정보를 입력해주세요.");
      return;
    }
    
    if (isEditMode) {
      toast.success("영화 정보가 성공적으로 수정되었습니다!", { duration: 4000 });
    } else {
      toast.success("영화 등록 성공 메시지: 영화가 비공개(private) 상태로 생성되었습니다!", { duration: 4000 });
    }
    navigate("/creator");
  };

  return (
    <div className={`min-h-screen pb-20 transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <Header title={isEditMode ? "영화 수정" : "새 영화 등록"} showBackButton />

      <main className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="mb-6">
          <h2 className={`text-3xl font-extrabold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
            {isEditMode ? "영화 정보를 수정합니다." : "어떤 멋진 영화를 공유하실 건가요?"}
          </h2>
          <p className={`${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {isEditMode 
              ? "수정된 정보는 즉시 저장됩니다. 영상과 포스터 파일은 변경하지 않으면 기존 파일을 유지합니다." 
              : "영상을 먼저 업로드하시면서 텍스트 정보들을 동시에 기입하실 수 있습니다. 완성 후 영화는 기본적으로 비공개로 설정됩니다."}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 line-start">
          {/* Left Column: Media Upload */}
          <div className="space-y-6">
            <Card className={`border shadow-sm ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                  <Upload className="w-5 h-5 text-purple-500" />영상 업로드
                </CardTitle>
                <CardDescription className={isDark ? "text-slate-400" : "text-slate-500"}>
                  최대 {MAX_FILE_SIZE_MB / 1000}GB 파일, MP4/MKV 지원 (현재 2/3개 사용중)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  uploadState === "success" ? (isDark ? "border-green-500/50 bg-green-500/10" : "border-green-400 bg-green-50") :
                  (isDark ? "border-slate-700 bg-slate-800/50 hover:bg-slate-800" : "border-slate-300 bg-slate-50 hover:bg-slate-100")
                }`}>
                  {uploadState === "idle" && (
                    <>
                      <Film className={`w-12 h-12 mx-auto mb-3 transition-colors ${isDark ? "text-slate-500" : "text-slate-400"}`} />
                      <p className={`text-sm mb-4 ${isDark ? "text-slate-400" : "text-slate-500"}`}>파일을 클릭하여 영상 선택</p>
                      <Input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="video/*" onChange={handleVideoUpload} />
                    </>
                  )}
                  {uploadState === "uploading" && (
                    <div className="flex justify-center items-center gap-2 text-purple-500 font-bold py-6">
                      <Loader2 className="w-6 h-6 animate-spin" /> 업로드 진행중...
                    </div>
                  )}
                  {uploadState === "success" && (
                    <div className="flex flex-col items-center text-green-500 font-bold">
                      <CheckCircle2 className="w-12 h-12 mb-2" />
                      {videoFile?.name} 업로드 완료
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className={`border shadow-sm ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                  포스터 이미지
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Input type="file" accept="image/*" onChange={handlePosterUpload} className={isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"} />
                {posterFile && <p className="text-sm text-green-500 mt-2 flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> 등록 완료</p>}
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Information Input */}
          <div className="space-y-6">
            <Card className={`border shadow-sm ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                  영화 정보 기재
                </CardTitle>
                <CardDescription className={isDark ? "text-slate-400" : "text-slate-500"}>
                  업로드와 동시에 정보를 입력하세요.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label className={isDark ? "text-white" : "text-slate-700"}>영화 제목</Label>
                  <Input 
                    value={form.title} 
                    onChange={e => setForm({ ...form, title: e.target.value })} 
                    placeholder="제목을 입력하세요" 
                    className={isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"} 
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <Label className={isDark ? "text-white" : "text-slate-700"}>카테고리 (다중 선택 가능)</Label>
                    <span className="text-xs text-slate-500">{form.tags.length}개 선택됨</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {GENRES.map(tag => {
                      const isSelected = form.tags.includes(tag);
                      return (
                        <Badge
                          key={tag}
                          variant={isSelected ? "default" : "outline"}
                          className={`cursor-pointer px-3 py-1.5 transition-all duration-200 text-sm font-medium ${
                            isSelected 
                              ? (isDark ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-purple-600 hover:bg-purple-700 text-white shadow-md")
                              : (isDark ? "bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50")
                          }`}
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </Badge>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className={isDark ? "text-white" : "text-slate-700"}>상세 설명</Label>
                  <Textarea 
                    value={form.description} 
                    onChange={e => setForm({ ...form, description: e.target.value })} 
                    placeholder="영화 소개말을 적어주세요." 
                    className={`min-h-[100px] resize-none ${isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"}`} 
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-dashed border-slate-300 dark:border-slate-700 mt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label className={isDark ? "text-white" : "text-slate-700"}>용량 기반 기본 입장료</Label>
                    </div>
                    <div className="relative">
                      <Input 
                        value={calculatedBasePrice} 
                        disabled 
                        className={`font-bold pl-8 ${isDark ? "bg-slate-800/50 border-slate-700 text-purple-400" : "bg-slate-50 text-purple-600 border-slate-200"}`} 
                      />
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">🍪</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className={isDark ? "text-white" : "text-slate-700"}>크리에이터 지정 추가 입장료</Label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        value={form.additionalPrice || ""} 
                        onChange={e => setForm({ ...form, additionalPrice: Number(e.target.value) })} 
                        placeholder="0" 
                        className={`pl-8 ${isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"}`} 
                      />
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">🍪</span>
                    </div>
                  </div>
                </div>
                {uploadState === "success" && (
                   <div className={`mt-2 p-3 flex items-center gap-2 rounded-lg text-sm bg-purple-500/10 ${isDark ? "text-purple-300 border border-purple-500/20" : "text-purple-700 border border-purple-200"}`}>
                    <AlertCircle className="w-4 h-4" />
                    총 입장료는 <b>{calculatedBasePrice + form.additionalPrice} 쿠키</b>로 책정됩니다.
                  </div>
                )}
              </CardContent>
            </Card>

            <Button onClick={handleSubmit} className="w-full h-14 text-lg font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-lg">
              {isEditMode ? "변경 사항 저장하기" : "최종 영화 등록하기 (비공개로 생성)"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
