import {expandedTopicsA} from './practice-expanded-a';
import {expandedTopicsB} from './practice-expanded-b';
import {expandedTopicsC} from './practice-expanded-c';
import {expandedTopicsD} from './practice-expanded-d';
export type PracticeTopic={id:string;category:string;zh:string;en:string};
const extra:PracticeTopic[]=[
  {
    "id": "integer-expressions",
    "category": "basics",
    "zh": "整數運算與運算式",
    "en": "Integer expressions"
  },
  {
    "id": "geometry-units",
    "category": "basics",
    "zh": "幾何計算與單位換算",
    "en": "Geometry and unit conversion"
  },
  {
    "id": "basic-io",
    "category": "basics",
    "zh": "文字與輸入輸出",
    "en": "Text and I/O"
  },
  {
    "id": "boolean-conditions",
    "category": "conditions",
    "zh": "布林邏輯與分支",
    "en": "Boolean conditions"
  },
  {
    "id": "calendar-validation",
    "category": "conditions",
    "zh": "日期與規則驗證",
    "en": "Calendar validation"
  },
  {
    "id": "loop-accumulation",
    "category": "loops",
    "zh": "迴圈、累加與乘積",
    "en": "Loops and accumulation"
  },
  {
    "id": "nested-enumeration",
    "category": "loops",
    "zh": "巢狀迴圈與組合枚舉",
    "en": "Nested enumeration"
  },
  {
    "id": "loop-sequences",
    "category": "loops",
    "zh": "費氏數列與基礎遞推",
    "en": "Fibonacci and recurrence"
  },
  {
    "id": "array-traversal",
    "category": "arrays",
    "zh": "一維陣列與索引走訪",
    "en": "Array traversal"
  },
  {
    "id": "prefix-sums",
    "category": "arrays",
    "zh": "一維前綴和與區間查詢",
    "en": "Prefix sums"
  },
  {
    "id": "array-search",
    "category": "arrays",
    "zh": "線性搜尋與去重",
    "en": "Linear search and deduplication"
  },
  {
    "id": "array-sort",
    "category": "arrays",
    "zh": "選擇、氣泡與插入排序",
    "en": "Elementary sorting"
  },
  {
    "id": "max-subarray",
    "category": "arrays",
    "zh": "最大連續子陣列",
    "en": "Maximum subarray"
  },
  {
    "id": "function-basics",
    "category": "functions",
    "zh": "函式定義、參數與回傳",
    "en": "Function definitions"
  },
  {
    "id": "recursive-functions",
    "category": "functions",
    "zh": "遞迴數學函式",
    "en": "Recursive math functions"
  },
  {
    "id": "advanced-constructs",
    "category": "functions",
    "zh": "泛型、閉包與自訂型別",
    "en": "Generics, closures and types"
  },
  {
    "id": "error-handling",
    "category": "functions",
    "zh": "錯誤處理、測試與模式比對",
    "en": "Errors, tests and pattern matching"
  },
  {
    "id": "matrix-basics",
    "category": "functions",
    "zh": "二維陣列與矩陣",
    "en": "Matrices"
  },
  {
    "id": "zero-one-knapsack",
    "category": "functions",
    "zh": "0/1背包與子集合最佳化",
    "en": "0/1 knapsack"
  },
  {
    "id": "grid-pathfinding",
    "category": "functions",
    "zh": "BFS 與格網路徑搜尋",
    "en": "BFS grid pathfinding"
  },
  {
    "id": "stair-dp",
    "category": "functions",
    "zh": "階梯路線動態規劃",
    "en": "Staircase dynamic programming"
  },
  {
    "id": "math-functions",
    "category": "math-library",
    "zh": "數學函式與數值取整",
    "en": "Math functions"
  },
  {
    "id": "combinatorics",
    "category": "math-library",
    "zh": "排列組合與計數",
    "en": "Combinatorics"
  },
  {
    "id": "math-geometry",
    "category": "math-library",
    "zh": "幾何、座標與距離",
    "en": "Geometry and distances"
  },
  {
    "id": "statistics",
    "category": "math-library",
    "zh": "平均、中位數與樣本統計",
    "en": "Statistics"
  },
  {
    "id": "math-clamp",
    "category": "math-library",
    "zh": "數值夾限與校正",
    "en": "Clamping and calibration"
  },
  {
    "id": "text-functions",
    "category": "data-library",
    "zh": "字串查找、替換與格式",
    "en": "Text operations"
  },
  {
    "id": "encoding",
    "category": "data-library",
    "zh": "編碼與封包處理",
    "en": "Encoding and packets"
  },
  {
    "id": "json",
    "category": "data-library",
    "zh": "JSON 解析",
    "en": "JSON parsing"
  },
  {
    "id": "file-path",
    "category": "data-library",
    "zh": "檔案路徑與副檔名",
    "en": "File paths"
  },
  {
    "id": "option-result",
    "category": "data-library",
    "zh": "Option、Result 與錯誤值",
    "en": "Option and Result"
  },
  {
    "id": "numeric-vectors",
    "category": "data-library",
    "zh": "向量、內積與 AI 特徵",
    "en": "Vectors and AI features"
  },
  {
    "id": "crypto-random",
    "category": "data-library",
    "zh": "隨機數與等值檢查",
    "en": "Random and equality"
  }
];
export const allTopics:PracticeTopic[]=[...extra,...expandedTopicsA,...expandedTopicsB,...expandedTopicsC,...expandedTopicsD];
export const topicById=Object.fromEntries(allTopics.map(t=>[t.id,t]));
export const topicAnchors:Record<string,string>={
  "progressive-tariff": "challenge-market-budget",
  "batch-packaging": "challenge-studio-panels",
  "schedule-clock": "challenge-frame-storage",
  "eligibility-ranking": "challenge-fair-ranking",
  "interval-union": "challenge-booking-overlap",
  "hysteresis-control": "challenge-assembly-orders",
  "inventory-ledger": "challenge-warehouse-transfer",
  "periodic-production": "challenge-assembly-orders",
  "digit-audit": "challenge-ticket-repair",
  "fraction-balance": "challenge-motor-service",
  "prime-factor-report": "challenge-divisor-friends",
  "modular-sequence": "challenge-collatz-range",
  "radix-report": "challenge-ticket-repair",
  "bitset-compare": "challenge-ticket-repair",
  "frequency-survey": "challenge-grade-percentiles",
  "difference-updates": "challenge-range-budget",
  "sorted-queries": "challenge-range-budget",
  "window-monitor": "challenge-sensor-smoothing",
  "matrix-rectangle": "challenge-stock-two-periods",
  "multi-key-ranking": "challenge-cubing-finals",
  "subsequence-planner": "challenge-stock-two-periods",
  "grid-components": "challenge-maze-break-wall",
  "weighted-routing": "challenge-maze-break-wall",
  "coin-optimization": "challenge-knapsack-count",
  "greedy-bookings": "challenge-stairs-minimum",
  "recursive-split": "challenge-gear-queries",
  "text-classification": "challenge-playlist-dual",
  "robust-measurement": "challenge-quality-batches"
};
export function legacyTopic(p:{id:string;category:string;modules:string[]}):string{
 const id=p.id;
 switch(p.category){
 case 'basics':
  if(/^(greeting|swap)$/.test(id))return 'basic-io';
  if(/^(rectangle|perimeter|minutes|seconds|celsius|app-film-set|app-movie-timeline|challenge-studio-panels|challenge-frame-storage)$/.test(id))return 'geometry-units';
  if(/^(app-school-fair|app-cashier|challenge-market-budget|challenge-cash-box)$/.test(id))return 'progressive-tariff';
  return 'integer-expressions';
 case 'conditions':
  if(/leap|calendar|booking/.test(id))return 'calendar-validation';
  if(/eligibility|ranking/.test(id))return 'eligibility-ranking';
  return 'boolean-conditions';
 case 'loops':
  if(/fibonacci|triangular/.test(id))return 'loop-sequences';
  if(/pairs|diagonal|combos|menu-triples/.test(id))return 'nested-enumeration';
  if(/bus|factory|assembly/.test(id))return 'periodic-production';
  if(/warehouse|savings/.test(id))return 'inventory-ledger';
  return 'loop-accumulation';
 case 'numbers':
  if(/gcd|lcm|motor/.test(id))return 'fraction-balance';
  if(/prime|divisor|perfect|square-test|trailing-zero/.test(id))return 'prime-factor-report';
  if(/binary|power-two/.test(id))return 'radix-report';
  if(/collatz/.test(id))return 'modular-sequence';
  return 'digit-audit';
 case 'arrays':
  if(/prefix|electricity|range-budget/.test(id))return 'prefix-sums';
  if(/sort|selection|bubble|insertion/.test(id))return 'array-sort';
  if(/rubik|cubing/.test(id))return 'multi-key-ranking';
  if(/profit-window|max-subarray|stock-two/.test(id))return 'max-subarray';
  if(/sensor|longest-rise/.test(id))return 'window-monitor';
  if(/search|distinct|inversions/.test(id))return 'array-search';
  if(/class-statistics|grade-percentiles/.test(id))return 'frequency-survey';
  return 'array-traversal';
 case 'functions':
  if(/maze/.test(id))return 'grid-pathfinding';
  if(/knapsack/.test(id))return 'zero-one-knapsack';
  if(/stairs/.test(id))return 'stair-dp';
  if(/matrix/.test(id))return 'matrix-basics';
  if(/generic|closure|fn-type/.test(id))return 'advanced-constructs';
  if(/fn-error|fn-test|fn-match/.test(id))return 'error-handling';
  if(/fn-factorial|fn-fibonacci|fn-triangular|fn-gcd|fn-power|fn-digits|fn-binomial|gear/.test(id))return 'recursive-functions';
  return 'function-basics';
 case 'math-library':
  if(/comb|perm|factorial/.test(id))return 'combinatorics';
  if(/hypot|camera|gps|photo|route-shortcut/.test(id))return 'math-geometry';
  if(/clamp|thermostat/.test(id))return 'math-clamp';
  if(/stats-|quality/.test(id))return 'statistics';
  return 'math-functions';
 case 'data-library':
  if(p.modules.includes('encoding'))return 'encoding';
  if(p.modules.includes('json'))return 'json';
  if(p.modules.includes('path'))return 'file-path';
  if(p.modules.includes('option')||p.modules.includes('result'))return 'option-result';
  if(p.modules.includes('numeric'))return 'numeric-vectors';
  if(p.modules.includes('crypto')||p.modules.includes('random'))return 'crypto-random';
  if(/playlist|log-/.test(id))return 'text-classification';
  return 'text-functions';
 default:throw new Error('Unknown category '+p.category);
 }
}
