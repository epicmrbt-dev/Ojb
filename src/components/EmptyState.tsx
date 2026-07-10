import React from "react";
import { Plus, Info, LayoutTemplate, HelpCircle } from "lucide-react";

interface EmptyStateProps {
  onManualClick: () => void;
  onLoadPredefined: () => void;
}

export default function EmptyState({ onManualClick, onLoadPredefined }: EmptyStateProps) {
  return (
    <div className="bg-white border-2 border-dashed border-stone-200 rounded-3xl p-12 text-center max-w-3xl mx-auto shadow-sm my-8">
      <div className="w-20 h-20 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-600">
        <HelpCircle className="w-10 h-10 animate-pulse text-orange-500" />
      </div>

      <h2 className="text-2xl font-bold text-stone-800 tracking-tight font-display mb-3">
        現在、登録されている提案はありません 🍁
      </h2>
      
      <p className="text-stone-500 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
        もみじ祭のオブジェ（モニュメント）として何を作るか、まずはクラスや個人で考えたアイディアを投稿してみましょう！
      </p>

      <div className="max-w-xs mx-auto mb-8">
        <button
          onClick={onManualClick}
          className="w-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border border-amber-200 hover:border-amber-300 rounded-2xl text-amber-900 transition duration-300 shadow-sm cursor-pointer group"
        >
          <Plus className="w-8 h-8 text-orange-600 mb-2 group-hover:scale-110 transition-transform" />
          <span className="font-extrabold text-base">アイディアを投稿する</span>
          <span className="text-xs text-stone-500 mt-1">手動でフォームに入力して登録</span>
        </button>
      </div>

      <div className="pt-6 border-t border-stone-100 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-xs text-stone-500">
          <Info className="w-4 h-4 text-amber-500 shrink-0" />
          <span>検討用の「定番サンプル」から始めたい場合は、以下のボタンを押していつでも標準サンプルを読み込むことができます。</span>
        </div>
        
        <button
          onClick={onLoadPredefined}
          className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-lg transition duration-200 cursor-pointer"
        >
          <LayoutTemplate className="w-3.5 h-3.5" />
          定番サンプルを読み込む
        </button>
      </div>
    </div>
  );
}
