export const labSections = [
  {
    "id": "search",
    "title": {
      "zh": "全站智慧搜尋",
      "en": "Global search"
    },
    "description": {
      "zh": "搜尋語法、模組函式、錯誤代碼、教科書與範例。",
      "en": "Search syntax, module members, errors, chapters and examples."
    }
  },
  {
    "id": "reference",
    "title": {
      "zh": "正式語言參考",
      "en": "Language reference"
    },
    "description": {
      "zh": "語言規則、語法綱要、型別、運算子及記憶體模型。",
      "en": "Language rules, grammar outline, types, operators and memory model."
    }
  },
  {
    "id": "cookbook",
    "title": {
      "zh": "SE 實用程式食譜",
      "en": "SE Cookbook"
    },
    "description": {
      "zh": "依領域查找可重用的程式範例。",
      "en": "Find reusable code examples by topic."
    }
  },
  {
    "id": "style",
    "title": {
      "zh": "官方程式風格指南",
      "en": "Style guide"
    },
    "description": {
      "zh": "命名、縮排、分組、函式及錯誤處理。",
      "en": "Naming, indentation, grouping, functions and error handling."
    }
  },
  {
    "id": "changelog",
    "title": {
      "zh": "版本與升級指南",
      "en": "Changelog & migration"
    },
    "description": {
      "zh": "正式 Release 歷史、相容性與升級步驟。",
      "en": "Official releases, compatibility and migration steps."
    }
  },
  {
    "id": "roadmap",
    "title": {
      "zh": "學習路線圖",
      "en": "Learning roadmap"
    },
    "description": {
      "zh": "選擇學習方向並在本機記錄章節進度。",
      "en": "Choose a track and save chapter progress locally."
    }
  },
  {
    "id": "templates",
    "title": {
      "zh": "專案模板",
      "en": "Project templates"
    },
    "description": {
      "zh": "下載 SE 專案檔案並依指令開始。",
      "en": "Download starter files and follow setup instructions."
    }
  },
  {
    "id": "visualizer",
    "title": {
      "zh": "程式執行視覺化",
      "en": "Code visualizer"
    },
    "description": {
      "zh": "逐步查看教學子集的變數與輸出。",
      "en": "Step through variables and output in the teaching subset."
    }
  },
  {
    "id": "judge",
    "title": {
      "zh": "線上練習與評測",
      "en": "Practice judge"
    },
    "description": {
      "zh": "依輸入輸出規格執行有限制的測資評測。",
      "en": "Run bounded test cases against input/output requirements."
    }
  },
  {
    "id": "explorer",
    "title": {
      "zh": "Compiler Explorer",
      "en": "Compiler Explorer"
    },
    "description": {
      "zh": "真正的 Web 編譯輸出、教學語法樹及原生 CLI 分析指令。",
      "en": "Actual Web output, teaching AST and native CLI analysis commands."
    }
  },
  {
    "id": "benchmarks",
    "title": {
      "zh": "效能測試中心",
      "en": "Benchmark center"
    },
    "description": {
      "zh": "本機瀏覽器實測、可重現原生基準與測量方法。",
      "en": "Measured local browser runs and reproducible native benchmark methods."
    }
  },
  {
    "id": "packages",
    "title": {
      "zh": "SE 套件中心",
      "en": "Package center"
    },
    "description": {
      "zh": "標準模組索引、本機套件清單、下載範例與安裝方式。",
      "en": "Standard library index, local package catalog, downloads and install instructions."
    }
  }
];

export const referenceTopics = [
  {
    "id": "source",
    "title": {
      "zh": "原始碼與語法結構",
      "en": "Source and grammar"
    },
    "body": {
      "zh": "使用 .se；# 為註解。區塊採四格縮排，通常一行一敘述。以下是教學用 EBNF 綱要，不是完整 Parser 規格。",
      "en": "Use .se, # comments and four-space indentation. The EBNF below is an explanatory outline, not a complete parser grammar."
    },
    "code": "program = { statement } ;\nstatement = assignment | say | if | for | while | function | ... ;\nassignment = name, \"=\", expression, NEWLINE ;\nfunction = \"make\", name, { parameter }, [\"->\", type], NEWLINE, INDENT, block, DEDENT ;\nparameter = name, [\":\", type] ;\nblock = statement, {statement} ;"
  },
  {
    "id": "types",
    "title": {
      "zh": "型別與推斷",
      "en": "Types and inference"
    },
    "body": {
      "zh": "原生 Int 為有號 64 位元（−2^63 至 2^63−1），Num 為 double。Text、Bool、Bytes、List、Map、Set 及其他執行期型別各有自己的行為；未註記時可推斷，不能視為任意型別。",
      "en": "Native Int is signed 64-bit; Num is double. Text, Bool, Bytes, List, Map, Set and other runtime families have distinct behavior. Inference does not imply arbitrary compatibility."
    },
    "code": "make add a:Int b:Int -> Int\n    give a + b\nsay add 2 3"
  },
  {
    "id": "operators",
    "title": {
      "zh": "運算子與優先序",
      "en": "Operators and precedence"
    },
    "body": {
      "zh": "以下由高到低，依 v0.10.4 語法參考。次方為右結合；有歧義時括號分組。= 是指派、== 是比較，% 取得餘數。",
      "en": "Highest to lowest per v0.10.4 syntax reference. Power is right-associative. Group ambiguous expressions. = assigns, == compares and % computes remainder."
    },
    "code": "**\nunary - / not\n* / %\n+ -\n..\n< <= > >=\n== !=\nand\nor"
  },
  {
    "id": "calls",
    "title": {
      "zh": "函式、泛型與作用域",
      "en": "Functions, generics and scope"
    },
    "body": {
      "zh": "make 宣告，give 回傳。參數以空格分隔，型別可註記。巢狀函式與物件欄位受作用域規則限制；不應以未宣告名稱代替全域變數。",
      "en": "make declares, give returns, and space-separated parameters may carry annotations. Nested functions and object fields follow scope rules; do not rely on undeclared names."
    },
    "code": "make identity[T] value:T -> T\n    give value"
  },
  {
    "id": "memory",
    "title": {
      "zh": "記憶體與資源",
      "en": "Memory and resources"
    },
    "body": {
      "zh": "v0.10.4 的 C++ Value 使用 variant；集合、物件及部分 handle 透過 shared_ptr 儲存。這是實作資訊，不代表完整語言層級 GC、所有權或循環回收保證。資源依 API 的 close/free 規定釋放。",
      "en": "The C++ Value uses variant, with shared_ptr for collections, objects and some handles. This is implementation detail, not a language-level GC, ownership or cycle-collection guarantee. Release resources through their documented close/free APIs."
    },
    "code": "# Consult each resource API before using handles.\nuse file"
  },
  {
    "id": "targets",
    "title": {
      "zh": "目標與相容性",
      "en": "Targets and compatibility"
    },
    "body": {
      "zh": "v0.10.4 提供 Linux x64、macOS x64/ARM64、Windows x64 的原生套件及 Web WASM。原生 build 需要 C++20，部分程式使用 interpreter-backed runtime；Web 是獨立子集，自舉後端暫停。Metal 曾實機驗證，CUDA 尚未實機驗證。",
      "en": "v0.10.4 ships Linux x64, macOS x64/ARM64, Windows x64 and Web WASM assets. Native build needs C++20 and may use an interpreter-backed runtime. Web is a separate subset; selfhost is suspended. Metal has hardware validation; CUDA hardware is unverified."
    },
    "code": "se check app.se\nse run app.se\nse build app.se\nse web check web.se\nse web build web.se dist"
  },
  {
    "id": "api",
    "title": {
      "zh": "API 契約與錯誤",
      "en": "API contracts and diagnostics"
    },
    "body": {
      "zh": "查閱函式庫的 usage、描述、範例；可能失敗的操作以 try 處理。錯誤代碼查錯誤百科；se symbols 提供編譯器型別資訊。未記載的行為不應視為穩定契約。",
      "en": "Consult module usage, descriptions and examples; use try for fallible operations. Look up diagnostics and use se symbols for resolved types. Undocumented behavior is not a stable contract."
    },
    "code": "se explain make\nse symbols app.se"
  }
];

export const styleTopics = [
  {
    "title": {
      "zh": "四格縮排",
      "en": "Four-space indentation"
    },
    "body": {
      "zh": "同層敘述對齊，不使用大括號表示區塊。",
      "en": "Align statements in the same block; do not use braces as block markers."
    },
    "code": "if score >= 60\n    say \"Pass\""
  },
  {
    "title": {
      "zh": "清楚的名稱",
      "en": "Meaningful names"
    },
    "body": {
      "zh": "變數及函式建議使用 snake_case，型別與元件可用 PascalCase。這是建議風格，不是新增的編譯規則。",
      "en": "Prefer snake_case for variables/functions and PascalCase for types/components. These are conventions, not new compiler rules."
    },
    "code": "total_score = 0\nmake calculate_total a:Int b:Int -> Int\n    give a + b"
  },
  {
    "title": {
      "zh": "只在需要時分組",
      "en": "Group where needed"
    },
    "body": {
      "zh": "保留低標點呼叫，負數與複合引數需要明確界線時使用括號。",
      "en": "Keep low-punctuation calls; group negative or compound arguments when necessary."
    },
    "code": "make twice x:Int -> Int\n    give x * 2\nsay twice (2 + 3)"
  },
  {
    "title": {
      "zh": "函式契約",
      "en": "Function contracts"
    },
    "body": {
      "zh": "公開函式標示參數及回傳型別，避免把輸出當成回傳。",
      "en": "Annotate public parameters and returns; distinguish printing from returning."
    },
    "code": "make square x:Int -> Int\n    give x * x"
  },
  {
    "title": {
      "zh": "錯誤與測試",
      "en": "Errors and tests"
    },
    "body": {
      "zh": "處理可失敗操作，避免忽略失敗；先 check，再以正常與邊界資料測試。",
      "en": "Handle fallible operations and test ordinary and boundary inputs after checking."
    },
    "code": "use test\nmake square x:Int -> Int\n    give x * x\ntest.equal (square 3) 9"
  }
];

export const recipes = [
  {
    "id": "sum",
    "category": {
      "zh": "演算法",
      "en": "Algorithm"
    },
    "title": {
      "zh": "累加總和",
      "en": "Range sum"
    },
    "target": "native",
    "code": "total = 0\nfor i in 1..100\n    total += i\nsay total",
    "expected": "5050"
  },
  {
    "id": "max",
    "category": {
      "zh": "演算法",
      "en": "Algorithm"
    },
    "title": {
      "zh": "最大值",
      "en": "Maximum"
    },
    "target": "native",
    "code": "values = [4, 9, 2, 7]\nbest = values[0]\nfor v in values\n    if v > best\n        best = v\nsay best",
    "expected": "9"
  },
  {
    "id": "sort",
    "category": {
      "zh": "演算法",
      "en": "Algorithm"
    },
    "title": {
      "zh": "插入排序",
      "en": "Insertion sort"
    },
    "target": "native",
    "code": "a = [5, 2, 9, 1, 3]\nfor i in 1..4\n    key = a[i]\n    j = i - 1\n    while j >= 0\n        if a[j] <= key\n            break\n        a[j+1] = a[j]\n        j -= 1\n    a[j+1] = key\nsay a",
    "expected": "[1, 2, 3, 5, 9]"
  },
  {
    "id": "gcd",
    "category": {
      "zh": "演算法",
      "en": "Algorithm"
    },
    "title": {
      "zh": "最大公因數",
      "en": "Euclid GCD"
    },
    "target": "native",
    "code": "a = 48\nb = 18\nwhile b != 0\n    r = a % b\n    a = b\n    b = r\nsay a",
    "expected": "6"
  },
  {
    "id": "binary",
    "category": {
      "zh": "演算法",
      "en": "Algorithm"
    },
    "title": {
      "zh": "二分搜尋",
      "en": "Binary search"
    },
    "target": "native",
    "code": "a = [2, 4, 6, 8, 10]\nlo = 0\nhi = 4\nanswer = -1\nwhile lo <= hi\n    mid = int ((lo + hi) / 2)\n    if a[mid] == 8\n        answer = mid\n        break\n    if a[mid] < 8\n        lo = mid + 1\n    else\n        hi = mid - 1\nsay answer",
    "expected": "3"
  },
  {
    "id": "calc",
    "category": {
      "zh": "入門",
      "en": "Basics"
    },
    "title": {
      "zh": "計算機",
      "en": "Calculator"
    },
    "target": "native",
    "code": "read a:Int\nread b:Int\nsay a + b\nsay a * b",
    "expected": "Input: 6 7\n13\n42"
  },
  {
    "id": "file",
    "category": {
      "zh": "系統",
      "en": "System"
    },
    "title": {
      "zh": "儲存文字",
      "en": "Write and read a file"
    },
    "target": "native",
    "code": "use file\ntry file.write \"se-demo.txt\" \"Hello SE\"\ncontent = try file.read \"se-demo.txt\"\nsay content",
    "expected": "Hello SE"
  },
  {
    "id": "json",
    "category": {
      "zh": "系統",
      "en": "System"
    },
    "title": {
      "zh": "JSON 資料",
      "en": "JSON data"
    },
    "target": "native",
    "code": "use json\nvalue = json.parse \"{\\\"name\\\":\\\"SE\\\"}\"\nsay value[\"name\"]",
    "expected": "SE"
  },
  {
    "id": "web",
    "category": {
      "zh": "網站",
      "en": "Web"
    },
    "title": {
      "zh": "雙頁網站",
      "en": "Two-page website"
    },
    "target": "web",
    "code": "page \"/\"\n    webui.heading \"Hello SE\"\n    webui.button \"About\" \"/about\"\npage \"/about\"\n    webui.heading \"About\"\n    webui.link \"Home\" \"/\"",
    "expected": "HTML / CSS / JS / TS"
  },
  {
    "id": "game",
    "category": {
      "zh": "遊戲",
      "en": "Games"
    },
    "title": {
      "zh": "數字猜測邏輯",
      "en": "Guessing-game logic"
    },
    "target": "native",
    "code": "target = 7\nread guess:Int\nif guess == target\n    say \"Correct\"\nelse if guess < target\n    say \"Too low\"\nelse\n    say \"Too high\"",
    "expected": "Input: 7\nCorrect"
  },
  {
    "id": "ml",
    "category": {
      "zh": "AI",
      "en": "AI"
    },
    "title": {
      "zh": "線性回歸",
      "en": "Linear regression"
    },
    "target": "native",
    "code": "use ml\nxs = [1, 2, 3]\nys = [3, 5, 7]\nmodel = try ml.linear_regression xs ys\nsay try ml.predict model 4",
    "expected": "≈ 9"
  },
  {
    "id": "gradient",
    "category": {
      "zh": "AI",
      "en": "AI"
    },
    "title": {
      "zh": "自動微分",
      "en": "Automatic differentiation"
    },
    "target": "native",
    "code": "use autograd\ninitial = [3]\ndims = [1]\nx = try autograd.tensor initial dims\nsquared = try autograd.tensor_multiply x x\nloss = try autograd.tensor_sum squared\ntry autograd.backward loss\nsay try autograd.tensor_grad x",
    "expected": "gradient = 6"
  }
];

export const tracks = [
  {
    "id": "beginner",
    "title": {
      "zh": "入門",
      "en": "Beginner"
    },
    "lessons": [
      "hello-se",
      "values-variables",
      "literals",
      "operators",
      "input-output",
      "conditions",
      "loops",
      "collections",
      "functions"
    ]
  },
  {
    "id": "contest",
    "title": {
      "zh": "競賽演算法",
      "en": "Competitive programming"
    },
    "lessons": [
      "operators",
      "conditions",
      "loops",
      "collections",
      "typed-multidimensional-lists-0-8",
      "contest-stdin-0-8",
      "functions",
      "recursion",
      "practice-algorithms"
    ]
  },
  {
    "id": "web",
    "title": {
      "zh": "網站開發",
      "en": "Web development"
    },
    "lessons": [
      "hello-se",
      "functions",
      "modules",
      "errors",
      "json-network",
      "web-language",
      "webui-basics",
      "browser-api"
    ]
  },
  {
    "id": "ai",
    "title": {
      "zh": "科學運算與 AI",
      "en": "Scientific computing & AI"
    },
    "lessons": [
      "operators",
      "loops",
      "collections",
      "functions",
      "typing-generics",
      "native-numeric",
      "native-ml",
      "native-autograd",
      "native-gpu"
    ]
  },
  {
    "id": "system",
    "title": {
      "zh": "系統開發",
      "en": "Systems development"
    },
    "lessons": [
      "functions",
      "types-methods",
      "modules",
      "errors",
      "testing",
      "cli-workflows",
      "files-paths-time",
      "async-threading",
      "native-interop"
    ]
  }
];

export const problems = [
  {
    "id": "add",
    "title": {
      "zh": "兩數相加",
      "en": "Add two numbers"
    },
    "description": {
      "zh": "入門 · 讀入兩個整數 a、b，輸出 a+b。−1000 ≤ a,b ≤ 1000。",
      "en": "Read two integers a and b; print their sum. −1000 ≤ a,b ≤ 1000."
    },
    "starter": "read a:Int\nread b:Int\n# Write your answer below\n",
    "cases": [
      [
        "2 3",
        "5"
      ],
      [
        "-10 5",
        "-5"
      ],
      [
        "0 0",
        "0"
      ],
      [
        "1000 1000",
        "2000"
      ]
    ],
    "solution": "read a:Int\nread b:Int\nsay a + b"
  },
  {
    "id": "even",
    "title": {
      "zh": "奇偶判斷",
      "en": "Parity"
    },
    "description": {
      "zh": "入門 · 讀一個整數，偶數輸出 Even，否則 Odd。",
      "en": "Read an integer; print Even or Odd."
    },
    "starter": "read n:Int\n",
    "cases": [
      [
        "4",
        "Even"
      ],
      [
        "7",
        "Odd"
      ],
      [
        "0",
        "Even"
      ],
      [
        "-3",
        "Odd"
      ]
    ],
    "solution": "read n:Int\nif n % 2 == 0\n    say \"Even\"\nelse\n    say \"Odd\""
  },
  {
    "id": "sum",
    "title": {
      "zh": "範圍加總",
      "en": "Range sum"
    },
    "description": {
      "zh": "基礎 · 讀 n（1 到 100），輸出 1 至 n 的和。",
      "en": "Read n (1–100); print the sum from 1 through n."
    },
    "starter": "read n:Int\ntotal = 0\n",
    "cases": [
      [
        "1",
        "1"
      ],
      [
        "5",
        "15"
      ],
      [
        "10",
        "55"
      ],
      [
        "100",
        "5050"
      ]
    ],
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    total += i\nsay total"
  },
  {
    "id": "gcd",
    "title": {
      "zh": "最大公因數",
      "en": "Greatest common divisor"
    },
    "description": {
      "zh": "進階入門 · 讀兩個正整數（不超過 10000），輸出最大公因數。",
      "en": "Read two positive integers up to 10000; print their GCD."
    },
    "starter": "read a:Int\nread b:Int\n",
    "cases": [
      [
        "48 18",
        "6"
      ],
      [
        "7 13",
        "1"
      ],
      [
        "12 12",
        "12"
      ],
      [
        "10000 2500",
        "2500"
      ]
    ],
    "solution": "read a:Int\nread b:Int\nwhile b != 0\n    r = a % b\n    a = b\n    b = r\nsay a"
  },
  {
    "id": "collatz",
    "title": {
      "zh": "3n+1 步數",
      "en": "Collatz steps"
    },
    "description": {
      "zh": "進階入門 · 讀 1 到 100 的整數，偶數除以 2，奇數乘 3 加 1，輸出到達 1 的步數。",
      "en": "Read an integer 1–100; halve evens, triple and add one to odds; print steps to reach 1."
    },
    "starter": "read n:Int\nsteps = 0\n",
    "cases": [
      [
        "1",
        "0"
      ],
      [
        "2",
        "1"
      ],
      [
        "3",
        "7"
      ],
      [
        "7",
        "16"
      ],
      [
        "27",
        "111"
      ]
    ],
    "solution": "read n:Int\nsteps = 0\nwhile n != 1\n    if n % 2 == 0\n        n /= 2\n    else\n        n = n * 3 + 1\n    steps += 1\nsay steps"
  }
];

export const templates = [
  {
    "id": "cli",
    "title": {
      "zh": "命令列工具",
      "en": "CLI tool"
    },
    "target": "native",
    "files": [
      {
        "name": "main.se",
        "code": "read n:Int\nsay n * 2"
      }
    ],
    "commands": "se check main.se\nse run main.se"
  },
  {
    "id": "web",
    "title": {
      "zh": "多頁網站",
      "en": "Web site"
    },
    "target": "web",
    "files": [
      {
        "name": "app.se",
        "code": "page \"/\"\n    webui.heading \"Hello SE\"\n    webui.button \"About\" \"/about\"\npage \"/about\"\n    webui.heading \"About\"\n    webui.link \"Home\" \"/\""
      }
    ],
    "commands": "se web check app.se\nse web build app.se dist"
  },
  {
    "id": "game",
    "title": {
      "zh": "猜數字遊戲",
      "en": "Guessing game"
    },
    "target": "native",
    "files": [
      {
        "name": "main.se",
        "code": "target = 7\nread guess:Int\nif guess == target\n    say \"Correct\"\nelse if guess < target\n    say \"Too low\"\nelse\n    say \"Too high\""
      }
    ],
    "commands": "se run main.se"
  },
  {
    "id": "ai",
    "title": {
      "zh": "機器學習",
      "en": "Machine learning"
    },
    "target": "native",
    "files": [
      {
        "name": "main.se",
        "code": "use ml\nxs = [1, 2, 3]\nys = [3, 5, 7]\nmodel = try ml.linear_regression xs ys\nsay try ml.predict model 4"
      }
    ],
    "commands": "se check main.se\nse run main.se"
  },
  {
    "id": "server",
    "title": {
      "zh": "HTTP 伺服器",
      "en": "HTTP server"
    },
    "target": "native",
    "files": [
      {
        "name": "server.se",
        "code": "use http_server\nmake echo body\n    give http_server.text (\"You said: \" + body)\nhttp_server.post \"/echo\" echo\ntry http_server.listen 8080"
      }
    ],
    "commands": "se check server.se\nse run server.se\n# another terminal:\ncurl -X POST http://localhost:8080/echo -d 'Hello'"
  }
];

export const releaseHistory = [
  {
    "tag": "v0.10.4",
    "date": "2026-12-08",
    "body": "# SE 0.10.4 — Native IntelliSense and diagnostics\n\n- SE-native syntax-highlighted hover, function signatures, parameters, return types and variable types from the actual checker via `se symbols`.\n- Bilingual keyword documentation and examples, `se explain`, richer module and signature help.\n- Colored error ranges, codes for common errors, scope-aware spelling suggestions and VS Code Quick Fix.\n- VSIX 0.11.3. Existing syntax, Web compiler and selfhost policy remain unchanged.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.10.4"
  },
  {
    "tag": "v0.10.3",
    "date": "2026-12-08",
    "body": "# SE 0.10.3\n\n- Import-free `webui` page helpers and browser actions, preserving existing component syntax.\n- Responsive default Web styling and merged component classes.\n- Add `se web check` and Web-aware VS Code 0.11.2 highlighting, completions and diagnostics.\n- Publish a single-file WebAssembly browser build of the actual C++ Web compiler, tested against the same Web examples. No native runtime or selfhost backend is included in WASM.\n- Native C++ backend remains the default; selfhost remains suspended.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.10.3"
  },
  {
    "tag": "v0.10.2",
    "date": "2026-12-08",
    "body": "# SE 0.10.2\n\n- Add `break` and `continue` for `for`, `while`, and `repeat` on the C++ backend (interpreter, native build, browser code generation).\n- Reject loop-control statements outside loops and across function/event boundaries.\n- Add loop-control regression tests and example, syntax documentation, and VS Code 0.11.1 keyword highlighting/completions.\n- Self-hosted compiler remains unchanged and disabled in the CLI.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.10.2"
  },
  {
    "tag": "vscode-v0.11.3",
    "date": "2026-12-08",
    "body": "Standalone SE editor extension. Install the VSIX via VS Code: Install from VSIX. This release does not change the SE compiler or runtime version.",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/vscode-v0.11.3"
  },
  {
    "tag": "vscode-v0.11.2",
    "date": "2026-12-08",
    "body": "Standalone SE editor extension. Install the VSIX via VS Code: Install from VSIX. This release does not change the SE compiler or runtime version.",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/vscode-v0.11.2"
  },
  {
    "tag": "vscode-v0.11.1",
    "date": "2026-12-08",
    "body": "Standalone SE editor extension. Install the VSIX via VS Code: Install from VSIX. This release does not change the SE compiler or runtime version.",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/vscode-v0.11.1"
  },
  {
    "tag": "vscode-v0.11.0",
    "date": "2026-12-07",
    "body": "Standalone SE editor extension. Install the VSIX via VS Code: Install from VSIX. This release does not change the SE compiler or runtime version.",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/vscode-v0.11.0"
  },
  {
    "tag": "v0.10.1",
    "date": "2026-12-06",
    "body": "# SE 0.10.1\n\nNative scientific and AI runtime expansion, with 199 native API entries across numeric (51), ai (52), ml (13), tensor (19), autograd (46), device (11) and stats (7), including previously existing entries.\n\n- C++ numeric arrays, statistical operations, KNN, K-means, and regression.\n- CPU reverse-mode automatic differentiation for scalars and shaped tensors; differentiable linear layers, batched NCHW convolution, pooling, RNN/LSTM sequences, attention and a Transformer encoder block.\n- Metal and CUDA driver backends for persistent FP32 GPU buffers, uploads/downloads, and rank-2 matrix multiplication; no silent CPU fallback.\n- VS Code completions and complete API reference: docs/native-ai.md.\n- Development validation passed Linux x64, macOS ARM64 and Windows x64 CPU and gradient tests; Metal GPU buffer and tensor multiplication passed on macOS. CUDA hardware was unavailable and hardware execution remains unverified.\n\nThe selfhost compiler remains suspended and unmodified. CPU autodiff and neural training, GPU matrix multiplication only; not full PyTorch compatibility. The release workflow verifies scientific and training smoke tests on every packaged platform.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.10.1"
  },
  {
    "tag": "v0.10.0",
    "date": "2026-12-06",
    "body": "# SE 0.10.0\n\nScientific standard library preview: 35 new CPU runtime functions across clock, algorithm, stats, data, ai and tensor. See docs/scientific-stdlib.md. Existing AI chat, data and nested-list tensor APIs are retained. Native tensor map operations use tensor_shape, tensor_add and tensor_matmul.\n\nThe experimental selfhost backend is suspended and no longer packaged. Use run/build/check or crun/cbuild/ccheck. Source is retained.\n\nLimitations: no autograd, GPU or broadcasting. Full regression testing has not been performed.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.10.0"
  },
  {
    "tag": "v0.9.0",
    "date": "2026-12-06",
    "body": "# SE 0.9.0 — Dual compiler integration (experimental selfhost)\n\n- `se crun`, `se cbuild`, `se ccheck`: use the production C++ implementation.\n- `se srun`, `se sbuild`, `se scheck`: use the standalone SE-written compiler in macOS and Linux packages. Python 3 and a C++20 compiler are required.\n- Unprefixed production CLI commands remain available for compatibility.\n- Windows packages currently include only the C++ implementation.\n- The SE-written compiler supports a subset of the production language and APIs. Full semantic parity is not established.\n- Automatic regression and strict self-host verification are disabled at the maintainer's request for this release. The standalone compiler is built through Stage2, but the new release has not passed full regression tests.\n\n## Previous release\n\n# SE 0.8.0 — Language and Developer Tooling\n\nSE 0.8.0 adds substantial functionality to the production C++ SE compiler and its VS Code extension while retaining indentation-based syntax.\n\n## Language improvements\n\n- **Silent contest input**: `read n:Int`, `read number:Num`, `read word:Text`, `read flag:Bool`, and `read values[n]:Int`. Tokens are read across spaces and line breaks with no prompt text.\n- **Typed arrays**: `a[5]:Text = []`, `b[5]:Num = []`, `flags[5]:Bool = []`, zero-initialized to their types.\n- **Multidimensional arrays**: `grid[10][10]:Int = []` with independent rows, static type checks, bounds checks and bounded allocation.\n- Existing `a[5] = []` remains supported; the dynamic `a = []` / `a.add value` behavior is unchanged.\n\n## Development tools\n\n- `se fmt file.se` / `se fmt --check file.se`: conservative, idempotent whitespace formatting.\n- `se debug file.se`, `se debug --break 5 file.se`, `se trace file.se`: interactive step/continue, locals, simple call stack and execution tracing.\n- `se lsp`: Node.js-based standalone language-server foundation offering document symbols, workspace navigation, completion, references, rename, formatting and compiler-backed diagnostics.\n- `se pkg init|add|remove|list|verify`: project-local SE module packages, with lockfile change detection. Supports local files only; no public registry or remote package fetching.\n- VS Code editor-formatting support, new syntax snippets and updated guides.\n\n## Native compiler\n\n- Adds a **limited direct C++ lowering path** for straightforward, side-effect-free sequential assignments, arithmetic and output.\n- Complex control flow, modules, functions and dynamic operations continue to use the established interpreter-backed native runtime. This is **not a completed optimizing Native Backend**.\n\n## Scope and limitations\n\n- The standalone LSP and CLI debugger are foundations, not yet a full scope-aware language server or DAP debugger.\n- Package-lock checksums are not cryptographic signatures.\n- The separate SE self-hosting compiler and full native/generic feature-parity effort remain ongoing, not completed in this release.\n- Cross-platform CI and interpreter/native parity tests must pass before publishing.\n\n## Quick example\n\n```se\nread n:Int\nread values[n]:Int\ntotal = 0\nfor value in values\n    total += value\nsay total\n```\n\nFor the editor, install `se-language-0.8.0.vsix` from this release. Updating the extension does not replace the installed SE CLI.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.9.0"
  },
  {
    "tag": "v0.8.0",
    "date": "2026-11-06",
    "body": "# SE 0.8.0 — Language and Developer Tooling\n\nSE 0.8.0 adds substantial functionality to the production C++ SE compiler and its VS Code extension while retaining indentation-based syntax.\n\n## Language improvements\n\n- **Silent contest input**: `read n:Int`, `read number:Num`, `read word:Text`, `read flag:Bool`, and `read values[n]:Int`. Tokens are read across spaces and line breaks with no prompt text.\n- **Typed arrays**: `a[5]:Text = []`, `b[5]:Num = []`, `flags[5]:Bool = []`, zero-initialized to their types.\n- **Multidimensional arrays**: `grid[10][10]:Int = []` with independent rows, static type checks, bounds checks and bounded allocation.\n- Existing `a[5] = []` remains supported; the dynamic `a = []` / `a.add value` behavior is unchanged.\n\n## Development tools\n\n- `se fmt file.se` / `se fmt --check file.se`: conservative, idempotent whitespace formatting.\n- `se debug file.se`, `se debug --break 5 file.se`, `se trace file.se`: interactive step/continue, locals, simple call stack and execution tracing.\n- `se lsp`: Node.js-based standalone language-server foundation offering document symbols, workspace navigation, completion, references, rename, formatting and compiler-backed diagnostics.\n- `se pkg init|add|remove|list|verify`: project-local SE module packages, with lockfile change detection. Supports local files only; no public registry or remote package fetching.\n- VS Code editor-formatting support, new syntax snippets and updated guides.\n\n## Native compiler\n\n- Adds a **limited direct C++ lowering path** for straightforward, side-effect-free sequential assignments, arithmetic and output.\n- Complex control flow, modules, functions and dynamic operations continue to use the established interpreter-backed native runtime. This is **not a completed optimizing Native Backend**.\n\n## Scope and limitations\n\n- The standalone LSP and CLI debugger are foundations, not yet a full scope-aware language server or DAP debugger.\n- Package-lock checksums are not cryptographic signatures.\n- The separate SE self-hosting compiler and full native/generic feature-parity effort remain ongoing, not completed in this release.\n- Cross-platform CI and interpreter/native parity tests must pass before publishing.\n\n## Quick example\n\n```se\nread n:Int\nread values[n]:Int\ntotal = 0\nfor value in values\n    total += value\nsay total\n```\n\nFor the editor, install `se-language-0.8.0.vsix` from this release. Updating the extension does not replace the installed SE CLI.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.8.0"
  },
  {
    "tag": "v0.7.8",
    "date": "2026-11-06",
    "body": "# SE 0.7.8\n\nThis release adds sized integer List declarations and synchronizes the compiler, the VS Code extension and the installation packages.\n\n## Highlights\n\n- New syntax: `a[5] = []` creates five zero-initialized integers.\n- The length may be any Int expression, e.g. `n = 5` then `a[n] = []`.\n- `a = []` still means an empty dynamic List; `a.add value` still grows it.\n- Non-Int, negative, and oversized lengths are rejected; maximum 1,000,000 entries.\n- Interpreter, native C++20 build, and SE Web code generation support sized list initialization.\n- The VS Code extension ships a `sizedlist` snippet and updated Traditional Chinese syntax guide.\n\n## Example\n\n```se\na[5] = []\nfor i in 0..4\n    a[i] = i + 1\nsay a\n```\n\nExpected output: `[1, 2, 3, 4, 5]`.\n\n## Install\n\nInstall the new compiler and `se-language-0.7.8.vsix` from this GitHub Release. The editor extension does not replace the CLI; update both for the new syntax.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.8"
  },
  {
    "tag": "v0.7.6",
    "date": "2026-11-05",
    "body": "# SE 0.7.6\n\nThis release synchronizes the native SE CLI, documentation, and VS Code extension.\n\n## Highlights\n\n- Support typed multi-value input: `ask a:Int b:Int` and `ask name:Text age:Int height:Num`.\n- Read whitespace-separated values on one line, validate their count and numeric types.\n- Preserve the existing `name = ask \"Question\"` expression.\n- Add an `askmulti` VS Code snippet and diagnostics support.\n- Package SE Language 0.7.6 VSIX plus macOS, Linux and Windows binaries.\n\n## Example\n\n```se\nask a:Int b:Int\nsay a + b\n```\n\nInput `10 20` produces `30`.\n\n## Install\n\nDownload an archive for your platform or `se-language-0.7.6.vsix` from this release.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.6"
  },
  {
    "tag": "v0.7.5",
    "date": "2026-10-02",
    "body": "# SE 0.7.5\n\nImprove SE expression behavior and synchronize the CLI, installers, release packages, and VS Code extension.\n\n- Support arithmetic inside no-parentheses bare function-call arguments, including `func a-1 + func a-2` and the whitespace-equivalent form.\n- Allow Text concatenation with other printable SE values, such as `\"hello\" + 5`, `5 + \" apples\"`, Bool, and Num values.\n- Keep numeric `+` behavior unchanged when both operands are numeric.\n- Add regression coverage for bare-call Fibonacci syntax and mixed-type Text concatenation.\n- Ship the VS Code extension as version 0.7.5 and package `se-language-0.7.5.vsix`.\n- Update macOS/Linux `install.sh` and Windows `install.ps1` fallback versions to 0.7.5.\n- Build release assets under the v0.7.5 tag for supported macOS, Linux, and Windows targets.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.5"
  },
  {
    "tag": "v0.7.4",
    "date": "2026-10-01",
    "body": "# SE 0.7.4\n\nFix native builds from installed SE packages on macOS and Linux.\n\n- Include the native runtime sources and headers in each release package.\n- Locate that bundle relative to the running SE executable, including when launched through the installer symlink.\n- Keep source-checkout builds working while preventing installed binaries from using the release runner checkout.\n- Report a clear reinstall message when the native runtime bundle is missing.\n- Verify native compilation from the extracted release archive in relocated paths containing spaces, and verify the resulting executable.\n- Retain the PowerShell installer quote fix from 0.7.3.\n\n`se build` still requires a compatible C++20 compiler. The new native package regression runs on Linux and both macOS architectures; Windows package interpreter checks remain in place.\n\nThe VS Code extension remains at 0.7.3.\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.4"
  },
  {
    "tag": "v0.7.3",
    "date": "2026-10-01",
    "body": "# SE 0.7.3\n\nSE 0.7.3 refreshes the prebuilt CLI packages from the current source so installations receive the expanded standard-library modules and runtime fixes. It also verifies release downloads before installing them.\n\n## Windows installer fix\n\nCorrect PowerShell quote escaping when generating `se.cmd`, so the Windows installer can be parsed and run. CLI version output, installer fallback versions, and release package names are aligned at 0.7.3.\n\n## Quick install\n\nmacOS / Linux:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | sh\n```\n\nWindows PowerShell:\n\n```powershell\nirm https://raw.githubusercontent.com/funlearnstudio/SE/main/install.ps1 | iex\n```\n\nBoth installers resolve the latest GitHub Release automatically when `SE_VERSION` is not explicitly set. The Unix installer validates the requested version, verifies the package checksum, checks archive paths, and reports optional Python module dependencies.\n\n## Standard library additions\n\nThe refreshed CLI packages include the current expansion APIs, including:\n\n- data and math: `url`, `encoding`, `series`, `matrix`, `linear`, `dataset`, `table`, `probability`, `fraction`, `complex`, `calculus`, `units`\n- content and security: `toml`, `yaml`, `xml`, `markdown`, `crypto`, `jwt`, `session`, `auth`, `cookie`, `cors`, `template`\n- service and network: `http_server`, `router`, `dns`, `ftp`, `smtp`, `imap`, `ssh`, `websocket`, `ai`, `embedding`\n- machine learning and media: `ml`, `tensor`, `image`, `audio`, `video`, `camera`, `gui`, `canvas`, `sprite`, `physics`, `sound`, `animation`, `scene`, `collision`, `tilemap`\n- existing standard-library modules including `statistics`, `iter`, `itertools`, `regex`, `decimal`, `csv`, `datetime`, `hashlib`, `sqlite3`, and `functools`\n\nThe new APIs are registered with the type checker and runtime, included in VS Code completion, and exercised by a dedicated standard-library smoke test.\n\n## Installation improvements\n\nThe Unix installer checks optional host tools required by specific modules:\n\n- `sqlite3` for `sqlite` / `sqlite3`\n- `zip` and `unzip` for archive helpers\n- `sha256sum` or `shasum` for SHA-256 hashing\n\nTo let the Unix installer attempt installation of those optional tools:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | SE_INSTALL_STDLIB_DEPS=1 sh\n```\n\nSupported package managers include Homebrew, apt, dnf, yum, pacman, apk and zypper.\n\n## Compatibility notes\n\n- `pickle` intentionally uses safe JSON serialization rather than Python's executable pickle format.\n- `threading` uses SE's managed Task model.\n- `decimal` currently uses long-double-backed textual decimal operations and is not arbitrary-precision Python Decimal parity.\n- ZIP and SQLite helpers rely on host command-line tools.\n- `se build` still requires a C++20 compiler; interpreted workflows do not.\n\n## Distribution\n\nThe release workflow builds and verifies packages for:\n\n- Linux x64\n- macOS Intel\n- macOS Apple Silicon\n- Windows x64\n- VS Code extension\n\nRelease assets include SHA-256 checksums.\n\n## Version\n\nSE 0.7.3\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.3"
  },
  {
    "tag": "v0.7.1",
    "date": "2026-09-28",
    "body": "# SE 0.7.1\n\nSE 0.7.1 refreshes the prebuilt CLI packages from the current source so installations receive the expanded standard-library modules and runtime fixes. It also verifies release downloads before installing them.\n\n## Quick install\n\nmacOS / Linux:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | sh\n```\n\nWindows PowerShell:\n\n```powershell\nirm https://raw.githubusercontent.com/funlearnstudio/SE/main/install.ps1 | iex\n```\n\nBoth installers resolve the latest GitHub Release automatically when `SE_VERSION` is not explicitly set. The Unix installer validates the requested version, verifies the package checksum, checks archive paths, and reports optional Python module dependencies.\n\n## Standard library additions\n\nThe refreshed CLI packages include the current expansion APIs, including:\n\n- data and math: `url`, `encoding`, `series`, `matrix`, `linear`, `dataset`, `table`, `probability`, `fraction`, `complex`, `calculus`, `units`\n- content and security: `toml`, `yaml`, `xml`, `markdown`, `crypto`, `jwt`, `session`, `auth`, `cookie`, `cors`, `template`\n- service and network: `http_server`, `router`, `dns`, `ftp`, `smtp`, `imap`, `ssh`, `websocket`, `ai`, `embedding`\n- machine learning and media: `ml`, `tensor`, `image`, `audio`, `video`, `camera`, `gui`, `canvas`, `sprite`, `physics`, `sound`, `animation`, `scene`, `collision`, `tilemap`\n- existing standard-library modules including `statistics`, `iter`, `itertools`, `regex`, `decimal`, `csv`, `datetime`, `hashlib`, `sqlite3`, and `functools`\n\nThe new APIs are registered with the type checker and runtime, included in VS Code completion, and exercised by a dedicated standard-library smoke test.\n\n## Installation improvements\n\nThe Unix installer checks optional host tools required by specific modules:\n\n- `sqlite3` for `sqlite` / `sqlite3`\n- `zip` and `unzip` for archive helpers\n- `sha256sum` or `shasum` for SHA-256 hashing\n\nTo let the Unix installer attempt installation of those optional tools:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | SE_INSTALL_STDLIB_DEPS=1 sh\n```\n\nSupported package managers include Homebrew, apt, dnf, yum, pacman, apk and zypper.\n\n## Compatibility notes\n\n- `pickle` intentionally uses safe JSON serialization rather than Python's executable pickle format.\n- `threading` uses SE's managed Task model.\n- `decimal` currently uses long-double-backed textual decimal operations and is not arbitrary-precision Python Decimal parity.\n- ZIP and SQLite helpers rely on host command-line tools.\n- `se build` still requires a C++20 compiler; interpreted workflows do not.\n\n## Distribution\n\nThe release workflow builds and verifies packages for:\n\n- Linux x64\n- macOS Intel\n- macOS Apple Silicon\n- Windows x64\n- VS Code extension\n\nRelease assets include SHA-256 checksums.\n\n## Version\n\nSE 0.7.1\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.1"
  },
  {
    "tag": "v0.7.0",
    "date": "2026-09-27",
    "body": "# SE 0.7.0\n\nSE 0.7.0 expands the standard library substantially and improves installation so the prebuilt packages can be used immediately across supported platforms.\n\n## Quick install\n\nmacOS / Linux:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | sh\n```\n\nWindows PowerShell:\n\n```powershell\nirm https://raw.githubusercontent.com/funlearnstudio/SE/main/install.ps1 | iex\n```\n\nBoth installers now resolve the latest GitHub Release automatically when `SE_VERSION` is not explicitly set.\n\n## Standard library additions\n\nSE 0.7.0 adds Python-inspired modules and aliases while keeping SE syntax and runtime behavior:\n\n- `statistics`\n- `iter` / `itertools`\n- `regex` / `re`\n- `decimal`\n- `csv`\n- `datetime` plus additional `time` helpers\n- `hash` / `hashlib`\n- `base64`\n- `uuid`\n- safe `pickle`-style JSON serialization\n- `args` / `argparse`\n- `log` / `logging`\n- `shutil` plus additional `file` operations\n- `glob`\n- `zip` / `zipfile`\n- `subprocess`\n- `socket`\n- `threading`\n- `queue`\n- `sqlite` / `sqlite3`\n- `functools` plus additional `function` helpers\n- `operator`\n- `copy`\n- `enum`\n- `typing`\n\nThe new APIs are registered with the type checker and runtime, included in VS Code completion, and exercised by a dedicated standard-library smoke test.\n\n## Installation improvements\n\nThe Unix installer checks optional host tools required by specific modules:\n\n- `sqlite3` for `sqlite` / `sqlite3`\n- `zip` and `unzip` for archive helpers\n- `sha256sum` or `shasum` for SHA-256 hashing\n\nTo let the Unix installer attempt installation of those optional tools:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | SE_INSTALL_STDLIB_DEPS=1 sh\n```\n\nSupported package managers include Homebrew, apt, dnf, yum, pacman, apk and zypper.\n\n## Compatibility notes\n\n- `pickle` intentionally uses safe JSON serialization rather than Python's executable pickle format.\n- `threading` uses SE's managed Task model.\n- `decimal` currently uses long-double-backed textual decimal operations and is not arbitrary-precision Python Decimal parity.\n- ZIP and SQLite helpers rely on host command-line tools.\n- `se build` still requires a C++20 compiler; interpreted workflows do not.\n\n## Distribution\n\nThe release workflow builds and verifies packages for:\n\n- Linux x64\n- macOS Intel\n- macOS Apple Silicon\n- Windows x64\n- VS Code extension\n\nRelease assets include SHA-256 checksums.\n\n## Version\n\nSE 0.7.0\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.7.0"
  },
  {
    "tag": "v0.6.0",
    "date": "2026-08-30",
    "body": "# SE 0.6.0\n\nSE 0.6.0 is the first SE release designed for quick public installation with prebuilt packages. Normal users can download SE and immediately use `se run`, `se check`, `se test`, the REPL, modules and the interpreter without installing CMake, Git or a C++ compiler.\n\n## Quick install\n\nmacOS / Linux:\n\n```sh\ncurl -fsSL https://raw.githubusercontent.com/funlearnstudio/SE/main/install.sh | sh\n```\n\nWindows PowerShell:\n\n```powershell\nirm https://raw.githubusercontent.com/funlearnstudio/SE/main/install.ps1 | iex\n```\n\nGitHub Releases also provides downloadable archives for macOS Apple Silicon, macOS Intel, Linux x64 and Windows x64.\n\n## Language and runtime\n\n- Low-punctuation SE syntax with indentation-based blocks.\n- Static checking and type inference.\n- Functions, lexical closures and simplified function helpers.\n- User-defined types, fields and methods.\n- Generic functions.\n- Value-based `match` / `case`.\n- List, Map and Set collections.\n- `filter`, `map`, `reduce`, slicing and sorting helpers.\n- Option and Result helpers.\n- Managed Task-style async / await.\n- File, path, time, math, random and OS support.\n- JSON, HTTP, web routing, process execution and lightweight persistent DB APIs.\n- HTTPS client support through system `curl`.\n- C ABI native interoperability and binding generation.\n\n## Core conversions\n\nSE 0.6.0 includes beginner-friendly conversion names:\n\n```se\nint \"123\"\ninteger \"123\"\nnum \"3.14\"\ndouble \"3.14\"\nfloat \"3.14\"\ntext 123\nstring 123\nbool \"true\"\nboolean \"false\"\nchar \"A\"\nchar 65\n```\n\nThe canonical SE runtime types remain `Int`, `Num`, `Text` and `Bool`; familiar names such as `string`, `double` and `float` are conversion aliases rather than duplicate runtime types. `char` currently produces one-character Unicode Text.\n\n## Distribution\n\nThe release pipeline builds and verifies precompiled SE packages on supported GitHub-hosted platforms and publishes SHA-256 checksums with the release assets.\n\nA prebuilt SE installation does **not** require CMake or a C++ compiler for normal interpreted workflows such as:\n\n```sh\nse run file.se\nse check file.se\nse check-all .\nse test .\n```\n\n`se build` is different: it currently emits C++20 and invokes a system C++ compiler to produce a native executable, so native compilation still requires a C++20 compiler. This limitation is intentionally documented rather than hidden.\n\n## Version\n\nSE 0.6.0\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.6.0"
  },
  {
    "tag": "v0.2.0",
    "date": "2026-08-29",
    "body": "# S 0.2.0\n\nS 0.2.0 expands the existing S 0.1 language and compiler without breaking S 0.1 syntax compatibility.\n\n## Core language\n\n- User-defined `type` declarations with fields and methods.\n- Modules and `use` imports.\n- List, Map, and Set collection support.\n- Recoverable errors with `try`, `fail`, and structured Error values.\n- File, path, time, and Duration runtime support.\n\n## Native interoperability\n\n- C ABI support for Int, Num, Bool, Text, and Bytes.\n- Binary-safe byte buffers through `SBytesView` with S-owned lifetime semantics.\n- Native errors mapped to S `NativeError`.\n- Opaque native handles with automatic deleters and resource cleanup.\n- `s bind` baseline binding generator producing `.snative` metadata, C declarations, and C++ wrappers.\n\n## Validation\n\nThe release candidate was validated on Ubuntu GCC and macOS AppleClang with warnings treated as errors (`-Wall -Wextra -Wpedantic -Werror`).\n\nThe final validation suite includes:\n\n- S 0.1 regression coverage.\n- S 0.2 core tests.\n- 11/11 CTest passing on Ubuntu and macOS.\n- `s check`, `s run`, and `s build` smoke tests.\n- Interpreter/native output parity.\n- C ABI scalar, Text, and Bytes tests.\n- Binary Bytes regression using non-text bytes including `0x00` and `0xFF`.\n- Opaque-handle automatic cleanup tests.\n- Binding-generator end-to-end generation, compilation, S execution, native build, and parity validation.\n\n## Version\n\nS 0.2.0\n",
    "url": "https://github.com/funlearnstudio/SE/releases/tag/v0.2.0"
  }
];
