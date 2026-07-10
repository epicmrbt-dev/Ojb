import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for brainstorming festival objects using Gemini
  app.post("/api/gemini/generate-ideas", async (req, res) => {
    try {
      const { theme, availableMaterials, targetDifficulty, objectType, additionalInstructions } = req.body;

      // Access the injected API key
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured in secrets." });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemPrompt = `あなたは学校祭の装飾やオブジェ、モニュメント制作の専門家、および星槎もみじ中学校の学校祭（もみじ祭）を盛り上げるクリエイティブ・アドバイザーです。
生徒たちが主体となって協力し合い、思い出に残る象徴的なオブジェ（モニュメント）を作れるよう、創造的かつ実現可能なアイディアを提案してください。
提案は日本語で行い、必ず指定されたJSONフォーマットに従って返却してください。`;

      const userPrompt = `以下の条件に合う、学校祭（もみじ祭）のシンボル・オブジェのアイディアを3つ考えてください。

条件：
- テーマ: ${theme || "自由テーマ / もみじ（紅葉）・星・絆"}
- 利用可能な素材・材料の例: ${availableMaterials?.join(", ") || "段ボール、ペットボトル、模造紙、絵の具、LEDライト"}
- 想定する制作の難易度: ${targetDifficulty || "中級（協力すれば作れる）"}
- オブジェのタイプ: ${objectType || "校門アーチ、または中庭・ステージの大型立体モニュメント"}
- 追加の希望・メッセージ: ${additionalInstructions || "特になし"}

学校（星槎もみじ中学校）の特色である「共生」「絆」「個性」「モミジ（紅葉）」などの要素を自然に盛り込むと、より素晴らしいです。

必ず次のJSON構造（オブジェクトの配列）で出力してください。3つのアイディアが含まれている必要があります。`;

      const responseSchema = {
        type: Type.ARRAY,
        description: "学校祭オブジェのアイディアのリスト（3つ）",
        items: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "オブジェのタイトル・作品名（魅力的で分かりやすい日本語）"
            },
            description: {
              type: Type.STRING,
              description: "どのようなオブジェか、完成形のイメージを伝えるわかりやすい説明文（日本語）"
            },
            concept: {
              type: Type.STRING,
              description: "このオブジェのコンセプトや込められたメッセージ。学校（星槎もみじ中）やもみじ祭のテーマとの関連性（日本語）"
            },
            materials: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "必要な材料・道具の具体的なリスト（例：ダンボール 50箱、ペットボトル 200本、LED装飾、針金など）"
            },
            estimatedHours: {
              type: Type.INTEGER,
              description: "完成までにかかる総のべ制作時間（単位：時間。学生5〜10人程度のチームでの作業を想定）"
            },
            estimatedCostYen: {
              type: Type.INTEGER,
              description: "必要な購入品のおおよその予算（日本円。例：3000、5000、12000など。15000円以内が望ましい）"
            },
            difficulty: {
              type: Type.STRING,
              description: "難易度（「初級」「中級」「上級」のいずれか）"
            },
            size: {
              type: Type.STRING,
              description: "おおよそのサイズ感（例：高さ2m × 幅2m、または 奥行1.5mなど）"
            },
            constructionSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "主要な制作ステップ（4ステップ程度）"
            },
            pros: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "このアイディアのメリット・長所（例：華やかで見栄えが良い、リサイクル資材で安価など。2つ以上）"
            },
            cons: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "制作上の課題・注意点（例：雨に弱いので屋内設置が必要、LEDの配線作業が少し難しいなど。2つ以上）"
            },
            visualSketchDesc: {
              type: Type.STRING,
              description: "オブジェの完成予想図のビジュアル特徴（デザインスケッチをテキストで鮮明に描写したもの。色使いや形状など）"
            }
          },
          required: [
            "title", "description", "concept", "materials", "estimatedHours", 
            "estimatedCostYen", "difficulty", "size", "constructionSteps", "pros", "cons", "visualSketchDesc"
          ]
        }
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          temperature: 0.85
        }
      });

      const jsonText = response.text?.trim() || "[]";
      res.setHeader("Content-Type", "application/json");
      res.status(200).send(jsonText);
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Internal Server Error" });
    }
  });

  // Vite integration for development vs production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
