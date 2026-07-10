import React from "react";
import { Proposal } from "../types";
import { 
  BarChart3, Medal, JapaneseYen, Clock, 
  HelpCircle, Copy, Check, Download
} from "lucide-react";

interface ComparisonTableProps {
  proposals: Proposal[];
}

export default function ComparisonTable({ proposals }: ComparisonTableProps) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  if (proposals.length === 0) return null;

  // Calculate scores for leaderboard: sum of all votes
  const sortedByVotes = [...proposals].sort((a, b) => {
    const scoreA = a.votes.like + a.votes.amazing + a.votes.wantToBuild + a.votes.looksFun;
    const scoreB = b.votes.like + b.votes.amazing + b.votes.wantToBuild + b.votes.looksFun;
    return scoreB - scoreA;
  });

  const handleCopyReport = () => {
    let report = `【星槎もみじ中 学校祭オブジェ候補・集計レポート🍁】\n`;
    report += `作成日時: ${new Date().toLocaleDateString("ja-JP")}\n`;
    report += `====================================\n\n`;

    sortedByVotes.forEach((p, idx) => {
      const totalVotes = p.votes.like + p.votes.amazing + p.votes.wantToBuild + p.votes.looksFun;
      report += `${idx + 1}位: ${p.title} (${p.objectType})\n`;
      report += `   - 考案者: ${p.createdBy === "AI" ? "AI提案" : "生徒"}\n`;
      report += `   - 難易度: ${p.difficulty} / 目安サイズ: ${p.size}\n`;
      report += `   - 目安時間: ${p.estimatedHours}時間 / 予算: ¥${p.estimatedCostYen.toLocaleString()}\n`;
      report += `   - 投票スコア: 合計 ${totalVotes}票 (いいね: ${p.votes.like}, 最高: ${p.votes.amazing}, 作りたさ: ${p.votes.wantToBuild}, 楽しさ: ${p.votes.looksFun})\n`;
      report += `   - 必要な主な資材: ${p.materials.join(", ")}\n`;
      report += `   - 概要: ${p.description}\n`;
      report += `------------------------------------\n`;
    });

    navigator.clipboard.writeText(report);
    setCopiedId("all");
    setTimeout(() => setCopiedId(null), 3000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-stone-100 space-y-8">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-stone-800">アイディア比較＆ランキング 📊</h2>
            <p className="text-xs text-stone-500">絆投票の合計値によるリアルタイム順位と、コスト・手間のマトリクスです。</p>
          </div>
        </div>

        <button
          onClick={handleCopyReport}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition cursor-pointer shrink-0 shadow-xs"
        >
          {copiedId === "all" ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              コピー完了！
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              集計データをクリップボードにコピー
            </>
          )}
        </button>
      </div>

      {/* Leaderboard Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sortedByVotes.slice(0, 3).map((p, idx) => {
          const totalVotes = p.votes.like + p.votes.amazing + p.votes.wantToBuild + p.votes.looksFun;
          const medals = ["text-amber-500 bg-amber-50 border-amber-200", "text-stone-400 bg-stone-50 border-stone-200", "text-amber-700 bg-amber-50/50 border-amber-100"];
          return (
            <div key={p.id} className={`p-4 rounded-2xl border flex items-center gap-4 ${medals[idx] || "border-stone-100 bg-stone-50/20"}`}>
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 font-black text-lg">
                {idx + 1}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 block">{p.objectType}</span>
                <h4 className="font-bold text-sm text-stone-800 truncate" title={p.title}>{p.title}</h4>
                <span className="text-xs font-extrabold text-stone-600 mt-0.5 block">合計 {totalVotes}票</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Grid Table */}
      <div className="overflow-x-auto border border-stone-200 rounded-2xl">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-stone-50/80 border-b border-stone-200 text-stone-600 text-xs font-bold uppercase tracking-wider">
              <th className="p-4">提案名</th>
              <th className="p-4">タイプ</th>
              <th className="p-4">考案元</th>
              <th className="p-4 text-center">絆投票（総数）</th>
              <th className="p-4 text-center">難易度</th>
              <th className="p-4 text-center">総制作時間</th>
              <th className="p-4 text-center">予算</th>
              <th className="p-4">主な必要素材</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-150">
            {sortedByVotes.map((p) => {
              const totalVotes = p.votes.like + p.votes.amazing + p.votes.wantToBuild + p.votes.looksFun;
              return (
                <tr key={p.id} className="hover:bg-stone-50/40 transition">
                  <td className="p-4 font-bold text-stone-800 max-w-[200px] truncate" title={p.title}>{p.title}</td>
                  <td className="p-4 text-stone-600 text-xs">{p.objectType.split(" (")[0]}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${p.createdBy === "AI" ? "bg-orange-50 text-orange-700" : "bg-blue-50 text-blue-700"}`}>
                      {p.createdBy === "AI" ? "AI提案" : "生徒"}
                    </span>
                  </td>
                  <td className="p-4 text-center font-extrabold text-amber-600">{totalVotes}票</td>
                  <td className="p-4 text-center text-xs">
                    <span className={`px-2 py-0.5 rounded-full font-bold ${
                      p.difficulty === "初級" ? "bg-emerald-50 text-emerald-700" :
                      p.difficulty === "上級" ? "bg-red-50 text-red-700" :
                      "bg-amber-50 text-amber-700"
                    }`}>
                      {p.difficulty}
                    </span>
                  </td>
                  <td className="p-4 text-center text-xs font-medium text-stone-700">{p.estimatedHours}時間</td>
                  <td className="p-4 text-center text-xs font-medium text-stone-700">¥{p.estimatedCostYen.toLocaleString()}</td>
                  <td className="p-4 text-xs text-stone-500 max-w-[250px] truncate" title={p.materials.join(", ")}>
                    {p.materials.slice(0, 3).join(", ")}
                    {p.materials.length > 3 && " など"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
