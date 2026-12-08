export type Localized = {zh:string;en:string};
export type ErrorEntry = {code:string;category:string;title:Localized;message:string;cause:Localized;fix:Localized;prevent:Localized;bad:string;good:string;lessons:string[];source:string};
export const errorReference: ErrorEntry[] = [
  {
    "code": "SE1001",
    "category": "syntax",
    "title": {
      "zh": "非預期的語法符號",
      "en": "Unexpected token"
    },
    "message": "Expected …, found ….",
    "cause": {
      "zh": "解析器需要特定語法符號或名稱，但目前讀到其他符號，或者已到行尾。訊息會說明預期和實際讀到的 token。",
      "en": "The parser expected a specific token or name but found another token or the end of a line. The hint reports expected and actual tokens."
    },
    "fix": {
      "zh": "先看 Expected 與 found；檢查標記處及上一行，補上缺失的名稱或結構。",
      "en": "Read Expected and found; inspect the marked position and preceding line, then supply the missing name or structure."
    },
    "prevent": {
      "zh": "使用完整的 use 模組名稱、make 函式名稱，並配對括號。不要只在錯誤標記處任意加符號。",
      "en": "Supply names after use and make, match delimiters, and avoid blindly inserting punctuation."
    },
    "bad": "use",
    "good": "use math\nsay math.sqrt 9",
    "lessons": [
      "hello-se",
      "modules",
      "functions"
    ],
    "source": "src/parser/parser.cpp"
  },
  {
    "code": "SE1002",
    "category": "syntax",
    "title": {
      "zh": "缺少有效運算式",
      "en": "Expected expression"
    },
    "message": "I expected a value here, but found ….",
    "cause": {
      "zh": "需要一個值或運算式的位置沒有合法內容。例如 say 後沒有值。",
      "en": "A position requiring an expression has no valid value, such as say without an operand."
    },
    "fix": {
      "zh": "補上常值、已宣告的名稱或完整運算式。",
      "en": "Supply a literal, declared name or complete expression."
    },
    "prevent": {
      "zh": "完成每個指派右側、運算子的兩個運算元及輸出內容後再執行 check。",
      "en": "Complete assignment right-hand sides, operands and output expressions before checking."
    },
    "bad": "say",
    "good": "say \"Hello SE\"",
    "lessons": [
      "hello-se",
      "operators",
      "values-variables"
    ],
    "source": "src/parser/parser.cpp"
  },
  {
    "code": "SE1003",
    "category": "syntax",
    "title": {
      "zh": "敘述後有多餘符號",
      "en": "Unexpected token after statement"
    },
    "message": "Unexpected token after a complete statement: ….",
    "cause": {
      "zh": "解析器已完成一個敘述，但行尾之前仍有無法接受的 token。",
      "en": "The parser completed a statement but found an invalid trailing token before the line ended."
    },
    "fix": {
      "zh": "移除多餘的符號；若要執行另一個敘述，另起一行。",
      "en": "Remove extra tokens or start the next statement on a new line."
    },
    "prevent": {
      "zh": "SE 通常一行一個敘述；不必在行尾加分號，也不要把兩個指令黏在一起。",
      "en": "Use one statement per line; do not append unnecessary semicolons or concatenate statements."
    },
    "bad": "say 1 say 2",
    "good": "say 1\nsay 2",
    "lessons": [
      "hello-se",
      "operators",
      "functions"
    ],
    "source": "src/parser/parser.cpp"
  },
  {
    "code": "SE1004",
    "category": "syntax",
    "title": {
      "zh": "縮排不是四格的倍數",
      "en": "Invalid indentation width"
    },
    "message": "Indentation must use groups of 4 spaces.",
    "cause": {
      "zh": "Lexer 發現區塊前的空格數不符合四格縮排規則。其他縮排錯誤可能使用一般錯誤代碼。",
      "en": "The lexer found indentation that is not in groups of four spaces. Other indentation problems may use a generic code."
    },
    "fix": {
      "zh": "將 if、while、make 等區塊內的敘述向右縮排四個空格，同層敘述對齊。",
      "en": "Indent each block by four spaces and align statements at the same level."
    },
    "prevent": {
      "zh": "VS Code 使用空格、Tab Size 4；不要混用不一致的縮排。",
      "en": "Configure VS Code to insert spaces with Tab Size 4; avoid inconsistent indentation."
    },
    "bad": "if true\n  say \"OK\"",
    "good": "if true\n    say \"OK\"",
    "lessons": [
      "conditions",
      "loops",
      "functions",
      "web-language"
    ],
    "source": "src/lexer/lexer.cpp"
  },
  {
    "code": "SE1005",
    "category": "syntax",
    "title": {
      "zh": "文字缺少結尾雙引號",
      "en": "Unterminated text literal"
    },
    "message": "This text is missing its closing quote.",
    "cause": {
      "zh": "Text 常值開始後，在換行或檔案結束前未找到對應的雙引號。",
      "en": "A Text literal reaches a newline or end of file without its closing double quote."
    },
    "fix": {
      "zh": "補上雙引號；字串內需要雙引號時用 \\\"，換行用 \\n。",
      "en": "Close the quote; escape embedded quotes with \\\" and newlines with \\n."
    },
    "prevent": {
      "zh": "使用編輯器的括號／引號配對功能，留意文字高亮是否延伸到下一行。",
      "en": "Use editor quote pairing and watch for string highlighting extending beyond the intended text."
    },
    "bad": "say \"Hello",
    "good": "say \"Hello\"",
    "lessons": [
      "hello-se",
      "literals",
      "text-bytes"
    ],
    "source": "src/lexer/lexer.cpp"
  },
  {
    "code": "SE2001",
    "category": "name",
    "title": {
      "zh": "未知名稱",
      "en": "Unknown name"
    },
    "message": "Unknown name 'scroe'. No variable, function, type or imported module with this name is visible here.",
    "cause": {
      "zh": "目前作用域沒有該名稱，可能是拼字、大小寫、尚未宣告、未匯入模組或名稱位於其他區塊。",
      "en": "No such name is visible in the current scope. Possible causes include a typo, capitalization, missing declaration/import or a name in another block."
    },
    "fix": {
      "zh": "確認宣告位置與拼字。若出現 Did you mean: 'score'?，先確認那個名稱確實是你要使用的，再採用 Quick Fix。",
      "en": "Check declaration and spelling. If Did you mean: 'score'? appears, verify that it is the intended name before applying Quick Fix."
    },
    "prevent": {
      "zh": "使用有意義且一致的命名、先宣告再使用、透過 Hover 和自動補全確認名稱。若名稱很短、差異太大或有多個同等候選，不一定有單一建議。",
      "en": "Use consistent descriptive names, declare before use and inspect completions/hover. Short names, distant spellings or equally good candidates may not yield a unique suggestion."
    },
    "bad": "score = 100\nsay scroe",
    "good": "score = 100\nsay score",
    "lessons": [
      "values-variables",
      "functions",
      "modules",
      "developer-diagnostics"
    ],
    "source": "src/runtime/error.cpp"
  },
  {
    "code": "SE2002",
    "category": "name",
    "title": {
      "zh": "未知成員或方法",
      "en": "Unknown member or method"
    },
    "message": "… has no member/method named '…'.",
    "cause": {
      "zh": "點號左側的值或模組沒有該成員；也可能是把另一種型別的 API 用在此處。",
      "en": "The receiver or module has no such member; an API belonging to another type may have been used."
    },
    "fix": {
      "zh": "確認左側值的型別，查看模組文件或 value.help（適用時），修正成員名稱。",
      "en": "Check the receiver type and module docs or value.help where supported, then correct the member name."
    },
    "prevent": {
      "zh": "輸入點號後利用 VS Code 補全，確認方法參數與欄位用途。",
      "en": "Use dot completion and verify method parameters and field usage."
    },
    "bad": "message = \"Hello\"\nsay message.uppre",
    "good": "message = \"Hello\"\nsay message.upper",
    "lessons": [
      "text-bytes",
      "collections",
      "types-methods",
      "modules"
    ],
    "source": "src/runtime/error.cpp"
  },
  {
    "code": "SE2101",
    "category": "type",
    "title": {
      "zh": "重新指派的型別不相容",
      "en": "Assignment type mismatch"
    },
    "message": "Type mismatch: '…' expects …, but the new value is ….",
    "cause": {
      "zh": "既有變數的型別與新的指派值不相容。",
      "en": "The new assigned value is incompatible with the existing variable type."
    },
    "fix": {
      "zh": "使用相容的值；若轉換在語意上合理則明確轉型，否則使用另一個變數。",
      "en": "Assign a compatible value, explicitly convert when meaningful, or use a separate variable."
    },
    "prevent": {
      "zh": "從第一次指派就決定名稱用途，避免同一名稱交替存放不同類別的資料。",
      "en": "Give each name a clear purpose and avoid alternating unrelated kinds of data."
    },
    "bad": "score = 100\nscore = \"90\"",
    "good": "score = 100\nscore = int \"90\"\nsay score",
    "lessons": [
      "values-variables",
      "typing-generics",
      "input-output"
    ],
    "source": "src/type/checker.cpp"
  },
  {
    "code": "SE2102",
    "category": "type",
    "title": {
      "zh": "函式引數數量不符",
      "en": "Wrong argument count"
    },
    "message": "This call needs … values, but got ….",
    "cause": {
      "zh": "函式或方法呼叫的引數數量不符合簽名；可變引數函式可能要求最少數量。",
      "en": "The call's argument count does not match its signature; variadic functions may require a minimum count."
    },
    "fix": {
      "zh": "查看 make 或模組簽名，補上缺少的引數或移除多餘引數。",
      "en": "Inspect the make declaration or module signature and add missing or remove extra arguments."
    },
    "prevent": {
      "zh": "使用 Signature Help；複合運算式和負數引數必要時用括號分組。",
      "en": "Use Signature Help; group compound or negative arguments when necessary."
    },
    "bad": "make add a:Int b:Int -> Int\n    give a + b\nsay add 5",
    "good": "make add a:Int b:Int -> Int\n    give a + b\nsay add 5 3",
    "lessons": [
      "functions",
      "modules",
      "developer-diagnostics"
    ],
    "source": "src/type/checker.cpp"
  },
  {
    "code": "SE2103",
    "category": "type",
    "title": {
      "zh": "函式引數型別不符",
      "en": "Argument type mismatch"
    },
    "message": "Argument … expects …, but received ….",
    "cause": {
      "zh": "指定位置的引數型別不符合參數所要求的型別。泛型或特殊呼叫亦可能由其他檢查報錯。",
      "en": "An argument's type does not match the expected parameter type. Generic or special calls may report other diagnostics."
    },
    "fix": {
      "zh": "依訊息中的引數序號、預期型別及實際型別，修正傳入值或做合理轉型。",
      "en": "Use the reported argument index, expected and actual types to correct or explicitly convert the value."
    },
    "prevent": {
      "zh": "呼叫前查看參數型別；ask 的文字輸入不會自動成為 Int。",
      "en": "Check parameter types before calling; text read through ask does not automatically become Int."
    },
    "bad": "make square x:Int -> Int\n    give x * x\nsay square \"6\"",
    "good": "make square x:Int -> Int\n    give x * x\nn = int \"6\"\nsay square n",
    "lessons": [
      "functions",
      "typing-generics",
      "input-output"
    ],
    "source": "src/type/checker.cpp"
  },
  {
    "code": "SE2104",
    "category": "type",
    "title": {
      "zh": "條件不是 Bool",
      "en": "Non-Bool condition"
    },
    "message": "if/while needs a Bool condition, but received ….",
    "cause": {
      "zh": "if 或 while 收到已知的非 Bool 型別；SE 不應依賴其他語言的 truthy/falsy 規則。",
      "en": "An if or while receives a known non-Bool type. Do not rely on truthy/falsy rules from other languages."
    },
    "fix": {
      "zh": "用比較或邏輯運算式明確產生 Bool。",
      "en": "Use an explicit comparison or logical expression yielding Bool."
    },
    "prevent": {
      "zh": "寫 if count != 0、while n > 0，而不是直接用數字作條件。",
      "en": "Write if count != 0 or while n > 0 rather than using a number directly."
    },
    "bad": "count = 3\nif count\n    say \"OK\"",
    "good": "count = 3\nif count != 0\n    say \"OK\"",
    "lessons": [
      "conditions",
      "loops",
      "operators"
    ],
    "source": "src/type/checker.cpp"
  },
  {
    "code": "SE2105",
    "category": "type",
    "title": {
      "zh": "函式回傳型別不符",
      "en": "Return type mismatch"
    },
    "message": "Return type mismatch: function expects …, but give returns ….",
    "cause": {
      "zh": "give 回傳的型別與函式已宣告或推斷的回傳型別不相容。",
      "en": "A give returns a type incompatible with the declared or inferred function return type."
    },
    "fix": {
      "zh": "回傳符合契約的值，或在確實需要不同回傳型別時修正 -> 型別與呼叫端。",
      "en": "Return a compatible value or, if the function contract must change, update its return type and callers."
    },
    "prevent": {
      "zh": "檢查所有分支的 give，明確註記回傳型別並測試不同路徑。",
      "en": "Check give in every branch, annotate return types and test different paths."
    },
    "bad": "make answer -> Int\n    give \"42\"",
    "good": "make answer -> Int\n    give 42",
    "lessons": [
      "functions",
      "typing-generics",
      "recursion"
    ],
    "source": "src/type/checker.cpp"
  },
  {
    "code": "SE000",
    "category": "general",
    "title": {
      "zh": "尚未細分的一般錯誤",
      "en": "General diagnostic"
    },
    "message": "The message and hint depend on the actual problem.",
    "cause": {
      "zh": "SE000 是 Error 的預設代碼，不代表單一錯誤原因。未單獨編號的語法、型別、執行或其他問題可使用此代碼。",
      "en": "SE000 is the default Error code, not a single cause. Unclassified syntax, type, runtime and other errors may use it."
    },
    "fix": {
      "zh": "閱讀完整錯誤訊息與 Try 提示，先判斷在 check、run 或 web check 哪個階段出錯，再建立最小重現範例。",
      "en": "Read the full message and Try hint; identify whether check, run or web check failed, then create a minimal reproduction."
    },
    "prevent": {
      "zh": "先做靜態檢查、再測試執行；驗證輸入、索引、檔案及網路狀態，不要把 SE000 全部視為同一問題。",
      "en": "Check before running, test inputs and indices, verify file/network state, and do not treat every SE000 as the same problem."
    },
    "bad": "break",
    "good": "for i in 1..5\n    if i == 3\n        break\n    say i",
    "lessons": [
      "errors",
      "loops",
      "developer-diagnostics",
      "testing"
    ],
    "source": "include/s/error.hpp"
  }
];
export const errorCategories = [{"id":"syntax","title":{"zh":"語法與縮排","en":"Syntax and indentation"}},{"id":"name","title":{"zh":"名稱與成員","en":"Names and members"}},{"id":"type","title":{"zh":"型別與函式","en":"Types and functions"}},{"id":"general","title":{"zh":"一般診斷","en":"General diagnostics"}}];
