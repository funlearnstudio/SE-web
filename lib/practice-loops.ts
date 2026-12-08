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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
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
      }
    ],
    "mode": "online",
    "modules": [],
    "hint": {
      "zh": "先手算範例，再選擇累加器、迴圈或條件。",
      "en": "Trace a sample by hand, then choose accumulators, loops or conditions."
    }
  }
];
