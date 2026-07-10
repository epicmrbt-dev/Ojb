import React, { useState } from "react";
import { Plus, Check, Info } from "lucide-react";
import { Proposal } from "../types";

interface ManualFormProps {
  onAddProposal: (proposal: Omit<Proposal, "id" | "createdAt" | "votes" | "comments" | "createdBy">) => void;
}

export default function ManualForm({ onAddProposal }: ManualFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [concept, setConcept] = useState("");
  const [materialsText, setMaterialsText] = useState("");
  const [estimatedHours, setEstimatedHours] = useState(15);
  const [estimatedCostYen, setEstimatedCostYen] = useState(3000);
  const [difficulty, setDifficulty] = useState<"初級" | "中級" | "上級">("中級");
  const [size, setSize] = useState("");
  const [objectType, setObjectType] = useState("中庭モニュメント");
  const [stepsText, setStepsText] = useState("");
  const [prosText, setProsText] = useState("");
  const [consText, setConsText] = useState("");
  const [visualSketchDesc, setVisualSketchDesc] = useState("");

  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    // Process lists
    const materials = materialsText
      ? materialsText.split(/[,，、\n]/).map(item => item.trim()).filter(Boolean)
      : ["ダンボール", "絵の具"];
    
    const constructionSteps = stepsText
      ? stepsText.split("\n").map(item => item.trim()).filter(Boolean)
      : ["ベースとなる骨組みをダンボールや木製枠で作る", "全体に装飾用の模造紙やお花紙を貼る", "ペンキやアクリル絵の具で色付けをする", "照明（LED）を取り付け、微調整して完成"];

    const pros = prosText
      ? prosText.split("\n").map(item => item.trim()).filter(Boolean)
      : ["生徒全員で役割を分担しやすい", "材料費が安く、学校祭後に簡単に片付け・分別廃棄ができる"];

    const cons = consText
      ? consText.split("\n").map(item => item.trim()).filter(Boolean)
      : ["雨に弱いため、雨天時の保護や屋内移動ルートの確保が必要", "サイズが大きいため十分な作業・乾燥スペースが必要"];

    onAddProposal({
      title,
      description,
      concept: concept || "もみじ祭を通じて星槎の絆を体現する",
      materials,
      estimatedHours: Number(estimatedHours) || 12,
      estimatedCostYen: Number(estimatedCostYen) || 2000,
      difficulty,
      size: size || "高さ 2m × 幅 1.5m",
      objectType,
      constructionSteps,
      pros,
      cons,
      visualSketchDesc: visualSketchDesc || "赤やオレンジの紅葉（もみじ）カラーが美しく映える、多角形の現代風モニュメント構造。"
    });

    // Reset Form
    setTitle("");
    setDescription("");
    setConcept("");
    setMaterialsText("");
    setEstimatedHours(15);
    setEstimatedCostYen(3000);
    setDifficulty("中級");
    setSize("");
    setObjectType("中庭モニュメント");
    setStepsText("");
    setProsText("");
    setConsText("");
    setVisualSketchDesc("");

    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-stone-100">
      <div className="flex items-center gap-3 mb-6 border-b border-stone-100 pb-4">
        <div className="p-2.5 bg-stone-100 text-stone-600 rounded-xl">
          <Plus className="w-5 h-5 text-stone-700" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-stone-800">生徒のアイディアを追加 📝</h2>
          <p className="text-xs text-stone-500">自分たちで考えたオリジナルオブジェの設計プランをボードに登録します。</p>
        </div>
      </div>

      {isSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-sm font-medium">
          <Check className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
          <span>提案がボードに追加されました！下にスクロールして確認できます。</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ① オブジェのタイトル *
            </label>
            <input
              type="text"
              placeholder="例：煌めくもみじのシンボルツリー"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ② オブジェの設置場所・タイプ
            </label>
            <select
              value={objectType}
              onChange={(e) => setObjectType(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 bg-white focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            >
              <option value="校門ウェルカムゲート">校門ウェルカムゲート</option>
              <option value="中庭・広場モニュメント">中庭・広場モニュメント</option>
              <option value="生徒玄関ロビーフォトブース">生徒玄関ロビーフォトブース</option>
              <option value="体育館ステージ舞台装飾">体育館ステージ舞台装飾</option>
              <option value="天井吊り下げ型アート">天井吊り下げ型アート</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
            ③ オブジェの説明・概要 *
          </label>
          <textarea
            placeholder="どんなオブジェなのか、大きさや見た目、どんな材料で作るかを簡潔に書いてください。"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
            ④ コンセプト・想い
          </label>
          <input
            type="text"
            placeholder="例：全校生徒のもみじ型メッセージを重ねて、一枚の大きな羽を表現する。"
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑤ 難易度
            </label>
            <div className="flex gap-1.5">
              {(["初級", "中級", "上級"] as const).map((level) => (
                <button
                  type="button"
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${difficulty === level ? "bg-stone-800 border-stone-800 text-white" : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"}`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑥ 予想制作時間（のべ時間）
            </label>
            <input
              type="number"
              min="1"
              value={estimatedHours}
              onChange={(e) => setEstimatedHours(Math.max(1, Number(e.target.value)))}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑦ 予算（円）
            </label>
            <input
              type="number"
              min="0"
              step="500"
              value={estimatedCostYen}
              onChange={(e) => setEstimatedCostYen(Math.max(0, Number(e.target.value)))}
              className="w-full px-3.5 py-2 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑧ 必要な材料（カンマや改行で区切る）
            </label>
            <textarea
              placeholder="例：ダンボール 30箱、ガムテープ 10巻、LEDストリップライト 3本、お花紙（赤・黄・橙） 各10パック"
              value={materialsText}
              onChange={(e) => setMaterialsText(e.target.value)}
              rows={2}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑨ サイズ感
            </label>
            <input
              type="text"
              placeholder="例：高さ1.8m × 幅1.5m × 奥行き1.0m"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
            ⑩ スケッチのビジュアル描写（ビジュアルイメージの文字説明）
          </label>
          <input
            type="text"
            placeholder="例：大きなもみじの木の幹に、全校生徒がちぎり絵で作った赤や黄色の葉っぱが散りばめられている構造。"
            value={visualSketchDesc}
            onChange={(e) => setVisualSketchDesc(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑪ 制作手順（改行でステップを追加）
            </label>
            <textarea
              placeholder="ステップ1: 幹を木材とダンボールで組み立てる&#10;ステップ2: 葉っぱカードを全校に配って書いてもらう&#10;ステップ3: 装飾して完成"
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              rows={3}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs font-mono"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑫ この案のメリット（改行で追加）
            </label>
            <textarea
              placeholder="・全校生徒が参加できる&#10;・材料費がすごく安い"
              value={prosText}
              onChange={(e) => setProsText(e.target.value)}
              rows={3}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1.5">
              ⑬ 制作上の課題（改行で追加）
            </label>
            <textarea
              placeholder="・重心が高いので転倒防止の重りが必要&#10;・カードを集めるスケジュールの管理"
              value={consText}
              onChange={(e) => setConsText(e.target.value)}
              rows={3}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-xs font-mono"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl transition duration-200 shadow-sm flex items-center justify-center gap-2 cursor-pointer text-sm"
        >
          <Plus className="w-4 h-4" />
          オリジナルアイディアを追加登録する
        </button>
      </form>
    </div>
  );
}
