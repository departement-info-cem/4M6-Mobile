import React, { JSX } from "react";
import "./styles.css";

// Étiquette d'exercice H27 : 🤖 Avec IA (Claude Code ou équivalent, obligatoire) ou ✍️ À la main (aucune IA).
export default function Etiquette({ type }: { type: "claude" | "main" }): JSX.Element {
  return type === "claude" ? (
    <span className="etiquette etiquette-claude" title="Exercice à faire avec Claude Code ou un outil équivalent">🤖 Avec IA</span>
  ) : (
    <span className="etiquette etiquette-main" title="Exercice à faire à la main, sans IA">✍️ À la main</span>
  );
}
