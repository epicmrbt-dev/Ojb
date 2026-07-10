import React from "react";
import { Landmark, HelpCircle, Wrench } from "lucide-react";

export default function Header() {
  return (
    <header className="relative bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 text-white py-10 px-6 rounded-3xl shadow-xl overflow-hidden mb-8">
      {/* Absolute decorative circle blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-30%] left-[-5%] w-96 h-96 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-amber-100 text-xs font-semibold tracking-wider uppercase mb-3 backdrop-blur-sm border border-white/10">
              <Landmark className="w-3.5 h-3.5 text-amber-300" />
              星槎もみじ中学校
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display text-white drop-shadow-md">
              学校祭オブジェ・プランナー
              <span className="block text-xl md:text-2xl text-amber-200 mt-2 font-medium">
                もみじ祭のシンボルをみんなで作ろう！🍁
              </span>
            </h1>
            
            <p className="mt-4 text-sm md:text-base text-stone-100 max-w-2xl leading-relaxed">
              星槎もみじ中学校の学校祭「もみじ祭」で、全校生徒や来場者を迎える最高のオブジェ（記念碑・モニュメント）のアイディアを計画・決定するためのプラットフォームです。みんなで知恵を絞り、絆をカタチにしましょう。
            </p>
          </div>
          
          <div className="flex flex-col gap-2.5 shrink-0 bg-white/10 p-4.5 rounded-2xl border border-white/10 backdrop-blur-md max-w-xs md:max-w-sm">
            <h3 className="text-sm font-bold text-amber-200 flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-amber-300" />
              オブジェ検討の流れ
            </h3>
            <ol className="text-xs text-stone-100 space-y-1.5 list-decimal pl-4.5">
              <li>自分たちで考えたアイディアやスケッチを登録する。</li>
              <li>必要な資材、目安時間、コスト、制作手順を確認。</li>
              <li>アイディアを<strong>投票</strong>で評価し、良い点や改善点をコメント。</li>
              <li>比較表で全体像を比べて、クラスや実行委員会で最終決定！</li>
            </ol>
          </div>
        </div>

        {/* Tip section explaining that the initial proposals are deleted and can be built from scratch */}
        <div className="mt-6 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-amber-100">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span><strong>※ 初期のサンプル提案はすべてクリアされています。</strong> 自由に入力してアイディアを登録してください！</span>
          </div>
          <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-lg">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>すべてのアイディアは個別、または一括でいつでも削除可能です</span>
          </div>
        </div>
      </div>
    </header>
  );
}
