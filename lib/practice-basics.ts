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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先找出輸入與輸出的關係，再用本章語法實作。",
      "en": "Identify the input-output relationship and implement it using the relevant syntax."
    }
  }
];
