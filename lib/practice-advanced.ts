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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [
      "test"
    ],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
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
      }
    ],
    "mode": "native",
    "modules": [],
    "hint": {
      "zh": "先選擇資料結構，再拆解成較小的操作。",
      "en": "Choose a data structure, then break the problem into smaller operations."
    }
  }
];
