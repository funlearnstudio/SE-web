// Bilingual textbook chapters for SE 0.10.4.
export const advanced = {
  "types-methods": {
    "env": "native",
    "goals": [
      {
        "zh": "定義具有資料與操作的自訂型別。",
        "en": "Define custom types that combine data and behavior."
      },
      {
        "zh": "理解物件、欄位、方法與各自的狀態。",
        "en": "Understand objects, fields, methods and independent state."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "17.1 型別與物件",
          "en": "17.1 Types and objects"
        },
        "body": {
          "zh": "type Player 宣告一種資料結構；name 和 hp 是欄位及其初始值。player = Player 建立物件，縮排的初始化內容可設定欄位。每個物件有自己的欄位儲存空間。",
          "en": "type Player declares a structure; name and hp are fields with initial values. player = Player creates an object; an indented initializer sets fields. Each object has independent field storage."
        }
      },
      {
        "title": {
          "zh": "17.2 方法與欄位",
          "en": "17.2 Methods and fields"
        },
        "body": {
          "zh": "型別內的 make 是方法。player.hit 20 呼叫指定物件的方法，未被區域名稱遮蔽的欄位可以直接存取，不必強制加 self.。player.hp 則從外部讀取欄位。",
          "en": "A make inside a type declares a method. player.hit 20 invokes it on one object; unshadowed fields are accessible without mandatory self. Read a field externally with player.hp."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "Player 的 hp 初始為 100。",
        "en": "Player starts with hp = 100."
      },
      {
        "zh": "hit 20 將該物件的 hp 減少至 80。",
        "en": "hit 20 reduces that object's hp to 80."
      }
    ],
    "output": {
      "zh": "80",
      "en": "80"
    },
    "pitfall": {
      "zh": "型別是模板，不是某個已建立的物件；方法名稱與欄位拼字需正確，勿混淆區域名稱與欄位。",
      "en": "A type is a template, not an existing object. Keep method/field spelling correct and distinguish locals from fields."
    },
    "exercise": {
      "zh": "建立另一個 Player，對它呼叫 hit 30，確認兩個物件狀態獨立。",
      "en": "Create a second Player, call hit 30 on it, and verify independent states."
    },
    "solution": {
      "zh": "# 接在範例後\nother = Player\nother.hit 30\nsay other.hp\nsay player.hp",
      "en": "# Append to the example\nother = Player\nother.hit 30\nsay other.hp\nsay player.hp"
    }
  },
  "modules": {
    "env": "native",
    "goals": [
      {
        "zh": "使用 use 匯入模組及其成員。",
        "en": "Import modules and access members with use."
      },
      {
        "zh": "理解模組名稱空間與拆分程式的用途。",
        "en": "Understand namespaces and file organization."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "18.1 標準模組",
          "en": "18.1 Standard modules"
        },
        "body": {
          "zh": "use math 讓程式使用數學模組，math.sqrt 25 是成員呼叫：模組名稱、點號、函式名稱與引數。不同模組可以有自己的函式名稱。",
          "en": "use math imports math; math.sqrt 25 is a member call: namespace, dot, member and arguments. Different modules may use the same member name."
        },
        "code": "use math\nsay math.sqrt 25"
      },
      {
        "title": {
          "zh": "18.2 自訂模組與依賴",
          "en": "18.2 Source modules and dependencies"
        },
        "body": {
          "zh": "把共用型別或函式放進另一個 .se 檔，主程式以 use 引入。頂層名稱以 _ 開頭時遵循私有慣例。循環匯入會被拒絕；應避免兩個模組互相依賴。",
          "en": "Put shared types or functions in another .se file and import it from the main program. Top-level names beginning with _ follow the private convention. Circular imports are rejected; avoid mutual dependencies."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "math.sqrt 計算 25 的平方根。",
        "en": "math.sqrt computes the square root of 25."
      },
      {
        "zh": "statistics.mean 計算 List 的算術平均值。",
        "en": "statistics.mean computes the arithmetic mean of a List."
      }
    ],
    "output": {
      "zh": "5、20（數值顯示格式以執行結果為準）",
      "en": "5 and 20 (numeric formatting depends on the runtime)"
    },
    "pitfall": {
      "zh": "先 use 再使用模組成員；webui 屬於 Web 編譯器內建命名空間，是後續介紹的例外。",
      "en": "Import modules before using members. webui is a built-in Web namespace, an exception covered later."
    },
    "exercise": {
      "zh": "使用 statistics 計算 3、6、9 的平均值。",
      "en": "Use statistics to compute the mean of 3, 6 and 9."
    },
    "solution": {
      "zh": "use statistics\nnums = [3, 6, 9]\nsay statistics.mean nums",
      "en": "use statistics\nnums = [3, 6, 9]\nsay statistics.mean nums"
    }
  },
  "errors": {
    "env": "native",
    "goals": [
      {
        "zh": "區分靜態診斷與執行期錯誤。",
        "en": "Distinguish static diagnostics and runtime failures."
      },
      {
        "zh": "使用 try、else err 和 fail。",
        "en": "Use try, else err and fail."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "19.1 錯誤發生的階段",
          "en": "19.1 Error phases"
        },
        "body": {
          "zh": "語法或型別錯誤可能在 se check 階段被拒絕；執行期錯誤則可能由檔案、網路、資料不合法等情況觸發。try 不是跳過靜態檢查的方法。",
          "en": "Syntax/type errors can be rejected by se check; runtime failures may arise from files, networks or invalid data. try does not bypass static checking."
        }
      },
      {
        "title": {
          "zh": "19.2 捕捉與傳遞",
          "en": "19.2 Recovery and propagation"
        },
        "body": {
          "zh": "try 的縮排區塊放置可能失敗的操作，else err 在失敗時接收錯誤物件。err.message 是錯誤訊息。fail 主動建立可處理的錯誤；在支援的單行位置使用 try 表達式可向外傳遞。",
          "en": "Put fallible operations in an indented try block; else err receives an error object on failure. err.message contains its message. fail raises a recoverable failure; supported inline try expressions propagate failures."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "score 為負數，驗證函式呼叫 fail。",
        "en": "A negative score causes the validation function to call fail."
      },
      {
        "zh": "try 的後續敘述不再執行，控制轉到 else err。",
        "en": "Remaining statements in the try block are skipped and else err handles the failure."
      }
    ],
    "output": {
      "zh": "Invalid score",
      "en": "Invalid score"
    },
    "pitfall": {
      "zh": "不要吞掉所有錯誤而不處理；也不要用 try 修補未宣告名稱或語法錯誤。",
      "en": "Do not swallow errors without handling them, or use try to fix undeclared names or invalid syntax."
    },
    "exercise": {
      "zh": "把範例的 -1 改成 80，觀察正常路徑，再恢復負數。",
      "en": "Change -1 to 80 and observe success, then restore the negative value."
    },
    "solution": {
      "zh": "# 接在原本函式後\ntry\n    value = check_score 80\n    say value\nelse err\n    say err.message",
      "en": "# After the function\ntry\n    value = check_score 80\n    say value\nelse err\n    say err.message"
    },
    "code": "make check_score score:Int -> Int\n    if score < 0\n        fail \"Invalid score\"\n    give score\n\ntry\n    value = check_score (-1)\n    say value\nelse err\n    say err.message"
  },
  "option-result": {
    "env": "native",
    "goals": [
      {
        "zh": "辨認缺值與失敗可以表示成資料。",
        "en": "Recognize absence and failure as data."
      },
      {
        "zh": "用 Option / Result helper 檢查結果。",
        "en": "Use Option and Result helpers to inspect outcomes."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "20.1 Option",
          "en": "20.1 Option"
        },
        "body": {
          "zh": "Option 用於可能有值、也可能沒有值的情境，例如查詢未命中的資料。option.some 42 表示存在值，option.is_some 檢查是否有值。",
          "en": "Option represents a value that may be present or absent, such as a missing lookup. option.some 42 wraps a present value; option.is_some checks presence."
        }
      },
      {
        "title": {
          "zh": "20.2 Result",
          "en": "20.2 Result"
        },
        "body": {
          "zh": "Result 用於將成功或失敗表達為可傳遞的值。result.ok 建立成功值，result.is_ok 檢查狀態；與 try 的控制流程不同，呼叫端可明確決定何時處理。",
          "en": "Result represents success/failure as transferable data. result.ok constructs success, and result.is_ok checks the state. Unlike try control flow, callers can choose when to handle it."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "maybe 包含 42，is_some 為真。",
        "en": "maybe contains 42, so is_some is true."
      },
      {
        "zh": "answer 表示成功，因此 is_ok 為真。",
        "en": "answer represents success, so is_ok is true."
      }
    ],
    "output": {
      "zh": "true\ntrue",
      "en": "true\ntrue"
    },
    "pitfall": {
      "zh": "不要只檢查成功而忽略不存在或失敗狀態；實際取值前請查詢對應模組 API。",
      "en": "Do not ignore absence or failure. Consult the module API before extracting a value."
    },
    "exercise": {
      "zh": "建立一個包住文字 SE 的 Option 並檢查是否有值。",
      "en": "Create an Option containing Text SE and check its presence."
    },
    "solution": {
      "zh": "use option\nvalue = option.some \"SE\"\nsay option.is_some value",
      "en": "use option\nvalue = option.some \"SE\"\nsay option.is_some value"
    }
  },
  "testing": {
    "env": "native",
    "goals": [
      {
        "zh": "將預期行為寫成可重複執行的測試。",
        "en": "Express expected behavior as repeatable tests."
      },
      {
        "zh": "使用 test.equal、test.ok 與 se test。",
        "en": "Use test.equal, test.ok and se test."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "21.1 測試是可執行的規格",
          "en": "21.1 Tests as executable specifications"
        },
        "body": {
          "zh": "測試給定輸入、指定預期結果並比較實際結果。使用 test.equal actual expected 檢查兩值，test.ok 檢查 Bool。失敗時應先閱讀測試資料，而不是直接修改預期值。",
          "en": "A test specifies inputs, expected results and a comparison with actual behavior. test.equal actual expected compares values; test.ok checks Bool. Read the failed test before changing its expectation."
        }
      },
      {
        "title": {
          "zh": "21.2 邊界測試",
          "en": "21.2 Boundary cases"
        },
        "body": {
          "zh": "除一般輸入，也測試 0、負數、空集合（若規格允許）、單元素和邊界索引。將測試檔命名為 *_test.se，於專案資料夾執行 se test .。",
          "en": "In addition to normal cases, test zero, negatives, empty collections when allowed, one-element inputs and boundary indices. Name test files *_test.se and run se test . in the project directory."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "add 接收整數，測試一般正數及負數。",
        "en": "add accepts integers; tests cover ordinary positives and negatives."
      },
      {
        "zh": "將函式改錯後，測試應失敗；修回後再執行確認。",
        "en": "Intentionally breaking the function should cause a test failure; restore it and rerun."
      }
    ],
    "pitfall": {
      "zh": "只測一個正常輸入不足以證明所有情況正確。測試應避免依賴不固定的時間或網路。",
      "en": "One successful case does not establish correctness. Avoid uncontrolled time or network dependencies in unit tests."
    },
    "exercise": {
      "zh": "新增 add 0 0 的測試。",
      "en": "Add a test for add 0 0."
    },
    "solution": {
      "zh": "test.equal (add 0 0) 0",
      "en": "test.equal (add 0 0) 0"
    },
    "code": "use test\nmake add a:Int b:Int -> Int\n    give a + b\n\ntest.equal (add 2 3) 5\ntest.equal (add (-2) 2) 0"
  },
  "cli-workflows": {
    "env": "terminal",
    "goals": [
      {
        "zh": "選擇 check、run、build、web build。",
        "en": "Choose check, run, build or web build."
      },
      {
        "zh": "理解終端機與不同執行目標。",
        "en": "Understand terminal commands and compilation targets."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "22.1 開發循環",
          "en": "22.1 Development loop"
        },
        "body": {
          "zh": "se check app.se 只做檢查，不執行使用者程式；se run app.se 執行。先 check 再 run 可及早發現錯誤。se check-all . 用於專案檢查。",
          "en": "se check app.se validates without executing user code; se run app.se executes it. Check before running to catch problems early. se check-all . checks a project."
        }
      },
      {
        "title": {
          "zh": "22.2 建置與部署",
          "en": "22.2 Builds and deployment"
        },
        "body": {
          "zh": "se build app.se 目前使用 C++20 後端，需要本機工具鏈；se web build app.se dist 生成 Web 檔案。Web 原始碼使用 se web check，不能假設一般原生 API 在瀏覽器都可使用。",
          "en": "se build app.se uses the C++20 backend and needs a local toolchain. se web build app.se dist emits Web files. Use se web check for Web sources; native APIs are not automatically available in browsers."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "在含 app.se 的資料夾執行 check。",
        "en": "Run check in the directory containing app.se."
      },
      {
        "zh": "成功才 run；需要可散佈程式時再使用 build。",
        "en": "Run after a successful check; use build when a distributable program is needed."
      }
    ],
    "pitfall": {
      "zh": "不要把這些指令貼到 .se 程式中。Native build 與 Web build 目的不同。",
      "en": "Do not paste these commands into a .se file. Native and Web builds have different targets."
    },
    "exercise": {
      "zh": "建立 hello.se，先 check，再 run；查看版本。",
      "en": "Create hello.se, check it, run it and inspect the version."
    },
    "solution": {
      "zh": "se --version\nse check hello.se\nse run hello.se",
      "en": "se --version\nse check hello.se\nse run hello.se"
    },
    "code": "se --version\nse check app.se\nse run app.se\nse build app.se\nse check-all ."
  },
  "developer-diagnostics": {
    "env": "terminal",
    "goals": [
      {
        "zh": "閱讀錯誤代碼、行列位置及修正建議。",
        "en": "Read error codes, source ranges and suggested fixes."
      },
      {
        "zh": "使用 Hover、Quick Fix、se explain 與 se symbols。",
        "en": "Use hover, Quick Fix, se explain and se symbols."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "23.1 編譯器如何指出錯誤",
          "en": "23.1 How diagnostics identify errors"
        },
        "body": {
          "zh": "SE 0.10.4 會提供較清楚的錯誤位置與原因。未知名稱 SE2001 可搜尋目前作用域相似名稱，若只有一個足夠相似的候選，就顯示 Did you mean。以下是故意寫錯的範例，不應執行成功。",
          "en": "SE 0.10.4 provides clearer diagnostic locations and reasons. SE2001 can search visible names and suggest a unique sufficiently similar candidate. The following example is intentionally invalid."
        },
        "code": "score = 100\nsay scroe"
      },
      {
        "title": {
          "zh": "23.2 編輯器即時學習",
          "en": "23.2 Learning in the editor"
        },
        "body": {
          "zh": "安裝 CLI 0.10.4 與 VSIX 0.11.3；將滑鼠移到名稱上看 SE 原生簽名、型別與參數資訊。Quick Fix 在符合條件時提供替換建議。se explain make 提供語法解說，se symbols 是工具使用的型別資訊 TSV。",
          "en": "Install CLI 0.10.4 and VSIX 0.11.3. Hover over names to see SE-native signatures, types and parameters. Quick Fix offers eligible replacements. se explain make describes syntax; se symbols emits type information as TSV."
        }
      },
      {
        "title": {
          "zh": "23.3 讀懂診斷再修改",
          "en": "23.3 Understand before editing"
        },
        "body": {
          "zh": "先讀錯誤原因，再看紅色標示及 Try 提示，最後決定是否採納建議。未知名稱不一定是拼字錯，也可能是作用域、匯入或未宣告問題。",
          "en": "Read the reason, highlighted span and Try hint before choosing a fix. An unknown name may reflect scope, missing imports or missing declarations, not just spelling."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "將故意拼錯的內容存為 typo.se。",
        "en": "Save the intentionally misspelled source as typo.se."
      },
      {
        "zh": "執行 se check typo.se，觀察 SE2001 與 score 建議。修正後重新檢查。",
        "en": "Run se check typo.se, observe SE2001 and the score suggestion, then correct and recheck."
      }
    ],
    "pitfall": {
      "zh": "不完整或錯誤程式的 Hover 可能只有宣告資訊或 Unknown。建議不是自動重寫指令。",
      "en": "Hover on incomplete or invalid programs may show declarations or Unknown. Suggestions do not silently rewrite code."
    },
    "exercise": {
      "zh": "將 scroe 改成 score，確認檢查通過，再執行。",
      "en": "Change scroe to score, confirm the check succeeds, then run."
    },
    "solution": {
      "zh": "score = 100\nsay score",
      "en": "score = 100\nsay score"
    },
    "code": "se explain make\nse check typo.se\nse symbols app.se"
  },
  "cli-format-debug-0-8": {
    "env": "terminal",
    "goals": [
      {
        "zh": "使用格式化工具維持一致縮排。",
        "en": "Maintain consistent indentation using formatting tools."
      },
      {
        "zh": "使用單步執行及追蹤定位邏輯問題。",
        "en": "Locate logic problems with stepping and tracing."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "24.1 格式化",
          "en": "24.1 Formatting"
        },
        "body": {
          "zh": "se fmt 先解析再整理縮排及行尾；--check 僅檢查而不修改。格式化不會自動修復演算法錯誤。",
          "en": "se fmt parses then normalizes indentation and line endings; --check checks without modification. Formatting does not repair algorithms."
        }
      },
      {
        "title": {
          "zh": "24.2 除錯與追蹤",
          "en": "24.2 Debugging and tracing"
        },
        "body": {
          "zh": "se debug --break 5 main.se 在第 5 行設定中斷位置。停下後可使用 s 單步、c 繼續、locals 查區域變數、p NAME 查特定名稱、bt 查堆疊、q 離開。se trace 記錄執行敘述。",
          "en": "se debug --break 5 main.se requests a breakpoint at line 5. At a stop use s to step, c to continue, locals to inspect locals, p NAME for a variable, bt for stack, and q to quit. se trace logs executed statements."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "使用已存在且第 5 行可執行的 main.se。",
        "en": "Use an existing main.se with an executable statement on line 5."
      },
      {
        "zh": "比較每次迭代的變數值與手算結果。",
        "en": "Compare variables during each iteration with hand-computed results."
      }
    ],
    "pitfall": {
      "zh": "中斷點放在註解或空白行可能不會停在預期位置。這是本機 CLI 工具，不是瀏覽器模擬器功能。",
      "en": "A breakpoint on a comment or blank line may not stop as expected. These are local CLI tools, not browser simulator features."
    },
    "exercise": {
      "zh": "對一支累加程式設定中斷點，觀察 total 每次增加多少。",
      "en": "Set a breakpoint in a summation program and observe each update to total."
    },
    "solution": {
      "zh": "se trace main.se\nse debug --break 5 main.se",
      "en": "se trace main.se\nse debug --break 5 main.se"
    }
  },
  "cli-packages-0-8": {
    "env": "terminal",
    "goals": [
      {
        "zh": "用本機套件管理重複使用的模組。",
        "en": "Manage reusable local modules."
      },
      {
        "zh": "理解 lockfile 驗證的範圍。",
        "en": "Understand the scope of lockfile verification."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "25.1 建立專案與安裝",
          "en": "25.1 Project setup and installation"
        },
        "body": {
          "zh": "se pkg init 建立本機套件管理結構。se pkg add helper.se 接收現有本機 .se 檔；安裝後使用 use helper 匯入。",
          "en": "se pkg init sets up local package management. se pkg add helper.se takes an existing local .se file; import it with use helper after installation."
        }
      },
      {
        "title": {
          "zh": "25.2 檢查與移除",
          "en": "25.2 Verification and removal"
        },
        "body": {
          "zh": "se pkg list 列出本機套件；verify 比對已安裝模組與鎖定檔；remove 移除指定模組。此機制不是遠端簽署套件註冊表。",
          "en": "se pkg list lists packages; verify compares installed modules with the lockfile; remove deletes a named module. This is not a signed remote registry."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "先準備 helper.se 再執行 init、add。",
        "en": "Prepare helper.se before init and add."
      },
      {
        "zh": "使用 list、verify 檢查安裝狀態。",
        "en": "Use list and verify to inspect installation."
      }
    ],
    "pitfall": {
      "zh": "add 不是任意網路套件下載命令；移除前確認專案不再依賴該模組。",
      "en": "add is not an arbitrary remote download command. Confirm the project no longer needs a module before removing it."
    },
    "exercise": {
      "zh": "新增一個本機 helper.se，安裝並驗證後，在主程式用 use helper。",
      "en": "Add a local helper.se, verify installation and import it in a main program."
    },
    "solution": {
      "zh": "se pkg init\nse pkg add helper.se\nse pkg list\nse pkg verify",
      "en": "se pkg init\nse pkg add helper.se\nse pkg list\nse pkg verify"
    }
  },
  "cli-lsp-native-0-8": {
    "env": "terminal",
    "goals": [
      {
        "zh": "認識 LSP、VSIX 與 CLI 的不同責任。",
        "en": "Distinguish the LSP, VSIX and CLI roles."
      },
      {
        "zh": "理解原生建置的工具鏈要求。",
        "en": "Understand native build toolchain requirements."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "26.1 語言伺服器",
          "en": "26.1 Language server"
        },
        "body": {
          "zh": "se lsp 啟動以 Node.js stdio 通訊的語言伺服器基礎實作，提供補全、參照、重新命名、診斷等服務。VS Code 擴充套件另外提供 Hover 及透過 CLI 取得的型別資訊。",
          "en": "se lsp starts a Node.js stdio language-server foundation with completion, references, rename and diagnostics. The VS Code extension additionally provides hover and CLI-backed type information."
        }
      },
      {
        "title": {
          "zh": "26.2 Native build 邊界",
          "en": "26.2 Native build boundaries"
        },
        "body": {
          "zh": "se build 使用 C++20 工具鏈；部分複雜程式仍依賴 interpreter-backed runtime。Native build 不表示每一行都被翻譯成手寫風格 C++，也不保證加速比例。",
          "en": "se build uses a C++20 toolchain; complex programs can still rely on an interpreter-backed runtime. Native build does not imply handwritten-style translation of every line or a guaranteed speedup."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "先 se --version 確認安裝。",
        "en": "Check installation using se --version."
      },
      {
        "zh": "需要編譯時執行 se build；se lsp 是供編輯器使用的長時間通訊服務。",
        "en": "Use se build for compilation; se lsp is a long-running communication service for editors."
      }
    ],
    "pitfall": {
      "zh": "LSP 尚非完整作用域語意分析器，不能將所有提示視為型別證明；先用 se check 驗證。",
      "en": "LSP is not a complete scope-aware semantic analyzer; do not treat every suggestion as a type proof. Validate using se check."
    },
    "exercise": {
      "zh": "確認 CLI 與 VSIX 版本，再對 main.se 執行檢查與建置。",
      "en": "Verify CLI and VSIX versions, then check and build main.se."
    },
    "solution": {
      "zh": "se --version\nse check main.se\nse build main.se",
      "en": "se --version\nse check main.se\nse build main.se"
    },
    "code": "se --version\nse check main.se\nse build main.se\n# Editor integration: se lsp"
  },
  "files-paths-time": {
    "env": "native",
    "goals": [
      {
        "zh": "使用 file、path、time 模組保存與讀取資料。",
        "en": "Save and read data with file, path and time."
      },
      {
        "zh": "理解可失敗操作、路徑與時間單位。",
        "en": "Understand fallible operations, paths and time units."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "27.1 檔案讀寫",
          "en": "27.1 File I/O"
        },
        "body": {
          "zh": "file.write 建立或覆寫內容；file.append 在既有內容後追加；file.read 讀取資料。這些是可能失敗的操作，以 try 明確處理或傳遞。請在測試用資料夾操作。",
          "en": "file.write creates or replaces contents; file.append adds to existing contents; file.read loads data. These fallible operations use try for handling or propagation. Work in a scratch directory."
        }
      },
      {
        "title": {
          "zh": "27.2 路徑與計時",
          "en": "27.2 Paths and timing"
        },
        "body": {
          "zh": "path.join 組合路徑，path.exists 檢查存在。time.now 提供目前時間；time.micros 或 time.nanos 可記錄時間差。比較演算法時將檔案 I/O 與計算分開計時。",
          "en": "path.join combines path parts, and path.exists checks existence. time.now provides current time; time.micros or time.nanos measure elapsed intervals. Separate file I/O from computation when benchmarking."
        },
        "code": "use time\nstart = time.micros\nsay \"Hello\"\nfinish = time.micros\nsay (finish - start) / 1000000.0"
      }
    ],
    "walkthrough": [
      {
        "zh": "寫入 Hello，再追加一個空格和 SE。",
        "en": "Write Hello, then append a space and SE."
      },
      {
        "zh": "讀回並輸出完整文字。",
        "en": "Read back and print the complete text."
      }
    ],
    "output": {
      "zh": "Hello SE",
      "en": "Hello SE"
    },
    "pitfall": {
      "zh": "file.write 可能覆蓋原有檔案；先確認檔名與資料夾。不要把微秒當秒。",
      "en": "file.write can overwrite existing files; check filename and directory. Do not confuse microseconds with seconds."
    },
    "exercise": {
      "zh": "在新的測試目錄把三行資料寫入 practice.txt，再讀回。",
      "en": "In a scratch directory, write three lines to practice.txt and read them back."
    },
    "solution": {
      "zh": "use file\ntry file.write \"practice.txt\" \"A\\nB\\nC\"\ncontent = try file.read \"practice.txt\"\nsay content",
      "en": "use file\ntry file.write \"practice.txt\" \"A\\nB\\nC\"\ncontent = try file.read \"practice.txt\"\nsay content"
    },
    "code": "use file\ntry file.write \"se-textbook-demo.txt\" \"Hello\"\ntry file.append \"se-textbook-demo.txt\" \" SE\"\ncontent = try file.read \"se-textbook-demo.txt\"\nsay content"
  },
  "json-network": {
    "env": "native",
    "goals": [
      {
        "zh": "將 JSON 資料轉成 SE Map 或 List。",
        "en": "Convert JSON data into SE Map or List values."
      },
      {
        "zh": "理解 HTTP 請求及可能發生的錯誤。",
        "en": "Understand HTTP requests and possible failures."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "28.1 JSON 是資料格式",
          "en": "28.1 JSON as a data format"
        },
        "body": {
          "zh": "JSON object 對應 Map、array 對應 List、string 對應 Text、number 對應數值、boolean 對應 Bool、null 對應 None。內嵌 JSON 的雙引號需跳脫。",
          "en": "JSON objects correspond to Maps, arrays to Lists, strings to Text, numbers to numeric values, booleans to Bool, and null to None. Escape embedded quotes in a Text literal."
        }
      },
      {
        "title": {
          "zh": "28.2 網路請求",
          "en": "28.2 Network requests"
        },
        "body": {
          "zh": "HTTP/HTTPS 向服務端請求資料；連線失敗、伺服器錯誤和非 JSON 回應都可能發生。使用 try 處理可能失敗的操作，不應將外部回應當作可信程式碼。",
          "en": "HTTP/HTTPS requests retrieve data from servers; connection failures, server errors and non-JSON responses are possible. Use try to handle fallible operations and do not treat external responses as trusted code."
        },
        "code": "use https\ntry\n    body = https.get \"https://example.com\"\n    say body\nelse err\n    say err.message"
      }
    ],
    "walkthrough": [
      {
        "zh": "json.parse 將文字轉成 Map。",
        "en": "json.parse converts Text to a Map."
      },
      {
        "zh": "用 name 鍵取出 SE，輸出文字。",
        "en": "Look up name and print SE."
      }
    ],
    "output": {
      "zh": "SE",
      "en": "SE"
    },
    "pitfall": {
      "zh": "JSON 和 SE Map 的原始碼語法不同；不要把未驗證外部資料或 API 密鑰放進公開網站。",
      "en": "JSON and SE Map source syntax differ. Do not expose unvalidated external data or API keys in public websites."
    },
    "exercise": {
      "zh": "解析包含 score 數值 42 的 JSON 並印出 score。",
      "en": "Parse JSON containing numeric score 42 and print it."
    },
    "solution": {
      "zh": "use json\nvalue = json.parse \"{\\\"score\\\":42}\"\nsay value[\"score\"]",
      "en": "use json\nvalue = json.parse \"{\\\"score\\\":42}\"\nsay value[\"score\"]"
    },
    "code": "use json\nvalue = json.parse \"{\\\"name\\\":\\\"SE\\\"}\"\nsay value[\"name\"]"
  },
  "async-threading": {
    "env": "native",
    "goals": [
      {
        "zh": "理解任務、等待與結果。",
        "en": "Understand tasks, waiting and results."
      },
      {
        "zh": "辨認 managed worker 與 unrestricted parallelism 的差別。",
        "en": "Distinguish managed workers from unrestricted parallelism."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "29.1 非同步工作",
          "en": "29.1 Asynchronous work"
        },
        "body": {
          "zh": "將工作寫成一般 make 函式，再以 async.run 建立任務。async.await 等待結果，是可能失敗的操作；使用 try。不要假設啟動任務就表示已完成。",
          "en": "Define work as an ordinary make function, then start a task with async.run. async.await waits for a result and is fallible; use try. Starting a task does not mean it has completed."
        }
      },
      {
        "title": {
          "zh": "29.2 Worker 與共享狀態",
          "en": "29.2 Workers and shared state"
        },
        "body": {
          "zh": "threading.run 與 threading.join 是受管理的 worker API。設計時把資料透過參數傳入、結果透過回傳取得，避免依賴工作執行先後。Managed runtime 不代表任意程式都有無限制的平行能力。",
          "en": "threading.run and threading.join provide managed worker APIs. Pass data through parameters, return results, and avoid relying on execution order. Managed runtime tasks do not imply unrestricted parallel execution."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "work 接受 21 並計算兩倍。",
        "en": "work receives 21 and doubles it."
      },
      {
        "zh": "等任務完成後才使用 answer。",
        "en": "Use answer only after waiting for completion."
      }
    ],
    "output": {
      "zh": "42",
      "en": "42"
    },
    "pitfall": {
      "zh": "等待任務可能失敗；不要把這個範例當作 CPU 平行加速的證據。",
      "en": "Waiting can fail; this example does not demonstrate CPU parallel speedup."
    },
    "exercise": {
      "zh": "讓 work 回傳輸入平方，啟動任務計算 6 的平方。",
      "en": "Make work return the square and start a task for 6 squared."
    },
    "solution": {
      "zh": "use async\nmake work x:Int -> Int\n    give x * x\njob = async.run work 6\nanswer = try async.await job\nsay answer",
      "en": "use async\nmake work x:Int -> Int\n    give x * x\njob = async.run work 6\nanswer = try async.await job\nsay answer"
    },
    "code": "use async\nmake work x:Int -> Int\n    give x * 2\njob = async.run work 21\nanswer = try async.await job\nsay answer"
  },
  "web-language": {
    "env": "web",
    "goals": [
      {
        "zh": "理解元件、HTML 結構、CSS 樣式及事件。",
        "en": "Understand components, HTML structure, CSS styling and events."
      },
      {
        "zh": "使用 page 宣告路由並建置 Web 檔案。",
        "en": "Declare routes with page and build Web files."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "30.1 網頁的三個層次",
          "en": "30.1 Three layers of a web page"
        },
        "body": {
          "zh": "HTML 表達結構，CSS 表達外觀，js 區塊以 SE 語法表達瀏覽器行為。make 將三者組成可重用元件；呼叫元件可帶入資料。",
          "en": "HTML describes structure, CSS describes appearance, and js sections express browser behavior in SE. make combines these into reusable components; component calls pass data."
        }
      },
      {
        "title": {
          "zh": "30.2 元件樣式與路由",
          "en": "30.2 Component styling and routes"
        },
        "body": {
          "zh": "css 的 border_radius 會映射為 border-radius，元件樣式自動 scope。page \"/\" 表示首頁，在其縮排內呼叫元件。se web check app.se 先檢查，再用 se web build app.se dist 產生 HTML、CSS、JS、TS。",
          "en": "CSS border_radius maps to border-radius and component styles are scoped. page \"/\" declares the homepage with indented component calls. Run se web check app.se then se web build app.se dist to generate HTML, CSS, JS and TS."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "Button 的 text 參數成為按鈕文字。",
        "en": "Button's text parameter becomes the button label."
      },
      {
        "zh": "when click 定義點擊時的行為，page 呼叫元件。",
        "en": "when click defines click behavior; page invokes the component."
      }
    ],
    "output": {
      "zh": "網頁顯示 Save 按鈕。",
      "en": "A page containing a Save button."
    },
    "pitfall": {
      "zh": "Web 原始碼不是一般 se run 程式；應使用 Web Playground 或 Web CLI。直接刷新其他路由需要主機 fallback 設定。",
      "en": "Web source is not an ordinary se run program. Use Web Playground or Web CLI. Direct route refreshes require host fallback configuration."
    },
    "exercise": {
      "zh": "在首頁呼叫同一個 Button 兩次，標籤分別為 Save、Cancel。",
      "en": "Call the same Button twice on the homepage with Save and Cancel labels."
    },
    "solution": {
      "zh": "# 保留原本 Button 定義，修改 page\npage \"/\"\n    Button \"Save\"\n    Button \"Cancel\"",
      "en": "# Keep the original Button definition and replace page\npage \"/\"\n    Button \"Save\"\n    Button \"Cancel\""
    }
  },
  "webui-basics": {
    "env": "web",
    "goals": [
      {
        "zh": "不使用 use 直接呼叫 webui 元件。",
        "en": "Call built-in webui page helpers without use."
      },
      {
        "zh": "建立雙頁網站並區分元件與事件 API。",
        "en": "Build a two-page site and distinguish page helpers from event APIs."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "31.1 免匯入前端介面",
          "en": "31.1 Import-free frontend interface"
        },
        "body": {
          "zh": "SE 0.10.3 起，Web 編譯器自動提供 webui。heading、paragraph、card、input、output 等是 page 內使用的現成元件，不需要先學完整 HTML 或 CSS。",
          "en": "Since SE 0.10.3 the Web compiler provides webui automatically. heading, paragraph, card, input and output are ready-made page helpers without requiring full HTML/CSS knowledge."
        },
        "code": "page \"/\"\n    webui.heading \"My site\"\n    webui.card \"Welcome\" \"Hello SE\""
      },
      {
        "title": {
          "zh": "31.2 導覽與事件",
          "en": "31.2 Navigation and events"
        },
        "body": {
          "zh": "webui.button label route 與 webui.link label route 需要本機路由（例如 /about）；webui.text、webui.value、webui.get_json 則用於元件的 when 事件。此命名空間與後端 web、http_server 不同。",
          "en": "webui.button label route and webui.link label route require local routes such as /about. webui.text, webui.value and webui.get_json belong in component when events. This namespace differs from backend web and http_server."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "首頁顯示標題、卡片與 About 按鈕。",
        "en": "The homepage shows a heading, card and About button."
      },
      {
        "zh": "點擊按鈕切換 /about，Home 連結返回首頁。",
        "en": "Click About to navigate to /about and Home to return."
      }
    ],
    "output": {
      "zh": "兩個可切換的網頁，使用預設樣式。",
      "en": "Two navigable pages using built-in styling."
    },
    "pitfall": {
      "zh": "不需要寫 use webui。外部網址不是 webui.button 的本機路由；使用合適的 Browser API。",
      "en": "Do not write use webui. External URLs are not local routes for webui.button; use the appropriate Browser API."
    },
    "exercise": {
      "zh": "新增 /contact 頁面，首頁加入 Contact 導覽按鈕。",
      "en": "Add a /contact page and a Contact navigation button on the homepage."
    },
    "solution": {
      "zh": "page \"/\"\n    webui.heading \"Home\"\n    webui.button \"Contact\" \"/contact\"\npage \"/contact\"\n    webui.heading \"Contact\"\n    webui.link \"Home\" \"/\"",
      "en": "page \"/\"\n    webui.heading \"Home\"\n    webui.button \"Contact\" \"/contact\"\npage \"/contact\"\n    webui.heading \"Contact\"\n    webui.link \"Home\" \"/\""
    },
    "code": "page \"/\"\n    webui.heading \"Hello SE\"\n    webui.card \"Welcome\" \"No imports needed.\"\n    webui.button \"About\" \"/about\"\n\npage \"/about\"\n    webui.heading \"About\"\n    webui.link \"Home\" \"/\""
  },
  "browser-api": {
    "env": "web",
    "goals": [
      {
        "zh": "用瀏覽器事件更新畫面。",
        "en": "Update the screen through browser events."
      },
      {
        "zh": "理解 HTTP、JSON、非同步及前後端邊界。",
        "en": "Understand HTTP, JSON, async operations and frontend/backend boundaries."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "32.1 DOM 與事件",
          "en": "32.1 DOM and events"
        },
        "body": {
          "zh": "DOM 是網頁元素結構。webui.output 建立具有 id 的輸出區，webui.text \"#message\" \"Hello\" 用 CSS selector 找到元素並修改文字。js 的 when click 是按鈕點擊後的行為。",
          "en": "The DOM is the page's element tree. webui.output creates an output area with an id; webui.text \"#message\" \"Hello\" selects and updates it. when click defines button behavior."
        }
      },
      {
        "title": {
          "zh": "32.2 請求及安全",
          "en": "32.2 Requests and safety"
        },
        "body": {
          "zh": "browser.get_json 或 webui.get_json 啟動 JSON 請求，async.await 或 webui.await 等待結果；在 try / else err 內處理錯誤。公開瀏覽器不能保存伺服器秘密，API 仍需適當驗證。官網隔離預覽禁止外部網路請求。",
          "en": "browser.get_json or webui.get_json starts a JSON request; async.await or webui.await waits for it. Handle failure in try / else err. Browsers cannot keep server secrets, and APIs still need validation. The site's isolated preview blocks external network requests."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "初始 message 文字是 Ready。",
        "en": "The message initially reads Ready."
      },
      {
        "zh": "點擊 Change 按鈕後，事件將文字改成 Hello from SE。",
        "en": "Click Change to update the message to Hello from SE."
      }
    ],
    "output": {
      "zh": "點擊按鈕後，畫面顯示 Hello from SE。",
      "en": "After clicking, the page displays Hello from SE."
    },
    "pitfall": {
      "zh": "選擇器必須符合元素 id，例如 #message；不能假設瀏覽器可直接使用原生檔案或伺服器 API。",
      "en": "Match the selector to the element id, such as #message. Browser code cannot assume access to native filesystem or server APIs."
    },
    "exercise": {
      "zh": "將按鈕文字及事件輸出改為 Done，測試點擊。",
      "en": "Change the button label and event output to Done and test the click."
    },
    "solution": {
      "zh": "make Change\n    html\n        button \"Done\"\n    js\n        when click\n            webui.text \"#message\" \"Done\"\npage \"/\"\n    webui.output \"message\" \"Ready\"\n    Change",
      "en": "make Change\n    html\n        button \"Done\"\n    js\n        when click\n            webui.text \"#message\" \"Done\"\npage \"/\"\n    webui.output \"message\" \"Ready\"\n    Change"
    },
    "code": "make Change\n    html\n        button \"Change message\"\n    js\n        when click\n            webui.text \"#message\" \"Hello from SE\"\n\npage \"/\"\n    webui.output \"message\" \"Ready\"\n    Change"
  },
  "native-interop": {
    "env": "native",
    "goals": [
      {
        "zh": "理解原生函式庫橋接的用途。",
        "en": "Understand why native library bridges exist."
      },
      {
        "zh": "辨認 C ABI、參數與資源管理限制。",
        "en": "Recognize C ABI, parameter and resource-management constraints."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "33.1 FFI 概念",
          "en": "33.1 FFI concepts"
        },
        "body": {
          "zh": "FFI（外部函式介面）讓 SE 呼叫其他原生函式庫。SE 透過 C ABI 描述對接，不直接暴露任意 C++ ABI；使用者仍以 use 匯入。",
          "en": "A foreign function interface allows SE to call native libraries. SE uses C ABI descriptions rather than exposing arbitrary C++ ABI; users still import through use."
        }
      },
      {
        "title": {
          "zh": "33.2 需要的前置條件",
          "en": "33.2 Prerequisites"
        },
        "body": {
          "zh": "需要實際建置並設定對應的原生函式庫與描述檔。支援 scalar、Text、Bytes 及受管理的不透明 handle。資源生命週期與函式參數型別必須符合契約。",
          "en": "The native library and descriptor must actually be built and configured. Supported families include scalars, Text, Bytes and managed opaque handles. Lifetimes and parameter types must obey the interface contract."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "native_test 是儲存庫的示範原生模組，並非每個安裝環境都已提供。",
        "en": "native_test is a repository demonstration module, not necessarily installed everywhere."
      },
      {
        "zh": "完成該示範設定後才執行呼叫；20+22 的預期結果為 42。",
        "en": "Call it only after completing demo setup; 20+22 is expected to give 42."
      }
    ],
    "pitfall": {
      "zh": "不要在缺少函式庫時將匯入錯誤視為 SE 語法錯誤。需閱讀原生互通文件並驗證平台相容性。",
      "en": "Missing-library import errors are not necessarily SE syntax errors. Read native interop documentation and verify platform compatibility."
    },
    "exercise": {
      "zh": "列出橋接函式需要確認的三個項目：參數、回傳、資源釋放。",
      "en": "List three bridge checks: parameters, return value and resource release."
    },
    "solution": {
      "zh": "確認參數／回傳型別與 C ABI 描述一致，並依模組規定釋放 handle。",
      "en": "Match parameter and return types to the C ABI descriptor and release handles according to the module contract."
    }
  },
  "native-numeric": {
    "env": "native",
    "goals": [
      {
        "zh": "使用數值 List 和向量運算。",
        "en": "Use numeric Lists and vector operations."
      },
      {
        "zh": "了解內積與高解析度計時。",
        "en": "Understand dot products and high-resolution timing."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "34.1 向量內積",
          "en": "34.1 Vector dot product"
        },
        "body": {
          "zh": "向量內積將相同索引的元素相乘再加總。numeric.dot xs ys 是原生數值模組的操作；兩個向量需有相容長度。先將 List 存入具名變數，再呼叫可能失敗的 API。",
          "en": "A dot product multiplies corresponding vector elements and sums them. numeric.dot xs ys is a native numerical operation requiring compatible lengths. Store Lists in named variables before fallible calls."
        }
      },
      {
        "title": {
          "zh": "34.2 計時與驗證",
          "en": "34.2 Timing and validation"
        },
        "body": {
          "zh": "time.nanos 提供奈秒級數值，時間差除以 1,000,000.0 轉為毫秒。測試效能應多次執行、分離 I/O，並保持同一資料及計算工作量。",
          "en": "time.nanos supplies nanosecond values; divide an elapsed difference by 1,000,000.0 for milliseconds. Repeat benchmarks, separate I/O and hold data/workload constant."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "xs 與 ys 的內積 = 1×2 + 2×4 + 3×6。",
        "en": "The dot product is 1×2 + 2×4 + 3×6."
      },
      {
        "zh": "第一個結果為 28；耗時依機器及當次執行而變。",
        "en": "The first result is 28; elapsed time varies by machine and run."
      }
    ],
    "output": {
      "zh": "28，接著為執行耗時（毫秒）。",
      "en": "28, followed by elapsed milliseconds."
    },
    "pitfall": {
      "zh": "不要直接把時間差比較當成演算法正確性證據；需先核對數值。此章需本機 CLI。",
      "en": "Timing is not evidence of correctness. Verify numerical results first. This chapter requires the local CLI."
    },
    "exercise": {
      "zh": "改成 [1, 1, 1] 和 [3, 4, 5] 的內積，先手算。",
      "en": "Compute the dot product of [1, 1, 1] and [3, 4, 5], first by hand."
    },
    "solution": {
      "zh": "use numeric\nxs = [1, 1, 1]\nys = [3, 4, 5]\nsay try numeric.dot xs ys",
      "en": "use numeric\nxs = [1, 1, 1]\nys = [3, 4, 5]\nsay try numeric.dot xs ys"
    }
  },
  "native-ml": {
    "env": "native",
    "goals": [
      {
        "zh": "區分訓練資料、模型與預測。",
        "en": "Distinguish training data, models and predictions."
      },
      {
        "zh": "使用線性回歸建立簡單模型。",
        "en": "Fit a simple linear regression model."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "35.1 資料與模型",
          "en": "35.1 Data and model"
        },
        "body": {
          "zh": "線性回歸找出近似 y = ax+b 的關係。xs 與 ys 是成對的輸入與目標，ml.linear_regression 建立模型；ml.predict 使用已建立模型預測。",
          "en": "Linear regression fits a relationship approximating y = ax+b. xs and ys are paired inputs and targets; ml.linear_regression fits a model, and ml.predict predicts with it."
        }
      },
      {
        "title": {
          "zh": "35.2 檢驗預測",
          "en": "35.2 Evaluate predictions"
        },
        "body": {
          "zh": "範例的資料完全符合 y=2x+1，所以 x=4 的理想預測為 9。真實資料可能帶有雜訊；應保留未參與訓練的測試資料，不能用單次預測代表整體準確率。",
          "en": "The sample perfectly follows y=2x+1, so the ideal prediction at x=4 is 9. Real data may be noisy. Use held-out data rather than treating one prediction as overall accuracy."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "模型接收 [1,2,3] 與 [3,5,7]。",
        "en": "The model fits [1,2,3] to [3,5,7]."
      },
      {
        "zh": "預測 4 的對應值，理想為 9。",
        "en": "Predict the value for 4, ideally 9."
      }
    ],
    "output": {
      "zh": "約 9（浮點格式依執行結果而異）。",
      "en": "Approximately 9 (floating-point formatting may vary)."
    },
    "pitfall": {
      "zh": "輸入與目標長度要一致；不要混淆回歸與分類或假設模型對任何輸入都準確。",
      "en": "Input and target lengths must agree. Do not confuse regression with classification or assume universal accuracy."
    },
    "exercise": {
      "zh": "改用 y=3x+2 的三筆訓練資料，預測 x=4。",
      "en": "Fit three samples from y=3x+2 and predict x=4."
    },
    "solution": {
      "zh": "use ml\nxs = [1, 2, 3]\nys = [5, 8, 11]\nmodel = try ml.linear_regression xs ys\nsay try ml.predict model 4",
      "en": "use ml\nxs = [1, 2, 3]\nys = [5, 8, 11]\nmodel = try ml.linear_regression xs ys\nsay try ml.predict model 4"
    }
  },
  "native-autograd": {
    "env": "native",
    "goals": [
      {
        "zh": "理解張量、計算圖、損失及梯度。",
        "en": "Understand tensors, computation graphs, loss and gradients."
      },
      {
        "zh": "使用 autograd.backward 進行反向微分。",
        "en": "Use autograd.backward for reverse differentiation."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "36.1 張量與 Shape",
          "en": "36.1 Tensors and shapes"
        },
        "body": {
          "zh": "張量是帶維度的數值資料。dims=[1] 代表一個元素，autograd.tensor initial dims 建立參與自動微分的張量。維度乘積需符合資料量。",
          "en": "A tensor stores numerical data with dimensions. dims=[1] denotes one element; autograd.tensor initial dims creates a tensor for differentiation. The shape product must match the data size."
        }
      },
      {
        "title": {
          "zh": "36.2 反向微分",
          "en": "36.2 Reverse differentiation"
        },
        "body": {
          "zh": "tensor_multiply x x 形成 x² 的計算節點，tensor_sum 將結果變成純量損失。backward 從損失向後傳播，tensor_grad 讀取梯度。x² 在 x=3 的導數為 6；這是理解神經網路訓練的基礎，不等同已完成模型訓練。",
          "en": "tensor_multiply x x creates x²; tensor_sum reduces it to scalar loss. backward propagates gradients from loss, and tensor_grad reads them. The derivative at x=3 is 6. This is a foundation for training neural networks, not a complete training procedure."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "x 的值為 3，平方為 9。",
        "en": "x is 3 and its square is 9."
      },
      {
        "zh": "反向傳播後，數學預期梯度為 6。",
        "en": "After backward, the mathematical expected gradient is 6."
      }
    ],
    "output": {
      "zh": "梯度 6（由 API 的容器格式顯示）。",
      "en": "Gradient 6 (displayed in the API's container format)."
    },
    "pitfall": {
      "zh": "Shape 不相容會失敗；需要先 backward 才能讀取梯度，不要將梯度與損失值混為一談。",
      "en": "Incompatible shapes can fail. Run backward before reading gradients; gradients and loss values are different."
    },
    "exercise": {
      "zh": "把 initial 改為 [5]，先預測梯度再執行。",
      "en": "Change initial to [5], predict the gradient, then run."
    },
    "solution": {
      "zh": "初始值 5 時，x² 的梯度為 2×5=10。將範例的 initial 改為 [5]。",
      "en": "At x=5, the gradient of x² is 2×5=10. Set initial to [5] in the example."
    }
  },
  "native-gpu": {
    "env": "native",
    "goals": [
      {
        "zh": "理解 CPU 與 GPU 資料搬移。",
        "en": "Understand CPU/GPU data transfers."
      },
      {
        "zh": "使用矩陣乘法及釋放 GPU 資源。",
        "en": "Perform matrix multiplication and release GPU resources."
      }
    ],
    "sections": [
      {
        "title": {
          "zh": "37.1 裝置與張量",
          "en": "37.1 Devices and tensors"
        },
        "body": {
          "zh": "device.available \"metal\" 檢查 Metal 是否可用；device.open 選擇裝置。tensor.make 在主機建立張量，tensor.to 傳到裝置。Metal 已有硬體驗證，CUDA 仍待實機驗證。",
          "en": "device.available \"metal\" checks availability; device.open selects a device. tensor.make constructs a host tensor and tensor.to uploads it. Metal has hardware verification; CUDA hardware verification remains pending."
        }
      },
      {
        "title": {
          "zh": "37.2 運算與回傳",
          "en": "37.2 Computation and retrieval"
        },
        "body": {
          "zh": "tensor.gpu_matmul a a 計算矩陣乘法，tensor.from_device 將結果傳回主機，再 flatten 顯示。依模組規定釋放 GPU 資源。小資料的傳輸成本可能超過加速收益。",
          "en": "tensor.gpu_matmul a a multiplies matrices; tensor.from_device downloads the result and flatten displays it. Release GPU resources according to the module contract. Transfer overhead can outweigh acceleration for small data."
        }
      }
    ],
    "walkthrough": [
      {
        "zh": "若 Metal 可用，建立矩陣 [[1,2],[3,4]]。",
        "en": "If Metal is available, create matrix [[1,2],[3,4]]."
      },
      {
        "zh": "矩陣平方預期為 [[7,10],[15,22]]，最後釋放 a 與 c。",
        "en": "Its square is expected to be [[7,10],[15,22]], then a and c are freed."
      }
    ],
    "output": {
      "zh": "可用 Metal 裝置時，數值為 7、10、15、22；不可用則略過。",
      "en": "With Metal available, values are 7, 10, 15, 22; otherwise the block is skipped."
    },
    "pitfall": {
      "zh": "不要把此範例當成 CUDA 已驗證的證據；GPU 資料搬移、Shape、資源生命週期均需檢查。",
      "en": "This example does not establish CUDA verification. Check transfers, shapes and resource lifetimes."
    },
    "exercise": {
      "zh": "手算二階單位矩陣的平方，將 values 改成 [1,0,0,1] 驗證。",
      "en": "Square a 2×2 identity matrix by hand, then set values to [1,0,0,1] to verify."
    },
    "solution": {
      "zh": "單位矩陣乘自己仍為單位矩陣，flatten 預期為 [1,0,0,1]。",
      "en": "The identity multiplied by itself is still the identity; expected flattened result [1,0,0,1]."
    }
  }
};
