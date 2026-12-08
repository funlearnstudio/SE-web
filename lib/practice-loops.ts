export const loops = [
  {
    "id": "sum",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "1 到 n 的總和",
      "en": "Range sum"
    },
    "description": {
      "zh": "1≤n≤100，輸出 1 至 n 的和。",
      "en": "1≤n≤100; sum 1 through n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    total += i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "5",
        "output": "15"
      },
      {
        "input": "10",
        "output": "55"
      },
      {
        "input": "100",
        "output": "5050"
      },
      {
        "input": "2",
        "output": "3"
      },
      {
        "input": "3",
        "output": "6"
      },
      {
        "input": "4",
        "output": "10"
      },
      {
        "input": "6",
        "output": "21"
      },
      {
        "input": "7",
        "output": "28"
      },
      {
        "input": "8",
        "output": "36"
      },
      {
        "input": "9",
        "output": "45"
      },
      {
        "input": "11",
        "output": "66"
      },
      {
        "input": "12",
        "output": "78"
      },
      {
        "input": "13",
        "output": "91"
      },
      {
        "input": "14",
        "output": "105"
      },
      {
        "input": "19",
        "output": "190"
      },
      {
        "input": "20",
        "output": "210"
      },
      {
        "input": "21",
        "output": "231"
      },
      {
        "input": "25",
        "output": "325"
      },
      {
        "input": "49",
        "output": "1225"
      },
      {
        "input": "50",
        "output": "1275"
      },
      {
        "input": "51",
        "output": "1326"
      },
      {
        "input": "97",
        "output": "4753"
      },
      {
        "input": "98",
        "output": "4851"
      },
      {
        "input": "99",
        "output": "4950"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "sum-even",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "偶數總和",
      "en": "Even sum"
    },
    "description": {
      "zh": "1≤n≤100，輸出 1..n 所有偶數的和。",
      "en": "Sum even integers from 1 to n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    if i % 2 == 0\n        total += i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "0"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "5",
        "output": "6"
      },
      {
        "input": "10",
        "output": "30"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "6"
      },
      {
        "input": "6",
        "output": "12"
      },
      {
        "input": "7",
        "output": "12"
      },
      {
        "input": "8",
        "output": "20"
      },
      {
        "input": "9",
        "output": "20"
      },
      {
        "input": "11",
        "output": "30"
      },
      {
        "input": "12",
        "output": "42"
      },
      {
        "input": "13",
        "output": "42"
      },
      {
        "input": "14",
        "output": "56"
      },
      {
        "input": "19",
        "output": "90"
      },
      {
        "input": "20",
        "output": "110"
      },
      {
        "input": "21",
        "output": "110"
      },
      {
        "input": "25",
        "output": "156"
      },
      {
        "input": "49",
        "output": "600"
      },
      {
        "input": "50",
        "output": "650"
      },
      {
        "input": "51",
        "output": "650"
      },
      {
        "input": "97",
        "output": "2352"
      },
      {
        "input": "98",
        "output": "2450"
      },
      {
        "input": "99",
        "output": "2450"
      },
      {
        "input": "100",
        "output": "2550"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "sum-odd",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "奇數總和",
      "en": "Odd sum"
    },
    "description": {
      "zh": "1≤n≤100，輸出 1..n 所有奇數的和。",
      "en": "Sum odd integers from 1 to n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    if i % 2 != 0\n        total += i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "1"
      },
      {
        "input": "5",
        "output": "9"
      },
      {
        "input": "10",
        "output": "25"
      },
      {
        "input": "3",
        "output": "4"
      },
      {
        "input": "4",
        "output": "4"
      },
      {
        "input": "6",
        "output": "9"
      },
      {
        "input": "7",
        "output": "16"
      },
      {
        "input": "8",
        "output": "16"
      },
      {
        "input": "9",
        "output": "25"
      },
      {
        "input": "11",
        "output": "36"
      },
      {
        "input": "12",
        "output": "36"
      },
      {
        "input": "13",
        "output": "49"
      },
      {
        "input": "14",
        "output": "49"
      },
      {
        "input": "19",
        "output": "100"
      },
      {
        "input": "20",
        "output": "100"
      },
      {
        "input": "21",
        "output": "121"
      },
      {
        "input": "25",
        "output": "169"
      },
      {
        "input": "49",
        "output": "625"
      },
      {
        "input": "50",
        "output": "625"
      },
      {
        "input": "51",
        "output": "676"
      },
      {
        "input": "97",
        "output": "2401"
      },
      {
        "input": "98",
        "output": "2401"
      },
      {
        "input": "99",
        "output": "2500"
      },
      {
        "input": "100",
        "output": "2500"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "sum-squares",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "平方和",
      "en": "Sum of squares"
    },
    "description": {
      "zh": "1≤n≤100，輸出 1²+...+n²。",
      "en": "Print the sum of squares."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    total += i * i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "5"
      },
      {
        "input": "5",
        "output": "55"
      },
      {
        "input": "10",
        "output": "385"
      },
      {
        "input": "3",
        "output": "14"
      },
      {
        "input": "4",
        "output": "30"
      },
      {
        "input": "6",
        "output": "91"
      },
      {
        "input": "7",
        "output": "140"
      },
      {
        "input": "8",
        "output": "204"
      },
      {
        "input": "9",
        "output": "285"
      },
      {
        "input": "11",
        "output": "506"
      },
      {
        "input": "12",
        "output": "650"
      },
      {
        "input": "13",
        "output": "819"
      },
      {
        "input": "14",
        "output": "1015"
      },
      {
        "input": "19",
        "output": "2470"
      },
      {
        "input": "20",
        "output": "2870"
      },
      {
        "input": "21",
        "output": "3311"
      },
      {
        "input": "25",
        "output": "5525"
      },
      {
        "input": "49",
        "output": "40425"
      },
      {
        "input": "50",
        "output": "42925"
      },
      {
        "input": "51",
        "output": "45526"
      },
      {
        "input": "97",
        "output": "308945"
      },
      {
        "input": "98",
        "output": "318549"
      },
      {
        "input": "99",
        "output": "328350"
      },
      {
        "input": "100",
        "output": "338350"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "sum-cubes",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "立方和",
      "en": "Sum of cubes"
    },
    "description": {
      "zh": "1≤n≤50，輸出 1³+...+n³。",
      "en": "Print the sum of cubes."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    total += i * i * i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "9"
      },
      {
        "input": "5",
        "output": "225"
      },
      {
        "input": "10",
        "output": "3025"
      },
      {
        "input": "3",
        "output": "36"
      },
      {
        "input": "4",
        "output": "100"
      },
      {
        "input": "6",
        "output": "441"
      },
      {
        "input": "7",
        "output": "784"
      },
      {
        "input": "8",
        "output": "1296"
      },
      {
        "input": "9",
        "output": "2025"
      },
      {
        "input": "11",
        "output": "4356"
      },
      {
        "input": "12",
        "output": "6084"
      },
      {
        "input": "13",
        "output": "8281"
      },
      {
        "input": "14",
        "output": "11025"
      },
      {
        "input": "15",
        "output": "14400"
      },
      {
        "input": "16",
        "output": "18496"
      },
      {
        "input": "17",
        "output": "23409"
      },
      {
        "input": "18",
        "output": "29241"
      },
      {
        "input": "19",
        "output": "36100"
      },
      {
        "input": "20",
        "output": "44100"
      },
      {
        "input": "49",
        "output": "1500625"
      },
      {
        "input": "50",
        "output": "1625625"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "factorial",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "階乘",
      "en": "Factorial"
    },
    "description": {
      "zh": "0≤n≤10，輸出 n!；0!=1。",
      "en": "0≤n≤10; print n!, including 0!=1."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nanswer = 1\ni = 1\nwhile i <= n\n    answer *= i\n    i += 1\nsay answer",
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "power-two",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "二的次方",
      "en": "Powers of two"
    },
    "description": {
      "zh": "0≤n≤20，使用迴圈求 2^n。",
      "en": "Use a loop to compute 2^n, 0≤n≤20."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nanswer = 1\nrepeat n\n    answer *= 2\nsay answer",
    "cases": [
      {
        "input": "0",
        "output": "1"
      },
      {
        "input": "1",
        "output": "2"
      },
      {
        "input": "5",
        "output": "32"
      },
      {
        "input": "10",
        "output": "1024"
      },
      {
        "input": "2",
        "output": "4"
      },
      {
        "input": "3",
        "output": "8"
      },
      {
        "input": "4",
        "output": "16"
      },
      {
        "input": "6",
        "output": "64"
      },
      {
        "input": "7",
        "output": "128"
      },
      {
        "input": "8",
        "output": "256"
      },
      {
        "input": "9",
        "output": "512"
      },
      {
        "input": "11",
        "output": "2048"
      },
      {
        "input": "12",
        "output": "4096"
      },
      {
        "input": "13",
        "output": "8192"
      },
      {
        "input": "14",
        "output": "16384"
      },
      {
        "input": "15",
        "output": "32768"
      },
      {
        "input": "16",
        "output": "65536"
      },
      {
        "input": "17",
        "output": "131072"
      },
      {
        "input": "18",
        "output": "262144"
      },
      {
        "input": "19",
        "output": "524288"
      },
      {
        "input": "20",
        "output": "1048576"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "count-three",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "三的倍數數量",
      "en": "Count multiples of three"
    },
    "description": {
      "zh": "1≤n≤100，輸出 1..n 中三的倍數數量。",
      "en": "Count multiples of 3 in 1..n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nfor i in 1..n\n    if i % 3 == 0\n        count += 1\nsay count",
    "cases": [
      {
        "input": "1",
        "output": "0"
      },
      {
        "input": "2",
        "output": "0"
      },
      {
        "input": "5",
        "output": "1"
      },
      {
        "input": "10",
        "output": "3"
      },
      {
        "input": "3",
        "output": "1"
      },
      {
        "input": "4",
        "output": "1"
      },
      {
        "input": "6",
        "output": "2"
      },
      {
        "input": "7",
        "output": "2"
      },
      {
        "input": "8",
        "output": "2"
      },
      {
        "input": "9",
        "output": "3"
      },
      {
        "input": "11",
        "output": "3"
      },
      {
        "input": "12",
        "output": "4"
      },
      {
        "input": "13",
        "output": "4"
      },
      {
        "input": "14",
        "output": "4"
      },
      {
        "input": "19",
        "output": "6"
      },
      {
        "input": "20",
        "output": "6"
      },
      {
        "input": "21",
        "output": "7"
      },
      {
        "input": "25",
        "output": "8"
      },
      {
        "input": "49",
        "output": "16"
      },
      {
        "input": "50",
        "output": "16"
      },
      {
        "input": "51",
        "output": "17"
      },
      {
        "input": "97",
        "output": "32"
      },
      {
        "input": "98",
        "output": "32"
      },
      {
        "input": "99",
        "output": "33"
      },
      {
        "input": "100",
        "output": "33"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "skip-five",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "略過五的倍數",
      "en": "Skip multiples of five"
    },
    "description": {
      "zh": "1≤n≤100，加總不是 5 倍數的整數，練習 continue。",
      "en": "Sum nonmultiples of 5 using continue."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    if i % 5 == 0\n        continue\n    total += i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "3"
      },
      {
        "input": "5",
        "output": "10"
      },
      {
        "input": "10",
        "output": "40"
      },
      {
        "input": "3",
        "output": "6"
      },
      {
        "input": "4",
        "output": "10"
      },
      {
        "input": "6",
        "output": "16"
      },
      {
        "input": "7",
        "output": "23"
      },
      {
        "input": "8",
        "output": "31"
      },
      {
        "input": "9",
        "output": "40"
      },
      {
        "input": "11",
        "output": "51"
      },
      {
        "input": "12",
        "output": "63"
      },
      {
        "input": "13",
        "output": "76"
      },
      {
        "input": "14",
        "output": "90"
      },
      {
        "input": "19",
        "output": "160"
      },
      {
        "input": "20",
        "output": "160"
      },
      {
        "input": "21",
        "output": "181"
      },
      {
        "input": "25",
        "output": "250"
      },
      {
        "input": "49",
        "output": "1000"
      },
      {
        "input": "50",
        "output": "1000"
      },
      {
        "input": "51",
        "output": "1051"
      },
      {
        "input": "97",
        "output": "3803"
      },
      {
        "input": "98",
        "output": "3901"
      },
      {
        "input": "99",
        "output": "4000"
      },
      {
        "input": "100",
        "output": "4000"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "first-multiple",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "找第一個七的倍數",
      "en": "First multiple of seven"
    },
    "description": {
      "zh": "1≤n≤100，找大於等於 n 的第一個 7 倍數。",
      "en": "Find the first multiple of 7 at least n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ni = n\nwhile true\n    if i % 7 == 0\n        break\n    i += 1\nsay i",
    "cases": [
      {
        "input": "1",
        "output": "7"
      },
      {
        "input": "2",
        "output": "7"
      },
      {
        "input": "5",
        "output": "7"
      },
      {
        "input": "10",
        "output": "14"
      },
      {
        "input": "3",
        "output": "7"
      },
      {
        "input": "4",
        "output": "7"
      },
      {
        "input": "6",
        "output": "7"
      },
      {
        "input": "7",
        "output": "7"
      },
      {
        "input": "8",
        "output": "14"
      },
      {
        "input": "9",
        "output": "14"
      },
      {
        "input": "11",
        "output": "14"
      },
      {
        "input": "12",
        "output": "14"
      },
      {
        "input": "13",
        "output": "14"
      },
      {
        "input": "14",
        "output": "14"
      },
      {
        "input": "19",
        "output": "21"
      },
      {
        "input": "20",
        "output": "21"
      },
      {
        "input": "21",
        "output": "21"
      },
      {
        "input": "25",
        "output": "28"
      },
      {
        "input": "49",
        "output": "49"
      },
      {
        "input": "50",
        "output": "56"
      },
      {
        "input": "51",
        "output": "56"
      },
      {
        "input": "97",
        "output": "98"
      },
      {
        "input": "98",
        "output": "98"
      },
      {
        "input": "99",
        "output": "105"
      },
      {
        "input": "100",
        "output": "105"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "countdown",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "倒數",
      "en": "Countdown"
    },
    "description": {
      "zh": "1≤n≤10，逐行輸出 n 到 1。",
      "en": "Print n down to 1, one per line."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ni = n\nwhile i >= 1\n    say i\n    i -= 1",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2\n1"
      },
      {
        "input": "5",
        "output": "5\n4\n3\n2\n1"
      },
      {
        "input": "10",
        "output": "10\n9\n8\n7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": "3",
        "output": "3\n2\n1"
      },
      {
        "input": "4",
        "output": "4\n3\n2\n1"
      },
      {
        "input": "6",
        "output": "6\n5\n4\n3\n2\n1"
      },
      {
        "input": "7",
        "output": "7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": "8",
        "output": "8\n7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": "9",
        "output": "9\n8\n7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": " 1 ",
        "output": "1"
      },
      {
        "input": " 2 ",
        "output": "2\n1"
      },
      {
        "input": " 5 ",
        "output": "5\n4\n3\n2\n1"
      },
      {
        "input": " 10 ",
        "output": "10\n9\n8\n7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": " 3 ",
        "output": "3\n2\n1"
      },
      {
        "input": " 4 ",
        "output": "4\n3\n2\n1"
      },
      {
        "input": " 6 ",
        "output": "6\n5\n4\n3\n2\n1"
      },
      {
        "input": " 7 ",
        "output": "7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": " 8 ",
        "output": "8\n7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": " 9 ",
        "output": "9\n8\n7\n6\n5\n4\n3\n2\n1"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "multiplication-table",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "單列乘法表",
      "en": "Multiplication table"
    },
    "description": {
      "zh": "1≤n≤10，逐行輸出 n×1 到 n×9 的乘積。",
      "en": "Print n×1 through n×9 on separate lines."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nfor i in 1..9\n    say n * i",
    "cases": [
      {
        "input": "1",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9"
      },
      {
        "input": "2",
        "output": "2\n4\n6\n8\n10\n12\n14\n16\n18"
      },
      {
        "input": "5",
        "output": "5\n10\n15\n20\n25\n30\n35\n40\n45"
      },
      {
        "input": "10",
        "output": "10\n20\n30\n40\n50\n60\n70\n80\n90"
      },
      {
        "input": "3",
        "output": "3\n6\n9\n12\n15\n18\n21\n24\n27"
      },
      {
        "input": "4",
        "output": "4\n8\n12\n16\n20\n24\n28\n32\n36"
      },
      {
        "input": "6",
        "output": "6\n12\n18\n24\n30\n36\n42\n48\n54"
      },
      {
        "input": "7",
        "output": "7\n14\n21\n28\n35\n42\n49\n56\n63"
      },
      {
        "input": "8",
        "output": "8\n16\n24\n32\n40\n48\n56\n64\n72"
      },
      {
        "input": "9",
        "output": "9\n18\n27\n36\n45\n54\n63\n72\n81"
      },
      {
        "input": " 1 ",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9"
      },
      {
        "input": " 2 ",
        "output": "2\n4\n6\n8\n10\n12\n14\n16\n18"
      },
      {
        "input": " 5 ",
        "output": "5\n10\n15\n20\n25\n30\n35\n40\n45"
      },
      {
        "input": " 10 ",
        "output": "10\n20\n30\n40\n50\n60\n70\n80\n90"
      },
      {
        "input": " 3 ",
        "output": "3\n6\n9\n12\n15\n18\n21\n24\n27"
      },
      {
        "input": " 4 ",
        "output": "4\n8\n12\n16\n20\n24\n28\n32\n36"
      },
      {
        "input": " 6 ",
        "output": "6\n12\n18\n24\n30\n36\n42\n48\n54"
      },
      {
        "input": " 7 ",
        "output": "7\n14\n21\n28\n35\n42\n49\n56\n63"
      },
      {
        "input": " 8 ",
        "output": "8\n16\n24\n32\n40\n48\n56\n64\n72"
      },
      {
        "input": " 9 ",
        "output": "9\n18\n27\n36\n45\n54\n63\n72\n81"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "fibonacci",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "費波那契數",
      "en": "Fibonacci number"
    },
    "description": {
      "zh": "0≤n≤20，F0=0、F1=1，輸出 Fn。",
      "en": "0≤n≤20; F0=0, F1=1; print Fn."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\na = 0\nb = 1\nrepeat n\n    next_value = a + b\n    a = b\n    b = next_value\nsay a",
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
        "input": "5",
        "output": "5"
      },
      {
        "input": "10",
        "output": "55"
      },
      {
        "input": "2",
        "output": "1"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "3"
      },
      {
        "input": "6",
        "output": "8"
      },
      {
        "input": "7",
        "output": "13"
      },
      {
        "input": "8",
        "output": "21"
      },
      {
        "input": "9",
        "output": "34"
      },
      {
        "input": "11",
        "output": "89"
      },
      {
        "input": "12",
        "output": "144"
      },
      {
        "input": "13",
        "output": "233"
      },
      {
        "input": "14",
        "output": "377"
      },
      {
        "input": "15",
        "output": "610"
      },
      {
        "input": "16",
        "output": "987"
      },
      {
        "input": "17",
        "output": "1597"
      },
      {
        "input": "18",
        "output": "2584"
      },
      {
        "input": "19",
        "output": "4181"
      },
      {
        "input": "20",
        "output": "6765"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "triangular",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "三角數序列",
      "en": "Triangular sequence"
    },
    "description": {
      "zh": "1≤n≤10，逐行輸出前 n 個三角數。",
      "en": "Print the first n triangular numbers."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    total += i\n    say total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "1\n3"
      },
      {
        "input": "5",
        "output": "1\n3\n6\n10\n15"
      },
      {
        "input": "10",
        "output": "1\n3\n6\n10\n15\n21\n28\n36\n45\n55"
      },
      {
        "input": "3",
        "output": "1\n3\n6"
      },
      {
        "input": "4",
        "output": "1\n3\n6\n10"
      },
      {
        "input": "6",
        "output": "1\n3\n6\n10\n15\n21"
      },
      {
        "input": "7",
        "output": "1\n3\n6\n10\n15\n21\n28"
      },
      {
        "input": "8",
        "output": "1\n3\n6\n10\n15\n21\n28\n36"
      },
      {
        "input": "9",
        "output": "1\n3\n6\n10\n15\n21\n28\n36\n45"
      },
      {
        "input": " 1 ",
        "output": "1"
      },
      {
        "input": " 2 ",
        "output": "1\n3"
      },
      {
        "input": " 5 ",
        "output": "1\n3\n6\n10\n15"
      },
      {
        "input": " 10 ",
        "output": "1\n3\n6\n10\n15\n21\n28\n36\n45\n55"
      },
      {
        "input": " 3 ",
        "output": "1\n3\n6"
      },
      {
        "input": " 4 ",
        "output": "1\n3\n6\n10"
      },
      {
        "input": " 6 ",
        "output": "1\n3\n6\n10\n15\n21"
      },
      {
        "input": " 7 ",
        "output": "1\n3\n6\n10\n15\n21\n28"
      },
      {
        "input": " 8 ",
        "output": "1\n3\n6\n10\n15\n21\n28\n36"
      },
      {
        "input": " 9 ",
        "output": "1\n3\n6\n10\n15\n21\n28\n36\n45"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "alternating",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "交錯加總",
      "en": "Alternating sum"
    },
    "description": {
      "zh": "1≤n≤100，輸出 1−2+3−4…直到 n。",
      "en": "Print 1−2+3−4… through n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    if i % 2 == 0\n        total -= i\n    else\n        total += i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "-1"
      },
      {
        "input": "5",
        "output": "3"
      },
      {
        "input": "10",
        "output": "-5"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "-2"
      },
      {
        "input": "6",
        "output": "-3"
      },
      {
        "input": "7",
        "output": "4"
      },
      {
        "input": "8",
        "output": "-4"
      },
      {
        "input": "9",
        "output": "5"
      },
      {
        "input": "11",
        "output": "6"
      },
      {
        "input": "12",
        "output": "-6"
      },
      {
        "input": "13",
        "output": "7"
      },
      {
        "input": "14",
        "output": "-7"
      },
      {
        "input": "19",
        "output": "10"
      },
      {
        "input": "20",
        "output": "-10"
      },
      {
        "input": "21",
        "output": "11"
      },
      {
        "input": "25",
        "output": "13"
      },
      {
        "input": "49",
        "output": "25"
      },
      {
        "input": "50",
        "output": "-25"
      },
      {
        "input": "51",
        "output": "26"
      },
      {
        "input": "97",
        "output": "49"
      },
      {
        "input": "98",
        "output": "-49"
      },
      {
        "input": "99",
        "output": "50"
      },
      {
        "input": "100",
        "output": "-50"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "pairs",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "有序配對數量",
      "en": "Ordered pairs"
    },
    "description": {
      "zh": "1≤n≤12，以雙迴圈計算 1≤i,j≤n 的配對數。",
      "en": "Use nested loops to count ordered pairs."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nfor i in 1..n\n    for j in 1..n\n        count += 1\nsay count",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "4"
      },
      {
        "input": "5",
        "output": "25"
      },
      {
        "input": "10",
        "output": "100"
      },
      {
        "input": "3",
        "output": "9"
      },
      {
        "input": "4",
        "output": "16"
      },
      {
        "input": "6",
        "output": "36"
      },
      {
        "input": "7",
        "output": "49"
      },
      {
        "input": "8",
        "output": "64"
      },
      {
        "input": "9",
        "output": "81"
      },
      {
        "input": "11",
        "output": "121"
      },
      {
        "input": "12",
        "output": "144"
      },
      {
        "input": " 1 ",
        "output": "1"
      },
      {
        "input": " 2 ",
        "output": "4"
      },
      {
        "input": " 5 ",
        "output": "25"
      },
      {
        "input": " 10 ",
        "output": "100"
      },
      {
        "input": " 3 ",
        "output": "9"
      },
      {
        "input": " 4 ",
        "output": "16"
      },
      {
        "input": " 6 ",
        "output": "36"
      },
      {
        "input": " 7 ",
        "output": "49"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "strict-pairs",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "嚴格遞增配對",
      "en": "Increasing pairs"
    },
    "description": {
      "zh": "1≤n≤12，計算 1≤i<j≤n 的配對數。",
      "en": "Count pairs with 1≤i<j≤n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nfor i in 1..n\n    for j in 1..n\n        if i < j\n            count += 1\nsay count",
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
        "input": "5",
        "output": "10"
      },
      {
        "input": "10",
        "output": "45"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "4",
        "output": "6"
      },
      {
        "input": "6",
        "output": "15"
      },
      {
        "input": "7",
        "output": "21"
      },
      {
        "input": "8",
        "output": "28"
      },
      {
        "input": "9",
        "output": "36"
      },
      {
        "input": "11",
        "output": "55"
      },
      {
        "input": "12",
        "output": "66"
      },
      {
        "input": " 1 ",
        "output": "0"
      },
      {
        "input": " 2 ",
        "output": "1"
      },
      {
        "input": " 5 ",
        "output": "10"
      },
      {
        "input": " 10 ",
        "output": "45"
      },
      {
        "input": " 3 ",
        "output": "3"
      },
      {
        "input": " 4 ",
        "output": "6"
      },
      {
        "input": " 6 ",
        "output": "15"
      },
      {
        "input": " 7 ",
        "output": "21"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "diagonal",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "對角線格子",
      "en": "Diagonal cells"
    },
    "description": {
      "zh": "1≤n≤10，計算 n×n 格子中 i=j 的數量。",
      "en": "Count diagonal cells in an n×n grid."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nfor i in 1..n\n    for j in 1..n\n        if i == j\n            count += 1\nsay count",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "5",
        "output": "5"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "4",
        "output": "4"
      },
      {
        "input": "6",
        "output": "6"
      },
      {
        "input": "7",
        "output": "7"
      },
      {
        "input": "8",
        "output": "8"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": " 1 ",
        "output": "1"
      },
      {
        "input": " 2 ",
        "output": "2"
      },
      {
        "input": " 5 ",
        "output": "5"
      },
      {
        "input": " 10 ",
        "output": "10"
      },
      {
        "input": " 3 ",
        "output": "3"
      },
      {
        "input": " 4 ",
        "output": "4"
      },
      {
        "input": " 6 ",
        "output": "6"
      },
      {
        "input": " 7 ",
        "output": "7"
      },
      {
        "input": " 8 ",
        "output": "8"
      },
      {
        "input": " 9 ",
        "output": "9"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "sum-until",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "累加到門檻",
      "en": "Reach a threshold"
    },
    "description": {
      "zh": "1≤n≤100，求最小 k 使 1+...+k≥n。",
      "en": "Find smallest k with triangular sum ≥ n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nk = 0\ntotal = 0\nwhile total < n\n    k += 1\n    total += k\nsay k",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "5",
        "output": "3"
      },
      {
        "input": "10",
        "output": "4"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "3"
      },
      {
        "input": "6",
        "output": "3"
      },
      {
        "input": "7",
        "output": "4"
      },
      {
        "input": "8",
        "output": "4"
      },
      {
        "input": "9",
        "output": "4"
      },
      {
        "input": "11",
        "output": "5"
      },
      {
        "input": "12",
        "output": "5"
      },
      {
        "input": "13",
        "output": "5"
      },
      {
        "input": "14",
        "output": "5"
      },
      {
        "input": "19",
        "output": "6"
      },
      {
        "input": "20",
        "output": "6"
      },
      {
        "input": "21",
        "output": "6"
      },
      {
        "input": "25",
        "output": "7"
      },
      {
        "input": "49",
        "output": "10"
      },
      {
        "input": "50",
        "output": "10"
      },
      {
        "input": "51",
        "output": "10"
      },
      {
        "input": "97",
        "output": "14"
      },
      {
        "input": "98",
        "output": "14"
      },
      {
        "input": "99",
        "output": "14"
      },
      {
        "input": "100",
        "output": "14"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "range-product",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "區間乘積",
      "en": "Range product"
    },
    "description": {
      "zh": "1≤a≤b≤8，輸出 a 至 b 的乘積。",
      "en": "Multiply integers from a to b, 1≤a≤b≤8."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nanswer = 1\nfor i in a..b\n    answer *= i\nsay answer",
    "cases": [
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "2 4",
        "output": "24"
      },
      {
        "input": "3 5",
        "output": "60"
      },
      {
        "input": "1 8",
        "output": "40320"
      },
      {
        "input": "1 2",
        "output": "2"
      },
      {
        "input": "1 3",
        "output": "6"
      },
      {
        "input": "1 4",
        "output": "24"
      },
      {
        "input": "1 5",
        "output": "120"
      },
      {
        "input": "1 6",
        "output": "720"
      },
      {
        "input": "1 7",
        "output": "5040"
      },
      {
        "input": "2 2",
        "output": "2"
      },
      {
        "input": "2 3",
        "output": "6"
      },
      {
        "input": "2 5",
        "output": "120"
      },
      {
        "input": "2 6",
        "output": "720"
      },
      {
        "input": "2 7",
        "output": "5040"
      },
      {
        "input": "2 8",
        "output": "40320"
      },
      {
        "input": "3 3",
        "output": "3"
      },
      {
        "input": "3 4",
        "output": "12"
      },
      {
        "input": "3 6",
        "output": "360"
      },
      {
        "input": "3 7",
        "output": "2520"
      },
      {
        "input": "3 8",
        "output": "20160"
      },
      {
        "input": "4 4",
        "output": "4"
      },
      {
        "input": "4 5",
        "output": "20"
      },
      {
        "input": "4 6",
        "output": "120"
      },
      {
        "input": "4 7",
        "output": "840"
      },
      {
        "input": "4 8",
        "output": "6720"
      },
      {
        "input": "5 5",
        "output": "5"
      },
      {
        "input": "5 6",
        "output": "30"
      },
      {
        "input": "5 7",
        "output": "210"
      },
      {
        "input": "5 8",
        "output": "1680"
      },
      {
        "input": "6 6",
        "output": "6"
      },
      {
        "input": "6 7",
        "output": "42"
      },
      {
        "input": "6 8",
        "output": "336"
      },
      {
        "input": "7 7",
        "output": "7"
      },
      {
        "input": "7 8",
        "output": "56"
      },
      {
        "input": "8 8",
        "output": "8"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
        "input": "1",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 1",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "digit-sum",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "各位數總和",
      "en": "Digit sum"
    },
    "description": {
      "zh": "0≤n≤99999，輸出各位數總和。",
      "en": "Sum decimal digits of n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nwhile n > 0\n    d = n % 10\n    total += d\n    n = (n - d) / 10\nsay total",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "123",
        "output": "6"
      },
      {
        "input": "90876",
        "output": "30"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "10",
        "output": "1"
      },
      {
        "input": "11",
        "output": "2"
      },
      {
        "input": "99",
        "output": "18"
      },
      {
        "input": "100",
        "output": "1"
      },
      {
        "input": "101",
        "output": "2"
      },
      {
        "input": "109",
        "output": "10"
      },
      {
        "input": "110",
        "output": "2"
      },
      {
        "input": "111",
        "output": "3"
      },
      {
        "input": "1000",
        "output": "1"
      },
      {
        "input": "1001",
        "output": "2"
      },
      {
        "input": "1010",
        "output": "2"
      },
      {
        "input": "9009",
        "output": "18"
      },
      {
        "input": "9999",
        "output": "36"
      },
      {
        "input": "10000",
        "output": "1"
      },
      {
        "input": "10001",
        "output": "2"
      },
      {
        "input": "90909",
        "output": "27"
      },
      {
        "input": "98765",
        "output": "35"
      },
      {
        "input": "99998",
        "output": "44"
      },
      {
        "input": "99999",
        "output": "45"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "digit-count",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "位數計算",
      "en": "Digit count"
    },
    "description": {
      "zh": "0≤n≤99999，輸出十進位位數（0 為一位）。",
      "en": "Count decimal digits, with 0 having one digit."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 1\nwhile n >= 10\n    n = (n - n % 10) / 10\n    count += 1\nsay count",
    "cases": [
      {
        "input": "0",
        "output": "1"
      },
      {
        "input": "9",
        "output": "1"
      },
      {
        "input": "123",
        "output": "3"
      },
      {
        "input": "10000",
        "output": "5"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "1"
      },
      {
        "input": "10",
        "output": "2"
      },
      {
        "input": "11",
        "output": "2"
      },
      {
        "input": "99",
        "output": "2"
      },
      {
        "input": "100",
        "output": "3"
      },
      {
        "input": "101",
        "output": "3"
      },
      {
        "input": "109",
        "output": "3"
      },
      {
        "input": "110",
        "output": "3"
      },
      {
        "input": "111",
        "output": "3"
      },
      {
        "input": "1000",
        "output": "4"
      },
      {
        "input": "1001",
        "output": "4"
      },
      {
        "input": "1010",
        "output": "4"
      },
      {
        "input": "9009",
        "output": "4"
      },
      {
        "input": "9999",
        "output": "4"
      },
      {
        "input": "10001",
        "output": "5"
      },
      {
        "input": "90909",
        "output": "5"
      },
      {
        "input": "98765",
        "output": "5"
      },
      {
        "input": "99998",
        "output": "5"
      },
      {
        "input": "99999",
        "output": "5"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "reverse-number",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "數字反轉",
      "en": "Reverse digits"
    },
    "description": {
      "zh": "0≤n≤99999，反轉十進位數字，忽略前導零。",
      "en": "Reverse decimal digits, dropping leading zeros."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nanswer = 0\nwhile n > 0\n    d = n % 10\n    answer = answer * 10 + d\n    n = (n - d) / 10\nsay answer",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "12",
        "output": "21"
      },
      {
        "input": "1200",
        "output": "21"
      },
      {
        "input": "98765",
        "output": "56789"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "10",
        "output": "1"
      },
      {
        "input": "11",
        "output": "11"
      },
      {
        "input": "99",
        "output": "99"
      },
      {
        "input": "100",
        "output": "1"
      },
      {
        "input": "101",
        "output": "101"
      },
      {
        "input": "109",
        "output": "901"
      },
      {
        "input": "110",
        "output": "11"
      },
      {
        "input": "111",
        "output": "111"
      },
      {
        "input": "123",
        "output": "321"
      },
      {
        "input": "1000",
        "output": "1"
      },
      {
        "input": "1001",
        "output": "1001"
      },
      {
        "input": "1010",
        "output": "101"
      },
      {
        "input": "9009",
        "output": "9009"
      },
      {
        "input": "9999",
        "output": "9999"
      },
      {
        "input": "10000",
        "output": "1"
      },
      {
        "input": "10001",
        "output": "10001"
      },
      {
        "input": "90909",
        "output": "90909"
      },
      {
        "input": "99998",
        "output": "89999"
      },
      {
        "input": "99999",
        "output": "99999"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "palindrome",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "迴文數字",
      "en": "Numeric palindrome"
    },
    "description": {
      "zh": "0≤n≤99999，迴文輸出 Yes，否則 No。",
      "en": "Print Yes if decimal digits form a palindrome."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\noriginal = n\nanswer = 0\nwhile n > 0\n    d = n % 10\n    answer = answer * 10 + d\n    n = (n - d) / 10\nif answer == original\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "0",
        "output": "Yes"
      },
      {
        "input": "121",
        "output": "Yes"
      },
      {
        "input": "123",
        "output": "No"
      },
      {
        "input": "1001",
        "output": "Yes"
      },
      {
        "input": "1",
        "output": "Yes"
      },
      {
        "input": "2",
        "output": "Yes"
      },
      {
        "input": "9",
        "output": "Yes"
      },
      {
        "input": "10",
        "output": "No"
      },
      {
        "input": "11",
        "output": "Yes"
      },
      {
        "input": "99",
        "output": "Yes"
      },
      {
        "input": "100",
        "output": "No"
      },
      {
        "input": "101",
        "output": "Yes"
      },
      {
        "input": "109",
        "output": "No"
      },
      {
        "input": "110",
        "output": "No"
      },
      {
        "input": "111",
        "output": "Yes"
      },
      {
        "input": "1000",
        "output": "No"
      },
      {
        "input": "1010",
        "output": "No"
      },
      {
        "input": "9009",
        "output": "Yes"
      },
      {
        "input": "9999",
        "output": "Yes"
      },
      {
        "input": "10000",
        "output": "No"
      },
      {
        "input": "10001",
        "output": "Yes"
      },
      {
        "input": "90909",
        "output": "Yes"
      },
      {
        "input": "98765",
        "output": "No"
      },
      {
        "input": "99998",
        "output": "No"
      },
      {
        "input": "99999",
        "output": "Yes"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "digit-product",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "各位數乘積",
      "en": "Digit product"
    },
    "description": {
      "zh": "1≤n≤99999，輸出各位數乘積。",
      "en": "Multiply the digits of positive n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nanswer = 1\nwhile n > 0\n    d = n % 10\n    answer *= d\n    n = (n - d) / 10\nsay answer",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "123",
        "output": "6"
      },
      {
        "input": "105",
        "output": "0"
      },
      {
        "input": "9999",
        "output": "6561"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "10",
        "output": "0"
      },
      {
        "input": "11",
        "output": "1"
      },
      {
        "input": "99",
        "output": "81"
      },
      {
        "input": "100",
        "output": "0"
      },
      {
        "input": "101",
        "output": "0"
      },
      {
        "input": "109",
        "output": "0"
      },
      {
        "input": "110",
        "output": "0"
      },
      {
        "input": "111",
        "output": "1"
      },
      {
        "input": "1000",
        "output": "0"
      },
      {
        "input": "1001",
        "output": "0"
      },
      {
        "input": "1010",
        "output": "0"
      },
      {
        "input": "9009",
        "output": "0"
      },
      {
        "input": "10000",
        "output": "0"
      },
      {
        "input": "10001",
        "output": "0"
      },
      {
        "input": "90909",
        "output": "0"
      },
      {
        "input": "98765",
        "output": "15120"
      },
      {
        "input": "99998",
        "output": "52488"
      },
      {
        "input": "99999",
        "output": "59049"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "digit-max",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "最大位數",
      "en": "Largest digit"
    },
    "description": {
      "zh": "0≤n≤99999，輸出最大的十進位數字。",
      "en": "Print the largest decimal digit."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nbest = 0\nwhile n > 0\n    d = n % 10\n    if d > best\n        best = d\n    n = (n - d) / 10\nsay best",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "123",
        "output": "3"
      },
      {
        "input": "109",
        "output": "9"
      },
      {
        "input": "8888",
        "output": "8"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "10",
        "output": "1"
      },
      {
        "input": "11",
        "output": "1"
      },
      {
        "input": "99",
        "output": "9"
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
        "input": "110",
        "output": "1"
      },
      {
        "input": "111",
        "output": "1"
      },
      {
        "input": "1000",
        "output": "1"
      },
      {
        "input": "1001",
        "output": "1"
      },
      {
        "input": "1010",
        "output": "1"
      },
      {
        "input": "9009",
        "output": "9"
      },
      {
        "input": "9999",
        "output": "9"
      },
      {
        "input": "10000",
        "output": "1"
      },
      {
        "input": "10001",
        "output": "1"
      },
      {
        "input": "90909",
        "output": "9"
      },
      {
        "input": "98765",
        "output": "9"
      },
      {
        "input": "99998",
        "output": "9"
      },
      {
        "input": "99999",
        "output": "9"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "digit-zeros",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "零的數量",
      "en": "Count zero digits"
    },
    "description": {
      "zh": "1≤n≤99999，輸出數字 0 出現次數。",
      "en": "Count zero digits in positive n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nwhile n > 0\n    d = n % 10\n    if d == 0\n        count += 1\n    n = (n - d) / 10\nsay count",
    "cases": [
      {
        "input": "1",
        "output": "0"
      },
      {
        "input": "100",
        "output": "2"
      },
      {
        "input": "1010",
        "output": "2"
      },
      {
        "input": "9876",
        "output": "0"
      },
      {
        "input": "2",
        "output": "0"
      },
      {
        "input": "9",
        "output": "0"
      },
      {
        "input": "10",
        "output": "1"
      },
      {
        "input": "11",
        "output": "0"
      },
      {
        "input": "99",
        "output": "0"
      },
      {
        "input": "101",
        "output": "1"
      },
      {
        "input": "109",
        "output": "1"
      },
      {
        "input": "110",
        "output": "1"
      },
      {
        "input": "111",
        "output": "0"
      },
      {
        "input": "123",
        "output": "0"
      },
      {
        "input": "1000",
        "output": "3"
      },
      {
        "input": "1001",
        "output": "2"
      },
      {
        "input": "9009",
        "output": "2"
      },
      {
        "input": "9999",
        "output": "0"
      },
      {
        "input": "10000",
        "output": "4"
      },
      {
        "input": "10001",
        "output": "3"
      },
      {
        "input": "90909",
        "output": "2"
      },
      {
        "input": "98765",
        "output": "0"
      },
      {
        "input": "99998",
        "output": "0"
      },
      {
        "input": "99999",
        "output": "0"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "divisors",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "因數數量",
      "en": "Divisor count"
    },
    "description": {
      "zh": "1≤n≤100，輸出正因數數量。",
      "en": "Count positive divisors."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nfor i in 1..n\n    if n % i == 0\n        count += 1\nsay count",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "7",
        "output": "2"
      },
      {
        "input": "12",
        "output": "6"
      },
      {
        "input": "36",
        "output": "9"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "3"
      },
      {
        "input": "5",
        "output": "2"
      },
      {
        "input": "6",
        "output": "4"
      },
      {
        "input": "8",
        "output": "4"
      },
      {
        "input": "9",
        "output": "3"
      },
      {
        "input": "10",
        "output": "4"
      },
      {
        "input": "11",
        "output": "2"
      },
      {
        "input": "13",
        "output": "2"
      },
      {
        "input": "14",
        "output": "4"
      },
      {
        "input": "19",
        "output": "2"
      },
      {
        "input": "20",
        "output": "6"
      },
      {
        "input": "21",
        "output": "4"
      },
      {
        "input": "25",
        "output": "3"
      },
      {
        "input": "49",
        "output": "3"
      },
      {
        "input": "50",
        "output": "6"
      },
      {
        "input": "51",
        "output": "4"
      },
      {
        "input": "97",
        "output": "2"
      },
      {
        "input": "98",
        "output": "6"
      },
      {
        "input": "99",
        "output": "6"
      },
      {
        "input": "100",
        "output": "9"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "divisor-sum",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "因數總和",
      "en": "Divisor sum"
    },
    "description": {
      "zh": "1≤n≤100，輸出正因數總和。",
      "en": "Sum positive divisors."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\nfor i in 1..n\n    if n % i == 0\n        total += i\nsay total",
    "cases": [
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "3"
      },
      {
        "input": "5",
        "output": "6"
      },
      {
        "input": "10",
        "output": "18"
      },
      {
        "input": "3",
        "output": "4"
      },
      {
        "input": "4",
        "output": "7"
      },
      {
        "input": "6",
        "output": "12"
      },
      {
        "input": "7",
        "output": "8"
      },
      {
        "input": "8",
        "output": "15"
      },
      {
        "input": "9",
        "output": "13"
      },
      {
        "input": "11",
        "output": "12"
      },
      {
        "input": "12",
        "output": "28"
      },
      {
        "input": "13",
        "output": "14"
      },
      {
        "input": "14",
        "output": "24"
      },
      {
        "input": "19",
        "output": "20"
      },
      {
        "input": "20",
        "output": "42"
      },
      {
        "input": "21",
        "output": "32"
      },
      {
        "input": "25",
        "output": "31"
      },
      {
        "input": "49",
        "output": "57"
      },
      {
        "input": "50",
        "output": "93"
      },
      {
        "input": "51",
        "output": "72"
      },
      {
        "input": "97",
        "output": "98"
      },
      {
        "input": "98",
        "output": "171"
      },
      {
        "input": "99",
        "output": "156"
      },
      {
        "input": "100",
        "output": "217"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "prime",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "質數判定",
      "en": "Primality"
    },
    "description": {
      "zh": "1≤n≤100，質數輸出 Yes，否則 No。",
      "en": "Print Yes for primes, otherwise No."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nok = n >= 2\ni = 2\nwhile i * i <= n\n    if n % i == 0\n        ok = false\n        break\n    i += 1\nif ok\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1",
        "output": "No"
      },
      {
        "input": "2",
        "output": "Yes"
      },
      {
        "input": "49",
        "output": "No"
      },
      {
        "input": "97",
        "output": "Yes"
      },
      {
        "input": "3",
        "output": "Yes"
      },
      {
        "input": "4",
        "output": "No"
      },
      {
        "input": "5",
        "output": "Yes"
      },
      {
        "input": "6",
        "output": "No"
      },
      {
        "input": "7",
        "output": "Yes"
      },
      {
        "input": "8",
        "output": "No"
      },
      {
        "input": "9",
        "output": "No"
      },
      {
        "input": "10",
        "output": "No"
      },
      {
        "input": "11",
        "output": "Yes"
      },
      {
        "input": "12",
        "output": "No"
      },
      {
        "input": "13",
        "output": "Yes"
      },
      {
        "input": "14",
        "output": "No"
      },
      {
        "input": "19",
        "output": "Yes"
      },
      {
        "input": "20",
        "output": "No"
      },
      {
        "input": "21",
        "output": "No"
      },
      {
        "input": "25",
        "output": "No"
      },
      {
        "input": "50",
        "output": "No"
      },
      {
        "input": "51",
        "output": "No"
      },
      {
        "input": "98",
        "output": "No"
      },
      {
        "input": "99",
        "output": "No"
      },
      {
        "input": "100",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "perfect",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "完全數",
      "en": "Perfect number"
    },
    "description": {
      "zh": "1≤n≤100，若正真因數總和等於 n，輸出 Yes。",
      "en": "Print Yes if proper positive divisors sum to n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntotal = 0\ni = 1\nwhile i < n\n    if n % i == 0\n        total += i\n    i += 1\nif total == n\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1",
        "output": "No"
      },
      {
        "input": "6",
        "output": "Yes"
      },
      {
        "input": "12",
        "output": "No"
      },
      {
        "input": "28",
        "output": "Yes"
      },
      {
        "input": "2",
        "output": "No"
      },
      {
        "input": "3",
        "output": "No"
      },
      {
        "input": "4",
        "output": "No"
      },
      {
        "input": "5",
        "output": "No"
      },
      {
        "input": "7",
        "output": "No"
      },
      {
        "input": "8",
        "output": "No"
      },
      {
        "input": "9",
        "output": "No"
      },
      {
        "input": "10",
        "output": "No"
      },
      {
        "input": "11",
        "output": "No"
      },
      {
        "input": "13",
        "output": "No"
      },
      {
        "input": "14",
        "output": "No"
      },
      {
        "input": "19",
        "output": "No"
      },
      {
        "input": "20",
        "output": "No"
      },
      {
        "input": "21",
        "output": "No"
      },
      {
        "input": "25",
        "output": "No"
      },
      {
        "input": "49",
        "output": "No"
      },
      {
        "input": "50",
        "output": "No"
      },
      {
        "input": "51",
        "output": "No"
      },
      {
        "input": "97",
        "output": "No"
      },
      {
        "input": "98",
        "output": "No"
      },
      {
        "input": "99",
        "output": "No"
      },
      {
        "input": "100",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "square-test",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "完全平方數",
      "en": "Perfect square"
    },
    "description": {
      "zh": "0≤n≤1000，若 n 為整數平方輸出 Yes。",
      "en": "Print Yes for a perfect square."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ni = 0\nwhile i * i < n\n    i += 1\nif i * i == n\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "0",
        "output": "Yes"
      },
      {
        "input": "1",
        "output": "Yes"
      },
      {
        "input": "15",
        "output": "No"
      },
      {
        "input": "100",
        "output": "Yes"
      },
      {
        "input": "2",
        "output": "No"
      },
      {
        "input": "3",
        "output": "No"
      },
      {
        "input": "4",
        "output": "Yes"
      },
      {
        "input": "8",
        "output": "No"
      },
      {
        "input": "9",
        "output": "Yes"
      },
      {
        "input": "10",
        "output": "No"
      },
      {
        "input": "16",
        "output": "Yes"
      },
      {
        "input": "17",
        "output": "No"
      },
      {
        "input": "24",
        "output": "No"
      },
      {
        "input": "25",
        "output": "Yes"
      },
      {
        "input": "26",
        "output": "No"
      },
      {
        "input": "99",
        "output": "No"
      },
      {
        "input": "101",
        "output": "No"
      },
      {
        "input": "899",
        "output": "No"
      },
      {
        "input": "900",
        "output": "Yes"
      },
      {
        "input": "961",
        "output": "Yes"
      },
      {
        "input": "962",
        "output": "No"
      },
      {
        "input": "999",
        "output": "No"
      },
      {
        "input": "1000",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "is-power-two",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "二的冪判定",
      "en": "Power of two test"
    },
    "description": {
      "zh": "1≤n≤1024，若 n 為 2 的非負整數次方輸出 Yes。",
      "en": "Print Yes for powers of two."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nwhile n % 2 == 0\n    n /= 2\nif n == 1\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1",
        "output": "Yes"
      },
      {
        "input": "2",
        "output": "Yes"
      },
      {
        "input": "12",
        "output": "No"
      },
      {
        "input": "1024",
        "output": "Yes"
      },
      {
        "input": "3",
        "output": "No"
      },
      {
        "input": "4",
        "output": "Yes"
      },
      {
        "input": "5",
        "output": "No"
      },
      {
        "input": "8",
        "output": "Yes"
      },
      {
        "input": "9",
        "output": "No"
      },
      {
        "input": "16",
        "output": "Yes"
      },
      {
        "input": "17",
        "output": "No"
      },
      {
        "input": "32",
        "output": "Yes"
      },
      {
        "input": "33",
        "output": "No"
      },
      {
        "input": "64",
        "output": "Yes"
      },
      {
        "input": "65",
        "output": "No"
      },
      {
        "input": "128",
        "output": "Yes"
      },
      {
        "input": "129",
        "output": "No"
      },
      {
        "input": "256",
        "output": "Yes"
      },
      {
        "input": "257",
        "output": "No"
      },
      {
        "input": "512",
        "output": "Yes"
      },
      {
        "input": "513",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "binary-ones",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "二進位 1 的數量",
      "en": "Binary population count"
    },
    "description": {
      "zh": "0≤n≤1000，計算二進位表示中 1 的個數。",
      "en": "Count ones in binary representation."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nwhile n > 0\n    d = n % 2\n    count += d\n    n = (n - d) / 2\nsay count",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7",
        "output": "3"
      },
      {
        "input": "8",
        "output": "1"
      },
      {
        "input": "255",
        "output": "8"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "1"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "1"
      },
      {
        "input": "9",
        "output": "2"
      },
      {
        "input": "15",
        "output": "4"
      },
      {
        "input": "16",
        "output": "1"
      },
      {
        "input": "17",
        "output": "2"
      },
      {
        "input": "31",
        "output": "5"
      },
      {
        "input": "32",
        "output": "1"
      },
      {
        "input": "63",
        "output": "6"
      },
      {
        "input": "64",
        "output": "1"
      },
      {
        "input": "127",
        "output": "7"
      },
      {
        "input": "128",
        "output": "1"
      },
      {
        "input": "256",
        "output": "1"
      },
      {
        "input": "511",
        "output": "9"
      },
      {
        "input": "512",
        "output": "1"
      },
      {
        "input": "999",
        "output": "8"
      },
      {
        "input": "1000",
        "output": "6"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "trailing-zero",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "階乘尾端零",
      "en": "Factorial trailing zeros"
    },
    "description": {
      "zh": "1≤n≤100，輸出 n! 尾端的 0 數量，不直接計算階乘。",
      "en": "Count trailing zeros of n! without computing factorial."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nwhile n >= 5\n    n = (n - n % 5) / 5\n    count += n\nsay count",
    "cases": [
      {
        "input": "1",
        "output": "0"
      },
      {
        "input": "5",
        "output": "1"
      },
      {
        "input": "25",
        "output": "6"
      },
      {
        "input": "100",
        "output": "24"
      },
      {
        "input": "2",
        "output": "0"
      },
      {
        "input": "3",
        "output": "0"
      },
      {
        "input": "4",
        "output": "0"
      },
      {
        "input": "6",
        "output": "1"
      },
      {
        "input": "7",
        "output": "1"
      },
      {
        "input": "8",
        "output": "1"
      },
      {
        "input": "9",
        "output": "1"
      },
      {
        "input": "10",
        "output": "2"
      },
      {
        "input": "11",
        "output": "2"
      },
      {
        "input": "12",
        "output": "2"
      },
      {
        "input": "13",
        "output": "2"
      },
      {
        "input": "14",
        "output": "2"
      },
      {
        "input": "19",
        "output": "3"
      },
      {
        "input": "20",
        "output": "4"
      },
      {
        "input": "21",
        "output": "4"
      },
      {
        "input": "49",
        "output": "10"
      },
      {
        "input": "50",
        "output": "12"
      },
      {
        "input": "51",
        "output": "12"
      },
      {
        "input": "97",
        "output": "22"
      },
      {
        "input": "98",
        "output": "22"
      },
      {
        "input": "99",
        "output": "22"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "collatz",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "3n+1 步數",
      "en": "Collatz steps"
    },
    "description": {
      "zh": "1≤n≤100，偶數除 2、奇數乘 3 加 1，直到 1，輸出步數。",
      "en": "Count Collatz steps to 1, 1≤n≤100."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsteps = 0\nwhile n != 1\n    if n % 2 == 0\n        n /= 2\n    else\n        n = n * 3 + 1\n    steps += 1\nsay steps",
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
        "input": "3",
        "output": "7"
      },
      {
        "input": "7",
        "output": "16"
      },
      {
        "input": "27",
        "output": "111"
      },
      {
        "input": "4",
        "output": "2"
      },
      {
        "input": "5",
        "output": "5"
      },
      {
        "input": "6",
        "output": "8"
      },
      {
        "input": "8",
        "output": "3"
      },
      {
        "input": "9",
        "output": "19"
      },
      {
        "input": "10",
        "output": "6"
      },
      {
        "input": "16",
        "output": "4"
      },
      {
        "input": "19",
        "output": "20"
      },
      {
        "input": "25",
        "output": "23"
      },
      {
        "input": "26",
        "output": "10"
      },
      {
        "input": "31",
        "output": "106"
      },
      {
        "input": "63",
        "output": "107"
      },
      {
        "input": "64",
        "output": "6"
      },
      {
        "input": "73",
        "output": "115"
      },
      {
        "input": "97",
        "output": "118"
      },
      {
        "input": "99",
        "output": "25"
      },
      {
        "input": "100",
        "output": "25"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "next-prime",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "下一個質數",
      "en": "Next prime"
    },
    "description": {
      "zh": "1≤n≤100，輸出嚴格大於 n 的最小質數。",
      "en": "Find smallest prime strictly larger than n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nn += 1\nwhile true\n    ok = true\n    i = 2\n    while i * i <= n\n        if n % i == 0\n            ok = false\n            break\n        i += 1\n    if ok\n        break\n    n += 1\nsay n",
    "cases": [
      {
        "input": "1",
        "output": "2"
      },
      {
        "input": "2",
        "output": "3"
      },
      {
        "input": "10",
        "output": "11"
      },
      {
        "input": "97",
        "output": "101"
      },
      {
        "input": "3",
        "output": "5"
      },
      {
        "input": "4",
        "output": "5"
      },
      {
        "input": "5",
        "output": "7"
      },
      {
        "input": "6",
        "output": "7"
      },
      {
        "input": "7",
        "output": "11"
      },
      {
        "input": "8",
        "output": "11"
      },
      {
        "input": "9",
        "output": "11"
      },
      {
        "input": "11",
        "output": "13"
      },
      {
        "input": "12",
        "output": "13"
      },
      {
        "input": "13",
        "output": "17"
      },
      {
        "input": "14",
        "output": "17"
      },
      {
        "input": "19",
        "output": "23"
      },
      {
        "input": "20",
        "output": "23"
      },
      {
        "input": "21",
        "output": "23"
      },
      {
        "input": "25",
        "output": "29"
      },
      {
        "input": "49",
        "output": "53"
      },
      {
        "input": "50",
        "output": "53"
      },
      {
        "input": "51",
        "output": "53"
      },
      {
        "input": "98",
        "output": "101"
      },
      {
        "input": "99",
        "output": "101"
      },
      {
        "input": "100",
        "output": "101"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "count-prime",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "質數計數",
      "en": "Count primes"
    },
    "description": {
      "zh": "1≤n≤40，計算不超過 n 的質數數量。",
      "en": "Count primes up to n, 1≤n≤40."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ncount = 0\nfor k in 1..n\n    ok = k >= 2\n    i = 2\n    while i * i <= k\n        if k % i == 0\n            ok = false\n            break\n        i += 1\n    if ok\n        count += 1\nsay count",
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
        "input": "10",
        "output": "4"
      },
      {
        "input": "40",
        "output": "12"
      },
      {
        "input": "3",
        "output": "2"
      },
      {
        "input": "4",
        "output": "2"
      },
      {
        "input": "5",
        "output": "3"
      },
      {
        "input": "6",
        "output": "3"
      },
      {
        "input": "7",
        "output": "4"
      },
      {
        "input": "8",
        "output": "4"
      },
      {
        "input": "9",
        "output": "4"
      },
      {
        "input": "11",
        "output": "5"
      },
      {
        "input": "12",
        "output": "5"
      },
      {
        "input": "13",
        "output": "6"
      },
      {
        "input": "14",
        "output": "6"
      },
      {
        "input": "15",
        "output": "6"
      },
      {
        "input": "16",
        "output": "6"
      },
      {
        "input": "17",
        "output": "7"
      },
      {
        "input": "18",
        "output": "7"
      },
      {
        "input": "19",
        "output": "8"
      },
      {
        "input": "20",
        "output": "8"
      },
      {
        "input": "29",
        "output": "10"
      },
      {
        "input": "39",
        "output": "12"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
    "id": "gcd",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "最大公因數",
      "en": "Greatest common divisor"
    },
    "description": {
      "zh": "1≤a,b≤10000，輸出最大公因數。",
      "en": "Find GCD of two positive integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nwhile b != 0\n    r = a % b\n    a = b\n    b = r\nsay a",
    "cases": [
      {
        "input": "48 18",
        "output": "6"
      },
      {
        "input": "7 13",
        "output": "1"
      },
      {
        "input": "12 12",
        "output": "12"
      },
      {
        "input": "10000 2500",
        "output": "2500"
      },
      {
        "input": "1 1",
        "output": "1"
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
        "input": "7 7",
        "output": "7"
      },
      {
        "input": "8 1",
        "output": "1"
      },
      {
        "input": "9 9",
        "output": "9"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
        "input": "48",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 18",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "lcm",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "最小公倍數",
      "en": "Least common multiple"
    },
    "description": {
      "zh": "1≤a,b≤100，求最小公倍數。",
      "en": "Find LCM of two positive integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "輸出題目指定的結果，不加提示。",
      "en": "Print only the required result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nproduct = a * b\nwhile b != 0\n    r = a % b\n    a = b\n    b = r\nsay product / a",
    "cases": [
      {
        "input": "3 4",
        "output": "12"
      },
      {
        "input": "6 9",
        "output": "18"
      },
      {
        "input": "7 7",
        "output": "7"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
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
  }
];
