export const basics = [
  {
    "id": "add",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "兩數相加",
      "en": "Addition"
    },
    "description": {
      "zh": "輸出兩整數的和（絕對值不超過 1000）。",
      "en": "Print the sum of two integers (absolute values ≤1000)."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a + b",
    "cases": [
      {
        "input": "2 3",
        "output": "5"
      },
      {
        "input": "-7 4",
        "output": "-3"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "12 -5",
        "output": "7"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "difference",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "兩數相減",
      "en": "Difference"
    },
    "description": {
      "zh": "輸出 a 減 b。",
      "en": "Print a minus b."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a - b",
    "cases": [
      {
        "input": "2 3",
        "output": "-1"
      },
      {
        "input": "-7 4",
        "output": "-11"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "12 -5",
        "output": "17"
      },
      {
        "input": "0 1",
        "output": "-1"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1",
        "output": "0"
      },
      {
        "input": "-1 -1",
        "output": "0"
      },
      {
        "input": "-1 1",
        "output": "-2"
      },
      {
        "input": "1 -1",
        "output": "2"
      },
      {
        "input": "1000 1000",
        "output": "0"
      },
      {
        "input": "-1000 -1000",
        "output": "0"
      },
      {
        "input": "-1000 1000",
        "output": "-2000"
      },
      {
        "input": "1000 -1000",
        "output": "2000"
      },
      {
        "input": "999 1000",
        "output": "-1"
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
        "output": "0"
      },
      {
        "input": "9 -9",
        "output": "18"
      },
      {
        "input": "-9 9",
        "output": "-18"
      },
      {
        "input": "0 -1000",
        "output": "1000"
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
        "output": "-1000"
      },
      {
        "input": "4 8",
        "output": "-4"
      },
      {
        "input": "8 4",
        "output": "4"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "product",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "兩數相乘",
      "en": "Product"
    },
    "description": {
      "zh": "輸出兩整數乘積。",
      "en": "Print the product."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a * b",
    "cases": [
      {
        "input": "2 3",
        "output": "6"
      },
      {
        "input": "-7 4",
        "output": "-28"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "12 -5",
        "output": "-60"
      },
      {
        "input": "0 1",
        "output": "0"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "-1 -1",
        "output": "1"
      },
      {
        "input": "-1 1",
        "output": "-1"
      },
      {
        "input": "1 -1",
        "output": "-1"
      },
      {
        "input": "1000 1000",
        "output": "1000000"
      },
      {
        "input": "-1000 -1000",
        "output": "1000000"
      },
      {
        "input": "-1000 1000",
        "output": "-1000000"
      },
      {
        "input": "1000 -1000",
        "output": "-1000000"
      },
      {
        "input": "999 1000",
        "output": "999000"
      },
      {
        "input": "1000 999",
        "output": "999000"
      },
      {
        "input": "3 2",
        "output": "6"
      },
      {
        "input": "7 7",
        "output": "49"
      },
      {
        "input": "9 -9",
        "output": "-81"
      },
      {
        "input": "-9 9",
        "output": "-81"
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
        "output": "0"
      },
      {
        "input": "0 1000",
        "output": "0"
      },
      {
        "input": "4 8",
        "output": "32"
      },
      {
        "input": "8 4",
        "output": "32"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "square",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "平方",
      "en": "Square"
    },
    "description": {
      "zh": "輸出 n 的平方。",
      "en": "Print n squared."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsay n * n",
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
        "input": "7",
        "output": "49"
      },
      {
        "input": "12",
        "output": "144"
      },
      {
        "input": "-5",
        "output": "25"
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
        "input": "10",
        "output": "100"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "cube",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "立方",
      "en": "Cube"
    },
    "description": {
      "zh": "輸出 n 的立方。",
      "en": "Print n cubed."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsay n ** 3",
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
        "input": "7",
        "output": "343"
      },
      {
        "input": "12",
        "output": "1728"
      },
      {
        "input": "-5",
        "output": "-125"
      },
      {
        "input": "-1",
        "output": "-1"
      },
      {
        "input": "2",
        "output": "8"
      },
      {
        "input": "-2",
        "output": "-8"
      },
      {
        "input": "3",
        "output": "27"
      },
      {
        "input": "-3",
        "output": "-27"
      },
      {
        "input": "9",
        "output": "729"
      },
      {
        "input": "-9",
        "output": "-729"
      },
      {
        "input": "10",
        "output": "1000"
      },
      {
        "input": "-10",
        "output": "-1000"
      },
      {
        "input": "59",
        "output": "205379"
      },
      {
        "input": "60",
        "output": "216000"
      },
      {
        "input": "99",
        "output": "970299"
      },
      {
        "input": "100",
        "output": "1000000"
      },
      {
        "input": "101",
        "output": "1030301"
      },
      {
        "input": "499",
        "output": "124251499"
      },
      {
        "input": "500",
        "output": "125000000"
      },
      {
        "input": "999",
        "output": "997002999"
      },
      {
        "input": "1000",
        "output": "1000000000"
      },
      {
        "input": "-1000",
        "output": "-1000000000"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "rectangle",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "矩形面積",
      "en": "Rectangle area"
    },
    "description": {
      "zh": "輸入非負長與寬，輸出面積。",
      "en": "Read nonnegative length and width; print area."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a * b",
    "cases": [
      {
        "input": "2 3",
        "output": "6"
      },
      {
        "input": "7 4",
        "output": "28"
      },
      {
        "input": "0 5",
        "output": "0"
      },
      {
        "input": "12 10",
        "output": "120"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "1 0",
        "output": "0"
      },
      {
        "input": "1 1",
        "output": "1"
      },
      {
        "input": "1000 1000",
        "output": "1000000"
      },
      {
        "input": "1000 999",
        "output": "999000"
      },
      {
        "input": "3 2",
        "output": "6"
      },
      {
        "input": "7 7",
        "output": "49"
      },
      {
        "input": "9 9",
        "output": "81"
      },
      {
        "input": "1000 0",
        "output": "0"
      },
      {
        "input": "8 4",
        "output": "32"
      },
      {
        "input": " 2\t3 ",
        "output": "6"
      },
      {
        "input": " 7\t4 ",
        "output": "28"
      },
      {
        "input": " 0\t5 ",
        "output": "0"
      },
      {
        "input": " 12\t10 ",
        "output": "120"
      },
      {
        "input": " 0\t0 ",
        "output": "0"
      },
      {
        "input": " 1\t0 ",
        "output": "0"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "perimeter",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "矩形周長",
      "en": "Rectangle perimeter"
    },
    "description": {
      "zh": "輸出矩形周長。",
      "en": "Print the rectangle perimeter."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay 2 * (a + b)",
    "cases": [
      {
        "input": "2 3",
        "output": "10"
      },
      {
        "input": "7 4",
        "output": "22"
      },
      {
        "input": "0 5",
        "output": "10"
      },
      {
        "input": "12 10",
        "output": "44"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "1 0",
        "output": "2"
      },
      {
        "input": "1 1",
        "output": "4"
      },
      {
        "input": "1000 1000",
        "output": "4000"
      },
      {
        "input": "1000 999",
        "output": "3998"
      },
      {
        "input": "3 2",
        "output": "10"
      },
      {
        "input": "7 7",
        "output": "28"
      },
      {
        "input": "9 9",
        "output": "36"
      },
      {
        "input": "1000 0",
        "output": "2000"
      },
      {
        "input": "8 4",
        "output": "24"
      },
      {
        "input": " 2\t3 ",
        "output": "10"
      },
      {
        "input": " 7\t4 ",
        "output": "22"
      },
      {
        "input": " 0\t5 ",
        "output": "10"
      },
      {
        "input": " 12\t10 ",
        "output": "44"
      },
      {
        "input": " 0\t0 ",
        "output": "0"
      },
      {
        "input": " 1\t0 ",
        "output": "2"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "minutes",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "小時轉分鐘",
      "en": "Hours to minutes"
    },
    "description": {
      "zh": "將非負整數小時轉成分鐘。",
      "en": "Convert nonnegative whole hours to minutes."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsay n * 60",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "1",
        "output": "60"
      },
      {
        "input": "7",
        "output": "420"
      },
      {
        "input": "12",
        "output": "720"
      },
      {
        "input": "2",
        "output": "120"
      },
      {
        "input": "3",
        "output": "180"
      },
      {
        "input": "4",
        "output": "240"
      },
      {
        "input": "5",
        "output": "300"
      },
      {
        "input": "6",
        "output": "360"
      },
      {
        "input": "8",
        "output": "480"
      },
      {
        "input": "9",
        "output": "540"
      },
      {
        "input": "10",
        "output": "600"
      },
      {
        "input": "11",
        "output": "660"
      },
      {
        "input": "13",
        "output": "780"
      },
      {
        "input": "14",
        "output": "840"
      },
      {
        "input": "15",
        "output": "900"
      },
      {
        "input": "16",
        "output": "960"
      },
      {
        "input": "17",
        "output": "1020"
      },
      {
        "input": "18",
        "output": "1080"
      },
      {
        "input": "19",
        "output": "1140"
      },
      {
        "input": "20",
        "output": "1200"
      },
      {
        "input": "21",
        "output": "1260"
      },
      {
        "input": "22",
        "output": "1320"
      },
      {
        "input": "23",
        "output": "1380"
      },
      {
        "input": "24",
        "output": "1440"
      },
      {
        "input": "100",
        "output": "6000"
      },
      {
        "input": "1000",
        "output": "60000"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "seconds",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "時分秒換算",
      "en": "Time conversion"
    },
    "description": {
      "zh": "輸入時、分、秒，輸出總秒數。",
      "en": "Read hours, minutes, seconds; print total seconds."
    },
    "input": {
      "zh": "依序讀取 h:Int、m:Int、s:Int（空白分隔）。",
      "en": "Read h:Int, m:Int, s:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read h:Int\nread m:Int\nread s:Int\n# Your code\n",
    "solution": "read h:Int\nread m:Int\nread s:Int\nsay h * 3600 + m * 60 + s",
    "cases": [
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "1 2 3",
        "output": "3723"
      },
      {
        "input": "2 59 59",
        "output": "10799"
      },
      {
        "input": "12 30 0",
        "output": "45000"
      },
      {
        "input": "0 59 0",
        "output": "3540"
      },
      {
        "input": "1 0 0",
        "output": "3600"
      },
      {
        "input": "3 0 0",
        "output": "10800"
      },
      {
        "input": "4 59 0",
        "output": "17940"
      },
      {
        "input": "5 0 59",
        "output": "18059"
      },
      {
        "input": "6 59 0",
        "output": "25140"
      },
      {
        "input": "7 0 0",
        "output": "25200"
      },
      {
        "input": "8 59 59",
        "output": "32399"
      },
      {
        "input": "9 0 0",
        "output": "32400"
      },
      {
        "input": "10 59 0",
        "output": "39540"
      },
      {
        "input": "11 0 59",
        "output": "39659"
      },
      {
        "input": "12 59 0",
        "output": "46740"
      },
      {
        "input": "13 0 0",
        "output": "46800"
      },
      {
        "input": "14 59 59",
        "output": "53999"
      },
      {
        "input": "15 0 0",
        "output": "54000"
      },
      {
        "input": "16 59 0",
        "output": "61140"
      },
      {
        "input": "17 0 59",
        "output": "61259"
      },
      {
        "input": "18 59 0",
        "output": "68340"
      },
      {
        "input": "19 0 0",
        "output": "68400"
      },
      {
        "input": "20 59 59",
        "output": "75599"
      },
      {
        "input": "21 0 0",
        "output": "75600"
      },
      {
        "input": "22 59 0",
        "output": "82740"
      },
      {
        "input": "23 0 59",
        "output": "82859"
      },
      {
        "input": "23 59 59",
        "output": "86399"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "0 0",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 0 0",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "remainder",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "求餘數",
      "en": "Remainder"
    },
    "description": {
      "zh": "a ≥ 0、b > 0，輸出 a 除以 b 的餘數。",
      "en": "For a≥0 and b>0, print remainder."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a % b",
    "cases": [
      {
        "input": "2 3",
        "output": "2"
      },
      {
        "input": "7 4",
        "output": "3"
      },
      {
        "input": "0 5",
        "output": "0"
      },
      {
        "input": "12 10",
        "output": "2"
      },
      {
        "input": "1 1",
        "output": "0"
      },
      {
        "input": "1000 1000",
        "output": "0"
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
        "output": "0"
      },
      {
        "input": "9 9",
        "output": "0"
      },
      {
        "input": "8 4",
        "output": "0"
      },
      {
        "input": "7 2",
        "output": "1"
      },
      {
        "input": "14 3",
        "output": "2"
      },
      {
        "input": "21 4",
        "output": "1"
      },
      {
        "input": "28 5",
        "output": "3"
      },
      {
        "input": "35 6",
        "output": "5"
      },
      {
        "input": "42 7",
        "output": "0"
      },
      {
        "input": "49 8",
        "output": "1"
      },
      {
        "input": "56 9",
        "output": "2"
      },
      {
        "input": "63 10",
        "output": "3"
      },
      {
        "input": "70 11",
        "output": "4"
      },
      {
        "input": "77 12",
        "output": "5"
      },
      {
        "input": "84 13",
        "output": "6"
      },
      {
        "input": "91 14",
        "output": "7"
      },
      {
        "input": "98 15",
        "output": "8"
      },
      {
        "input": "105 16",
        "output": "9"
      },
      {
        "input": "112 17",
        "output": "10"
      },
      {
        "input": "119 18",
        "output": "11"
      },
      {
        "input": "126 19",
        "output": "12"
      },
      {
        "input": "133 20",
        "output": "13"
      },
      {
        "input": "140 21",
        "output": "14"
      },
      {
        "input": "147 22",
        "output": "15"
      },
      {
        "input": "154 23",
        "output": "16"
      },
      {
        "input": "161 24",
        "output": "17"
      },
      {
        "input": "168 25",
        "output": "18"
      },
      {
        "input": "175 26",
        "output": "19"
      },
      {
        "input": "999 1000",
        "output": "999"
      },
      {
        "input": "1000000 999999",
        "output": "1"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
      },
      {
        "input": "1 0",
        "reason": {
          "zh": "除數為零",
          "en": "Zero divisor"
        }
      },
      {
        "input": "1000 0",
        "reason": {
          "zh": "除數為零",
          "en": "Zero divisor"
        }
      }
    ]
  },
  {
    "id": "last-digit",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "個位數",
      "en": "Last digit"
    },
    "description": {
      "zh": "輸入非負整數，輸出個位數。",
      "en": "Print the last digit of a nonnegative integer."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsay n % 10",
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
        "output": "3"
      },
      {
        "input": "1000",
        "output": "0"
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
        "input": "3",
        "output": "3"
      },
      {
        "input": "4",
        "output": "4"
      },
      {
        "input": "5",
        "output": "5"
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
        "input": "10",
        "output": "0"
      },
      {
        "input": "11",
        "output": "1"
      },
      {
        "input": "12",
        "output": "2"
      },
      {
        "input": "13",
        "output": "3"
      },
      {
        "input": "14",
        "output": "4"
      },
      {
        "input": "15",
        "output": "5"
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
        "output": "8"
      },
      {
        "input": "19",
        "output": "9"
      },
      {
        "input": "20",
        "output": "0"
      },
      {
        "input": "99",
        "output": "9"
      },
      {
        "input": "100",
        "output": "0"
      },
      {
        "input": "99999",
        "output": "9"
      },
      {
        "input": "100000",
        "output": "0"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "tens-digit",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "十位數",
      "en": "Tens digit"
    },
    "description": {
      "zh": "輸入非負整數，輸出十位數；不足兩位時為 0。",
      "en": "Print the tens digit, or 0 for a single digit."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsay ((n - n % 10) / 10) % 10",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "7",
        "output": "0"
      },
      {
        "input": "123",
        "output": "2"
      },
      {
        "input": "9876",
        "output": "7"
      },
      {
        "input": "1",
        "output": "0"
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
        "input": "5",
        "output": "0"
      },
      {
        "input": "6",
        "output": "0"
      },
      {
        "input": "8",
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
        "output": "1"
      },
      {
        "input": "12",
        "output": "1"
      },
      {
        "input": "13",
        "output": "1"
      },
      {
        "input": "14",
        "output": "1"
      },
      {
        "input": "15",
        "output": "1"
      },
      {
        "input": "16",
        "output": "1"
      },
      {
        "input": "17",
        "output": "1"
      },
      {
        "input": "18",
        "output": "1"
      },
      {
        "input": "19",
        "output": "1"
      },
      {
        "input": "20",
        "output": "2"
      },
      {
        "input": "99",
        "output": "9"
      },
      {
        "input": "100",
        "output": "0"
      },
      {
        "input": "99999",
        "output": "9"
      },
      {
        "input": "100000",
        "output": "0"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "quotient",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "整除商",
      "en": "Exact quotient"
    },
    "description": {
      "zh": "輸入可整除的非負 a 和正 b，輸出 a/b。",
      "en": "Read nonnegative a exactly divisible by positive b; print quotient."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a / b",
    "cases": [
      {
        "input": "12 3",
        "output": "4"
      },
      {
        "input": "0 5",
        "output": "0"
      },
      {
        "input": "100 10",
        "output": "10"
      },
      {
        "input": "7 1",
        "output": "7"
      },
      {
        "input": "0 1",
        "output": "0"
      },
      {
        "input": "2 2",
        "output": "1"
      },
      {
        "input": "6 3",
        "output": "2"
      },
      {
        "input": "12 4",
        "output": "3"
      },
      {
        "input": "20 5",
        "output": "4"
      },
      {
        "input": "30 6",
        "output": "5"
      },
      {
        "input": "42 7",
        "output": "6"
      },
      {
        "input": "56 8",
        "output": "7"
      },
      {
        "input": "72 9",
        "output": "8"
      },
      {
        "input": "90 10",
        "output": "9"
      },
      {
        "input": "110 11",
        "output": "10"
      },
      {
        "input": "132 12",
        "output": "11"
      },
      {
        "input": "156 13",
        "output": "12"
      },
      {
        "input": "182 14",
        "output": "13"
      },
      {
        "input": "210 15",
        "output": "14"
      },
      {
        "input": "240 16",
        "output": "15"
      },
      {
        "input": "272 17",
        "output": "16"
      },
      {
        "input": "306 18",
        "output": "17"
      },
      {
        "input": "342 19",
        "output": "18"
      },
      {
        "input": "380 20",
        "output": "19"
      },
      {
        "input": "420 21",
        "output": "20"
      },
      {
        "input": "462 22",
        "output": "21"
      },
      {
        "input": "506 23",
        "output": "22"
      },
      {
        "input": "552 24",
        "output": "23"
      },
      {
        "input": "600 25",
        "output": "24"
      },
      {
        "input": "1000000 1",
        "output": "1000000"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "12",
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
      },
      {
        "input": "1 0",
        "reason": {
          "zh": "除數為零",
          "en": "Zero divisor"
        }
      }
    ]
  },
  {
    "id": "three-sum",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "三數總和",
      "en": "Sum of three"
    },
    "description": {
      "zh": "輸出三個整數的和。",
      "en": "Print the sum of three integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nsay a + b + c",
    "cases": [
      {
        "input": "2 3 4",
        "output": "9"
      },
      {
        "input": "-4 2 5",
        "output": "3"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "10 10 10",
        "output": "30"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "2 3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "weighted",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "加權分數",
      "en": "Weighted score"
    },
    "description": {
      "zh": "輸出 2a+3b+c（不除以權重）。",
      "en": "Print weighted total 2a+3b+c."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nsay 2 * a + 3 * b + c",
    "cases": [
      {
        "input": "2 3 4",
        "output": "17"
      },
      {
        "input": "-4 2 5",
        "output": "3"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "10 10 10",
        "output": "60"
      },
      {
        "input": "0 1 1",
        "output": "4"
      },
      {
        "input": "1 0 -1",
        "output": "1"
      },
      {
        "input": "1 1 2",
        "output": "7"
      },
      {
        "input": "-1 -1 -2",
        "output": "-7"
      },
      {
        "input": "-1 1 3",
        "output": "4"
      },
      {
        "input": "1 -1 -3",
        "output": "-4"
      },
      {
        "input": "1000 1000 9",
        "output": "5009"
      },
      {
        "input": "-1000 -1000 -9",
        "output": "-5009"
      },
      {
        "input": "-1000 1000 10",
        "output": "1010"
      },
      {
        "input": "1000 -1000 -10",
        "output": "-1010"
      },
      {
        "input": "999 1000 59",
        "output": "5057"
      },
      {
        "input": "1000 999 60",
        "output": "5057"
      },
      {
        "input": "2 3 99",
        "output": "112"
      },
      {
        "input": "3 2 100",
        "output": "112"
      },
      {
        "input": "7 7 101",
        "output": "136"
      },
      {
        "input": "9 -9 499",
        "output": "490"
      },
      {
        "input": "-9 9 500",
        "output": "509"
      },
      {
        "input": "0 -1000 999",
        "output": "-2001"
      },
      {
        "input": "-1000 0 1000",
        "output": "-1000"
      },
      {
        "input": "1000 0 -1000",
        "output": "1000"
      },
      {
        "input": "0 1000 0",
        "output": "3000"
      },
      {
        "input": "4 8 1",
        "output": "33"
      },
      {
        "input": "8 4 -1",
        "output": "27"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "2 3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "change",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "找零",
      "en": "Change"
    },
    "description": {
      "zh": "輸入付款額 a 與價格 b（a≥b≥0），輸出找零。",
      "en": "Read payment a≥price b≥0; print change."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay a - b",
    "cases": [
      {
        "input": "100 35",
        "output": "65"
      },
      {
        "input": "50 50",
        "output": "0"
      },
      {
        "input": "1000 1",
        "output": "999"
      },
      {
        "input": "20 0",
        "output": "20"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "1 0",
        "output": "1"
      },
      {
        "input": "1 1",
        "output": "0"
      },
      {
        "input": "1000 1000",
        "output": "0"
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
        "output": "0"
      },
      {
        "input": "9 9",
        "output": "0"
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
        "input": "100 10",
        "output": "90"
      },
      {
        "input": "200 20",
        "output": "180"
      },
      {
        "input": "300 30",
        "output": "270"
      },
      {
        "input": "400 40",
        "output": "360"
      },
      {
        "input": "500 50",
        "output": "450"
      },
      {
        "input": "600 60",
        "output": "540"
      },
      {
        "input": "700 70",
        "output": "630"
      },
      {
        "input": "800 80",
        "output": "720"
      },
      {
        "input": "900 90",
        "output": "810"
      },
      {
        "input": "1000 100",
        "output": "900"
      },
      {
        "input": "1100 110",
        "output": "990"
      },
      {
        "input": "1200 120",
        "output": "1080"
      },
      {
        "input": "1300 130",
        "output": "1170"
      },
      {
        "input": "1400 140",
        "output": "1260"
      },
      {
        "input": "1500 150",
        "output": "1350"
      },
      {
        "input": "1600 160",
        "output": "1440"
      },
      {
        "input": "1700 170",
        "output": "1530"
      },
      {
        "input": "1800 180",
        "output": "1620"
      },
      {
        "input": "1900 190",
        "output": "1710"
      },
      {
        "input": "2000 200",
        "output": "1800"
      },
      {
        "input": "2100 210",
        "output": "1890"
      },
      {
        "input": "2200 220",
        "output": "1980"
      },
      {
        "input": "2300 230",
        "output": "2070"
      },
      {
        "input": "2400 240",
        "output": "2160"
      },
      {
        "input": "2500 250",
        "output": "2250"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "100",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 35",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "celsius",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "攝氏轉華氏",
      "en": "Celsius conversion"
    },
    "description": {
      "zh": "輸入 5 的整數倍攝氏溫度，輸出整數華氏。",
      "en": "Read Celsius in multiples of 5; print integer Fahrenheit."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nsay n * 9 / 5 + 32",
    "cases": [
      {
        "input": "-40",
        "output": "-40"
      },
      {
        "input": "0",
        "output": "32"
      },
      {
        "input": "25",
        "output": "77"
      },
      {
        "input": "100",
        "output": "212"
      },
      {
        "input": "-50",
        "output": "-58"
      },
      {
        "input": "-45",
        "output": "-49"
      },
      {
        "input": "-35",
        "output": "-31"
      },
      {
        "input": "-30",
        "output": "-22"
      },
      {
        "input": "-25",
        "output": "-13"
      },
      {
        "input": "-20",
        "output": "-4"
      },
      {
        "input": "-15",
        "output": "5"
      },
      {
        "input": "-10",
        "output": "14"
      },
      {
        "input": "-5",
        "output": "23"
      },
      {
        "input": "5",
        "output": "41"
      },
      {
        "input": "10",
        "output": "50"
      },
      {
        "input": "15",
        "output": "59"
      },
      {
        "input": "20",
        "output": "68"
      },
      {
        "input": "30",
        "output": "86"
      },
      {
        "input": "35",
        "output": "95"
      },
      {
        "input": "40",
        "output": "104"
      },
      {
        "input": "45",
        "output": "113"
      },
      {
        "input": "50",
        "output": "122"
      },
      {
        "input": "1000",
        "output": "1832"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "linear",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "一次函數",
      "en": "Linear function"
    },
    "description": {
      "zh": "輸入 a、b、x，輸出 ax+b。",
      "en": "Read a,b,x and print ax+b."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、x:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, x:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\nread x:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nread x:Int\nsay a * x + b",
    "cases": [
      {
        "input": "2 3 4",
        "output": "11"
      },
      {
        "input": "-4 2 5",
        "output": "-18"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "10 10 10",
        "output": "110"
      },
      {
        "input": "0 1 1",
        "output": "1"
      },
      {
        "input": "1 0 -1",
        "output": "-1"
      },
      {
        "input": "1 1 2",
        "output": "3"
      },
      {
        "input": "-1 -1 -2",
        "output": "1"
      },
      {
        "input": "-1 1 3",
        "output": "-2"
      },
      {
        "input": "1 -1 -3",
        "output": "-4"
      },
      {
        "input": "1000 1000 9",
        "output": "10000"
      },
      {
        "input": "-1000 -1000 -9",
        "output": "8000"
      },
      {
        "input": "-1000 1000 10",
        "output": "-9000"
      },
      {
        "input": "1000 -1000 -10",
        "output": "-11000"
      },
      {
        "input": "999 1000 59",
        "output": "59941"
      },
      {
        "input": "1000 999 60",
        "output": "60999"
      },
      {
        "input": "2 3 99",
        "output": "201"
      },
      {
        "input": "3 2 100",
        "output": "302"
      },
      {
        "input": "7 7 101",
        "output": "714"
      },
      {
        "input": "9 -9 499",
        "output": "4482"
      },
      {
        "input": "-9 9 500",
        "output": "-4491"
      },
      {
        "input": "0 -1000 999",
        "output": "-1000"
      },
      {
        "input": "-1000 0 1000",
        "output": "-1000000"
      },
      {
        "input": "1000 0 -1000",
        "output": "-1000000"
      },
      {
        "input": "0 1000 0",
        "output": "1000"
      },
      {
        "input": "4 8 1",
        "output": "12"
      },
      {
        "input": "8 4 -1",
        "output": "-4"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "2 3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "greeting",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "文字問候",
      "en": "Greeting"
    },
    "description": {
      "zh": "讀一個不含空白的英文名字，輸出 Hello 加空格與名字。",
      "en": "Read one name token; print Hello, a space, then name."
    },
    "input": {
      "zh": "依序讀取 name:Text（空白分隔）。",
      "en": "Read name:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read name:Text\n# Your code\n",
    "solution": "read name:Text\nsay \"Hello \" + name",
    "cases": [
      {
        "input": "SE",
        "output": "Hello SE"
      },
      {
        "input": "Ada",
        "output": "Hello Ada"
      },
      {
        "input": "Bob",
        "output": "Hello Bob"
      },
      {
        "input": "Lin",
        "output": "Hello Lin"
      },
      {
        "input": "a",
        "output": "Hello a"
      },
      {
        "input": "A",
        "output": "Hello A"
      },
      {
        "input": "se",
        "output": "Hello se"
      },
      {
        "input": "0",
        "output": "Hello 0"
      },
      {
        "input": "123",
        "output": "Hello 123"
      },
      {
        "input": "abc",
        "output": "Hello abc"
      },
      {
        "input": "banana",
        "output": "Hello banana"
      },
      {
        "input": "aaa",
        "output": "Hello aaa"
      },
      {
        "input": "xyz",
        "output": "Hello xyz"
      },
      {
        "input": "aAa",
        "output": "Hello aAa"
      },
      {
        "input": "a-b",
        "output": "Hello a-b"
      },
      {
        "input": "a_b",
        "output": "Hello a_b"
      },
      {
        "input": "a.b",
        "output": "Hello a.b"
      },
      {
        "input": "Z",
        "output": "Hello Z"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "Hello xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "Hello aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
      },
      {
        "input": "!",
        "output": "Hello !"
      },
      {
        "input": "~",
        "output": "Hello ~"
      },
      {
        "input": "SE2026",
        "output": "Hello SE2026"
      },
      {
        "input": "se2026",
        "output": "Hello se2026"
      },
      {
        "input": "hello",
        "output": "Hello hello"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "swap",
    "category": "basics",
    "level": 1,
    "title": {
      "zh": "交換兩數",
      "en": "Swap output"
    },
    "description": {
      "zh": "讀入 a,b，先輸出 b，再換行輸出 a。",
      "en": "Read a,b; print b then a on separate lines."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nsay b\nsay a",
    "cases": [
      {
        "input": "2 3",
        "output": "3\n2"
      },
      {
        "input": "-7 4",
        "output": "4\n-7"
      },
      {
        "input": "0 0",
        "output": "0\n0"
      },
      {
        "input": "12 -5",
        "output": "-5\n12"
      },
      {
        "input": "0 1",
        "output": "1\n0"
      },
      {
        "input": "1 0",
        "output": "0\n1"
      },
      {
        "input": "1 1",
        "output": "1\n1"
      },
      {
        "input": "-1 -1",
        "output": "-1\n-1"
      },
      {
        "input": "-1 1",
        "output": "1\n-1"
      },
      {
        "input": "1 -1",
        "output": "-1\n1"
      },
      {
        "input": "1000 1000",
        "output": "1000\n1000"
      },
      {
        "input": "-1000 -1000",
        "output": "-1000\n-1000"
      },
      {
        "input": "-1000 1000",
        "output": "1000\n-1000"
      },
      {
        "input": "1000 -1000",
        "output": "-1000\n1000"
      },
      {
        "input": "999 1000",
        "output": "1000\n999"
      },
      {
        "input": "1000 999",
        "output": "999\n1000"
      },
      {
        "input": "3 2",
        "output": "2\n3"
      },
      {
        "input": "7 7",
        "output": "7\n7"
      },
      {
        "input": "9 -9",
        "output": "-9\n9"
      },
      {
        "input": "-9 9",
        "output": "9\n-9"
      },
      {
        "input": "0 -1000",
        "output": "-1000\n0"
      },
      {
        "input": "-1000 0",
        "output": "0\n-1000"
      },
      {
        "input": "1000 0",
        "output": "0\n1000"
      },
      {
        "input": "0 1000",
        "output": "1000\n0"
      },
      {
        "input": "4 8",
        "output": "8\n4"
      },
      {
        "input": "8 4",
        "output": "4\n8"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "even",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "奇偶判斷",
      "en": "Parity"
    },
    "description": {
      "zh": "偶數輸出 Even，奇數輸出 Odd。",
      "en": "Print Even for even integers, Odd otherwise."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n % 2 == 0\n    say \"Even\"\nelse\n    say \"Odd\"",
    "cases": [
      {
        "input": "4",
        "output": "Even"
      },
      {
        "input": "7",
        "output": "Odd"
      },
      {
        "input": "0",
        "output": "Even"
      },
      {
        "input": "-3",
        "output": "Odd"
      },
      {
        "input": "1",
        "output": "Odd"
      },
      {
        "input": "-1",
        "output": "Odd"
      },
      {
        "input": "2",
        "output": "Even"
      },
      {
        "input": "-2",
        "output": "Even"
      },
      {
        "input": "3",
        "output": "Odd"
      },
      {
        "input": "9",
        "output": "Odd"
      },
      {
        "input": "-9",
        "output": "Odd"
      },
      {
        "input": "10",
        "output": "Even"
      },
      {
        "input": "-10",
        "output": "Even"
      },
      {
        "input": "59",
        "output": "Odd"
      },
      {
        "input": "60",
        "output": "Even"
      },
      {
        "input": "99",
        "output": "Odd"
      },
      {
        "input": "100",
        "output": "Even"
      },
      {
        "input": "101",
        "output": "Odd"
      },
      {
        "input": "499",
        "output": "Odd"
      },
      {
        "input": "500",
        "output": "Even"
      },
      {
        "input": "999",
        "output": "Odd"
      },
      {
        "input": "1000",
        "output": "Even"
      },
      {
        "input": "-1000",
        "output": "Even"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "positive",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "正數判斷",
      "en": "Positive"
    },
    "description": {
      "zh": "n>0 輸出 Yes，否則 No。",
      "en": "Print Yes iff n>0."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n > 0\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "-2",
        "output": "No"
      },
      {
        "input": "0",
        "output": "No"
      },
      {
        "input": "1",
        "output": "Yes"
      },
      {
        "input": "9",
        "output": "Yes"
      },
      {
        "input": "-1",
        "output": "No"
      },
      {
        "input": "2",
        "output": "Yes"
      },
      {
        "input": "3",
        "output": "Yes"
      },
      {
        "input": "-3",
        "output": "No"
      },
      {
        "input": "-9",
        "output": "No"
      },
      {
        "input": "10",
        "output": "Yes"
      },
      {
        "input": "-10",
        "output": "No"
      },
      {
        "input": "59",
        "output": "Yes"
      },
      {
        "input": "60",
        "output": "Yes"
      },
      {
        "input": "99",
        "output": "Yes"
      },
      {
        "input": "100",
        "output": "Yes"
      },
      {
        "input": "101",
        "output": "Yes"
      },
      {
        "input": "499",
        "output": "Yes"
      },
      {
        "input": "500",
        "output": "Yes"
      },
      {
        "input": "999",
        "output": "Yes"
      },
      {
        "input": "1000",
        "output": "Yes"
      },
      {
        "input": "-1000",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "max-two",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "兩數最大值",
      "en": "Maximum of two"
    },
    "description": {
      "zh": "輸出兩數中較大者。",
      "en": "Print the greater integer."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nif a >= b\n    say a\nelse\n    say b",
    "cases": [
      {
        "input": "2 3",
        "output": "3"
      },
      {
        "input": "-7 4",
        "output": "4"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "12 -5",
        "output": "12"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "min-two",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "兩數最小值",
      "en": "Minimum of two"
    },
    "description": {
      "zh": "輸出兩數中較小者。",
      "en": "Print the smaller integer."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nif a <= b\n    say a\nelse\n    say b",
    "cases": [
      {
        "input": "2 3",
        "output": "2"
      },
      {
        "input": "-7 4",
        "output": "-7"
      },
      {
        "input": "0 0",
        "output": "0"
      },
      {
        "input": "12 -5",
        "output": "-5"
      },
      {
        "input": "0 1",
        "output": "0"
      },
      {
        "input": "1 0",
        "output": "0"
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
        "output": "-1"
      },
      {
        "input": "1 -1",
        "output": "-1"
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
        "output": "-1000"
      },
      {
        "input": "1000 -1000",
        "output": "-1000"
      },
      {
        "input": "999 1000",
        "output": "999"
      },
      {
        "input": "1000 999",
        "output": "999"
      },
      {
        "input": "3 2",
        "output": "2"
      },
      {
        "input": "7 7",
        "output": "7"
      },
      {
        "input": "9 -9",
        "output": "-9"
      },
      {
        "input": "-9 9",
        "output": "-9"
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
        "output": "0"
      },
      {
        "input": "0 1000",
        "output": "0"
      },
      {
        "input": "4 8",
        "output": "4"
      },
      {
        "input": "8 4",
        "output": "4"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "absolute",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "絕對值",
      "en": "Absolute value"
    },
    "description": {
      "zh": "輸出 n 的絕對值，不使用模組。",
      "en": "Print absolute value without modules."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n < 0\n    say -n\nelse\n    say n",
    "cases": [
      {
        "input": "-7",
        "output": "7"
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
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "pass",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "及格判斷",
      "en": "Pass or fail"
    },
    "description": {
      "zh": "分數至少 60 輸出 Pass，否則 Fail。",
      "en": "Print Pass for score≥60; otherwise Fail."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n >= 60\n    say \"Pass\"\nelse\n    say \"Fail\"",
    "cases": [
      {
        "input": "0",
        "output": "Fail"
      },
      {
        "input": "59",
        "output": "Fail"
      },
      {
        "input": "60",
        "output": "Pass"
      },
      {
        "input": "100",
        "output": "Pass"
      },
      {
        "input": "50",
        "output": "Fail"
      },
      {
        "input": "51",
        "output": "Fail"
      },
      {
        "input": "52",
        "output": "Fail"
      },
      {
        "input": "53",
        "output": "Fail"
      },
      {
        "input": "54",
        "output": "Fail"
      },
      {
        "input": "55",
        "output": "Fail"
      },
      {
        "input": "56",
        "output": "Fail"
      },
      {
        "input": "57",
        "output": "Fail"
      },
      {
        "input": "58",
        "output": "Fail"
      },
      {
        "input": "61",
        "output": "Pass"
      },
      {
        "input": "62",
        "output": "Pass"
      },
      {
        "input": "63",
        "output": "Pass"
      },
      {
        "input": "64",
        "output": "Pass"
      },
      {
        "input": "65",
        "output": "Pass"
      },
      {
        "input": "66",
        "output": "Pass"
      },
      {
        "input": "67",
        "output": "Pass"
      },
      {
        "input": "68",
        "output": "Pass"
      },
      {
        "input": "69",
        "output": "Pass"
      },
      {
        "input": "70",
        "output": "Pass"
      },
      {
        "input": "1",
        "output": "Fail"
      },
      {
        "input": "99",
        "output": "Pass"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "equal",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "兩值相等",
      "en": "Equality"
    },
    "description": {
      "zh": "相等輸出 Yes，否則 No。",
      "en": "Print Yes iff equal."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nif a == b\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1 1",
        "output": "Yes"
      },
      {
        "input": "2 3",
        "output": "No"
      },
      {
        "input": "0 0",
        "output": "Yes"
      },
      {
        "input": "-1 1",
        "output": "No"
      },
      {
        "input": "0 1",
        "output": "No"
      },
      {
        "input": "1 0",
        "output": "No"
      },
      {
        "input": "-1 -1",
        "output": "Yes"
      },
      {
        "input": "1 -1",
        "output": "No"
      },
      {
        "input": "1000 1000",
        "output": "Yes"
      },
      {
        "input": "-1000 -1000",
        "output": "Yes"
      },
      {
        "input": "-1000 1000",
        "output": "No"
      },
      {
        "input": "1000 -1000",
        "output": "No"
      },
      {
        "input": "999 1000",
        "output": "No"
      },
      {
        "input": "1000 999",
        "output": "No"
      },
      {
        "input": "3 2",
        "output": "No"
      },
      {
        "input": "7 7",
        "output": "Yes"
      },
      {
        "input": "9 -9",
        "output": "No"
      },
      {
        "input": "-9 9",
        "output": "No"
      },
      {
        "input": "0 -1000",
        "output": "No"
      },
      {
        "input": "-1000 0",
        "output": "No"
      },
      {
        "input": "1000 0",
        "output": "No"
      },
      {
        "input": "0 1000",
        "output": "No"
      },
      {
        "input": "4 8",
        "output": "No"
      },
      {
        "input": "8 4",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "multiple",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "整除判定",
      "en": "Divisibility"
    },
    "description": {
      "zh": "b 為正整數，若 b 整除 a 輸出 Yes，否則 No。",
      "en": "Print Yes iff positive b divides a."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int（空白分隔）。",
      "en": "Read a:Int, b:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nif a % b == 0\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "12 3",
        "output": "Yes"
      },
      {
        "input": "7 2",
        "output": "No"
      },
      {
        "input": "0 5",
        "output": "Yes"
      },
      {
        "input": "-12 3",
        "output": "Yes"
      },
      {
        "input": "0 1",
        "output": "Yes"
      },
      {
        "input": "1 1",
        "output": "Yes"
      },
      {
        "input": "-1 1",
        "output": "Yes"
      },
      {
        "input": "1000 1000",
        "output": "Yes"
      },
      {
        "input": "-1000 1000",
        "output": "Yes"
      },
      {
        "input": "999 1000",
        "output": "No"
      },
      {
        "input": "1000 999",
        "output": "No"
      },
      {
        "input": "2 3",
        "output": "No"
      },
      {
        "input": "3 2",
        "output": "No"
      },
      {
        "input": "7 7",
        "output": "Yes"
      },
      {
        "input": "-9 9",
        "output": "Yes"
      },
      {
        "input": "0 1000",
        "output": "Yes"
      },
      {
        "input": "4 8",
        "output": "No"
      },
      {
        "input": "8 4",
        "output": "Yes"
      },
      {
        "input": "3 1",
        "output": "Yes"
      },
      {
        "input": "-6 2",
        "output": "Yes"
      },
      {
        "input": "9 3",
        "output": "Yes"
      },
      {
        "input": "-12 4",
        "output": "Yes"
      },
      {
        "input": "15 5",
        "output": "Yes"
      },
      {
        "input": "-18 6",
        "output": "Yes"
      },
      {
        "input": "21 7",
        "output": "Yes"
      },
      {
        "input": "-24 8",
        "output": "Yes"
      },
      {
        "input": "27 9",
        "output": "Yes"
      },
      {
        "input": "-30 10",
        "output": "Yes"
      },
      {
        "input": "33 11",
        "output": "Yes"
      },
      {
        "input": "-36 12",
        "output": "Yes"
      },
      {
        "input": "39 13",
        "output": "Yes"
      },
      {
        "input": "-42 14",
        "output": "Yes"
      },
      {
        "input": "45 15",
        "output": "Yes"
      },
      {
        "input": "-48 16",
        "output": "Yes"
      },
      {
        "input": "51 17",
        "output": "Yes"
      },
      {
        "input": "-54 18",
        "output": "Yes"
      },
      {
        "input": "57 19",
        "output": "Yes"
      },
      {
        "input": "-60 20",
        "output": "Yes"
      },
      {
        "input": "63 21",
        "output": "Yes"
      },
      {
        "input": "-66 22",
        "output": "Yes"
      },
      {
        "input": "69 23",
        "output": "Yes"
      },
      {
        "input": "-72 24",
        "output": "Yes"
      },
      {
        "input": "75 25",
        "output": "Yes"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "12",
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
      },
      {
        "input": "1 0",
        "reason": {
          "zh": "除數為零",
          "en": "Zero divisor"
        }
      }
    ]
  },
  {
    "id": "interval",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "區間判定",
      "en": "Interval membership"
    },
    "description": {
      "zh": "n 在閉區間 10 到 20 時輸出 Yes，否則 No。",
      "en": "Print Yes iff n is in [10,20]."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n >= 10 and n <= 20\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "9",
        "output": "No"
      },
      {
        "input": "10",
        "output": "Yes"
      },
      {
        "input": "20",
        "output": "Yes"
      },
      {
        "input": "21",
        "output": "No"
      },
      {
        "input": "0",
        "output": "No"
      },
      {
        "input": "1",
        "output": "No"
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
        "input": "6",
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
        "input": "11",
        "output": "Yes"
      },
      {
        "input": "12",
        "output": "Yes"
      },
      {
        "input": "13",
        "output": "Yes"
      },
      {
        "input": "14",
        "output": "Yes"
      },
      {
        "input": "15",
        "output": "Yes"
      },
      {
        "input": "16",
        "output": "Yes"
      },
      {
        "input": "17",
        "output": "Yes"
      },
      {
        "input": "18",
        "output": "Yes"
      },
      {
        "input": "19",
        "output": "Yes"
      },
      {
        "input": "22",
        "output": "No"
      },
      {
        "input": "23",
        "output": "No"
      },
      {
        "input": "24",
        "output": "No"
      },
      {
        "input": "25",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "outside",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "區間外",
      "en": "Outside interval"
    },
    "description": {
      "zh": "n 小於 0 或大於 100 輸出 Invalid，否則 OK。",
      "en": "Print Invalid outside [0,100], otherwise OK."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n < 0 or n > 100\n    say \"Invalid\"\nelse\n    say \"OK\"",
    "cases": [
      {
        "input": "-1",
        "output": "Invalid"
      },
      {
        "input": "0",
        "output": "OK"
      },
      {
        "input": "100",
        "output": "OK"
      },
      {
        "input": "101",
        "output": "Invalid"
      },
      {
        "input": "-5",
        "output": "Invalid"
      },
      {
        "input": "-4",
        "output": "Invalid"
      },
      {
        "input": "-3",
        "output": "Invalid"
      },
      {
        "input": "-2",
        "output": "Invalid"
      },
      {
        "input": "1",
        "output": "OK"
      },
      {
        "input": "2",
        "output": "OK"
      },
      {
        "input": "3",
        "output": "OK"
      },
      {
        "input": "4",
        "output": "OK"
      },
      {
        "input": "5",
        "output": "OK"
      },
      {
        "input": "95",
        "output": "OK"
      },
      {
        "input": "96",
        "output": "OK"
      },
      {
        "input": "97",
        "output": "OK"
      },
      {
        "input": "98",
        "output": "OK"
      },
      {
        "input": "99",
        "output": "OK"
      },
      {
        "input": "102",
        "output": "Invalid"
      },
      {
        "input": "103",
        "output": "Invalid"
      },
      {
        "input": "104",
        "output": "Invalid"
      },
      {
        "input": "105",
        "output": "Invalid"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "leap",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "閏年",
      "en": "Leap year"
    },
    "description": {
      "zh": "輸入正年份，依 Gregorian 閏年規則輸出 Yes 或 No。",
      "en": "Print Yes for Gregorian leap years, No otherwise."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n % 400 == 0 or (n % 4 == 0 and n % 100 != 0)\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "1900",
        "output": "No"
      },
      {
        "input": "2000",
        "output": "Yes"
      },
      {
        "input": "2024",
        "output": "Yes"
      },
      {
        "input": "2025",
        "output": "No"
      },
      {
        "input": "1",
        "output": "No"
      },
      {
        "input": "4",
        "output": "Yes"
      },
      {
        "input": "99",
        "output": "No"
      },
      {
        "input": "100",
        "output": "No"
      },
      {
        "input": "399",
        "output": "No"
      },
      {
        "input": "400",
        "output": "Yes"
      },
      {
        "input": "1600",
        "output": "Yes"
      },
      {
        "input": "1700",
        "output": "No"
      },
      {
        "input": "1800",
        "output": "No"
      },
      {
        "input": "1896",
        "output": "Yes"
      },
      {
        "input": "1904",
        "output": "Yes"
      },
      {
        "input": "1996",
        "output": "Yes"
      },
      {
        "input": "1999",
        "output": "No"
      },
      {
        "input": "2001",
        "output": "No"
      },
      {
        "input": "2096",
        "output": "Yes"
      },
      {
        "input": "2100",
        "output": "No"
      },
      {
        "input": "2400",
        "output": "Yes"
      },
      {
        "input": "9999",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "triangle",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "三角形判定",
      "en": "Triangle validity"
    },
    "description": {
      "zh": "輸入三正整數邊長，能形成非退化三角形輸出 Yes。",
      "en": "Given positive sides, print Yes iff a nondegenerate triangle is possible."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nif a + b > c and a + c > b and b + c > a\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "3 4 5",
        "output": "Yes"
      },
      {
        "input": "1 2 3",
        "output": "No"
      },
      {
        "input": "2 2 2",
        "output": "Yes"
      },
      {
        "input": "1 1 9",
        "output": "No"
      },
      {
        "input": "3 3 3",
        "output": "Yes"
      },
      {
        "input": "4 4 4",
        "output": "Yes"
      },
      {
        "input": "5 5 5",
        "output": "Yes"
      },
      {
        "input": "1 6 6",
        "output": "Yes"
      },
      {
        "input": "2 7 7",
        "output": "Yes"
      },
      {
        "input": "3 1 8",
        "output": "No"
      },
      {
        "input": "4 2 9",
        "output": "No"
      },
      {
        "input": "5 3 1",
        "output": "No"
      },
      {
        "input": "1 4 2",
        "output": "No"
      },
      {
        "input": "2 5 3",
        "output": "No"
      },
      {
        "input": "3 6 4",
        "output": "Yes"
      },
      {
        "input": "4 7 5",
        "output": "Yes"
      },
      {
        "input": "5 1 6",
        "output": "No"
      },
      {
        "input": "1 2 7",
        "output": "No"
      },
      {
        "input": "2 3 8",
        "output": "No"
      },
      {
        "input": "3 4 9",
        "output": "No"
      },
      {
        "input": "4 5 1",
        "output": "No"
      },
      {
        "input": "5 6 2",
        "output": "Yes"
      },
      {
        "input": "1 7 3",
        "output": "No"
      },
      {
        "input": "2 1 4",
        "output": "No"
      },
      {
        "input": "3 2 5",
        "output": "No"
      },
      {
        "input": "4 3 6",
        "output": "Yes"
      },
      {
        "input": "5 4 7",
        "output": "Yes"
      },
      {
        "input": "1 5 8",
        "output": "No"
      },
      {
        "input": "1 1 2",
        "output": "No"
      },
      {
        "input": "1 2 2",
        "output": "Yes"
      },
      {
        "input": "1000 1000 1000",
        "output": "Yes"
      },
      {
        "input": "1 1 1000",
        "output": "No"
      },
      {
        "input": "5 12 13",
        "output": "Yes"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "3 4",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 4 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "right-triangle",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "直角三角形",
      "en": "Right triangle"
    },
    "description": {
      "zh": "輸入排序後的正邊長 a≤b≤c，若為直角三角形輸出 Yes。",
      "en": "Given sorted positive sides a≤b≤c, print Yes iff right triangle."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nif a * a + b * b == c * c\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "3 4 5",
        "output": "Yes"
      },
      {
        "input": "5 12 13",
        "output": "Yes"
      },
      {
        "input": "2 3 4",
        "output": "No"
      },
      {
        "input": "1 1 1",
        "output": "No"
      },
      {
        "input": "2 2 2",
        "output": "No"
      },
      {
        "input": "3 3 3",
        "output": "No"
      },
      {
        "input": "4 4 4",
        "output": "No"
      },
      {
        "input": "5 5 5",
        "output": "No"
      },
      {
        "input": "1 6 6",
        "output": "No"
      },
      {
        "input": "2 7 7",
        "output": "No"
      },
      {
        "input": "1 3 8",
        "output": "No"
      },
      {
        "input": "2 4 9",
        "output": "No"
      },
      {
        "input": "1 3 5",
        "output": "No"
      },
      {
        "input": "1 2 4",
        "output": "No"
      },
      {
        "input": "2 3 5",
        "output": "No"
      },
      {
        "input": "3 4 6",
        "output": "No"
      },
      {
        "input": "4 5 7",
        "output": "No"
      },
      {
        "input": "1 5 6",
        "output": "No"
      },
      {
        "input": "1 2 7",
        "output": "No"
      },
      {
        "input": "2 3 8",
        "output": "No"
      },
      {
        "input": "3 4 9",
        "output": "No"
      },
      {
        "input": "1 4 5",
        "output": "No"
      },
      {
        "input": "2 5 6",
        "output": "No"
      },
      {
        "input": "1 3 7",
        "output": "No"
      },
      {
        "input": "1 5 8",
        "output": "No"
      },
      {
        "input": "1 1 2",
        "output": "No"
      },
      {
        "input": "1 2 2",
        "output": "No"
      },
      {
        "input": "1000 1000 1000",
        "output": "No"
      },
      {
        "input": "1 1 1000",
        "output": "No"
      },
      {
        "input": "6 8 10",
        "output": "Yes"
      },
      {
        "input": "9 12 15",
        "output": "Yes"
      },
      {
        "input": "12 16 20",
        "output": "Yes"
      },
      {
        "input": "15 20 25",
        "output": "Yes"
      },
      {
        "input": "18 24 30",
        "output": "Yes"
      },
      {
        "input": "21 28 35",
        "output": "Yes"
      },
      {
        "input": "24 32 40",
        "output": "Yes"
      },
      {
        "input": "27 36 45",
        "output": "Yes"
      },
      {
        "input": "30 40 50",
        "output": "Yes"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "3 4",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 4 5",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  },
  {
    "id": "discount",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "折扣門檻",
      "en": "Discount threshold"
    },
    "description": {
      "zh": "整數消費額 n≥0，滿 1000 減 100，輸出應付金額。",
      "en": "Subtract 100 from purchases of at least 1000."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n >= 1000\n    say n - 100\nelse\n    say n",
    "cases": [
      {
        "input": "0",
        "output": "0"
      },
      {
        "input": "999",
        "output": "999"
      },
      {
        "input": "1000",
        "output": "900"
      },
      {
        "input": "1500",
        "output": "1400"
      },
      {
        "input": "990",
        "output": "990"
      },
      {
        "input": "991",
        "output": "991"
      },
      {
        "input": "992",
        "output": "992"
      },
      {
        "input": "993",
        "output": "993"
      },
      {
        "input": "994",
        "output": "994"
      },
      {
        "input": "995",
        "output": "995"
      },
      {
        "input": "996",
        "output": "996"
      },
      {
        "input": "997",
        "output": "997"
      },
      {
        "input": "998",
        "output": "998"
      },
      {
        "input": "1001",
        "output": "901"
      },
      {
        "input": "1002",
        "output": "902"
      },
      {
        "input": "1003",
        "output": "903"
      },
      {
        "input": "1004",
        "output": "904"
      },
      {
        "input": "1005",
        "output": "905"
      },
      {
        "input": "1006",
        "output": "906"
      },
      {
        "input": "1007",
        "output": "907"
      },
      {
        "input": "1008",
        "output": "908"
      },
      {
        "input": "1009",
        "output": "909"
      },
      {
        "input": "1010",
        "output": "910"
      },
      {
        "input": "10000",
        "output": "9900"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "shipping",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "運費",
      "en": "Shipping"
    },
    "description": {
      "zh": "購物滿 500 免運，否則加 60，輸出總額。",
      "en": "Orders ≥500 ship free, otherwise add 60."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n >= 500\n    say n\nelse\n    say n + 60",
    "cases": [
      {
        "input": "0",
        "output": "60"
      },
      {
        "input": "499",
        "output": "559"
      },
      {
        "input": "500",
        "output": "500"
      },
      {
        "input": "800",
        "output": "800"
      },
      {
        "input": "490",
        "output": "550"
      },
      {
        "input": "491",
        "output": "551"
      },
      {
        "input": "492",
        "output": "552"
      },
      {
        "input": "493",
        "output": "553"
      },
      {
        "input": "494",
        "output": "554"
      },
      {
        "input": "495",
        "output": "555"
      },
      {
        "input": "496",
        "output": "556"
      },
      {
        "input": "497",
        "output": "557"
      },
      {
        "input": "498",
        "output": "558"
      },
      {
        "input": "501",
        "output": "501"
      },
      {
        "input": "502",
        "output": "502"
      },
      {
        "input": "503",
        "output": "503"
      },
      {
        "input": "504",
        "output": "504"
      },
      {
        "input": "505",
        "output": "505"
      },
      {
        "input": "506",
        "output": "506"
      },
      {
        "input": "507",
        "output": "507"
      },
      {
        "input": "508",
        "output": "508"
      },
      {
        "input": "509",
        "output": "509"
      },
      {
        "input": "510",
        "output": "510"
      },
      {
        "input": "10000",
        "output": "10000"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "password",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "文字比對",
      "en": "Password comparison"
    },
    "description": {
      "zh": "讀入一個文字 token，等於 SE2026 輸出 OK，否則 Denied。",
      "en": "Print OK if the token is SE2026, otherwise Denied."
    },
    "input": {
      "zh": "依序讀取 word:Text（空白分隔）。",
      "en": "Read word:Text in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read word:Text\n# Your code\n",
    "solution": "read word:Text\nif word == \"SE2026\"\n    say \"OK\"\nelse\n    say \"Denied\"",
    "cases": [
      {
        "input": "SE2026",
        "output": "OK"
      },
      {
        "input": "se2026",
        "output": "Denied"
      },
      {
        "input": "abc",
        "output": "Denied"
      },
      {
        "input": "SE",
        "output": "Denied"
      },
      {
        "input": "a",
        "output": "Denied"
      },
      {
        "input": "A",
        "output": "Denied"
      },
      {
        "input": "se",
        "output": "Denied"
      },
      {
        "input": "0",
        "output": "Denied"
      },
      {
        "input": "123",
        "output": "Denied"
      },
      {
        "input": "banana",
        "output": "Denied"
      },
      {
        "input": "aaa",
        "output": "Denied"
      },
      {
        "input": "xyz",
        "output": "Denied"
      },
      {
        "input": "aAa",
        "output": "Denied"
      },
      {
        "input": "a-b",
        "output": "Denied"
      },
      {
        "input": "a_b",
        "output": "Denied"
      },
      {
        "input": "a.b",
        "output": "Denied"
      },
      {
        "input": "Z",
        "output": "Denied"
      },
      {
        "input": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
        "output": "Denied"
      },
      {
        "input": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "output": "Denied"
      },
      {
        "input": "!",
        "output": "Denied"
      },
      {
        "input": "~",
        "output": "Denied"
      },
      {
        "input": "hello",
        "output": "Denied"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "both",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "兩條件皆真",
      "en": "Both true"
    },
    "description": {
      "zh": "讀入兩個 Bool（true/false），皆真輸出 Yes。",
      "en": "Read two Bool tokens; print Yes iff both true."
    },
    "input": {
      "zh": "依序讀取 a:Bool、b:Bool（空白分隔）。",
      "en": "Read a:Bool, b:Bool in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Bool\nread b:Bool\n# Your code\n",
    "solution": "read a:Bool\nread b:Bool\nif a and b\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "true true",
        "output": "Yes"
      },
      {
        "input": "true false",
        "output": "No"
      },
      {
        "input": "false true",
        "output": "No"
      },
      {
        "input": "false false",
        "output": "No"
      },
      {
        "input": " true\ttrue ",
        "output": "Yes"
      },
      {
        "input": " true\tfalse ",
        "output": "No"
      },
      {
        "input": " false\ttrue ",
        "output": "No"
      },
      {
        "input": " false\tfalse ",
        "output": "No"
      },
      {
        "input": "  true\ttrue ",
        "output": "Yes"
      },
      {
        "input": "  true\tfalse ",
        "output": "No"
      },
      {
        "input": "  false\ttrue ",
        "output": "No"
      },
      {
        "input": "  false\tfalse ",
        "output": "No"
      },
      {
        "input": "   true\ttrue ",
        "output": "Yes"
      },
      {
        "input": "   true\tfalse ",
        "output": "No"
      },
      {
        "input": "   false\ttrue ",
        "output": "No"
      },
      {
        "input": "   false\tfalse ",
        "output": "No"
      },
      {
        "input": "    true\ttrue ",
        "output": "Yes"
      },
      {
        "input": "    true\tfalse ",
        "output": "No"
      },
      {
        "input": "    false\ttrue ",
        "output": "No"
      },
      {
        "input": "    false\tfalse ",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "true",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "maybe true",
        "reason": {
          "zh": "不合法 Bool",
          "en": "Invalid Bool"
        }
      }
    ]
  },
  {
    "id": "either",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "任一條件",
      "en": "Either true"
    },
    "description": {
      "zh": "讀入兩個 Bool，至少一個為真輸出 Yes。",
      "en": "Read two Bool values; print Yes iff either is true."
    },
    "input": {
      "zh": "依序讀取 a:Bool、b:Bool（空白分隔）。",
      "en": "Read a:Bool, b:Bool in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Bool\nread b:Bool\n# Your code\n",
    "solution": "read a:Bool\nread b:Bool\nif a or b\n    say \"Yes\"\nelse\n    say \"No\"",
    "cases": [
      {
        "input": "true true",
        "output": "Yes"
      },
      {
        "input": "true false",
        "output": "Yes"
      },
      {
        "input": "false true",
        "output": "Yes"
      },
      {
        "input": "false false",
        "output": "No"
      },
      {
        "input": " true\ttrue ",
        "output": "Yes"
      },
      {
        "input": " true\tfalse ",
        "output": "Yes"
      },
      {
        "input": " false\ttrue ",
        "output": "Yes"
      },
      {
        "input": " false\tfalse ",
        "output": "No"
      },
      {
        "input": "  true\ttrue ",
        "output": "Yes"
      },
      {
        "input": "  true\tfalse ",
        "output": "Yes"
      },
      {
        "input": "  false\ttrue ",
        "output": "Yes"
      },
      {
        "input": "  false\tfalse ",
        "output": "No"
      },
      {
        "input": "   true\ttrue ",
        "output": "Yes"
      },
      {
        "input": "   true\tfalse ",
        "output": "Yes"
      },
      {
        "input": "   false\ttrue ",
        "output": "Yes"
      },
      {
        "input": "   false\tfalse ",
        "output": "No"
      },
      {
        "input": "    true\ttrue ",
        "output": "Yes"
      },
      {
        "input": "    true\tfalse ",
        "output": "Yes"
      },
      {
        "input": "    false\ttrue ",
        "output": "Yes"
      },
      {
        "input": "    false\tfalse ",
        "output": "No"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "true",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "maybe true",
        "reason": {
          "zh": "不合法 Bool",
          "en": "Invalid Bool"
        }
      }
    ]
  },
  {
    "id": "sign",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "正負零分類",
      "en": "Sign"
    },
    "description": {
      "zh": "輸出 Positive、Negative 或 Zero。",
      "en": "Print Positive, Negative or Zero."
    },
    "input": {
      "zh": "依序讀取 n:Int（空白分隔）。",
      "en": "Read n:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read n:Int\n# Your code\n",
    "solution": "read n:Int\nif n > 0\n    say \"Positive\"\nelse\n    if n < 0\n        say \"Negative\"\n    else\n        say \"Zero\"",
    "cases": [
      {
        "input": "-3",
        "output": "Negative"
      },
      {
        "input": "0",
        "output": "Zero"
      },
      {
        "input": "5",
        "output": "Positive"
      },
      {
        "input": "-1",
        "output": "Negative"
      },
      {
        "input": "1",
        "output": "Positive"
      },
      {
        "input": "2",
        "output": "Positive"
      },
      {
        "input": "-2",
        "output": "Negative"
      },
      {
        "input": "3",
        "output": "Positive"
      },
      {
        "input": "9",
        "output": "Positive"
      },
      {
        "input": "-9",
        "output": "Negative"
      },
      {
        "input": "10",
        "output": "Positive"
      },
      {
        "input": "-10",
        "output": "Negative"
      },
      {
        "input": "59",
        "output": "Positive"
      },
      {
        "input": "60",
        "output": "Positive"
      },
      {
        "input": "99",
        "output": "Positive"
      },
      {
        "input": "100",
        "output": "Positive"
      },
      {
        "input": "101",
        "output": "Positive"
      },
      {
        "input": "499",
        "output": "Positive"
      },
      {
        "input": "500",
        "output": "Positive"
      },
      {
        "input": "999",
        "output": "Positive"
      },
      {
        "input": "1000",
        "output": "Positive"
      },
      {
        "input": "-1000",
        "output": "Negative"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
    "id": "max-three",
    "category": "conditions",
    "level": 2,
    "title": {
      "zh": "三數最大值",
      "en": "Maximum of three"
    },
    "description": {
      "zh": "輸出三整數最大者。",
      "en": "Print the maximum of three integers."
    },
    "input": {
      "zh": "依序讀取 a:Int、b:Int、c:Int（空白分隔）。",
      "en": "Read a:Int, b:Int, c:Int in order, separated by whitespace."
    },
    "output": {
      "zh": "依題意輸出結果，不加額外提示。",
      "en": "Print the required result without prompts."
    },
    "starter": "read a:Int\nread b:Int\nread c:Int\n# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nbest = a\nif b > best\n    best = b\nif c > best\n    best = c\nsay best",
    "cases": [
      {
        "input": "2 3 4",
        "output": "4"
      },
      {
        "input": "-4 2 5",
        "output": "5"
      },
      {
        "input": "0 0 0",
        "output": "0"
      },
      {
        "input": "10 10 10",
        "output": "10"
      },
      {
        "input": "-9 -1 -5",
        "output": "-1"
      },
      {
        "input": "0 1 1",
        "output": "1"
      },
      {
        "input": "1 0 -1",
        "output": "1"
      },
      {
        "input": "1 1 2",
        "output": "2"
      },
      {
        "input": "-1 -1 -2",
        "output": "-1"
      },
      {
        "input": "-1 1 3",
        "output": "3"
      },
      {
        "input": "1 -1 -3",
        "output": "1"
      },
      {
        "input": "1000 1000 9",
        "output": "1000"
      },
      {
        "input": "-1000 -1000 -9",
        "output": "-9"
      },
      {
        "input": "-1000 1000 10",
        "output": "1000"
      },
      {
        "input": "1000 -1000 -10",
        "output": "1000"
      },
      {
        "input": "999 1000 59",
        "output": "1000"
      },
      {
        "input": "1000 999 60",
        "output": "1000"
      },
      {
        "input": "2 3 99",
        "output": "99"
      },
      {
        "input": "3 2 100",
        "output": "100"
      },
      {
        "input": "7 7 101",
        "output": "101"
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
        "output": "999"
      },
      {
        "input": "-1000 0 1000",
        "output": "1000"
      },
      {
        "input": "1000 0 -1000",
        "output": "1000"
      },
      {
        "input": "0 1000 0",
        "output": "1000"
      },
      {
        "input": "4 8 1",
        "output": "8"
      },
      {
        "input": "8 4 -1",
        "output": "8"
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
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
        "input": "2 3",
        "reason": {
          "zh": "輸入欄位不足",
          "en": "Missing fields"
        }
      },
      {
        "input": "not_a_number 3 4",
        "reason": {
          "zh": "數字欄位格式錯誤",
          "en": "Malformed numeric field"
        }
      }
    ]
  }
];
