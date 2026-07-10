import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, Layers, Flame, BarChart3, 
  Trash2, Landmark, HelpCircle, Check, AlertCircle 
} from "lucide-react";

import Header from "./components/Header";
import EmptyState from "./components/EmptyState";
import ManualForm from "./components/ManualForm";
import ProposalCard from "./components/ProposalCard";
import ComparisonTable from "./components/ComparisonTable";
import { Proposal } from "./types";

const PREDEFINED_TEMPLATES: Proposal[] = [
  {
    id: "template-1",
    title: "折り鶴とLEDで紡ぐ巨大モザイクもみじ🍁",
    description: "全校生徒が1枚ずつメッセージを書いた折り鶴（またはお花紙）を集め、巨大な紅葉（もみじ）のモザイク画（平面〜半立体）を壁画として制作。裏側にLED装飾ライトを通すことで、夕暮れ時には紅葉全体が幻想的に光る設計です。",
    concept: "星槎もみじ中の名にちなみ、全校生徒一人ひとりの「個性（折り鶴）」が集まって、一つの大きな「絆（もみじ）」を形づくる共生へのメッセージ。",
    materials: ["お花紙・折り紙（赤・橙・黄） 計1000枚以上", "台紙用大型ダンボール 20枚", "LEDイルミネーションライト 5本", "ガムテープ・木工用ボンド", "生徒のメッセージ用紙"],
    estimatedHours: 20,
    estimatedCostYen: 4500,
    difficulty: "中級",
    size: "高さ 2.4m × 幅 3.0m（体育館ロビー壁面設置）",
    constructionSteps: [
      "全校生徒に折り紙やメッセージカードを配布し、もみじ祭の意気込みや将来の夢を書いてもらう。",
      "土台となる巨大なダンボール（またはベニヤ板）を連結し、紅葉（もみじ）の輪郭線を描く。",
      "回収した折り紙や鶴をグラデーション（赤・橙・黄）になるようボンドで貼り進める。",
      "背面や隙間にLEDコードを通し、配線確認を終えた後に設置会場（玄関または壁）に固定する。"
    ],
    pros: [
      "生徒全員が何らかの形でメッセージ制作に携わることができ、参加実感が極めて高い。",
      "夕暮れ時にライトアップすると非常に美しく、来場者のフォトスポットとしても最適。"
    ],
    cons: [
      "折り鶴を綺麗に並べて貼り付けるのに、かなりの細かさと根気が必要になる。",
      "大量の接着剤を使用するため、換気の良い広い乾燥用スペースが必須。"
    ],
    visualSketchDesc: "数千羽の赤・黄の折り鶴がうねるように重なり、直径3メートルに近い光り輝く大モミジの木を形作っているイメージ。",
    objectType: "中庭・広場モニュメント",
    createdAt: new Date().toISOString(),
    createdBy: "生徒",
    votes: { like: 12, amazing: 8, wantToBuild: 5, looksFun: 15 },
    comments: [
      { id: "c1", author: "もみじ中生徒会", text: "全校参加型なのが素晴らしいです！みんなでやりたいですね。", createdAt: new Date().toISOString() },
      { id: "c2", author: "美術部2年", text: "グラデーションの色分けがポイントになりそう。色紙の調達をお手伝いします！", createdAt: new Date().toISOString() }
    ]
  },
  {
    id: "template-2",
    title: "ペットボトルの絆ステンドグラス・ゲート 🌟",
    description: "回収した空ペットボトル（2Lおよび500ml）を切り抜き、色付きセロファンや絵の具でステンドグラスのようなパーツを制作。それらを強固なアーチ型フレーム（木材や金属ワイヤー製）に組み合わせて、生徒玄関前の「ウェルカムアーチ」を創り上げます。太陽光や照明を通すと、カラフルな光が床に反射してとても綺麗です。",
    concept: "捨てられるはずの素材を磨き、光を通すアートに生まれ変わらせる「リサイクル・持続可能性（SDGs）」と、磨けば光る一人ひとりの才能の輝きを表現。",
    materials: ["ペットボトル（透明） 約300本", "色セロファン（各種カラー）", "アーチ用針金・結束バンド 200本", "土台用木製パレット・角材", "補強用おもり用の砂袋"],
    estimatedHours: 35,
    estimatedCostYen: 8000,
    difficulty: "上級",
    size: "高さ 2.2m × 幅 2.5m × 奥行 0.8m（生徒玄関設置）",
    constructionSteps: [
      "校内でペットボトルを集め、きれいに洗浄してキャップとラベルを外す。",
      "ボトルを輪切りにし、中にカラフルなカラーセロファンを詰めたり着色して「光を通すコマ」を作る。",
      "安全強度の高い木材または太い金属枠を組み立て、結束バンドでコマを隙間なく固定してアーチの形にする。",
      "台座にコンクリートブロックや砂袋で十分なおもりを配置し、転倒防止処理を徹底した上で設置する。"
    ],
    pros: [
      "圧倒的な存在感があり、学校祭の「門」としてお祭りの雰囲気を最高潮に高められる。",
      "ほとんどゴミにならず、資材をリサイクルして調達できるためエコ精神にもマッチする。"
    ],
    cons: [
      "立体的な構造物で、玄関前で風を受けるため、安全のための強固な転倒防止策や重量バランスが求められる。",
      "ボトルの切り口で生徒が手をケガしないよう、フチに保護テープを貼るなどの念密な作業が必要。"
    ],
    visualSketchDesc: "アーチの全周にわたって、日の光を浴びた宝石のように透き通るカラフルなペットボトルモザイクが、玄関床に美しい光の影を落としているイメージ。",
    objectType: "校門ウェルカムゲート",
    createdAt: new Date().toISOString(),
    createdBy: "生徒",
    votes: { like: 18, amazing: 14, wantToBuild: 22, looksFun: 9 },
    comments: [
      { id: "c3", author: "保健体育委員会", text: "切り口のやすり掛けや、ビニールテープでの保護を必ず全数チェックしましょう！", createdAt: new Date().toISOString() },
      { id: "c4", author: "3年担任", text: "中庭からの日光が差し込む玄関に置けば、朝一番に登校したときに息をのむ美しさになりそうです。", createdAt: new Date().toISOString() }
    ]
  }
];

export default function App() {
  const [proposals, setProposals] = useState<Proposal[]>(() => {
    const saved = localStorage.getItem("seisa_proposals");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState<"plan" | "feed" | "compare">("plan");
  const [infoMessage, setInfoMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("seisa_proposals", JSON.stringify(proposals));
  }, [proposals]);

  // Handler to manually add proposals
  const handleAddManualProposal = (manualData: Omit<Proposal, "id" | "createdAt" | "votes" | "comments" | "createdBy">) => {
    const newProposal: Proposal = {
      ...manualData,
      id: `manual-${Date.now()}`,
      createdAt: new Date().toISOString(),
      createdBy: "生徒",
      votes: { like: 0, amazing: 0, wantToBuild: 0, looksFun: 0 },
      comments: []
    };

    setProposals(prev => [newProposal, ...prev]);
    setInfoMessage("新しいオブジェ計画案を登録しました！「みんなの提案＆投票」から確認できます。");
    setActiveTab("feed");
    setTimeout(() => setInfoMessage(""), 4000);
  };

  // Handler for reactions/votes
  const handleVote = (id: string, voteType: "like" | "amazing" | "wantToBuild" | "looksFun") => {
    setProposals(prev => prev.map(p => {
      if (p.id === id) {
        return {
          ...p,
          votes: {
            ...p.votes,
            [voteType]: p.votes[voteType] + 1
          }
        };
      }
      return p;
    }));
  };

  // Handler for deleting proposals
  const handleDeleteProposal = (id: string) => {
    if (window.confirm("このアイディア案をリストから削除してもよろしいですか？（この操作は元に戻せません）")) {
      setProposals(prev => prev.filter(p => p.id !== id));
      setInfoMessage("アイディアが削除されました。");
      setTimeout(() => setInfoMessage(""), 3000);
    }
  };

  // Handler for adding comments
  const handleAddComment = (proposalId: string, author: string, text: string) => {
    const newComment = {
      id: `comment-${Date.now()}`,
      author,
      text,
      createdAt: new Date().toISOString()
    };

    setProposals(prev => prev.map(p => {
      if (p.id === proposalId) {
        return {
          ...p,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    }));
  };

  // Helper to load predefined standard examples (if they want inspiration)
  const handleLoadPredefined = () => {
    setProposals(PREDEFINED_TEMPLATES);
    setInfoMessage("検討用の定番サンプル（2案）を読み込みました！削除ボタンでいつでも消せます。");
    setActiveTab("feed");
    setTimeout(() => setInfoMessage(""), 4000);
  };

  // Clear all proposals completely
  const handleClearAll = () => {
    if (window.confirm("【警告】すべてのアイディア案を消去し、完全に空白のホワイトボードに戻しますか？")) {
      setProposals([]);
      setInfoMessage("すべての提案を消去しました。完全にクリアな状態です！");
      setActiveTab("plan");
      setTimeout(() => setInfoMessage(""), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-6" id="main-container">
        
        {/* Banner header component */}
        <Header />

        {/* Info Banner Alerts */}
        <AnimatePresence>
          {infoMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl flex items-center gap-3 text-sm font-bold shadow-xs"
            >
              <Check className="w-5 h-5 text-amber-600 shrink-0" />
              <span>{infoMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab Navigation Menu */}
        <div className="bg-white p-2 rounded-2xl border border-stone-200 flex flex-wrap gap-1.5 md:items-center justify-between shadow-xs">
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTab("plan")}
              className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-black rounded-xl transition cursor-pointer ${activeTab === "plan" ? "bg-orange-600 text-white shadow-xs" : "text-stone-600 hover:bg-stone-100"}`}
              id="tab-plan"
            >
              <Plus className="w-4 h-4" />
              アイディアを投稿する
            </button>
            
            <button
              onClick={() => setActiveTab("feed")}
              className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-black rounded-xl transition cursor-pointer relative ${activeTab === "feed" ? "bg-orange-600 text-white shadow-xs" : "text-stone-600 hover:bg-stone-100"}`}
              id="tab-feed"
            >
              <Flame className="w-4 h-4" />
              みんなの提案 & 投票
              {proposals.length > 0 && (
                <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ml-1 animate-pulse">
                  {proposals.length}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setActiveTab("compare")}
              className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-black rounded-xl transition cursor-pointer ${activeTab === "compare" ? "bg-orange-600 text-white shadow-xs" : "text-stone-600 hover:bg-stone-100"}`}
              id="tab-compare"
              disabled={proposals.length === 0}
              style={{ opacity: proposals.length === 0 ? 0.5 : 1 }}
              title={proposals.length === 0 ? "提案が登録されると表示できます" : ""}
            >
              <BarChart3 className="w-4 h-4" />
              比較マトリクス
            </button>
          </div>

          {proposals.length > 0 && (
            <button
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-[11px] font-black rounded-lg transition cursor-pointer ml-auto"
              id="clear-all-btn"
            >
              <Trash2 className="w-3.5 h-3.5" />
              ホワイトボード全消去
            </button>
          )}
        </div>

        {/* Active view screens */}
        <main className="mt-4">
          <AnimatePresence mode="wait">
            
            {/* PLAN TAB */}
            {activeTab === "plan" && (
              <motion.div
                key="plan-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6 text-stone-800">
                  <h3 className="text-base font-bold flex items-center gap-2 text-orange-950 mb-2">
                    🍁 もみじ祭を彩る最高のアイディアを投稿しよう！
                  </h3>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    星槎もみじ中学校の名前を盛り込んだ<strong>「もみじ（紅葉）」</strong>、未来へ羽ばたく生徒を表現する<strong>「星や絆」</strong>、あるいは身の回りの不用品を活用した<strong>「エコ・SDGs」</strong>など、学校祭を象びやかにするオブジェクト（モニュメント）のアイディアを募集しています。
                  </p>
                  <p className="text-xs text-stone-700 leading-relaxed mt-2">
                    下記の入力フォームに、考えたテーマ、設置場所、サイズや、必要な材料、制作手順、メリットなどを記入して登録しましょう！登録された案は、全校で共有・投票・コメント検討することができます。
                  </p>
                </div>

                <ManualForm onAddProposal={handleAddManualProposal} />
              </motion.div>
            )}

            {/* FEED TAB */}
            {activeTab === "feed" && (
              <motion.div
                key="feed-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                {proposals.length === 0 ? (
                  <EmptyState 
                    onManualClick={() => setActiveTab("plan")}
                    onLoadPredefined={handleLoadPredefined}
                  />
                ) : (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                      <h2 className="text-lg font-black text-stone-800 flex items-center gap-2">
                        <Layers className="w-5 h-5 text-orange-600" />
                        登録された候補アイディア ({proposals.length}件)
                      </h2>
                      <p className="text-xs text-stone-500">
                        ※ 各提案にある投票やコメント、削除機能を活用してください。
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {proposals.map((proposal) => (
                        <motion.div
                          key={proposal.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ProposalCard
                            proposal={proposal}
                            onVote={handleVote}
                            onDelete={handleDeleteProposal}
                            onAddComment={handleAddComment}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* COMPARE TAB */}
            {activeTab === "compare" && (
              <motion.div
                key="compare-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
              >
                <ComparisonTable proposals={proposals} />
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Footer info brand */}
        <footer className="text-center py-10 text-xs text-stone-400 border-t border-stone-200">
          <p>© 2026 星槎もみじ中学校・もみじ祭実行委員会</p>
          <p className="mt-1">生徒一人ひとりの個性を絆でつなぎ、最高の学校祭の思い出を創りましょう🍁</p>
        </footer>

      </div>
    </div>
  );
}
