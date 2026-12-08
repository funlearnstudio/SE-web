export const advancedPractice = [
  {
    "id": "array-sum",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "陣列總和",
      "en": "Array sum"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出 n 筆元素總和。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Sum the n elements."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ntotal = 0\nfor x in a\n    total += x\nsay total",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "24"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-26"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "3"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "2"
      },
      {
        "input": "2 1 -1",
        "output": "0"
      },
      {
        "input": "2 -1 1",
        "output": "0"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-6"
      },
      {
        "input": "3 3 2 1",
        "output": "6"
      },
      {
        "input": "3 1 2 3",
        "output": "6"
      },
      {
        "input": "3 1 2 1",
        "output": "4"
      },
      {
        "input": "4 1 2 2 1",
        "output": "6"
      },
      {
        "input": "4 2 1 2 1",
        "output": "6"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-30000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "30000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "465"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "465"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "0"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "0"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-6"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "0"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-max",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "陣列最大值",
      "en": "Array maximum"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出最大元素。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print maximum element."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nbest = a[0]\nfor x in a\n    if x > best\n        best = x\nsay best",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "9"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-3"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "1"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1"
      },
      {
        "input": "2 1 -1",
        "output": "1"
      },
      {
        "input": "2 -1 1",
        "output": "1"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-1"
      },
      {
        "input": "3 3 2 1",
        "output": "3"
      },
      {
        "input": "3 1 2 3",
        "output": "3"
      },
      {
        "input": "3 1 2 1",
        "output": "2"
      },
      {
        "input": "4 1 2 2 1",
        "output": "2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "30"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "30"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "14"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-min",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "陣列最小值",
      "en": "Array minimum"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出最小元素。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print minimum element."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nbest = a[0]\nfor x in a\n    if x < best\n        best = x\nsay best",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "2"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-10"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "0"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1"
      },
      {
        "input": "2 1 -1",
        "output": "-1"
      },
      {
        "input": "2 -1 1",
        "output": "-1"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-3"
      },
      {
        "input": "3 3 2 1",
        "output": "1"
      },
      {
        "input": "3 1 2 3",
        "output": "1"
      },
      {
        "input": "3 1 2 1",
        "output": "1"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1"
      },
      {
        "input": "4 2 1 2 1",
        "output": "1"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "-1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "1"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "1"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "-1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "-1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "-1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-3"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "-14"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-range",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "極差",
      "en": "Array range"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出最大值減最小值。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print max minus min."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nlo = a[0]\nhi = a[0]\nfor x in a\n    if x < lo\n        lo = x\n    if x > hi\n        hi = x\nsay hi - lo",
    "cases": [
      {
        "input": "1 5",
        "output": "0"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "7"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "7"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "1"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "0"
      },
      {
        "input": "1 -1000",
        "output": "0"
      },
      {
        "input": "2 1 1",
        "output": "0"
      },
      {
        "input": "2 1 -1",
        "output": "2"
      },
      {
        "input": "2 -1 1",
        "output": "2"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "2"
      },
      {
        "input": "3 3 2 1",
        "output": "2"
      },
      {
        "input": "3 1 2 3",
        "output": "2"
      },
      {
        "input": "3 1 2 1",
        "output": "1"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1"
      },
      {
        "input": "4 2 1 2 1",
        "output": "1"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "2000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "0"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "0"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "29"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "29"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "2000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "2"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "2000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "2"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "28"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-even",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "偶數元素數量",
      "en": "Count even elements"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出偶數元素數量。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Count even elements."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ncount = 0\nfor x in a\n    if x % 2 == 0\n        count += 1\nsay count",
    "cases": [
      {
        "input": "1 5",
        "output": "0"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "3"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "2"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "3"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1000",
        "output": "1"
      },
      {
        "input": "1 -1000",
        "output": "1"
      },
      {
        "input": "2 1 1",
        "output": "0"
      },
      {
        "input": "2 1 -1",
        "output": "0"
      },
      {
        "input": "2 -1 1",
        "output": "0"
      },
      {
        "input": "3 0 0 0",
        "output": "3"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "1"
      },
      {
        "input": "3 3 2 1",
        "output": "1"
      },
      {
        "input": "3 1 2 3",
        "output": "1"
      },
      {
        "input": "3 1 2 1",
        "output": "1"
      },
      {
        "input": "4 1 2 2 1",
        "output": "2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "3"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "30"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "30"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "30"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "15"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "15"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "30"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "10"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "3"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "15"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-positive",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "正數總和",
      "en": "Positive sum"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出正數元素總和。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Sum positive elements."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ntotal = 0\nfor x in a\n    if x > 0\n        total += x\nsay total",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "24"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "0"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "3"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "0"
      },
      {
        "input": "2 1 1",
        "output": "2"
      },
      {
        "input": "2 1 -1",
        "output": "1"
      },
      {
        "input": "2 -1 1",
        "output": "1"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "0"
      },
      {
        "input": "3 3 2 1",
        "output": "6"
      },
      {
        "input": "3 1 2 3",
        "output": "6"
      },
      {
        "input": "3 1 2 1",
        "output": "4"
      },
      {
        "input": "4 1 2 2 1",
        "output": "6"
      },
      {
        "input": "4 2 1 2 1",
        "output": "6"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "2000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "0"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "30000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "465"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "465"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "15000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "10"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "2999"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "0"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "105"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-reverse",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "反向輸出",
      "en": "Reverse array"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。逐行從最後一個元素輸出到第一個。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print elements in reverse order, one per line."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ni = n - 1\nwhile i >= 0\n    say a[i]\n    i -= 1",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "2\n7\n2\n9\n4"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-5\n-10\n-3\n-8"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "1\n0\n1\n0\n1\n0"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1\n1"
      },
      {
        "input": "2 1 -1",
        "output": "-1\n1"
      },
      {
        "input": "2 -1 1",
        "output": "1\n-1"
      },
      {
        "input": "3 0 0 0",
        "output": "0\n0\n0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-1\n-2\n-3"
      },
      {
        "input": "3 3 2 1",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 3",
        "output": "3\n2\n1"
      },
      {
        "input": "3 1 2 1",
        "output": "1\n2\n1"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1\n2\n2\n1"
      },
      {
        "input": "4 2 1 2 1",
        "output": "1\n2\n1\n2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "1000\n-1000\n1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "30\n29\n28\n27\n26\n25\n24\n23\n22\n21\n20\n19\n18\n17\n16\n15\n14\n13\n12\n11\n10\n9\n8\n7\n6\n5\n4\n3\n2\n1"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000\n-1000\n1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0\n-1\n1\n0"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "-999\n1000\n1000\n999\n-1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "14\n13\n12\n11\n10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n0\n-1\n-2\n-3\n-4\n-5\n-6\n-7\n-8\n-9\n-10\n-11\n-12\n-13\n-14"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-prefix",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "前綴和",
      "en": "Prefix sums"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。逐行輸出每個位置的前綴和。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print each inclusive prefix sum on its own line."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ntotal = 0\nfor x in a\n    total += x\n    say total",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "4\n13\n15\n22\n24"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-8\n-11\n-21\n-26"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "0\n1\n1\n2\n2\n3"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1\n2"
      },
      {
        "input": "2 1 -1",
        "output": "1\n0"
      },
      {
        "input": "2 -1 1",
        "output": "-1\n0"
      },
      {
        "input": "3 0 0 0",
        "output": "0\n0\n0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-3\n-5\n-6"
      },
      {
        "input": "3 3 2 1",
        "output": "3\n5\n6"
      },
      {
        "input": "3 1 2 3",
        "output": "1\n3\n6"
      },
      {
        "input": "3 1 2 1",
        "output": "1\n3\n4"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1\n3\n5\n6"
      },
      {
        "input": "4 2 1 2 1",
        "output": "2\n3\n5\n6"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "1000\n0\n1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000\n-2000\n-3000\n-4000\n-5000\n-6000\n-7000\n-8000\n-9000\n-10000\n-11000\n-12000\n-13000\n-14000\n-15000\n-16000\n-17000\n-18000\n-19000\n-20000\n-21000\n-22000\n-23000\n-24000\n-25000\n-26000\n-27000\n-28000\n-29000\n-30000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000\n2000\n3000\n4000\n5000\n6000\n7000\n8000\n9000\n10000\n11000\n12000\n13000\n14000\n15000\n16000\n17000\n18000\n19000\n20000\n21000\n22000\n23000\n24000\n25000\n26000\n27000\n28000\n29000\n30000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "1\n3\n6\n10\n15\n21\n28\n36\n45\n55\n66\n78\n91\n105\n120\n136\n153\n171\n190\n210\n231\n253\n276\n300\n325\n351\n378\n406\n435\n465"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "30\n59\n87\n114\n140\n165\n189\n212\n234\n255\n275\n294\n312\n329\n345\n360\n374\n387\n399\n410\n420\n429\n437\n444\n450\n455\n459\n462\n464\n465"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0\n1000\n0"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n1\n0"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "-1000\n-1\n999\n1999\n1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-1\n-3\n-6"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "-14\n-27\n-39\n-50\n-60\n-69\n-77\n-84\n-90\n-95\n-99\n-102\n-104\n-105\n-105\n-104\n-102\n-99\n-95\n-90\n-84\n-77\n-69\n-60\n-50\n-39\n-27\n-14\n0"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-increasing",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "非遞減陣列",
      "en": "Nondecreasing array"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。若元素非遞減，輸出 Yes，否則 No。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print Yes if nondecreasing."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nok = true\ni = 1\nwhile i < n\n    if a[i] < a[i-1]\n        ok = false\n        break\n    i += 1\nif ok\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1 5",
        "output": "Yes"
      },
      {
        "input": "4 1 2 2 3",
        "output": "Yes"
      },
      {
        "input": "3 5 4 3",
        "output": "No"
      },
      {
        "input": "4 -5 -4 0 2",
        "output": "Yes"
      },
      {
        "input": "1 0",
        "output": "Yes"
      },
      {
        "input": "1 1000",
        "output": "Yes"
      },
      {
        "input": "1 -1000",
        "output": "Yes"
      },
      {
        "input": "2 1 1",
        "output": "Yes"
      },
      {
        "input": "2 1 -1",
        "output": "No"
      },
      {
        "input": "2 -1 1",
        "output": "Yes"
      },
      {
        "input": "3 0 0 0",
        "output": "Yes"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "Yes"
      },
      {
        "input": "3 3 2 1",
        "output": "No"
      },
      {
        "input": "3 1 2 3",
        "output": "Yes"
      },
      {
        "input": "3 1 2 1",
        "output": "No"
      },
      {
        "input": "4 1 2 2 1",
        "output": "No"
      },
      {
        "input": "4 2 1 2 1",
        "output": "No"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "No"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "Yes"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "Yes"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "Yes"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "Yes"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "No"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "No"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "No"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "No"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "No"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "Yes"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-palindrome",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "陣列迴文",
      "en": "Array palindrome"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。若陣列正反序列一致，輸出 Yes。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print Yes if the array is a palindrome."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nok = true\nfor i in 0..(n - 1)\n    if a[i] != a[n-1-i]\n        ok = false\n        break\nif ok\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1 5",
        "output": "Yes"
      },
      {
        "input": "5 1 2 3 2 1",
        "output": "Yes"
      },
      {
        "input": "4 0 1 1 0",
        "output": "Yes"
      },
      {
        "input": "4 0 1 0 1",
        "output": "No"
      },
      {
        "input": "1 0",
        "output": "Yes"
      },
      {
        "input": "1 1000",
        "output": "Yes"
      },
      {
        "input": "1 -1000",
        "output": "Yes"
      },
      {
        "input": "2 1 1",
        "output": "Yes"
      },
      {
        "input": "2 1 -1",
        "output": "No"
      },
      {
        "input": "2 -1 1",
        "output": "No"
      },
      {
        "input": "3 0 0 0",
        "output": "Yes"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "No"
      },
      {
        "input": "3 3 2 1",
        "output": "No"
      },
      {
        "input": "3 1 2 3",
        "output": "No"
      },
      {
        "input": "3 1 2 1",
        "output": "Yes"
      },
      {
        "input": "4 1 2 2 1",
        "output": "Yes"
      },
      {
        "input": "4 2 1 2 1",
        "output": "No"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "Yes"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "Yes"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "Yes"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "Yes"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "No"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "No"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "No"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "No"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "No"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "No"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "No"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-max-index",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "最大值首次位置",
      "en": "First maximum index"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出最大值第一次出現的零基索引。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Print zero-based first index of the maximum."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nbest = 0\nfor i in 0..(n - 1)\n    if a[i] > a[best]\n        best = i\nsay best",
    "cases": [
      {
        "input": "1 5",
        "output": "0"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "1"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "1"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "1"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "0"
      },
      {
        "input": "1 -1000",
        "output": "0"
      },
      {
        "input": "2 1 1",
        "output": "0"
      },
      {
        "input": "2 1 -1",
        "output": "0"
      },
      {
        "input": "2 -1 1",
        "output": "1"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "2"
      },
      {
        "input": "3 3 2 1",
        "output": "0"
      },
      {
        "input": "3 1 2 3",
        "output": "2"
      },
      {
        "input": "3 1 2 1",
        "output": "1"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1"
      },
      {
        "input": "4 2 1 2 1",
        "output": "0"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "0"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "0"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "0"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "29"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "0"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "0"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "2"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "0"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "28"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-adjacent",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "相鄰相等配對",
      "en": "Equal adjacent pairs"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出相鄰且相等的元素對數。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Count adjacent equal pairs."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ncount = 0\ni = 1\nwhile i < n\n    if a[i] == a[i-1]\n        count += 1\n    i += 1\nsay count",
    "cases": [
      {
        "input": "1 1",
        "output": "0"
      },
      {
        "input": "5 1 1 2 2 2",
        "output": "3"
      },
      {
        "input": "4 1 2 3 4",
        "output": "0"
      },
      {
        "input": "4 0 0 0 0",
        "output": "3"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "0"
      },
      {
        "input": "1 -1000",
        "output": "0"
      },
      {
        "input": "2 1 1",
        "output": "1"
      },
      {
        "input": "2 1 -1",
        "output": "0"
      },
      {
        "input": "2 -1 1",
        "output": "0"
      },
      {
        "input": "3 0 0 0",
        "output": "2"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "0"
      },
      {
        "input": "3 3 2 1",
        "output": "0"
      },
      {
        "input": "3 1 2 3",
        "output": "0"
      },
      {
        "input": "3 1 2 1",
        "output": "0"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1"
      },
      {
        "input": "4 2 1 2 1",
        "output": "0"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "0"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "29"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "29"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "29"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "0"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "0"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "0"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "0"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "1"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "0"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "0"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-inversions",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "逆序對數量",
      "en": "Inversion count"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出 i<j 且 a[i]>a[j] 的配對數。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Count pairs i<j with a[i]>a[j]."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ncount = 0\nfor i in 0..(n - 1)\n    j = i + 1\n    while j < n\n        if a[i] > a[j]\n            count += 1\n        j += 1\nsay count",
    "cases": [
      {
        "input": "1 5",
        "output": "0"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "6"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "3"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "3"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "0"
      },
      {
        "input": "1 -1000",
        "output": "0"
      },
      {
        "input": "2 1 1",
        "output": "0"
      },
      {
        "input": "2 1 -1",
        "output": "1"
      },
      {
        "input": "2 -1 1",
        "output": "0"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "0"
      },
      {
        "input": "3 3 2 1",
        "output": "3"
      },
      {
        "input": "3 1 2 3",
        "output": "0"
      },
      {
        "input": "3 1 2 1",
        "output": "1"
      },
      {
        "input": "4 1 2 2 1",
        "output": "2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "3"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "1"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "0"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "0"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "0"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "435"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "120"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "155"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "3"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "3"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "0"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-distinct",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "不同元素數量",
      "en": "Distinct count"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出不同元素數量，不用 Set。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Count distinct elements without Set."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ncount = 0\nfor i in 0..(n - 1)\n    seen = false\n    j = 0\n    while j < i\n        if a[j] == a[i]\n            seen = true\n            break\n        j += 1\n    if not seen\n        count += 1\nsay count",
    "cases": [
      {
        "input": "1 5",
        "output": "1"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "4"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "4"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "2"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1000",
        "output": "1"
      },
      {
        "input": "1 -1000",
        "output": "1"
      },
      {
        "input": "2 1 1",
        "output": "1"
      },
      {
        "input": "2 1 -1",
        "output": "2"
      },
      {
        "input": "2 -1 1",
        "output": "2"
      },
      {
        "input": "3 0 0 0",
        "output": "1"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "3"
      },
      {
        "input": "3 3 2 1",
        "output": "3"
      },
      {
        "input": "3 1 2 3",
        "output": "3"
      },
      {
        "input": "3 1 2 1",
        "output": "2"
      },
      {
        "input": "4 1 2 2 1",
        "output": "2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "2"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "1"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "1"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "30"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "30"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "2"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "3"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "4"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "3"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "29"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-max-subarray",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "最大連續子陣列和",
      "en": "Maximum subarray sum"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出非空連續子陣列的最大總和。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Find maximum nonempty contiguous subarray sum."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nbest = a[0]\ncurrent = a[0]\ni = 1\nwhile i < n\n    if current < 0\n        current = a[i]\n    else\n        current += a[i]\n    if current > best\n        best = current\n    i += 1\nsay best",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "24"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-3"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "3"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "2"
      },
      {
        "input": "2 1 -1",
        "output": "1"
      },
      {
        "input": "2 -1 1",
        "output": "1"
      },
      {
        "input": "3 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-1"
      },
      {
        "input": "3 3 2 1",
        "output": "6"
      },
      {
        "input": "3 1 2 3",
        "output": "6"
      },
      {
        "input": "3 1 2 1",
        "output": "4"
      },
      {
        "input": "4 1 2 2 1",
        "output": "6"
      },
      {
        "input": "4 2 1 2 1",
        "output": "6"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "30000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "465"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "465"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "2999"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "105"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-selection",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "選擇排序",
      "en": "Selection sort"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。用選擇排序將陣列由小到大排序，逐行輸出。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Selection-sort ascending and print one value per line."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nfor i in 0..(n - 1)\n    best = i\n    j = i + 1\n    while j < n\n        if a[j] < a[best]\n            best = j\n        j += 1\n    temp = a[i]\n    a[i] = a[best]\n    a[best] = temp\nfor x in a\n    say x",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "2\n2\n4\n7\n9"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-10\n-8\n-5\n-3"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "0\n0\n0\n1\n1\n1"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1\n1"
      },
      {
        "input": "2 1 -1",
        "output": "-1\n1"
      },
      {
        "input": "2 -1 1",
        "output": "-1\n1"
      },
      {
        "input": "3 0 0 0",
        "output": "0\n0\n0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "3 3 2 1",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 3",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 1",
        "output": "1\n1\n2"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "-1000\n1000\n1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "-1000\n-999\n999\n1000\n1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "-14\n-13\n-12\n-11\n-10\n-9\n-8\n-7\n-6\n-5\n-4\n-3\n-2\n-1\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-bubble",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "氣泡排序",
      "en": "Bubble sort"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。用氣泡排序由小到大排序，逐行輸出。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Bubble-sort ascending, then print values line by line."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nrepeat n\n    j = 1\n    while j < n\n        if a[j-1] > a[j]\n            temp = a[j-1]\n            a[j-1] = a[j]\n            a[j] = temp\n        j += 1\nfor x in a\n    say x",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "2\n2\n4\n7\n9"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-10\n-8\n-5\n-3"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "0\n0\n0\n1\n1\n1"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1\n1"
      },
      {
        "input": "2 1 -1",
        "output": "-1\n1"
      },
      {
        "input": "2 -1 1",
        "output": "-1\n1"
      },
      {
        "input": "3 0 0 0",
        "output": "0\n0\n0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "3 3 2 1",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 3",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 1",
        "output": "1\n1\n2"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "-1000\n1000\n1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "-1000\n-999\n999\n1000\n1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "-14\n-13\n-12\n-11\n-10\n-9\n-8\n-7\n-6\n-5\n-4\n-3\n-2\n-1\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-insertion",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "插入排序",
      "en": "Insertion sort"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。用插入排序由小到大排序，逐行輸出。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Insertion-sort ascending, then print values line by line."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\ni = 1\nwhile i < n\n    key = a[i]\n    j = i - 1\n    while j >= 0\n        if a[j] <= key\n            break\n        a[j+1] = a[j]\n        j -= 1\n    a[j+1] = key\n    i += 1\nfor x in a\n    say x",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "2\n2\n4\n7\n9"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "-10\n-8\n-5\n-3"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "0\n0\n0\n1\n1\n1"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1000",
        "output": "1000"
      },
      {
        "input": "1 -1000",
        "output": "-1000"
      },
      {
        "input": "2 1 1",
        "output": "1\n1"
      },
      {
        "input": "2 1 -1",
        "output": "-1\n1"
      },
      {
        "input": "2 -1 1",
        "output": "-1\n1"
      },
      {
        "input": "3 0 0 0",
        "output": "0\n0\n0"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "3 3 2 1",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 3",
        "output": "1\n2\n3"
      },
      {
        "input": "3 1 2 1",
        "output": "1\n1\n2"
      },
      {
        "input": "4 1 2 2 1",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "-1000\n1000\n1000"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n-1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000\n1000"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n-1\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "-1000\n-999\n999\n1000\n1000"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "-3\n-2\n-1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "-14\n-13\n-12\n-11\n-10\n-9\n-8\n-7\n-6\n-5\n-4\n-3\n-2\n-1\n0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-longest-rise",
    "category": "arrays",
    "level": 5,
    "title": {
      "zh": "最長連續遞增段",
      "en": "Longest increasing run"
    },
    "description": {
      "zh": "1≤n≤30，元素為絕對值≤1000 的整數。輸出最長嚴格遞增連續區段長度。",
      "en": "1≤n≤30, integer elements with absolute value≤1000. Find longest contiguous strictly increasing run."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nbest = 1\ncurrent = 1\ni = 1\nwhile i < n\n    if a[i] > a[i-1]\n        current += 1\n    else\n        current = 1\n    if current > best\n        best = current\n    i += 1\nsay best",
    "cases": [
      {
        "input": "1 5",
        "output": "1"
      },
      {
        "input": "5 4 9 2 7 2",
        "output": "2"
      },
      {
        "input": "4 -8 -3 -10 -5",
        "output": "2"
      },
      {
        "input": "6 0 1 0 1 0 1",
        "output": "2"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1000",
        "output": "1"
      },
      {
        "input": "1 -1000",
        "output": "1"
      },
      {
        "input": "2 1 1",
        "output": "1"
      },
      {
        "input": "2 1 -1",
        "output": "1"
      },
      {
        "input": "2 -1 1",
        "output": "2"
      },
      {
        "input": "3 0 0 0",
        "output": "1"
      },
      {
        "input": "3 -3 -2 -1",
        "output": "3"
      },
      {
        "input": "3 3 2 1",
        "output": "1"
      },
      {
        "input": "3 1 2 3",
        "output": "3"
      },
      {
        "input": "3 1 2 1",
        "output": "2"
      },
      {
        "input": "4 1 2 2 1",
        "output": "2"
      },
      {
        "input": "4 2 1 2 1",
        "output": "2"
      },
      {
        "input": "3 1000 -1000 1000",
        "output": "2"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "1"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "1"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "1"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30",
        "output": "30"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1",
        "output": "1"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000",
        "output": "2"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1",
        "output": "3"
      },
      {
        "input": "5 -1000 999 1000 1000 -999",
        "output": "3"
      },
      {
        "input": "3 -1 -2 -3",
        "output": "1"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14",
        "output": "29"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "array-search",
    "category": "arrays",
    "level": 4,
    "title": {
      "zh": "線性搜尋",
      "en": "Linear search"
    },
    "description": {
      "zh": "1≤n≤30，讀入 n 個整數後讀目標 x；輸出首次零基索引，找不到輸出 -1。",
      "en": "Read n integers and x; print first zero-based index or -1."
    },
    "input": {
      "zh": "依序讀取 n:Int、a[n]:Int、x:Int（空白分隔）。",
      "en": "Read n:Int, a[n]:Int, x:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread a[n]:Int\nread x:Int\n# Your code\n",
    "solution": "read n:Int\nread a[n]:Int\nread x:Int\nanswer = -1\nfor i in 0..(n - 1)\n    if a[i] == x\n        answer = i\n        break\nsay answer",
    "cases": [
      {
        "input": "1 5 5",
        "output": "0"
      },
      {
        "input": "5 1 3 3 4 5 3",
        "output": "1"
      },
      {
        "input": "3 1 2 3 9",
        "output": "-1"
      },
      {
        "input": "4 -1 -2 0 2 -2",
        "output": "1"
      },
      {
        "input": "1 0 0",
        "output": "0"
      },
      {
        "input": "1 1000 1000",
        "output": "0"
      },
      {
        "input": "1 -1000 1001",
        "output": "-1"
      },
      {
        "input": "2 1 1 1",
        "output": "0"
      },
      {
        "input": "2 1 -1 -1",
        "output": "1"
      },
      {
        "input": "2 -1 1 1001",
        "output": "-1"
      },
      {
        "input": "3 0 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -3 -2 -1 -1",
        "output": "2"
      },
      {
        "input": "3 3 2 1 1001",
        "output": "-1"
      },
      {
        "input": "3 1 2 3 1",
        "output": "0"
      },
      {
        "input": "3 1 2 1 1",
        "output": "0"
      },
      {
        "input": "4 1 2 2 1 1001",
        "output": "-1"
      },
      {
        "input": "4 2 1 2 1 2",
        "output": "0"
      },
      {
        "input": "3 1000 -1000 1000 1000",
        "output": "0"
      },
      {
        "input": "30 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1001",
        "output": "-1"
      },
      {
        "input": "30 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000 -1000",
        "output": "0"
      },
      {
        "input": "30 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "0"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 1001",
        "output": "-1"
      },
      {
        "input": "30 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1 30",
        "output": "0"
      },
      {
        "input": "30 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 1000 -1000 -1000",
        "output": "1"
      },
      {
        "input": "30 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 0 1 -1 1001",
        "output": "-1"
      },
      {
        "input": "5 -1000 999 1000 1000 -999 -1000",
        "output": "0"
      },
      {
        "input": "3 -1 -2 -3 -3",
        "output": "2"
      },
      {
        "input": "29 -14 -13 -12 -11 -10 -9 -8 -7 -6 -5 -4 -3 -2 -1 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 1001",
        "output": "-1"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 30",
        "output": "29"
      },
      {
        "input": "30 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 -1",
        "output": "-1"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "1 5",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 5 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  },
  {
    "id": "fn-square",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "平方函式",
      "en": "Square function"
    },
    "description": {
      "zh": "定義 square，輸入整數 n 並回傳 n²。",
      "en": "Define square and return n²."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake square x:Int -> Int\n    give x * x\nsay square n",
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
        "output": "25"
      },
      {
        "input": "10",
        "output": "100"
      },
      {
        "input": "-1",
        "output": "1"
      },
      {
        "input": "2",
        "output": "4"
      },
      {
        "input": "-2",
        "output": "4"
      },
      {
        "input": "3",
        "output": "9"
      },
      {
        "input": "-3",
        "output": "9"
      },
      {
        "input": "9",
        "output": "81"
      },
      {
        "input": "-9",
        "output": "81"
      },
      {
        "input": "-10",
        "output": "100"
      },
      {
        "input": "59",
        "output": "3481"
      },
      {
        "input": "60",
        "output": "3600"
      },
      {
        "input": "99",
        "output": "9801"
      },
      {
        "input": "100",
        "output": "10000"
      },
      {
        "input": "101",
        "output": "10201"
      },
      {
        "input": "499",
        "output": "249001"
      },
      {
        "input": "500",
        "output": "250000"
      },
      {
        "input": "999",
        "output": "998001"
      },
      {
        "input": "1000",
        "output": "1000000"
      },
      {
        "input": "-1000",
        "output": "1000000"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-max",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "最大值函式",
      "en": "Maximum function"
    },
    "description": {
      "zh": "定義 maximum a b 並回傳兩整數最大值。",
      "en": "Define maximum a b and return the greater."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nmake maximum x:Int y:Int -> Int\n    if x >= y\n        give x\n    give y\nsay maximum a b",
    "cases": [
      {
        "input": "2 3",
        "output": "3"
      },
      {
        "input": "7 4",
        "output": "7"
      },
      {
        "input": "0 5",
        "output": "5"
      },
      {
        "input": "12 10",
        "output": "12"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "0 1",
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
        "input": "-1 -1",
        "output": "-1"
      },
      {
        "input": "-1 1",
        "output": "1"
      },
      {
        "input": "1 -1",
        "output": "1"
      },
      {
        "input": "1000 1000",
        "output": "1000"
      },
      {
        "input": "-1000 -1000",
        "output": "-1000"
      },
      {
        "input": "-1000 1000",
        "output": "1000"
      },
      {
        "input": "1000 -1000",
        "output": "1000"
      },
      {
        "input": "999 1000",
        "output": "1000"
      },
      {
        "input": "1000 999",
        "output": "1000"
      },
      {
        "input": "3 2",
        "output": "3"
      },
      {
        "input": "7 7",
        "output": "7"
      },
      {
        "input": "9 -9",
        "output": "9"
      },
      {
        "input": "-9 9",
        "output": "9"
      },
      {
        "input": "0 -1000",
        "output": "0"
      },
      {
        "input": "-1000 0",
        "output": "0"
      },
      {
        "input": "1000 0",
        "output": "1000"
      },
      {
        "input": "0 1000",
        "output": "1000"
      },
      {
        "input": "4 8",
        "output": "8"
      },
      {
        "input": "8 4",
        "output": "8"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-abs",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "絕對值函式",
      "en": "Absolute function"
    },
    "description": {
      "zh": "以函式回傳整數絕對值。",
      "en": "Return integer absolute value via a function."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake absolute x:Int -> Int\n    if x < 0\n        give -x\n    give x\nsay absolute n",
    "cases": [
      {
        "input": "-3",
        "output": "3"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "4",
        "output": "4"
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
        "input": "-10",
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
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-parity",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "布林回傳函式",
      "en": "Bool-returning function"
    },
    "description": {
      "zh": "定義 is_even 回傳 Bool，輸出 true 或 false。",
      "en": "Define is_even returning Bool; print true or false."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake is_even x:Int -> Bool\n    give x % 2 == 0\nsay is_even n",
    "cases": [
      {
        "input": "-3",
        "output": "false"
      },
      {
        "input": "0",
        "output": "true"
      },
      {
        "input": "4",
        "output": "true"
      },
      {
        "input": "9",
        "output": "false"
      },
      {
        "input": "1",
        "output": "false"
      },
      {
        "input": "-1",
        "output": "false"
      },
      {
        "input": "2",
        "output": "true"
      },
      {
        "input": "-2",
        "output": "true"
      },
      {
        "input": "3",
        "output": "false"
      },
      {
        "input": "-9",
        "output": "false"
      },
      {
        "input": "10",
        "output": "true"
      },
      {
        "input": "-10",
        "output": "true"
      },
      {
        "input": "59",
        "output": "false"
      },
      {
        "input": "60",
        "output": "true"
      },
      {
        "input": "99",
        "output": "false"
      },
      {
        "input": "100",
        "output": "true"
      },
      {
        "input": "101",
        "output": "false"
      },
      {
        "input": "499",
        "output": "false"
      },
      {
        "input": "500",
        "output": "true"
      },
      {
        "input": "999",
        "output": "false"
      },
      {
        "input": "1000",
        "output": "true"
      },
      {
        "input": "-1000",
        "output": "true"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-compose",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "組合函式",
      "en": "Function composition"
    },
    "description": {
      "zh": "先平方再加一，使用兩個函式。",
      "en": "Use two functions to square then increment."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake square x:Int -> Int\n    give x * x\nmake increment x:Int -> Int\n    give x + 1\nv = square n\nsay increment v",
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
        "output": "26"
      },
      {
        "input": "10",
        "output": "101"
      },
      {
        "input": "-1",
        "output": "2"
      },
      {
        "input": "2",
        "output": "5"
      },
      {
        "input": "-2",
        "output": "5"
      },
      {
        "input": "3",
        "output": "10"
      },
      {
        "input": "-3",
        "output": "10"
      },
      {
        "input": "9",
        "output": "82"
      },
      {
        "input": "-9",
        "output": "82"
      },
      {
        "input": "-10",
        "output": "101"
      },
      {
        "input": "59",
        "output": "3482"
      },
      {
        "input": "60",
        "output": "3601"
      },
      {
        "input": "99",
        "output": "9802"
      },
      {
        "input": "100",
        "output": "10001"
      },
      {
        "input": "101",
        "output": "10202"
      },
      {
        "input": "499",
        "output": "249002"
      },
      {
        "input": "500",
        "output": "250001"
      },
      {
        "input": "999",
        "output": "998002"
      },
      {
        "input": "1000",
        "output": "1000001"
      },
      {
        "input": "-1000",
        "output": "1000001"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-area",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "面積函式",
      "en": "Area function"
    },
    "description": {
      "zh": "定義 area 取得兩個正整數邊長，回傳矩形面積。",
      "en": "Define area for positive integer sides."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nmake area x:Int y:Int -> Int\n    give x * y\nsay area a b",
    "cases": [
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "2 3",
        "output": "6"
      },
      {
        "input": "8 9",
        "output": "72"
      },
      {
        "input": "10 10",
        "output": "100"
      },
      {
        "input": "2 1",
        "output": "2"
      },
      {
        "input": "3 3",
        "output": "9"
      },
      {
        "input": "4 1",
        "output": "4"
      },
      {
        "input": "5 5",
        "output": "25"
      },
      {
        "input": "6 1",
        "output": "6"
      },
      {
        "input": "7 7",
        "output": "49"
      },
      {
        "input": "8 1",
        "output": "8"
      },
      {
        "input": "9 9",
        "output": "81"
      },
      {
        "input": "10 1",
        "output": "10"
      },
      {
        "input": "11 11",
        "output": "121"
      },
      {
        "input": "12 1",
        "output": "12"
      },
      {
        "input": "13 13",
        "output": "169"
      },
      {
        "input": "14 1",
        "output": "14"
      },
      {
        "input": "15 15",
        "output": "225"
      },
      {
        "input": "16 1",
        "output": "16"
      },
      {
        "input": "17 17",
        "output": "289"
      },
      {
        "input": "18 1",
        "output": "18"
      },
      {
        "input": "19 19",
        "output": "361"
      },
      {
        "input": "20 1",
        "output": "20"
      },
      {
        "input": "21 21",
        "output": "441"
      },
      {
        "input": "22 1",
        "output": "22"
      },
      {
        "input": "23 23",
        "output": "529"
      },
      {
        "input": "24 1",
        "output": "24"
      },
      {
        "input": "25 25",
        "output": "625"
      },
      {
        "input": "100 99",
        "output": "9900"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-factorial",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "遞迴階乘",
      "en": "Recursive factorial"
    },
    "description": {
      "zh": "0≤n≤10，使用遞迴計算階乘。",
      "en": "Compute factorial recursively for 0≤n≤10."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake factorial x:Int -> Int\n    if x <= 1\n        give 1\n    smaller = factorial (x - 1)\n    give x * smaller\nsay factorial n",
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
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-fibonacci",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "遞迴費波那契",
      "en": "Recursive Fibonacci"
    },
    "description": {
      "zh": "0≤n≤12，F0=0、F1=1，遞迴求 Fn。",
      "en": "Compute Fn recursively, 0≤n≤12."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake fib x:Int -> Int\n    if x <= 1\n        give x\n    a1 = fib (x - 1)\n    a2 = fib (x - 2)\n    give a1 + a2\nsay fib n",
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
        "input": " 0 ",
        "output": "0"
      },
      {
        "input": " 1 ",
        "output": "1"
      },
      {
        "input": " 5 ",
        "output": "5"
      },
      {
        "input": " 10 ",
        "output": "55"
      },
      {
        "input": " 2 ",
        "output": "1"
      },
      {
        "input": " 3 ",
        "output": "2"
      },
      {
        "input": " 4 ",
        "output": "3"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-triangular",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "遞迴加總",
      "en": "Recursive sum"
    },
    "description": {
      "zh": "0≤n≤30，使用遞迴求 1..n 總和。",
      "en": "Recursively sum 1..n, 0≤n≤30."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake total x:Int -> Int\n    if x == 0\n        give 0\n    smaller = total (x - 1)\n    give x + smaller\nsay total n",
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
        "output": "15"
      },
      {
        "input": "10",
        "output": "55"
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
        "input": "15",
        "output": "120"
      },
      {
        "input": "16",
        "output": "136"
      },
      {
        "input": "17",
        "output": "153"
      },
      {
        "input": "18",
        "output": "171"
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
        "input": "22",
        "output": "253"
      },
      {
        "input": "23",
        "output": "276"
      },
      {
        "input": "24",
        "output": "300"
      },
      {
        "input": "25",
        "output": "325"
      },
      {
        "input": "26",
        "output": "351"
      },
      {
        "input": "27",
        "output": "378"
      },
      {
        "input": "28",
        "output": "406"
      },
      {
        "input": "29",
        "output": "435"
      },
      {
        "input": "30",
        "output": "465"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-gcd",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "遞迴最大公因數",
      "en": "Recursive GCD"
    },
    "description": {
      "zh": "a,b 為非負整數且不同時為零，以遞迴求 GCD。",
      "en": "Compute GCD recursively for nonnegative a,b, not both zero."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nmake gcd x:Int y:Int -> Int\n    if y == 0\n        give x\n    r = x % y\n    give gcd y r\nsay gcd a b",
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
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-power",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "整數快速冪",
      "en": "Integer exponentiation"
    },
    "description": {
      "zh": "a 為非負整數≤5、0≤b≤8，以遞迴求 a^b（0^0 定義為 1）。",
      "en": "Recursively compute a^b for 0≤a≤5, 0≤b≤8; define 0^0=1."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nmake power x:Int y:Int -> Int\n    if y == 0\n        give 1\n    half = (y - y % 2) / 2\n    p = power x half\n    if y % 2 == 0\n        give p * p\n    give p * p * x\nsay power a b",
    "cases": [
      {
        "input": "0 0",
        "output": "1"
      },
      {
        "input": "2 8",
        "output": "256"
      },
      {
        "input": "3 5",
        "output": "243"
      },
      {
        "input": "5 0",
        "output": "1"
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
        "input": "0 5",
        "output": "0"
      },
      {
        "input": "0 6",
        "output": "0"
      },
      {
        "input": "0 7",
        "output": "0"
      },
      {
        "input": "0 8",
        "output": "0"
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
        "input": "1 6",
        "output": "1"
      },
      {
        "input": "1 7",
        "output": "1"
      },
      {
        "input": "1 8",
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
        "output": "4"
      },
      {
        "input": "2 3",
        "output": "8"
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
        "input": "2 6",
        "output": "64"
      },
      {
        "input": "2 7",
        "output": "128"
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
        "output": "9"
      },
      {
        "input": "3 3",
        "output": "27"
      },
      {
        "input": "3 4",
        "output": "81"
      },
      {
        "input": "3 6",
        "output": "729"
      },
      {
        "input": "3 7",
        "output": "2187"
      },
      {
        "input": "3 8",
        "output": "6561"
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
        "input": "4 6",
        "output": "4096"
      },
      {
        "input": "4 7",
        "output": "16384"
      },
      {
        "input": "4 8",
        "output": "65536"
      },
      {
        "input": "5 1",
        "output": "5"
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
      },
      {
        "input": "5 6",
        "output": "15625"
      },
      {
        "input": "5 7",
        "output": "78125"
      },
      {
        "input": "5 8",
        "output": "390625"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-digits",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "遞迴數字和",
      "en": "Recursive digit sum"
    },
    "description": {
      "zh": "0≤n≤99999，遞迴求各位數總和。",
      "en": "Recursively sum decimal digits."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake digit_sum x:Int -> Int\n    if x == 0\n        give 0\n    d = x % 10\n    smaller = digit_sum ((x - d) / 10)\n    give d + smaller\nsay digit_sum n",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7",
        "output": "7"
      },
      {
        "input": "123",
        "output": "6"
      },
      {
        "input": "9009",
        "output": "18"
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
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-binomial",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "組合數",
      "en": "Binomial coefficient"
    },
    "description": {
      "zh": "0≤k≤n≤10，使用 Pascal 遞迴求 C(n,k)。",
      "en": "Compute C(n,k) via Pascal recursion."
    },
    "input": {
      "zh": "依序讀取 n:Int、k:Int（空白分隔）。",
      "en": "Read n:Int, k:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\nread k:Int\n# Your code\n",
    "solution": "read n:Int\nread k:Int\nmake choose x:Int y:Int -> Int\n    if y == 0 or y == x\n        give 1\n    p = choose (x - 1) (y - 1)\n    q = choose (x - 1) y\n    give p + q\nsay choose n k",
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
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-generic",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "泛型 Identity",
      "en": "Generic identity"
    },
    "description": {
      "zh": "宣告 identity[T]，讀入文字並原樣回傳。",
      "en": "Declare identity[T], read a text token and return it unchanged."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read word:Text\n# Your code\n",
    "solution": "read word:Text\nmake identity[T] value:T -> T\n    give value\nsay identity word",
    "cases": [
      {
        "input": "SE",
        "output": "SE"
      },
      {
        "input": "abc",
        "output": "abc"
      },
      {
        "input": "123",
        "output": "123"
      },
      {
        "input": "Z",
        "output": "Z"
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
      },
      {
        "input": "hello",
        "output": "hello"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-closure",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "閉包加法器",
      "en": "Closure adder"
    },
    "description": {
      "zh": "以閉包建立加上 a 的函式，再套用 b。",
      "en": "Create a closure adding a, then apply to b."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nmake make_adder base\n    make inner value\n        give base + value\n    give inner\nadder = make_adder a\nsay adder b",
    "cases": [
      {
        "input": "2 3",
        "output": "5"
      },
      {
        "input": "7 4",
        "output": "11"
      },
      {
        "input": "0 5",
        "output": "5"
      },
      {
        "input": "12 10",
        "output": "22"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "0 1",
        "output": "1"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1",
        "output": "2"
      },
      {
        "input": "-1 -1",
        "output": "-2"
      },
      {
        "input": "-1 1",
        "output": "0"
      },
      {
        "input": "1 -1",
        "output": "0"
      },
      {
        "input": "1000 1000",
        "output": "2000"
      },
      {
        "input": "-1000 -1000",
        "output": "-2000"
      },
      {
        "input": "-1000 1000",
        "output": "0"
      },
      {
        "input": "1000 -1000",
        "output": "0"
      },
      {
        "input": "999 1000",
        "output": "1999"
      },
      {
        "input": "1000 999",
        "output": "1999"
      },
      {
        "input": "3 2",
        "output": "5"
      },
      {
        "input": "7 7",
        "output": "14"
      },
      {
        "input": "9 -9",
        "output": "0"
      },
      {
        "input": "-9 9",
        "output": "0"
      },
      {
        "input": "0 -1000",
        "output": "-1000"
      },
      {
        "input": "-1000 0",
        "output": "-1000"
      },
      {
        "input": "1000 0",
        "output": "1000"
      },
      {
        "input": "0 1000",
        "output": "1000"
      },
      {
        "input": "4 8",
        "output": "12"
      },
      {
        "input": "8 4",
        "output": "12"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-test",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "函式單元測試",
      "en": "Unit test a function"
    },
    "description": {
      "zh": "讀入 n，定義 double_value 並用 test.equal 驗證 n×2，再輸出結果。",
      "en": "Read n, define double_value and verify with test.equal before printing."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "use test\nread n:Int\nmake double_value x:Int -> Int\n    give x * 2\nanswer = double_value n\ntest.equal answer (n * 2)\nsay answer",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "1",
        "output": "2"
      },
      {
        "input": "5",
        "output": "10"
      },
      {
        "input": "10",
        "output": "20"
      },
      {
        "input": "-1",
        "output": "-2"
      },
      {
        "input": "2",
        "output": "4"
      },
      {
        "input": "-2",
        "output": "-4"
      },
      {
        "input": "3",
        "output": "6"
      },
      {
        "input": "-3",
        "output": "-6"
      },
      {
        "input": "9",
        "output": "18"
      },
      {
        "input": "-9",
        "output": "-18"
      },
      {
        "input": "-10",
        "output": "-20"
      },
      {
        "input": "59",
        "output": "118"
      },
      {
        "input": "60",
        "output": "120"
      },
      {
        "input": "99",
        "output": "198"
      },
      {
        "input": "100",
        "output": "200"
      },
      {
        "input": "101",
        "output": "202"
      },
      {
        "input": "499",
        "output": "998"
      },
      {
        "input": "500",
        "output": "1000"
      },
      {
        "input": "999",
        "output": "1998"
      },
      {
        "input": "1000",
        "output": "2000"
      },
      {
        "input": "-1000",
        "output": "-2000"
      }
    ],
    "mode": "native",
    "modules": [
      "test"
    ],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-type",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "自訂型別計數器",
      "en": "Custom counter type"
    },
    "description": {
      "zh": "讀入 n，建立 Counter 物件，呼叫 add n，再輸出 value。",
      "en": "Read n; create Counter, call add n, print value."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ntype Counter\n    value = 0\n    make add x:Int\n        value += x\ncounter = Counter\ncounter.add n\nsay counter.value",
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
        "output": "10"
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
        "output": "-1000"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-error",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "錯誤捕捉",
      "en": "Catch an error"
    },
    "description": {
      "zh": "讀入 n，負數用 fail 並捕捉輸出 Invalid，否則輸出 n。",
      "en": "Fail for negative n and catch to print Invalid; otherwise print n."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmake check_value x:Int -> Int\n    if x < 0\n        fail \"Invalid\"\n    give x\ntry\n    answer = check_value n\n    say answer\nelse err\n    say err.message",
    "cases": [
      {
        "input": "-2",
        "output": "Invalid"
      },
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "3",
        "output": "3"
      },
      {
        "input": "-100",
        "output": "Invalid"
      },
      {
        "input": "1",
        "output": "1"
      },
      {
        "input": "-1",
        "output": "Invalid"
      },
      {
        "input": "2",
        "output": "2"
      },
      {
        "input": "-3",
        "output": "Invalid"
      },
      {
        "input": "9",
        "output": "9"
      },
      {
        "input": "-9",
        "output": "Invalid"
      },
      {
        "input": "10",
        "output": "10"
      },
      {
        "input": "-10",
        "output": "Invalid"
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
        "output": "Invalid"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-match",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "狀態碼配對",
      "en": "Match status code"
    },
    "description": {
      "zh": "輸入整數狀態碼，200 輸出 OK、404 輸出 Missing、其他輸出 Other。",
      "en": "Match 200 to OK, 404 to Missing, else Other."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nmatch n\n    case 200\n        say \"OK\"\n    case 404\n        say \"Missing\"\n    else\n        say \"Other\"",
    "cases": [
      {
        "input": "200",
        "output": "OK"
      },
      {
        "input": "404",
        "output": "Missing"
      },
      {
        "input": "500",
        "output": "Other"
      },
      {
        "input": "0",
        "output": "Other"
      },
      {
        "input": "195",
        "output": "Other"
      },
      {
        "input": "196",
        "output": "Other"
      },
      {
        "input": "197",
        "output": "Other"
      },
      {
        "input": "198",
        "output": "Other"
      },
      {
        "input": "199",
        "output": "Other"
      },
      {
        "input": "201",
        "output": "Other"
      },
      {
        "input": "202",
        "output": "Other"
      },
      {
        "input": "203",
        "output": "Other"
      },
      {
        "input": "204",
        "output": "Other"
      },
      {
        "input": "205",
        "output": "Other"
      },
      {
        "input": "400",
        "output": "Other"
      },
      {
        "input": "401",
        "output": "Other"
      },
      {
        "input": "402",
        "output": "Other"
      },
      {
        "input": "403",
        "output": "Other"
      },
      {
        "input": "405",
        "output": "Other"
      },
      {
        "input": "406",
        "output": "Other"
      },
      {
        "input": "407",
        "output": "Other"
      },
      {
        "input": "408",
        "output": "Other"
      },
      {
        "input": "409",
        "output": "Other"
      },
      {
        "input": "410",
        "output": "Other"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
    "id": "fn-matrix",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "矩陣對角線",
      "en": "Matrix diagonal"
    },
    "description": {
      "zh": "1≤n≤5，讀入 n×n 矩陣（逐列），輸出主對角線和。",
      "en": "Read an n×n matrix row-major and sum main diagonal."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print only the specified result."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\ngrid[n][n]:Int = []\nfor i in 0..(n - 1)\n    for j in 0..(n - 1)\n        read x:Int\n        grid[i][j] = x\ntotal = 0\nfor i in 0..(n - 1)\n    total += grid[i][i]\nsay total",
    "cases": [
      {
        "input": "1 5",
        "output": "5"
      },
      {
        "input": "2 1 2 3 4",
        "output": "5"
      },
      {
        "input": "3 1 2 3 4 5 6 7 8 9",
        "output": "15"
      },
      {
        "input": "2 -1 5 8 -2",
        "output": "-3"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "2 0 0 0 0",
        "output": "0"
      },
      {
        "input": "3 -1 -2 -3 -4 -5 -6 -7 -8 -9",
        "output": "-15"
      },
      {
        "input": "4 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16",
        "output": "34"
      },
      {
        "input": "5 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "1 -1",
        "output": "-1"
      },
      {
        "input": "3 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "4 -1 -2 -3 -4 -5 -6 -7 -8 -9 -10 -11 -12 -13 -14 -15 -16",
        "output": "-34"
      },
      {
        "input": "5 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25",
        "output": "65"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "2 -1 -2 -3 -4",
        "output": "-5"
      },
      {
        "input": "4 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0"
      },
      {
        "input": "5 -1 -2 -3 -4 -5 -6 -7 -8 -9 -10 -11 -12 -13 -14 -15 -16 -17 -18 -19 -20 -21 -22 -23 -24 -25",
        "output": "-65"
      },
      {
        "input": " 1\t5 ",
        "output": "5"
      },
      {
        "input": " 2\t1\t2\t3\t4 ",
        "output": "5"
      },
      {
        "input": " 3\t1\t2\t3\t4\t5\t6\t7\t8\t9 ",
        "output": "15"
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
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
        "input": "not_a_number 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      },
      {
        "input": "-1",
        "reason": {
          "zh": "負的資料長度",
          "en": "Negative size"
        }
      },
      {
        "input": "3 1",
        "reason": {
          "zh": "資料數量不足",
          "en": "Too few elements"
        }
      }
    ]
  }
];
