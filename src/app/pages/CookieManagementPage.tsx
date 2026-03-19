import { useState } from "react";
import { useNavigate } from "react-router";
import { useTheme } from "next-themes";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Film, ArrowLeft, Cookie, CreditCard, Calendar, Filter } from "lucide-react";
import { toast } from "sonner";
import { Header } from "../components/ui/header";

const COOKIE_PACKAGES = [
  { amount: 10, price: 5000 },
  { amount: 50, price: 23000 },
  { amount: 100, price: 44000 },
  { amount: 200, price: 85000 },
];

const MOCK_TRANSACTIONS = [
  { id: 1, type: "결제", amount: 50, price: 23000, date: "2026-03-15 14:23", method: "카드", status: "결제" },
  { id: 2, type: "결제", amount: 10, price: 5000, date: "2026-03-10 09:15", method: "카드", status: "결제" },
  { id: 3, type: "환불", amount: 10, price: 5000, date: "2026-03-08 16:42", method: "카드", status: "환불" },
  { id: 4, type: "결제", amount: 100, price: 44000, date: "2026-03-01 11:30", method: "카드", status: "결제" },
];

export function CookieManagementPage() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [cookies] = useState(45);
  const [filterStatus, setFilterStatus] = useState("모두");
  const [filterPeriod, setFilterPeriod] = useState("전체");

  const handlePurchase = (pkg: typeof COOKIE_PACKAGES[0]) => {
    toast.success(`쿠키 ${pkg.amount}개를 구매했습니다! (${pkg.price.toLocaleString()}원)`);
  };

  const handleRefund = (transaction: typeof MOCK_TRANSACTIONS[0]) => {
    const daysSincePurchase = Math.floor(
      (new Date().getTime() - new Date(transaction.date).getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysSincePurchase > 7) {
      toast.error("결제일로부터 7일이 경과하여 환불이 불가능합니다.");
      return;
    }

    toast.success("환불 요청이 완료되었습니다.");
  };

  const filteredTransactions = MOCK_TRANSACTIONS.filter((transaction) => {
    if (filterStatus !== "모두" && transaction.status !== filterStatus) return false;
    // 기간 필터는 실제로는 날짜 계산이 필요하지만 여기서는 생략
    return true;
  });

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-slate-50"}`}>
      <Header title="쿠키 관리" showBackButton />

      <main className="container mx-auto px-6 py-8">
        {/* Current Balance */}
        <Card className="bg-gradient-to-br from-purple-600 to-indigo-600 border-0 mb-8 shadow-xl">
          <CardContent className="p-8">
            <div className="text-center">
              <div className="text-white/80 mb-2">보유 쿠키</div>
              <div className="flex items-center justify-center gap-3">
                <Cookie className="w-12 h-12 text-amber-400" />
                <span className="text-6xl font-bold text-white">{cookies}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Purchase Packages */}
        <Card className={`border-none shadow-xl mb-8 transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <CardHeader>
            <CardTitle className={`flex items-center gap-2 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
              <CreditCard className="w-5 h-5 text-purple-500" />
              쿠키 충전
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              {COOKIE_PACKAGES.map((pkg, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl text-center space-y-4 transition-all border ${isDark ? "bg-slate-800 hover:bg-slate-800/80 border-slate-700" : "bg-slate-50 hover:bg-purple-50 border-slate-200 hover:border-purple-200 shadow-sm"}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Cookie className="w-8 h-8 text-amber-400" />
                    <span className={`text-3xl font-bold transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>{pkg.amount}</span>
                  </div>
                  <div className="text-2xl font-black text-purple-600">
                    {pkg.price.toLocaleString()}원
                  </div>
                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold h-11 rounded-xl shadow-lg shadow-purple-500/20"
                    onClick={() => handlePurchase(pkg)}
                  >
                    구매하기
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card className={`border-none shadow-xl transition-colors ${isDark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <CardTitle className={`flex items-center gap-2 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                <Calendar className="w-5 h-5 text-purple-500" />
                결제/환불 내역
              </CardTitle>
              <div className="flex flex-wrap items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className={`w-28 h-10 transition-colors ${isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-slate-900"}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className={isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"}>
                    <SelectItem value="모두">모두</SelectItem>
                    <SelectItem value="결제">결제</SelectItem>
                    <SelectItem value="환불">환불</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterPeriod} onValueChange={setFilterPeriod}>
                  <SelectTrigger className={`w-28 h-10 transition-colors ${isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200 text-slate-900"}`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className={isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"}>
                    <SelectItem value="전체">전체</SelectItem>
                    <SelectItem value="1개월">1개월</SelectItem>
                    <SelectItem value="3개월">3개월</SelectItem>
                    <SelectItem value="6개월">6개월</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className={`p-5 rounded-2xl flex items-center justify-between border transition-colors ${isDark ? "bg-slate-800/30 border-slate-800" : "bg-slate-50 border-slate-100 shadow-sm"}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${isDark ? "bg-slate-800" : "bg-white shadow-sm"}`}>
                      <Cookie className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-lg transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                          {transaction.type === "결제" ? "+" : "-"}
                          {transaction.amount} 쿠키
                        </span>
                        <Badge
                          className={`font-semibold ${
                            transaction.status === "결제"
                              ? "bg-green-500/10 text-green-600 border-green-200 dark:bg-green-500/20 dark:text-green-400 dark:border-green-800"
                              : "bg-red-500/10 text-red-600 border-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-800"
                          }`}
                        >
                          {transaction.status}
                        </Badge>
                      </div>
                      <div className={`text-sm font-medium transition-colors ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                        {transaction.method} • {transaction.date}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xl font-black transition-colors ${isDark ? "text-white" : "text-purple-600"}`}>
                      {transaction.price.toLocaleString()}원
                    </div>
                    {transaction.status === "결제" && transaction.type === "결제" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 font-bold text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => handleRefund(transaction)}
                      >
                        환불하기
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
