// Bilingual textbook content for SE 0.10.4.
export const foundations = {
  "hello-se": {
    "env": "native",
    "goals": [
      {
        "zh": "認識原始碼、終端機與執行結果。",
        "en": "Distinguish source files, terminal commands and program output."
      },
      {
        "zh": "建立並執行 .se 檔，辨認註解和字串。",
        "en": "Create and run a .se file; recognize comments and text literals."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "1.1 建立程式檔",
          "en": "1.1 Create a source file"
        },
        "body": {
          "zh": "在 VS Code 建立 hello.se。程式是交給 SE 處理的指令，檔名不是指令本身。先安裝 CLI，終端機切換到檔案所在資料夾，再執行 se check hello.se 和 se run hello.se。",
          "en": "Create hello.se in VS Code. The file contains instructions; its filename is not an instruction. Install the CLI, open the file's directory in a terminal, then run se check hello.se and se run hello.se."
        }
      },
      {
        "title": {
          "zh": "1.2 輸出與註解",
          "en": "1.2 Output and comments"
        },
        "body": {
          "zh": "say 將後方的值輸出並換行。雙引號內是文字，# 後方的註解不會被執行。每行一個敘述；日後遇到區塊，使用一致的縮排（建議四格）。",
          "en": "say prints the following value and a newline. Double quotes delimit text; a # comment is not executed. Write one statement per line. Use consistent indentation for blocks, conventionally four spaces."
        },
        "code": "# First program\nsay \"Hello SE\"\nsay 123"
      }
    ],
    "walkthrough": [
      {
        "zh": "第一行是註解，執行時不輸出。",
        "en": "The first line is a comment and produces no output."
      },
      {
        "zh": "兩個 say 依照原始碼順序執行。",
        "en": "The two say statements run in source order."
      }
    ],
    "output": {
      "zh": "Hello SE\n123",
      "en": "Hello SE\n123"
    },
    "pitfall": {
      "zh": "不要把終端機指令 se run 寫進 .se 檔；忘記雙引號時，SE 會把名稱當成識別字。",
      "en": "Do not put se run inside a .se source file. Unquoted text can be interpreted as a name."
    },
    "exercise": {
      "zh": "寫一支程式，分兩行印出自己的名字和 2026。",
      "en": "Write a program that prints your name and 2026 on separate lines."
    },
    "solution": {
      "zh": "say \"Steve\"\\nsay 2026",
      "en": "say \"Steve\"\\nsay 2026"
    },
    "code": "# hello.se\nsay \"Hello SE\"\nsay 123"
  },
  "values-variables": {
    "env": "native",
    "goals": [
      {
        "zh": "使用 = 儲存、讀取與更新變數。",
        "en": "Store, read and update variables using =."
      },
      {
        "zh": "區分 Int、Num、Bool 和 Text。",
        "en": "Distinguish Int, Num, Bool and Text."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "2.1 名稱與值",
          "en": "2.1 Names and values"
        },
        "body": {
          "zh": "等號右側先計算，再把結果交給左側名稱。名稱用於日後讀取值，建議使用有意義的英文小寫及底線，例如 total_score。名稱不等於文字。",
          "en": "Evaluate the right side of = first, then associate the result with the name on the left. Use descriptive identifiers such as total_score. A name is not a string."
        },
        "code": "score = 10\nsay score\nsay \"score\""
      },
      {
        "title": {
          "zh": "2.2 自動型別與更新",
          "en": "2.2 Inferred types and updates"
        },
        "body": {
          "zh": "整數 10 為 Int，小數 2.5 為 Num，true/false 為 Bool，雙引號為 Text。SE 會檢查重新指派是否相容。x += 1 表示先取得 x 的舊值，再加 1 並存回 x。",
          "en": "10 is Int, 2.5 is Num, true/false are Bool, and quoted values are Text. SE checks assignment compatibility. x += 1 reads x, adds one and stores the result."
        },
        "code": "count = 3\ncount += 2\nsay count"
      }
    ],
    "walkthrough": [
      {
        "zh": "name 是 Text，age 是 Int，score 是 Num。",
        "en": "name is Text, age is Int and score is Num."
      },
      {
        "zh": "score 增加 1，其他名稱不受影響。",
        "en": "score increases by one; the other names are unchanged."
      }
    ],
    "output": {
      "zh": "99.5",
      "en": "99.5"
    },
    "pitfall": {
      "zh": "使用前必須先建立名稱；不要任意把已知 Int 的變數換成 Text，另建名稱或做適當轉型。",
      "en": "Define names before use; do not arbitrarily replace an Int with Text. Use another name or a valid conversion."
    },
    "exercise": {
      "zh": "建立 total = 20，加上 5 後再乘以 2，印出結果。",
      "en": "Set total to 20, add 5, multiply by 2 and print it."
    },
    "solution": {
      "zh": "total = 20\\ntotal += 5\\ntotal *= 2\\nsay total",
      "en": "total = 20\\ntotal += 5\\ntotal *= 2\\nsay total"
    }
  },
  "literals": {
    "env": "native",
    "goals": [
      {
        "zh": "辨識字面值與運算式。",
        "en": "Recognize literals and expressions."
      },
      {
        "zh": "使用文字跳脫字元與時間長度。",
        "en": "Use text escapes and duration literals."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "3.1 字面值",
          "en": "3.1 Literal values"
        },
        "body": {
          "zh": "字面值直接寫出資料，而非透過名稱查找資料。123、3.14、true、\"SE\" 都是字面值。負數可由一元負號形成。List、Map、Set 將在第二部介紹。",
          "en": "A literal denotes data directly rather than looking up a name. 123, 3.14, true and \"SE\" are literals. A unary minus can form a negative number. Collections are covered in Part II."
        },
        "code": "say 123\nsay 3.14\nsay true"
      },
      {
        "title": {
          "zh": "3.2 文字與跳脫",
          "en": "3.2 Text and escapes"
        },
        "body": {
          "zh": "在雙引號中使用 \\n 換行、\\t 插入定位字元、\\\" 表示雙引號、\\\\ 表示反斜線。500ms、2s、1min 是 Duration，不應當作一般裸整數使用。",
          "en": "Inside double quotes, use \\n for newline, \\t for tab, \\\" for a quote and \\\\ for a backslash. 500ms, 2s and 1min are Duration values rather than plain integers."
        },
        "code": "say \"first\\nsecond\"\nsay \"He said \\\"Hello\\\"\""
      }
    ],
    "walkthrough": [
      {
        "zh": "字串中的 \\n 由 SE 解讀為換行。",
        "en": "SE interprets \\n inside a string as a newline."
      },
      {
        "zh": "文字 123 和整數 123 即使顯示相同，型別仍不同。",
        "en": "Text 123 and Int 123 can look alike when printed but have different types."
      }
    ],
    "output": {
      "zh": "first\nsecond",
      "en": "first\nsecond"
    },
    "pitfall": {
      "zh": "不可使用未閉合雙引號；需要在字串內放雙引號時使用跳脫。",
      "en": "Close double quotes and escape quotes within a string."
    },
    "exercise": {
      "zh": "只用一個 say 輸出兩行 A、B。",
      "en": "Print A and B on two lines with one say."
    },
    "solution": {
      "zh": "say \"A\\nB\"",
      "en": "say \"A\\nB\""
    },
    "code": "say \"first\\nsecond\""
  },
  "operators": {
    "env": "native",
    "goals": [
      {
        "zh": "用算術、比較與邏輯形成運算式。",
        "en": "Build arithmetic, comparison and logical expressions."
      },
      {
        "zh": "理解優先序與括號分組。",
        "en": "Understand precedence and grouping."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "4.1 算術運算",
          "en": "4.1 Arithmetic"
        },
        "body": {
          "zh": "+、-、*、/ 分別表示加減乘除，% 取餘數，** 次方。使用 % 可判斷整除；不要以除法代替餘數。",
          "en": "+, -, * and / perform arithmetic; % gives the remainder and ** exponentiates. Use % to test divisibility rather than division."
        },
        "code": "say 10 % 3\nsay 2 ** 3"
      },
      {
        "title": {
          "zh": "4.2 比較與邏輯",
          "en": "4.2 Comparison and logic"
        },
        "body": {
          "zh": "== 比較相等，!= 比較不相等，大小比較產生 Bool。and 要求兩條件成立，or 要求至少一個成立，not 反轉 Bool。",
          "en": "== tests equality, != tests inequality, and comparisons yield Bool. and requires both conditions; or requires either; not negates a Bool."
        },
        "code": "x = 7\nsay x >= 5 and x < 10"
      },
      {
        "title": {
          "zh": "4.3 優先序",
          "en": "4.3 Precedence"
        },
        "body": {
          "zh": "先處理次方，再處理一元運算、乘除餘、加減、Range、比較、相等、and、or。** 為右結合。當你希望改變計算順序時，才使用括號。",
          "en": "Precedence runs from exponentiation to unary operators, multiplication/division/remainder, addition/subtraction, range, comparisons, equality, and, or. ** is right-associative. Use parentheses to override grouping."
        },
        "code": "say 2 + 3 * 4\nsay (2 + 3) * 4"
      }
    ],
    "walkthrough": [
      {
        "zh": "第一行先乘後加得到 14。",
        "en": "The first expression multiplies before adding, yielding 14."
      },
      {
        "zh": "第二行的括號讓加法先算，得到 20。",
        "en": "The parentheses force addition first, yielding 20."
      }
    ],
    "output": {
      "zh": "14\n20",
      "en": "14\n20"
    },
    "pitfall": {
      "zh": "= 是指派，== 才是比較；避免除以零，且不要假設 Int 除法等同 Num 除法。",
      "en": "= assigns and == compares. Avoid division by zero, and do not assume Int division behaves like Num division."
    },
    "exercise": {
      "zh": "寫出判斷 18 是否可被 3 整除的 Bool 運算式。",
      "en": "Write a Bool expression checking whether 18 is divisible by 3."
    },
    "solution": {
      "zh": "say 18 % 3 == 0",
      "en": "say 18 % 3 == 0"
    },
    "code": "say 2 + 3 * 4\nsay (2 + 3) * 4"
  },
  "input-output": {
    "env": "native",
    "goals": [
      {
        "zh": "從使用者取得文字與數字。",
        "en": "Read text and numbers from a user."
      },
      {
        "zh": "辨認 ask 的單值、多值與轉型。",
        "en": "Distinguish single-value ask, multi-value ask and conversion."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "5.1 互動輸入",
          "en": "5.1 Interactive input"
        },
        "body": {
          "zh": "ask 顯示提示並讀取一整行 Text。輸入 42 不代表自動成為整數；使用 int 或 num 轉換相容的文字。",
          "en": "ask prompts and reads a whole Text line. Typing 42 does not automatically make it an integer; use int or num to convert compatible text."
        },
        "code": "name = ask \"Name: \"\nsay \"Hello \" + name"
      },
      {
        "title": {
          "zh": "5.2 多個欄位",
          "en": "5.2 Multiple fields"
        },
        "body": {
          "zh": "ask a:Int b:Int 從同一行拆出兩個整數，至少需要兩欄。需要小數使用 Num，需要字詞使用 Text。欄數和型別必須符合輸入。",
          "en": "ask a:Int b:Int splits one input line into two integers. At least two fields are required. Use Num for decimals and Text for words; field count and types must match."
        },
        "code": "ask a:Int b:Int\nsay a + b"
      }
    ],
    "walkthrough": [
      {
        "zh": "輸入一行 10 20。",
        "en": "Enter a line containing 10 20."
      },
      {
        "zh": "a 得到 10、b 得到 20，再輸出兩者的和。",
        "en": "a receives 10 and b receives 20, then their sum is printed."
      }
    ],
    "output": {
      "zh": "30（不計輸入回顯）",
      "en": "30 (excluding input echo)"
    },
    "pitfall": {
      "zh": "輸入非數字時 int 可能失敗。競賽需要無提示輸入時，使用後續章節介紹的 read。",
      "en": "int may fail on nonnumeric input. For prompt-free contest input, use read in a later chapter."
    },
    "exercise": {
      "zh": "輸入兩個整數，輸出乘積。",
      "en": "Read two integers and print their product."
    },
    "solution": {
      "zh": "ask a:Int b:Int\\nsay a * b",
      "en": "ask a:Int b:Int\\nsay a * b"
    },
    "code": "ask a:Int b:Int\nsay a + b",
    "stdin": "10 20\n"
  },
  "conditions": {
    "env": "native",
    "goals": [
      {
        "zh": "使用 Bool 控制分支。",
        "en": "Control branches with Bool conditions."
      },
      {
        "zh": "理解 else if 的檢查順序與縮排。",
        "en": "Understand else-if order and indentation."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "6.1 if 區塊",
          "en": "6.1 if blocks"
        },
        "body": {
          "zh": "條件成立才執行縮排內敘述。條件本身必須為 Bool。離開縮排即結束區塊，不需要大括號。",
          "en": "Execute the indented block only when its condition is true. The condition must be Bool. Dedenting ends the block without braces."
        },
        "code": "score = 85\nif score >= 60\n    say \"Pass\""
      },
      {
        "title": {
          "zh": "6.2 多分支",
          "en": "6.2 Multiple branches"
        },
        "body": {
          "zh": "if、else if、else 構成同一組選擇，由上往下測試，第一個成立的分支執行，其他跳過。else 不必寫條件。分數等級應從較高門檻開始。",
          "en": "An if/else-if/else chain tests top to bottom, executing the first matching branch. else needs no condition. For score bands, test the highest threshold first."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "85 不滿足 >=90，繼續檢查下一條件。",
        "en": "85 fails >=90, so the next condition is tested."
      },
      {
        "zh": "85 滿足 >=80，因此只輸出 B。",
        "en": "85 satisfies >=80, so only B is printed."
      }
    ],
    "output": {
      "zh": "B",
      "en": "B"
    },
    "pitfall": {
      "zh": "若先判斷 score >= 60，90 分也會提前落入該分支。不要將 else 縮排到 if 區塊內。",
      "en": "Testing score >= 60 first can capture a score of 90. Align else with if."
    },
    "exercise": {
      "zh": "寫一個判斷整數 n 為奇數或偶數的程式。",
      "en": "Write a program classifying an integer n as odd or even."
    },
    "solution": {
      "zh": "n = 8\\nif n % 2 == 0\\n    say \"Even\"\\nelse\\n    say \"Odd\"",
      "en": "n = 8\\nif n % 2 == 0\\n    say \"Even\"\\nelse\\n    say \"Odd\""
    }
  },
  "match-case": {
    "env": "native",
    "goals": [
      {
        "zh": "使用 match 處理離散值。",
        "en": "Use match for discrete values."
      },
      {
        "zh": "區分值比對與範圍條件。",
        "en": "Distinguish value matching from range conditions."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "7.1 比對值",
          "en": "7.1 Match values"
        },
        "body": {
          "zh": "match 後面放要比對的值，case 後面放候選值。適合選單指令、狀態碼及固定選項；case 的本體再縮排一層。",
          "en": "match takes a value and each case supplies a candidate. This suits menu commands, status codes and fixed choices; indent each case body once more."
        }
      },
      {
        "title": {
          "zh": "7.2 預設分支",
          "en": "7.2 Default branch"
        },
        "body": {
          "zh": "else 處理未匹配的值。match 目前採值／相等比對，不是任意解構語法。分數區間應優先使用 if。",
          "en": "else handles unmatched values. Current matching is value/equality-based, not arbitrary destructuring. Prefer if for score intervals."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "status 為 404，與第一個 case 不相等。",
        "en": "status is 404 and does not match the first case."
      },
      {
        "zh": "第二個 case 相符，輸出 not found。",
        "en": "The second case matches and prints not found."
      }
    ],
    "output": {
      "zh": "not found",
      "en": "not found"
    },
    "pitfall": {
      "zh": "match 的值應先存在；case 與 else 同層縮排。",
      "en": "Define the matched value first; align case and else."
    },
    "exercise": {
      "zh": "用 match 將 1、2、其他分別顯示 Start、Exit、Invalid。",
      "en": "Use match to display Start, Exit or Invalid for 1, 2 or other values."
    },
    "solution": {
      "zh": "choice = 2\\nmatch choice\\n    case 1\\n        say \"Start\"\\n    case 2\\n        say \"Exit\"\\n    else\\n        say \"Invalid\"",
      "en": "choice = 2\\nmatch choice\\n    case 1\\n        say \"Start\"\\n    case 2\\n        say \"Exit\"\\n    else\\n        say \"Invalid\""
    },
    "code": "status = 404\nmatch status\n    case 200\n        say \"ok\"\n    case 404\n        say \"not found\"\n    else\n        say \"other\""
  },
  "loops": {
    "env": "native",
    "goals": [
      {
        "zh": "選擇 repeat、for、while。",
        "en": "Choose repeat, for or while."
      },
      {
        "zh": "使用累加器、break 和 continue。",
        "en": "Use accumulators, break and continue."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "8.1 固定次數與範圍",
          "en": "8.1 Fixed counts and ranges"
        },
        "body": {
          "zh": "已知重複次數時使用 repeat；需要逐個取得數值時使用 for。SE 的 1..5 包含兩端，因此會依序產生 1 到 5。",
          "en": "Use repeat for a known number of repetitions and for when you need each value. SE's 1..5 includes both endpoints."
        },
        "code": "repeat 3\n    say \"Hi\"\nfor i in 1..5\n    say i"
      },
      {
        "title": {
          "zh": "8.2 while 與累加",
          "en": "8.2 while and accumulation"
        },
        "body": {
          "zh": "while 在每次迭代前檢查條件。累加器須在迴圈前初始化，並於迴圈中更新。若條件永遠成立，程式可能一直執行。",
          "en": "while checks its condition before each iteration. Initialize accumulators outside the loop and update inside. A condition that stays true can create an infinite loop."
        },
        "code": "total = 0\nfor i in 1..5\n    total += i\nsay total"
      },
      {
        "title": {
          "zh": "8.3 控制迴圈",
          "en": "8.3 Loop control"
        },
        "body": {
          "zh": "break 結束最內層迴圈；continue 跳過本次剩餘敘述。兩者適用 for、while、repeat，不能放在迴圈外。while 使用 continue 時仍需確保條件能進展。",
          "en": "break exits the innermost loop; continue skips the rest of the iteration. Both work with for, while and repeat, and are invalid outside loops. Ensure a while condition still progresses after continue."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "i = 3 時先 continue，因此不輸出 3。",
        "en": "At i = 3, continue skips printing."
      },
      {
        "zh": "i = 7 時 break，7 與後續數字都不執行。",
        "en": "At i = 7, break prevents 7 and all later iterations."
      }
    ],
    "output": {
      "zh": "1\n2\n4\n5\n6",
      "en": "1\n2\n4\n5\n6"
    },
    "pitfall": {
      "zh": "不要將累加器放在每次迭代內重新設為 0；while 必須有更新或其他結束機制。",
      "en": "Do not reset an accumulator on every iteration; a while loop needs a progress or exit mechanism."
    },
    "exercise": {
      "zh": "計算 1 到 100 的偶數總和。",
      "en": "Sum all even integers from 1 through 100."
    },
    "solution": {
      "zh": "total = 0\\nfor i in 1..100\\n    if i % 2 == 0\\n        total += i\\nsay total",
      "en": "total = 0\\nfor i in 1..100\\n    if i % 2 == 0\\n        total += i\\nsay total"
    },
    "code": "for i in 1..10\n    if i == 3\n        continue\n    if i == 7\n        break\n    say i"
  },
  "collections": {
    "env": "native",
    "goals": [
      {
        "zh": "區分 List、Map、Set 的資料結構。",
        "en": "Distinguish List, Map and Set."
      },
      {
        "zh": "掌握索引、成員、走訪與新增。",
        "en": "Use indexing, members, iteration and insertion."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "9.1 List：有順序的資料",
          "en": "9.1 List: ordered data"
        },
        "body": {
          "zh": "List 以中括號表示，索引從 0 開始。len 是長度，add 可新增相容元素。對長度 n 的 List，有效索引為 0 至 n-1。",
          "en": "Lists use brackets and zero-based indices. len is the length; add appends a compatible value. A length-n List has valid indices 0 through n-1."
        },
        "code": "nums = [10, 20, 30]\nnums.add 40\nsay nums[0]\nsay nums.len"
      },
      {
        "title": {
          "zh": "9.2 Map：用鍵找資料",
          "en": "9.2 Map: key-based lookup"
        },
        "body": {
          "zh": "Map 使用 [\"key\": value] 語法，透過 Text 鍵存取。可以用 for key value in map 走訪鍵值對。不要把 Map 的鍵當作 List 索引。",
          "en": "A Map uses [\"key\": value] and Text keys. Use for key value in map to iterate pairs. Do not confuse Map keys with List indices."
        },
        "code": "user = [\"name\": \"SE\", \"role\": \"student\"]\nsay user[\"name\"]"
      },
      {
        "title": {
          "zh": "9.3 Set：唯一元素",
          "en": "9.3 Set: unique elements"
        },
        "body": {
          "zh": "set [1, 2, 2, 3] 只保留唯一元素。用 in 判斷存在，不要依賴 Set 的列印順序。",
          "en": "set [1, 2, 2, 3] keeps unique elements. Test membership with in; do not rely on printed Set order."
        },
        "code": "values = set [1, 2, 2, 3]\nsay values.len\nsay 2 in values"
      }
    ],
    "walkthrough": [
      {
        "zh": "新增 40 之後，第一個元素仍為 10。",
        "en": "After adding 40, the first element remains 10."
      },
      {
        "zh": "長度增加為 4。",
        "en": "The length becomes 4."
      }
    ],
    "output": {
      "zh": "10\n4",
      "en": "10\n4"
    },
    "pitfall": {
      "zh": "nums[nums.len] 已越界。Map 鍵必須存在，並符合其鍵型別。",
      "en": "nums[nums.len] is out of bounds. A Map key must exist and have the expected key type."
    },
    "exercise": {
      "zh": "建立 [3, 5, 7] 並以 for 加總，不依賴額外模組。",
      "en": "Sum [3, 5, 7] with for, without additional modules."
    },
    "solution": {
      "zh": "nums = [3, 5, 7]\\ntotal = 0\\nfor n in nums\\n    total += n\\nsay total",
      "en": "nums = [3, 5, 7]\\ntotal = 0\\nfor n in nums\\n    total += n\\nsay total"
    },
    "code": "nums = [10, 20, 30]\nnums.add 40\nsay nums[0]\nsay nums.len"
  },
  "typed-multidimensional-lists-0-8": {
    "env": "native",
    "goals": [
      {
        "zh": "建立指定長度及元素型別的 List。",
        "en": "Allocate Lists with a specified size and element type."
      },
      {
        "zh": "透過列、欄索引操作二維資料。",
        "en": "Access two-dimensional data by row and column."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "10.1 初始化",
          "en": "10.1 Initialization"
        },
        "body": {
          "zh": "a[5] = [] 建立五個整數 0；不是存取第五個索引。使用 :Text、:Num、:Bool 指定初始元素型別，預設值分別為空文字、0.0、false。",
          "en": "a[5] = [] creates five integer zeros; it is not an index access. :Text, :Num and :Bool select empty text, 0.0 and false defaults."
        },
        "code": "a[5]:Int = []\na[0] = 10\nsay a.len"
      },
      {
        "title": {
          "zh": "10.2 二維配置",
          "en": "10.2 Two-dimensional allocation"
        },
        "body": {
          "zh": "grid[3][4]:Int = [] 代表三列、每列四欄。grid[1][2] 是第二列第三欄，索引皆從 0 開始。每列獨立，長度須為非負整數，並有配置量安全限制。",
          "en": "grid[3][4]:Int = [] allocates three rows of four columns. grid[1][2] addresses the second row and third column. Rows are independent; sizes must be nonnegative integers within allocation limits."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "建立 3×4 的整數格子，初始皆為 0。",
        "en": "Allocate a 3×4 integer grid initialized to zero."
      },
      {
        "zh": "更新第二列第三欄為 99，再讀回該值。",
        "en": "Set the second row, third column to 99 and read it back."
      }
    ],
    "output": {
      "zh": "99",
      "en": "99"
    },
    "pitfall": {
      "zh": "grid[3][0] 超出三列範圍；請先確認索引與大小。",
      "en": "grid[3][0] is outside a three-row grid; check dimensions and indices."
    },
    "exercise": {
      "zh": "建立 2×3 整數陣列，把右下角設定成 42 並輸出。",
      "en": "Create a 2×3 integer grid, set the bottom-right cell to 42 and print it."
    },
    "solution": {
      "zh": "grid[2][3]:Int = []\\ngrid[1][2] = 42\\nsay grid[1][2]",
      "en": "grid[2][3]:Int = []\\ngrid[1][2] = 42\\nsay grid[1][2]"
    },
    "code": "grid[3][4]:Int = []\ngrid[1][2] = 99\nsay grid[1][2]"
  },
  "contest-stdin-0-8": {
    "env": "native",
    "goals": [
      {
        "zh": "使用無提示的標準輸入。",
        "en": "Read standard input without prompts."
      },
      {
        "zh": "解讀題目中的 n 與 n 筆資料。",
        "en": "Interpret n and the following n values in a problem."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "11.1 read 與 ask 的差別",
          "en": "11.1 read versus ask"
        },
        "body": {
          "zh": "read n:Int 讀一個以空白分隔的整數，不輸出提示。read 支援 Int、Num、Text、Bool。題目指定輸出格式時不可額外印提示。",
          "en": "read n:Int consumes an integer token without a prompt. Supported types include Int, Num, Text and Bool. Do not print extra prompts when output format is specified."
        },
        "code": "read a:Int\nread b:Int\nsay a + b"
      },
      {
        "title": {
          "zh": "11.2 讀取陣列",
          "en": "11.2 Read an array"
        },
        "body": {
          "zh": "read numbers[n]:Int 讀 n 個數值，可跨空格及換行。先讀 n，再使用迴圈處理資料。測試時在終端機輸入或重導向檔案；模擬器有 stdin 欄。",
          "en": "read numbers[n]:Int reads n values across spaces and line breaks. Read n first, then process values in a loop. Enter or redirect input in a terminal; the simulator has a stdin field."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "第一個 token 5 表示數量。",
        "en": "The first token, 5, specifies the count."
      },
      {
        "zh": "讀入五個數字並累加得到 150。",
        "en": "The five values sum to 150."
      }
    ],
    "output": {
      "zh": "150",
      "en": "150"
    },
    "pitfall": {
      "zh": "輸入數量不足或型別錯誤會報錯；不要用 ask 的提示文字污染標準輸出。",
      "en": "Missing or invalid tokens cause errors; do not pollute stdout with ask prompts."
    },
    "exercise": {
      "zh": "讀 n 個整數，計算其中偶數的數量。",
      "en": "Read n integers and count the even ones."
    },
    "solution": {
      "zh": "read n:Int\\nread a[n]:Int\\ncount = 0\\nfor x in a\\n    if x % 2 == 0\\n        count += 1\\nsay count",
      "en": "read n:Int\\nread a[n]:Int\\ncount = 0\\nfor x in a\\n    if x % 2 == 0\\n        count += 1\\nsay count"
    },
    "stdin": "5\n10 20 30 40 50\n"
  },
  "text-bytes": {
    "env": "native",
    "goals": [
      {
        "zh": "操作 Text 的常見 member。",
        "en": "Use common Text members."
      },
      {
        "zh": "分辨文字資料及原始位元組資料。",
        "en": "Distinguish text from raw bytes."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "12.1 字串成員",
          "en": "12.1 Text members"
        },
        "body": {
          "zh": "文字可用 + 串接，len 取得長度，upper 與 lower 取得大小寫轉換結果。使用 s.upper 而不是假設其他語言的字串 API 可直接套用。",
          "en": "Concatenate Text with +; len returns its length; upper and lower produce case-converted values. Use s.upper rather than assuming another language's string API."
        },
        "code": "message = \"Hello\"\nsay message.upper\nsay message.lower"
      },
      {
        "title": {
          "zh": "12.2 Bytes",
          "en": "12.2 Bytes"
        },
        "body": {
          "zh": "Bytes 是二進位資料家族，不等同可顯示的文字。bytes \"hello\" 建立位元組資料；對 UTF-8 非 ASCII 文字不可把位元組數直接當成使用者感知的字數。",
          "en": "Bytes represent binary data, not necessarily displayable text. bytes \"hello\" creates byte data. Do not equate byte length with human-perceived character count in non-ASCII UTF-8."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "ASCII 文字 Hello 轉為大寫 HELLO。",
        "en": "ASCII Text Hello becomes HELLO."
      },
      {
        "zh": "再讀取小寫版本 hello。",
        "en": "Then read its lowercase version hello."
      }
    ],
    "output": {
      "zh": "HELLO\nhello",
      "en": "HELLO\nhello"
    },
    "pitfall": {
      "zh": "避免使用 text 作為一般變數名，因為它也有轉型用途；Bytes 不能任意當成 Text。",
      "en": "Avoid text as an ordinary variable name because it is also used for conversion; Bytes are not interchangeable with Text."
    },
    "exercise": {
      "zh": "把 \"SE\" 和 \" language\" 串接後印出小寫。",
      "en": "Join \"SE\" and \" language\", then print lowercase."
    },
    "solution": {
      "zh": "message = \"SE\" + \" language\"\\nsay message.lower",
      "en": "message = \"SE\" + \" language\"\\nsay message.lower"
    },
    "code": "message = \"Hello\"\nsay message.upper\nsay message.lower"
  },
  "functions": {
    "env": "native",
    "goals": [
      {
        "zh": "用 make 宣告函式，透過 give 回傳值。",
        "en": "Declare functions with make and return with give."
      },
      {
        "zh": "理解參數、引數、區域變數及分組。",
        "en": "Understand parameters, arguments, local variables and grouping."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "13.1 函式宣告與呼叫",
          "en": "13.1 Declaration and call"
        },
        "body": {
          "zh": "make add a b 宣告名稱 add 和兩個參數 a、b。縮排本體只在呼叫時執行。add 5 3 將 5、3 分別交給參數；give a+b 將運算結果交回呼叫端。",
          "en": "make add a b declares add with parameters a and b. The indented body runs on a call. add 5 3 binds 5 and 3 to those parameters; give returns the computed value."
        },
        "code": "make add a:Int b:Int -> Int\n    give a + b\nanswer = add 5 3\nsay answer"
      },
      {
        "title": {
          "zh": "13.2 參數及回傳型別",
          "en": "13.2 Parameter and return types"
        },
        "body": {
          "zh": "a:Int 表示整數參數，-> Int 表示整數回傳值。SE 可推斷部分型別；明確標註有助讀者理解。複合引數可用括號分組，無需替每個呼叫強制加括號。",
          "en": "a:Int declares an integer parameter; -> Int declares an integer return. SE can infer some types, but annotations help readers. Parenthesize compound arguments when grouping is needed."
        },
        "code": "make double_value x:Int -> Int\n    give x * 2\nsay double_value (2 + 3)"
      },
      {
        "title": {
          "zh": "13.3 函式作為值",
          "en": "13.3 Functions as values"
        },
        "body": {
          "zh": "進階函式也可以回傳函式。Closure 可捕捉外層參數，讓同一函式模板產生不同操作。先掌握一般函式，再研究閉包。",
          "en": "Advanced functions can return functions. A closure captures an outer parameter, letting one template produce different operations. Master ordinary functions before closures."
        },
        "code": "make make_adder base\n    make inner value\n        give base + value\n    give inner\nadd10 = make_adder 10\nsay add10 5"
      }
    ],
    "walkthrough": [
      {
        "zh": "add 的兩個參數接收 5、3。",
        "en": "add receives 5 and 3."
      },
      {
        "zh": "give 回傳 8，answer 保存結果，say 才負責顯示。",
        "en": "give returns 8, answer stores it, and say displays it."
      }
    ],
    "output": {
      "zh": "8",
      "en": "8"
    },
    "pitfall": {
      "zh": "不要以 say 取代 give；印出結果與回傳結果是兩回事。引數數量或型別錯誤時先查看函式簽名。",
      "en": "Do not substitute say for give: printing and returning differ. Check the signature when argument count or type is wrong."
    },
    "exercise": {
      "zh": "寫 square x:Int -> Int，回傳 x 的平方並呼叫 square 6。",
      "en": "Write square x:Int -> Int and call square 6."
    },
    "solution": {
      "zh": "make square x:Int -> Int\\n    give x * x\\nsay square 6",
      "en": "make square x:Int -> Int\\n    give x * x\\nsay square 6"
    },
    "code": "make add a:Int b:Int -> Int\n    give a + b\nanswer = add 5 3\nsay answer"
  },
  "recursion": {
    "env": "native",
    "goals": [
      {
        "zh": "理解遞迴的終止條件與子問題。",
        "en": "Understand base cases and recursive subproblems."
      },
      {
        "zh": "將遞迴與一般迴圈比較。",
        "en": "Compare recursion with loops."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "14.1 自己呼叫自己",
          "en": "14.1 Calling itself"
        },
        "body": {
          "zh": "遞迴函式在本體呼叫自身。每次呼叫有自己的參數；必須先判斷終止條件，並使下一個問題更接近終止。",
          "en": "A recursive function calls itself. Each invocation has its own parameters. Test a base case first and ensure each subproblem moves toward it."
        }
      },
      {
        "title": {
          "zh": "14.2 階乘",
          "en": "14.2 Factorial"
        },
        "body": {
          "zh": "對非負整數 n，0! 與 1! 為 1，其他情況 n! = n × (n-1)!。先把遞迴結果存成 smaller，可降低巢狀呼叫閱讀負擔。",
          "en": "For nonnegative n, 0! and 1! are 1; otherwise n! = n × (n-1)!. Store the recursive result in smaller to avoid dense nested calls."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "factorial 4 依序計算 3、2、1 的子問題。",
        "en": "factorial 4 recursively computes 3, 2 and 1."
      },
      {
        "zh": "回傳時依次乘回 2、3、4，最後得到 24。",
        "en": "As calls return, multiply by 2, 3 and 4 to obtain 24."
      }
    ],
    "output": {
      "zh": "24",
      "en": "24"
    },
    "pitfall": {
      "zh": "缺少終止條件可能耗盡呼叫堆疊；階乘快速成長，Int 也可能超出範圍。",
      "en": "Without a base case, recursion may exhaust the call stack. Factorials grow rapidly and can exceed Int range."
    },
    "exercise": {
      "zh": "改成 for 迴圈計算 5!。",
      "en": "Compute 5! using a for loop instead."
    },
    "solution": {
      "zh": "result = 1\\nfor i in 1..5\\n    result *= i\\nsay result",
      "en": "result = 1\\nfor i in 1..5\\n    result *= i\\nsay result"
    },
    "code": "make factorial n:Int -> Int\n    if n <= 1\n        give 1\n    smaller = factorial (n - 1)\n    give n * smaller\nsay factorial 4"
  },
  "typing-generics": {
    "env": "native",
    "goals": [
      {
        "zh": "理解型別註記與型別參數。",
        "en": "Understand type annotations and type parameters."
      },
      {
        "zh": "辨認型別不相容的原因。",
        "en": "Recognize incompatible types."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "15.1 型別是契約",
          "en": "15.1 Types are contracts"
        },
        "body": {
          "zh": "參數與回傳值的型別告訴讀者函式接受和產出什麼。若函式預期 Int，傳入 Text 需要先確認能否轉換。避免把所有未知型別當作任意型別。",
          "en": "Parameter and return types describe what a function accepts and produces. A Text value passed to an Int parameter requires a valid conversion. Unknown does not imply arbitrary compatibility."
        }
      },
      {
        "title": {
          "zh": "15.2 泛型參數",
          "en": "15.2 Generic parameters"
        },
        "body": {
          "zh": "make identity[T] value:T -> T 中 T 是型別參數，表示輸入與回傳使用同一個型別。這可重用與具體型別無關的邏輯，而不必複製函式。",
          "en": "In make identity[T] value:T -> T, T is a type parameter tying input and output types together. Reuse type-independent behavior without duplicating functions."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "add 接受兩個 Int，回傳 Int。",
        "en": "add accepts two Int values and returns Int."
      },
      {
        "zh": "identity 宣告一個型別參數 T，保持傳入值的型別關係。",
        "en": "identity declares T and preserves the relationship between input and output type."
      }
    ],
    "pitfall": {
      "zh": "不要把 T 當成執行期數值；使用泛型並不保證任意運算都適用所有型別。",
      "en": "T is not a runtime value; generics do not make every operation valid for every type."
    },
    "exercise": {
      "zh": "宣告接受 Num 的 half 函式，回傳除以 2.0 的結果。",
      "en": "Declare half with a Num parameter and return its value divided by 2.0."
    },
    "solution": {
      "zh": "make half x:Num -> Num\\n    give x / 2.0\\nsay half 8.0",
      "en": "make half x:Num -> Num\\n    give x / 2.0\\nsay half 8.0"
    }
  },
  "practice-algorithms": {
    "env": "native",
    "goals": [
      {
        "zh": "將條件、函式、List 與迴圈組合成完整程式。",
        "en": "Combine conditions, functions, Lists and loops."
      },
      {
        "zh": "從輸入規格推導演算法與測資。",
        "en": "Derive an algorithm and test cases from input requirements."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "16.1 問題分解",
          "en": "16.1 Problem decomposition"
        },
        "body": {
          "zh": "題目：讀入正整數 n 及 n 個整數，輸出最大值。先定義輸入與輸出，再選用 List 保存資料、函式處理計算。假設 n 至少為 1，才可讀 a[0]。",
          "en": "Problem: read a positive n and n integers, print their maximum. Specify input/output, use a List for data and a function for computation. Assume n >= 1 before accessing a[0]."
        }
      },
      {
        "title": {
          "zh": "16.2 演算法與驗證",
          "en": "16.2 Algorithm and verification"
        },
        "body": {
          "zh": "初始最大值用第一個元素，而不是 0，這樣負數資料也正確。走訪所有元素，若當前值較大就更新。時間複雜度 O(n)，另用一個最大值變數。",
          "en": "Initialize from the first element rather than zero, so negative data works. Traverse the data and update the maximum when a larger element appears. Time complexity is O(n), with one extra maximum variable."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "測資 -8、-3、-10，初始 best = -8。",
        "en": "For -8, -3, -10, initialize best to -8."
      },
      {
        "zh": "讀到 -3 時更新，-10 不更新，輸出 -3。",
        "en": "Update to -3; -10 does not improve it, so print -3."
      }
    ],
    "output": {
      "zh": "-3",
      "en": "-3"
    },
    "pitfall": {
      "zh": "n=0 時不能讀第一個元素；此題前提明確是 n>=1。實際應用需要驗證前提。",
      "en": "n=0 has no first element. This problem explicitly assumes n>=1; real applications should validate it."
    },
    "exercise": {
      "zh": "將最大值程式改為找最小值，測試全部負數。",
      "en": "Adapt the maximum program to find the minimum and test all-negative data."
    },
    "solution": {
      "zh": "read n:Int\\nread a[n]:Int\\nbest = a[0]\\nfor x in a\\n    if x < best\\n        best = x\\nsay best",
      "en": "read n:Int\\nread a[n]:Int\\nbest = a[0]\\nfor x in a\\n    if x < best\\n        best = x\\nsay best"
    },
    "code": "read n:Int\nread a[n]:Int\nbest = a[0]\nfor x in a\n    if x > best\n        best = x\nsay best",
    "stdin": "3\n-8 -3 -10\n"
  }
};
