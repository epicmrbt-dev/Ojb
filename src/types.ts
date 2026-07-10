export interface Proposal {
  id: string;
  title: string;
  description: string;
  concept: string;
  materials: string[];
  estimatedHours: number;
  estimatedCostYen: number;
  difficulty: "初級" | "中級" | "上級";
  size: string;
  constructionSteps: string[];
  pros: string[];
  cons: string[];
  visualSketchDesc: string;
  objectType: string;
  createdAt: string;
  createdBy: "AI" | "生徒";
  votes: {
    like: number;
    amazing: number;
    wantToBuild: number;
    looksFun: number;
  };
  comments: Comment[];
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface GeneratorConfig {
  theme: string;
  availableMaterials: string[];
  targetDifficulty: "初級" | "中級" | "上級";
  objectType: string;
  additionalInstructions: string;
}
