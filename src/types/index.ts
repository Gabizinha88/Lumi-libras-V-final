/**
 * O que este arquivo faz: centraliza as interfaces e tipos TypeScript compartilhados
 * (abas de navegação, estatísticas do usuário, etapas da trilha e conquistas).
 * Quem usa: App.tsx, telas, modais, lógica de gamificação e arquivos de dados.
 * Relação com o TCC: espelha as estruturas das classes conceituais Estatisticas, EtapaDaTrilha e Conquista do Diagrama de Classes UML.
 */

// Identificadores literais das 7 telas navegáveis do aplicativo autenticado (controlados por currentTab em App.tsx)
export type TabType =
  | 'home'
  | 'trail'
  | 'alphabet'
  | 'daily-signs'
  | 'memory-game'
  | 'achievements'
  | 'credits-curiosities';

// Corresponde à classe 'Estatisticas' (composição 1:1 dentro de Usuario / mapa 'stats' no Firestore)
export interface UserStats {
  stars: number;                // Total acumulado de estrelas douradas
  streakDays: number;           // Dias consecutivos de prática (ofensiva/chama)
  xp: number;                   // Pontos de experiência acumulados (cada 50 XP = +1 nível)
  level: number;                // Nível atual do aprendiz (inicia em 1)
  levelTitle: string;           // Título amigável do nível (ex.: 'Lumi Aprendiz')
  todayCompleted: boolean;      // Indica se o aprendiz já realizou alguma prática hoje
  soundEnabled: boolean;        // Preferência de efeitos sonoros (Web Audio API)
  highContrast: boolean;        // Preferência de acessibilidade: modo alto contraste
  darkMode: boolean;            // Preferência visual: modo noturno
  fontSize: 'normal' | 'large'; // Preferência de acessibilidade: tamanho da fonte (100% ou 122%)
  colorblindMode?: boolean;     // Campo legado: mantido apenas por compatibilidade com documentos antigos no Firestore
  lastHighFiveDate?: string;    // Data 'YYYY-MM-DD' do último cumprimento diário ("Toca aqui!")
  weeklyTrainedDates?: string[]; // Histórico recente de datas 'YYYY-MM-DD' para o cartão Missão da Semana
}

// Representa cada cartão de letra apresentado na fase de observação de uma etapa da trilha
export interface TrailStageLetter {
  letter: string;
  name: string;
  signImagePath: string;
  tip?: string;
  wordGroup?: string; // Opcional: agrupa visualmente as letras de cada palavra na Etapa 8 (Soletrando Palavras)
}

// Representa uma alternativa visual (imagem de mão) dentro de uma pergunta do quiz da trilha
export interface TrailStageQuestionOption {
  id: string;
  signImagePath: string;
  isCorrect: boolean;
}

// Representa uma pergunta de múltipla escolha do quiz de fixação da trilha
export interface TrailStageQuestion {
  id: string;
  targetLetter: string;
  prompt: string;
  options: TrailStageQuestionOption[];
  hint?: string;
  wordContext?: {
    word: string;
    letterIndex: number; // Índice 0-based da letra atual sendo soletrada dentro da palavra
  };
}

// Corresponde à classe 'EtapaDaTrilha' do Diagrama de Classes UML (9 etapas em librasTrailAlphabetData.ts)
export interface TrailAlphabetStage {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  lettersSummary: string;
  letters: TrailStageLetter[];
  questions: TrailStageQuestion[];
  rewardStars: number;
  rewardXp: number;
}

// Corresponde à classe 'Conquista' do Diagrama de Classes UML (avaliada dinamicamente por avaliarConquistas)
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  rewardStars: number;
  progress?: { current: number; total: number };
}
