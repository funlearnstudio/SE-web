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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "statistics"
    ],
    "hint": {
      "zh": "查閱 statistics 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in statistics and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "math"
    ],
    "hint": {
      "zh": "查閱 math 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in math and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "hint": {
      "zh": "查閱 text 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in text and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "encoding"
    ],
    "hint": {
      "zh": "查閱 encoding 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in encoding and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "encoding"
    ],
    "hint": {
      "zh": "查閱 encoding 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in encoding and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "json"
    ],
    "hint": {
      "zh": "查閱 json 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in json and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "json"
    ],
    "hint": {
      "zh": "查閱 json 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in json and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "path"
    ],
    "hint": {
      "zh": "查閱 path 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in path and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "path"
    ],
    "hint": {
      "zh": "查閱 path 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in path and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "option"
    ],
    "hint": {
      "zh": "查閱 option 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in option and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "result"
    ],
    "hint": {
      "zh": "查閱 result 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in result and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "numeric"
    ],
    "hint": {
      "zh": "查閱 numeric 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in numeric and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "numeric"
    ],
    "hint": {
      "zh": "查閱 numeric 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in numeric and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "crypto"
    ],
    "hint": {
      "zh": "查閱 crypto 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in crypto and choose the relevant member."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "random"
    ],
    "hint": {
      "zh": "查閱 random 模組的函式簽名，再選擇適合的成員。",
      "en": "Consult the signatures in random and choose the relevant member."
    }
  }
];
