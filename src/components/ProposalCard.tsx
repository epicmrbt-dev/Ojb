import React, { useState } from "react";
import { 
  Heart, Star, Wrench, Lightbulb, Trash2, Clock, 
  JapaneseYen, Maximize, CheckCircle, AlertTriangle, 
  MessageSquare, User, Send, ArrowRight, HelpCircle
} from "lucide-react";
import { Proposal } from "../types";

interface ProposalCardProps {
  proposal: Proposal;
  onVote: (id: string, voteType: "like" | "amazing" | "wantToBuild" | "looksFun") => void;
  onDelete: (id: string) => void;
  onAddComment: (id: string, author: string, text: string) => void;
}

export default function ProposalCard({ proposal, onVote, onDelete, onAddComment }: ProposalCardProps) {
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [votedTypes, setVotedTypes] = useState<string[]>([]);

  const handleVoteClick = (type: "like" | "amazing" | "wantToBuild" | "looksFun") => {
    onVote(proposal.id, type);
    if (!votedTypes.includes(type)) {
      setVotedTypes([...votedTypes, type]);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const authorName = commentAuthor.trim() || "もみじ中生徒";
    onAddComment(proposal.id, authorName, commentText.trim());
    setCommentText("");
    // Keep author name saved for convenience
  };

  // Helper for difficulty colors
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "初級": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "上級": return "bg-red-100 text-red-800 border-red-200";
      case "中級":
      default: return "bg-amber-100 text-amber-800 border-amber-200";
    }
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      {/* Card Header Banner */}
      <div className="p-6 pb-4 border-b border-stone-100 relative bg-gradient-to-br from-stone-50 to-stone-100/50">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getDifficultyColor(proposal.difficulty)}`}>
              難易度：{proposal.difficulty}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-200 text-stone-800 border border-stone-300">
              {proposal.objectType}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
              👤 候補案
            </span>
          </div>

          {/* CRITICAL: Delete button to clear this proposal */}
          <button
            onClick={() => onDelete(proposal.id)}
            className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition duration-200 cursor-pointer shrink-0"
            title="このアイディアを削除する"
            id={`delete-btn-${proposal.id}`}
          >
            <Trash2 className="w-4.5 h-4.5" />
          </button>
        </div>

        <h3 className="text-xl font-black text-stone-800 mt-3 tracking-tight font-display">
          {proposal.title}
        </h3>
        
        <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
          登録日: {new Date(proposal.createdAt).toLocaleDateString("ja-JP")}
        </p>
      </div>

      {/* Blueprint Visual Sketch (Draft Layout) */}
      <div className="blueprint-pattern p-6 text-white relative min-h-[180px] flex flex-col justify-between border-b border-stone-200">
        {/* Subtle grid indicators */}
        <div className="absolute top-2 left-2 text-[10px] text-white/40 font-mono tracking-widest">
          FRONT ELEVATION | SCALE: 1:25
        </div>
        <div className="absolute top-2 right-2 text-[10px] text-amber-300/80 font-semibold tracking-wider flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          もみじ祭デザイン設計図
        </div>

        {/* Pseudo schematic of the object */}
        <div className="my-auto py-4 text-center">
          <div className="inline-block border-2 border-dashed border-white/30 bg-white/5 backdrop-blur-xs rounded-2xl px-5 py-4 max-w-sm">
            <span className="block font-mono text-[10px] text-blue-300 uppercase tracking-widest mb-1">[ DESIGN CONCEPT ]</span>
            <p className="text-sm font-bold tracking-wide text-white leading-relaxed">
              {proposal.visualSketchDesc}
            </p>
            <div className="mt-3 flex items-center justify-center gap-3 text-[10px] text-white/70 font-mono">
              <span>W: {proposal.size.split("×")[0] || "1.8m"}</span>
              <span>•</span>
              <span>H: {proposal.size.split("×")[1] || "2.0m"}</span>
            </div>
          </div>
        </div>

        <div className="text-[10px] text-white/50 font-mono flex justify-between">
          <span>SEISA MOMIJI J.H.S. FESTIVAL COMMITTEE</span>
          <span>© 2026 PLANS</span>
        </div>
      </div>

      {/* Card Body - Content */}
      <div className="p-6 flex-1 space-y-5">
        <div>
          <h4 className="text-xs font-extrabold text-stone-500 tracking-wider uppercase mb-1.5">
            🌟 オブジェの概要
          </h4>
          <p className="text-stone-700 text-sm leading-relaxed">
            {proposal.description}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-extrabold text-stone-500 tracking-wider uppercase mb-1.5">
            🍁 込められたメッセージ（コンセプト）
          </h4>
          <p className="text-stone-600 text-xs leading-relaxed bg-amber-50/50 p-3 rounded-xl border border-amber-100">
            {proposal.concept}
          </p>
        </div>

        {/* Estimation Metrics */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100">
          <div className="text-center p-2 bg-stone-50 rounded-xl">
            <Clock className="w-4 h-4 text-stone-500 mx-auto mb-1" />
            <span className="block text-[10px] text-stone-400 font-bold">制作時間のべ</span>
            <span className="text-sm font-extrabold text-stone-800">{proposal.estimatedHours}時間</span>
          </div>
          <div className="text-center p-2 bg-stone-50 rounded-xl">
            <JapaneseYen className="w-4 h-4 text-stone-500 mx-auto mb-1" />
            <span className="block text-[10px] text-stone-400 font-bold">目安予算</span>
            <span className="text-sm font-extrabold text-stone-800">¥{proposal.estimatedCostYen.toLocaleString()}</span>
          </div>
          <div className="text-center p-2 bg-stone-50 rounded-xl">
            <Maximize className="w-4 h-4 text-stone-500 mx-auto mb-1" />
            <span className="block text-[10px] text-stone-400 font-bold">サイズ目安</span>
            <span className="text-[11px] font-extrabold text-stone-800 block truncate" title={proposal.size}>
              {proposal.size || "1.8m x 1.5m"}
            </span>
          </div>
        </div>

        {/* Materials Chips */}
        <div>
          <h4 className="text-xs font-extrabold text-stone-500 tracking-wider uppercase mb-2">
            📦 必要な材料リスト
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {proposal.materials.map((mat, idx) => (
              <span key={idx} className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-semibold px-2.5 py-1 rounded-lg transition duration-150">
                {mat}
              </span>
            ))}
          </div>
        </div>

        {/* Pros & Cons Accordion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          <div className="bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-2xl">
            <h5 className="text-[11px] font-bold text-emerald-800 flex items-center gap-1 mb-2">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              メリット (長所)
            </h5>
            <ul className="text-[11px] text-stone-600 space-y-1 list-disc pl-4.5">
              {proposal.pros.map((p, idx) => (
                <li key={idx} className="leading-relaxed">{p}</li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50/50 border border-amber-100 p-3.5 rounded-2xl">
            <h5 className="text-[11px] font-bold text-amber-800 flex items-center gap-1 mb-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              課題 (注意点)
            </h5>
            <ul className="text-[11px] text-stone-600 space-y-1 list-disc pl-4.5">
              {proposal.cons.map((c, idx) => (
                <li key={idx} className="leading-relaxed">{c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Construction Steps */}
        <div className="bg-stone-50 p-4 rounded-2xl">
          <h4 className="text-xs font-extrabold text-stone-500 tracking-wider uppercase mb-2.5 flex items-center gap-1">
            <Wrench className="w-3.5 h-3.5 text-orange-500" />
            🏗️ 制作の流れ（目安）
          </h4>
          <div className="space-y-2">
            {proposal.constructionSteps.map((step, idx) => (
              <div key={idx} className="flex gap-2.5 items-start">
                <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-xs text-stone-600 leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Voting & Discussion Section */}
      <div className="border-t border-stone-100 p-6 bg-stone-50/30 space-y-4">
        {/* Voting row */}
        <div>
          <h4 className="text-[10px] font-extrabold text-stone-400 tracking-wider uppercase mb-2">
            🤝 絆投票 (リアクション)
          </h4>
          <div className="grid grid-cols-4 gap-1.5">
            <button
              onClick={() => handleVoteClick("like")}
              className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${votedTypes.includes("like") ? "bg-rose-50 border-rose-300 text-rose-600 scale-102" : "bg-white border-stone-200 hover:border-stone-300 text-stone-600"}`}
            >
              <Heart className={`w-4.5 h-4.5 ${votedTypes.includes("like") ? "fill-rose-500 text-rose-500" : ""}`} />
              <span className="text-[10px] font-bold">いいね！</span>
              <span className="text-xs font-extrabold">{proposal.votes.like}</span>
            </button>

            <button
              onClick={() => handleVoteClick("amazing")}
              className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${votedTypes.includes("amazing") ? "bg-amber-50 border-amber-300 text-amber-600 scale-102" : "bg-white border-stone-200 hover:border-stone-300 text-stone-600"}`}
            >
              <Star className={`w-4.5 h-4.5 ${votedTypes.includes("amazing") ? "fill-amber-400 text-amber-500" : ""}`} />
              <span className="text-[10px] font-bold">最高！</span>
              <span className="text-xs font-extrabold">{proposal.votes.amazing}</span>
            </button>

            <button
              onClick={() => handleVoteClick("wantToBuild")}
              className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${votedTypes.includes("wantToBuild") ? "bg-blue-50 border-blue-300 text-blue-600 scale-102" : "bg-white border-stone-200 hover:border-stone-300 text-stone-600"}`}
            >
              <Wrench className="w-4.5 h-4.5" />
              <span className="text-[10px] font-bold">作りたい</span>
              <span className="text-xs font-extrabold">{proposal.votes.wantToBuild}</span>
            </button>

            <button
              onClick={() => handleVoteClick("looksFun")}
              className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${votedTypes.includes("looksFun") ? "bg-emerald-50 border-emerald-300 text-emerald-600 scale-102" : "bg-white border-stone-200 hover:border-stone-300 text-stone-600"}`}
            >
              <Lightbulb className="w-4.5 h-4.5" />
              <span className="text-[10px] font-bold">楽しそう</span>
              <span className="text-xs font-extrabold">{proposal.votes.looksFun}</span>
            </button>
          </div>
        </div>

        {/* Toggle Comments Button */}
        <button
          onClick={() => setShowComments(!showComments)}
          className="w-full py-2 px-3 border border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50 rounded-xl text-xs text-stone-600 font-bold flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5 text-stone-500" />
          <span>意見・相談 ({proposal.comments.length})</span>
          <span className="text-[10px] text-stone-400 font-normal">
            {showComments ? "閉じる" : "展開してコメントする"}
          </span>
        </button>

        {/* Comments Panel */}
        {showComments && (
          <div className="space-y-3.5 pt-2 border-t border-stone-100">
            {/* List of comments */}
            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
              {proposal.comments.length === 0 ? (
                <p className="text-[11px] text-stone-400 italic py-2 text-center">
                  まだコメントはありません。最初の意見を書き込んでみましょう！
                </p>
              ) : (
                proposal.comments.map((comment) => (
                  <div key={comment.id} className="bg-white p-2.5 rounded-xl border border-stone-100 text-[11px] space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-stone-400">
                      <span className="font-bold text-stone-600 flex items-center gap-1">
                        <User className="w-3 h-3 text-stone-400" />
                        {comment.author}
                      </span>
                      <span>{new Date(comment.createdAt).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}</span>
                    </div>
                    <p className="text-stone-700 leading-relaxed break-words">{comment.text}</p>
                  </div>
                ))
              )}
            </div>

            {/* Comment input form */}
            <form onSubmit={handleCommentSubmit} className="space-y-1.5">
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="お名前（空欄可）"
                  value={commentAuthor}
                  onChange={(e) => setCommentAuthor(e.target.value)}
                  className="col-span-1 px-2 py-1.5 text-[11px] rounded-lg border border-stone-200 focus:outline-hidden focus:ring-1 focus:ring-orange-500 text-stone-700"
                />
                <input
                  type="text"
                  placeholder="アドバイスや意見をどうぞ..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="col-span-2 px-2.5 py-1.5 text-[11px] rounded-lg border border-stone-200 focus:outline-hidden focus:ring-1 focus:ring-orange-500 text-stone-700"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-1.5 px-3 bg-stone-800 hover:bg-stone-700 text-white font-bold rounded-lg text-[10px] flex items-center justify-center gap-1 transition cursor-pointer"
              >
                <Send className="w-3 h-3" />
                コメントを追加する
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
