export const modulePractice = [
  {
    "id": "math-sqrt",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "平方根函式",
      "en": "Square root"
    },
    "description": {
      "zh": "輸入非負完全平方數，使用 math.sqrt 輸出平方根。",
      "en": "Use math.sqrt to print the root of a nonnegative perfect square."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nsay math.sqrt n",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "81",
        "output": "9"
      },
      {
        "input": "144",
        "output": "12"
      },
      {
        "input": "4",
        "output": "2"
      },
      {
        "input": "9",
        "output": "3"
      },
      {
        "input": "16",
        "output": "4"
      },
      {
        "input": "25",
        "output": "5"
      },
      {
        "input": "36",
        "output": "6"
      },
      {
        "input": "49",
        "output": "7"
      },
      {
        "input": "64",
        "output": "8"
      },
      {
        "input": "100",
        "output": "10"
      },
      {
        "input": "121",
        "output": "11"
      },
      {
        "input": "169",
        "output": "13"
      },
      {
        "input": "196",
        "output": "14"
      },
      {
        "input": "225",
        "output": "15"
      },
      {
        "input": "256",
        "output": "16"
      },
      {
        "input": "289",
        "output": "17"
      },
      {
        "input": "324",
        "output": "18"
      },
      {
        "input": "361",
        "output": "19"
      },
      {
        "input": "400",
        "output": "20"
      },
      {
        "input": "441",
        "output": "21"
      },
      {
        "input": "484",
        "output": "22"
      },
      {
        "input": "529",
        "output": "23"
      },
      {
        "input": "576",
        "output": "24"
      },
      {
        "input": "1000000",
        "output": "1000"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-abs",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "數學絕對值",
      "en": "Math absolute value"
    },
    "description": {
      "zh": "使用 math.abs 輸出整數絕對值。",
      "en": "Use math.abs to print absolute value."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nsay math.abs n",
    "cases": [
      {
        "input": "-10",
        "output": "10"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "5",
        "output": "5"
      },
      {
        "input": "-100",
        "output": "100"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "-2",
        "output": "2"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "-3",
        "output": "3"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "-9",
        "output": "9"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "59",
        "output": "59"
      },
      {
        "input": "60",
        "output": "60"
      },
      {
        "input": "99",
        "output": "99"
      },
      {
        "input": "100",
        "output": "100"
      },
      {
        "input": "101",
        "output": "101"
      },
      {
        "input": "499",
        "output": "499"
      },
      {
        "input": "500",
        "output": "500"
      },
      {
        "input": "999",
        "output": "999"
      },
      {
        "input": "1000",
        "output": "1000"
      },
      {
        "input": "-1000",
        "output": "1000"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-floor",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "向下取整",
      "en": "Floor"
    },
    "description": {
      "zh": "讀入有限小數 n，使用 math.floor 輸出向下取整結果。",
      "en": "Use math.floor for a finite decimal."
    },
    "input": {
      "zh": "依序讀取 n:Num（空白分隔）。",
      "en": "Read n:Num in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Num\n# Your code\n",
    "solution": "use math\nread n:Num\nsay math.floor n",
    "cases": [
      {
        "input": "1.8",
        "output": "1"
      },
      {
        "input": "-1.2",
        "output": "-2"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7.5",
        "output": "7"
      },
      {
        "input": "-1000.9",
        "output": "-1001"
      },
      {
        "input": "-10.5",
        "output": "-11"
      },
      {
        "input": "-3.9",
        "output": "-4"
      },
      {
        "input": "-2.5",
        "output": "-3"
      },
      {
        "input": "-1.999",
        "output": "-2"
      },
      {
        "input": "-1.5",
        "output": "-2"
      },
      {
        "input": "-1.01",
        "output": "-2"
      },
      {
        "input": "-1",
        "output": "-1"
      },
      {
        "input": "-0.9",
        "output": "-1"
      },
      {
        "input": "-0.5",
        "output": "-1"
      },
      {
        "input": "-0.01",
        "output": "-1"
      },
      {
        "input": "0.01",
        "output": "0"
      },
      {
        "input": "0.49",
        "output": "0"
      },
      {
        "input": "0.5",
        "output": "0"
      },
      {
        "input": "0.99",
        "output": "0"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "1.01",
        "output": "1"
      },
      {
        "input": "1.49",
        "output": "1"
      },
      {
        "input": "1.5",
        "output": "1"
      },
      {
        "input": "1.99",
        "output": "1"
      },
      {
        "input": "2.5",
        "output": "2"
      },
      {
        "input": "999.9",
        "output": "999"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-ceil",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "向上取整",
      "en": "Ceiling"
    },
    "description": {
      "zh": "使用 math.ceil 將小數向上取整。",
      "en": "Use math.ceil to round upward."
    },
    "input": {
      "zh": "依序讀取 n:Num（空白分隔）。",
      "en": "Read n:Num in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Num\n# Your code\n",
    "solution": "use math\nread n:Num\nsay math.ceil n",
    "cases": [
      {
        "input": "1.8",
        "output": "2"
      },
      {
        "input": "-1.2",
        "output": "-1"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7.5",
        "output": "8"
      },
      {
        "input": "-1000.9",
        "output": "-1000"
      },
      {
        "input": "-10.5",
        "output": "-10"
      },
      {
        "input": "-3.9",
        "output": "-3"
      },
      {
        "input": "-2.5",
        "output": "-2"
      },
      {
        "input": "-1.999",
        "output": "-1"
      },
      {
        "input": "-1.5",
        "output": "-1"
      },
      {
        "input": "-1.01",
        "output": "-1"
      },
      {
        "input": "-1",
        "output": "-1"
      },
      {
        "input": "-0.9",
        "output": "0"
      },
      {
        "input": "-0.5",
        "output": "0"
      },
      {
        "input": "-0.01",
        "output": "0"
      },
      {
        "input": "0.01",
        "output": "1"
      },
      {
        "input": "0.49",
        "output": "1"
      },
      {
        "input": "0.5",
        "output": "1"
      },
      {
        "input": "0.99",
        "output": "1"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "1.01",
        "output": "2"
      },
      {
        "input": "1.49",
        "output": "2"
      },
      {
        "input": "1.5",
        "output": "2"
      },
      {
        "input": "1.99",
        "output": "2"
      },
      {
        "input": "2.5",
        "output": "3"
      },
      {
        "input": "999.9",
        "output": "1000"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-round",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "四捨五入",
      "en": "Round"
    },
    "description": {
      "zh": "使用 math.round 四捨五入，測資為非負小數。",
      "en": "Use math.round on nonnegative decimals."
    },
    "input": {
      "zh": "依序讀取 n:Num（空白分隔）。",
      "en": "Read n:Num in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Num\n# Your code\n",
    "solution": "use math\nread n:Num\nsay math.round n",
    "cases": [
      {
        "input": "1.2",
        "output": "1"
      },
      {
        "input": "1.5",
        "output": "2"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7.9",
        "output": "8"
      },
      {
        "input": "0.01",
        "output": "0"
      },
      {
        "input": "0.49",
        "output": "0"
      },
      {
        "input": "0.5",
        "output": "1"
      },
      {
        "input": "0.99",
        "output": "1"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "1.01",
        "output": "1"
      },
      {
        "input": "1.49",
        "output": "1"
      },
      {
        "input": "1.99",
        "output": "2"
      },
      {
        "input": "2.5",
        "output": "3"
      },
      {
        "input": "999.9",
        "output": "1000"
      },
      {
        "input": "3.5",
        "output": "4"
      },
      {
        "input": "4.5",
        "output": "5"
      },
      {
        "input": "5.5",
        "output": "6"
      },
      {
        "input": "6.5",
        "output": "7"
      },
      {
        "input": "7.5",
        "output": "8"
      },
      {
        "input": "8.5",
        "output": "9"
      },
      {
        "input": "9.5",
        "output": "10"
      },
      {
        "input": "10.5",
        "output": "11"
      },
      {
        "input": "11.5",
        "output": "12"
      },
      {
        "input": "12.5",
        "output": "13"
      },
      {
        "input": "13.5",
        "output": "14"
      },
      {
        "input": "14.5",
        "output": "15"
      },
      {
        "input": "15.5",
        "output": "16"
      },
      {
        "input": "16.5",
        "output": "17"
      },
      {
        "input": "17.5",
        "output": "18"
      },
      {
        "input": "18.5",
        "output": "19"
      },
      {
        "input": "19.5",
        "output": "20"
      },
      {
        "input": "20.5",
        "output": "21"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-clamp",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "限制數值區間",
      "en": "Clamp"
    },
    "description": {
      "zh": "使用 math.clamp 將整數限制在 0..100。",
      "en": "Clamp integer into [0,100]."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nsay math.clamp n 0 100",
    "cases": [
      {
        "input": "-10",
        "output": "0"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "70",
        "output": "70"
      },
      {
        "input": "101",
        "output": "100"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "0"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "-2",
        "output": "0"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "-3",
        "output": "0"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "-9",
        "output": "0"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "59",
        "output": "59"
      },
      {
        "input": "60",
        "output": "60"
      },
      {
        "input": "99",
        "output": "99"
      },
      {
        "input": "100",
        "output": "100"
      },
      {
        "input": "499",
        "output": "100"
      },
      {
        "input": "500",
        "output": "100"
      },
      {
        "input": "999",
        "output": "100"
      },
      {
        "input": "1000",
        "output": "100"
      },
      {
        "input": "-1000",
        "output": "0"
      },
      {
        "input": "-101",
        "output": "0"
      },
      {
        "input": "-100",
        "output": "0"
      },
      {
        "input": "98",
        "output": "98"
      },
      {
        "input": "102",
        "output": "100"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-sign",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "符號函式",
      "en": "Sign function"
    },
    "description": {
      "zh": "使用 math.sign 輸出 -1、0 或 1。",
      "en": "Use math.sign to print -1, 0 or 1."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nsay math.sign n",
    "cases": [
      {
        "input": "-9",
        "output": "-1"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "30",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "-1"
      },
      {
        "input": "2",
        "output": "1"
      },
      {
        "input": "-2",
        "output": "-1"
      },
      {
        "input": "3",
        "output": "1"
      },
      {
        "input": "-3",
        "output": "-1"
      },
      {
        "input": "9",
        "output": "1"
      },
      {
        "input": "10",
        "output": "1"
      },
      {
        "input": "-10",
        "output": "-1"
      },
      {
        "input": "59",
        "output": "1"
      },
      {
        "input": "60",
        "output": "1"
      },
      {
        "input": "99",
        "output": "1"
      },
      {
        "input": "100",
        "output": "1"
      },
      {
        "input": "101",
        "output": "1"
      },
      {
        "input": "499",
        "output": "1"
      },
      {
        "input": "500",
        "output": "1"
      },
      {
        "input": "999",
        "output": "1"
      },
      {
        "input": "1000",
        "output": "1"
      },
      {
        "input": "-1000",
        "output": "-1"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-gcd",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "函式庫最大公因數",
      "en": "Library GCD"
    },
    "description": {
      "zh": "使用 math.gcd 求兩個非負整數的最大公因數（至少一個為正）。",
      "en": "Use math.gcd for nonnegative integers, not both zero."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread a:Int\nread b:Int\n# Your code\n",
    "solution": "use math\nread a:Int\nread b:Int\nsay math.gcd a b",
    "cases": [
      {
        "input": "2 3",
        "output": "1"
      },
      {
        "input": "7 4",
        "output": "1"
      },
      {
        "input": "0 5",
        "output": "5"
      },
      {
        "input": "12 10",
        "output": "2"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "1000 1000",
        "output": "1000"
      },
      {
        "input": "1000 999",
        "output": "1"
      },
      {
        "input": "3 2",
        "output": "1"
      },
      {
        "input": "7 7",
        "output": "7"
      },
      {
        "input": "9 9",
        "output": "9"
      },
      {
        "input": "1000 0",
        "output": "1000"
      },
      {
        "input": "8 4",
        "output": "4"
      },
      {
        "input": "2 1",
        "output": "1"
      },
      {
        "input": "3 3",
        "output": "3"
      },
      {
        "input": "4 1",
        "output": "1"
      },
      {
        "input": "5 5",
        "output": "5"
      },
      {
        "input": "6 1",
        "output": "1"
      },
      {
        "input": "8 1",
        "output": "1"
      },
      {
        "input": "10 1",
        "output": "1"
      },
      {
        "input": "11 11",
        "output": "11"
      },
      {
        "input": "12 1",
        "output": "1"
      },
      {
        "input": "13 13",
        "output": "13"
      },
      {
        "input": "14 1",
        "output": "1"
      },
      {
        "input": "15 15",
        "output": "15"
      },
      {
        "input": "16 1",
        "output": "1"
      },
      {
        "input": "17 17",
        "output": "17"
      },
      {
        "input": "18 1",
        "output": "1"
      },
      {
        "input": "19 19",
        "output": "19"
      },
      {
        "input": "20 1",
        "output": "1"
      },
      {
        "input": "21 21",
        "output": "21"
      },
      {
        "input": "22 1",
        "output": "1"
      },
      {
        "input": "23 23",
        "output": "23"
      },
      {
        "input": "24 1",
        "output": "1"
      },
      {
        "input": "25 25",
        "output": "25"
      },
      {
        "input": "10000 10000",
        "output": "10000"
      },
      {
        "input": "9999 10000",
        "output": "1"
      },
      {
        "input": "1 10000",
        "output": "1"
      },
      {
        "input": "10000 1",
        "output": "1"
      },
      {
        "input": "100 99",
        "output": "1"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-lcm",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "函式庫最小公倍數",
      "en": "Library LCM"
    },
    "description": {
      "zh": "兩個正整數≤100，使用 math.lcm 求最小公倍數。",
      "en": "Use math.lcm for positive integers≤100."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread a:Int\nread b:Int\n# Your code\n",
    "solution": "use math\nread a:Int\nread b:Int\nsay math.lcm a b",
    "cases": [
      {
        "input": "2 3",
        "output": "6"
      },
      {
        "input": "6 9",
        "output": "18"
      },
      {
        "input": "10 10",
        "output": "10"
      },
      {
        "input": "12 18",
        "output": "36"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "2 1",
        "output": "2"
      },
      {
        "input": "3 3",
        "output": "3"
      },
      {
        "input": "4 1",
        "output": "4"
      },
      {
        "input": "5 5",
        "output": "5"
      },
      {
        "input": "6 1",
        "output": "6"
      },
      {
        "input": "7 7",
        "output": "7"
      },
      {
        "input": "8 1",
        "output": "8"
      },
      {
        "input": "9 9",
        "output": "9"
      },
      {
        "input": "10 1",
        "output": "10"
      },
      {
        "input": "11 11",
        "output": "11"
      },
      {
        "input": "12 1",
        "output": "12"
      },
      {
        "input": "13 13",
        "output": "13"
      },
      {
        "input": "14 1",
        "output": "14"
      },
      {
        "input": "15 15",
        "output": "15"
      },
      {
        "input": "16 1",
        "output": "16"
      },
      {
        "input": "17 17",
        "output": "17"
      },
      {
        "input": "18 1",
        "output": "18"
      },
      {
        "input": "19 19",
        "output": "19"
      },
      {
        "input": "20 1",
        "output": "20"
      },
      {
        "input": "21 21",
        "output": "21"
      },
      {
        "input": "22 1",
        "output": "22"
      },
      {
        "input": "23 23",
        "output": "23"
      },
      {
        "input": "24 1",
        "output": "24"
      },
      {
        "input": "25 25",
        "output": "25"
      },
      {
        "input": "100 99",
        "output": "9900"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-factorial",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "函式庫階乘",
      "en": "Library factorial"
    },
    "description": {
      "zh": "0≤n≤10，使用 math.factorial 計算 n!。",
      "en": "Use math.factorial, 0≤n≤10."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nsay math.factorial n",
    "cases": [
      {
        "input": "0",
        "output": "1"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "5",
        "output": "120"
      },
      {
        "input": "10",
        "output": "3628800"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "3",
        "output": "6"
      },
      {
        "input": "4",
        "output": "24"
      },
      {
        "input": "6",
        "output": "720"
      },
      {
        "input": "7",
        "output": "5040"
      },
      {
        "input": "8",
        "output": "40320"
      },
      {
        "input": "9",
        "output": "362880"
      },
      {
        "input": " 0 ",
        "output": "1"
      },
      {
        "input": " 1 ",
        "output": "1"
      },
      {
        "input": " 5 ",
        "output": "120"
      },
      {
        "input": " 10 ",
        "output": "3628800"
      },
      {
        "input": " 2 ",
        "output": "2"
      },
      {
        "input": " 3 ",
        "output": "6"
      },
      {
        "input": " 4 ",
        "output": "24"
      },
      {
        "input": " 6 ",
        "output": "720"
      },
      {
        "input": " 7 ",
        "output": "5040"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-comb",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "函式庫組合數",
      "en": "Library combinations"
    },
    "description": {
      "zh": "0≤k≤n≤10，使用 math.comb 求 C(n,k)。",
      "en": "Use math.comb for C(n,k), 0≤k≤n≤10."
    },
    "input": {
      "zh": "依序讀取 n:Int、k:Int（空白分隔）。",
      "en": "Read n:Int, k:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\nread k:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nread k:Int\nsay math.comb n k",
    "cases": [
      {
        "input": "0 0",
        "output": "1"
      },
      {
        "input": "5 2",
        "output": "10"
      },
      {
        "input": "6 3",
        "output": "20"
      },
      {
        "input": "8 0",
        "output": "1"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "2 0",
        "output": "1"
      },
      {
        "input": "2 1",
        "output": "2"
      },
      {
        "input": "2 2",
        "output": "1"
      },
      {
        "input": "3 0",
        "output": "1"
      },
      {
        "input": "3 1",
        "output": "3"
      },
      {
        "input": "3 2",
        "output": "3"
      },
      {
        "input": "3 3",
        "output": "1"
      },
      {
        "input": "4 0",
        "output": "1"
      },
      {
        "input": "4 1",
        "output": "4"
      },
      {
        "input": "4 2",
        "output": "6"
      },
      {
        "input": "4 3",
        "output": "4"
      },
      {
        "input": "4 4",
        "output": "1"
      },
      {
        "input": "5 0",
        "output": "1"
      },
      {
        "input": "5 1",
        "output": "5"
      },
      {
        "input": "5 3",
        "output": "10"
      },
      {
        "input": "5 4",
        "output": "5"
      },
      {
        "input": "5 5",
        "output": "1"
      },
      {
        "input": "6 0",
        "output": "1"
      },
      {
        "input": "6 1",
        "output": "6"
      },
      {
        "input": "6 2",
        "output": "15"
      },
      {
        "input": "6 4",
        "output": "15"
      },
      {
        "input": "6 5",
        "output": "6"
      },
      {
        "input": "6 6",
        "output": "1"
      },
      {
        "input": "7 0",
        "output": "1"
      },
      {
        "input": "7 1",
        "output": "7"
      },
      {
        "input": "7 2",
        "output": "21"
      },
      {
        "input": "7 3",
        "output": "35"
      },
      {
        "input": "7 4",
        "output": "35"
      },
      {
        "input": "7 5",
        "output": "21"
      },
      {
        "input": "7 6",
        "output": "7"
      },
      {
        "input": "7 7",
        "output": "1"
      },
      {
        "input": "8 1",
        "output": "8"
      },
      {
        "input": "8 2",
        "output": "28"
      },
      {
        "input": "8 3",
        "output": "56"
      },
      {
        "input": "8 4",
        "output": "70"
      },
      {
        "input": "8 5",
        "output": "56"
      },
      {
        "input": "8 6",
        "output": "28"
      },
      {
        "input": "8 7",
        "output": "8"
      },
      {
        "input": "8 8",
        "output": "1"
      },
      {
        "input": "9 0",
        "output": "1"
      },
      {
        "input": "9 1",
        "output": "9"
      },
      {
        "input": "9 2",
        "output": "36"
      },
      {
        "input": "9 3",
        "output": "84"
      },
      {
        "input": "9 4",
        "output": "126"
      },
      {
        "input": "9 5",
        "output": "126"
      },
      {
        "input": "9 6",
        "output": "84"
      },
      {
        "input": "9 7",
        "output": "36"
      },
      {
        "input": "9 8",
        "output": "9"
      },
      {
        "input": "9 9",
        "output": "1"
      },
      {
        "input": "10 0",
        "output": "1"
      },
      {
        "input": "10 1",
        "output": "10"
      },
      {
        "input": "10 2",
        "output": "45"
      },
      {
        "input": "10 3",
        "output": "120"
      },
      {
        "input": "10 4",
        "output": "210"
      },
      {
        "input": "10 5",
        "output": "252"
      },
      {
        "input": "10 6",
        "output": "210"
      },
      {
        "input": "10 7",
        "output": "120"
      },
      {
        "input": "10 8",
        "output": "45"
      },
      {
        "input": "10 9",
        "output": "10"
      },
      {
        "input": "10 10",
        "output": "1"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "0",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 0",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-perm",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "排列數",
      "en": "Permutations"
    },
    "description": {
      "zh": "0≤k≤n≤10，使用 math.perm 求 P(n,k)。",
      "en": "Use math.perm for P(n,k)."
    },
    "input": {
      "zh": "依序讀取 n:Int、k:Int（空白分隔）。",
      "en": "Read n:Int, k:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\nread k:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nread k:Int\nsay math.perm n k",
    "cases": [
      {
        "input": "0 0",
        "output": "1"
      },
      {
        "input": "5 2",
        "output": "20"
      },
      {
        "input": "6 3",
        "output": "120"
      },
      {
        "input": "8 0",
        "output": "1"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "2 0",
        "output": "1"
      },
      {
        "input": "2 1",
        "output": "2"
      },
      {
        "input": "2 2",
        "output": "2"
      },
      {
        "input": "3 0",
        "output": "1"
      },
      {
        "input": "3 1",
        "output": "3"
      },
      {
        "input": "3 2",
        "output": "6"
      },
      {
        "input": "3 3",
        "output": "6"
      },
      {
        "input": "4 0",
        "output": "1"
      },
      {
        "input": "4 1",
        "output": "4"
      },
      {
        "input": "4 2",
        "output": "12"
      },
      {
        "input": "4 3",
        "output": "24"
      },
      {
        "input": "4 4",
        "output": "24"
      },
      {
        "input": "5 0",
        "output": "1"
      },
      {
        "input": "5 1",
        "output": "5"
      },
      {
        "input": "5 3",
        "output": "60"
      },
      {
        "input": "5 4",
        "output": "120"
      },
      {
        "input": "5 5",
        "output": "120"
      },
      {
        "input": "6 0",
        "output": "1"
      },
      {
        "input": "6 1",
        "output": "6"
      },
      {
        "input": "6 2",
        "output": "30"
      },
      {
        "input": "6 4",
        "output": "360"
      },
      {
        "input": "6 5",
        "output": "720"
      },
      {
        "input": "6 6",
        "output": "720"
      },
      {
        "input": "7 0",
        "output": "1"
      },
      {
        "input": "7 1",
        "output": "7"
      },
      {
        "input": "7 2",
        "output": "42"
      },
      {
        "input": "7 3",
        "output": "210"
      },
      {
        "input": "7 4",
        "output": "840"
      },
      {
        "input": "7 5",
        "output": "2520"
      },
      {
        "input": "7 6",
        "output": "5040"
      },
      {
        "input": "7 7",
        "output": "5040"
      },
      {
        "input": "8 1",
        "output": "8"
      },
      {
        "input": "8 2",
        "output": "56"
      },
      {
        "input": "8 3",
        "output": "336"
      },
      {
        "input": "8 4",
        "output": "1680"
      },
      {
        "input": "8 5",
        "output": "6720"
      },
      {
        "input": "8 6",
        "output": "20160"
      },
      {
        "input": "8 7",
        "output": "40320"
      },
      {
        "input": "8 8",
        "output": "40320"
      },
      {
        "input": "9 0",
        "output": "1"
      },
      {
        "input": "9 1",
        "output": "9"
      },
      {
        "input": "9 2",
        "output": "72"
      },
      {
        "input": "9 3",
        "output": "504"
      },
      {
        "input": "9 4",
        "output": "3024"
      },
      {
        "input": "9 5",
        "output": "15120"
      },
      {
        "input": "9 6",
        "output": "60480"
      },
      {
        "input": "9 7",
        "output": "181440"
      },
      {
        "input": "9 8",
        "output": "362880"
      },
      {
        "input": "9 9",
        "output": "362880"
      },
      {
        "input": "10 0",
        "output": "1"
      },
      {
        "input": "10 1",
        "output": "10"
      },
      {
        "input": "10 2",
        "output": "90"
      },
      {
        "input": "10 3",
        "output": "720"
      },
      {
        "input": "10 4",
        "output": "5040"
      },
      {
        "input": "10 5",
        "output": "30240"
      },
      {
        "input": "10 6",
        "output": "151200"
      },
      {
        "input": "10 7",
        "output": "604800"
      },
      {
        "input": "10 8",
        "output": "1814400"
      },
      {
        "input": "10 9",
        "output": "3628800"
      },
      {
        "input": "10 10",
        "output": "3628800"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "0",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 0",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-hypot",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "畢氏定理距離",
      "en": "Hypotenuse"
    },
    "description": {
      "zh": "輸入非負整數直角邊，測資保證斜邊為整數，使用 math.hypot。",
      "en": "Use math.hypot; inputs guarantee an integer hypotenuse."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread a:Int\nread b:Int\n# Your code\n",
    "solution": "use math\nread a:Int\nread b:Int\nsay math.hypot a b",
    "cases": [
      {
        "input": "3 4",
        "output": "5"
      },
      {
        "input": "5 12",
        "output": "13"
      },
      {
        "input": "0 7",
        "output": "7"
      },
      {
        "input": "8 15",
        "output": "17"
      },
      {
        "input": "4 3",
        "output": "5"
      },
      {
        "input": "6 8",
        "output": "10"
      },
      {
        "input": "8 6",
        "output": "10"
      },
      {
        "input": "9 12",
        "output": "15"
      },
      {
        "input": "12 9",
        "output": "15"
      },
      {
        "input": "12 16",
        "output": "20"
      },
      {
        "input": "16 12",
        "output": "20"
      },
      {
        "input": "15 20",
        "output": "25"
      },
      {
        "input": "20 15",
        "output": "25"
      },
      {
        "input": "18 24",
        "output": "30"
      },
      {
        "input": "24 18",
        "output": "30"
      },
      {
        "input": "21 28",
        "output": "35"
      },
      {
        "input": "28 21",
        "output": "35"
      },
      {
        "input": "24 32",
        "output": "40"
      },
      {
        "input": "32 24",
        "output": "40"
      },
      {
        "input": "27 36",
        "output": "45"
      },
      {
        "input": "36 27",
        "output": "45"
      },
      {
        "input": "30 40",
        "output": "50"
      },
      {
        "input": "40 30",
        "output": "50"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "0 100",
        "output": "100"
      },
      {
        "input": "100 0",
        "output": "100"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-lerp",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "線性插值",
      "en": "Linear interpolation"
    },
    "description": {
      "zh": "輸入兩個偶數 a,b，使用 math.lerp 求 t=0.5 時的中點。",
      "en": "Use math.lerp at t=0.5 for two even integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread a:Int\nread b:Int\n# Your code\n",
    "solution": "use math\nread a:Int\nread b:Int\nsay math.lerp a b 0.5",
    "cases": [
      {
        "input": "2 4",
        "output": "3"
      },
      {
        "input": "-8 4",
        "output": "-2"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "10 20",
        "output": "15"
      },
      {
        "input": "0 2",
        "output": "1"
      },
      {
        "input": "2 0",
        "output": "1"
      },
      {
        "input": "2 2",
        "output": "2"
      },
      {
        "input": "-2 -2",
        "output": "-2"
      },
      {
        "input": "-2 2",
        "output": "0"
      },
      {
        "input": "2 -2",
        "output": "0"
      },
      {
        "input": "2000 2000",
        "output": "2000"
      },
      {
        "input": "-2000 -2000",
        "output": "-2000"
      },
      {
        "input": "-2000 2000",
        "output": "0"
      },
      {
        "input": "2000 -2000",
        "output": "0"
      },
      {
        "input": "1998 2000",
        "output": "1999"
      },
      {
        "input": "2000 1998",
        "output": "1999"
      },
      {
        "input": "4 6",
        "output": "5"
      },
      {
        "input": "6 4",
        "output": "5"
      },
      {
        "input": "14 14",
        "output": "14"
      },
      {
        "input": "18 -18",
        "output": "0"
      },
      {
        "input": "-18 18",
        "output": "0"
      },
      {
        "input": "0 -2000",
        "output": "-1000"
      },
      {
        "input": "-2000 0",
        "output": "-1000"
      },
      {
        "input": "2000 0",
        "output": "1000"
      },
      {
        "input": "0 2000",
        "output": "1000"
      },
      {
        "input": "8 16",
        "output": "12"
      },
      {
        "input": "16 8",
        "output": "12"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-pow",
    "category": "math-library",
    "level": 3,
    "title": {
      "zh": "函式庫次方",
      "en": "Library power"
    },
    "description": {
      "zh": "輸入 0≤a≤5、1≤b≤5，使用 math.pow 求次方。",
      "en": "Use math.pow for small nonnegative base and positive exponent."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread a:Int\nread b:Int\n# Your code\n",
    "solution": "use math\nread a:Int\nread b:Int\nsay math.pow a b",
    "cases": [
      {
        "input": "2 3",
        "output": "8"
      },
      {
        "input": "3 4",
        "output": "81"
      },
      {
        "input": "0 5",
        "output": "0"
      },
      {
        "input": "5 1",
        "output": "5"
      },
      {
        "input": "0 1",
        "output": "0"
      },
      {
        "input": "0 2",
        "output": "0"
      },
      {
        "input": "0 3",
        "output": "0"
      },
      {
        "input": "0 4",
        "output": "0"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "1 2",
        "output": "1"
      },
      {
        "input": "1 3",
        "output": "1"
      },
      {
        "input": "1 4",
        "output": "1"
      },
      {
        "input": "1 5",
        "output": "1"
      },
      {
        "input": "2 1",
        "output": "2"
      },
      {
        "input": "2 2",
        "output": "4"
      },
      {
        "input": "2 4",
        "output": "16"
      },
      {
        "input": "2 5",
        "output": "32"
      },
      {
        "input": "3 1",
        "output": "3"
      },
      {
        "input": "3 2",
        "output": "9"
      },
      {
        "input": "3 3",
        "output": "27"
      },
      {
        "input": "3 5",
        "output": "243"
      },
      {
        "input": "4 1",
        "output": "4"
      },
      {
        "input": "4 2",
        "output": "16"
      },
      {
        "input": "4 3",
        "output": "64"
      },
      {
        "input": "4 4",
        "output": "256"
      },
      {
        "input": "4 5",
        "output": "1024"
      },
      {
        "input": "5 2",
        "output": "25"
      },
      {
        "input": "5 3",
        "output": "125"
      },
      {
        "input": "5 4",
        "output": "625"
      },
      {
        "input": "5 5",
        "output": "3125"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "stats-mean",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "三數平均數",
      "en": "Arithmetic mean"
    },
    "description": {
      "zh": "使用 statistics.mean 計算三整數平均，測資總和可被 3 整除。",
      "en": "Use statistics.mean for three integers whose sum is divisible by 3."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use statistics\nread a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "use statistics\nread a:Int\nread b:Int\nread c:Int\nvalues = [a, b, c]\nsay statistics.mean values",
    "cases": [
      {
        "input": "1 2 3",
        "output": "2"
      },
      {
        "input": "-3 0 3",
        "output": "0"
      },
      {
        "input": "9 9 9",
        "output": "9"
      },
      {
        "input": "10 20 30",
        "output": "20"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "0 3 3",
        "output": "2"
      },
      {
        "input": "3 0 -3",
        "output": "0"
      },
      {
        "input": "3 3 6",
        "output": "4"
      },
      {
        "input": "-3 -3 -6",
        "output": "-4"
      },
      {
        "input": "-3 3 9",
        "output": "3"
      },
      {
        "input": "3 -3 -9",
        "output": "-3"
      },
      {
        "input": "3000 3000 27",
        "output": "2009"
      },
      {
        "input": "-3000 -3000 -27",
        "output": "-2009"
      },
      {
        "input": "-3000 3000 30",
        "output": "10"
      },
      {
        "input": "3000 -3000 -30",
        "output": "-10"
      },
      {
        "input": "2997 3000 177",
        "output": "2058"
      },
      {
        "input": "3000 2997 180",
        "output": "2059"
      },
      {
        "input": "6 9 297",
        "output": "104"
      },
      {
        "input": "9 6 300",
        "output": "105"
      },
      {
        "input": "21 21 303",
        "output": "115"
      },
      {
        "input": "27 -27 1497",
        "output": "499"
      },
      {
        "input": "-27 27 1500",
        "output": "500"
      },
      {
        "input": "0 -3000 2997",
        "output": "-1"
      },
      {
        "input": "-3000 0 3000",
        "output": "0"
      },
      {
        "input": "3000 0 -3000",
        "output": "0"
      },
      {
        "input": "0 3000 0",
        "output": "1000"
      },
      {
        "input": "12 24 3",
        "output": "13"
      },
      {
        "input": "24 12 -3",
        "output": "11"
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "1 2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 2 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "stats-median",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "三數中位數",
      "en": "Median"
    },
    "description": {
      "zh": "使用 statistics.median 求三整數中位數。",
      "en": "Use statistics.median on three integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use statistics\nread a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "use statistics\nread a:Int\nread b:Int\nread c:Int\nvalues = [a, b, c]\nsay statistics.median values",
    "cases": [
      {
        "input": "1 3 2",
        "output": "2"
      },
      {
        "input": "-8 -2 -5",
        "output": "-5"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "20 10 30",
        "output": "20"
      },
      {
        "input": "0 1 1",
        "output": "1"
      },
      {
        "input": "1 0 -1",
        "output": "0"
      },
      {
        "input": "1 1 2",
        "output": "1"
      },
      {
        "input": "-1 -1 -2",
        "output": "-1"
      },
      {
        "input": "-1 1 3",
        "output": "1"
      },
      {
        "input": "1 -1 -3",
        "output": "-1"
      },
      {
        "input": "1000 1000 9",
        "output": "1000"
      },
      {
        "input": "-1000 -1000 -9",
        "output": "-1000"
      },
      {
        "input": "-1000 1000 10",
        "output": "10"
      },
      {
        "input": "1000 -1000 -10",
        "output": "-10"
      },
      {
        "input": "999 1000 59",
        "output": "999"
      },
      {
        "input": "1000 999 60",
        "output": "999"
      },
      {
        "input": "2 3 99",
        "output": "3"
      },
      {
        "input": "3 2 100",
        "output": "3"
      },
      {
        "input": "7 7 101",
        "output": "7"
      },
      {
        "input": "9 -9 499",
        "output": "9"
      },
      {
        "input": "-9 9 500",
        "output": "9"
      },
      {
        "input": "0 -1000 999",
        "output": "0"
      },
      {
        "input": "-1000 0 1000",
        "output": "0"
      },
      {
        "input": "1000 0 -1000",
        "output": "0"
      },
      {
        "input": "0 1000 0",
        "output": "0"
      },
      {
        "input": "4 8 1",
        "output": "4"
      },
      {
        "input": "8 4 -1",
        "output": "4"
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "1 3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3 2",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "stats-variance",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "樣本變異數",
      "en": "Sample variance"
    },
    "description": {
      "zh": "輸入等差三整數（公差為整數），使用 statistics.variance 求樣本變異數。",
      "en": "Use statistics.variance for three arithmetic-progression values."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use statistics\nread a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "use statistics\nread a:Int\nread b:Int\nread c:Int\nvalues = [a, b, c]\nsay statistics.variance values",
    "cases": [
      {
        "input": "1 2 3",
        "output": "1"
      },
      {
        "input": "-2 0 2",
        "output": "4"
      },
      {
        "input": "4 4 4",
        "output": "0"
      },
      {
        "input": "10 20 30",
        "output": "100"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "-1 1 3",
        "output": "4"
      },
      {
        "input": "2 5 8",
        "output": "9"
      },
      {
        "input": "-2 2 6",
        "output": "16"
      },
      {
        "input": "3 8 13",
        "output": "25"
      },
      {
        "input": "-3 3 9",
        "output": "36"
      },
      {
        "input": "9 16 23",
        "output": "49"
      },
      {
        "input": "-9 -1 7",
        "output": "64"
      },
      {
        "input": "10 19 28",
        "output": "81"
      },
      {
        "input": "-10 0 10",
        "output": "100"
      },
      {
        "input": "59 70 81",
        "output": "121"
      },
      {
        "input": "60 72 84",
        "output": "144"
      },
      {
        "input": "99 112 125",
        "output": "169"
      },
      {
        "input": "100 114 128",
        "output": "196"
      },
      {
        "input": "101 116 131",
        "output": "225"
      },
      {
        "input": "499 515 531",
        "output": "256"
      },
      {
        "input": "500 517 534",
        "output": "289"
      },
      {
        "input": "999 1017 1035",
        "output": "324"
      },
      {
        "input": "1000 1019 1038",
        "output": "361"
      },
      {
        "input": "-1000 -980 -960",
        "output": "400"
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "1 2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 2 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "stats-stdev",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "樣本標準差",
      "en": "Sample standard deviation"
    },
    "description": {
      "zh": "輸入遞增或相等的等差三整數，使用 statistics.stdev 求樣本標準差。",
      "en": "Use statistics.stdev for three nondecreasing arithmetic-progression values."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use statistics\nread a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "use statistics\nread a:Int\nread b:Int\nread c:Int\nvalues = [a, b, c]\nsay statistics.stdev values",
    "cases": [
      {
        "input": "1 2 3",
        "output": "1"
      },
      {
        "input": "-2 0 2",
        "output": "2"
      },
      {
        "input": "4 4 4",
        "output": "0"
      },
      {
        "input": "10 20 30",
        "output": "10"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "-1 1 3",
        "output": "2"
      },
      {
        "input": "2 5 8",
        "output": "3"
      },
      {
        "input": "-2 2 6",
        "output": "4"
      },
      {
        "input": "3 8 13",
        "output": "5"
      },
      {
        "input": "-3 3 9",
        "output": "6"
      },
      {
        "input": "9 16 23",
        "output": "7"
      },
      {
        "input": "-9 -1 7",
        "output": "8"
      },
      {
        "input": "10 19 28",
        "output": "9"
      },
      {
        "input": "-10 0 10",
        "output": "10"
      },
      {
        "input": "59 70 81",
        "output": "11"
      },
      {
        "input": "60 72 84",
        "output": "12"
      },
      {
        "input": "99 112 125",
        "output": "13"
      },
      {
        "input": "100 114 128",
        "output": "14"
      },
      {
        "input": "101 116 131",
        "output": "15"
      },
      {
        "input": "499 515 531",
        "output": "16"
      },
      {
        "input": "500 517 534",
        "output": "17"
      },
      {
        "input": "999 1017 1035",
        "output": "18"
      },
      {
        "input": "1000 1019 1038",
        "output": "19"
      },
      {
        "input": "-1000 -980 -960",
        "output": "20"
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "1 2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 2 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "math-log2",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "二的冪次指數",
      "en": "Base-2 logarithm"
    },
    "description": {
      "zh": "輸入正的 2 的冪，使用 math.log2 求指數。",
      "en": "Use math.log2 on positive powers of two."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use math\nread n:Int\n# Your code\n",
    "solution": "use math\nread n:Int\nsay math.log2 n",
    "cases": [
      {
        "input": "1",
        "output": "0"
      },
      {
        "input": "2",
        "output": "1"
      },
      {
        "input": "32",
        "output": "5"
      },
      {
        "input": "1024",
        "output": "10"
      },
      {
        "input": "4",
        "output": "2"
      },
      {
        "input": "8",
        "output": "3"
      },
      {
        "input": "16",
        "output": "4"
      },
      {
        "input": "64",
        "output": "6"
      },
      {
        "input": "128",
        "output": "7"
      },
      {
        "input": "256",
        "output": "8"
      },
      {
        "input": "512",
        "output": "9"
      },
      {
        "input": "2048",
        "output": "11"
      },
      {
        "input": "4096",
        "output": "12"
      },
      {
        "input": "8192",
        "output": "13"
      },
      {
        "input": "16384",
        "output": "14"
      },
      {
        "input": "32768",
        "output": "15"
      },
      {
        "input": "65536",
        "output": "16"
      },
      {
        "input": "131072",
        "output": "17"
      },
      {
        "input": "262144",
        "output": "18"
      },
      {
        "input": "524288",
        "output": "19"
      },
      {
        "input": "1048576",
        "output": "20"
      },
      {
        "input": "2097152",
        "output": "21"
      },
      {
        "input": "4194304",
        "output": "22"
      },
      {
        "input": "8388608",
        "output": "23"
      },
      {
        "input": "16777216",
        "output": "24"
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "text-contains",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "子字串搜尋",
      "en": "Substring search"
    },
    "description": {
      "zh": "輸入兩個不含空白的 ASCII 字串，使用 text.contains 判斷 a 是否包含 b，輸出 Bool。",
      "en": "Use text.contains to test if ASCII token a contains b."
    },
    "input": {
      "zh": "依序讀取 a:Text、b:Text（空白分隔）。",
      "en": "Read a:Text, b:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread a:Text\nread b:Text\n# Your code\n",
    "solution": "use text\nread a:Text\nread b:Text\nsay text.contains a b",
    "cases": [
      {
        "input": "hello ell",
        "output": "true"
      },
      {
        "input": "SE se",
        "output": "false"
      },
      {
        "input": "abc abc",
        "output": "true"
      },
      {
        "input": "a b",
        "output": "false"
      },
      {
        "input": "a se",
        "output": "false"
      },
      {
        "input": "A 0",
        "output": "false"
      },
      {
        "input": "SE 123",
        "output": "false"
      },
      {
        "input": "se abc",
        "output": "false"
      },
      {
        "input": "0 banana",
        "output": "false"
      },
      {
        "input": "123 aaa",
        "output": "false"
      },
      {
        "input": "abc xyz",
        "output": "false"
      },
      {
        "input": "banana aAa",
        "output": "false"
      },
      {
        "input": "aaa a-b",
        "output": "false"
      },
      {
        "input": "xyz a_b",
        "output": "false"
      },
      {
        "input": "aAa a.b",
        "output": "false"
      },
      {
        "input": "a-b Z",
        "output": "false"
      },
      {
        "input": "a_b xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "false"
      },
      {
        "input": "a.b aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "false"
      },
      {
        "input": "Z !",
        "output": "false"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ~",
        "output": "false"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa SE2026",
        "output": "false"
      },
      {
        "input": "! se2026",
        "output": "false"
      },
      {
        "input": "~ hello",
        "output": "false"
      },
      {
        "input": "SE2026 a",
        "output": "false"
      },
      {
        "input": "se2026 A",
        "output": "false"
      },
      {
        "input": "hello SE",
        "output": "false"
      },
      {
        "input": "a a",
        "output": "true"
      },
      {
        "input": "A A",
        "output": "true"
      },
      {
        "input": "SE SE",
        "output": "true"
      },
      {
        "input": "se se",
        "output": "true"
      },
      {
        "input": "0 0",
        "output": "true"
      },
      {
        "input": "123 123",
        "output": "true"
      },
      {
        "input": "banana banana",
        "output": "true"
      },
      {
        "input": "aaa aaa",
        "output": "true"
      },
      {
        "input": "xyz xyz",
        "output": "true"
      },
      {
        "input": "aAa aAa",
        "output": "true"
      },
      {
        "input": "a-b a-b",
        "output": "true"
      },
      {
        "input": "a_b a_b",
        "output": "true"
      },
      {
        "input": "a.b a.b",
        "output": "true"
      },
      {
        "input": "Z Z",
        "output": "true"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "true"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "true"
      },
      {
        "input": "! !",
        "output": "true"
      },
      {
        "input": "~ ~",
        "output": "true"
      },
      {
        "input": "SE2026 SE2026",
        "output": "true"
      },
      {
        "input": "se2026 se2026",
        "output": "true"
      },
      {
        "input": "hello hello",
        "output": "true"
      },
      {
        "input": "abc b",
        "output": "true"
      },
      {
        "input": "abc ab",
        "output": "true"
      },
      {
        "input": "abc bc",
        "output": "true"
      },
      {
        "input": "aaa aa",
        "output": "true"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "hello",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      }
    ]
  },
  {
    "id": "text-starts",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "字首比對",
      "en": "Prefix test"
    },
    "description": {
      "zh": "使用 text.starts 判斷 a 是否以 b 開頭，輸出 Bool。",
      "en": "Use text.starts to test whether a begins with b."
    },
    "input": {
      "zh": "依序讀取 a:Text、b:Text（空白分隔）。",
      "en": "Read a:Text, b:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread a:Text\nread b:Text\n# Your code\n",
    "solution": "use text\nread a:Text\nread b:Text\nsay text.starts a b",
    "cases": [
      {
        "input": "hello he",
        "output": "true"
      },
      {
        "input": "hello lo",
        "output": "false"
      },
      {
        "input": "SE SE",
        "output": "true"
      },
      {
        "input": "abc A",
        "output": "false"
      },
      {
        "input": "a se",
        "output": "false"
      },
      {
        "input": "A 0",
        "output": "false"
      },
      {
        "input": "SE 123",
        "output": "false"
      },
      {
        "input": "se abc",
        "output": "false"
      },
      {
        "input": "0 banana",
        "output": "false"
      },
      {
        "input": "123 aaa",
        "output": "false"
      },
      {
        "input": "abc xyz",
        "output": "false"
      },
      {
        "input": "banana aAa",
        "output": "false"
      },
      {
        "input": "aaa a-b",
        "output": "false"
      },
      {
        "input": "xyz a_b",
        "output": "false"
      },
      {
        "input": "aAa a.b",
        "output": "false"
      },
      {
        "input": "a-b Z",
        "output": "false"
      },
      {
        "input": "a_b xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "false"
      },
      {
        "input": "a.b aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "false"
      },
      {
        "input": "Z !",
        "output": "false"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ~",
        "output": "false"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa SE2026",
        "output": "false"
      },
      {
        "input": "! se2026",
        "output": "false"
      },
      {
        "input": "~ hello",
        "output": "false"
      },
      {
        "input": "SE2026 a",
        "output": "false"
      },
      {
        "input": "se2026 A",
        "output": "false"
      },
      {
        "input": "hello SE",
        "output": "false"
      },
      {
        "input": "a a",
        "output": "true"
      },
      {
        "input": "A A",
        "output": "true"
      },
      {
        "input": "se se",
        "output": "true"
      },
      {
        "input": "0 0",
        "output": "true"
      },
      {
        "input": "123 123",
        "output": "true"
      },
      {
        "input": "abc abc",
        "output": "true"
      },
      {
        "input": "banana banana",
        "output": "true"
      },
      {
        "input": "aaa aaa",
        "output": "true"
      },
      {
        "input": "xyz xyz",
        "output": "true"
      },
      {
        "input": "aAa aAa",
        "output": "true"
      },
      {
        "input": "a-b a-b",
        "output": "true"
      },
      {
        "input": "a_b a_b",
        "output": "true"
      },
      {
        "input": "a.b a.b",
        "output": "true"
      },
      {
        "input": "Z Z",
        "output": "true"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "true"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "true"
      },
      {
        "input": "! !",
        "output": "true"
      },
      {
        "input": "~ ~",
        "output": "true"
      },
      {
        "input": "SE2026 SE2026",
        "output": "true"
      },
      {
        "input": "se2026 se2026",
        "output": "true"
      },
      {
        "input": "hello hello",
        "output": "true"
      },
      {
        "input": "abc b",
        "output": "false"
      },
      {
        "input": "abc ab",
        "output": "true"
      },
      {
        "input": "abc bc",
        "output": "false"
      },
      {
        "input": "aaa aa",
        "output": "true"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "hello",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      }
    ]
  },
  {
    "id": "text-ends",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "字尾比對",
      "en": "Suffix test"
    },
    "description": {
      "zh": "使用 text.ends 判斷 a 是否以 b 結尾，輸出 Bool。",
      "en": "Use text.ends to test whether a ends with b."
    },
    "input": {
      "zh": "依序讀取 a:Text、b:Text（空白分隔）。",
      "en": "Read a:Text, b:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread a:Text\nread b:Text\n# Your code\n",
    "solution": "use text\nread a:Text\nread b:Text\nsay text.ends a b",
    "cases": [
      {
        "input": "hello lo",
        "output": "true"
      },
      {
        "input": "hello he",
        "output": "false"
      },
      {
        "input": "SE SE",
        "output": "true"
      },
      {
        "input": "a b",
        "output": "false"
      },
      {
        "input": "a se",
        "output": "false"
      },
      {
        "input": "A 0",
        "output": "false"
      },
      {
        "input": "SE 123",
        "output": "false"
      },
      {
        "input": "se abc",
        "output": "false"
      },
      {
        "input": "0 banana",
        "output": "false"
      },
      {
        "input": "123 aaa",
        "output": "false"
      },
      {
        "input": "abc xyz",
        "output": "false"
      },
      {
        "input": "banana aAa",
        "output": "false"
      },
      {
        "input": "aaa a-b",
        "output": "false"
      },
      {
        "input": "xyz a_b",
        "output": "false"
      },
      {
        "input": "aAa a.b",
        "output": "false"
      },
      {
        "input": "a-b Z",
        "output": "false"
      },
      {
        "input": "a_b xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "false"
      },
      {
        "input": "a.b aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "false"
      },
      {
        "input": "Z !",
        "output": "false"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ~",
        "output": "false"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa SE2026",
        "output": "false"
      },
      {
        "input": "! se2026",
        "output": "false"
      },
      {
        "input": "~ hello",
        "output": "false"
      },
      {
        "input": "SE2026 a",
        "output": "false"
      },
      {
        "input": "se2026 A",
        "output": "false"
      },
      {
        "input": "hello SE",
        "output": "false"
      },
      {
        "input": "a a",
        "output": "true"
      },
      {
        "input": "A A",
        "output": "true"
      },
      {
        "input": "se se",
        "output": "true"
      },
      {
        "input": "0 0",
        "output": "true"
      },
      {
        "input": "123 123",
        "output": "true"
      },
      {
        "input": "abc abc",
        "output": "true"
      },
      {
        "input": "banana banana",
        "output": "true"
      },
      {
        "input": "aaa aaa",
        "output": "true"
      },
      {
        "input": "xyz xyz",
        "output": "true"
      },
      {
        "input": "aAa aAa",
        "output": "true"
      },
      {
        "input": "a-b a-b",
        "output": "true"
      },
      {
        "input": "a_b a_b",
        "output": "true"
      },
      {
        "input": "a.b a.b",
        "output": "true"
      },
      {
        "input": "Z Z",
        "output": "true"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "true"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "true"
      },
      {
        "input": "! !",
        "output": "true"
      },
      {
        "input": "~ ~",
        "output": "true"
      },
      {
        "input": "SE2026 SE2026",
        "output": "true"
      },
      {
        "input": "se2026 se2026",
        "output": "true"
      },
      {
        "input": "hello hello",
        "output": "true"
      },
      {
        "input": "abc b",
        "output": "false"
      },
      {
        "input": "abc ab",
        "output": "false"
      },
      {
        "input": "abc bc",
        "output": "true"
      },
      {
        "input": "aaa aa",
        "output": "true"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "hello",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      }
    ]
  },
  {
    "id": "text-repeat",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "文字重複",
      "en": "Repeat text"
    },
    "description": {
      "zh": "讀入 ASCII 字詞及 1≤n≤5，使用 text.repeat 將字詞重複 n 次。",
      "en": "Use text.repeat to repeat an ASCII token n times, 1≤n≤5."
    },
    "input": {
      "zh": "依序讀取 word:Text、n:Int（空白分隔）。",
      "en": "Read word:Text, n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread word:Text\nread n:Int\n# Your code\n",
    "solution": "use text\nread word:Text\nread n:Int\nsay text.repeat word n",
    "cases": [
      {
        "input": "ab 2",
        "output": "abab"
      },
      {
        "input": "SE 3",
        "output": "SESESE"
      },
      {
        "input": "x 1",
        "output": "x"
      },
      {
        "input": "Z 5",
        "output": "ZZZZZ"
      },
      {
        "input": "a 1",
        "output": "a"
      },
      {
        "input": "A 2",
        "output": "AA"
      },
      {
        "input": "se 4",
        "output": "sesesese"
      },
      {
        "input": "0 5",
        "output": "00000"
      },
      {
        "input": "123 1",
        "output": "123"
      },
      {
        "input": "abc 2",
        "output": "abcabc"
      },
      {
        "input": "banana 3",
        "output": "bananabananabanana"
      },
      {
        "input": "aaa 4",
        "output": "aaaaaaaaaaaa"
      },
      {
        "input": "xyz 5",
        "output": "xyzxyzxyzxyzxyz"
      },
      {
        "input": "aAa 1",
        "output": "aAa"
      },
      {
        "input": "a-b 2",
        "output": "a-ba-b"
      },
      {
        "input": "a_b 3",
        "output": "a_ba_ba_b"
      },
      {
        "input": "a.b 4",
        "output": "a.ba.ba.ba.b"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx 1",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa 2",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "! 3",
        "output": "!!!"
      },
      {
        "input": "~ 4",
        "output": "~~~~"
      },
      {
        "input": "SE2026 5",
        "output": "SE2026SE2026SE2026SE2026SE2026"
      },
      {
        "input": "se2026 1",
        "output": "se2026"
      },
      {
        "input": "hello 2",
        "output": "hellohello"
      },
      {
        "input": "a 5",
        "output": "aaaaa"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "ab",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "ab not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "text-replace",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "字元替換",
      "en": "Text replacement"
    },
    "description": {
      "zh": "輸入 ASCII 字詞，將所有 a 替換成 X。",
      "en": "Replace every a with X using text.replace."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread word:Text\n# Your code\n",
    "solution": "use text\nread word:Text\nsay text.replace word \"a\" \"X\"",
    "cases": [
      {
        "input": "banana",
        "output": "bXnXnX"
      },
      {
        "input": "abc",
        "output": "Xbc"
      },
      {
        "input": "SE",
        "output": "SE"
      },
      {
        "input": "aaa",
        "output": "XXX"
      },
      {
        "input": "a",
        "output": "X"
      },
      {
        "input": "A",
        "output": "A"
      },
      {
        "input": "se",
        "output": "se"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "123",
        "output": "123"
      },
      {
        "input": "xyz",
        "output": "xyz"
      },
      {
        "input": "aAa",
        "output": "XAX"
      },
      {
        "input": "a-b",
        "output": "X-b"
      },
      {
        "input": "a_b",
        "output": "X_b"
      },
      {
        "input": "a.b",
        "output": "X.b"
      },
      {
        "input": "Z",
        "output": "Z"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
      },
      {
        "input": "!",
        "output": "!"
      },
      {
        "input": "~",
        "output": "~"
      },
      {
        "input": "SE2026",
        "output": "SE2026"
      },
      {
        "input": "se2026",
        "output": "se2026"
      },
      {
        "input": "hello",
        "output": "hello"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      }
    ]
  },
  {
    "id": "text-split",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "分割字串",
      "en": "Split text"
    },
    "description": {
      "zh": "輸入以逗號分隔的非空 ASCII 詞組，使用 text.split，輸出欄位數。",
      "en": "Split a comma-separated ASCII token with nonempty fields and print field count."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread word:Text\n# Your code\n",
    "solution": "use text\nread word:Text\nparts = text.split word \",\"\nsay parts.len",
    "cases": [
      {
        "input": "a,b,c",
        "output": "3"
      },
      {
        "input": "SE",
        "output": "1"
      },
      {
        "input": "x,y",
        "output": "2"
      },
      {
        "input": "a,b,c,d",
        "output": "4"
      },
      {
        "input": "a",
        "output": "1"
      },
      {
        "input": "a,a",
        "output": "2"
      },
      {
        "input": "a,a,a",
        "output": "3"
      },
      {
        "input": "a,a,a,a",
        "output": "4"
      },
      {
        "input": "a,a,a,a,a",
        "output": "5"
      },
      {
        "input": "a,a,a,a,a,a",
        "output": "6"
      },
      {
        "input": "a,a,a,a,a,a,a",
        "output": "7"
      },
      {
        "input": "a,a,a,a,a,a,a,a",
        "output": "8"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a",
        "output": "9"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a",
        "output": "10"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a",
        "output": "11"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "12"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "13"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "14"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "15"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "16"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "17"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "18"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "19"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "20"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "21"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "22"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "23"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "24"
      },
      {
        "input": "a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a,a",
        "output": "25"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      }
    ]
  },
  {
    "id": "text-join",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "連接字串",
      "en": "Join text"
    },
    "description": {
      "zh": "讀三個 ASCII 詞組，使用 text.join，以 - 連接。",
      "en": "Join three ASCII tokens with hyphens using text.join."
    },
    "input": {
      "zh": "依序讀取 a:Text、b:Text、c:Text（空白分隔）。",
      "en": "Read a:Text, b:Text, c:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread a:Text\nread b:Text\nread c:Text\n# Your code\n",
    "solution": "use text\nread a:Text\nread b:Text\nread c:Text\nparts = [a, b, c]\nsay text.join parts \"-\"",
    "cases": [
      {
        "input": "a b c",
        "output": "a-b-c"
      },
      {
        "input": "SE is simple",
        "output": "SE-is-simple"
      },
      {
        "input": "1 2 3",
        "output": "1-2-3"
      },
      {
        "input": "x x x",
        "output": "x-x-x"
      },
      {
        "input": "a A SE",
        "output": "a-A-SE"
      },
      {
        "input": "A SE se",
        "output": "A-SE-se"
      },
      {
        "input": "SE se 0",
        "output": "SE-se-0"
      },
      {
        "input": "se 0 123",
        "output": "se-0-123"
      },
      {
        "input": "0 123 abc",
        "output": "0-123-abc"
      },
      {
        "input": "123 abc banana",
        "output": "123-abc-banana"
      },
      {
        "input": "abc banana aaa",
        "output": "abc-banana-aaa"
      },
      {
        "input": "banana aaa xyz",
        "output": "banana-aaa-xyz"
      },
      {
        "input": "aaa xyz aAa",
        "output": "aaa-xyz-aAa"
      },
      {
        "input": "xyz aAa a-b",
        "output": "xyz-aAa-a-b"
      },
      {
        "input": "aAa a-b a_b",
        "output": "aAa-a-b-a_b"
      },
      {
        "input": "a-b a_b a.b",
        "output": "a-b-a_b-a.b"
      },
      {
        "input": "a_b a.b Z",
        "output": "a_b-a.b-Z"
      },
      {
        "input": "a.b Z xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "a.b-Z-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "Z xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "Z-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa !",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa-!"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa ! ~",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa-!-~"
      },
      {
        "input": "! ~ SE2026",
        "output": "!-~-SE2026"
      },
      {
        "input": "~ SE2026 se2026",
        "output": "~-SE2026-se2026"
      },
      {
        "input": "SE2026 se2026 hello",
        "output": "SE2026-se2026-hello"
      },
      {
        "input": "se2026 hello a",
        "output": "se2026-hello-a"
      },
      {
        "input": "hello a A",
        "output": "hello-a-A"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "a b",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      }
    ]
  },
  {
    "id": "text-trim",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "移除首尾空白",
      "en": "Trim text"
    },
    "description": {
      "zh": "讀入字詞，先在前後加兩個空格，再使用 text.trim 移除，輸出結果。",
      "en": "Pad a token with two spaces at each end, then remove them using text.trim."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use text\nread word:Text\n# Your code\n",
    "solution": "use text\nread word:Text\npadded = \"  \" + word + \"  \"\nsay text.trim padded",
    "cases": [
      {
        "input": "SE",
        "output": "SE"
      },
      {
        "input": "hello",
        "output": "hello"
      },
      {
        "input": "123",
        "output": "123"
      },
      {
        "input": "x",
        "output": "x"
      },
      {
        "input": "a",
        "output": "a"
      },
      {
        "input": "A",
        "output": "A"
      },
      {
        "input": "se",
        "output": "se"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "abc",
        "output": "abc"
      },
      {
        "input": "banana",
        "output": "banana"
      },
      {
        "input": "aaa",
        "output": "aaa"
      },
      {
        "input": "xyz",
        "output": "xyz"
      },
      {
        "input": "aAa",
        "output": "aAa"
      },
      {
        "input": "a-b",
        "output": "a-b"
      },
      {
        "input": "a_b",
        "output": "a_b"
      },
      {
        "input": "a.b",
        "output": "a.b"
      },
      {
        "input": "Z",
        "output": "Z"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "!",
        "output": "!"
      },
      {
        "input": "~",
        "output": "~"
      },
      {
        "input": "SE2026",
        "output": "SE2026"
      },
      {
        "input": "se2026",
        "output": "se2026"
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      }
    ]
  },
  {
    "id": "hex-encode",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "十六進位編碼",
      "en": "Hex encode"
    },
    "description": {
      "zh": "輸入 ASCII 字詞，使用 encoding.hex 輸出小寫十六進位編碼。",
      "en": "Encode ASCII token as lowercase hex with encoding.hex."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use encoding\nread word:Text\n# Your code\n",
    "solution": "use encoding\nread word:Text\nsay encoding.hex word",
    "cases": [
      {
        "input": "SE",
        "output": "5345"
      },
      {
        "input": "abc",
        "output": "616263"
      },
      {
        "input": "123",
        "output": "313233"
      },
      {
        "input": "A",
        "output": "41"
      },
      {
        "input": "a",
        "output": "61"
      },
      {
        "input": "se",
        "output": "7365"
      },
      {
        "input": "0",
        "output": "30"
      },
      {
        "input": "banana",
        "output": "62616e616e61"
      },
      {
        "input": "aaa",
        "output": "616161"
      },
      {
        "input": "xyz",
        "output": "78797a"
      },
      {
        "input": "aAa",
        "output": "614161"
      },
      {
        "input": "a-b",
        "output": "612d62"
      },
      {
        "input": "a_b",
        "output": "615f62"
      },
      {
        "input": "a.b",
        "output": "612e62"
      },
      {
        "input": "Z",
        "output": "5a"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "7878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "6161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161"
      },
      {
        "input": "!",
        "output": "21"
      },
      {
        "input": "~",
        "output": "7e"
      },
      {
        "input": "SE2026",
        "output": "534532303236"
      },
      {
        "input": "se2026",
        "output": "736532303236"
      },
      {
        "input": "hello",
        "output": "68656c6c6f"
      }
    ],
    "mode": "native",
    "modules": [
      "encoding"
    ],
    "hint": {
      "zh": "查閱 encoding 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in encoding and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      }
    ]
  },
  {
    "id": "hex-decode",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "十六進位解碼",
      "en": "Hex decode"
    },
    "description": {
      "zh": "輸入偶數長度合法十六進位字串（解碼後為可列印 ASCII），輸出解碼文字。",
      "en": "Decode valid even-length hex to printable ASCII."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use encoding\nread word:Text\n# Your code\n",
    "solution": "use encoding\nread word:Text\nsay try encoding.unhex word",
    "cases": [
      {
        "input": "5345",
        "output": "SE"
      },
      {
        "input": "616263",
        "output": "abc"
      },
      {
        "input": "313233",
        "output": "123"
      },
      {
        "input": "41",
        "output": "A"
      },
      {
        "input": "61",
        "output": "a"
      },
      {
        "input": "7365",
        "output": "se"
      },
      {
        "input": "30",
        "output": "0"
      },
      {
        "input": "62616e616e61",
        "output": "banana"
      },
      {
        "input": "616161",
        "output": "aaa"
      },
      {
        "input": "78797a",
        "output": "xyz"
      },
      {
        "input": "614161",
        "output": "aAa"
      },
      {
        "input": "612d62",
        "output": "a-b"
      },
      {
        "input": "615f62",
        "output": "a_b"
      },
      {
        "input": "612e62",
        "output": "a.b"
      },
      {
        "input": "5a",
        "output": "Z"
      },
      {
        "input": "7878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878787878",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "6161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161616161",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "21",
        "output": "!"
      },
      {
        "input": "7e",
        "output": "~"
      },
      {
        "input": "534532303236",
        "output": "SE2026"
      },
      {
        "input": "736532303236",
        "output": "se2026"
      },
      {
        "input": "68656c6c6f",
        "output": "hello"
      }
    ],
    "mode": "native",
    "modules": [
      "encoding"
    ],
    "hint": {
      "zh": "查閱 encoding 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in encoding and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "GG",
        "reason": {
          "zh": "非法十六進位字元",
          "en": "Invalid hexadecimal digits"
        }
      },
      {
        "input": "A",
        "reason": {
          "zh": "奇數長度",
          "en": "Odd length"
        }
      }
    ]
  },
  {
    "id": "json-name",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "JSON 欄位讀取",
      "en": "JSON field lookup"
    },
    "description": {
      "zh": "輸入無空白 JSON object，包含 name 文字欄位；輸出該欄位。",
      "en": "Read compact JSON object with a name field and print it."
    },
    "input": {
      "zh": "依序讀取 raw:Text（空白分隔）。",
      "en": "Read raw:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use json\nread raw:Text\n# Your code\n",
    "solution": "use json\nread raw:Text\nvalue = json.parse raw\nsay value[\"name\"]",
    "cases": [
      {
        "input": "{\"name\":\"SE\"}",
        "output": "SE"
      },
      {
        "input": "{\"name\":\"Ada\",\"id\":1}",
        "output": "Ada"
      },
      {
        "input": "{\"name\":\"x\"}",
        "output": "x"
      },
      {
        "input": "{\"name\":\"Bob\"}",
        "output": "Bob"
      },
      {
        "input": "{\"name\":\"a\"}",
        "output": "a"
      },
      {
        "input": "{\"name\":\"A\"}",
        "output": "A"
      },
      {
        "input": "{\"name\":\"se\"}",
        "output": "se"
      },
      {
        "input": "{\"name\":\"0\"}",
        "output": "0"
      },
      {
        "input": "{\"name\":\"123\"}",
        "output": "123"
      },
      {
        "input": "{\"name\":\"abc\"}",
        "output": "abc"
      },
      {
        "input": "{\"name\":\"banana\"}",
        "output": "banana"
      },
      {
        "input": "{\"name\":\"aaa\"}",
        "output": "aaa"
      },
      {
        "input": "{\"name\":\"xyz\"}",
        "output": "xyz"
      },
      {
        "input": "{\"name\":\"aAa\"}",
        "output": "aAa"
      },
      {
        "input": "{\"name\":\"a-b\"}",
        "output": "a-b"
      },
      {
        "input": "{\"name\":\"a_b\"}",
        "output": "a_b"
      },
      {
        "input": "{\"name\":\"a.b\"}",
        "output": "a.b"
      },
      {
        "input": "{\"name\":\"Z\"}",
        "output": "Z"
      },
      {
        "input": "{\"name\":\"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\"}",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "{\"name\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\"}",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "{\"name\":\"!\"}",
        "output": "!"
      },
      {
        "input": "{\"name\":\"~\"}",
        "output": "~"
      },
      {
        "input": "{\"name\":\"SE2026\"}",
        "output": "SE2026"
      },
      {
        "input": "{\"name\":\"se2026\"}",
        "output": "se2026"
      },
      {
        "input": "{\"name\":\"hello\"}",
        "output": "hello"
      }
    ],
    "mode": "native",
    "modules": [
      "json"
    ],
    "hint": {
      "zh": "查閱 json 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in json and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "{broken",
        "reason": {
          "zh": "JSON 格式錯誤",
          "en": "Malformed JSON"
        }
      }
    ]
  },
  {
    "id": "json-sum",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "JSON 陣列加總",
      "en": "JSON array sum"
    },
    "description": {
      "zh": "輸入無空白 JSON 陣列，內含恰好三個整數。使用 json.parse 解析，將三個元素轉為 Int 後加總。",
      "en": "Parse a compact JSON array of exactly three integers, convert its elements to Int, and sum them."
    },
    "input": {
      "zh": "依序讀取 raw:Text（空白分隔）。",
      "en": "Read raw:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use json\nread raw:Text\n# Your code\n",
    "solution": "use json\nread raw:Text\nvalues = json.parse raw\na = int values[0]\nb = int values[1]\nc = int values[2]\nsay a + b + c",
    "cases": [
      {
        "input": "[1,2,3]",
        "output": "6"
      },
      {
        "input": "[-5,3,1]",
        "output": "-1"
      },
      {
        "input": "[0,0,0]",
        "output": "0"
      },
      {
        "input": "[10,20,30]",
        "output": "60"
      },
      {
        "input": "[0,1,1]",
        "output": "2"
      },
      {
        "input": "[1,0,-1]",
        "output": "0"
      },
      {
        "input": "[1,1,2]",
        "output": "4"
      },
      {
        "input": "[-1,-1,-2]",
        "output": "-4"
      },
      {
        "input": "[-1,1,3]",
        "output": "3"
      },
      {
        "input": "[1,-1,-3]",
        "output": "-3"
      },
      {
        "input": "[1000,1000,9]",
        "output": "2009"
      },
      {
        "input": "[-1000,-1000,-9]",
        "output": "-2009"
      },
      {
        "input": "[-1000,1000,10]",
        "output": "10"
      },
      {
        "input": "[1000,-1000,-10]",
        "output": "-10"
      },
      {
        "input": "[999,1000,59]",
        "output": "2058"
      },
      {
        "input": "[1000,999,60]",
        "output": "2059"
      },
      {
        "input": "[2,3,99]",
        "output": "104"
      },
      {
        "input": "[3,2,100]",
        "output": "105"
      },
      {
        "input": "[7,7,101]",
        "output": "115"
      },
      {
        "input": "[9,-9,499]",
        "output": "499"
      },
      {
        "input": "[-9,9,500]",
        "output": "500"
      },
      {
        "input": "[0,-1000,999]",
        "output": "-1"
      },
      {
        "input": "[-1000,0,1000]",
        "output": "0"
      },
      {
        "input": "[1000,0,-1000]",
        "output": "0"
      },
      {
        "input": "[0,1000,0]",
        "output": "1000"
      },
      {
        "input": "[4,8,1]",
        "output": "13"
      },
      {
        "input": "[8,4,-1]",
        "output": "11"
      }
    ],
    "mode": "native",
    "modules": [
      "json"
    ],
    "hint": {
      "zh": "查閱 json 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in json and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "{broken",
        "reason": {
          "zh": "JSON 格式錯誤",
          "en": "Malformed JSON"
        }
      }
    ]
  },
  {
    "id": "path-name",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "檔名解析",
      "en": "Path filename"
    },
    "description": {
      "zh": "輸入使用 / 分隔且有檔名的相對路徑，輸出最後檔名。",
      "en": "Print final filename of a slash-separated relative path."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use path\nread word:Text\n# Your code\n",
    "solution": "use path\nread word:Text\nsay path.name word",
    "cases": [
      {
        "input": "data/a.txt",
        "output": "a.txt"
      },
      {
        "input": "main.se",
        "output": "main.se"
      },
      {
        "input": "src/lib/main.se",
        "output": "main.se"
      },
      {
        "input": "a/b",
        "output": "b"
      },
      {
        "input": "a",
        "output": "a"
      },
      {
        "input": "src/a.se",
        "output": "a.se"
      },
      {
        "input": "a/b/a.tar.gz",
        "output": "a.tar.gz"
      },
      {
        "input": "A",
        "output": "A"
      },
      {
        "input": "src/A.se",
        "output": "A.se"
      },
      {
        "input": "a/b/A.tar.gz",
        "output": "A.tar.gz"
      },
      {
        "input": "SE",
        "output": "SE"
      },
      {
        "input": "src/SE.se",
        "output": "SE.se"
      },
      {
        "input": "a/b/SE.tar.gz",
        "output": "SE.tar.gz"
      },
      {
        "input": "se",
        "output": "se"
      },
      {
        "input": "src/se.se",
        "output": "se.se"
      },
      {
        "input": "a/b/se.tar.gz",
        "output": "se.tar.gz"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "src/0.se",
        "output": "0.se"
      },
      {
        "input": "a/b/0.tar.gz",
        "output": "0.tar.gz"
      },
      {
        "input": "123",
        "output": "123"
      },
      {
        "input": "src/123.se",
        "output": "123.se"
      },
      {
        "input": "a/b/123.tar.gz",
        "output": "123.tar.gz"
      },
      {
        "input": "abc",
        "output": "abc"
      },
      {
        "input": "src/abc.se",
        "output": "abc.se"
      },
      {
        "input": "a/b/abc.tar.gz",
        "output": "abc.tar.gz"
      },
      {
        "input": "banana",
        "output": "banana"
      },
      {
        "input": "src/banana.se",
        "output": "banana.se"
      },
      {
        "input": "a/b/banana.tar.gz",
        "output": "banana.tar.gz"
      },
      {
        "input": "aaa",
        "output": "aaa"
      },
      {
        "input": "src/aaa.se",
        "output": "aaa.se"
      },
      {
        "input": "a/b/aaa.tar.gz",
        "output": "aaa.tar.gz"
      },
      {
        "input": "xyz",
        "output": "xyz"
      },
      {
        "input": "src/xyz.se",
        "output": "xyz.se"
      },
      {
        "input": "a/b/xyz.tar.gz",
        "output": "xyz.tar.gz"
      },
      {
        "input": "aAa",
        "output": "aAa"
      },
      {
        "input": "src/aAa.se",
        "output": "aAa.se"
      },
      {
        "input": "a/b/aAa.tar.gz",
        "output": "aAa.tar.gz"
      },
      {
        "input": "a-b",
        "output": "a-b"
      },
      {
        "input": "src/a-b.se",
        "output": "a-b.se"
      },
      {
        "input": "a/b/a-b.tar.gz",
        "output": "a-b.tar.gz"
      },
      {
        "input": "a_b",
        "output": "a_b"
      },
      {
        "input": "src/a_b.se",
        "output": "a_b.se"
      },
      {
        "input": "a/b/a_b.tar.gz",
        "output": "a_b.tar.gz"
      },
      {
        "input": "Z",
        "output": "Z"
      },
      {
        "input": "src/Z.se",
        "output": "Z.se"
      },
      {
        "input": "a/b/Z.tar.gz",
        "output": "Z.tar.gz"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "src/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.se",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.se"
      },
      {
        "input": "a/b/xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.tar.gz",
        "output": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.tar.gz"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "src/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.se",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.se"
      },
      {
        "input": "a/b/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.tar.gz",
        "output": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.tar.gz"
      },
      {
        "input": "SE2026",
        "output": "SE2026"
      },
      {
        "input": "src/SE2026.se",
        "output": "SE2026.se"
      },
      {
        "input": "a/b/SE2026.tar.gz",
        "output": "SE2026.tar.gz"
      },
      {
        "input": "se2026",
        "output": "se2026"
      },
      {
        "input": "src/se2026.se",
        "output": "se2026.se"
      },
      {
        "input": "a/b/se2026.tar.gz",
        "output": "se2026.tar.gz"
      },
      {
        "input": "hello",
        "output": "hello"
      },
      {
        "input": "src/hello.se",
        "output": "hello.se"
      },
      {
        "input": "a/b/hello.tar.gz",
        "output": "hello.tar.gz"
      }
    ],
    "mode": "native",
    "modules": [
      "path"
    ],
    "hint": {
      "zh": "查閱 path 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in path and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      }
    ]
  },
  {
    "id": "path-extension",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "副檔名解析",
      "en": "Path extension"
    },
    "description": {
      "zh": "輸入有一般副檔名或無副檔名的檔名；輸出副檔名，含點；無則輸出 None。",
      "en": "Print extension including dot, or None if absent."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use path\nread word:Text\n# Your code\n",
    "solution": "use path\nread word:Text\next = path.ext word\nif ext == \"\"\n    say \"None\"\nelse\n    say ext",
    "cases": [
      {
        "input": "a.txt",
        "output": ".txt"
      },
      {
        "input": "main.se",
        "output": ".se"
      },
      {
        "input": "archive.tar.gz",
        "output": ".gz"
      },
      {
        "input": "README",
        "output": "None"
      },
      {
        "input": "a",
        "output": "None"
      },
      {
        "input": "a.se",
        "output": ".se"
      },
      {
        "input": "a.tar.gz",
        "output": ".gz"
      },
      {
        "input": "A",
        "output": "None"
      },
      {
        "input": "A.se",
        "output": ".se"
      },
      {
        "input": "A.tar.gz",
        "output": ".gz"
      },
      {
        "input": "SE",
        "output": "None"
      },
      {
        "input": "SE.se",
        "output": ".se"
      },
      {
        "input": "SE.tar.gz",
        "output": ".gz"
      },
      {
        "input": "se",
        "output": "None"
      },
      {
        "input": "se.se",
        "output": ".se"
      },
      {
        "input": "se.tar.gz",
        "output": ".gz"
      },
      {
        "input": "0",
        "output": "None"
      },
      {
        "input": "0.se",
        "output": ".se"
      },
      {
        "input": "0.tar.gz",
        "output": ".gz"
      },
      {
        "input": "123",
        "output": "None"
      },
      {
        "input": "123.se",
        "output": ".se"
      },
      {
        "input": "123.tar.gz",
        "output": ".gz"
      },
      {
        "input": "abc",
        "output": "None"
      },
      {
        "input": "abc.se",
        "output": ".se"
      },
      {
        "input": "abc.tar.gz",
        "output": ".gz"
      },
      {
        "input": "banana",
        "output": "None"
      },
      {
        "input": "banana.se",
        "output": ".se"
      },
      {
        "input": "banana.tar.gz",
        "output": ".gz"
      },
      {
        "input": "aaa",
        "output": "None"
      },
      {
        "input": "aaa.se",
        "output": ".se"
      },
      {
        "input": "aaa.tar.gz",
        "output": ".gz"
      },
      {
        "input": "xyz",
        "output": "None"
      },
      {
        "input": "xyz.se",
        "output": ".se"
      },
      {
        "input": "xyz.tar.gz",
        "output": ".gz"
      },
      {
        "input": "aAa",
        "output": "None"
      },
      {
        "input": "aAa.se",
        "output": ".se"
      },
      {
        "input": "aAa.tar.gz",
        "output": ".gz"
      },
      {
        "input": "a-b",
        "output": "None"
      },
      {
        "input": "a-b.se",
        "output": ".se"
      },
      {
        "input": "a-b.tar.gz",
        "output": ".gz"
      },
      {
        "input": "a_b",
        "output": "None"
      },
      {
        "input": "a_b.se",
        "output": ".se"
      },
      {
        "input": "a_b.tar.gz",
        "output": ".gz"
      },
      {
        "input": "Z",
        "output": "None"
      },
      {
        "input": "Z.se",
        "output": ".se"
      },
      {
        "input": "Z.tar.gz",
        "output": ".gz"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "None"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.se",
        "output": ".se"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.tar.gz",
        "output": ".gz"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "None"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.se",
        "output": ".se"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.tar.gz",
        "output": ".gz"
      },
      {
        "input": "SE2026",
        "output": "None"
      },
      {
        "input": "SE2026.se",
        "output": ".se"
      },
      {
        "input": "SE2026.tar.gz",
        "output": ".gz"
      },
      {
        "input": "se2026",
        "output": "None"
      },
      {
        "input": "se2026.se",
        "output": ".se"
      },
      {
        "input": "se2026.tar.gz",
        "output": ".gz"
      },
      {
        "input": "hello",
        "output": "None"
      },
      {
        "input": "hello.se",
        "output": ".se"
      },
      {
        "input": "hello.tar.gz",
        "output": ".gz"
      }
    ],
    "mode": "native",
    "modules": [
      "path"
    ],
    "hint": {
      "zh": "查閱 path 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in path and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      }
    ]
  },
  {
    "id": "option-fallback",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "Option 預設值",
      "en": "Option fallback"
    },
    "description": {
      "zh": "讀入整數 n。若 n≥0 建立 some，否則 none；使用 option.or 缺值時輸出 0。",
      "en": "Use option.some for n≥0, option.none otherwise; option.or returns 0 for absent."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use option\nread n:Int\n# Your code\n",
    "solution": "use option\nread n:Int\nvalue = option.none\nif n >= 0\n    value = option.some n\nsay option.or value 0",
    "cases": [
      {
        "input": "-2",
        "output": "0"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "5",
        "output": "5"
      },
      {
        "input": "100",
        "output": "100"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "0"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "-3",
        "output": "0"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "-9",
        "output": "0"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "-10",
        "output": "0"
      },
      {
        "input": "59",
        "output": "59"
      },
      {
        "input": "60",
        "output": "60"
      },
      {
        "input": "99",
        "output": "99"
      },
      {
        "input": "101",
        "output": "101"
      },
      {
        "input": "499",
        "output": "499"
      },
      {
        "input": "500",
        "output": "500"
      },
      {
        "input": "999",
        "output": "999"
      },
      {
        "input": "1000",
        "output": "1000"
      },
      {
        "input": "-1000",
        "output": "0"
      }
    ],
    "mode": "native",
    "modules": [
      "option"
    ],
    "hint": {
      "zh": "查閱 option 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in option and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "result-fallback",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "Result 預設值",
      "en": "Result fallback"
    },
    "description": {
      "zh": "讀入整數 n。若 n≥0 建立 ok，否則 err；使用 result.or 失敗時輸出 0。",
      "en": "Use result.ok for n≥0 and result.err otherwise; result.or defaults to 0."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use result\nread n:Int\n# Your code\n",
    "solution": "use result\nread n:Int\nvalue = result.err \"Invalid\"\nif n >= 0\n    value = result.ok n\nsay result.or value 0",
    "cases": [
      {
        "input": "-2",
        "output": "0"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "5",
        "output": "5"
      },
      {
        "input": "100",
        "output": "100"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "0"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "-3",
        "output": "0"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "-9",
        "output": "0"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "-10",
        "output": "0"
      },
      {
        "input": "59",
        "output": "59"
      },
      {
        "input": "60",
        "output": "60"
      },
      {
        "input": "99",
        "output": "99"
      },
      {
        "input": "101",
        "output": "101"
      },
      {
        "input": "499",
        "output": "499"
      },
      {
        "input": "500",
        "output": "500"
      },
      {
        "input": "999",
        "output": "999"
      },
      {
        "input": "1000",
        "output": "1000"
      },
      {
        "input": "-1000",
        "output": "0"
      }
    ],
    "mode": "native",
    "modules": [
      "result"
    ],
    "hint": {
      "zh": "查閱 result 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in result and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "numeric-dot",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "向量內積",
      "en": "Vector dot product"
    },
    "description": {
      "zh": "讀入兩個二維整數向量 a,b,c,d，使用 numeric.dot 求 ac+bd。",
      "en": "Read two 2D vectors and use numeric.dot to compute ac+bd."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int、d:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int, d:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use numeric\nread a:Int\nread b:Int\nread c:Int\nread d:Int\n# Your code\n",
    "solution": "use numeric\nread a:Int\nread b:Int\nread c:Int\nread d:Int\nxs = [a, b]\nys = [c, d]\nsay try numeric.dot xs ys",
    "cases": [
      {
        "input": "1 2 3 4",
        "output": "11"
      },
      {
        "input": "-1 2 5 6",
        "output": "7"
      },
      {
        "input": "0 0 1 2",
        "output": "0"
      },
      {
        "input": "2 2 3 3",
        "output": "12"
      },
      {
        "input": "0 0 0 3",
        "output": "0"
      },
      {
        "input": "0 1 1 -3",
        "output": "-3"
      },
      {
        "input": "1 0 -1 9",
        "output": "-1"
      },
      {
        "input": "1 1 2 -9",
        "output": "-7"
      },
      {
        "input": "-1 -1 -2 10",
        "output": "-8"
      },
      {
        "input": "-1 1 3 -10",
        "output": "-13"
      },
      {
        "input": "1 -1 -3 59",
        "output": "-62"
      },
      {
        "input": "1000 1000 9 60",
        "output": "69000"
      },
      {
        "input": "-1000 -1000 -9 99",
        "output": "-90000"
      },
      {
        "input": "-1000 1000 10 100",
        "output": "90000"
      },
      {
        "input": "1000 -1000 -10 101",
        "output": "-111000"
      },
      {
        "input": "999 1000 59 499",
        "output": "557941"
      },
      {
        "input": "1000 999 60 500",
        "output": "559500"
      },
      {
        "input": "2 3 99 999",
        "output": "3195"
      },
      {
        "input": "3 2 100 1000",
        "output": "2300"
      },
      {
        "input": "7 7 101 -1000",
        "output": "-6293"
      },
      {
        "input": "9 -9 499 0",
        "output": "4491"
      },
      {
        "input": "-9 9 500 1",
        "output": "-4491"
      },
      {
        "input": "0 -1000 999 -1",
        "output": "1000"
      },
      {
        "input": "-1000 0 1000 2",
        "output": "-1000000"
      },
      {
        "input": "1000 0 -1000 -2",
        "output": "-1000000"
      },
      {
        "input": "0 1000 0 3",
        "output": "3000"
      },
      {
        "input": "4 8 1 -3",
        "output": "-20"
      },
      {
        "input": "8 4 -1 9",
        "output": "28"
      }
    ],
    "mode": "native",
    "modules": [
      "numeric"
    ],
    "hint": {
      "zh": "查閱 numeric 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in numeric and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "1 2 3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 2 3 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "numeric-sum",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "向量化總和",
      "en": "Vectorized sum"
    },
    "description": {
      "zh": "讀入三整數，使用 numeric.sum 加總。",
      "en": "Use numeric.sum on three integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use numeric\nread a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "use numeric\nread a:Int\nread b:Int\nread c:Int\nxs = [a, b, c]\nsay try numeric.sum xs",
    "cases": [
      {
        "input": "1 2 3",
        "output": "6"
      },
      {
        "input": "-1 -2 3",
        "output": "0"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "10 20 30",
        "output": "60"
      },
      {
        "input": "0 1 1",
        "output": "2"
      },
      {
        "input": "1 0 -1",
        "output": "0"
      },
      {
        "input": "1 1 2",
        "output": "4"
      },
      {
        "input": "-1 -1 -2",
        "output": "-4"
      },
      {
        "input": "-1 1 3",
        "output": "3"
      },
      {
        "input": "1 -1 -3",
        "output": "-3"
      },
      {
        "input": "1000 1000 9",
        "output": "2009"
      },
      {
        "input": "-1000 -1000 -9",
        "output": "-2009"
      },
      {
        "input": "-1000 1000 10",
        "output": "10"
      },
      {
        "input": "1000 -1000 -10",
        "output": "-10"
      },
      {
        "input": "999 1000 59",
        "output": "2058"
      },
      {
        "input": "1000 999 60",
        "output": "2059"
      },
      {
        "input": "2 3 99",
        "output": "104"
      },
      {
        "input": "3 2 100",
        "output": "105"
      },
      {
        "input": "7 7 101",
        "output": "115"
      },
      {
        "input": "9 -9 499",
        "output": "499"
      },
      {
        "input": "-9 9 500",
        "output": "500"
      },
      {
        "input": "0 -1000 999",
        "output": "-1"
      },
      {
        "input": "-1000 0 1000",
        "output": "0"
      },
      {
        "input": "1000 0 -1000",
        "output": "0"
      },
      {
        "input": "0 1000 0",
        "output": "1000"
      },
      {
        "input": "4 8 1",
        "output": "13"
      },
      {
        "input": "8 4 -1",
        "output": "11"
      }
    ],
    "mode": "native",
    "modules": [
      "numeric"
    ],
    "hint": {
      "zh": "查閱 numeric 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in numeric and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "1 2",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 2 3",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "crypto-equal",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "固定時間文字比較",
      "en": "Constant-time text comparison"
    },
    "description": {
      "zh": "讀入兩個 ASCII 詞組，使用 crypto.constant_time_equal 比較，輸出 Bool。",
      "en": "Compare two ASCII tokens using crypto.constant_time_equal and print Bool."
    },
    "input": {
      "zh": "依序讀取 a:Text、b:Text（空白分隔）。",
      "en": "Read a:Text, b:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use crypto\nread a:Text\nread b:Text\n# Your code\n",
    "solution": "use crypto\nread a:Text\nread b:Text\nsay try crypto.constant_time_equal a b",
    "cases": [
      {
        "input": "SE SE",
        "output": "true"
      },
      {
        "input": "SE se",
        "output": "false"
      },
      {
        "input": "abc abcd",
        "output": "false"
      },
      {
        "input": "x y",
        "output": "false"
      },
      {
        "input": "a se",
        "output": "false"
      },
      {
        "input": "A 0",
        "output": "false"
      },
      {
        "input": "SE 123",
        "output": "false"
      },
      {
        "input": "se abc",
        "output": "false"
      },
      {
        "input": "0 banana",
        "output": "false"
      },
      {
        "input": "123 aaa",
        "output": "false"
      },
      {
        "input": "abc xyz",
        "output": "false"
      },
      {
        "input": "banana aAa",
        "output": "false"
      },
      {
        "input": "aaa a-b",
        "output": "false"
      },
      {
        "input": "xyz a_b",
        "output": "false"
      },
      {
        "input": "aAa a.b",
        "output": "false"
      },
      {
        "input": "a-b Z",
        "output": "false"
      },
      {
        "input": "a_b xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "false"
      },
      {
        "input": "a.b aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "false"
      },
      {
        "input": "Z !",
        "output": "false"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ~",
        "output": "false"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa SE2026",
        "output": "false"
      },
      {
        "input": "! se2026",
        "output": "false"
      },
      {
        "input": "~ hello",
        "output": "false"
      },
      {
        "input": "SE2026 a",
        "output": "false"
      },
      {
        "input": "se2026 A",
        "output": "false"
      },
      {
        "input": "hello SE",
        "output": "false"
      },
      {
        "input": "a a",
        "output": "true"
      },
      {
        "input": "A A",
        "output": "true"
      },
      {
        "input": "se se",
        "output": "true"
      },
      {
        "input": "0 0",
        "output": "true"
      },
      {
        "input": "123 123",
        "output": "true"
      },
      {
        "input": "abc abc",
        "output": "true"
      },
      {
        "input": "banana banana",
        "output": "true"
      },
      {
        "input": "aaa aaa",
        "output": "true"
      },
      {
        "input": "xyz xyz",
        "output": "true"
      },
      {
        "input": "aAa aAa",
        "output": "true"
      },
      {
        "input": "a-b a-b",
        "output": "true"
      },
      {
        "input": "a_b a_b",
        "output": "true"
      },
      {
        "input": "a.b a.b",
        "output": "true"
      },
      {
        "input": "Z Z",
        "output": "true"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "true"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "true"
      },
      {
        "input": "! !",
        "output": "true"
      },
      {
        "input": "~ ~",
        "output": "true"
      },
      {
        "input": "SE2026 SE2026",
        "output": "true"
      },
      {
        "input": "se2026 se2026",
        "output": "true"
      },
      {
        "input": "hello hello",
        "output": "true"
      },
      {
        "input": "abc b",
        "output": "false"
      },
      {
        "input": "abc ab",
        "output": "false"
      },
      {
        "input": "abc bc",
        "output": "false"
      },
      {
        "input": "aaa aa",
        "output": "false"
      }
    ],
    "mode": "native",
    "modules": [
      "crypto"
    ],
    "hint": {
      "zh": "查閱 crypto 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in crypto and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "SE",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      }
    ]
  },
  {
    "id": "random-fixed",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "可驗證的亂數邊界",
      "en": "Deterministic random boundary"
    },
    "description": {
      "zh": "讀入整數 n，使用 random.int n n，輸出結果。練習閉區間邊界，不依賴隨機結果。",
      "en": "Call random.int n n, testing the inclusive boundary without nondeterminism."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the required result."
    },
    "starter": "use random\nread n:Int\n# Your code\n",
    "solution": "use random\nread n:Int\nsay random.int n n",
    "cases": [
      {
        "input": "-5",
        "output": "-5"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7",
        "output": "7"
      },
      {
        "input": "100",
        "output": "100"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "-1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "-2",
        "output": "-2"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "-3",
        "output": "-3"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "-9",
        "output": "-9"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "-10",
        "output": "-10"
      },
      {
        "input": "59",
        "output": "59"
      },
      {
        "input": "60",
        "output": "60"
      },
      {
        "input": "99",
        "output": "99"
      },
      {
        "input": "101",
        "output": "101"
      },
      {
        "input": "499",
        "output": "499"
      },
      {
        "input": "500",
        "output": "500"
      },
      {
        "input": "999",
        "output": "999"
      },
      {
        "input": "1000",
        "output": "1000"
      },
      {
        "input": "-1000",
        "output": "-1000"
      }
    ],
    "mode": "native",
    "modules": [
      "random"
    ],
    "hint": {
      "zh": "查閱 random 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in random and choose the relevant member."
    },
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing all input"
        }
      },
      {
        "input": "not_a_number",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  }
];
