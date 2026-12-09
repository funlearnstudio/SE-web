export const expandedD=[
  {
    "id": "case-grid-components-1",
    "topic": "grid-components",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "購物中心可通行區域",
      "en": "Shopping mall walkable components"
    },
    "description": {
      "zh": "地圖由 h 列、w 欄的格子組成，每格為0或1。本次調查把數值 0 定義為可通行區，其餘格子不列入統計。若兩個目標格可以沿指定相鄰方向，經過任意數目的目標格互相到達，就屬於同一個連通區，不必直接相鄰。\n\n相鄰只包含上、下、左、右四方向，斜角接觸不算相連。請依照指定規則辨識全部區域，求連通區總數、目標格總數、最大連通區格數、達最大格數的區域數，以及僅一格的區域數。一格只能屬於一區，不能重複計入。\n\n地圖外不存在格子，不允許從右邊界繞回左邊界。沒有目標格時五項皆0；僅有一個目標格時五項皆1。大小相同的不同區域仍分開計數。搜尋時必須記錄已造訪格子，避免有環的區域反覆入隊。資料以列優先輸入，第一個數值位於左上角。",
      "en": "Find components of cells equal to 0 under 4-neighbor adjacency. Paths may pass through any number of target cells. Report component count, target cells, max size, number at max size and singleton count. No wrapping; no targets gives five zeros. Count each cell once; input is row-major."
    },
    "variables": {
      "zh": "h列、w欄、a_(r,c)格值；s_i為第i區的格數，K區數、T目標格數、M最大區大小、C最大區數量、S單格區數。",
      "en": "h,w,a_(r,c), component size s_i; K components,T cells,M maximum,C max count,S singleton count."
    },
    "definition": {
      "zh": "以 V={(r,c):a_(r,c)=0} 為頂點，4方向相鄰建立無向邊。連通區大小為s_i；T=Σs_i，M=max(s_i)（空為0），C=Σ[s_i=M]，S=Σ[s_i=1]。",
      "en": "Graph on target cells with 4-neighbor edges. T=sum sizes,M=max or0,C=count max,S=count size1."
    },
    "input": {
      "zh": "h w，接 h×w 個0或1，列優先；1≤h,w≤15。",
      "en": "h w then h*w binary cells; h,w1..15."
    },
    "output": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "outputFields": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 4、4、1、4、4。",
      "en": "Example 1 gives 4, 4, 1, 4, 4 in the stated order."
    },
    "hint": {
      "zh": "從未造訪的目標格開始 BFS；入隊時標記。",
      "en": "Start BFS at each unvisited target and mark on enqueue."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread w:Int\ngrid[h][w]:Int = []\nseen[h][w]:Int = []\nsize = h * w\nqr[size]:Int = []\nqc[size]:Int = []\ndr = [-1, 1, 0, 0]\ndc = [0, 0, -1, 1]\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        read x:Int\n        grid[r][c] = x\n        seen[r][c] = 0\nregions = 0\ntotal = 0\nbest = 0\nties = 0\nsingle = 0\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        if grid[r][c] == 0 and seen[r][c] == 0\n            regions += 1\n            head = 0\n            tail = 1\n            qr[0] = r\n            qc[0] = c\n            seen[r][c] = 1\n            while head < tail\n                x = qr[head]\n                y = qc[head]\n                head += 1\n                for k in 0..3\n                    nx = x + dr[k]\n                    ny = y + dc[k]\n                    if nx >= 0 and nx < h and ny >= 0 and ny < w\n                        if grid[nx][ny] == 0 and seen[nx][ny] == 0\n                            seen[nx][ny] = 1\n                            qr[tail] = nx\n                            qc[tail] = ny\n                            tail += 1\n            total += tail\n            if tail == 1\n                single += 1\n            if tail > best\n                best = tail\n                ties = 1\n            else if tail == best\n                ties += 1\nsay regions\nsay total\nsay best\nsay ties\nsay single",
    "cases": [
      {
        "input": "3 3 1 0 1 0 1 0 1 0 1",
        "output": "4\n4\n1\n4\n4"
      },
      {
        "input": "1 1 0",
        "output": "1\n1\n1\n1\n1"
      },
      {
        "input": "1 1 1",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "15 15 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "1\n225\n225\n1\n0"
      },
      {
        "input": "15 15 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "4 7 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1",
        "output": "4\n15\n10\n1\n2"
      },
      {
        "input": "14 10 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0",
        "output": "20\n55\n11\n1\n10"
      },
      {
        "input": "12 5 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1",
        "output": "6\n33\n12\n1\n2"
      },
      {
        "input": "1 15 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0",
        "output": "5\n8\n3\n1\n3"
      },
      {
        "input": "5 11 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1",
        "output": "9\n27\n7\n1\n3"
      },
      {
        "input": "8 6 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1",
        "output": "3\n35\n22\n1\n0"
      },
      {
        "input": "11 7 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1",
        "output": "7\n44\n18\n2\n2"
      },
      {
        "input": "11 4 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0",
        "output": "9\n18\n4\n1\n4"
      },
      {
        "input": "14 4 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0",
        "output": "8\n28\n14\n1\n3"
      },
      {
        "input": "9 5 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0",
        "output": "5\n20\n16\n1\n4"
      },
      {
        "input": "2 12 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0",
        "output": "3\n5\n3\n1\n2"
      },
      {
        "input": "4 12 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1",
        "output": "8\n21\n10\n1\n5"
      },
      {
        "input": "1 6 0 1 0 1 0 1",
        "output": "3\n3\n1\n3\n3"
      },
      {
        "input": "8 14 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1",
        "output": "11\n60\n22\n1\n3"
      },
      {
        "input": "14 5 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1",
        "output": "7\n40\n21\n1\n3"
      },
      {
        "input": "14 2 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0",
        "output": "5\n17\n9\n1\n3"
      },
      {
        "input": "9 3 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0",
        "output": "3\n15\n12\n1\n1"
      },
      {
        "input": "8 10 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1",
        "output": "11\n39\n11\n1\n3"
      },
      {
        "input": "13 13 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0",
        "output": "15\n73\n19\n1\n6"
      },
      {
        "input": "15 5 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0",
        "output": "5\n38\n28\n1\n2"
      },
      {
        "input": "10 9 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1",
        "output": "13\n44\n11\n1\n6"
      },
      {
        "input": "14 1 1 1 0 1 0 1 0 1 0 0 0 0 0 0",
        "output": "4\n9\n6\n1\n3"
      },
      {
        "input": "11 9 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0",
        "output": "5\n63\n44\n1\n2"
      },
      {
        "input": "1 8 0 1 1 1 0 1 1 0",
        "output": "3\n3\n1\n3\n3"
      },
      {
        "input": "11 1 1 1 0 0 1 1 0 0 1 1 1",
        "output": "2\n4\n2\n2\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 3 1 0 1 0 1 0 1 0",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-grid-components-2",
    "topic": "grid-components",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "農田積水區塊辨識",
      "en": "Flooded farm regions"
    },
    "description": {
      "zh": "地圖由 h 列、w 欄的格子組成，每格為0或1。本次調查把數值 1 定義為積水區，其餘格子不列入統計。若兩個目標格可以沿指定相鄰方向，經過任意數目的目標格互相到達，就屬於同一個連通區，不必直接相鄰。\n\n相鄰只包含上、下、左、右四方向，斜角接觸不算相連。請依照指定規則辨識全部區域，求連通區總數、目標格總數、最大連通區格數、達最大格數的區域數，以及僅一格的區域數。一格只能屬於一區，不能重複計入。\n\n地圖外不存在格子，不允許從右邊界繞回左邊界。沒有目標格時五項皆0；僅有一個目標格時五項皆1。大小相同的不同區域仍分開計數。搜尋時必須記錄已造訪格子，避免有環的區域反覆入隊。資料以列優先輸入，第一個數值位於左上角。",
      "en": "Find components of cells equal to 1 under 4-neighbor adjacency. Paths may pass through any number of target cells. Report component count, target cells, max size, number at max size and singleton count. No wrapping; no targets gives five zeros. Count each cell once; input is row-major."
    },
    "variables": {
      "zh": "h列、w欄、a_(r,c)格值；s_i為第i區的格數，K區數、T目標格數、M最大區大小、C最大區數量、S單格區數。",
      "en": "h,w,a_(r,c), component size s_i; K components,T cells,M maximum,C max count,S singleton count."
    },
    "definition": {
      "zh": "以 V={(r,c):a_(r,c)=1} 為頂點，4方向相鄰建立無向邊。連通區大小為s_i；T=Σs_i，M=max(s_i)（空為0），C=Σ[s_i=M]，S=Σ[s_i=1]。",
      "en": "Graph on target cells with 4-neighbor edges. T=sum sizes,M=max or0,C=count max,S=count size1."
    },
    "input": {
      "zh": "h w，接 h×w 個0或1，列優先；1≤h,w≤15。",
      "en": "h w then h*w binary cells; h,w1..15."
    },
    "output": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "outputFields": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 5、5、1、5、5。",
      "en": "Example 1 gives 5, 5, 1, 5, 5 in the stated order."
    },
    "hint": {
      "zh": "從未造訪的目標格開始 BFS；入隊時標記。",
      "en": "Start BFS at each unvisited target and mark on enqueue."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread w:Int\ngrid[h][w]:Int = []\nseen[h][w]:Int = []\nsize = h * w\nqr[size]:Int = []\nqc[size]:Int = []\ndr = [-1, 1, 0, 0]\ndc = [0, 0, -1, 1]\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        read x:Int\n        grid[r][c] = x\n        seen[r][c] = 0\nregions = 0\ntotal = 0\nbest = 0\nties = 0\nsingle = 0\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        if grid[r][c] == 1 and seen[r][c] == 0\n            regions += 1\n            head = 0\n            tail = 1\n            qr[0] = r\n            qc[0] = c\n            seen[r][c] = 1\n            while head < tail\n                x = qr[head]\n                y = qc[head]\n                head += 1\n                for k in 0..3\n                    nx = x + dr[k]\n                    ny = y + dc[k]\n                    if nx >= 0 and nx < h and ny >= 0 and ny < w\n                        if grid[nx][ny] == 1 and seen[nx][ny] == 0\n                            seen[nx][ny] = 1\n                            qr[tail] = nx\n                            qc[tail] = ny\n                            tail += 1\n            total += tail\n            if tail == 1\n                single += 1\n            if tail > best\n                best = tail\n                ties = 1\n            else if tail == best\n                ties += 1\nsay regions\nsay total\nsay best\nsay ties\nsay single",
    "cases": [
      {
        "input": "3 3 1 0 1 0 1 0 1 0 1",
        "output": "5\n5\n1\n5\n5"
      },
      {
        "input": "1 1 1",
        "output": "1\n1\n1\n1\n1"
      },
      {
        "input": "1 1 0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "15 15 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",
        "output": "1\n225\n225\n1\n0"
      },
      {
        "input": "15 15 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "4 3 1 1 1 1 1 0 0 0 0 1 1 1",
        "output": "2\n8\n5\n1\n0"
      },
      {
        "input": "7 1 1 1 1 0 0 0 1",
        "output": "2\n4\n3\n1\n1"
      },
      {
        "input": "6 5 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0",
        "output": "6\n15\n4\n3\n3"
      },
      {
        "input": "11 6 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1",
        "output": "10\n33\n8\n2\n4"
      },
      {
        "input": "14 3 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1",
        "output": "2\n30\n28\n1\n0"
      },
      {
        "input": "2 4 0 1 0 0 1 0 0 1",
        "output": "3\n3\n1\n3\n3"
      },
      {
        "input": "3 6 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0",
        "output": "2\n12\n11\n1\n1"
      },
      {
        "input": "8 3 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1",
        "output": "3\n15\n8\n1\n1"
      },
      {
        "input": "2 1 0 1",
        "output": "1\n1\n1\n1\n1"
      },
      {
        "input": "12 7 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1",
        "output": "10\n38\n15\n1\n2"
      },
      {
        "input": "3 7 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1",
        "output": "3\n12\n8\n1\n1"
      },
      {
        "input": "8 3 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0",
        "output": "5\n12\n4\n1\n1"
      },
      {
        "input": "11 10 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0",
        "output": "16\n42\n11\n1\n7"
      },
      {
        "input": "6 4 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1",
        "output": "2\n11\n10\n1\n1"
      },
      {
        "input": "5 1 1 0 0 1 1",
        "output": "2\n3\n2\n1\n1"
      },
      {
        "input": "14 5 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1",
        "output": "10\n41\n12\n1\n5"
      },
      {
        "input": "12 5 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1",
        "output": "8\n30\n19\n1\n5"
      },
      {
        "input": "9 15 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1",
        "output": "9\n78\n45\n1\n5"
      },
      {
        "input": "11 7 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0",
        "output": "10\n37\n20\n1\n4"
      },
      {
        "input": "13 4 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0",
        "output": "11\n20\n4\n2\n7"
      },
      {
        "input": "10 12 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0",
        "output": "11\n54\n18\n1\n6"
      },
      {
        "input": "7 2 1 1 1 0 1 1 1 1 0 0 0 1 1 0",
        "output": "3\n9\n7\n1\n2"
      },
      {
        "input": "7 5 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0",
        "output": "6\n19\n7\n1\n3"
      },
      {
        "input": "7 10 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1",
        "output": "10\n36\n18\n1\n5"
      },
      {
        "input": "5 10 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1",
        "output": "3\n33\n30\n1\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 3 1 0 1 0 1 0 1 0",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-grid-components-3",
    "topic": "grid-components",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "像素圖案連通分析",
      "en": "Pixel component analysis"
    },
    "description": {
      "zh": "地圖由 h 列、w 欄的格子組成，每格為0或1。本次調查把數值 1 定義為著色像素，其餘格子不列入統計。若兩個目標格可以沿指定相鄰方向，經過任意數目的目標格互相到達，就屬於同一個連通區，不必直接相鄰。\n\n相鄰包含上、下、左、右及四個斜角，共八方向，斜角接觸也算相連。請依照指定規則辨識全部區域，求連通區總數、目標格總數、最大連通區格數、達最大格數的區域數，以及僅一格的區域數。一格只能屬於一區，不能重複計入。\n\n地圖外不存在格子，不允許從右邊界繞回左邊界。沒有目標格時五項皆0；僅有一個目標格時五項皆1。大小相同的不同區域仍分開計數。搜尋時必須記錄已造訪格子，避免有環的區域反覆入隊。資料以列優先輸入，第一個數值位於左上角。",
      "en": "Find components of cells equal to 1 under 8-neighbor adjacency. Paths may pass through any number of target cells. Report component count, target cells, max size, number at max size and singleton count. No wrapping; no targets gives five zeros. Count each cell once; input is row-major."
    },
    "variables": {
      "zh": "h列、w欄、a_(r,c)格值；s_i為第i區的格數，K區數、T目標格數、M最大區大小、C最大區數量、S單格區數。",
      "en": "h,w,a_(r,c), component size s_i; K components,T cells,M maximum,C max count,S singleton count."
    },
    "definition": {
      "zh": "以 V={(r,c):a_(r,c)=1} 為頂點，8方向相鄰建立無向邊。連通區大小為s_i；T=Σs_i，M=max(s_i)（空為0），C=Σ[s_i=M]，S=Σ[s_i=1]。",
      "en": "Graph on target cells with 8-neighbor edges. T=sum sizes,M=max or0,C=count max,S=count size1."
    },
    "input": {
      "zh": "h w，接 h×w 個0或1，列優先；1≤h,w≤15。",
      "en": "h w then h*w binary cells; h,w1..15."
    },
    "output": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "outputFields": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、5、5、1、0。",
      "en": "Example 1 gives 1, 5, 5, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "從未造訪的目標格開始 BFS；入隊時標記。",
      "en": "Start BFS at each unvisited target and mark on enqueue."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread w:Int\ngrid[h][w]:Int = []\nseen[h][w]:Int = []\nsize = h * w\nqr[size]:Int = []\nqc[size]:Int = []\ndr = [-1, 1, 0, 0, -1, -1, 1, 1]\ndc = [0, 0, -1, 1, -1, 1, -1, 1]\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        read x:Int\n        grid[r][c] = x\n        seen[r][c] = 0\nregions = 0\ntotal = 0\nbest = 0\nties = 0\nsingle = 0\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        if grid[r][c] == 1 and seen[r][c] == 0\n            regions += 1\n            head = 0\n            tail = 1\n            qr[0] = r\n            qc[0] = c\n            seen[r][c] = 1\n            while head < tail\n                x = qr[head]\n                y = qc[head]\n                head += 1\n                for k in 0..7\n                    nx = x + dr[k]\n                    ny = y + dc[k]\n                    if nx >= 0 and nx < h and ny >= 0 and ny < w\n                        if grid[nx][ny] == 1 and seen[nx][ny] == 0\n                            seen[nx][ny] = 1\n                            qr[tail] = nx\n                            qc[tail] = ny\n                            tail += 1\n            total += tail\n            if tail == 1\n                single += 1\n            if tail > best\n                best = tail\n                ties = 1\n            else if tail == best\n                ties += 1\nsay regions\nsay total\nsay best\nsay ties\nsay single",
    "cases": [
      {
        "input": "3 3 1 0 1 0 1 0 1 0 1",
        "output": "1\n5\n5\n1\n0"
      },
      {
        "input": "1 1 1",
        "output": "1\n1\n1\n1\n1"
      },
      {
        "input": "1 1 0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "15 15 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",
        "output": "1\n225\n225\n1\n0"
      },
      {
        "input": "15 15 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "7 8 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0",
        "output": "3\n31\n25\n1\n0"
      },
      {
        "input": "6 14 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0",
        "output": "2\n37\n36\n1\n1"
      },
      {
        "input": "7 10 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1",
        "output": "5\n30\n25\n1\n3"
      },
      {
        "input": "12 1 0 0 0 0 0 0 0 0 0 0 1 1",
        "output": "1\n2\n2\n1\n0"
      },
      {
        "input": "11 6 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0",
        "output": "5\n27\n10\n1\n1"
      },
      {
        "input": "3 11 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1",
        "output": "1\n20\n20\n1\n0"
      },
      {
        "input": "15 8 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1",
        "output": "1\n62\n62\n1\n0"
      },
      {
        "input": "7 11 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1",
        "output": "2\n49\n41\n1\n0"
      },
      {
        "input": "13 10 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0",
        "output": "2\n63\n60\n1\n0"
      },
      {
        "input": "14 13 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1",
        "output": "9\n78\n50\n1\n3"
      },
      {
        "input": "5 2 0 1 1 1 1 0 0 0 1 1",
        "output": "2\n6\n4\n1\n0"
      },
      {
        "input": "5 14 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0",
        "output": "2\n33\n19\n1\n0"
      },
      {
        "input": "15 15 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0",
        "output": "4\n122\n106\n1\n1"
      },
      {
        "input": "9 9 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0",
        "output": "4\n35\n27\n1\n1"
      },
      {
        "input": "7 9 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0",
        "output": "3\n26\n19\n1\n0"
      },
      {
        "input": "4 7 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0",
        "output": "3\n12\n6\n1\n1"
      },
      {
        "input": "11 1 0 0 1 1 0 0 1 1 1 1 0",
        "output": "2\n6\n4\n1\n0"
      },
      {
        "input": "7 14 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1",
        "output": "4\n50\n22\n1\n1"
      },
      {
        "input": "15 8 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1",
        "output": "2\n77\n76\n1\n1"
      },
      {
        "input": "12 3 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0",
        "output": "2\n15\n14\n1\n1"
      },
      {
        "input": "3 3 1 1 1 0 0 0 1 0 0",
        "output": "2\n4\n3\n1\n1"
      },
      {
        "input": "13 1 1 1 1 0 0 1 0 1 1 1 0 1 0",
        "output": "4\n8\n3\n2\n2"
      },
      {
        "input": "11 3 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0",
        "output": "2\n14\n11\n1\n0"
      },
      {
        "input": "2 3 1 0 0 1 0 1",
        "output": "2\n3\n2\n1\n1"
      },
      {
        "input": "6 5 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0",
        "output": "1\n15\n15\n1\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 3 1 0 1 0 1 0 1 0",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-grid-components-4",
    "topic": "grid-components",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "電路板相鄰接點分組",
      "en": "Circuit contact grouping"
    },
    "description": {
      "zh": "地圖由 h 列、w 欄的格子組成，每格為0或1。本次調查把數值 0 定義為有效接點，其餘格子不列入統計。若兩個目標格可以沿指定相鄰方向，經過任意數目的目標格互相到達，就屬於同一個連通區，不必直接相鄰。\n\n相鄰包含上、下、左、右及四個斜角，共八方向，斜角接觸也算相連。請依照指定規則辨識全部區域，求連通區總數、目標格總數、最大連通區格數、達最大格數的區域數，以及僅一格的區域數。一格只能屬於一區，不能重複計入。\n\n地圖外不存在格子，不允許從右邊界繞回左邊界。沒有目標格時五項皆0；僅有一個目標格時五項皆1。大小相同的不同區域仍分開計數。搜尋時必須記錄已造訪格子，避免有環的區域反覆入隊。資料以列優先輸入，第一個數值位於左上角。",
      "en": "Find components of cells equal to 0 under 8-neighbor adjacency. Paths may pass through any number of target cells. Report component count, target cells, max size, number at max size and singleton count. No wrapping; no targets gives five zeros. Count each cell once; input is row-major."
    },
    "variables": {
      "zh": "h列、w欄、a_(r,c)格值；s_i為第i區的格數，K區數、T目標格數、M最大區大小、C最大區數量、S單格區數。",
      "en": "h,w,a_(r,c), component size s_i; K components,T cells,M maximum,C max count,S singleton count."
    },
    "definition": {
      "zh": "以 V={(r,c):a_(r,c)=0} 為頂點，8方向相鄰建立無向邊。連通區大小為s_i；T=Σs_i，M=max(s_i)（空為0），C=Σ[s_i=M]，S=Σ[s_i=1]。",
      "en": "Graph on target cells with 8-neighbor edges. T=sum sizes,M=max or0,C=count max,S=count size1."
    },
    "input": {
      "zh": "h w，接 h×w 個0或1，列優先；1≤h,w≤15。",
      "en": "h w then h*w binary cells; h,w1..15."
    },
    "output": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "outputFields": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、4、4、1、0。",
      "en": "Example 1 gives 1, 4, 4, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "從未造訪的目標格開始 BFS；入隊時標記。",
      "en": "Start BFS at each unvisited target and mark on enqueue."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread w:Int\ngrid[h][w]:Int = []\nseen[h][w]:Int = []\nsize = h * w\nqr[size]:Int = []\nqc[size]:Int = []\ndr = [-1, 1, 0, 0, -1, -1, 1, 1]\ndc = [0, 0, -1, 1, -1, 1, -1, 1]\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        read x:Int\n        grid[r][c] = x\n        seen[r][c] = 0\nregions = 0\ntotal = 0\nbest = 0\nties = 0\nsingle = 0\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        if grid[r][c] == 0 and seen[r][c] == 0\n            regions += 1\n            head = 0\n            tail = 1\n            qr[0] = r\n            qc[0] = c\n            seen[r][c] = 1\n            while head < tail\n                x = qr[head]\n                y = qc[head]\n                head += 1\n                for k in 0..7\n                    nx = x + dr[k]\n                    ny = y + dc[k]\n                    if nx >= 0 and nx < h and ny >= 0 and ny < w\n                        if grid[nx][ny] == 0 and seen[nx][ny] == 0\n                            seen[nx][ny] = 1\n                            qr[tail] = nx\n                            qc[tail] = ny\n                            tail += 1\n            total += tail\n            if tail == 1\n                single += 1\n            if tail > best\n                best = tail\n                ties = 1\n            else if tail == best\n                ties += 1\nsay regions\nsay total\nsay best\nsay ties\nsay single",
    "cases": [
      {
        "input": "3 3 1 0 1 0 1 0 1 0 1",
        "output": "1\n4\n4\n1\n0"
      },
      {
        "input": "1 1 0",
        "output": "1\n1\n1\n1\n1"
      },
      {
        "input": "1 1 1",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "15 15 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "1\n225\n225\n1\n0"
      },
      {
        "input": "15 15 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "9 12 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0",
        "output": "1\n67\n67\n1\n0"
      },
      {
        "input": "1 7 1 0 0 0 0 1 1",
        "output": "1\n4\n4\n1\n0"
      },
      {
        "input": "15 2 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0",
        "output": "4\n13\n6\n1\n2"
      },
      {
        "input": "12 3 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1",
        "output": "3\n17\n9\n1\n0"
      },
      {
        "input": "8 9 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0",
        "output": "2\n35\n34\n1\n1"
      },
      {
        "input": "13 4 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1",
        "output": "5\n16\n6\n1\n2"
      },
      {
        "input": "5 8 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1",
        "output": "5\n16\n10\n1\n2"
      },
      {
        "input": "2 5 1 0 1 0 1 1 1 0 1 1",
        "output": "1\n3\n3\n1\n0"
      },
      {
        "input": "1 3 0 0 1",
        "output": "1\n2\n2\n1\n0"
      },
      {
        "input": "15 8 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0",
        "output": "2\n64\n60\n1\n0"
      },
      {
        "input": "7 14 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0",
        "output": "1\n63\n63\n1\n0"
      },
      {
        "input": "8 6 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0",
        "output": "2\n26\n25\n1\n1"
      },
      {
        "input": "14 8 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0",
        "output": "3\n53\n50\n1\n1"
      },
      {
        "input": "13 8 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1",
        "output": "12\n39\n9\n1\n4"
      },
      {
        "input": "12 3 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1",
        "output": "3\n16\n7\n1\n0"
      },
      {
        "input": "2 6 1 1 0 0 1 1 0 0 0 0 1 0",
        "output": "2\n7\n6\n1\n1"
      },
      {
        "input": "5 5 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0",
        "output": "2\n13\n12\n1\n1"
      },
      {
        "input": "10 6 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0",
        "output": "2\n30\n28\n1\n0"
      },
      {
        "input": "8 14 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0",
        "output": "1\n68\n68\n1\n0"
      },
      {
        "input": "4 5 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0",
        "output": "1\n13\n13\n1\n0"
      },
      {
        "input": "4 2 0 0 0 1 0 0 1 1",
        "output": "1\n5\n5\n1\n0"
      },
      {
        "input": "4 7 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1",
        "output": "2\n11\n8\n1\n0"
      },
      {
        "input": "14 4 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0",
        "output": "2\n27\n19\n1\n0"
      },
      {
        "input": "14 9 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0",
        "output": "5\n52\n31\n1\n0"
      },
      {
        "input": "9 11 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0",
        "output": "3\n49\n46\n1\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 3 1 0 1 0 1 0 1 0",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-grid-components-5",
    "topic": "grid-components",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "校園地圖障礙物聚集",
      "en": "Campus obstacle clusters"
    },
    "description": {
      "zh": "地圖由 h 列、w 欄的格子組成，每格為0或1。本次調查把數值 1 定義為障礙格，其餘格子不列入統計。若兩個目標格可以沿指定相鄰方向，經過任意數目的目標格互相到達，就屬於同一個連通區，不必直接相鄰。\n\n相鄰只包含上、下、左、右四方向，斜角接觸不算相連。請依照指定規則辨識全部區域，求連通區總數、目標格總數、最大連通區格數、達最大格數的區域數，以及僅一格的區域數。一格只能屬於一區，不能重複計入。\n\n地圖外不存在格子，不允許從右邊界繞回左邊界。沒有目標格時五項皆0；僅有一個目標格時五項皆1。大小相同的不同區域仍分開計數。搜尋時必須記錄已造訪格子，避免有環的區域反覆入隊。資料以列優先輸入，第一個數值位於左上角。",
      "en": "Find components of cells equal to 1 under 4-neighbor adjacency. Paths may pass through any number of target cells. Report component count, target cells, max size, number at max size and singleton count. No wrapping; no targets gives five zeros. Count each cell once; input is row-major."
    },
    "variables": {
      "zh": "h列、w欄、a_(r,c)格值；s_i為第i區的格數，K區數、T目標格數、M最大區大小、C最大區數量、S單格區數。",
      "en": "h,w,a_(r,c), component size s_i; K components,T cells,M maximum,C max count,S singleton count."
    },
    "definition": {
      "zh": "以 V={(r,c):a_(r,c)=1} 為頂點，4方向相鄰建立無向邊。連通區大小為s_i；T=Σs_i，M=max(s_i)（空為0），C=Σ[s_i=M]，S=Σ[s_i=1]。",
      "en": "Graph on target cells with 4-neighbor edges. T=sum sizes,M=max or0,C=count max,S=count size1."
    },
    "input": {
      "zh": "h w，接 h×w 個0或1，列優先；1≤h,w≤15。",
      "en": "h w then h*w binary cells; h,w1..15."
    },
    "output": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "outputFields": {
      "zh": "五行 K、T、M、C、S。",
      "en": "Five lines K,T,M,C,S."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 5、5、1、5、5。",
      "en": "Example 1 gives 5, 5, 1, 5, 5 in the stated order."
    },
    "hint": {
      "zh": "從未造訪的目標格開始 BFS；入隊時標記。",
      "en": "Start BFS at each unvisited target and mark on enqueue."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread w:Int\ngrid[h][w]:Int = []\nseen[h][w]:Int = []\nsize = h * w\nqr[size]:Int = []\nqc[size]:Int = []\ndr = [-1, 1, 0, 0]\ndc = [0, 0, -1, 1]\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        read x:Int\n        grid[r][c] = x\n        seen[r][c] = 0\nregions = 0\ntotal = 0\nbest = 0\nties = 0\nsingle = 0\nfor r in 0..(h - 1)\n    for c in 0..(w - 1)\n        if grid[r][c] == 1 and seen[r][c] == 0\n            regions += 1\n            head = 0\n            tail = 1\n            qr[0] = r\n            qc[0] = c\n            seen[r][c] = 1\n            while head < tail\n                x = qr[head]\n                y = qc[head]\n                head += 1\n                for k in 0..3\n                    nx = x + dr[k]\n                    ny = y + dc[k]\n                    if nx >= 0 and nx < h and ny >= 0 and ny < w\n                        if grid[nx][ny] == 1 and seen[nx][ny] == 0\n                            seen[nx][ny] = 1\n                            qr[tail] = nx\n                            qc[tail] = ny\n                            tail += 1\n            total += tail\n            if tail == 1\n                single += 1\n            if tail > best\n                best = tail\n                ties = 1\n            else if tail == best\n                ties += 1\nsay regions\nsay total\nsay best\nsay ties\nsay single",
    "cases": [
      {
        "input": "3 3 1 0 1 0 1 0 1 0 1",
        "output": "5\n5\n1\n5\n5"
      },
      {
        "input": "1 1 1",
        "output": "1\n1\n1\n1\n1"
      },
      {
        "input": "1 1 0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "15 15 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1",
        "output": "1\n225\n225\n1\n0"
      },
      {
        "input": "15 15 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "13 12 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0",
        "output": "21\n65\n14\n1\n13"
      },
      {
        "input": "8 10 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0",
        "output": "7\n40\n17\n1\n2"
      },
      {
        "input": "14 15 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0",
        "output": "14\n121\n62\n1\n6"
      },
      {
        "input": "4 11 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1",
        "output": "9\n19\n8\n1\n6"
      },
      {
        "input": "11 12 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1",
        "output": "20\n56\n14\n1\n10"
      },
      {
        "input": "8 2 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0",
        "output": "2\n5\n4\n1\n1"
      },
      {
        "input": "15 3 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0",
        "output": "8\n18\n8\n1\n5"
      },
      {
        "input": "6 15 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0",
        "output": "12\n50\n30\n1\n7"
      },
      {
        "input": "1 8 1 0 0 0 1 1 0 1",
        "output": "3\n4\n2\n1\n2"
      },
      {
        "input": "14 13 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1 1 1 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1 0 0 1 1 0 0 1 1 0 0 0 0 1",
        "output": "8\n104\n88\n1\n4"
      },
      {
        "input": "7 15 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1 1 0 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1",
        "output": "16\n51\n9\n1\n6"
      },
      {
        "input": "6 3 0 0 1 0 1 0 0 1 1 0 1 0 1 0 1 0 0 0",
        "output": "4\n7\n4\n1\n3"
      },
      {
        "input": "10 15 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1 0 1 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0 1 1 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0",
        "output": "16\n66\n37\n1\n9"
      },
      {
        "input": "2 15 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0",
        "output": "6\n15\n6\n1\n3"
      },
      {
        "input": "6 4 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0",
        "output": "6\n10\n3\n2\n4"
      },
      {
        "input": "10 2 0 1 0 1 0 0 1 1 0 0 0 1 1 0 1 0 1 0 0 1",
        "output": "5\n9\n3\n1\n2"
      },
      {
        "input": "15 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0",
        "output": "5\n7\n2\n2\n3"
      },
      {
        "input": "7 14 1 0 1 1 1 1 1 1 0 1 1 1 1 1 0 1 0 1 1 1 1 0 0 1 1 1 1 1 1 1 1 1 1 1 0 0 1 0 0 0 0 1 1 1 1 0 1 0 0 1 0 0 1 1 1 1 1 1 0 0 1 1 0 1 1 1 1 0 1 0 1 1 0 0 0 0 1 0 0 1 0 1 1 1 1 1 0 0 1 0 1 0 1 1 1 0 1 1",
        "output": "6\n64\n30\n1\n3"
      },
      {
        "input": "7 3 0 0 1 1 0 0 1 1 1 0 1 1 0 0 0 1 0 0 1 0 1",
        "output": "4\n10\n6\n1\n2"
      },
      {
        "input": "6 13 1 1 0 0 1 1 0 0 0 0 1 0 0 0 0 0 1 1 1 1 0 0 0 1 0 0 0 0 1 1 1 0 0 1 0 1 1 1 0 1 0 0 1 1 0 0 1 1 0 1 1 0 1 0 0 0 1 0 0 1 0 0 1 1 0 1 0 0 0 0 1 0 1 0 1 0 1 1",
        "output": "7\n35\n12\n1\n2"
      },
      {
        "input": "6 8 0 1 0 1 1 1 1 0 1 0 1 1 0 0 1 0 1 0 1 1 0 0 1 1 1 0 0 1 0 1 0 1 1 0 0 0 0 1 1 1 0 0 1 0 1 0 0 1",
        "output": "5\n25\n18\n1\n3"
      },
      {
        "input": "4 13 1 0 1 0 1 0 0 0 0 0 0 1 0 0 0 0 0 1 0 1 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 1 1 0 1 1 1 1 0 0 0 0 1 0 1 1",
        "output": "7\n17\n7\n1\n4"
      },
      {
        "input": "7 7 1 0 0 0 0 0 0 1 1 0 0 1 0 0 0 0 1 0 1 0 0 1 1 1 1 0 1 1 0 1 0 0 0 0 0 1 1 0 1 0 1 0 0 0 1 0 0 0 0",
        "output": "7\n18\n8\n1\n3"
      },
      {
        "input": "9 14 0 0 1 1 0 0 0 1 0 0 1 1 1 0 1 1 0 1 0 1 1 0 0 1 1 0 0 1 1 1 1 0 1 1 1 1 1 0 0 0 0 1 1 1 0 1 1 1 1 0 0 0 1 1 0 1 0 0 0 1 0 1 1 0 0 1 1 0 0 1 0 0 1 0 1 1 1 0 1 1 0 1 1 0 0 1 0 1 1 1 1 0 1 0 1 0 1 0 0 0 1 1 0 1 0 0 0 0 1 0 1 0 0 1 1 0 1 0 1 0 0 1 1 0 0 0",
        "output": "13\n65\n26\n1\n5"
      },
      {
        "input": "13 3 0 1 0 1 0 0 1 1 1 1 0 0 0 1 1 0 1 0 1 1 0 0 1 0 1 0 1 0 1 1 1 1 1 1 0 1 1 1 1",
        "output": "5\n24\n11\n1\n2"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 3 1 0 1 0 1 0 1 0",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-weighted-routing-1",
    "topic": "weighted-routing",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "校園單向通道最短路線",
      "en": "One-way campus routing"
    },
    "description": {
      "zh": "系統以加權圖表示 n 個站點間的通道。每條連線提供起點 u、終點 v 與基本成本 w，只允許從u前往v，不可假定反方向也存在。每次通過一條連線另加固定成本0，與站點本身無關。從指定起點s出發，要求到目標g的最小總成本，以及所有可達站的統計。\n\n路徑成本為經過所有連線成本之和，允許經過中間站。如果兩站有多條連線，可選較便宜者，不需要輸出實際路徑。最遠可達站是最短距離最大者，而不是繞路可產生的最大成本；同距離選編號最小者。所有權重為正，不能以無權 BFS 的步數代替成本。\n\n起點到自己距離0且一定可達，即使沒有任何連線也有一個可達站。目標不可達時只將目標距離輸出−1，其餘統計仍須計算。自環合法但不會改善最短距離。可達站距離總和包含起點的0，不把不可達站的−1加進總和。",
      "en": "A directed graph has positive costs w+0. Find shortest distances from s; parallel edges and loops are legal. Report target distance (-1 unreachable), reachable count, maximum finite distance, smallest vertex ID attaining it and sum of finite distances. Source distance is zero."
    },
    "variables": {
      "zh": "n站數、m邊數、s起點、g目標；u_j,v_j,w_j為邊；d_i為最短成本，R可達數、M最大有限距離、I最早最大站、T有限距離和。",
      "en": "n,m,s,g; u_j,v_j,w_j edges; d_i shortest distance,R,M,I,T."
    },
    "definition": {
      "zh": "d_s=0，其餘初值∞；沿邊鬆弛 d_v=min(d_v,d_u+w+0)。R=Σ[d_i有限]，M=max有限d_i，I=min{i:d_i=M}，T=Σ有限d_i。",
      "en": "Relax d_v=min(d_v,d_u+w+0); R count finite,M max finite,I smallest ID at M,T sum finite."
    },
    "input": {
      "zh": "n m s g，接m組 u v w；1≤n≤20，0≤m≤100，1≤s,g,u,v≤n，1≤w≤1000。",
      "en": "n m s g; m triples; n1..20,m0..100, valid IDs,w1..1000."
    },
    "output": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "outputFields": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 7、4、7、4、13。",
      "en": "Example 1 gives 7, 4, 7, 4, 13 in the stated order."
    },
    "hint": {
      "zh": "每次選未確定且距離最小的站，再鬆弛鄰接邊。",
      "en": "Dijkstra: select closest unsettled vertex."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread m:Int\nread s:Int\nread g:Int\ncost[n][n]:Int = []\ndist[n]:Int = []\nused[n]:Int = []\nfor i in 0..(n - 1)\n    dist[i] = 1000000000\n    used[i] = 0\n    for j in 0..(n - 1)\n        cost[i][j] = 1000000000\nrepeat m\n    read u:Int\n    read v:Int\n    read w:Int\n    u -= 1\n    v -= 1\n    w += 0\n    if w < cost[u][v]\n        cost[u][v] = w\ndist[s - 1] = 0\nrepeat n\n    best = -1\n    for i in 0..(n - 1)\n        if used[i] == 0\n            if best == -1\n                best = i\n            else if dist[i] < dist[best]\n                best = i\n    if best == -1\n        break\n    if dist[best] == 1000000000\n        break\n    used[best] = 1\n    for j in 0..(n - 1)\n        if cost[best][j] < 1000000000\n            value = dist[best] + cost[best][j]\n            if value < dist[j]\n                dist[j] = value\nreachable = 0\nhighest = -1\nhighest_id = 0\ntotal = 0\nfor i in 0..(n - 1)\n    if dist[i] < 1000000000\n        reachable += 1\n        total += dist[i]\n        if dist[i] > highest\n            highest = dist[i]\n            highest_id = i + 1\nanswer = dist[g - 1]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay reachable\nsay highest\nsay highest_id\nsay total",
    "cases": [
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4 100",
        "output": "7\n4\n7\n4\n13"
      },
      {
        "input": "1 0 1 1",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "5 0 1 5",
        "output": "-1\n1\n0\n1\n0"
      },
      {
        "input": "2 3 2 1 1 2 9 1 2 1 2 2 3",
        "output": "-1\n1\n0\n2\n0"
      },
      {
        "input": "2 99 2 1 2 2 870 2 1 579 2 2 822 2 2 24 2 2 602 2 2 511 1 2 595 1 1 889 2 2 168 2 1 312 1 1 794 1 1 180 2 2 774 2 2 889 1 2 142 1 2 174 2 2 391 2 1 14 2 1 59 1 1 450 1 1 184 1 2 84 2 2 150 1 1 20 1 2 315 2 2 62 1 2 266 2 2 817 1 2 902 1 1 672 2 2 891 2 2 419 1 1 652 1 1 886 1 2 269 1 2 72 1 1 906 2 1 77 1 1 932 1 1 91 1 1 474 2 2 192 1 1 197 2 1 297 1 1 898 2 2 123 1 2 163 2 2 588 1 2 341 1 2 42 1 1 746 2 1 602 2 1 488 1 1 889 2 1 615 2 1 343 2 2 917 2 1 933 1 1 572 1 2 549 2 1 634 2 2 849 1 2 815 2 2 842 2 1 210 1 2 466 1 1 564 1 2 745 2 2 937 1 2 10 2 1 589 2 1 774 1 2 732 1 1 215 1 2 560 2 1 925 2 1 630 1 1 852 2 1 304 1 2 923 2 1 147 1 1 45 1 2 385 1 1 627 1 2 407 2 1 271 1 1 432 2 1 169 1 1 679 1 1 429 1 1 111 2 2 849 2 2 398 2 1 939 1 1 772 1 2 400 1 2 168 1 1 261 1 1 67",
        "output": "14\n2\n14\n1\n14"
      },
      {
        "input": "14 85 13 9 14 9 215 7 11 972 1 14 775 3 4 16 6 4 803 4 10 845 8 3 461 11 3 315 4 6 765 6 1 264 9 13 351 8 7 719 13 7 370 14 11 467 4 8 545 7 1 376 1 5 772 12 4 145 8 14 63 2 7 842 12 7 745 6 10 519 3 10 702 6 4 545 4 10 260 10 6 343 3 1 97 8 6 58 5 4 690 2 12 63 11 11 92 10 1 520 7 13 581 2 3 522 6 7 99 12 10 95 7 14 923 11 2 381 10 8 882 13 4 196 7 2 192 1 11 898 7 10 982 14 4 777 8 1 622 7 12 119 3 5 818 6 9 100 5 13 611 11 12 343 12 5 299 4 2 137 12 9 802 9 13 662 6 7 579 3 12 34 11 12 703 8 3 897 2 8 760 2 7 509 13 2 102 5 8 907 6 8 69 3 12 693 6 11 356 1 14 416 12 10 766 12 5 838 10 10 268 6 1 308 7 14 576 14 2 933 13 4 210 2 12 412 8 6 646 10 6 668 7 9 354 3 1 987 13 4 780 4 6 641 4 5 841 4 13 461 2 10 198 8 10 560 7 7 794",
        "output": "703\n14\n959\n11\n6574"
      },
      {
        "input": "8 29 6 8 8 8 33 6 3 480 2 1 141 7 3 700 3 7 282 3 8 150 2 2 688 7 7 998 7 6 373 2 2 120 1 2 748 8 6 3 1 2 360 7 5 74 4 4 613 4 4 221 3 5 398 7 5 264 5 4 847 1 6 2 3 5 284 4 7 903 3 7 118 3 7 885 5 5 628 4 6 930 7 7 303 4 3 923 3 1 692",
        "output": "630\n8\n1532\n2\n6603"
      },
      {
        "input": "18 62 15 9 14 5 34 12 4 427 4 9 827 4 12 709 17 4 216 5 12 160 1 2 609 17 13 648 3 1 314 11 17 926 16 9 938 17 15 649 13 10 349 12 5 786 5 8 282 2 7 797 8 7 204 8 10 294 17 8 603 4 18 89 7 6 195 12 17 464 18 17 627 6 14 496 3 1 422 1 4 547 14 8 893 3 11 711 12 6 10 17 5 892 1 16 981 15 2 80 7 10 697 4 1 902 7 1 887 7 15 809 18 17 929 15 13 685 8 5 72 9 15 405 5 16 750 5 11 789 1 15 963 3 15 761 1 1 74 16 3 946 12 8 692 13 1 183 7 2 851 8 2 49 4 6 751 15 5 485 3 5 444 8 11 965 18 13 633 5 7 22 11 18 313 13 18 490 12 2 365 10 4 591 4 7 119 15 15 325",
        "output": "1899\n18\n2181\n3\n16808"
      },
      {
        "input": "4 95 3 4 3 2 923 3 1 686 3 1 9 3 4 670 3 1 776 2 3 57 1 2 285 1 2 304 2 3 112 2 1 562 1 4 906 3 3 712 2 1 437 4 4 488 4 3 236 4 2 986 2 1 365 3 3 76 4 4 821 4 4 488 2 1 155 3 2 500 3 2 179 3 3 432 3 4 924 1 1 2 4 1 777 2 1 565 4 3 234 4 4 901 4 2 347 4 2 691 1 4 659 4 4 910 2 3 494 1 4 407 2 1 443 1 4 522 1 2 869 1 1 947 4 1 868 3 1 454 4 3 900 1 4 5 1 4 780 3 1 957 4 4 439 4 1 504 3 3 54 4 2 948 3 3 947 2 4 97 2 1 214 2 3 485 4 3 378 3 2 843 4 2 304 2 4 198 3 4 650 4 2 906 3 2 681 2 2 2 4 3 183 4 4 226 2 2 12 4 4 190 4 2 979 3 4 903 1 1 973 4 2 788 2 3 868 1 3 950 1 3 536 4 4 682 2 2 397 3 4 530 1 4 162 2 2 251 4 1 674 4 3 767 1 1 158 1 1 652 1 2 552 4 4 930 1 1 16 1 4 239 4 4 914 3 4 406 2 4 245 3 4 434 1 3 756 2 2 999 2 2 495 1 3 488 1 3 474",
        "output": "14\n4\n179\n2\n202"
      },
      {
        "input": "15 40 10 8 11 1 893 5 3 278 13 6 717 2 7 149 6 14 95 10 15 782 4 12 521 4 1 110 14 9 157 6 7 164 8 3 649 1 6 468 12 14 125 6 3 613 14 14 191 5 5 138 11 7 530 1 1 947 14 6 178 4 13 676 8 1 608 9 12 436 8 9 283 7 14 751 7 15 620 12 5 660 13 4 535 15 3 910 12 10 528 1 14 53 8 6 635 6 10 173 4 5 618 3 8 141 2 14 26 12 11 488 13 3 181 13 13 183 6 13 977 1 8 916",
        "output": "1833\n14\n3980\n4\n32687"
      },
      {
        "input": "3 2 2 1 2 1 695 3 2 237",
        "output": "695\n2\n695\n1\n695"
      },
      {
        "input": "4 3 4 3 4 1 71 1 3 225 3 4 165",
        "output": "296\n3\n296\n3\n367"
      },
      {
        "input": "3 10 1 2 2 1 354 1 3 527 2 1 336 1 1 471 1 3 245 3 3 179 2 2 788 3 1 436 3 2 158 1 2 673",
        "output": "403\n3\n403\n2\n648"
      },
      {
        "input": "11 41 8 11 9 9 506 3 7 385 4 8 979 2 5 796 4 7 814 1 5 991 1 1 161 8 2 113 6 3 658 6 6 370 6 7 990 2 2 401 9 2 234 6 8 582 10 6 789 1 6 488 1 6 683 6 6 24 8 4 306 5 10 499 2 6 711 6 5 682 9 5 266 6 7 44 2 7 772 10 11 698 7 1 535 4 4 354 6 6 246 8 11 364 8 9 655 4 6 798 11 7 431 4 9 506 9 11 621 7 10 926 4 5 85 4 10 778 3 8 470 11 7 156 9 5 267",
        "output": "364\n11\n1482\n3\n6600"
      },
      {
        "input": "16 29 7 2 9 4 546 14 7 466 16 5 658 4 13 707 6 13 670 2 16 356 13 16 883 10 9 520 11 5 59 14 4 655 8 7 675 7 5 22 3 6 357 15 16 330 13 6 783 6 15 663 10 14 353 15 15 430 6 9 266 3 2 345 13 8 138 12 14 969 1 13 448 10 11 664 7 16 380 1 7 446 9 12 957 8 5 918 4 2 332",
        "output": "-1\n3\n380\n16\n402"
      },
      {
        "input": "6 32 5 6 4 4 808 2 5 680 5 6 300 4 4 465 3 4 78 4 2 208 4 6 762 4 2 120 3 5 550 1 3 335 1 2 360 2 2 573 6 1 525 6 3 553 2 4 610 4 6 556 1 1 206 6 3 698 6 2 148 1 4 903 4 4 909 3 3 919 2 3 699 2 3 276 6 4 446 2 1 651 6 1 610 5 6 182 2 5 918 4 2 658 3 1 374 6 5 273",
        "output": "182\n6\n707\n1\n2453"
      },
      {
        "input": "6 53 2 5 6 4 201 1 3 98 5 1 692 1 2 219 3 2 742 3 1 168 4 5 315 1 1 882 1 5 545 1 1 448 2 6 198 5 1 723 4 3 639 1 5 560 4 6 841 1 4 465 6 2 306 3 6 107 3 6 80 5 3 680 2 3 544 2 3 822 3 3 23 4 3 565 2 5 629 2 2 995 2 5 603 3 3 650 5 2 67 4 3 552 4 6 399 3 2 253 6 2 32 6 5 440 5 6 160 3 3 706 3 2 967 2 2 487 1 4 712 4 5 315 6 5 612 3 4 906 3 3 573 3 6 502 6 3 291 2 3 844 3 5 418 4 3 358 5 2 449 4 1 641 5 3 411 5 2 527 5 5 425",
        "output": "603\n6\n657\n1\n2346"
      },
      {
        "input": "1 51 1 1 1 1 369 1 1 674 1 1 905 1 1 783 1 1 493 1 1 558 1 1 534 1 1 840 1 1 507 1 1 495 1 1 125 1 1 739 1 1 257 1 1 408 1 1 905 1 1 941 1 1 370 1 1 525 1 1 22 1 1 985 1 1 987 1 1 179 1 1 625 1 1 347 1 1 846 1 1 549 1 1 189 1 1 256 1 1 33 1 1 519 1 1 734 1 1 122 1 1 271 1 1 261 1 1 976 1 1 127 1 1 813 1 1 700 1 1 767 1 1 738 1 1 933 1 1 487 1 1 264 1 1 928 1 1 549 1 1 682 1 1 622 1 1 235 1 1 688 1 1 753 1 1 269",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "17 70 14 1 13 14 726 3 2 305 17 2 607 17 12 503 1 9 807 3 4 306 7 8 442 9 9 235 16 1 623 2 6 22 4 2 969 6 10 263 13 2 832 16 11 10 14 14 888 16 9 177 4 15 880 6 10 465 12 8 451 7 17 412 1 15 218 7 14 320 7 7 855 10 14 605 6 3 562 12 1 633 11 13 742 16 1 727 7 9 732 14 15 658 2 4 662 4 14 366 13 13 5 6 10 446 12 1 11 2 8 638 11 12 240 8 17 578 3 12 887 7 16 859 4 15 57 11 13 432 9 8 816 2 17 914 10 8 604 6 2 494 4 6 905 17 15 190 4 5 230 11 8 415 7 1 462 8 17 299 15 2 402 13 10 344 14 16 796 1 2 390 1 6 956 4 3 395 1 8 846 12 10 386 6 2 897 9 12 510 4 3 392 14 2 411 7 3 379 2 1 52 1 5 526 3 13 13 12 3 336 17 13 674",
        "output": "463\n16\n1325\n17\n12721"
      },
      {
        "input": "14 15 9 1 7 10 321 1 7 851 13 2 474 2 4 989 9 1 130 9 9 729 5 6 88 4 1 813 4 1 232 6 8 433 6 3 297 6 2 75 13 4 590 3 4 78 9 4 119",
        "output": "130\n5\n1302\n10\n2532"
      },
      {
        "input": "1 24 1 1 1 1 49 1 1 110 1 1 381 1 1 407 1 1 42 1 1 451 1 1 914 1 1 354 1 1 26 1 1 937 1 1 964 1 1 861 1 1 198 1 1 850 1 1 120 1 1 17 1 1 129 1 1 708 1 1 321 1 1 836 1 1 679 1 1 851 1 1 971 1 1 217",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "8 27 4 3 4 1 211 5 3 445 7 4 681 7 5 59 3 4 23 6 3 543 3 1 664 4 5 137 3 7 431 1 1 637 7 5 695 8 8 505 8 6 734 2 1 27 5 3 724 1 2 432 7 6 152 5 5 253 3 7 531 2 8 921 3 2 369 7 3 719 4 5 238 7 5 200 8 6 438 3 6 822 5 2 91",
        "output": "582\n8\n1165\n6\n4485"
      },
      {
        "input": "5 59 1 4 4 3 869 2 2 48 4 3 479 1 1 279 1 4 650 1 3 827 4 3 129 5 4 744 1 1 548 1 1 321 2 3 23 4 4 818 5 1 161 1 1 199 2 5 670 4 2 17 1 4 436 1 1 791 1 4 753 1 5 530 3 4 186 5 2 695 3 4 404 2 1 680 5 1 685 2 2 738 3 3 443 2 5 127 4 3 547 1 2 869 4 5 498 4 1 700 1 2 944 5 3 386 1 1 526 4 2 945 1 3 702 3 1 679 2 4 170 5 5 636 2 4 99 1 3 7 3 2 899 4 3 1 2 5 122 5 4 862 1 5 99 2 5 578 5 3 775 1 3 865 5 2 8 4 4 789 4 1 374 5 5 763 1 3 229 5 4 253 2 2 876 2 3 784 3 1 166",
        "output": "193\n5\n193\n4\n406"
      },
      {
        "input": "8 56 6 8 2 4 784 5 4 951 8 8 96 2 5 293 2 2 928 8 4 194 6 6 572 6 4 273 5 2 421 7 3 771 6 4 618 4 1 650 7 1 692 7 5 878 2 6 168 8 8 419 5 2 24 3 6 456 8 8 577 6 3 56 2 1 205 7 3 620 3 7 666 3 8 638 2 2 608 7 7 878 7 6 685 2 2 200 1 2 924 8 6 307 1 2 296 7 5 914 4 4 221 4 4 989 3 5 742 7 5 368 5 4 447 1 6 962 3 5 484 4 7 407 3 7 142 3 7 93 5 5 708 4 6 98 7 7 15 4 3 91 3 1 396 2 6 437 7 2 341 2 6 358 3 6 535 3 4 396 5 3 156 8 5 772 8 7 610 1 3 907",
        "output": "694\n8\n694\n8\n2631"
      },
      {
        "input": "4 15 1 2 3 1 718 4 3 146 3 3 937 1 2 717 4 3 538 1 4 826 4 3 973 4 1 284 4 4 494 3 4 571 2 4 249 3 2 747 4 3 608 4 3 443 2 4 760",
        "output": "717\n4\n972\n3\n2515"
      },
      {
        "input": "15 98 2 10 15 1 270 7 12 755 7 1 990 13 8 241 8 3 13 10 7 621 2 3 355 6 5 958 11 8 547 4 15 285 15 2 246 13 12 887 5 1 814 14 11 45 12 8 803 13 6 159 1 4 313 3 13 203 13 10 223 14 13 762 3 12 488 9 8 707 2 5 469 6 5 84 14 9 496 8 4 119 7 5 193 8 12 762 13 7 788 5 3 133 11 8 103 13 5 287 6 13 632 7 8 208 6 1 316 10 14 543 11 15 448 3 13 332 9 15 379 8 4 118 4 14 65 1 2 14 12 5 216 13 1 817 10 4 925 1 5 808 2 6 104 8 13 586 3 5 826 4 10 128 2 4 581 15 15 648 3 12 708 5 15 866 4 13 757 3 2 756 11 4 205 3 11 536 6 2 107 6 11 292 1 5 203 3 11 816 5 9 860 12 2 498 4 15 481 13 5 485 9 10 330 12 2 741 2 11 635 8 7 259 11 1 955 3 13 870 2 12 374 4 11 863 13 9 563 10 8 482 6 7 5 15 11 755 10 1 52 7 1 838 1 4 636 7 10 557 8 13 604 14 2 645 11 9 567 9 4 512 8 14 110 8 8 852 15 11 83 8 12 729 3 3 614 3 11 165 7 2 162 6 8 819 12 15 712 12 5 598 1 4 554 3 1 66",
        "output": "563\n15\n923\n9\n5788"
      },
      {
        "input": "15 79 6 10 9 14 852 10 7 676 9 13 266 5 3 152 7 11 256 4 15 279 6 5 449 2 13 712 5 8 694 2 4 105 9 2 697 14 9 612 13 5 354 1 4 63 9 2 229 10 9 938 4 5 856 7 9 356 14 1 473 2 15 885 1 4 589 11 6 52 2 6 209 2 5 865 2 2 420 14 10 779 11 2 826 7 8 139 12 4 761 5 2 702 15 1 766 3 11 629 5 1 529 10 1 263 2 6 779 7 2 293 10 2 310 5 12 485 15 3 925 8 14 735 7 11 6 7 7 769 1 10 230 7 15 501 6 3 44 6 5 297 1 3 596 9 9 885 3 4 509 3 1 807 8 2 250 11 13 234 4 7 403 4 3 946 7 3 828 2 11 560 8 6 644 14 3 523 10 4 319 14 10 388 1 6 964 6 15 455 9 14 494 12 11 904 2 7 277 13 15 851 8 4 485 2 14 970 10 13 581 7 8 746 10 4 256 2 8 981 5 10 799 12 1 657 1 4 908 11 2 694 9 11 47 10 15 482 10 15 763",
        "output": "1056\n15\n1726\n14\n11577"
      },
      {
        "input": "16 84 16 13 7 9 879 9 11 936 5 3 561 15 7 536 3 2 399 3 15 5 12 16 425 13 7 387 11 13 829 9 3 945 3 12 732 5 12 738 10 6 437 7 1 31 8 5 726 4 3 138 12 9 801 9 7 899 7 6 500 5 7 54 13 3 743 11 16 345 10 11 665 4 4 202 10 15 890 10 9 158 15 1 169 13 7 770 14 9 774 1 12 789 1 3 808 13 11 483 5 14 320 13 7 266 12 13 371 15 12 831 11 8 298 8 5 58 12 11 276 15 6 996 13 5 690 16 3 847 14 10 122 10 5 934 6 16 372 16 11 319 13 5 6 10 6 895 2 6 754 4 11 37 5 8 38 13 4 709 13 1 306 9 14 718 3 15 284 14 11 395 4 15 639 10 1 316 2 6 231 10 8 677 2 12 109 3 14 789 14 10 560 12 5 736 3 2 737 16 3 605 3 6 204 15 16 935 3 15 861 14 11 606 13 7 952 2 5 910 15 14 335 7 2 166 9 7 943 14 14 769 2 11 266 9 5 640 2 4 742 1 9 557 8 2 755 16 15 992 4 9 487 6 1 420",
        "output": "1148\n16\n1637\n4\n13045"
      },
      {
        "input": "1 46 1 1 1 1 124 1 1 809 1 1 966 1 1 569 1 1 572 1 1 406 1 1 286 1 1 76 1 1 506 1 1 866 1 1 1 1 1 539 1 1 722 1 1 488 1 1 827 1 1 3 1 1 958 1 1 404 1 1 953 1 1 447 1 1 252 1 1 362 1 1 310 1 1 787 1 1 711 1 1 383 1 1 206 1 1 531 1 1 331 1 1 62 1 1 85 1 1 572 1 1 829 1 1 739 1 1 488 1 1 656 1 1 871 1 1 51 1 1 153 1 1 661 1 1 591 1 1 200 1 1 655 1 1 703 1 1 833 1 1 840",
        "output": "0\n1\n0\n1\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-weighted-routing-2",
    "topic": "weighted-routing",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "快遞配送道路網路",
      "en": "Parcel delivery network"
    },
    "description": {
      "zh": "系統以加權圖表示 n 個配送站點間的道路。每條連線提供起點 u、終點 v 與基本成本 w，可雙向通行，兩方向成本相同。每次通過一條連線另加固定成本2，與站點本身無關。從指定起點s出發，要求到目標g的最小總成本，以及所有可達站的統計。\n\n路徑成本為經過所有連線成本之和，允許經過中間站。如果兩站有多條連線，可選較便宜者，不需要輸出實際路徑。最遠可達站是最短距離最大者，而不是繞路可產生的最大成本；同距離選編號最小者。所有權重為正，不能以無權 BFS 的步數代替成本。\n\n起點到自己距離0且一定可達，即使沒有任何連線也有一個可達站。目標不可達時只將目標距離輸出−1，其餘統計仍須計算。自環合法但不會改善最短距離。可達站距離總和包含起點的0，不把不可達站的−1加進總和。",
      "en": "A undirected graph has positive costs w+2. Find shortest distances from s; parallel edges and loops are legal. Report target distance (-1 unreachable), reachable count, maximum finite distance, smallest vertex ID attaining it and sum of finite distances. Source distance is zero."
    },
    "variables": {
      "zh": "n站數、m邊數、s起點、g目標；u_j,v_j,w_j為邊；d_i為最短成本，R可達數、M最大有限距離、I最早最大站、T有限距離和。",
      "en": "n,m,s,g; u_j,v_j,w_j edges; d_i shortest distance,R,M,I,T."
    },
    "definition": {
      "zh": "d_s=0，其餘初值∞；沿邊鬆弛 d_v=min(d_v,d_u+w+2)。R=Σ[d_i有限]，M=max有限d_i，I=min{i:d_i=M}，T=Σ有限d_i。",
      "en": "Relax d_v=min(d_v,d_u+w+2); R count finite,M max finite,I smallest ID at M,T sum finite."
    },
    "input": {
      "zh": "n m s g，接m組 u v w；1≤n≤20，0≤m≤100，1≤s,g,u,v≤n，1≤w≤1000。",
      "en": "n m s g; m triples; n1..20,m0..100, valid IDs,w1..1000."
    },
    "output": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "outputFields": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 13、4、13、4、25。",
      "en": "Example 1 gives 13, 4, 13, 4, 25 in the stated order."
    },
    "hint": {
      "zh": "每次選未確定且距離最小的站，再鬆弛鄰接邊。",
      "en": "Dijkstra: select closest unsettled vertex."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread m:Int\nread s:Int\nread g:Int\ncost[n][n]:Int = []\ndist[n]:Int = []\nused[n]:Int = []\nfor i in 0..(n - 1)\n    dist[i] = 1000000000\n    used[i] = 0\n    for j in 0..(n - 1)\n        cost[i][j] = 1000000000\nrepeat m\n    read u:Int\n    read v:Int\n    read w:Int\n    u -= 1\n    v -= 1\n    w += 2\n    if w < cost[u][v]\n        cost[u][v] = w\n        cost[v][u] = w\ndist[s - 1] = 0\nrepeat n\n    best = -1\n    for i in 0..(n - 1)\n        if used[i] == 0\n            if best == -1\n                best = i\n            else if dist[i] < dist[best]\n                best = i\n    if best == -1\n        break\n    if dist[best] == 1000000000\n        break\n    used[best] = 1\n    for j in 0..(n - 1)\n        if cost[best][j] < 1000000000\n            value = dist[best] + cost[best][j]\n            if value < dist[j]\n                dist[j] = value\nreachable = 0\nhighest = -1\nhighest_id = 0\ntotal = 0\nfor i in 0..(n - 1)\n    if dist[i] < 1000000000\n        reachable += 1\n        total += dist[i]\n        if dist[i] > highest\n            highest = dist[i]\n            highest_id = i + 1\nanswer = dist[g - 1]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay reachable\nsay highest\nsay highest_id\nsay total",
    "cases": [
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4 100",
        "output": "13\n4\n13\n4\n25"
      },
      {
        "input": "1 0 1 1",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "5 0 1 5",
        "output": "-1\n1\n0\n1\n0"
      },
      {
        "input": "2 3 2 1 1 2 9 1 2 1 2 2 3",
        "output": "3\n2\n3\n1\n3"
      },
      {
        "input": "6 65 1 3 5 6 111 5 1 901 6 2 538 3 5 862 5 2 538 2 5 266 1 1 64 6 1 759 4 6 945 6 2 307 6 5 175 5 4 971 5 4 663 1 4 20 3 6 163 3 1 557 6 5 56 5 4 849 6 6 144 5 5 976 3 4 448 2 6 447 2 3 250 2 5 579 4 1 20 3 2 336 3 1 462 6 6 975 5 4 887 2 1 730 2 1 71 5 3 698 4 6 421 3 6 249 2 3 769 6 2 967 4 5 122 3 4 695 1 5 553 1 3 946 5 5 923 1 3 818 3 6 961 1 5 847 4 2 139 5 5 85 3 3 671 3 3 595 5 4 750 5 2 820 6 6 271 1 5 209 4 1 72 4 5 44 2 1 355 5 3 445 1 6 86 3 1 160 5 3 305 5 2 267 2 3 739 4 2 980 6 3 620 6 3 56 5 3 611",
        "output": "146\n6\n146\n3\n397"
      },
      {
        "input": "19 16 9 4 11 10 939 5 9 59 12 8 503 1 8 287 2 8 583 12 10 454 10 4 601 12 19 869 4 1 650 2 7 406 6 11 617 16 4 183 15 13 74 4 5 176 11 13 332 8 19 320",
        "output": "239\n15\n2402\n6\n18870"
      },
      {
        "input": "10 76 6 3 5 5 823 8 10 136 1 6 280 4 4 653 3 5 146 8 5 358 5 5 947 4 3 792 10 9 65 4 2 533 9 10 81 1 8 235 6 8 120 5 2 842 5 4 950 5 1 952 3 6 972 4 10 735 10 7 108 3 6 645 5 5 912 10 9 714 1 1 209 7 6 557 8 9 585 2 4 159 8 7 768 1 7 892 8 3 937 7 8 456 5 10 405 8 9 823 4 10 814 10 1 683 1 8 156 1 6 385 4 6 547 1 4 251 8 9 306 7 4 806 2 10 892 8 1 684 10 2 674 6 7 466 9 10 30 8 4 683 1 2 848 6 8 890 2 6 44 8 8 162 3 9 960 9 1 897 5 6 210 6 2 255 4 7 399 4 5 979 4 10 948 6 4 22 3 1 232 6 3 716 2 4 166 3 6 201 4 4 127 1 1 745 6 9 213 4 7 606 6 4 152 2 1 269 8 5 556 1 10 464 4 1 416 2 2 284 3 7 776 6 7 523 4 8 754 5 10 826",
        "output": "203\n10\n357\n7\n1703"
      },
      {
        "input": "11 1 3 7 3 10 806",
        "output": "-1\n2\n808\n10\n808"
      },
      {
        "input": "11 1 7 8 8 11 641",
        "output": "-1\n1\n0\n7\n0"
      },
      {
        "input": "3 39 2 2 2 2 461 1 1 293 2 2 427 3 3 148 1 3 269 3 2 473 1 3 95 2 1 580 1 1 160 2 1 316 1 2 140 3 1 842 3 1 681 1 3 891 2 3 597 3 3 953 3 2 949 2 1 457 3 2 830 1 1 661 1 3 95 2 2 778 1 1 147 2 2 90 2 1 138 1 1 194 1 2 665 3 3 940 1 1 581 2 2 70 1 1 914 1 3 656 1 2 233 3 2 585 2 3 196 1 2 385 3 1 252 2 2 39 3 2 323",
        "output": "0\n3\n198\n3\n338"
      },
      {
        "input": "6 63 5 6 2 1 936 1 4 115 6 5 139 5 3 573 1 2 489 3 5 147 3 4 103 6 1 703 1 3 48 2 1 97 1 3 895 3 3 245 3 1 855 4 2 57 6 6 382 6 5 27 3 3 460 5 4 912 1 6 480 5 3 317 5 5 203 6 6 665 1 2 145 3 1 543 4 3 902 1 3 776 6 2 182 1 2 622 1 2 811 5 1 921 1 4 274 3 6 637 2 3 381 1 2 129 5 3 25 2 4 505 1 6 360 1 5 75 2 5 887 4 6 972 5 4 320 3 6 371 6 6 209 3 6 580 3 3 282 4 4 990 1 4 618 4 2 316 3 3 953 3 2 998 4 1 878 2 2 288 3 5 641 4 4 489 2 1 505 1 6 861 4 6 511 5 6 922 1 3 832 1 5 454 5 4 462 2 5 262 2 3 734",
        "output": "29\n6\n176\n2\n441"
      },
      {
        "input": "20 69 3 18 1 2 78 4 8 81 4 19 286 17 12 375 9 3 42 8 15 780 19 7 211 5 6 623 10 1 963 16 6 897 18 19 618 19 11 830 14 9 595 15 6 362 17 10 143 18 9 633 8 2 960 10 9 733 5 16 846 3 12 451 16 20 821 11 18 901 8 1 932 9 6 16 2 12 726 8 5 286 20 10 60 20 5 532 7 8 88 4 2 749 17 2 386 8 20 948 6 10 62 16 10 340 5 5 90 9 7 603 15 6 292 10 12 721 14 3 249 20 7 21 10 2 806 4 20 856 7 9 146 12 15 310 8 4 896 5 6 691 12 10 433 17 3 923 12 15 447 10 15 48 18 18 386 20 19 719 14 15 366 13 2 866 20 13 218 20 12 606 7 13 738 20 7 453 2 12 356 9 20 364 5 19 493 6 11 141 12 5 420 11 17 430 14 15 885 16 4 631 15 11 63 14 11 607 9 17 141",
        "output": "679\n20\n679\n18\n6291"
      },
      {
        "input": "20 99 6 18 19 3 999 4 11 283 15 13 324 14 10 997 11 2 453 10 6 70 19 14 495 15 4 780 9 11 340 8 17 68 20 7 402 13 7 507 4 7 481 14 11 97 14 20 975 2 15 519 1 9 294 9 4 551 18 13 900 18 4 123 17 16 41 4 8 708 2 3 388 7 18 772 9 3 870 19 20 499 12 12 827 7 2 844 20 7 919 14 11 112 19 2 886 5 19 641 3 2 354 10 13 95 4 17 720 13 1 78 20 7 202 5 2 549 2 7 533 11 17 103 5 14 347 9 7 773 9 2 985 20 17 153 13 11 58 14 3 291 9 5 145 19 7 463 13 11 105 18 2 851 14 4 792 20 11 405 7 1 742 3 4 418 17 4 266 3 3 815 1 5 37 16 18 35 13 16 91 9 17 977 6 19 56 1 11 890 18 12 632 17 16 304 15 12 373 11 19 339 1 20 52 7 8 711 2 15 191 13 14 259 9 17 691 4 18 659 17 16 74 3 17 741 10 13 705 6 20 310 15 12 594 13 18 757 20 18 963 19 12 110 13 5 396 12 12 472 3 8 492 6 14 86 9 5 771 11 12 864 20 1 536 12 16 2 5 7 419 18 20 171 6 3 235 19 16 143 4 8 417 13 6 844 9 17 402 1 9 80 7 18 80 4 17 416 2 3 232",
        "output": "211\n20\n495\n15\n4636"
      },
      {
        "input": "18 45 7 4 3 2 392 14 6 707 6 11 80 3 16 561 5 15 532 12 17 438 17 9 637 17 12 49 2 9 429 18 14 419 2 3 452 17 3 872 14 15 429 3 2 908 13 6 609 14 11 211 12 2 378 16 9 375 3 10 192 15 12 221 14 12 39 17 2 543 6 13 110 9 14 138 10 18 104 2 5 160 8 2 646 4 15 558 9 16 298 8 12 463 9 16 388 8 8 934 4 18 632 10 16 422 5 7 700 7 17 261 3 16 902 6 4 579 12 17 779 12 7 95 18 18 528 2 18 666 13 15 692 16 9 936 2 4 970",
        "output": "880\n17\n880\n4\n7529"
      },
      {
        "input": "7 60 7 4 3 1 487 5 7 374 6 3 332 1 3 752 2 2 498 6 4 440 6 1 607 3 1 850 6 5 798 7 1 413 7 2 706 4 4 236 1 4 607 1 3 879 6 5 408 1 2 34 6 5 225 2 4 20 2 5 862 4 1 425 7 1 552 1 4 687 5 2 414 7 3 164 3 1 905 5 5 693 3 1 134 7 5 351 1 2 735 3 3 512 6 2 401 5 4 974 4 3 198 7 6 478 2 1 716 1 4 525 2 1 83 5 1 51 5 4 769 3 5 449 7 1 376 3 7 881 6 4 238 3 4 805 3 1 811 1 6 358 7 2 702 1 3 902 4 1 600 6 3 53 3 1 61 7 7 102 5 4 817 4 4 778 3 7 272 7 2 707 1 3 500 7 5 497 2 7 266 2 1 888",
        "output": "287\n7\n287\n4\n1450"
      },
      {
        "input": "2 64 2 1 2 1 128 1 1 833 1 1 435 2 1 43 1 1 143 2 1 938 1 1 855 1 2 312 1 1 567 1 1 661 1 1 291 1 1 108 2 1 916 2 2 478 1 1 217 1 2 189 2 2 507 2 2 673 1 1 631 1 1 518 2 1 607 2 1 139 1 1 856 1 2 835 1 2 964 2 2 15 2 2 209 2 1 785 1 1 415 2 2 929 2 1 532 1 1 715 2 1 419 1 1 790 2 1 583 2 2 485 1 1 428 1 1 56 2 2 125 2 2 51 2 1 270 2 1 357 2 2 971 1 2 234 2 2 957 2 2 632 2 2 843 1 1 45 2 2 846 1 2 678 2 2 499 1 1 184 2 1 644 1 1 753 2 1 782 2 1 663 2 2 971 1 2 407 1 2 601 2 2 582 1 2 280 1 2 356 1 1 678 1 2 90",
        "output": "45\n2\n45\n1\n45"
      },
      {
        "input": "8 50 5 8 3 2 57 8 3 389 3 6 316 7 8 103 3 7 685 6 3 70 5 7 832 2 5 230 7 6 791 7 2 758 1 7 343 6 6 337 2 3 586 1 5 688 2 4 878 1 1 293 8 2 763 8 7 264 4 1 655 6 1 52 5 8 805 6 4 602 4 2 440 1 2 580 6 8 396 1 8 779 4 4 244 6 1 553 6 6 508 4 8 502 2 2 696 2 8 621 1 6 769 3 7 399 2 8 30 8 5 382 3 5 224 3 1 58 6 2 708 4 4 591 1 6 44 7 2 84 4 4 253 2 7 460 6 5 129 3 7 936 7 3 382 7 4 434 6 6 844 3 3 778",
        "output": "264\n8\n674\n4\n1999"
      },
      {
        "input": "11 30 9 8 8 8 245 9 10 916 10 7 645 9 3 235 8 2 912 2 6 808 1 2 903 11 3 355 10 4 625 6 4 773 3 5 655 6 11 152 2 6 895 2 11 71 1 6 329 9 5 776 5 3 803 4 3 824 3 8 47 2 1 566 10 9 859 7 4 854 9 8 831 11 5 599 4 10 585 7 2 548 6 7 636 3 8 877 4 7 268 11 10 926",
        "output": "286\n11\n1217\n7\n7530"
      },
      {
        "input": "15 46 7 8 12 9 867 2 15 309 9 9 528 8 6 969 3 10 616 12 5 56 14 3 680 2 4 463 12 9 874 10 3 739 14 14 764 2 5 112 7 11 910 8 7 471 15 2 935 8 1 618 3 12 223 2 13 146 14 11 5 1 15 505 3 13 241 6 4 671 5 14 2 10 2 71 3 8 49 12 15 322 5 1 139 15 6 330 15 6 17 1 8 399 1 1 747 10 1 389 2 14 791 10 14 339 3 14 790 8 13 60 13 12 671 9 12 569 7 11 440 4 12 364 12 11 451 5 6 757 10 12 366 11 11 552 12 13 321 15 13 243",
        "output": "473\n15\n1082\n9\n8726"
      },
      {
        "input": "4 8 3 2 2 4 316 1 4 252 3 4 585 3 3 823 1 4 160 3 4 851 2 3 355 1 2 463",
        "output": "357\n4\n749\n1\n1693"
      },
      {
        "input": "9 95 6 7 5 1 113 1 7 183 1 5 646 8 5 538 4 6 415 2 4 821 1 3 56 5 1 55 7 9 437 9 7 164 6 6 399 2 9 810 5 6 741 9 7 255 1 5 280 9 4 656 4 2 765 4 9 650 4 5 574 3 1 803 4 6 368 3 6 929 9 1 917 3 4 25 5 3 795 7 9 280 7 3 690 4 8 286 6 8 568 4 5 564 1 4 151 9 8 732 4 7 85 8 8 728 1 9 98 6 5 113 8 1 549 6 7 977 9 8 167 7 1 72 7 7 348 7 1 57 5 6 920 6 6 725 9 2 887 3 1 598 2 6 787 8 8 636 2 8 89 8 5 443 1 8 19 9 2 906 9 4 686 2 1 356 3 7 156 8 2 498 4 9 570 2 1 822 2 1 619 2 5 784 3 1 906 1 5 644 1 9 218 1 3 576 5 2 865 6 1 626 5 3 687 2 3 663 3 6 851 6 3 52 1 2 646 8 9 760 5 4 716 8 9 366 6 2 97 8 8 903 1 4 201 1 1 357 8 9 726 5 8 992 1 8 349 9 3 740 1 7 688 1 4 688 4 7 100 7 8 976 2 5 835 6 7 410 8 9 954 6 3 147 5 8 51 9 6 546 7 9 732 1 6 667 7 7 437",
        "output": "168\n9\n212\n9\n974"
      },
      {
        "input": "9 49 6 2 6 3 979 5 8 754 3 8 952 1 8 533 9 7 801 7 2 210 6 7 435 1 2 355 5 1 332 3 3 117 7 1 442 2 6 850 1 5 650 7 7 864 1 5 857 2 4 447 2 3 63 3 3 877 7 2 765 4 4 860 8 9 301 6 2 546 7 4 297 8 2 823 5 4 194 7 4 890 5 1 474 7 8 676 3 5 809 9 4 401 8 3 274 3 2 13 3 4 774 2 2 692 5 7 351 7 3 832 1 1 533 1 4 382 5 6 172 6 7 992 8 7 123 8 9 715 4 6 861 5 9 25 4 8 107 2 6 79 9 1 319 8 7 584 5 2 49",
        "output": "81\n9\n438\n1\n1899"
      },
      {
        "input": "15 43 10 11 6 3 407 3 10 288 13 2 1000 5 14 314 13 15 853 11 15 17 13 13 759 4 3 325 2 5 403 3 4 306 2 13 379 10 3 23 5 11 4 4 14 447 13 4 528 4 4 491 1 8 181 13 4 405 14 14 491 2 9 837 12 11 752 9 4 719 15 6 479 12 12 762 4 14 563 5 13 465 13 5 48 12 11 580 7 12 137 7 15 511 13 13 610 11 15 265 1 12 119 14 12 142 13 7 289 2 13 636 7 1 695 6 10 785 7 1 290 10 10 818 8 13 631 12 14 284 9 11 88",
        "output": "796\n15\n1230\n8\n10956"
      },
      {
        "input": "13 35 4 5 3 8 874 11 10 608 5 3 415 2 10 979 3 4 144 13 8 859 12 4 657 1 1 753 6 7 153 8 5 204 13 13 276 12 3 133 2 10 745 8 6 488 1 3 267 12 6 145 13 8 970 7 8 964 3 6 922 6 5 763 2 9 706 11 3 659 10 7 845 1 12 710 5 6 980 2 12 618 9 2 641 6 10 15 12 3 740 6 12 707 7 4 952 8 13 153 6 8 310 1 3 668 13 2 944",
        "output": "563\n13\n1544\n9\n7748"
      },
      {
        "input": "2 59 2 1 2 1 344 2 2 2 1 1 674 2 2 928 2 2 830 2 2 438 2 1 445 2 1 783 1 1 414 2 2 76 1 2 879 1 2 191 1 2 498 2 2 848 2 1 413 2 2 795 2 2 400 2 1 782 1 2 346 1 1 983 1 2 779 1 2 611 2 2 426 2 2 7 1 2 623 2 1 162 2 2 265 2 2 704 2 1 305 2 2 479 1 2 468 2 1 996 2 1 411 1 2 815 1 2 173 2 1 177 2 2 51 1 2 204 1 1 427 1 2 403 1 1 269 1 2 652 2 2 999 1 1 164 1 1 763 1 2 890 2 1 287 2 1 818 2 2 787 2 1 267 2 2 29 1 2 16 1 2 96 1 2 337 1 1 104 1 1 250 1 1 574 2 1 50 1 1 641",
        "output": "18\n2\n18\n1\n18"
      },
      {
        "input": "1 26 1 1 1 1 525 1 1 500 1 1 636 1 1 828 1 1 115 1 1 334 1 1 647 1 1 72 1 1 140 1 1 306 1 1 467 1 1 755 1 1 46 1 1 843 1 1 886 1 1 409 1 1 741 1 1 349 1 1 547 1 1 502 1 1 299 1 1 61 1 1 430 1 1 535 1 1 622 1 1 157",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "1 5 1 1 1 1 99 1 1 33 1 1 679 1 1 377 1 1 651",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "10 14 8 6 5 9 599 3 2 355 6 4 705 2 8 847 1 9 405 1 5 92 2 9 117 2 7 681 5 1 398 5 6 17 1 2 690 8 6 957 2 8 815 8 9 175",
        "output": "697\n9\n1404\n4\n5468"
      },
      {
        "input": "7 72 4 5 5 3 540 7 7 387 5 2 934 6 7 105 5 3 422 7 4 552 1 3 953 5 3 885 1 3 592 5 2 120 3 5 562 1 4 746 1 4 224 5 1 261 2 6 344 3 4 268 5 2 378 1 6 509 5 3 372 7 2 205 3 1 872 6 4 987 5 4 580 3 4 667 3 6 96 5 1 68 5 7 858 2 1 841 2 3 893 2 1 434 5 1 317 6 6 131 5 5 667 2 2 467 1 6 918 6 6 22 6 7 319 5 5 83 1 5 194 1 2 565 7 7 755 4 7 60 3 7 710 3 1 580 6 1 533 7 1 468 4 2 5 4 1 263 3 5 888 2 1 14 3 4 92 4 2 979 5 2 409 2 4 350 4 5 269 2 3 538 7 3 459 5 1 472 3 5 158 7 6 922 2 5 346 7 3 769 7 7 514 1 6 703 4 7 386 4 6 412 5 6 438 6 5 459 1 6 599 3 3 445 5 5 612 2 4 332",
        "output": "93\n7\n169\n6\n448"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-weighted-routing-3",
    "topic": "weighted-routing",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "機器人耗能路徑",
      "en": "Robot energy route"
    },
    "description": {
      "zh": "系統以加權圖表示 n 個站點間的路段。每條連線提供起點 u、終點 v 與基本成本 w，只允許從u前往v，不可假定反方向也存在。每次通過一條連線另加固定成本3，與站點本身無關。從指定起點s出發，要求到目標g的最小總成本，以及所有可達站的統計。\n\n路徑成本為經過所有連線成本之和，允許經過中間站。如果兩站有多條連線，可選較便宜者，不需要輸出實際路徑。最遠可達站是最短距離最大者，而不是繞路可產生的最大成本；同距離選編號最小者。所有權重為正，不能以無權 BFS 的步數代替成本。\n\n起點到自己距離0且一定可達，即使沒有任何連線也有一個可達站。目標不可達時只將目標距離輸出−1，其餘統計仍須計算。自環合法但不會改善最短距離。可達站距離總和包含起點的0，不把不可達站的−1加進總和。",
      "en": "A directed graph has positive costs w+3. Find shortest distances from s; parallel edges and loops are legal. Report target distance (-1 unreachable), reachable count, maximum finite distance, smallest vertex ID attaining it and sum of finite distances. Source distance is zero."
    },
    "variables": {
      "zh": "n站數、m邊數、s起點、g目標；u_j,v_j,w_j為邊；d_i為最短成本，R可達數、M最大有限距離、I最早最大站、T有限距離和。",
      "en": "n,m,s,g; u_j,v_j,w_j edges; d_i shortest distance,R,M,I,T."
    },
    "definition": {
      "zh": "d_s=0，其餘初值∞；沿邊鬆弛 d_v=min(d_v,d_u+w+3)。R=Σ[d_i有限]，M=max有限d_i，I=min{i:d_i=M}，T=Σ有限d_i。",
      "en": "Relax d_v=min(d_v,d_u+w+3); R count finite,M max finite,I smallest ID at M,T sum finite."
    },
    "input": {
      "zh": "n m s g，接m組 u v w；1≤n≤20，0≤m≤100，1≤s,g,u,v≤n，1≤w≤1000。",
      "en": "n m s g; m triples; n1..20,m0..100, valid IDs,w1..1000."
    },
    "output": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "outputFields": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 16、4、16、4、31。",
      "en": "Example 1 gives 16, 4, 16, 4, 31 in the stated order."
    },
    "hint": {
      "zh": "每次選未確定且距離最小的站，再鬆弛鄰接邊。",
      "en": "Dijkstra: select closest unsettled vertex."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread m:Int\nread s:Int\nread g:Int\ncost[n][n]:Int = []\ndist[n]:Int = []\nused[n]:Int = []\nfor i in 0..(n - 1)\n    dist[i] = 1000000000\n    used[i] = 0\n    for j in 0..(n - 1)\n        cost[i][j] = 1000000000\nrepeat m\n    read u:Int\n    read v:Int\n    read w:Int\n    u -= 1\n    v -= 1\n    w += 3\n    if w < cost[u][v]\n        cost[u][v] = w\ndist[s - 1] = 0\nrepeat n\n    best = -1\n    for i in 0..(n - 1)\n        if used[i] == 0\n            if best == -1\n                best = i\n            else if dist[i] < dist[best]\n                best = i\n    if best == -1\n        break\n    if dist[best] == 1000000000\n        break\n    used[best] = 1\n    for j in 0..(n - 1)\n        if cost[best][j] < 1000000000\n            value = dist[best] + cost[best][j]\n            if value < dist[j]\n                dist[j] = value\nreachable = 0\nhighest = -1\nhighest_id = 0\ntotal = 0\nfor i in 0..(n - 1)\n    if dist[i] < 1000000000\n        reachable += 1\n        total += dist[i]\n        if dist[i] > highest\n            highest = dist[i]\n            highest_id = i + 1\nanswer = dist[g - 1]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay reachable\nsay highest\nsay highest_id\nsay total",
    "cases": [
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4 100",
        "output": "16\n4\n16\n4\n31"
      },
      {
        "input": "1 0 1 1",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "5 0 1 5",
        "output": "-1\n1\n0\n1\n0"
      },
      {
        "input": "2 3 2 1 1 2 9 1 2 1 2 2 3",
        "output": "-1\n1\n0\n2\n0"
      },
      {
        "input": "9 58 1 8 6 8 332 5 8 946 7 6 487 3 6 765 7 3 658 5 6 488 1 1 476 6 4 761 8 1 165 7 2 749 7 1 868 8 5 105 5 4 777 8 7 364 8 2 91 3 1 2 1 5 107 6 1 225 2 3 342 3 7 814 6 9 349 5 9 953 5 5 623 8 5 395 6 4 357 2 9 766 4 3 181 2 9 741 1 2 983 5 1 638 2 7 305 1 5 702 5 8 213 7 3 564 4 8 513 1 5 52 6 8 701 8 4 853 2 7 407 6 4 642 5 9 642 7 1 11 1 8 946 1 2 700 2 5 520 8 2 332 9 1 915 5 4 559 2 6 36 1 8 852 5 6 519 2 2 598 4 5 472 7 3 933 2 6 387 2 5 797 9 5 978 3 3 893",
        "output": "271\n9\n710\n3\n3760"
      },
      {
        "input": "4 16 2 1 1 4 533 2 1 928 4 3 93 3 1 64 4 4 747 1 2 599 2 3 935 4 2 653 4 3 240 3 4 629 3 1 79 1 3 248 1 3 89 3 3 392 3 2 39 3 3 229",
        "output": "931\n4\n1467\n4\n3336"
      },
      {
        "input": "4 65 1 1 3 3 227 1 1 745 3 1 155 4 4 365 4 2 114 2 1 159 1 3 240 1 2 628 3 2 772 1 1 505 3 3 567 2 4 437 3 2 213 3 3 435 4 1 282 3 1 508 4 2 330 3 2 458 1 2 367 1 1 61 3 2 878 1 2 569 4 1 705 3 4 157 3 3 957 2 4 357 3 2 132 1 3 319 4 3 675 4 2 88 1 2 324 3 4 831 2 4 933 1 2 488 3 3 534 2 2 602 1 2 30 4 4 320 3 3 893 1 2 578 2 3 258 2 2 308 3 1 573 4 2 957 4 1 605 1 2 281 2 2 779 3 4 990 3 3 988 3 3 138 1 4 338 2 3 778 4 1 770 4 1 299 2 1 766 2 4 844 1 4 59 2 1 864 3 1 563 2 4 943 4 3 35 3 1 622 3 2 141 3 4 2 1 2 383",
        "output": "0\n4\n100\n3\n195"
      },
      {
        "input": "6 59 5 4 6 5 7 1 6 846 1 4 899 2 5 741 2 6 644 2 1 49 1 6 74 3 6 239 2 2 9 3 4 673 2 5 808 3 4 876 4 2 434 2 1 162 4 6 288 6 1 448 1 2 476 6 2 713 3 6 318 4 6 824 6 6 370 6 4 248 5 5 990 1 5 951 5 2 512 6 2 653 4 5 157 6 3 33 6 4 874 2 6 340 3 1 398 2 3 234 2 4 972 1 2 583 6 6 701 1 1 879 4 3 931 2 3 716 4 4 22 4 3 899 2 5 706 3 6 758 2 5 822 2 2 130 1 3 702 2 5 457 6 4 376 1 2 576 3 5 153 2 5 681 4 5 192 3 1 226 6 5 65 6 6 715 5 3 859 6 1 771 3 1 305 2 4 850 2 3 283",
        "output": "895\n6\n895\n4\n3301"
      },
      {
        "input": "19 93 13 18 4 2 504 16 10 257 9 16 169 12 5 442 13 4 547 5 11 384 2 19 912 2 10 112 17 1 414 10 9 351 2 11 229 1 18 517 6 1 243 12 16 987 18 2 562 2 14 723 17 9 912 11 1 679 14 4 981 10 19 112 1 7 32 16 13 584 19 5 370 16 8 887 16 6 415 1 16 280 16 15 779 16 4 116 8 15 970 11 15 989 11 2 38 9 5 139 2 8 860 11 18 82 18 6 406 2 14 497 5 5 937 17 3 155 9 13 927 3 14 97 17 18 101 8 5 493 16 14 206 19 3 463 9 7 261 10 2 275 3 19 317 13 7 39 14 17 668 17 16 977 6 4 522 18 13 998 9 17 910 18 19 459 18 1 553 5 5 679 13 3 567 17 7 149 2 14 940 6 13 390 8 5 308 17 9 916 1 19 281 2 17 167 12 9 936 18 1 587 2 14 563 14 17 135 2 8 503 8 14 431 1 9 6 17 9 665 9 13 253 1 13 210 12 9 150 7 19 753 5 13 743 14 4 474 2 6 440 6 16 148 14 11 320 8 11 106 19 1 375 13 18 276 8 10 324 6 4 838 17 8 951 5 18 695 4 18 15 8 9 635 8 15 853 12 5 648 3 1 358",
        "output": "279\n18\n1621\n15\n13619"
      },
      {
        "input": "17 15 6 5 10 9 504 10 6 298 11 4 790 7 1 288 8 11 164 15 16 535 15 16 860 14 2 661 5 17 64 8 5 874 9 15 641 15 3 493 2 3 833 5 16 991 2 7 552",
        "output": "-1\n1\n0\n6\n0"
      },
      {
        "input": "13 97 4 13 13 11 897 4 4 603 12 8 868 4 5 682 11 12 72 2 9 591 8 12 125 5 6 274 10 9 289 8 9 806 8 13 295 10 1 940 13 10 714 9 8 214 7 4 894 1 2 637 11 3 886 13 9 795 6 10 630 1 7 80 10 7 978 11 12 223 6 7 739 2 13 473 12 12 456 5 8 120 7 9 690 6 8 372 5 2 430 12 4 897 5 6 78 6 3 614 12 7 455 3 11 686 6 10 523 12 10 626 1 3 904 12 6 612 8 2 374 12 6 852 6 13 259 11 10 166 12 11 770 10 4 377 9 12 502 11 11 672 4 10 891 1 9 83 9 11 396 2 6 718 10 7 141 8 9 104 3 6 450 11 13 13 1 2 836 2 3 579 8 6 186 2 8 992 9 6 973 8 10 657 8 1 50 4 11 187 4 6 523 6 8 580 1 9 5 5 4 346 4 13 602 12 3 50 4 9 944 4 3 1 5 13 623 1 12 71 6 11 549 4 5 437 8 7 892 8 6 965 13 11 906 11 13 441 3 5 871 6 2 658 4 6 426 11 1 378 8 13 156 3 9 345 2 2 785 6 6 242 7 5 301 8 5 150 8 3 612 7 13 471 7 11 656 11 2 829 9 10 414 9 3 44 8 2 136 1 4 451 9 3 155",
        "output": "206\n13\n702\n2\n4584"
      },
      {
        "input": "1 60 1 1 1 1 503 1 1 859 1 1 78 1 1 603 1 1 972 1 1 75 1 1 81 1 1 607 1 1 400 1 1 328 1 1 850 1 1 333 1 1 417 1 1 687 1 1 549 1 1 659 1 1 98 1 1 739 1 1 31 1 1 860 1 1 703 1 1 344 1 1 699 1 1 797 1 1 325 1 1 115 1 1 485 1 1 456 1 1 47 1 1 119 1 1 378 1 1 939 1 1 217 1 1 984 1 1 52 1 1 777 1 1 823 1 1 426 1 1 169 1 1 143 1 1 430 1 1 873 1 1 876 1 1 367 1 1 945 1 1 578 1 1 954 1 1 935 1 1 68 1 1 336 1 1 429 1 1 706 1 1 787 1 1 511 1 1 3 1 1 981 1 1 810 1 1 476 1 1 720 1 1 474",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "13 26 10 3 4 12 60 1 9 117 13 8 953 12 11 712 13 5 971 10 10 593 4 10 538 2 7 180 9 2 370 11 5 763 10 12 122 7 3 443 8 2 741 12 2 886 13 11 316 10 1 578 4 3 81 5 13 447 1 8 804 11 1 531 9 1 488 2 10 41 4 2 678 6 5 564 3 7 744 11 6 464",
        "output": "1643\n12\n2056\n13\n12458"
      },
      {
        "input": "9 28 7 3 5 9 506 2 9 850 3 8 240 6 2 326 6 5 414 9 4 685 4 4 951 3 1 942 6 5 620 4 8 143 8 5 815 3 4 538 9 1 536 3 7 917 7 2 107 3 1 24 1 1 782 1 6 434 5 1 439 6 8 571 3 7 187 8 9 970 1 4 407 6 3 991 9 1 138 9 4 401 1 7 512 5 1 481",
        "output": "2535\n9\n2535\n3\n11091"
      },
      {
        "input": "6 22 5 1 2 6 956 3 2 660 1 1 13 4 3 813 2 3 452 1 5 926 4 5 237 6 4 871 1 1 615 2 3 263 1 1 381 2 6 782 4 1 311 3 4 707 1 5 273 6 4 430 5 5 762 3 2 430 4 1 302 3 3 940 4 1 811 2 4 53",
        "output": "-1\n1\n0\n5\n0"
      },
      {
        "input": "16 11 7 10 1 3 547 8 15 345 10 11 313 6 16 159 10 15 575 1 1 982 5 12 735 2 13 268 2 4 827 5 4 49 12 12 108",
        "output": "-1\n1\n0\n7\n0"
      },
      {
        "input": "2 71 2 1 2 2 721 1 2 779 2 1 568 2 1 891 2 2 88 1 1 254 1 2 131 2 2 677 1 1 655 2 2 378 1 1 372 1 2 261 1 2 736 1 2 553 2 1 198 1 1 223 1 1 969 2 1 905 1 1 981 2 1 328 1 1 349 1 2 446 1 1 429 1 1 459 1 1 505 1 1 426 2 1 842 2 2 788 1 1 887 1 2 715 2 2 657 2 2 567 1 1 565 1 1 100 2 1 749 2 1 769 1 1 774 1 2 617 1 2 330 2 2 133 2 2 439 2 1 871 1 1 61 2 2 791 2 1 642 1 1 81 2 1 385 1 1 628 2 1 461 2 2 811 1 1 50 1 1 854 2 2 267 2 2 289 2 1 996 2 1 195 2 2 81 1 2 312 2 2 99 2 2 62 2 2 641 1 1 603 2 2 212 1 2 860 2 2 329 1 1 718 2 1 946 1 1 567 2 1 236 2 1 429 2 2 681",
        "output": "198\n2\n198\n1\n198"
      },
      {
        "input": "13 22 5 11 7 3 226 3 5 621 5 12 555 1 11 291 13 8 251 12 5 222 8 9 6 9 1 103 1 9 267 13 2 946 2 9 205 12 1 947 12 11 884 2 5 198 3 5 788 12 4 957 2 1 508 6 12 461 2 4 831 4 13 40 11 10 862 11 2 428",
        "output": "1445\n10\n2310\n10\n14369"
      },
      {
        "input": "11 99 4 10 4 10 254 3 8 994 4 6 972 6 2 355 2 8 4 9 11 266 1 6 527 10 7 964 4 10 839 9 2 946 2 3 972 1 4 180 10 2 706 8 7 736 2 4 184 4 6 159 11 9 657 6 5 776 9 4 766 6 3 857 10 5 817 2 6 508 8 7 426 9 5 463 4 3 221 6 10 578 9 9 560 5 9 132 7 5 185 6 5 501 10 10 197 2 9 812 3 9 33 8 3 457 6 3 668 9 10 115 1 1 554 3 10 451 6 2 577 8 3 470 5 8 678 11 2 597 3 4 73 6 1 551 3 9 635 3 5 237 9 8 406 4 9 109 8 2 565 11 6 591 4 7 46 11 10 593 3 4 54 1 8 581 1 3 204 1 7 81 3 2 380 9 6 973 7 6 869 9 9 607 1 2 922 1 4 130 3 5 163 10 6 178 9 1 204 8 6 528 7 11 28 11 5 283 3 2 447 6 1 132 2 3 220 4 10 663 11 4 686 1 5 664 4 4 581 11 6 491 7 11 581 9 8 202 9 5 549 10 6 658 5 11 872 7 10 885 4 7 231 10 4 993 2 8 348 9 10 190 10 9 871 8 11 850 1 4 403 6 8 88 2 7 977 2 2 139 7 1 939 8 5 55 2 6 450 3 1 423 8 7 280 2 2 927 8 1 701",
        "output": "230\n11\n520\n2\n2164"
      },
      {
        "input": "13 24 6 13 6 13 556 4 9 322 7 8 509 2 10 239 6 5 870 6 13 282 2 5 97 8 9 179 4 7 804 13 10 174 10 4 239 10 10 569 6 2 921 13 4 386 13 10 234 11 1 838 10 11 617 9 3 866 9 4 814 3 2 549 10 6 888 2 7 307 6 11 80 10 7 274",
        "output": "285\n12\n1868\n3\n9082"
      },
      {
        "input": "16 92 11 7 4 7 923 16 2 968 13 10 788 3 12 663 14 4 485 13 2 144 11 15 126 2 2 890 13 6 646 8 12 520 3 7 877 13 6 810 14 7 402 14 10 852 3 13 293 16 6 789 12 5 181 9 10 513 6 14 715 7 12 750 3 11 92 7 7 794 9 4 930 14 7 498 16 5 994 4 13 883 6 13 118 2 16 412 13 16 891 10 9 200 11 5 755 14 4 351 8 7 515 7 5 310 3 6 13 15 16 66 13 6 719 6 15 759 10 14 617 15 15 190 6 9 426 3 2 481 13 8 922 12 14 41 1 13 232 10 11 472 7 16 756 1 7 574 9 12 501 8 5 582 4 2 156 10 8 209 10 4 462 8 12 945 16 11 140 4 12 774 1 1 870 6 12 492 8 6 58 10 16 794 8 13 161 14 1 107 7 15 626 8 14 8 13 6 187 13 8 563 9 2 262 10 4 284 12 7 985 14 12 87 10 12 564 12 13 714 15 12 438 13 9 619 7 8 175 11 6 959 4 2 734 6 12 291 11 2 643 2 9 726 6 4 301 6 16 532 2 7 213 14 4 115 1 14 160 8 1 792 8 1 391 9 2 211 1 12 65 8 11 645 10 14 263 1 16 448",
        "output": "862\n15\n1469\n10\n11034"
      },
      {
        "input": "11 52 8 4 7 6 627 4 1 945 3 1 562 8 11 299 9 5 47 9 11 693 4 8 938 7 6 270 4 11 514 8 9 194 7 10 56 7 8 407 6 11 961 11 9 251 2 2 495 3 2 59 5 7 911 10 11 84 3 3 755 8 11 989 5 5 64 1 3 41 9 4 528 2 2 184 7 4 184 8 2 511 2 8 578 5 7 35 10 6 956 8 11 648 10 3 534 7 7 799 1 7 615 9 7 562 5 5 95 11 5 170 2 7 853 4 3 585 11 6 25 6 2 351 3 8 674 3 5 143 6 7 153 4 10 354 1 8 795 5 4 426 8 6 729 1 5 143 10 1 851 9 6 685 6 5 119 9 10 827",
        "output": "472\n11\n1198\n1\n4770"
      },
      {
        "input": "17 54 1 3 14 10 876 17 13 329 5 3 826 13 3 670 2 3 62 13 2 283 14 11 513 6 1 519 4 17 343 10 12 701 3 16 524 12 9 662 7 10 708 8 16 892 13 13 249 6 15 103 14 14 936 3 2 931 17 11 251 15 1 167 17 8 103 12 8 183 2 4 854 3 12 377 5 3 269 13 10 802 2 4 54 14 6 897 1 9 287 6 3 578 13 14 416 4 8 28 3 7 24 14 8 794 2 5 207 8 13 684 8 2 172 11 4 998 5 10 71 9 2 375 7 12 783 11 9 699 11 8 261 15 6 16 15 17 878 9 8 340 7 3 196 8 4 412 15 17 772 14 14 301 12 12 40 5 16 190 15 17 125 2 11 690",
        "output": "733\n17\n2745\n15\n18662"
      },
      {
        "input": "17 51 4 9 11 7 42 10 5 793 6 10 389 13 12 721 13 11 631 5 10 776 14 10 996 15 7 441 13 12 784 16 7 37 1 7 847 5 9 846 6 3 987 9 10 628 8 15 993 8 7 531 5 13 819 15 4 146 6 17 390 5 8 548 7 1 636 13 16 330 10 15 34 6 11 638 10 9 515 11 10 984 16 1 210 1 14 44 16 11 410 3 11 928 5 2 385 12 8 410 7 17 119 1 3 671 4 4 843 5 10 44 14 3 734 1 4 88 13 17 628 9 17 86 8 11 433 14 1 303 8 17 553 6 4 933 15 4 350 15 5 312 13 10 181 14 3 580 3 10 792 16 7 232 6 16 500",
        "output": "-1\n1\n0\n4\n0"
      },
      {
        "input": "9 32 2 3 4 8 472 3 9 979 7 2 187 1 3 820 1 5 350 7 9 365 8 7 424 3 2 938 7 5 525 1 6 324 2 1 867 8 7 26 2 3 128 5 7 685 5 3 321 9 3 898 1 3 763 1 8 603 4 9 972 4 2 365 7 1 802 9 2 258 4 6 714 4 9 96 5 5 209 9 3 127 1 8 463 4 7 109 5 6 117 3 3 676 7 8 349 2 6 402",
        "output": "131\n8\n1365\n7\n6443"
      },
      {
        "input": "20 58 9 7 2 11 810 14 6 92 13 10 897 8 10 127 17 16 113 14 17 558 18 13 529 16 6 694 13 5 308 9 6 929 8 8 203 17 19 613 16 20 136 19 1 18 7 14 923 3 8 454 13 8 679 12 11 220 13 3 757 3 5 319 4 13 471 9 15 707 8 15 174 11 19 339 1 4 596 9 13 571 19 11 777 9 13 7 13 7 488 12 1 896 18 6 466 1 19 829 19 4 305 2 8 495 10 12 973 13 9 963 3 11 106 8 5 187 14 17 359 3 15 580 9 10 119 17 20 456 14 10 779 14 14 93 6 19 133 9 5 459 2 18 341 6 1 656 5 17 559 4 9 335 7 9 106 12 17 627 18 12 881 3 11 704 3 7 972 18 16 761 6 12 775 4 19 666",
        "output": "501\n18\n1427\n14\n14015"
      },
      {
        "input": "8 56 1 6 4 7 859 2 6 270 6 1 650 2 4 688 4 7 755 1 1 802 6 2 355 6 2 510 8 7 617 1 4 818 1 8 617 1 5 934 5 2 474 7 3 32 2 7 7 8 3 171 6 5 168 6 2 963 6 4 825 6 8 321 7 2 721 2 6 500 8 1 644 7 6 733 4 7 849 7 2 128 3 4 771 7 3 881 2 7 914 1 3 836 6 1 858 3 2 459 3 6 250 5 3 699 2 2 973 6 7 182 5 1 700 6 8 42 5 5 585 4 6 207 4 3 36 8 5 675 2 5 32 1 4 897 2 8 550 8 6 596 5 6 848 2 4 736 5 4 431 8 8 872 2 5 965 2 2 816 8 4 266 6 6 652 6 4 649 5 2 981",
        "output": "1031\n8\n1256\n2\n6675"
      },
      {
        "input": "11 72 1 2 6 3 428 1 5 479 8 2 719 7 7 122 4 6 608 4 9 309 2 8 211 3 7 400 3 3 502 4 2 226 2 8 199 3 5 539 7 3 603 1 11 682 1 11 271 3 2 391 8 2 74 5 8 305 1 8 296 9 11 113 6 7 439 5 2 732 9 9 468 4 9 347 1 10 871 8 7 445 5 5 481 9 2 747 11 10 36 8 6 931 3 8 131 6 10 525 2 11 796 8 4 415 1 10 380 9 2 467 11 10 666 5 2 63 9 3 674 1 1 187 3 4 787 3 2 477 1 11 640 11 6 72 3 5 865 7 2 848 4 2 578 7 3 694 5 6 10 1 7 65 4 11 949 3 7 378 10 3 450 6 4 109 10 8 348 10 1 230 10 4 739 3 9 993 5 2 627 5 5 64 4 3 851 8 6 160 9 5 126 2 9 219 3 8 837 6 7 895 3 6 954 2 5 460 4 8 149 9 3 160 1 6 321 6 11 246",
        "output": "376\n11\n674\n3\n3844"
      },
      {
        "input": "19 87 6 12 3 6 934 1 14 383 15 11 814 12 17 925 16 10 459 7 1 919 13 18 41 2 12 251 11 6 343 10 4 378 10 18 224 16 11 923 15 1 533 13 19 708 9 18 896 11 13 463 3 13 545 15 7 298 2 8 740 3 14 69 6 17 239 5 12 287 11 10 920 12 9 464 12 7 468 19 10 615 4 5 824 4 13 12 3 14 19 14 2 254 2 8 833 1 9 790 5 11 640 18 10 721 18 12 445 12 9 464 2 2 584 5 9 434 5 18 746 9 16 888 9 12 85 10 16 848 4 9 36 5 17 370 8 6 317 17 3 708 1 5 893 16 10 168 18 17 619 19 11 284 12 3 515 17 18 248 3 9 508 15 18 762 3 14 497 7 15 869 16 14 466 4 18 485 5 19 835 5 11 339 2 12 603 7 7 686 15 8 574 18 16 735 11 6 923 5 15 322 18 9 725 12 9 411 18 4 516 4 7 910 15 6 820 19 5 77 18 6 692 6 18 173 15 8 167 7 7 528 3 7 974 14 16 52 7 13 563 19 2 265 1 1 838 6 15 789 4 15 514 8 17 971 11 12 464 4 11 46 10 6 586",
        "output": "624\n19\n1501\n5\n15996"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-weighted-routing-4",
    "topic": "weighted-routing",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "社區供電網路成本",
      "en": "Power network routes"
    },
    "description": {
      "zh": "系統以加權圖表示 n 個站點間的雙向連線。每條連線提供起點 u、終點 v 與基本成本 w，可雙向通行，兩方向成本相同。每次通過一條連線另加固定成本0，與站點本身無關。從指定起點s出發，要求到目標g的最小總成本，以及所有可達站的統計。\n\n路徑成本為經過所有連線成本之和，允許經過中間站。如果兩站有多條連線，可選較便宜者，不需要輸出實際路徑。最遠可達站是最短距離最大者，而不是繞路可產生的最大成本；同距離選編號最小者。所有權重為正，不能以無權 BFS 的步數代替成本。\n\n起點到自己距離0且一定可達，即使沒有任何連線也有一個可達站。目標不可達時只將目標距離輸出−1，其餘統計仍須計算。自環合法但不會改善最短距離。可達站距離總和包含起點的0，不把不可達站的−1加進總和。",
      "en": "A undirected graph has positive costs w+0. Find shortest distances from s; parallel edges and loops are legal. Report target distance (-1 unreachable), reachable count, maximum finite distance, smallest vertex ID attaining it and sum of finite distances. Source distance is zero."
    },
    "variables": {
      "zh": "n站數、m邊數、s起點、g目標；u_j,v_j,w_j為邊；d_i為最短成本，R可達數、M最大有限距離、I最早最大站、T有限距離和。",
      "en": "n,m,s,g; u_j,v_j,w_j edges; d_i shortest distance,R,M,I,T."
    },
    "definition": {
      "zh": "d_s=0，其餘初值∞；沿邊鬆弛 d_v=min(d_v,d_u+w+0)。R=Σ[d_i有限]，M=max有限d_i，I=min{i:d_i=M}，T=Σ有限d_i。",
      "en": "Relax d_v=min(d_v,d_u+w+0); R count finite,M max finite,I smallest ID at M,T sum finite."
    },
    "input": {
      "zh": "n m s g，接m組 u v w；1≤n≤20，0≤m≤100，1≤s,g,u,v≤n，1≤w≤1000。",
      "en": "n m s g; m triples; n1..20,m0..100, valid IDs,w1..1000."
    },
    "output": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "outputFields": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 7、4、7、4、13。",
      "en": "Example 1 gives 7, 4, 7, 4, 13 in the stated order."
    },
    "hint": {
      "zh": "每次選未確定且距離最小的站，再鬆弛鄰接邊。",
      "en": "Dijkstra: select closest unsettled vertex."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread m:Int\nread s:Int\nread g:Int\ncost[n][n]:Int = []\ndist[n]:Int = []\nused[n]:Int = []\nfor i in 0..(n - 1)\n    dist[i] = 1000000000\n    used[i] = 0\n    for j in 0..(n - 1)\n        cost[i][j] = 1000000000\nrepeat m\n    read u:Int\n    read v:Int\n    read w:Int\n    u -= 1\n    v -= 1\n    w += 0\n    if w < cost[u][v]\n        cost[u][v] = w\n        cost[v][u] = w\ndist[s - 1] = 0\nrepeat n\n    best = -1\n    for i in 0..(n - 1)\n        if used[i] == 0\n            if best == -1\n                best = i\n            else if dist[i] < dist[best]\n                best = i\n    if best == -1\n        break\n    if dist[best] == 1000000000\n        break\n    used[best] = 1\n    for j in 0..(n - 1)\n        if cost[best][j] < 1000000000\n            value = dist[best] + cost[best][j]\n            if value < dist[j]\n                dist[j] = value\nreachable = 0\nhighest = -1\nhighest_id = 0\ntotal = 0\nfor i in 0..(n - 1)\n    if dist[i] < 1000000000\n        reachable += 1\n        total += dist[i]\n        if dist[i] > highest\n            highest = dist[i]\n            highest_id = i + 1\nanswer = dist[g - 1]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay reachable\nsay highest\nsay highest_id\nsay total",
    "cases": [
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4 100",
        "output": "7\n4\n7\n4\n13"
      },
      {
        "input": "1 0 1 1",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "5 0 1 5",
        "output": "-1\n1\n0\n1\n0"
      },
      {
        "input": "2 3 2 1 1 2 9 1 2 1 2 2 3",
        "output": "1\n2\n1\n1\n1"
      },
      {
        "input": "20 63 10 19 6 1 794 6 18 628 15 11 156 12 18 906 6 20 440 8 14 232 18 11 415 16 15 353 1 13 488 14 8 174 7 20 657 11 14 129 19 20 228 4 2 506 10 1 543 4 18 685 12 14 466 18 19 352 9 6 924 19 19 129 5 14 229 5 4 269 6 12 708 16 18 209 13 16 953 20 15 148 12 2 907 12 14 866 20 9 251 8 18 225 11 4 398 10 3 246 18 3 725 19 8 609 11 6 311 18 5 307 8 4 205 7 18 366 13 17 901 9 8 333 5 3 495 3 10 110 16 4 345 17 17 862 5 9 885 3 6 836 12 7 361 12 3 108 16 12 605 8 9 213 10 6 335 9 2 330 3 14 618 9 8 763 13 17 970 13 19 564 17 19 744 14 17 76 1 17 243 19 16 703 2 13 76 11 2 276 2 13 215",
        "output": "1003\n20\n1026\n9\n13396"
      },
      {
        "input": "14 100 14 4 12 6 357 12 13 280 4 5 937 8 11 426 1 14 318 9 13 228 6 14 469 9 10 613 12 7 456 10 5 357 5 3 936 10 2 611 5 2 31 10 13 639 8 12 77 2 7 584 11 8 861 13 13 455 13 11 96 5 13 249 1 7 848 11 12 551 13 9 685 10 8 409 13 13 939 9 9 573 7 5 993 11 2 604 3 2 26 14 6 773 5 5 359 2 13 422 8 11 602 8 3 689 1 3 635 1 8 924 7 3 14 1 1 863 5 4 201 14 9 801 6 12 10 8 3 538 2 7 150 3 1 409 9 11 394 10 7 270 7 6 389 5 11 928 11 1 11 13 4 552 9 7 986 14 3 75 3 8 55 3 12 618 8 11 738 6 1 956 7 4 132 7 5 538 12 13 887 6 4 970 14 3 422 12 6 388 6 9 535 1 11 422 12 2 255 2 4 106 12 3 109 3 10 742 11 6 421 9 9 98 11 12 478 7 13 76 2 7 539 10 7 807 2 9 900 12 2 535 8 8 733 8 2 397 1 6 789 12 10 184 8 1 304 3 10 457 2 1 653 13 14 452 13 12 967 1 9 789 10 1 94 5 13 248 8 1 918 11 10 335 5 8 182 9 3 511 14 10 921 10 13 402 5 11 768 4 4 14 11 9 533 8 10 835 14 3 600 10 5 999",
        "output": "207\n14\n393\n9\n2562"
      },
      {
        "input": "18 26 14 17 10 13 222 8 10 124 12 4 313 6 6 966 2 6 929 2 1 252 2 14 990 17 9 990 4 8 540 18 8 706 8 16 986 8 7 393 2 3 995 9 1 618 16 14 448 13 14 667 17 12 499 13 16 118 18 8 940 12 5 537 2 16 695 8 18 748 6 17 578 9 12 14 5 13 747 7 8 663",
        "output": "2264\n16\n2264\n17\n20346"
      },
      {
        "input": "19 64 5 18 2 15 662 10 4 283 16 2 890 16 1 406 16 1 974 10 5 914 14 1 870 2 9 297 9 17 768 18 18 520 11 2 297 17 4 769 9 14 376 11 3 34 12 15 225 1 12 859 5 19 139 16 1 619 13 15 321 5 7 882 14 4 155 6 14 191 7 6 381 9 1 370 6 2 398 1 13 474 5 3 122 16 19 272 10 3 855 8 5 377 19 7 91 6 8 263 3 12 443 19 16 919 14 15 492 17 13 723 6 9 133 19 17 912 6 17 993 14 7 752 12 14 448 4 10 240 10 16 759 18 16 442 13 15 955 4 12 620 14 13 624 9 14 494 17 17 631 11 10 247 9 8 618 6 12 815 9 4 530 1 18 901 5 14 977 15 11 337 2 7 327 13 4 466 11 4 839 16 13 977 5 11 794 15 18 235 14 15 226 19 6 385",
        "output": "728\n19\n1051\n17\n9298"
      },
      {
        "input": "9 98 2 6 2 1 399 8 5 669 3 5 875 8 8 517 3 5 87 2 4 828 6 8 593 2 8 346 6 6 574 6 1 774 1 7 179 6 9 113 9 9 927 3 4 495 8 8 621 6 7 956 6 3 406 1 8 516 9 9 964 5 9 273 2 9 847 8 6 376 5 8 315 3 2 635 7 9 127 2 6 959 9 3 487 7 2 822 4 3 569 8 5 357 1 9 674 4 3 286 4 5 425 7 7 935 8 4 474 3 7 576 3 4 412 2 5 648 3 9 2 3 3 647 9 8 716 2 7 972 4 5 190 9 7 7 8 5 15 6 3 535 7 2 955 4 2 909 7 4 680 4 8 982 8 7 268 2 2 84 2 9 652 5 2 124 9 7 709 7 2 360 7 3 766 7 4 733 7 3 922 7 9 317 4 3 801 6 2 421 5 3 24 3 8 767 8 9 444 8 9 865 3 6 937 2 8 795 5 5 208 2 1 836 7 9 779 4 3 996 5 7 3 6 5 554 3 4 602 9 2 70 5 1 880 4 3 23 5 7 464 1 1 502 2 7 899 7 9 720 7 4 923 1 7 222 3 9 296 8 3 360 4 6 886 4 3 492 1 1 756 4 9 291 4 2 989 9 3 372 5 3 210 9 2 469 7 6 221 4 4 400 9 5 734 7 2 899",
        "output": "183\n9\n256\n1\n928"
      },
      {
        "input": "8 49 1 4 6 6 606 7 4 657 6 8 927 3 5 449 2 1 365 8 1 70 4 8 792 6 5 149 4 5 236 3 8 888 6 7 504 2 6 84 1 7 456 6 5 59 8 2 746 3 2 850 3 1 795 4 5 971 6 3 34 5 7 508 8 1 739 2 2 677 5 1 509 4 1 581 3 3 683 2 2 36 8 5 925 5 2 721 1 1 823 2 8 228 3 5 656 3 8 20 4 1 188 5 1 290 2 3 857 2 6 123 2 6 85 8 7 921 1 6 621 7 8 545 7 4 518 5 8 525 5 7 207 4 3 498 5 8 451 2 8 426 1 3 266 7 2 882 2 4 649",
        "output": "188\n8\n390\n7\n1253"
      },
      {
        "input": "10 99 10 10 3 9 348 5 6 513 6 2 289 7 8 106 6 1 813 4 7 358 1 2 284 9 3 391 5 6 512 6 9 453 2 1 190 1 3 84 4 3 904 9 6 931 4 7 979 3 1 605 5 4 705 9 7 139 3 2 871 10 1 847 7 3 24 4 5 209 9 3 791 7 9 245 5 1 743 6 10 817 10 10 902 8 5 875 9 1 108 1 2 152 7 8 744 7 1 189 3 9 483 6 2 105 9 8 873 9 9 383 2 1 390 9 9 312 6 6 590 5 6 214 3 10 411 7 9 73 5 4 482 7 10 837 8 7 437 1 6 681 7 3 953 6 4 961 3 4 848 3 3 307 4 1 663 8 6 60 1 6 744 3 10 563 10 6 849 3 4 988 5 9 650 6 4 574 1 10 82 4 6 332 3 7 537 3 10 574 8 5 102 10 6 248 7 5 305 2 2 465 8 1 593 5 2 789 2 6 687 1 2 530 3 5 464 5 1 294 3 4 262 10 9 142 4 3 846 6 3 103 6 1 490 6 4 600 1 10 303 2 7 332 5 3 567 8 6 419 10 3 71 3 7 386 1 4 481 9 6 46 1 4 619 6 5 587 4 8 741 7 5 802 10 7 174 7 8 317 7 8 838 10 2 829 3 5 708 2 5 428 1 8 312 3 7 722 5 8 337",
        "output": "0\n10\n333\n4\n1635"
      },
      {
        "input": "12 32 10 4 10 4 838 4 9 758 8 2 380 8 9 924 3 8 960 8 6 693 9 10 994 8 12 700 10 10 262 12 2 516 5 1 906 1 7 171 7 10 420 10 8 369 10 3 713 8 7 565 2 6 214 8 12 240 11 1 154 4 7 726 4 12 920 9 2 995 4 6 921 9 3 35 4 7 695 2 7 784 2 6 50 12 7 823 6 11 86 1 10 770 4 5 450 4 4 662",
        "output": "838\n12\n1288\n5\n7869"
      },
      {
        "input": "19 59 11 19 16 12 602 17 14 749 9 12 389 3 9 782 12 8 784 18 3 511 5 5 770 19 6 636 12 4 391 13 14 902 10 1 237 13 13 148 11 7 458 17 17 791 5 18 347 1 2 140 6 14 261 9 5 861 13 19 494 16 10 247 12 15 836 8 2 844 4 17 460 5 13 370 8 18 275 4 19 169 1 18 497 18 16 759 3 5 231 13 2 326 10 2 367 1 9 748 15 1 827 1 1 625 13 15 652 14 8 604 13 4 132 1 13 22 18 9 739 17 3 883 1 2 860 8 2 7 15 8 72 19 17 398 16 16 585 18 2 858 10 4 311 4 13 560 5 8 78 3 8 258 2 1 901 1 8 237 6 10 295 5 10 291 3 10 205 14 15 217 18 15 969 13 3 970 10 8 395",
        "output": "-1\n2\n458\n7\n458"
      },
      {
        "input": "13 30 5 5 8 13 457 2 5 458 7 12 946 9 5 964 12 3 863 7 2 547 6 8 769 13 13 823 13 7 597 1 11 548 8 13 493 3 6 769 7 1 470 12 2 649 11 6 362 12 9 885 12 13 727 5 7 279 1 9 693 3 9 167 11 1 218 13 2 313 1 2 73 9 5 644 13 1 237 12 13 939 1 8 98 12 9 326 13 7 683 7 11 977",
        "output": "0\n11\n1111\n6\n6950"
      },
      {
        "input": "18 42 4 8 15 17 960 10 11 693 2 14 680 6 17 228 18 12 242 6 1 421 13 3 788 8 4 853 18 14 328 8 11 99 9 18 204 11 10 539 7 7 80 15 14 4 1 13 898 8 15 409 2 11 141 12 1 154 6 6 909 18 14 755 6 10 595 17 18 307 6 16 742 14 9 510 7 12 215 12 9 483 9 18 890 1 6 557 3 7 147 6 1 172 11 15 846 18 7 676 3 12 677 11 2 804 7 1 141 4 12 839 12 11 920 13 15 134 12 14 748 17 1 883 10 12 401 2 1 158",
        "output": "853\n17\n1907\n16\n18975"
      },
      {
        "input": "14 60 1 10 11 12 19 4 5 76 6 8 410 10 12 295 6 14 284 10 8 855 10 7 130 6 12 308 7 9 140 10 14 930 14 14 56 2 14 424 12 7 143 14 1 817 1 7 536 12 2 62 11 10 745 7 10 721 13 14 492 8 8 754 10 7 727 12 14 941 4 8 106 8 11 864 13 12 636 5 3 593 13 10 349 9 14 965 6 8 556 12 2 633 1 14 265 10 1 372 10 12 899 12 14 370 6 9 75 8 10 953 1 2 342 14 7 302 6 13 517 5 4 561 3 8 903 2 9 195 10 8 261 1 14 78 11 7 341 3 8 261 7 3 127 11 10 830 8 2 993 3 1 558 7 5 341 13 14 244 2 5 137 2 9 236 12 12 597 6 3 669 2 14 375 13 8 866 5 10 890 7 14 595",
        "output": "372\n14\n633\n8\n5294"
      },
      {
        "input": "5 51 1 3 4 4 965 5 4 546 1 1 553 3 3 547 5 3 246 1 2 791 2 5 902 4 4 334 2 1 750 1 2 109 5 2 792 5 3 297 3 1 746 3 4 790 1 1 316 3 2 581 5 4 837 3 4 696 5 3 381 5 1 112 3 4 667 4 3 423 4 3 911 4 4 317 4 2 928 2 1 637 4 4 807 3 1 160 3 1 833 2 1 720 4 1 215 3 4 125 3 5 985 3 1 691 5 3 533 3 3 737 1 3 692 3 4 66 4 3 941 1 4 743 3 1 46 2 3 202 3 4 825 5 4 691 4 1 148 5 5 646 2 4 455 5 3 553 2 1 817 1 1 586 3 5 234",
        "output": "46\n5\n112\n4\n379"
      },
      {
        "input": "10 15 6 7 5 9 349 9 10 206 5 2 833 4 9 977 9 8 125 3 5 901 2 4 781 1 8 500 3 3 535 10 7 851 4 10 920 3 4 916 5 8 127 10 4 333 1 6 832",
        "output": "2514\n10\n2514\n7\n15905"
      },
      {
        "input": "3 1 1 1 3 1 901",
        "output": "0\n2\n901\n3\n901"
      },
      {
        "input": "2 40 2 2 2 1 695 1 1 30 2 2 295 2 2 466 2 1 53 1 2 982 1 2 45 1 1 74 1 2 502 1 1 844 2 1 875 2 1 687 2 1 484 2 2 991 2 2 421 2 2 813 1 2 493 2 2 976 2 1 440 1 2 737 2 1 189 1 2 980 1 2 519 1 1 485 2 1 790 1 1 240 2 1 534 1 2 575 1 2 918 1 1 151 2 2 481 2 1 986 1 1 656 2 2 86 1 1 957 2 2 803 2 1 624 2 1 799 2 1 12 1 2 797",
        "output": "0\n2\n12\n1\n12"
      },
      {
        "input": "6 50 2 4 6 2 105 6 6 878 2 4 225 4 3 852 2 6 14 1 3 334 4 2 412 4 6 834 6 6 890 2 1 665 6 3 435 3 5 946 4 6 936 5 6 219 5 6 499 1 4 518 4 2 980 4 3 193 2 6 311 4 4 684 6 1 162 3 2 510 1 5 611 5 4 327 1 6 255 2 2 62 2 6 299 1 6 859 6 5 518 2 4 77 2 4 836 6 3 957 2 6 747 3 4 40 6 3 376 2 1 535 1 2 299 1 6 833 6 3 813 2 4 223 5 4 888 5 1 199 5 4 415 1 5 865 3 6 592 2 6 779 3 3 816 5 5 543 1 4 886 6 3 835",
        "output": "77\n6\n233\n5\n617"
      },
      {
        "input": "6 33 6 2 2 3 26 1 3 728 2 1 383 4 6 593 4 4 635 2 3 911 1 2 27 1 2 759 3 4 116 3 2 995 1 3 813 2 3 408 1 6 105 2 4 704 3 1 368 3 6 192 6 6 463 6 1 458 4 5 651 2 3 780 1 4 784 3 3 814 4 2 575 1 4 407 6 5 802 2 3 535 5 1 122 4 2 509 3 2 441 6 5 857 2 6 871 4 3 66 1 6 903",
        "output": "132\n6\n227\n5\n846"
      },
      {
        "input": "9 56 7 6 1 7 583 9 4 105 3 9 173 8 4 837 9 9 326 4 8 31 1 9 333 8 3 275 6 4 157 8 7 279 8 1 92 5 7 985 7 3 434 1 3 926 5 9 830 5 8 499 4 6 921 9 9 903 5 2 23 1 8 125 4 7 20 2 3 838 1 8 732 6 8 132 7 7 785 1 9 615 7 4 40 7 1 523 1 8 499 3 5 15 5 8 855 8 1 127 4 8 910 2 2 809 9 4 733 2 2 610 9 9 62 3 5 337 6 2 687 7 8 378 5 3 488 7 3 516 8 2 408 1 1 946 3 3 479 8 2 588 6 5 724 7 1 630 3 7 975 1 4 831 8 5 271 9 6 971 6 3 797 6 5 424 4 2 102 8 3 900",
        "output": "177\n9\n177\n6\n943"
      },
      {
        "input": "7 28 1 2 7 5 738 2 5 254 2 3 504 2 2 364 7 6 495 4 5 916 4 7 341 2 4 840 3 1 554 2 7 833 2 6 37 7 2 457 6 5 359 7 5 320 4 7 364 6 7 297 5 3 824 2 6 101 3 1 223 1 6 478 6 6 59 2 6 284 6 1 9 4 4 915 4 3 403 1 3 314 5 7 118 4 2 516",
        "output": "46\n7\n562\n4\n1446"
      },
      {
        "input": "10 65 10 8 10 2 166 7 8 181 6 6 110 4 7 27 4 6 966 2 2 560 2 4 802 4 10 127 9 2 779 1 3 41 4 6 328 4 9 328 1 3 90 5 9 20 10 2 422 6 6 913 7 6 406 9 10 822 10 10 975 8 9 838 8 5 3 9 1 402 5 3 368 1 2 476 2 10 430 5 1 28 1 6 667 10 4 870 5 10 474 10 8 649 9 8 678 5 5 456 6 8 723 8 8 307 9 9 132 9 1 750 1 8 437 5 2 120 7 3 42 2 3 869 1 7 412 5 1 291 5 7 930 6 6 120 1 1 925 10 5 289 3 5 914 8 2 171 5 6 419 10 6 756 1 4 637 9 2 938 9 9 714 10 9 618 2 7 264 3 5 249 8 5 767 8 7 615 4 6 757 10 1 69 1 9 580 9 6 845 4 3 586 8 10 777 5 6 367",
        "output": "100\n10\n455\n6\n1393"
      },
      {
        "input": "6 70 6 4 1 6 641 6 2 879 5 4 977 6 5 6 2 1 985 4 4 694 5 1 932 3 4 513 6 2 859 5 5 989 6 6 272 5 1 730 3 4 659 3 4 62 5 4 695 2 3 20 3 1 69 3 1 487 6 1 183 1 1 795 6 1 670 1 3 667 5 6 20 5 1 227 5 3 833 1 3 327 1 1 160 4 5 968 6 4 154 5 3 5 5 6 977 4 4 103 6 2 853 5 3 419 5 1 202 6 3 779 6 5 55 3 5 964 5 2 567 3 6 864 2 6 123 6 6 509 6 3 549 1 1 603 2 2 381 2 1 192 3 5 999 2 5 279 5 3 898 4 1 803 2 2 593 5 3 144 1 3 292 2 6 625 2 2 247 2 5 202 6 1 209 4 2 903 5 4 934 4 2 713 6 6 292 4 2 183 1 3 1 4 4 210 1 2 210 2 4 839 3 1 932 6 3 608 1 3 605 6 3 978",
        "output": "73\n6\n73\n4\n133"
      },
      {
        "input": "6 23 3 6 2 5 895 2 5 715 4 1 336 4 6 91 2 4 201 2 6 153 1 4 129 4 2 300 6 1 700 5 6 293 6 1 705 5 6 968 1 4 875 1 3 489 4 5 522 1 1 36 2 3 874 3 6 723 1 2 938 1 5 763 4 4 93 2 1 134 3 1 260",
        "output": "480\n6\n773\n5\n2296"
      },
      {
        "input": "10 16 10 1 9 9 516 2 3 372 3 8 832 3 9 594 5 6 193 8 1 706 8 8 896 4 6 421 10 8 298 8 2 301 8 7 440 2 4 650 1 9 154 6 2 336 4 10 774 10 4 558",
        "output": "1004\n10\n1158\n9\n7389"
      },
      {
        "input": "20 66 17 10 9 15 491 3 14 948 10 4 369 2 19 409 8 15 885 18 2 686 16 4 680 3 17 914 12 3 574 4 8 400 9 10 691 4 14 817 5 11 475 12 3 551 18 19 128 6 2 986 20 3 679 10 3 718 1 10 378 12 9 882 12 20 566 15 17 658 8 11 53 18 12 228 5 16 292 1 11 637 14 15 469 20 5 164 7 5 342 10 11 245 4 12 383 11 3 479 2 15 903 13 5 573 4 20 614 18 11 639 3 20 499 19 7 817 20 18 558 1 11 586 17 10 462 18 19 942 11 15 340 4 13 883 12 20 501 20 16 759 10 13 859 3 16 583 5 14 339 17 18 840 7 10 343 7 9 793 10 17 132 19 2 765 12 14 612 7 17 476 5 20 700 8 6 675 8 15 790 4 17 327 14 11 296 7 20 828 19 11 146 12 8 579 11 2 283 16 15 486",
        "output": "132\n20\n1105\n6\n12660"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-weighted-routing-5",
    "topic": "weighted-routing",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "伺服器資料轉送路徑",
      "en": "Server data routing"
    },
    "description": {
      "zh": "系統以加權圖表示 n 個站點間的轉送連線。每條連線提供起點 u、終點 v 與基本成本 w，只允許從u前往v，不可假定反方向也存在。每次通過一條連線另加固定成本5，與站點本身無關。從指定起點s出發，要求到目標g的最小總成本，以及所有可達站的統計。\n\n路徑成本為經過所有連線成本之和，允許經過中間站。如果兩站有多條連線，可選較便宜者，不需要輸出實際路徑。最遠可達站是最短距離最大者，而不是繞路可產生的最大成本；同距離選編號最小者。所有權重為正，不能以無權 BFS 的步數代替成本。\n\n起點到自己距離0且一定可達，即使沒有任何連線也有一個可達站。目標不可達時只將目標距離輸出−1，其餘統計仍須計算。自環合法但不會改善最短距離。可達站距離總和包含起點的0，不把不可達站的−1加進總和。",
      "en": "A directed graph has positive costs w+5. Find shortest distances from s; parallel edges and loops are legal. Report target distance (-1 unreachable), reachable count, maximum finite distance, smallest vertex ID attaining it and sum of finite distances. Source distance is zero."
    },
    "variables": {
      "zh": "n站數、m邊數、s起點、g目標；u_j,v_j,w_j為邊；d_i為最短成本，R可達數、M最大有限距離、I最早最大站、T有限距離和。",
      "en": "n,m,s,g; u_j,v_j,w_j edges; d_i shortest distance,R,M,I,T."
    },
    "definition": {
      "zh": "d_s=0，其餘初值∞；沿邊鬆弛 d_v=min(d_v,d_u+w+5)。R=Σ[d_i有限]，M=max有限d_i，I=min{i:d_i=M}，T=Σ有限d_i。",
      "en": "Relax d_v=min(d_v,d_u+w+5); R count finite,M max finite,I smallest ID at M,T sum finite."
    },
    "input": {
      "zh": "n m s g，接m組 u v w；1≤n≤20，0≤m≤100，1≤s,g,u,v≤n，1≤w≤1000。",
      "en": "n m s g; m triples; n1..20,m0..100, valid IDs,w1..1000."
    },
    "output": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "outputFields": {
      "zh": "五行 d_g（不可達−1）、R、M、I、T。",
      "en": "Five lines d_g or -1,R,M,I,T."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 22、4、22、4、43。",
      "en": "Example 1 gives 22, 4, 22, 4, 43 in the stated order."
    },
    "hint": {
      "zh": "每次選未確定且距離最小的站，再鬆弛鄰接邊。",
      "en": "Dijkstra: select closest unsettled vertex."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread m:Int\nread s:Int\nread g:Int\ncost[n][n]:Int = []\ndist[n]:Int = []\nused[n]:Int = []\nfor i in 0..(n - 1)\n    dist[i] = 1000000000\n    used[i] = 0\n    for j in 0..(n - 1)\n        cost[i][j] = 1000000000\nrepeat m\n    read u:Int\n    read v:Int\n    read w:Int\n    u -= 1\n    v -= 1\n    w += 5\n    if w < cost[u][v]\n        cost[u][v] = w\ndist[s - 1] = 0\nrepeat n\n    best = -1\n    for i in 0..(n - 1)\n        if used[i] == 0\n            if best == -1\n                best = i\n            else if dist[i] < dist[best]\n                best = i\n    if best == -1\n        break\n    if dist[best] == 1000000000\n        break\n    used[best] = 1\n    for j in 0..(n - 1)\n        if cost[best][j] < 1000000000\n            value = dist[best] + cost[best][j]\n            if value < dist[j]\n                dist[j] = value\nreachable = 0\nhighest = -1\nhighest_id = 0\ntotal = 0\nfor i in 0..(n - 1)\n    if dist[i] < 1000000000\n        reachable += 1\n        total += dist[i]\n        if dist[i] > highest\n            highest = dist[i]\n            highest_id = i + 1\nanswer = dist[g - 1]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay reachable\nsay highest\nsay highest_id\nsay total",
    "cases": [
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4 100",
        "output": "22\n4\n22\n4\n43"
      },
      {
        "input": "1 0 1 1",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "5 0 1 5",
        "output": "-1\n1\n0\n1\n0"
      },
      {
        "input": "2 3 2 1 1 2 9 1 2 1 2 2 3",
        "output": "-1\n1\n0\n2\n0"
      },
      {
        "input": "18 16 15 7 3 18 610 8 1 47 18 5 904 3 15 942 6 1 66 7 14 829 10 13 837 5 15 615 9 10 611 13 3 669 15 10 833 8 9 961 1 7 58 2 3 523 15 13 841 1 9 679",
        "output": "-1\n6\n3044\n5\n8383"
      },
      {
        "input": "9 57 9 3 7 5 74 5 5 172 6 9 767 6 6 803 1 1 713 9 3 575 7 5 253 6 4 420 5 7 605 3 5 465 6 5 6 7 7 81 5 7 538 3 2 245 2 1 607 8 3 991 1 7 805 6 2 519 3 5 858 7 2 137 5 4 65 8 8 820 4 2 525 4 8 195 4 8 906 3 5 518 2 2 731 6 6 889 2 3 124 5 9 107 9 9 785 6 2 288 3 2 75 1 3 494 8 9 209 3 1 339 9 2 460 9 8 972 7 5 921 3 3 950 6 8 794 3 4 351 4 9 396 1 4 61 1 1 161 7 7 781 1 6 407 1 3 764 6 2 758 1 8 74 3 8 532 6 5 88 7 4 779 5 6 472 2 1 97 2 2 868 1 8 150",
        "output": "580\n9\n1377\n7\n6237"
      },
      {
        "input": "5 88 2 5 3 3 420 4 1 222 4 3 356 4 2 973 1 3 844 1 4 365 3 1 847 2 5 432 1 4 774 3 3 732 1 4 51 4 2 81 4 1 862 2 3 725 1 3 90 5 4 355 5 4 688 3 1 262 5 2 330 5 5 42 3 5 377 2 2 506 5 2 607 4 5 834 2 4 124 2 3 726 4 3 187 1 2 535 1 2 13 3 2 180 3 2 132 1 1 70 2 4 832 5 3 634 1 5 501 5 5 818 5 1 578 5 5 819 5 3 18 4 3 327 3 1 14 1 1 324 2 4 512 2 2 810 5 3 456 3 5 759 2 5 298 4 3 806 4 4 861 5 2 666 2 3 380 1 3 791 3 5 911 3 2 320 3 5 402 2 1 41 5 5 68 5 5 134 1 5 945 5 5 464 2 5 631 2 5 526 2 5 732 1 4 753 1 5 965 3 2 406 4 4 575 4 2 335 3 2 184 5 1 17 2 5 94 5 4 278 4 5 742 2 3 628 4 5 941 2 5 963 5 5 795 3 3 369 4 4 721 5 5 688 5 4 953 1 1 126 1 4 101 1 4 99 2 5 222 3 2 62 5 1 782 5 4 688",
        "output": "99\n5\n122\n3\n369"
      },
      {
        "input": "17 54 12 16 13 6 733 12 8 658 7 9 808 8 7 653 8 7 607 9 11 57 2 8 444 14 1 150 9 5 583 4 3 154 10 17 35 11 8 112 5 4 337 5 17 67 3 14 115 11 17 79 4 13 802 16 4 415 3 6 592 13 1 695 1 12 893 4 16 995 2 2 948 16 8 180 2 4 582 17 6 265 15 2 173 1 13 491 11 1 833 15 17 759 17 8 638 8 10 999 2 17 91 4 14 144 15 7 627 6 2 492 2 17 663 2 17 849 2 15 73 9 12 447 2 4 1 5 7 636 6 1 99 17 8 115 14 17 318 1 3 167 8 10 165 2 17 852 15 9 304 10 17 485 5 12 667 8 10 814 3 2 733 10 14 451",
        "output": "2646\n17\n2646\n16\n24866"
      },
      {
        "input": "3 86 3 3 3 2 46 2 3 900 1 1 727 2 1 318 3 2 791 3 2 546 1 3 773 1 3 934 1 2 69 1 3 410 1 1 638 2 3 356 3 1 555 2 2 351 3 2 300 1 1 7 3 3 749 2 2 653 3 1 549 3 2 360 3 2 944 1 2 865 2 1 197 2 2 700 2 2 167 2 3 453 3 2 294 2 3 672 1 3 974 2 2 295 2 2 798 3 2 831 3 2 377 2 2 474 2 1 592 3 2 230 2 1 445 3 1 315 2 3 816 2 3 487 1 2 36 3 2 573 2 1 938 1 1 400 3 2 548 1 2 668 1 3 43 1 1 524 1 2 873 2 2 244 2 2 246 2 3 880 1 2 973 3 2 497 1 3 455 3 2 686 2 2 110 1 2 248 3 1 370 3 2 508 2 2 447 1 1 420 1 1 148 1 1 213 2 1 308 3 3 521 2 2 200 1 3 278 2 2 642 1 1 988 2 2 946 3 1 17 1 3 508 3 2 912 3 3 551 1 2 908 3 1 870 1 3 145 2 1 489 3 2 106 3 1 652 1 1 147 2 3 678 1 3 48 2 2 275 1 3 882",
        "output": "0\n3\n51\n2\n73"
      },
      {
        "input": "19 19 19 14 18 8 240 12 18 419 8 9 264 13 1 135 10 11 534 3 2 643 1 12 278 17 10 495 13 5 959 4 15 385 4 14 924 2 14 252 15 7 789 16 4 604 4 11 702 14 5 162 12 8 686 5 17 909 9 2 793",
        "output": "-1\n1\n0\n19\n0"
      },
      {
        "input": "8 56 6 1 8 6 168 7 1 944 5 8 824 8 2 55 8 7 410 8 5 555 2 7 652 7 4 560 7 7 710 8 4 415 3 2 95 4 7 898 2 1 255 5 3 946 6 6 461 3 8 545 4 1 17 2 4 767 6 5 826 1 2 551 1 3 737 3 5 738 7 5 907 1 1 330 5 4 513 5 1 143 6 2 227 7 1 485 5 7 183 3 5 275 5 6 46 7 6 676 4 8 959 1 3 465 2 7 520 6 5 84 6 3 875 3 1 861 1 8 326 7 1 688 7 5 921 5 2 195 4 5 531 6 6 916 4 1 532 4 3 912 1 3 827 7 1 324 8 3 104 3 6 239 3 5 402 7 5 605 7 8 978 7 1 828 6 7 637 1 6 217",
        "output": "237\n8\n677\n3\n2687"
      },
      {
        "input": "1 65 1 1 1 1 166 1 1 633 1 1 543 1 1 74 1 1 368 1 1 124 1 1 304 1 1 194 1 1 487 1 1 300 1 1 428 1 1 534 1 1 543 1 1 391 1 1 775 1 1 963 1 1 925 1 1 464 1 1 238 1 1 236 1 1 852 1 1 948 1 1 756 1 1 605 1 1 264 1 1 958 1 1 893 1 1 218 1 1 557 1 1 265 1 1 13 1 1 96 1 1 415 1 1 988 1 1 913 1 1 169 1 1 851 1 1 216 1 1 228 1 1 395 1 1 524 1 1 443 1 1 58 1 1 418 1 1 606 1 1 16 1 1 31 1 1 72 1 1 974 1 1 299 1 1 48 1 1 443 1 1 6 1 1 56 1 1 208 1 1 366 1 1 684 1 1 996 1 1 43 1 1 589 1 1 492 1 1 82 1 1 5 1 1 533 1 1 800",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "20 67 18 2 9 19 976 2 1 356 10 10 182 3 4 649 6 4 455 19 1 817 18 1 517 8 9 110 4 16 392 10 1 973 4 17 236 7 12 952 18 11 264 2 2 804 17 3 392 18 9 115 20 2 218 19 2 834 3 5 267 20 17 899 18 15 946 1 3 500 12 13 179 18 18 461 17 17 989 8 17 717 7 11 755 18 10 332 20 9 861 17 6 57 13 13 175 6 4 556 19 9 56 11 12 60 8 17 636 9 13 954 14 7 857 10 2 971 14 14 13 4 11 497 5 14 629 3 4 865 15 12 414 5 12 701 5 11 263 4 11 178 17 4 875 18 16 706 1 11 698 3 14 698 10 20 281 2 5 612 14 3 437 20 13 446 1 10 130 13 5 160 14 18 449 5 12 977 2 9 164 16 7 745 15 5 564 20 16 311 5 2 971 18 11 435 20 10 769 20 15 676 11 20 1",
        "output": "498\n19\n1681\n4\n13985"
      },
      {
        "input": "3 60 1 3 2 3 817 2 1 395 2 3 727 2 3 559 1 1 952 2 3 177 2 2 255 1 1 645 1 1 103 2 2 153 2 3 438 2 3 851 1 1 500 1 1 880 3 2 912 2 1 221 2 2 411 1 1 193 1 1 209 2 3 943 1 3 182 2 3 816 3 1 918 2 1 302 1 1 411 3 1 713 2 1 146 3 1 381 1 1 925 1 2 281 2 2 345 2 3 785 3 1 96 3 3 291 1 1 23 1 1 636 1 3 504 2 1 179 2 3 9 2 3 268 3 3 642 2 2 38 2 2 698 3 2 284 3 1 73 1 1 78 2 1 534 3 3 608 2 1 641 2 3 105 1 1 433 2 1 893 2 1 215 1 1 962 1 1 120 3 3 398 3 3 862 1 3 646 3 1 70 1 1 999",
        "output": "187\n3\n286\n2\n473"
      },
      {
        "input": "10 19 8 2 2 2 441 8 3 534 7 6 679 5 1 490 2 9 444 9 1 659 3 4 607 8 9 555 10 4 409 8 1 322 1 1 6 8 7 203 1 10 970 5 2 111 10 9 121 6 8 944 6 5 853 7 4 334 5 2 187",
        "output": "1866\n10\n1866\n2\n7991"
      },
      {
        "input": "8 55 5 3 2 5 632 1 4 841 2 8 838 8 6 644 5 6 928 2 4 120 5 4 767 8 8 240 2 5 181 2 2 624 8 4 346 6 6 396 6 4 801 5 2 333 7 3 859 6 4 34 4 1 178 7 1 156 7 5 318 2 6 184 8 8 35 5 2 240 3 6 632 8 8 337 6 3 680 2 1 581 7 3 156 3 7 962 3 8 734 2 2 280 7 7 6 7 6 133 2 2 96 1 2 396 8 6 707 1 2 496 7 5 298 4 4 669 4 4 805 3 5 886 7 5 608 5 4 927 1 6 778 3 5 4 4 7 479 3 7 894 3 7 381 5 5 748 4 6 690 7 7 887 4 3 835 3 1 324 2 6 445 7 2 309 2 6 206",
        "output": "1015\n8\n1088\n8\n4559"
      },
      {
        "input": "19 32 13 14 9 3 149 5 19 712 16 5 280 18 9 937 1 12 624 10 7 58 1 13 190 8 5 346 18 14 561 11 6 973 2 10 818 13 4 818 15 8 117 18 1 748 13 18 294 1 12 835 19 11 233 4 7 331 9 17 728 12 9 731 16 3 344 3 15 54 7 17 203 10 16 253 4 16 263 16 4 714 3 9 340 9 8 333 14 8 56 7 5 593 5 16 982 18 6 351",
        "output": "865\n17\n2232\n11\n19511"
      },
      {
        "input": "13 75 6 11 9 9 999 11 9 862 8 8 509 2 2 387 8 2 239 6 9 793 5 13 467 11 13 791 5 6 346 3 9 640 4 13 379 5 2 813 2 5 404 6 9 448 9 3 879 8 7 273 9 8 434 8 12 796 9 7 77 9 6 375 8 11 959 2 10 224 6 1 664 11 1 612 2 13 151 3 8 960 9 6 556 5 13 99 5 9 398 9 12 921 6 7 574 4 1 912 12 4 481 5 10 525 4 6 360 2 5 752 5 8 482 1 4 122 12 3 584 5 11 733 1 5 720 13 3 876 11 1 522 3 8 381 1 3 204 7 10 789 7 9 672 13 2 35 10 4 748 9 11 787 4 8 824 6 9 116 10 12 970 12 3 401 8 9 469 3 4 10 1 12 221 11 12 947 8 11 379 12 7 419 12 10 198 3 5 702 1 7 287 7 2 451 9 6 250 10 12 509 11 13 219 9 5 692 7 4 822 2 13 860 1 2 965 11 10 28 9 1 845 6 11 623 4 3 64",
        "output": "628\n13\n895\n12\n7690"
      },
      {
        "input": "7 53 1 2 2 1 431 2 4 78 2 1 390 3 1 434 5 7 324 7 1 187 5 6 52 7 4 514 4 2 383 1 5 804 1 3 687 1 6 970 4 5 876 2 5 212 5 4 234 2 7 728 1 5 592 3 2 935 2 6 753 3 5 560 3 6 198 1 1 569 4 5 313 3 1 436 7 2 618 2 2 191 5 4 261 7 1 722 4 3 400 7 3 468 6 7 513 7 6 765 4 5 93 5 5 324 1 5 9 5 4 553 7 6 916 7 3 403 7 4 874 4 4 659 5 6 81 2 1 630 7 7 526 1 3 93 7 3 281 1 2 367 7 7 51 7 1 853 7 1 894 4 1 597 7 3 949 7 4 143 4 7 670",
        "output": "372\n7\n372\n2\n1151"
      },
      {
        "input": "12 85 5 9 1 10 773 9 9 283 6 12 104 11 1 668 11 12 800 4 9 64 5 1 30 10 3 309 10 2 487 6 6 881 12 3 485 1 6 337 11 8 117 11 12 658 1 8 33 9 11 139 8 11 790 5 8 375 6 8 694 1 7 422 7 6 246 10 8 413 2 1 56 2 11 777 8 1 738 1 10 718 1 5 788 6 10 141 9 4 85 2 5 776 4 3 781 7 9 808 4 4 675 1 10 559 2 7 511 4 6 501 4 11 744 11 8 509 11 5 623 5 11 136 1 11 225 7 7 968 3 10 927 3 11 861 4 4 809 5 11 451 3 9 541 5 11 657 7 4 68 9 12 802 10 10 853 3 9 87 12 9 726 12 11 26 8 5 297 5 3 739 7 10 908 9 11 718 9 11 543 11 12 769 10 3 825 12 4 866 2 7 586 2 5 262 7 9 713 5 11 466 6 9 318 1 12 885 9 3 952 1 7 115 9 6 408 9 3 818 4 5 955 11 12 143 3 8 282 12 5 522 12 7 412 7 2 636 9 9 746 4 7 687 10 6 882 2 5 774 10 12 924 8 11 199 5 5 286",
        "output": "297\n12\n796\n2\n3658"
      },
      {
        "input": "18 48 7 14 16 18 76 9 9 333 18 4 365 14 17 677 1 14 769 6 2 507 11 14 22 17 3 372 1 15 810 11 6 802 18 11 890 18 1 994 14 7 27 16 7 838 16 10 44 15 2 779 4 7 848 9 13 723 14 8 623 12 5 19 13 17 566 5 12 157 15 10 378 3 16 319 2 7 823 2 8 369 17 9 526 10 17 466 17 10 585 17 2 978 10 12 473 13 15 680 8 5 464 11 10 404 11 7 278 11 10 709 4 17 214 14 16 252 6 2 753 2 12 710 18 10 889 6 11 436 16 4 702 17 15 126 16 4 628 12 10 962 6 2 346 16 1 193",
        "output": "-1\n1\n0\n7\n0"
      },
      {
        "input": "14 53 11 7 3 8 696 2 2 653 6 7 597 12 11 665 4 8 418 4 4 588 7 9 278 8 7 250 8 2 884 1 12 687 14 2 637 1 5 559 8 5 579 10 5 404 6 14 6 14 11 187 2 11 346 5 6 774 10 9 310 14 14 794 7 7 830 6 11 633 2 2 120 3 10 408 13 7 249 12 7 481 4 9 32 5 11 634 4 3 729 10 2 227 7 3 203 6 5 547 5 13 569 10 14 762 6 7 547 13 10 983 1 1 149 2 14 778 3 9 326 7 2 394 2 7 546 13 3 360 6 11 327 4 10 641 12 12 403 12 9 983 9 12 659 5 12 935 11 6 444 9 6 19 3 5 997 12 7 776 5 10 161",
        "output": "1001\n12\n1941\n12\n13099"
      },
      {
        "input": "20 33 4 7 9 12 557 4 16 848 6 19 896 11 18 872 5 15 274 19 20 503 4 20 535 11 6 216 8 3 451 18 11 68 3 18 562 1 3 845 15 18 598 18 13 171 8 9 68 1 5 930 12 11 254 9 2 513 6 7 857 15 13 571 1 6 679 17 15 561 1 18 549 20 9 165 5 15 374 6 11 487 1 13 149 7 3 59 1 15 165 6 2 783 6 12 420 4 3 937 11 17 610",
        "output": "2614\n15\n2712\n15\n22147"
      },
      {
        "input": "7 86 5 6 6 5 179 5 7 841 1 5 768 2 1 313 7 2 933 1 6 562 5 7 877 1 2 454 2 5 937 6 1 851 5 2 123 4 1 545 2 7 667 5 3 734 6 7 309 1 6 69 1 2 304 7 3 241 7 6 951 2 3 358 3 2 82 7 3 127 6 2 237 6 2 528 2 2 95 2 4 629 3 7 548 5 7 351 5 3 674 5 1 877 7 5 943 7 3 776 3 2 96 5 2 733 1 4 330 3 6 270 5 6 939 3 4 688 6 1 409 6 3 877 2 1 505 2 6 475 7 5 528 4 1 418 2 5 150 2 3 96 2 7 556 4 1 975 5 3 788 5 4 853 5 2 624 1 3 634 4 1 17 6 2 925 4 4 185 6 7 351 6 6 920 3 2 452 2 2 57 1 1 824 1 1 701 1 4 15 2 6 926 3 7 3 6 1 172 4 2 353 7 7 379 2 2 555 1 1 626 3 5 870 3 7 692 4 2 604 5 6 514 6 5 122 7 6 118 3 4 619 5 3 640 6 5 714 7 4 428 6 6 626 7 5 760 2 2 193 6 1 298 5 2 687 1 7 119 1 5 899",
        "output": "360\n7\n466\n4\n1866"
      },
      {
        "input": "4 11 4 2 2 2 697 3 4 686 1 4 974 2 2 255 4 1 758 4 3 243 1 1 226 1 1 888 1 2 628 4 4 462 1 1 268",
        "output": "1396\n4\n1396\n2\n2407"
      },
      {
        "input": "5 94 4 4 5 1 607 2 2 110 1 2 63 2 5 413 1 1 354 2 4 370 3 1 145 5 3 981 2 2 307 3 4 383 1 2 833 3 1 970 3 2 201 1 1 113 3 2 379 4 4 202 1 1 301 2 1 890 2 5 25 3 2 496 2 1 973 2 4 840 3 4 273 4 2 49 2 2 683 5 5 422 3 3 550 3 2 271 4 2 734 4 2 600 1 4 988 4 2 32 4 5 527 3 5 307 4 3 576 2 2 272 4 5 675 1 1 962 5 2 44 3 4 617 3 3 527 4 5 137 4 3 806 4 5 369 4 1 718 4 4 764 4 5 145 1 3 355 4 3 869 2 5 96 4 5 618 2 5 931 1 5 86 1 5 311 2 4 692 5 4 613 1 3 551 5 2 191 2 3 451 1 3 310 2 3 19 1 1 220 4 4 147 1 5 729 4 2 367 5 5 736 1 4 1000 1 3 594 5 5 813 5 2 33 3 5 367 3 3 181 1 3 419 2 4 594 4 5 723 3 4 679 4 5 156 2 5 223 1 1 536 5 1 307 5 5 429 4 4 869 4 5 707 3 3 173 2 4 144 1 3 823 1 3 879 2 3 922 5 4 91 2 2 817 1 3 152 3 2 972 3 4 297 1 2 495",
        "output": "0\n5\n211\n1\n376"
      },
      {
        "input": "20 74 2 20 5 9 22 20 3 403 10 10 486 2 17 2 2 12 736 20 11 451 17 1 738 14 6 555 14 10 478 20 7 497 5 20 194 13 20 497 13 17 278 9 14 586 19 7 648 6 15 79 20 3 827 10 17 648 18 6 27 2 8 353 10 4 249 19 10 377 2 6 820 4 13 444 3 10 29 16 19 97 11 14 440 3 12 579 19 15 753 6 19 362 13 15 348 18 17 402 11 18 555 3 10 770 9 15 635 14 10 205 6 7 566 9 1 876 14 16 834 1 17 185 16 6 255 12 3 452 12 5 859 6 13 560 13 8 353 2 16 158 12 14 788 1 10 544 14 8 176 1 12 487 16 8 744 6 1 605 10 10 192 16 12 698 18 14 396 2 4 993 1 18 813 7 11 531 18 4 938 16 17 842 19 9 44 19 9 350 2 2 32 12 20 643 5 6 696 3 10 56 8 16 929 10 19 456 14 1 389 3 3 756 19 7 570 3 12 814 6 14 552 11 19 958",
        "output": "1389\n20\n1605\n5\n14945"
      },
      {
        "input": "15 84 2 12 2 5 329 9 15 328 1 1 41 13 2 399 2 10 508 6 9 428 3 6 51 3 12 111 9 10 541 12 11 761 4 13 627 1 14 348 8 11 579 15 4 347 10 8 45 6 10 604 10 12 191 15 13 524 6 14 187 12 3 42 4 7 295 12 12 970 13 13 819 2 12 955 13 1 357 7 3 776 15 1 728 2 1 569 11 9 192 10 7 642 12 15 726 5 6 450 10 2 289 7 1 933 4 2 706 10 10 434 5 8 125 11 8 596 13 11 238 2 8 483 1 13 833 2 15 691 3 8 8 13 12 835 3 4 440 10 13 134 10 2 555 9 9 37 12 14 223 5 10 978 6 6 388 11 12 757 4 9 896 10 10 745 6 14 902 15 9 143 8 2 913 7 9 209 14 1 205 13 4 752 3 6 813 2 12 166 3 6 109 13 15 523 12 3 833 3 10 394 8 2 834 4 5 44 12 1 975 2 9 211 7 12 25 13 13 111 15 13 61 8 3 28 3 8 93 1 8 465 13 8 238 7 11 209 7 9 74 6 5 365 12 1 975 11 2 647 3 2 485 13 11 415",
        "output": "171\n15\n963\n7\n6535"
      },
      {
        "input": "4 57 2 3 3 1 270 3 1 353 3 4 54 3 1 640 2 3 289 1 2 149 1 2 392 2 3 424 2 1 946 1 4 634 3 3 920 2 1 949 4 4 712 4 3 332 4 2 146 2 1 669 3 3 324 4 4 765 4 4 856 2 1 491 3 2 372 3 2 11 3 3 952 3 4 732 1 1 690 4 1 481 2 1 525 4 3 394 4 4 109 4 2 219 4 2 691 1 4 611 4 4 598 2 3 958 1 4 95 2 1 75 1 4 42 1 2 629 1 1 555 4 1 772 3 1 646 4 3 188 1 4 653 1 4 140 3 1 581 4 4 735 4 1 816 3 3 414 4 2 132 3 3 443 2 4 73 2 1 638 2 3 77 4 3 50 3 2 611 4 2 576 2 4 374",
        "output": "82\n4\n82\n3\n240"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 5 1 4 1 2 10 1 3 2 3 2 2 2 4 3 1 4",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "matrix",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-coin-optimization-1",
    "topic": "coin-optimization",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "校園代幣兌換最佳化",
      "en": "Campus token exchange"
    },
    "description": {
      "zh": "規劃員需要使用三種固定規格的代幣，恰好湊出目標整數數量 n。每種規格的單位量為1、4、7，供應量不限，可以使用任意非負整數個。必須恰好達到n，不允許多餘或不足，目標是讓總件數最少，而非優先使用最大規格。\n\n若存在多種最少件數方案，計算所有最佳方案數。方案以三種規格各自使用的件數組合區分，不以放置順序區分，因此先放A後放B與先放B後放A是同一方案。另外統計0至n之間所有能恰好湊成的整數目標數及不可湊成的目標數，包含0這個目標。\n\nn=0時最少件數0，空組合算唯一方案。若n無解，最少件數−1、方案數0。某些規格不含1，即使供應量不限仍可能有不可達目標。不能重複計數排列順序，不要求輸出具體件數組合。可達性與最佳件數是不同概念；所有可達目標都計入，不只統計使用最少件數的目標。",
      "en": "Use unlimited items of sizes 1,4,7 to reach exactly n with minimum count. Count optimal unordered multisets; also count reachable and unreachable totals 0..n. Zero has one empty solution. Unreachable target gives -1,0. Do not count orderings separately."
    },
    "variables": {
      "zh": "n目標，c_1=1、c_2=4、c_3=7；x_j各規格件數；D_v最少件數、W_v最佳方案數、R可達目標數。",
      "en": "n target,c_j sizes,x_j counts,D_v minimum,W_v optimal count,R reachable totals."
    },
    "definition": {
      "zh": "合法須Σc_jx_j=n且x_j≥0為整數；最小化Σx_j。D_0=0、W_0=1，其餘初值∞,0。逐規格完全背包更新最小件數及同值方案數；R=Σ[D_v有限]。",
      "en": "Minimize sum x_j subject to sum c_j*x_j=n. Process denominations one at a time, ascending totals; improve minimum or add tied counts."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤300。",
      "en": "One integer n 0..300."
    },
    "output": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "outputFields": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 5、3、21、0。",
      "en": "Example 1 gives 5, 3, 21, 0 in the stated order."
    },
    "hint": {
      "zh": "外層枚舉規格，內層由小至大更新目標。",
      "en": "Outer loop denominations, inner loop ascending totals."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nsize = n + 1\nbest[size]:Int = []\nways[size]:Int = []\ncoins = [1, 4, 7]\nfor i in 0..n\n    best[i] = 1000000000\n    ways[i] = 0\nbest[0] = 0\nways[0] = 1\nfor coin in coins\n    i = coin\n    while i <= n\n        if best[i - coin] < 1000000000\n            candidate = best[i - coin] + 1\n            if candidate < best[i]\n                best[i] = candidate\n                ways[i] = ways[i - coin]\n            else if candidate == best[i]\n                ways[i] += ways[i - coin]\n        i += 1\ncount = 0\nfor i in 0..n\n    if best[i] < 1000000000\n        count += 1\nanswer = best[n]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay ways[n]\nsay count\nsay n + 1 - count",
    "cases": [
      {
        "input": "20",
        "output": "5\n3\n21\n0"
      },
      {
        "input": "0",
        "output": "0\n1\n1\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n2\n0"
      },
      {
        "input": "2",
        "output": "2\n1\n3\n0"
      },
      {
        "input": "3",
        "output": "3\n1\n4\n0"
      },
      {
        "input": "4",
        "output": "1\n1\n5\n0"
      },
      {
        "input": "5",
        "output": "2\n1\n6\n0"
      },
      {
        "input": "300",
        "output": "45\n3\n301\n0"
      },
      {
        "input": "229",
        "output": "34\n2\n230\n0"
      },
      {
        "input": "124",
        "output": "19\n2\n125\n0"
      },
      {
        "input": "72",
        "output": "12\n3\n73\n0"
      },
      {
        "input": "264",
        "output": "39\n2\n265\n0"
      },
      {
        "input": "281",
        "output": "41\n2\n282\n0"
      },
      {
        "input": "50",
        "output": "8\n2\n51\n0"
      },
      {
        "input": "269",
        "output": "41\n4\n270\n0"
      },
      {
        "input": "204",
        "output": "30\n2\n205\n0"
      },
      {
        "input": "151",
        "output": "22\n1\n152\n0"
      },
      {
        "input": "297",
        "output": "45\n4\n298\n0"
      },
      {
        "input": "24",
        "output": "6\n4\n25\n0"
      },
      {
        "input": "113",
        "output": "17\n2\n114\n0"
      },
      {
        "input": "225",
        "output": "33\n2\n226\n0"
      },
      {
        "input": "160",
        "output": "25\n3\n161\n0"
      },
      {
        "input": "282",
        "output": "42\n3\n283\n0"
      },
      {
        "input": "159",
        "output": "24\n2\n160\n0"
      },
      {
        "input": "89",
        "output": "14\n2\n90\n0"
      },
      {
        "input": "193",
        "output": "28\n1\n194\n0"
      },
      {
        "input": "138",
        "output": "21\n2\n139\n0"
      },
      {
        "input": "149",
        "output": "23\n3\n150\n0"
      },
      {
        "input": "73",
        "output": "13\n4\n74\n0"
      },
      {
        "input": "257",
        "output": "38\n2\n258\n0"
      },
      {
        "input": "68",
        "output": "11\n2\n69\n0"
      },
      {
        "input": "143",
        "output": "23\n4\n144\n0"
      },
      {
        "input": "13",
        "output": "4\n2\n14\n0"
      },
      {
        "input": "213",
        "output": "33\n4\n214\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-coin-optimization-2",
    "topic": "coin-optimization",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "超商點數兌換組合",
      "en": "Store reward point combinations"
    },
    "description": {
      "zh": "規劃員需要使用三種固定規格的點數兌換券，恰好湊出目標整數數量 n。每種規格的單位量為3、5、9，供應量不限，可以使用任意非負整數個。必須恰好達到n，不允許多餘或不足，目標是讓總件數最少，而非優先使用最大規格。\n\n若存在多種最少件數方案，計算所有最佳方案數。方案以三種規格各自使用的件數組合區分，不以放置順序區分，因此先放A後放B與先放B後放A是同一方案。另外統計0至n之間所有能恰好湊成的整數目標數及不可湊成的目標數，包含0這個目標。\n\nn=0時最少件數0，空組合算唯一方案。若n無解，最少件數−1、方案數0。某些規格不含1，即使供應量不限仍可能有不可達目標。不能重複計數排列順序，不要求輸出具體件數組合。可達性與最佳件數是不同概念；所有可達目標都計入，不只統計使用最少件數的目標。",
      "en": "Use unlimited items of sizes 3,5,9 to reach exactly n with minimum count. Count optimal unordered multisets; also count reachable and unreachable totals 0..n. Zero has one empty solution. Unreachable target gives -1,0. Do not count orderings separately."
    },
    "variables": {
      "zh": "n目標，c_1=3、c_2=5、c_3=9；x_j各規格件數；D_v最少件數、W_v最佳方案數、R可達目標數。",
      "en": "n target,c_j sizes,x_j counts,D_v minimum,W_v optimal count,R reachable totals."
    },
    "definition": {
      "zh": "合法須Σc_jx_j=n且x_j≥0為整數；最小化Σx_j。D_0=0、W_0=1，其餘初值∞,0。逐規格完全背包更新最小件數及同值方案數；R=Σ[D_v有限]。",
      "en": "Minimize sum x_j subject to sum c_j*x_j=n. Process denominations one at a time, ascending totals; improve minimum or add tied counts."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤300。",
      "en": "One integer n 0..300."
    },
    "output": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "outputFields": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 4、2、17、4。",
      "en": "Example 1 gives 4, 2, 17, 4 in the stated order."
    },
    "hint": {
      "zh": "外層枚舉規格，內層由小至大更新目標。",
      "en": "Outer loop denominations, inner loop ascending totals."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nsize = n + 1\nbest[size]:Int = []\nways[size]:Int = []\ncoins = [3, 5, 9]\nfor i in 0..n\n    best[i] = 1000000000\n    ways[i] = 0\nbest[0] = 0\nways[0] = 1\nfor coin in coins\n    i = coin\n    while i <= n\n        if best[i - coin] < 1000000000\n            candidate = best[i - coin] + 1\n            if candidate < best[i]\n                best[i] = candidate\n                ways[i] = ways[i - coin]\n            else if candidate == best[i]\n                ways[i] += ways[i - coin]\n        i += 1\ncount = 0\nfor i in 0..n\n    if best[i] < 1000000000\n        count += 1\nanswer = best[n]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay ways[n]\nsay count\nsay n + 1 - count",
    "cases": [
      {
        "input": "20",
        "output": "4\n2\n17\n4"
      },
      {
        "input": "0",
        "output": "0\n1\n1\n0"
      },
      {
        "input": "1",
        "output": "-1\n0\n1\n1"
      },
      {
        "input": "2",
        "output": "-1\n0\n1\n2"
      },
      {
        "input": "3",
        "output": "1\n1\n2\n2"
      },
      {
        "input": "4",
        "output": "-1\n0\n2\n3"
      },
      {
        "input": "5",
        "output": "1\n1\n3\n3"
      },
      {
        "input": "300",
        "output": "34\n1\n297\n4"
      },
      {
        "input": "36",
        "output": "4\n1\n33\n4"
      },
      {
        "input": "95",
        "output": "11\n1\n92\n4"
      },
      {
        "input": "285",
        "output": "33\n2\n282\n4"
      },
      {
        "input": "297",
        "output": "33\n1\n294\n4"
      },
      {
        "input": "164",
        "output": "20\n2\n161\n4"
      },
      {
        "input": "80",
        "output": "10\n1\n77\n4"
      },
      {
        "input": "170",
        "output": "20\n1\n167\n4"
      },
      {
        "input": "272",
        "output": "32\n2\n269\n4"
      },
      {
        "input": "203",
        "output": "23\n1\n200\n4"
      },
      {
        "input": "78",
        "output": "10\n2\n75\n4"
      },
      {
        "input": "148",
        "output": "18\n1\n145\n4"
      },
      {
        "input": "13",
        "output": "3\n1\n10\n4"
      },
      {
        "input": "112",
        "output": "14\n1\n109\n4"
      },
      {
        "input": "271",
        "output": "31\n1\n268\n4"
      },
      {
        "input": "104",
        "output": "12\n1\n101\n4"
      },
      {
        "input": "159",
        "output": "19\n2\n156\n4"
      },
      {
        "input": "126",
        "output": "14\n1\n123\n4"
      },
      {
        "input": "214",
        "output": "26\n2\n211\n4"
      },
      {
        "input": "289",
        "output": "33\n1\n286\n4"
      },
      {
        "input": "14",
        "output": "2\n1\n11\n4"
      },
      {
        "input": "124",
        "output": "16\n2\n121\n4"
      },
      {
        "input": "221",
        "output": "25\n1\n218\n4"
      },
      {
        "input": "99",
        "output": "11\n1\n96\n4"
      },
      {
        "input": "268",
        "output": "32\n2\n265\n4"
      },
      {
        "input": "45",
        "output": "5\n1\n42\n4"
      },
      {
        "input": "147",
        "output": "17\n1\n144\n4"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-coin-optimization-3",
    "topic": "coin-optimization",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "充電模組額度組合",
      "en": "Charging credit modules"
    },
    "description": {
      "zh": "規劃員需要使用三種固定規格的額度模組，恰好湊出目標整數數量 n。每種規格的單位量為2、6、11，供應量不限，可以使用任意非負整數個。必須恰好達到n，不允許多餘或不足，目標是讓總件數最少，而非優先使用最大規格。\n\n若存在多種最少件數方案，計算所有最佳方案數。方案以三種規格各自使用的件數組合區分，不以放置順序區分，因此先放A後放B與先放B後放A是同一方案。另外統計0至n之間所有能恰好湊成的整數目標數及不可湊成的目標數，包含0這個目標。\n\nn=0時最少件數0，空組合算唯一方案。若n無解，最少件數−1、方案數0。某些規格不含1，即使供應量不限仍可能有不可達目標。不能重複計數排列順序，不要求輸出具體件數組合。可達性與最佳件數是不同概念；所有可達目標都計入，不只統計使用最少件數的目標。",
      "en": "Use unlimited items of sizes 2,6,11 to reach exactly n with minimum count. Count optimal unordered multisets; also count reachable and unreachable totals 0..n. Zero has one empty solution. Unreachable target gives -1,0. Do not count orderings separately."
    },
    "variables": {
      "zh": "n目標，c_1=2、c_2=6、c_3=11；x_j各規格件數；D_v最少件數、W_v最佳方案數、R可達目標數。",
      "en": "n target,c_j sizes,x_j counts,D_v minimum,W_v optimal count,R reachable totals."
    },
    "definition": {
      "zh": "合法須Σc_jx_j=n且x_j≥0為整數；最小化Σx_j。D_0=0、W_0=1，其餘初值∞,0。逐規格完全背包更新最小件數及同值方案數；R=Σ[D_v有限]。",
      "en": "Minimize sum x_j subject to sum c_j*x_j=n. Process denominations one at a time, ascending totals; improve minimum or add tied counts."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤300。",
      "en": "One integer n 0..300."
    },
    "output": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "outputFields": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 4、1、16、5。",
      "en": "Example 1 gives 4, 1, 16, 5 in the stated order."
    },
    "hint": {
      "zh": "外層枚舉規格，內層由小至大更新目標。",
      "en": "Outer loop denominations, inner loop ascending totals."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nsize = n + 1\nbest[size]:Int = []\nways[size]:Int = []\ncoins = [2, 6, 11]\nfor i in 0..n\n    best[i] = 1000000000\n    ways[i] = 0\nbest[0] = 0\nways[0] = 1\nfor coin in coins\n    i = coin\n    while i <= n\n        if best[i - coin] < 1000000000\n            candidate = best[i - coin] + 1\n            if candidate < best[i]\n                best[i] = candidate\n                ways[i] = ways[i - coin]\n            else if candidate == best[i]\n                ways[i] += ways[i - coin]\n        i += 1\ncount = 0\nfor i in 0..n\n    if best[i] < 1000000000\n        count += 1\nanswer = best[n]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay ways[n]\nsay count\nsay n + 1 - count",
    "cases": [
      {
        "input": "20",
        "output": "4\n1\n16\n5"
      },
      {
        "input": "0",
        "output": "0\n1\n1\n0"
      },
      {
        "input": "1",
        "output": "-1\n0\n1\n1"
      },
      {
        "input": "2",
        "output": "1\n1\n2\n1"
      },
      {
        "input": "3",
        "output": "-1\n0\n2\n2"
      },
      {
        "input": "4",
        "output": "2\n1\n3\n2"
      },
      {
        "input": "5",
        "output": "-1\n0\n3\n3"
      },
      {
        "input": "300",
        "output": "29\n1\n296\n5"
      },
      {
        "input": "209",
        "output": "19\n1\n205\n5"
      },
      {
        "input": "230",
        "output": "23\n1\n226\n5"
      },
      {
        "input": "279",
        "output": "27\n1\n275\n5"
      },
      {
        "input": "96",
        "output": "10\n1\n92\n5"
      },
      {
        "input": "6",
        "output": "1\n1\n4\n3"
      },
      {
        "input": "199",
        "output": "19\n1\n195\n5"
      },
      {
        "input": "194",
        "output": "19\n1\n190\n5"
      },
      {
        "input": "60",
        "output": "8\n1\n56\n5"
      },
      {
        "input": "278",
        "output": "27\n1\n274\n5"
      },
      {
        "input": "151",
        "output": "15\n1\n147\n5"
      },
      {
        "input": "286",
        "output": "26\n1\n282\n5"
      },
      {
        "input": "123",
        "output": "12\n1\n119\n5"
      },
      {
        "input": "147",
        "output": "15\n1\n143\n5"
      },
      {
        "input": "245",
        "output": "24\n1\n241\n5"
      },
      {
        "input": "102",
        "output": "11\n1\n98\n5"
      },
      {
        "input": "81",
        "output": "9\n1\n77\n5"
      },
      {
        "input": "146",
        "output": "15\n1\n142\n5"
      },
      {
        "input": "113",
        "output": "12\n1\n109\n5"
      },
      {
        "input": "285",
        "output": "28\n1\n281\n5"
      },
      {
        "input": "14",
        "output": "3\n1\n10\n5"
      },
      {
        "input": "262",
        "output": "26\n1\n258\n5"
      },
      {
        "input": "17",
        "output": "2\n1\n13\n5"
      },
      {
        "input": "11",
        "output": "1\n1\n7\n5"
      },
      {
        "input": "255",
        "output": "24\n1\n251\n5"
      },
      {
        "input": "122",
        "output": "12\n1\n118\n5"
      },
      {
        "input": "172",
        "output": "17\n1\n168\n5"
      },
      {
        "input": "53",
        "output": "7\n1\n49\n5"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-coin-optimization-4",
    "topic": "coin-optimization",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "實驗樣品定量配置",
      "en": "Lab sample allocation"
    },
    "description": {
      "zh": "規劃員需要使用三種固定規格的標準樣品，恰好湊出目標整數數量 n。每種規格的單位量為4、6、10，供應量不限，可以使用任意非負整數個。必須恰好達到n，不允許多餘或不足，目標是讓總件數最少，而非優先使用最大規格。\n\n若存在多種最少件數方案，計算所有最佳方案數。方案以三種規格各自使用的件數組合區分，不以放置順序區分，因此先放A後放B與先放B後放A是同一方案。另外統計0至n之間所有能恰好湊成的整數目標數及不可湊成的目標數，包含0這個目標。\n\nn=0時最少件數0，空組合算唯一方案。若n無解，最少件數−1、方案數0。某些規格不含1，即使供應量不限仍可能有不可達目標。不能重複計數排列順序，不要求輸出具體件數組合。可達性與最佳件數是不同概念；所有可達目標都計入，不只統計使用最少件數的目標。",
      "en": "Use unlimited items of sizes 4,6,10 to reach exactly n with minimum count. Count optimal unordered multisets; also count reachable and unreachable totals 0..n. Zero has one empty solution. Unreachable target gives -1,0. Do not count orderings separately."
    },
    "variables": {
      "zh": "n目標，c_1=4、c_2=6、c_3=10；x_j各規格件數；D_v最少件數、W_v最佳方案數、R可達目標數。",
      "en": "n target,c_j sizes,x_j counts,D_v minimum,W_v optimal count,R reachable totals."
    },
    "definition": {
      "zh": "合法須Σc_jx_j=n且x_j≥0為整數；最小化Σx_j。D_0=0、W_0=1，其餘初值∞,0。逐規格完全背包更新最小件數及同值方案數；R=Σ[D_v有限]。",
      "en": "Minimize sum x_j subject to sum c_j*x_j=n. Process denominations one at a time, ascending totals; improve minimum or add tied counts."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤300。",
      "en": "One integer n 0..300."
    },
    "output": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "outputFields": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、1、10、11。",
      "en": "Example 1 gives 2, 1, 10, 11 in the stated order."
    },
    "hint": {
      "zh": "外層枚舉規格，內層由小至大更新目標。",
      "en": "Outer loop denominations, inner loop ascending totals."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nsize = n + 1\nbest[size]:Int = []\nways[size]:Int = []\ncoins = [4, 6, 10]\nfor i in 0..n\n    best[i] = 1000000000\n    ways[i] = 0\nbest[0] = 0\nways[0] = 1\nfor coin in coins\n    i = coin\n    while i <= n\n        if best[i - coin] < 1000000000\n            candidate = best[i - coin] + 1\n            if candidate < best[i]\n                best[i] = candidate\n                ways[i] = ways[i - coin]\n            else if candidate == best[i]\n                ways[i] += ways[i - coin]\n        i += 1\ncount = 0\nfor i in 0..n\n    if best[i] < 1000000000\n        count += 1\nanswer = best[n]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay ways[n]\nsay count\nsay n + 1 - count",
    "cases": [
      {
        "input": "20",
        "output": "2\n1\n10\n11"
      },
      {
        "input": "0",
        "output": "0\n1\n1\n0"
      },
      {
        "input": "1",
        "output": "-1\n0\n1\n1"
      },
      {
        "input": "2",
        "output": "-1\n0\n1\n2"
      },
      {
        "input": "3",
        "output": "-1\n0\n1\n3"
      },
      {
        "input": "4",
        "output": "1\n1\n2\n3"
      },
      {
        "input": "5",
        "output": "-1\n0\n2\n4"
      },
      {
        "input": "300",
        "output": "30\n1\n150\n151"
      },
      {
        "input": "132",
        "output": "14\n1\n66\n67"
      },
      {
        "input": "137",
        "output": "-1\n0\n68\n70"
      },
      {
        "input": "210",
        "output": "21\n1\n105\n106"
      },
      {
        "input": "202",
        "output": "21\n1\n101\n102"
      },
      {
        "input": "250",
        "output": "25\n1\n125\n126"
      },
      {
        "input": "9",
        "output": "-1\n0\n4\n6"
      },
      {
        "input": "182",
        "output": "19\n1\n91\n92"
      },
      {
        "input": "197",
        "output": "-1\n0\n98\n100"
      },
      {
        "input": "85",
        "output": "-1\n0\n42\n44"
      },
      {
        "input": "65",
        "output": "-1\n0\n32\n34"
      },
      {
        "input": "83",
        "output": "-1\n0\n41\n43"
      },
      {
        "input": "282",
        "output": "29\n1\n141\n142"
      },
      {
        "input": "169",
        "output": "-1\n0\n84\n86"
      },
      {
        "input": "287",
        "output": "-1\n0\n143\n145"
      },
      {
        "input": "110",
        "output": "11\n1\n55\n56"
      },
      {
        "input": "14",
        "output": "2\n1\n7\n8"
      },
      {
        "input": "166",
        "output": "17\n1\n83\n84"
      },
      {
        "input": "46",
        "output": "5\n1\n23\n24"
      },
      {
        "input": "171",
        "output": "-1\n0\n85\n87"
      },
      {
        "input": "34",
        "output": "4\n1\n17\n18"
      },
      {
        "input": "200",
        "output": "20\n1\n100\n101"
      },
      {
        "input": "25",
        "output": "-1\n0\n12\n14"
      },
      {
        "input": "144",
        "output": "15\n1\n72\n73"
      },
      {
        "input": "124",
        "output": "13\n1\n62\n63"
      },
      {
        "input": "93",
        "output": "-1\n0\n46\n48"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-coin-optimization-5",
    "topic": "coin-optimization",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "運輸車次容量配置",
      "en": "Transport capacity allocation"
    },
    "description": {
      "zh": "規劃員需要使用三種固定規格的運輸單元，恰好湊出目標整數數量 n。每種規格的單位量為5、8、13，供應量不限，可以使用任意非負整數個。必須恰好達到n，不允許多餘或不足，目標是讓總件數最少，而非優先使用最大規格。\n\n若存在多種最少件數方案，計算所有最佳方案數。方案以三種規格各自使用的件數組合區分，不以放置順序區分，因此先放A後放B與先放B後放A是同一方案。另外統計0至n之間所有能恰好湊成的整數目標數及不可湊成的目標數，包含0這個目標。\n\nn=0時最少件數0，空組合算唯一方案。若n無解，最少件數−1、方案數0。某些規格不含1，即使供應量不限仍可能有不可達目標。不能重複計數排列順序，不要求輸出具體件數組合。可達性與最佳件數是不同概念；所有可達目標都計入，不只統計使用最少件數的目標。",
      "en": "Use unlimited items of sizes 5,8,13 to reach exactly n with minimum count. Count optimal unordered multisets; also count reachable and unreachable totals 0..n. Zero has one empty solution. Unreachable target gives -1,0. Do not count orderings separately."
    },
    "variables": {
      "zh": "n目標，c_1=5、c_2=8、c_3=13；x_j各規格件數；D_v最少件數、W_v最佳方案數、R可達目標數。",
      "en": "n target,c_j sizes,x_j counts,D_v minimum,W_v optimal count,R reachable totals."
    },
    "definition": {
      "zh": "合法須Σc_jx_j=n且x_j≥0為整數；最小化Σx_j。D_0=0、W_0=1，其餘初值∞,0。逐規格完全背包更新最小件數及同值方案數；R=Σ[D_v有限]。",
      "en": "Minimize sum x_j subject to sum c_j*x_j=n. Process denominations one at a time, ascending totals; improve minimum or add tied counts."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤300。",
      "en": "One integer n 0..300."
    },
    "output": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "outputFields": {
      "zh": "四行 D_n（無解−1）、W_n、R、n+1−R。",
      "en": "Four lines D_n or -1,W_n,R,n+1-R."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 4、1、9、12。",
      "en": "Example 1 gives 4, 1, 9, 12 in the stated order."
    },
    "hint": {
      "zh": "外層枚舉規格，內層由小至大更新目標。",
      "en": "Outer loop denominations, inner loop ascending totals."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nsize = n + 1\nbest[size]:Int = []\nways[size]:Int = []\ncoins = [5, 8, 13]\nfor i in 0..n\n    best[i] = 1000000000\n    ways[i] = 0\nbest[0] = 0\nways[0] = 1\nfor coin in coins\n    i = coin\n    while i <= n\n        if best[i - coin] < 1000000000\n            candidate = best[i - coin] + 1\n            if candidate < best[i]\n                best[i] = candidate\n                ways[i] = ways[i - coin]\n            else if candidate == best[i]\n                ways[i] += ways[i - coin]\n        i += 1\ncount = 0\nfor i in 0..n\n    if best[i] < 1000000000\n        count += 1\nanswer = best[n]\nif answer == 1000000000\n    answer = -1\nsay answer\nsay ways[n]\nsay count\nsay n + 1 - count",
    "cases": [
      {
        "input": "20",
        "output": "4\n1\n9\n12"
      },
      {
        "input": "0",
        "output": "0\n1\n1\n0"
      },
      {
        "input": "1",
        "output": "-1\n0\n1\n1"
      },
      {
        "input": "2",
        "output": "-1\n0\n1\n2"
      },
      {
        "input": "3",
        "output": "-1\n0\n1\n3"
      },
      {
        "input": "4",
        "output": "-1\n0\n1\n4"
      },
      {
        "input": "5",
        "output": "1\n1\n2\n4"
      },
      {
        "input": "300",
        "output": "25\n1\n287\n14"
      },
      {
        "input": "54",
        "output": "6\n1\n41\n14"
      },
      {
        "input": "72",
        "output": "8\n1\n59\n14"
      },
      {
        "input": "147",
        "output": "14\n1\n134\n14"
      },
      {
        "input": "80",
        "output": "8\n1\n67\n14"
      },
      {
        "input": "164",
        "output": "13\n1\n151\n14"
      },
      {
        "input": "128",
        "output": "11\n1\n115\n14"
      },
      {
        "input": "86",
        "output": "7\n1\n73\n14"
      },
      {
        "input": "245",
        "output": "20\n1\n232\n14"
      },
      {
        "input": "191",
        "output": "17\n1\n178\n14"
      },
      {
        "input": "156",
        "output": "12\n1\n143\n14"
      },
      {
        "input": "240",
        "output": "20\n1\n227\n14"
      },
      {
        "input": "78",
        "output": "6\n1\n65\n14"
      },
      {
        "input": "174",
        "output": "14\n1\n161\n14"
      },
      {
        "input": "90",
        "output": "10\n2\n77\n14"
      },
      {
        "input": "196",
        "output": "17\n1\n183\n14"
      },
      {
        "input": "131",
        "output": "12\n1\n118\n14"
      },
      {
        "input": "162",
        "output": "14\n1\n149\n14"
      },
      {
        "input": "172",
        "output": "14\n1\n159\n14"
      },
      {
        "input": "266",
        "output": "22\n1\n253\n14"
      },
      {
        "input": "137",
        "output": "13\n1\n124\n14"
      },
      {
        "input": "200",
        "output": "16\n1\n187\n14"
      },
      {
        "input": "136",
        "output": "12\n1\n123\n14"
      },
      {
        "input": "55",
        "output": "5\n1\n42\n14"
      },
      {
        "input": "23",
        "output": "3\n1\n11\n13"
      },
      {
        "input": "89",
        "output": "8\n1\n76\n14"
      },
      {
        "input": "265",
        "output": "21\n1\n252\n14"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-greedy-bookings-1",
    "topic": "greedy-bookings",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "校園單教室活動選擇",
      "en": "Single classroom scheduling"
    },
    "description": {
      "zh": "同一資源收到n個活動預約，任何時間只允許一項工作。每項預約的起訖時間已固定，不能縮短、分割或移動。完成一項後，必須至少等待0分鐘才可開始下一項，等待時間不算工作時間。請安排最多項互不衝突的預約。\n\n所有預約以半開區間[s_i,e_i)表示，結束時間不包含在工作中。依結束時間由小至大處理，若相同則開始時間較早者優先，再相同則原編號小者優先；遇到可在目前資源可用時間開始的預約便選取。此固定選擇規則讓多個最佳方案具有一致輸出。報告選取數、純工作時間和、最後一項實際結束時間及所選原編號。\n\n第一項不需預先等待，初始可用時間0。兩區間若恰好相差0分鐘，仍可依序選取。重複區間視為不同預約，但因時間重疊通常只能取其一。保證n≥1且每項起點非負、結束大於開始，至少可安排一項。最後結束時間不加等待，且目標為最大預約數，不是最大工作時間。",
      "en": "Choose fixed intervals on one resource with at least 0 minutes cooldown. Sort by (end,start,original ID), greedily accept if start>=available. Report count, work-duration sum, last actual end, selected IDs. Initial availability0; equality allowed. Optimize count, not duration."
    },
    "variables": {
      "zh": "n預約數、s_i開始、e_i結束、g固定等待、i原編號；K選取數、W工作總時間、F最後實際結束。",
      "en": "n,s_i,e_i,g cooldown,i ID; K chosen,W duration,F final end."
    },
    "definition": {
      "zh": "相鄰被選區間須s_next≥e_prev+0；排序鍵(e_i,s_i,i)遞增。K為選取數，W=Σ(e_i−s_i)，F為最後一項的e_i。",
      "en": "Feasible successive intervals start>=previous end+0; sort by (end,start,ID), K count,W=sum durations,F final end."
    },
    "input": {
      "zh": "n，接n組 s e；1≤n≤100，0≤s<e≤1000。",
      "en": "n then n intervals; n1..100,0<=s<e<=1000."
    },
    "output": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "outputFields": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 3、25、40、4、3、5。",
      "en": "Example 1 gives 3, 25, 40, 4, 3, 5 in the stated order."
    },
    "hint": {
      "zh": "固定等待時間不影響最早結束優先排序。",
      "en": "Constant cooldown preserves earliest-finish greedy ordering."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstarts[n]:Int = []\nends[n]:Int = []\nids[n]:Int = []\nselected[n]:Int = []\nfor i in 0..(n - 1)\n    read s:Int\n    read e:Int\n    starts[i] = s\n    ends[i] = e\n    ids[i] = i + 1\nfor i in 0..(n - 1)\n    best = i\n    j = i + 1\n    while j < n\n        if ends[j] < ends[best] or (ends[j] == ends[best] and starts[j] < starts[best]) or (ends[j] == ends[best] and starts[j] == starts[best] and ids[j] < ids[best])\n            best = j\n        j += 1\n    temp = starts[i]\n    starts[i] = starts[best]\n    starts[best] = temp\n    temp = ends[i]\n    ends[i] = ends[best]\n    ends[best] = temp\n    temp = ids[i]\n    ids[i] = ids[best]\n    ids[best] = temp\navailable = 0\ncount = 0\nwork = 0\nlast = 0\nfor i in 0..(n - 1)\n    if starts[i] >= available\n        selected[count] = ids[i]\n        count += 1\n        work += ends[i] - starts[i]\n        last = ends[i]\n        available = last + 0\nsay count\nsay work\nsay last\nfor i in 0..(count - 1)\n    say selected[i]",
    "cases": [
      {
        "input": "5 0 20 5 10 10 15 0 10 30 40",
        "output": "3\n25\n40\n4\n3\n5"
      },
      {
        "input": "1 0 1",
        "output": "1\n1\n1\n1"
      },
      {
        "input": "100 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000",
        "output": "1\n1000\n1000\n1"
      },
      {
        "input": "100 0 1 9 10 18 19 27 28 36 37 45 46 54 55 63 64 72 73 81 82 90 91 99 100 108 109 117 118 126 127 135 136 144 145 153 154 162 163 171 172 180 181 189 190 198 199 207 208 216 217 225 226 234 235 243 244 252 253 261 262 270 271 279 280 288 289 297 298 306 307 315 316 324 325 333 334 342 343 351 352 360 361 369 370 378 379 387 388 396 397 405 406 414 415 423 424 432 433 441 442 450 451 459 460 468 469 477 478 486 487 495 496 504 505 513 514 522 523 531 532 540 541 549 550 558 559 567 568 576 577 585 586 594 595 603 604 612 613 621 622 630 631 639 640 648 649 657 658 666 667 675 676 684 685 693 694 702 703 711 712 720 721 729 730 738 739 747 748 756 757 765 766 774 775 783 784 792 793 801 802 810 811 819 820 828 829 837 838 846 847 855 856 864 865 873 874 882 883 891 892",
        "output": "100\n100\n892\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100"
      },
      {
        "input": "1 88 481",
        "output": "1\n393\n481\n1"
      },
      {
        "input": "78 452 909 756 807 973 978 399 476 88 772 414 808 287 666 596 992 352 997 949 956 526 631 333 702 118 160 273 715 587 882 708 785 657 663 322 866 940 943 415 664 536 620 904 905 626 859 215 431 533 823 35 434 557 953 965 969 422 556 114 730 405 636 975 981 869 904 807 993 882 909 807 879 193 197 761 889 172 741 171 281 721 908 680 976 108 742 404 928 831 958 588 755 224 912 859 914 194 677 365 367 265 915 54 910 497 963 499 679 215 793 751 763 318 429 302 887 482 962 372 815 816 999 126 940 474 830 190 685 934 969 499 953 272 525 430 465 130 855 588 745 802 863 290 350 923 962 667 714 137 902 380 883 872 999 415 548",
        "output": "16\n408\n978\n13\n37\n72\n50\n68\n21\n17\n74\n56\n71\n33\n22\n19\n10\n28\n3"
      },
      {
        "input": "98 331 850 33 557 360 585 248 703 946 975 461 534 996 999 941 998 250 755 578 614 632 978 226 255 523 804 1 270 718 970 217 476 717 821 64 289 340 667 201 713 784 950 728 884 564 973 322 584 524 839 506 823 453 648 956 999 65 861 84 847 478 772 246 497 215 941 623 809 993 999 770 940 94 312 451 577 140 434 167 952 502 760 593 965 49 374 661 986 271 920 399 970 542 843 276 474 569 814 798 862 701 782 859 901 972 985 727 733 212 332 100 941 568 858 664 822 813 913 134 290 613 652 650 908 142 553 553 847 59 200 973 976 257 917 756 906 875 923 122 200 364 622 817 855 291 716 271 919 409 881 335 429 276 767 877 972 742 986 750 899 502 669 613 953 941 981 918 942 969 997 109 767 765 968 926 968 773 972 182 615 477 598 40 266 450 460 376 717 471 916 315 486 680 961 260 960",
        "output": "12\n528\n999\n65\n12\n76\n93\n6\n10\n54\n72\n52\n84\n5\n35"
      },
      {
        "input": "58 186 1000 30 924 267 673 390 932 712 764 612 956 596 674 299 382 179 627 687 862 345 799 629 728 563 685 343 754 419 426 315 685 640 817 357 613 379 470 119 121 961 998 95 991 815 862 448 702 24 555 870 999 1 474 493 858 220 758 170 541 807 899 168 562 765 921 635 767 763 977 784 870 547 813 753 884 515 605 180 470 678 968 381 843 136 427 518 674 670 907 709 774 427 861 517 945 315 940 818 970 626 798 88 438 405 976 972 982 319 350 121 774 588 890 659 778",
        "output": "7\n286\n982\n20\n55\n15\n39\n12\n23\n54"
      },
      {
        "input": "85 733 989 287 888 775 886 600 863 648 866 618 685 827 970 351 951 548 630 173 689 696 976 175 913 466 543 42 998 374 755 848 937 24 904 719 947 757 831 546 833 743 760 966 987 44 364 373 920 904 939 293 471 517 533 9 920 161 994 270 342 383 616 526 692 51 889 727 847 842 856 52 311 406 982 274 623 869 886 308 998 147 815 677 906 514 591 284 950 712 960 802 814 104 672 205 373 790 831 495 766 423 858 871 894 38 942 190 202 343 519 906 932 686 894 862 994 879 958 38 132 687 931 862 865 897 948 227 274 689 928 304 799 884 991 721 904 981 990 122 552 888 924 416 737 49 776 46 332 796 938 280 930 950 967 514 609 858 977 217 940 100 295 880 969 817 820 291 856 228 969",
        "output": "15\n557\n990\n60\n54\n64\n26\n27\n9\n21\n46\n83\n35\n62\n39\n71\n77\n69"
      },
      {
        "input": "99 301 531 434 661 504 725 732 743 822 959 884 891 316 782 453 563 325 559 483 626 670 997 330 939 481 637 703 826 588 800 357 593 706 767 184 733 240 968 237 706 360 368 510 697 536 597 433 490 867 935 946 978 733 910 395 831 971 989 322 778 88 795 874 981 320 700 23 509 135 375 829 882 482 625 145 936 892 981 294 492 721 847 240 644 677 850 36 345 557 807 724 778 291 652 966 976 437 871 597 750 599 788 566 641 59 437 692 913 247 799 835 949 878 914 855 879 149 695 908 909 110 263 959 986 391 713 907 922 139 513 60 963 126 584 663 921 141 822 734 919 731 946 623 749 900 905 997 998 884 917 693 748 248 420 402 718 275 725 816 820 857 880 283 942 86 463 439 477 951 988 401 947 950 978 292 476 698 886 812 951 60 512 661 946 761 818 324 577 878 910 796 924 22 757 857 979 70 896",
        "output": "12\n376\n998\n61\n21\n84\n23\n4\n93\n58\n6\n73\n60\n48\n74"
      },
      {
        "input": "93 943 981 0 364 847 856 8 649 887 964 514 982 228 520 306 891 657 806 989 994 26 943 678 896 131 179 441 594 713 995 650 709 991 993 909 984 193 476 367 802 987 997 195 647 666 732 653 942 361 559 346 604 68 202 829 938 263 618 490 858 655 892 141 710 895 904 827 970 379 446 382 575 943 993 180 573 192 308 177 740 793 816 7 405 222 622 964 979 979 982 235 581 229 686 520 851 119 510 72 244 853 934 229 733 867 961 133 854 518 903 540 597 729 973 484 588 400 406 819 878 223 256 836 861 267 435 315 698 711 821 957 969 167 335 813 850 928 967 319 424 852 891 175 681 529 905 281 649 50 869 426 832 564 819 405 795 393 745 742 904 383 792 218 580 841 926 900 933 916 936 952 973 978 997 122 836 433 681 327 964 156 841 329 960 624 761",
        "output": "12\n328\n993\n13\n61\n59\n58\n16\n41\n3\n33\n85\n66\n45\n17"
      },
      {
        "input": "19 657 972 363 993 524 620 146 808 603 908 848 956 356 717 9 53 2 887 689 697 234 604 389 941 311 792 160 753 613 929 590 982 512 767 787 939 332 628",
        "output": "4\n574\n939\n8\n11\n10\n18"
      },
      {
        "input": "45 260 959 678 984 434 634 908 916 506 534 815 839 224 475 969 978 401 535 353 461 600 898 32 860 9 256 676 740 560 798 368 566 257 326 776 968 113 402 344 909 291 500 597 924 195 455 890 979 598 999 955 995 103 967 44 826 458 830 466 815 835 877 440 704 414 654 538 898 976 995 140 479 820 875 315 409 974 989 490 909 459 641 389 775 958 989 104 904 299 862",
        "output": "8\n557\n978\n13\n17\n10\n5\n14\n6\n4\n8"
      },
      {
        "input": "97 722 979 350 925 96 629 254 903 118 444 207 746 983 991 301 339 672 707 524 847 243 283 937 951 710 964 887 991 44 717 450 655 34 928 919 993 42 188 264 719 730 991 547 567 149 592 380 1000 639 655 661 805 709 928 124 886 282 817 212 549 162 630 353 407 649 896 471 996 980 995 747 756 542 945 760 810 307 871 634 810 823 989 246 661 439 849 102 726 381 739 648 718 439 978 447 760 929 971 584 977 85 119 478 739 289 438 733 845 536 922 425 484 743 916 238 251 392 961 225 560 73 929 989 994 613 870 622 849 240 292 993 995 711 814 776 861 621 855 337 968 918 929 479 597 654 823 975 981 274 646 956 964 333 603 226 896 851 894 621 851 40 111 889 962 953 966 643 702 232 788 510 934 668 712 814 983 38 796 679 863 611 754 870 975 400 890 982 990 672 923 339 494 656 898",
        "output": "17\n457\n995\n81\n58\n8\n32\n56\n22\n25\n9\n36\n38\n79\n71\n12\n76\n74\n94\n66"
      },
      {
        "input": "59 713 785 834 846 401 518 402 419 809 983 980 982 126 668 756 965 579 943 327 543 84 277 872 964 437 590 907 923 819 989 788 803 185 677 495 538 891 934 961 966 981 988 917 969 740 758 463 589 59 806 692 908 46 806 15 684 713 728 492 602 961 974 631 850 225 704 645 660 133 709 160 317 297 717 470 785 498 1000 515 622 131 299 209 643 752 964 710 809 581 889 805 933 943 954 682 913 953 959 554 652 15 559 911 925 741 799 175 785 984 989 878 943 227 421 910 954 202 284",
        "output": "13\n450\n989\n11\n4\n18\n50\n29\n23\n16\n2\n14\n47\n20\n6\n55"
      },
      {
        "input": "66 953 976 759 828 22 842 414 734 132 254 161 255 936 938 379 555 597 608 88 994 991 1000 820 914 755 899 156 496 651 654 386 703 797 866 804 928 252 992 822 823 909 1000 890 991 875 979 606 759 218 715 61 674 334 677 812 813 979 999 757 857 30 715 854 888 74 999 834 845 835 874 245 364 166 870 324 626 701 768 538 992 878 989 331 798 92 319 835 843 796 820 175 223 217 605 282 767 319 944 128 554 490 613 685 844 990 996 750 945 176 377 413 663 843 923 441 444 259 764 131 705 540 896 264 644 331 845 453 982 483 889 965 995",
        "output": "13\n326\n996\n46\n36\n58\n9\n15\n39\n28\n20\n44\n32\n7\n1\n53"
      },
      {
        "input": "57 246 562 658 872 770 908 915 989 82 442 627 642 642 991 549 594 391 664 957 993 84 539 496 807 989 991 521 895 102 734 188 552 780 857 261 529 802 832 904 910 44 678 290 585 870 921 454 615 517 931 872 927 428 893 445 960 183 301 968 997 450 654 253 589 858 865 936 961 42 739 662 741 782 893 585 755 954 990 199 344 923 982 324 603 580 890 578 854 153 869 927 935 894 983 670 893 272 909 763 920 194 697 963 971 768 877 360 774 678 938 904 943 345 578",
        "output": "11\n531\n991\n29\n57\n6\n36\n19\n33\n20\n46\n34\n52\n13"
      },
      {
        "input": "48 927 976 495 593 678 838 388 763 150 935 836 976 579 690 403 888 833 925 182 703 125 227 848 953 722 762 773 901 340 624 561 980 896 925 897 996 280 598 87 585 586 656 585 910 457 969 419 780 762 841 559 723 88 837 339 579 567 981 818 914 355 752 281 440 16 845 778 879 123 862 507 545 551 649 191 869 960 963 434 672 491 901 473 997 258 483 655 833 643 985 304 421 153 414 504 769",
        "output": "8\n506\n963\n11\n46\n36\n37\n13\n25\n17\n39"
      },
      {
        "input": "62 964 997 703 806 9 920 867 949 583 753 130 554 177 802 344 676 370 512 359 987 577 929 581 872 791 974 221 943 170 657 427 622 172 534 844 853 724 839 107 716 659 853 364 898 575 595 339 492 683 764 252 996 395 983 188 873 419 700 398 718 968 976 550 965 413 883 721 979 246 853 234 758 615 689 837 971 493 941 438 947 651 688 825 1000 141 460 931 996 383 822 399 487 222 834 601 802 389 731 686 962 808 938 785 923 891 947 550 646 947 974 833 971 899 979 231 629 903 993 514 559 915 990 896 981",
        "output": "8\n616\n974\n43\n60\n23\n41\n2\n18\n53\n55"
      },
      {
        "input": "93 63 671 99 974 146 666 112 523 157 623 182 480 555 848 753 945 337 798 502 526 217 448 399 973 777 868 722 796 412 594 411 924 438 599 892 942 748 821 35 310 561 625 115 535 665 783 336 560 104 376 454 994 747 821 410 754 653 818 447 989 418 470 993 994 886 966 333 423 934 938 653 679 756 807 679 906 270 642 158 618 208 763 375 701 12 363 213 283 976 993 660 757 79 268 368 503 638 979 13 935 727 897 168 249 304 910 300 313 172 207 93 666 511 558 280 764 998 1000 543 966 460 772 512 909 109 173 110 941 933 969 550 950 113 967 891 934 812 837 817 986 602 908 596 907 319 640 992 996 864 889 682 755 431 737 141 843 787 794 653 734 749 795 798 804 818 850 461 706 367 859 917 997 495 821 978 981 591 970 145 225 161 579 20 853 915 983",
        "output": "17\n540\n1000\n63\n44\n54\n34\n10\n21\n36\n76\n79\n82\n69\n75\n68\n35\n88\n32\n59"
      },
      {
        "input": "46 932 965 279 365 217 284 935 997 926 941 970 987 431 969 195 751 120 150 470 566 966 991 503 859 524 648 442 610 190 896 68 851 880 895 936 939 647 673 402 565 86 831 599 735 65 291 434 671 828 848 351 948 588 763 506 743 940 957 536 627 504 595 131 244 756 836 529 617 197 905 358 717 486 902 476 898 107 496 537 739 856 865 616 647 754 821 197 337 420 671 173 828",
        "output": "12\n465\n987\n9\n3\n20\n42\n19\n43\n25\n41\n17\n18\n29\n6"
      },
      {
        "input": "35 718 997 199 414 161 523 944 948 643 681 585 776 721 965 592 718 366 659 296 493 518 528 741 921 573 859 91 916 696 723 671 860 634 759 220 510 727 997 398 914 499 574 162 585 539 587 650 712 449 638 740 798 699 718 803 849 677 972 276 473 89 606 698 943 789 915 377 477 332 810",
        "output": "8\n438\n948\n2\n11\n23\n5\n27\n26\n28\n4"
      },
      {
        "input": "54 767 974 151 280 758 819 276 586 625 802 526 774 805 891 891 956 452 737 367 906 20 524 324 845 176 530 536 750 285 711 182 574 285 906 282 986 342 995 1 116 787 819 493 804 41 614 436 934 883 924 650 756 908 942 857 980 75 488 879 959 33 102 767 840 348 607 493 962 518 970 902 955 214 941 333 725 85 532 590 648 337 821 21 202 813 898 646 972 653 787 758 917 757 886 592 858 930 958 80 645 199 205 995 998 904 969 588 748",
        "output": "9\n682\n998\n31\n51\n4\n40\n26\n3\n25\n49\n52"
      },
      {
        "input": "26 114 960 574 818 339 760 606 860 648 836 892 952 60 730 795 800 955 960 927 942 825 860 957 985 707 969 967 969 675 991 747 886 336 777 29 193 779 821 823 980 657 766 679 975 863 874 744 790 472 611 38 47",
        "output": "9\n330\n969\n26\n25\n21\n8\n11\n23\n10\n9\n14"
      },
      {
        "input": "78 303 911 311 420 157 572 812 876 866 947 441 945 849 985 843 849 702 913 557 965 126 896 331 399 699 718 185 313 835 841 124 513 50 921 807 904 82 166 494 902 889 959 941 944 722 969 897 994 553 755 621 686 691 991 821 959 507 748 278 933 869 876 618 807 749 763 719 837 911 997 720 799 328 490 602 981 483 881 271 969 36 850 557 892 456 536 415 661 938 971 602 928 726 837 376 913 216 576 767 977 269 328 386 567 991 999 742 941 972 980 781 782 968 979 221 882 845 977 81 100 753 965 702 872 135 397 806 866 307 723 335 461 986 988 924 979 630 692 522 973 629 949 820 878 67 648 917 983 626 877 108 226 224 432 178 924",
        "output": "16\n486\n999\n60\n76\n51\n12\n43\n26\n13\n33\n56\n15\n8\n31\n22\n57\n67\n53"
      },
      {
        "input": "9 199 203 63 483 80 216 660 764 583 932 217 312 191 975 97 571 652 927",
        "output": "3\n203\n764\n1\n6\n4"
      },
      {
        "input": "34 174 302 398 886 639 781 750 990 919 920 38 137 89 878 683 708 953 999 592 631 196 527 457 800 165 301 490 782 128 940 632 929 385 585 430 958 852 954 584 746 918 991 994 995 90 453 881 908 740 919 856 993 97 981 643 717 180 765 846 854 201 998 478 749 700 913 878 975",
        "output": "9\n536\n995\n6\n13\n17\n10\n8\n30\n24\n5\n22"
      },
      {
        "input": "59 956 999 828 878 541 925 685 828 75 88 598 863 34 253 353 979 511 893 788 888 653 670 938 975 144 941 312 840 349 595 496 968 758 809 80 413 953 977 107 581 858 866 525 985 27 466 779 924 258 378 256 395 826 937 32 180 799 955 983 985 853 978 914 979 993 1000 860 977 430 848 777 858 984 996 29 500 652 721 541 595 604 630 427 920 150 822 173 357 525 557 95 723 734 781 851 946 132 265 31 834 123 383 470 790 727 836 541 737 564 681 294 311 599 856 279 327 683 808",
        "output": "11\n339\n1000\n5\n49\n56\n45\n41\n11\n47\n21\n12\n30\n33"
      },
      {
        "input": "28 301 646 494 571 481 724 46 350 630 751 82 286 794 830 223 384 552 942 279 390 36 778 488 921 603 903 877 913 535 874 579 885 22 244 797 921 500 604 142 296 131 220 549 794 585 823 891 899 889 920 574 641 919 979 920 922",
        "output": "7\n440\n922\n21\n8\n2\n26\n7\n24\n28"
      },
      {
        "input": "41 716 965 406 794 620 800 446 515 17 281 822 832 176 400 256 801 43 77 498 661 144 856 783 832 275 662 979 987 222 382 59 394 711 773 818 833 81 588 180 342 808 986 941 966 792 904 58 786 862 920 806 956 429 943 501 652 841 909 91 222 383 604 133 548 529 599 181 765 861 970 826 837 199 754 53 694 481 711 867 890 217 753",
        "output": "10\n631\n987\n9\n30\n15\n4\n33\n17\n12\n40\n22\n14"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 20 5 10 10 15 0 10 30",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-greedy-bookings-2",
    "topic": "greedy-bookings",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "羽球場預約排程",
      "en": "Badminton court scheduling"
    },
    "description": {
      "zh": "同一資源收到n個羽球場預約，任何時間只允許一項工作。每項預約的起訖時間已固定，不能縮短、分割或移動。完成一項後，必須至少等待5分鐘才可開始下一項，等待時間不算工作時間。請安排最多項互不衝突的預約。\n\n所有預約以半開區間[s_i,e_i)表示，結束時間不包含在工作中。依結束時間由小至大處理，若相同則開始時間較早者優先，再相同則原編號小者優先；遇到可在目前資源可用時間開始的預約便選取。此固定選擇規則讓多個最佳方案具有一致輸出。報告選取數、純工作時間和、最後一項實際結束時間及所選原編號。\n\n第一項不需預先等待，初始可用時間0。兩區間若恰好相差5分鐘，仍可依序選取。重複區間視為不同預約，但因時間重疊通常只能取其一。保證n≥1且每項起點非負、結束大於開始，至少可安排一項。最後結束時間不加等待，且目標為最大預約數，不是最大工作時間。",
      "en": "Choose fixed intervals on one resource with at least 5 minutes cooldown. Sort by (end,start,original ID), greedily accept if start>=available. Report count, work-duration sum, last actual end, selected IDs. Initial availability0; equality allowed. Optimize count, not duration."
    },
    "variables": {
      "zh": "n預約數、s_i開始、e_i結束、g固定等待、i原編號；K選取數、W工作總時間、F最後實際結束。",
      "en": "n,s_i,e_i,g cooldown,i ID; K chosen,W duration,F final end."
    },
    "definition": {
      "zh": "相鄰被選區間須s_next≥e_prev+5；排序鍵(e_i,s_i,i)遞增。K為選取數，W=Σ(e_i−s_i)，F為最後一項的e_i。",
      "en": "Feasible successive intervals start>=previous end+5; sort by (end,start,ID), K count,W=sum durations,F final end."
    },
    "input": {
      "zh": "n，接n組 s e；1≤n≤100，0≤s<e≤1000。",
      "en": "n then n intervals; n1..100,0<=s<e<=1000."
    },
    "output": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "outputFields": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 3、25、40、4、3、5。",
      "en": "Example 1 gives 3, 25, 40, 4, 3, 5 in the stated order."
    },
    "hint": {
      "zh": "固定等待時間不影響最早結束優先排序。",
      "en": "Constant cooldown preserves earliest-finish greedy ordering."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstarts[n]:Int = []\nends[n]:Int = []\nids[n]:Int = []\nselected[n]:Int = []\nfor i in 0..(n - 1)\n    read s:Int\n    read e:Int\n    starts[i] = s\n    ends[i] = e\n    ids[i] = i + 1\nfor i in 0..(n - 1)\n    best = i\n    j = i + 1\n    while j < n\n        if ends[j] < ends[best] or (ends[j] == ends[best] and starts[j] < starts[best]) or (ends[j] == ends[best] and starts[j] == starts[best] and ids[j] < ids[best])\n            best = j\n        j += 1\n    temp = starts[i]\n    starts[i] = starts[best]\n    starts[best] = temp\n    temp = ends[i]\n    ends[i] = ends[best]\n    ends[best] = temp\n    temp = ids[i]\n    ids[i] = ids[best]\n    ids[best] = temp\navailable = 0\ncount = 0\nwork = 0\nlast = 0\nfor i in 0..(n - 1)\n    if starts[i] >= available\n        selected[count] = ids[i]\n        count += 1\n        work += ends[i] - starts[i]\n        last = ends[i]\n        available = last + 5\nsay count\nsay work\nsay last\nfor i in 0..(count - 1)\n    say selected[i]",
    "cases": [
      {
        "input": "5 0 20 5 10 15 20 0 10 30 40",
        "output": "3\n25\n40\n4\n3\n5"
      },
      {
        "input": "1 0 1",
        "output": "1\n1\n1\n1"
      },
      {
        "input": "100 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000",
        "output": "1\n1000\n1000\n1"
      },
      {
        "input": "100 0 1 9 10 18 19 27 28 36 37 45 46 54 55 63 64 72 73 81 82 90 91 99 100 108 109 117 118 126 127 135 136 144 145 153 154 162 163 171 172 180 181 189 190 198 199 207 208 216 217 225 226 234 235 243 244 252 253 261 262 270 271 279 280 288 289 297 298 306 307 315 316 324 325 333 334 342 343 351 352 360 361 369 370 378 379 387 388 396 397 405 406 414 415 423 424 432 433 441 442 450 451 459 460 468 469 477 478 486 487 495 496 504 505 513 514 522 523 531 532 540 541 549 550 558 559 567 568 576 577 585 586 594 595 603 604 612 613 621 622 630 631 639 640 648 649 657 658 666 667 675 676 684 685 693 694 702 703 711 712 720 721 729 730 738 739 747 748 756 757 765 766 774 775 783 784 792 793 801 802 810 811 819 820 828 829 837 838 846 847 855 856 864 865 873 874 882 883 891 892",
        "output": "100\n100\n892\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100"
      },
      {
        "input": "34 86 813 239 917 804 925 24 36 969 973 153 813 903 985 558 666 276 771 915 972 539 958 813 843 776 795 327 347 216 364 269 947 21 641 971 997 669 998 582 743 668 713 889 960 396 784 984 998 467 758 743 982 876 969 259 882 91 606 863 981 525 590 727 814 493 609 912 935",
        "output": "9\n232\n998\n4\n14\n31\n21\n13\n12\n34\n5\n24"
      },
      {
        "input": "4 709 908 706 720 857 946 698 838",
        "output": "2\n103\n946\n2\n3"
      },
      {
        "input": "22 978 983 818 980 348 599 525 590 409 437 750 802 463 596 426 706 465 886 268 557 852 944 736 781 178 649 586 940 537 883 471 821 740 949 657 664 352 665 62 186 599 709 90 973",
        "output": "7\n366\n983\n20\n5\n4\n18\n12\n11\n1"
      },
      {
        "input": "88 970 974 459 543 0 628 36 909 681 898 634 939 849 904 282 796 229 600 543 550 880 889 53 169 358 528 976 999 11 184 516 880 164 337 422 573 571 702 313 512 79 854 289 813 681 785 210 226 398 754 305 841 611 882 129 719 379 839 502 535 147 728 557 822 389 666 80 593 567 711 549 993 116 348 16 662 256 364 827 871 912 991 684 872 527 923 534 985 465 485 933 966 554 948 741 831 335 427 979 998 235 293 322 537 34 819 158 890 472 871 996 999 674 832 718 830 66 95 394 977 511 855 844 925 330 521 358 853 80 141 126 563 166 392 55 577 207 436 917 920 664 955 36 407 115 570 209 835 718 804 823 875 412 961 314 611 658 874 503 854 450 606 72 247 786 911 371 863 797 860 76 252 471 684 645 891",
        "output": "14\n580\n998\n59\n24\n51\n49\n45\n30\n10\n19\n75\n40\n11\n70\n46\n50"
      },
      {
        "input": "78 869 888 713 755 876 981 448 995 213 906 500 594 660 752 840 885 246 442 288 687 566 939 609 774 728 891 53 311 120 199 314 568 746 811 579 604 667 686 741 893 950 984 874 950 63 266 728 926 99 832 890 914 909 992 661 793 665 816 523 885 43 311 450 725 400 994 485 658 794 884 177 958 223 239 456 729 763 932 88 296 728 881 676 978 436 610 97 905 298 982 249 662 558 762 578 603 685 984 103 639 385 722 589 781 712 790 95 640 718 764 464 546 5 340 391 720 91 199 757 796 979 992 240 599 881 944 554 936 666 805 74 529 945 974 433 521 698 872 349 856 9 500 65 700 146 148 745 988 466 489 321 896 92 814 862 992",
        "output": "11\n548\n992\n73\n37\n9\n75\n6\n19\n2\n35\n26\n67\n61"
      },
      {
        "input": "33 136 964 381 424 201 981 916 977 915 917 542 580 354 484 855 999 74 184 68 132 808 900 496 538 367 829 607 609 267 841 453 571 409 573 31 114 659 723 807 892 391 837 356 713 297 768 775 987 675 998 989 994 347 359 299 927 748 886 276 783 482 517 701 712 361 371",
        "output": "10\n369\n994\n18\n27\n2\n31\n6\n14\n32\n29\n5\n26"
      },
      {
        "input": "73 281 848 592 692 646 917 13 36 269 849 535 690 938 945 553 638 58 652 511 539 295 732 917 988 839 928 416 965 190 807 355 718 366 394 226 914 989 992 673 692 446 791 837 847 701 757 633 679 271 872 833 875 199 358 994 999 849 967 398 881 761 893 899 996 483 954 884 995 236 778 510 805 7 984 659 947 736 774 185 797 116 652 611 614 302 443 838 906 50 335 148 829 828 836 483 746 865 896 638 879 19 438 666 895 752 900 641 842 468 535 457 684 193 782 421 548 405 722 602 880 779 855 466 504 287 827 667 970 302 894 528 587 482 910 694 927 161 949 784 966 439 890 929 967 310 763",
        "output": "12\n556\n992\n4\n45\n17\n62\n10\n42\n24\n23\n47\n49\n7\n19"
      },
      {
        "input": "45 909 995 403 596 25 498 315 552 211 540 364 664 208 700 451 958 941 973 691 785 517 970 920 999 341 753 399 545 439 789 154 321 41 56 399 606 326 668 474 586 618 772 245 983 522 629 574 992 257 990 888 983 115 272 951 993 548 614 887 894 961 968 13 939 429 862 444 475 276 319 264 478 90 863 854 899 124 754 664 712 676 953 164 639 201 504 438 885 308 889",
        "output": "7\n331\n968\n17\n27\n34\n29\n40\n30\n31"
      },
      {
        "input": "29 738 899 646 705 670 685 753 989 650 904 591 801 667 809 76 791 252 678 218 898 441 682 871 876 94 763 518 901 456 885 715 897 794 841 627 658 608 757 736 870 694 944 328 983 49 57 855 979 324 792 71 600 883 983 990 997 346 501",
        "output": "8\n368\n997\n23\n29\n18\n3\n17\n12\n27\n28"
      },
      {
        "input": "44 683 901 659 864 889 918 678 705 965 978 712 993 986 988 733 827 956 984 865 879 304 669 489 938 912 942 663 666 442 710 201 748 585 655 411 616 482 915 503 788 824 893 107 524 287 960 618 716 403 946 929 955 552 725 874 921 603 970 923 992 303 598 463 704 448 603 466 886 539 877 281 904 98 577 719 971 571 808 880 885 929 941 976 985 297 558 204 648",
        "output": "10\n681\n988\n22\n17\n14\n4\n8\n10\n3\n41\n5\n7"
      },
      {
        "input": "19 857 868 435 519 679 989 898 998 385 921 480 716 698 772 655 806 209 437 789 935 455 617 77 941 954 995 987 992 244 490 156 237 12 967 547 965 355 848",
        "output": "5\n417\n992\n16\n15\n7\n1\n14"
      },
      {
        "input": "65 397 835 538 602 620 896 900 969 735 885 422 845 604 668 531 711 735 887 463 744 34 622 823 928 35 398 606 865 333 750 24 902 604 746 689 997 60 548 70 220 690 804 522 656 1 493 97 100 29 197 87 972 643 797 9 262 181 242 945 983 945 957 534 643 147 468 553 914 797 803 63 359 893 931 853 953 758 840 742 833 436 861 279 451 411 888 714 736 992 995 397 435 950 994 323 499 169 679 593 911 206 914 121 844 311 485 473 762 130 482 476 666 371 817 94 109 100 914 612 901 227 529 345 693 939 945 705 722 968 992",
        "output": "9\n324\n992\n24\n29\n46\n2\n64\n35\n12\n63\n65"
      },
      {
        "input": "97 207 514 755 865 753 836 747 999 233 377 132 991 731 840 304 335 491 493 213 874 709 938 46 881 190 364 264 327 889 913 845 856 602 858 331 726 918 978 245 794 80 733 384 696 492 989 678 991 550 882 781 991 275 767 688 953 117 846 644 749 650 704 299 507 926 927 123 970 227 605 255 290 911 944 196 458 661 944 892 986 953 991 813 964 960 988 882 959 860 938 336 851 107 287 906 952 809 922 131 992 792 859 978 994 694 954 296 876 478 606 411 753 588 947 405 765 285 907 509 727 516 954 36 912 349 926 896 920 140 954 588 906 501 961 932 960 909 945 604 761 135 270 841 937 815 832 750 807 114 699 199 257 339 847 496 878 710 798 862 903 575 967 388 816 450 620 254 846 900 951 880 895 288 603 935 961 466 653 54 879 167 612 689 753 586 995 524 560 695 713 324 499 378 753",
        "output": "12\n389\n994\n76\n14\n9\n94\n31\n79\n73\n16\n86\n33\n68\n52"
      },
      {
        "input": "61 556 837 546 963 818 910 619 964 115 839 585 809 796 915 896 919 943 982 757 838 650 806 35 463 800 825 318 665 406 606 611 907 62 282 492 587 150 713 63 257 841 936 992 996 123 309 273 721 377 746 200 702 238 823 16 309 702 840 293 689 925 975 379 855 8 411 399 610 338 973 332 562 639 677 342 356 387 749 466 663 219 352 50 606 921 976 540 662 755 827 355 844 525 898 772 821 393 989 82 247 941 983 489 646 844 854 389 820 931 949 258 381 820 993 53 856 589 858 9 854 521 909",
        "output": "9\n416\n996\n50\n38\n18\n37\n48\n53\n8\n55\n22"
      },
      {
        "input": "39 924 993 615 935 788 884 948 969 712 778 384 782 653 916 998 1000 37 183 258 824 22 939 153 915 747 992 293 469 241 635 756 918 491 974 394 982 20 662 689 919 395 472 287 976 377 576 143 658 108 963 845 941 166 476 150 999 982 987 725 729 37 229 510 958 913 956 541 572 37 855 550 570 677 746 310 337 933 944",
        "output": "9\n388\n1000\n9\n38\n21\n36\n30\n3\n39\n29\n8"
      },
      {
        "input": "97 505 557 625 788 92 176 993 994 821 947 280 861 727 831 802 994 950 954 835 999 926 980 672 884 548 696 708 714 155 526 579 951 303 334 817 918 693 959 27 202 487 875 203 751 131 886 968 977 925 959 995 997 455 749 49 943 31 845 271 634 512 670 944 963 950 995 89 489 717 774 356 834 2 397 239 410 856 994 29 238 875 895 387 463 248 318 27 132 889 974 99 577 172 886 774 984 949 961 16 355 230 752 526 567 861 959 75 575 581 972 819 942 754 788 218 326 792 998 757 968 156 266 599 833 761 902 948 962 739 811 832 934 103 656 904 912 23 189 878 945 49 795 656 772 448 672 354 395 385 545 566 615 759 850 306 925 886 911 697 801 50 743 640 969 231 908 385 733 994 999 730 948 558 739 78 125 567 701 745 846 914 924 744 846 953 989 590 792 2 507 39 352 760 807",
        "output": "13\n412\n994\n88\n61\n17\n74\n1\n76\n14\n57\n41\n68\n9\n24\n4"
      },
      {
        "input": "16 691 953 207 506 618 892 244 791 134 278 970 983 245 672 932 966 419 513 725 964 746 783 468 850 320 432 58 116 256 744 405 752",
        "output": "5\n385\n966\n14\n5\n13\n11\n8"
      },
      {
        "input": "43 608 824 908 968 935 948 841 850 983 989 9 872 28 691 737 912 963 993 803 939 566 599 541 838 603 709 538 842 558 700 486 520 337 968 406 509 474 978 933 981 436 503 431 649 187 199 384 418 379 797 709 857 489 699 129 717 80 339 568 659 572 942 94 399 714 923 920 970 604 808 736 941 864 943 397 969 754 759 304 933 388 591 30 843 12 835",
        "output": "8\n245\n989\n23\n24\n21\n11\n39\n4\n37\n5"
      },
      {
        "input": "17 997 998 486 994 683 905 79 946 0 755 312 602 518 618 165 987 171 736 938 979 74 649 844 853 407 751 574 829 391 673 756 769 28 110",
        "output": "6\n436\n998\n17\n6\n16\n12\n10\n1"
      },
      {
        "input": "27 979 994 906 926 45 605 851 901 979 991 90 518 696 923 730 901 896 908 15 895 431 915 157 993 258 583 609 756 404 925 606 886 857 973 256 532 501 947 852 973 525 672 988 998 227 717 678 822 669 945 69 399 799 817",
        "output": "6\n577\n991\n26\n21\n27\n4\n2\n5"
      },
      {
        "input": "7 486 826 641 730 32 232 179 312 675 770 503 642 961 972",
        "output": "4\n445\n972\n3\n6\n5\n7"
      },
      {
        "input": "66 412 741 86 645 919 985 439 869 411 981 683 895 820 995 190 806 543 598 973 974 414 641 859 929 479 695 52 273 981 983 44 49 781 867 712 980 690 700 787 911 400 484 585 606 139 899 974 987 871 877 991 999 921 951 238 554 500 916 274 520 492 663 44 160 445 544 193 733 572 989 206 778 396 732 806 963 833 907 174 432 472 728 968 993 923 998 578 947 520 952 839 894 347 458 923 973 134 236 283 455 951 983 114 435 921 924 700 942 784 858 685 979 496 816 266 302 774 816 230 908 5 512 13 432 481 485 819 829 167 250 909 990",
        "output": "13\n385\n999\n16\n49\n58\n47\n63\n9\n19\n59\n25\n53\n10\n15\n26"
      },
      {
        "input": "54 356 906 53 147 703 708 778 926 663 685 213 289 135 477 611 628 907 975 550 903 647 953 764 825 720 748 889 929 561 873 287 588 342 500 868 995 267 751 699 772 781 816 248 419 103 623 368 948 5 900 181 507 579 750 149 633 118 149 316 405 705 762 620 912 976 990 3 296 287 733 164 349 27 181 475 605 975 984 277 352 215 877 933 982 792 935 239 648 972 987 791 1000 681 823 1 893 138 531 274 642 764 895 501 662 593 708 758 800",
        "output": "11\n552\n984\n2\n6\n30\n38\n8\n5\n3\n13\n54\n14\n39"
      },
      {
        "input": "96 944 987 961 980 860 929 456 821 891 987 324 763 50 437 249 962 627 910 708 805 772 946 16 417 608 639 561 915 219 412 116 220 490 702 83 709 512 652 972 997 809 972 10 167 129 236 914 940 69 870 63 385 480 609 53 324 454 576 272 759 443 1000 20 300 972 993 326 905 347 732 609 656 495 886 89 807 841 905 482 822 582 994 273 529 195 495 497 977 579 880 934 967 155 210 469 674 117 219 904 993 567 861 957 975 756 872 968 998 992 996 579 811 680 983 700 992 95 626 846 993 97 224 405 714 226 724 725 728 615 775 499 825 67 541 594 809 618 887 342 400 264 783 716 991 266 614 598 648 402 427 10 393 119 385 476 513 538 805 862 939 544 837 766 955 6 666 159 455 887 918 277 603 992 995 564 947 771 802 985 994 390 500 887 956 324 765 226 739 706 710 407 429",
        "output": "12\n460\n994\n22\n70\n96\n78\n13\n95\n64\n89\n39\n24\n52\n90"
      },
      {
        "input": "47 33 318 958 969 126 964 388 806 110 783 215 521 589 666 434 546 845 881 161 825 388 521 120 515 69 93 652 870 140 644 744 957 558 966 696 919 182 555 905 948 408 883 933 996 248 351 778 944 786 795 555 852 499 900 645 946 246 478 18 786 135 662 312 806 843 903 330 730 789 985 93 723 521 526 51 194 75 273 650 915 544 818 301 662 922 976 209 651 519 562 424 769 923 928",
        "output": "8\n398\n969\n13\n23\n11\n7\n25\n9\n47\n2"
      },
      {
        "input": "37 783 784 840 845 37 452 929 948 798 967 511 759 374 633 463 655 954 962 388 696 461 534 90 208 851 994 285 878 32 39 265 886 753 873 851 932 896 916 758 992 60 244 62 85 670 766 167 592 131 775 134 527 864 930 166 218 816 867 643 991 952 954 402 802 90 829 389 495 780 951 578 990 345 873",
        "output": "10\n555\n962\n15\n22\n12\n34\n6\n1\n2\n19\n4\n9"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 20 5 10 15 20 0 10 30",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-greedy-bookings-3",
    "topic": "greedy-bookings",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "實驗設備消毒預約",
      "en": "Lab instrument scheduling"
    },
    "description": {
      "zh": "同一資源收到n個量測預約，任何時間只允許一項工作。每項預約的起訖時間已固定，不能縮短、分割或移動。完成一項後，必須至少等待10分鐘才可開始下一項，等待時間不算工作時間。請安排最多項互不衝突的預約。\n\n所有預約以半開區間[s_i,e_i)表示，結束時間不包含在工作中。依結束時間由小至大處理，若相同則開始時間較早者優先，再相同則原編號小者優先；遇到可在目前資源可用時間開始的預約便選取。此固定選擇規則讓多個最佳方案具有一致輸出。報告選取數、純工作時間和、最後一項實際結束時間及所選原編號。\n\n第一項不需預先等待，初始可用時間0。兩區間若恰好相差10分鐘，仍可依序選取。重複區間視為不同預約，但因時間重疊通常只能取其一。保證n≥1且每項起點非負、結束大於開始，至少可安排一項。最後結束時間不加等待，且目標為最大預約數，不是最大工作時間。",
      "en": "Choose fixed intervals on one resource with at least 10 minutes cooldown. Sort by (end,start,original ID), greedily accept if start>=available. Report count, work-duration sum, last actual end, selected IDs. Initial availability0; equality allowed. Optimize count, not duration."
    },
    "variables": {
      "zh": "n預約數、s_i開始、e_i結束、g固定等待、i原編號；K選取數、W工作總時間、F最後實際結束。",
      "en": "n,s_i,e_i,g cooldown,i ID; K chosen,W duration,F final end."
    },
    "definition": {
      "zh": "相鄰被選區間須s_next≥e_prev+10；排序鍵(e_i,s_i,i)遞增。K為選取數，W=Σ(e_i−s_i)，F為最後一項的e_i。",
      "en": "Feasible successive intervals start>=previous end+10; sort by (end,start,ID), K count,W=sum durations,F final end."
    },
    "input": {
      "zh": "n，接n組 s e；1≤n≤100，0≤s<e≤1000。",
      "en": "n then n intervals; n1..100,0<=s<e<=1000."
    },
    "output": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "outputFields": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、15、25、4、3。",
      "en": "Example 1 gives 2, 15, 25, 4, 3 in the stated order."
    },
    "hint": {
      "zh": "固定等待時間不影響最早結束優先排序。",
      "en": "Constant cooldown preserves earliest-finish greedy ordering."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstarts[n]:Int = []\nends[n]:Int = []\nids[n]:Int = []\nselected[n]:Int = []\nfor i in 0..(n - 1)\n    read s:Int\n    read e:Int\n    starts[i] = s\n    ends[i] = e\n    ids[i] = i + 1\nfor i in 0..(n - 1)\n    best = i\n    j = i + 1\n    while j < n\n        if ends[j] < ends[best] or (ends[j] == ends[best] and starts[j] < starts[best]) or (ends[j] == ends[best] and starts[j] == starts[best] and ids[j] < ids[best])\n            best = j\n        j += 1\n    temp = starts[i]\n    starts[i] = starts[best]\n    starts[best] = temp\n    temp = ends[i]\n    ends[i] = ends[best]\n    ends[best] = temp\n    temp = ids[i]\n    ids[i] = ids[best]\n    ids[best] = temp\navailable = 0\ncount = 0\nwork = 0\nlast = 0\nfor i in 0..(n - 1)\n    if starts[i] >= available\n        selected[count] = ids[i]\n        count += 1\n        work += ends[i] - starts[i]\n        last = ends[i]\n        available = last + 10\nsay count\nsay work\nsay last\nfor i in 0..(count - 1)\n    say selected[i]",
    "cases": [
      {
        "input": "5 0 20 5 10 20 25 0 10 30 40",
        "output": "2\n15\n25\n4\n3"
      },
      {
        "input": "1 0 1",
        "output": "1\n1\n1\n1"
      },
      {
        "input": "100 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000",
        "output": "1\n1000\n1000\n1"
      },
      {
        "input": "100 0 1 9 10 18 19 27 28 36 37 45 46 54 55 63 64 72 73 81 82 90 91 99 100 108 109 117 118 126 127 135 136 144 145 153 154 162 163 171 172 180 181 189 190 198 199 207 208 216 217 225 226 234 235 243 244 252 253 261 262 270 271 279 280 288 289 297 298 306 307 315 316 324 325 333 334 342 343 351 352 360 361 369 370 378 379 387 388 396 397 405 406 414 415 423 424 432 433 441 442 450 451 459 460 468 469 477 478 486 487 495 496 504 505 513 514 522 523 531 532 540 541 549 550 558 559 567 568 576 577 585 586 594 595 603 604 612 613 621 622 630 631 639 640 648 649 657 658 666 667 675 676 684 685 693 694 702 703 711 712 720 721 729 730 738 739 747 748 756 757 765 766 774 775 783 784 792 793 801 802 810 811 819 820 828 829 837 838 846 847 855 856 864 865 873 874 882 883 891 892",
        "output": "50\n50\n883\n1\n3\n5\n7\n9\n11\n13\n15\n17\n19\n21\n23\n25\n27\n29\n31\n33\n35\n37\n39\n41\n43\n45\n47\n49\n51\n53\n55\n57\n59\n61\n63\n65\n67\n69\n71\n73\n75\n77\n79\n81\n83\n85\n87\n89\n91\n93\n95\n97\n99"
      },
      {
        "input": "70 678 824 636 649 347 951 95 288 428 605 440 532 205 355 635 911 707 981 804 935 393 675 743 945 187 335 737 963 573 699 53 983 772 990 295 377 483 886 244 548 254 292 399 704 57 133 796 898 465 918 615 978 729 814 629 963 517 863 424 797 841 857 222 619 674 704 291 717 531 657 841 987 880 892 862 919 77 493 589 944 295 883 626 685 505 519 354 740 759 772 47 666 813 897 447 738 536 541 22 137 139 219 918 980 90 806 85 865 865 930 46 117 765 953 453 517 505 810 535 923 553 728 383 762 314 989 865 949 518 895 361 364 619 904 67 981 852 943 620 734",
        "output": "12\n407\n980\n56\n51\n21\n66\n58\n49\n2\n33\n45\n31\n37\n52"
      },
      {
        "input": "11 532 800 740 776 982 993 285 834 466 637 467 840 118 501 874 969 405 467 654 819 100 201",
        "output": "5\n305\n993\n11\n9\n2\n8\n3"
      },
      {
        "input": "28 299 912 521 638 238 923 883 932 154 387 160 260 321 744 268 507 825 850 905 906 493 836 69 390 202 260 467 807 690 746 519 589 171 753 286 912 72 763 18 520 350 865 881 983 480 926 791 908 305 978 934 943 680 974 452 860",
        "output": "6\n261\n943\n6\n16\n15\n9\n10\n26"
      },
      {
        "input": "3 241 491 507 676 803 977",
        "output": "3\n593\n977\n1\n2\n3"
      },
      {
        "input": "97 243 373 363 947 931 986 818 874 706 766 611 914 126 994 66 860 546 698 235 370 362 758 259 298 434 877 37 837 679 706 957 975 188 215 960 967 141 527 17 363 670 950 380 580 764 917 797 808 490 606 600 990 724 994 962 989 838 965 22 665 437 695 192 215 908 933 629 755 351 615 0 661 746 762 173 494 610 745 376 545 394 665 30 223 702 947 681 874 242 890 751 816 923 977 956 999 188 266 778 818 393 939 95 503 494 671 6 701 24 893 99 597 746 909 515 887 984 989 696 790 430 594 912 943 657 880 367 642 396 852 375 843 771 988 278 715 882 897 495 947 726 966 382 644 50 55 392 814 362 669 720 891 379 604 226 733 951 971 98 543 996 998 596 673 821 865 821 923 935 982 208 226 364 452 897 978 474 776 853 884 244 424 407 967 767 944 363 908 397 800 861 986 252 427",
        "output": "13\n425\n989\n73\n17\n12\n87\n25\n15\n37\n24\n83\n69\n33\n18\n59"
      },
      {
        "input": "11 763 953 611 673 7 635 671 902 944 987 314 372 83 1000 785 951 922 923 143 613 755 758",
        "output": "5\n167\n987\n6\n2\n11\n9\n5"
      },
      {
        "input": "97 812 918 379 807 272 834 524 825 143 422 153 437 283 977 191 542 306 350 193 911 832 860 162 694 743 886 377 696 365 548 839 929 661 756 426 621 283 297 972 998 780 925 356 939 443 470 75 128 828 998 183 645 899 959 787 832 868 924 907 918 564 821 435 928 166 754 560 880 886 951 421 947 449 641 206 289 658 738 767 981 493 837 789 929 278 839 35 960 185 364 421 481 499 810 727 869 615 701 814 916 193 677 925 966 502 784 936 954 897 979 355 837 870 998 731 847 729 983 883 935 199 874 575 886 658 683 731 768 32 781 716 948 5 565 989 990 851 896 98 192 992 999 903 986 911 987 169 341 700 915 971 985 268 688 209 269 257 432 599 799 689 736 154 275 24 581 565 755 832 924 780 982 719 834 747 846 168 729 327 339 111 135 955 974 313 324 915 960 377 475 892 987 27 114",
        "output": "12\n394\n985\n97\n78\n19\n93\n23\n63\n64\n28\n69\n30\n54\n76"
      },
      {
        "input": "61 806 872 453 747 382 720 365 733 76 311 287 767 878 962 62 100 80 755 303 491 740 951 101 911 472 657 748 773 847 853 864 943 182 655 757 960 551 772 728 921 672 846 636 881 244 535 437 681 399 693 584 764 38 258 791 924 484 576 384 749 365 538 646 903 493 982 246 966 577 987 931 953 796 817 601 891 10 106 188 927 183 587 784 980 480 753 706 919 767 987 517 885 403 757 469 729 69 769 342 400 402 928 397 762 535 731 869 930 111 451 842 929 823 887 969 973 401 624 452 749 131 561",
        "output": "8\n305\n973\n8\n50\n29\n14\n37\n15\n54\n58"
      },
      {
        "input": "46 388 649 543 611 545 570 607 970 54 141 962 983 199 346 331 414 288 758 590 986 142 233 647 857 604 608 250 286 638 856 316 347 600 783 584 795 695 724 266 371 894 937 831 961 153 944 410 545 244 884 503 618 836 867 858 871 556 965 104 275 496 875 323 789 100 808 249 560 845 879 838 855 726 988 28 174 571 832 737 763 664 897 488 599 90 739 749 922 756 903 229 635",
        "output": "10\n429\n983\n5\n14\n16\n24\n13\n19\n40\n36\n21\n6"
      },
      {
        "input": "27 550 649 791 999 937 965 176 228 331 808 153 379 209 902 488 870 382 855 688 693 822 894 285 895 93 360 163 501 16 75 111 926 402 623 700 914 7 535 598 890 395 757 786 979 683 751 522 994 273 963 900 906 139 261",
        "output": "6\n437\n965\n15\n4\n17\n10\n11\n3"
      },
      {
        "input": "24 734 844 843 901 148 418 279 348 734 738 857 934 873 964 205 455 607 649 215 219 942 957 564 826 41 690 782 854 437 549 699 939 172 769 687 798 732 808 756 849 392 946 208 230 133 144 150 354",
        "output": "8\n350\n957\n23\n10\n4\n15\n9\n5\n20\n11"
      },
      {
        "input": "86 450 731 531 857 158 500 568 828 945 948 406 500 887 994 873 945 268 651 485 760 829 926 351 382 444 976 546 870 928 976 530 941 962 978 419 929 391 522 402 721 508 670 530 588 572 575 55 176 252 730 798 862 686 739 321 501 392 791 286 744 101 796 169 362 497 633 516 528 305 884 973 982 736 973 791 831 34 356 942 972 539 589 350 908 784 924 796 996 108 614 163 740 835 985 599 731 321 358 837 985 739 773 471 951 3 629 467 995 536 905 261 372 811 968 367 553 137 687 367 385 255 955 320 870 656 715 174 355 705 809 637 700 708 918 850 989 951 962 824 970 477 571 243 249 619 637 528 934 507 563 521 722 843 863 748 978 94 986 829 842 224 851 198 488 758 861 957 988 483 1000 757 794",
        "output": "13\n532\n978\n24\n72\n49\n6\n34\n23\n73\n63\n51\n38\n77\n8\n17"
      },
      {
        "input": "76 922 961 537 774 273 680 933 998 3 92 477 508 91 956 918 969 117 924 74 319 165 440 159 352 863 982 656 687 96 418 818 935 931 991 47 155 876 894 813 975 784 840 287 681 986 989 234 910 478 817 280 705 160 944 615 879 797 861 370 765 719 895 934 997 788 976 141 789 352 939 173 415 269 495 225 919 649 920 686 920 79 775 822 914 987 989 343 922 954 968 796 963 918 976 834 927 501 749 212 650 987 991 885 951 658 847 364 554 784 856 442 676 464 488 37 791 406 809 959 980 727 924 119 203 878 974 518 696 679 852 10 198 406 502 134 936 359 927 958 962 527 650 942 975 129 833 51 993 81 802 744 911",
        "output": "8\n436\n989\n5\n62\n57\n71\n21\n19\n1\n23"
      },
      {
        "input": "49 618 630 661 977 972 983 775 827 891 938 16 970 83 907 109 725 345 781 937 955 784 963 680 923 412 782 662 921 578 743 664 770 460 952 864 877 552 679 565 806 466 847 536 749 676 839 678 807 836 931 364 954 269 468 341 491 843 978 598 801 274 887 665 815 775 876 964 1000 277 449 34 573 344 789 728 888 101 508 32 936 814 953 504 973 369 676 699 797 874 952 77 988 299 984 571 924 602 870",
        "output": "6\n361\n983\n35\n1\n16\n18\n5\n3"
      },
      {
        "input": "93 370 673 622 929 939 982 298 680 642 954 374 561 140 386 638 753 516 915 583 995 342 681 715 898 726 799 360 694 360 389 425 917 377 614 595 639 284 474 736 840 149 901 942 976 729 932 624 864 531 944 235 681 871 916 505 953 529 915 680 871 230 846 379 967 840 892 151 920 125 787 710 935 713 800 238 326 262 605 370 832 130 350 343 877 688 934 727 864 748 794 312 905 747 955 469 867 447 732 387 553 54 64 981 993 420 424 502 934 307 690 101 346 737 968 443 758 273 966 518 575 295 740 592 666 672 981 600 679 535 861 103 922 832 954 19 468 831 859 423 714 424 972 223 422 856 913 911 917 490 598 724 872 986 987 169 495 973 974 74 969 598 850 75 415 817 922 441 471 410 849 351 607 733 987 897 930 719 783 395 815 803 817 338 990 541 734",
        "output": "13\n415\n987\n51\n38\n15\n53\n84\n60\n18\n89\n91\n69\n27\n79\n77"
      },
      {
        "input": "74 77 410 873 978 37 934 557 943 994 997 935 961 101 928 881 889 371 823 289 640 113 871 970 972 634 871 880 929 203 549 399 658 742 872 548 895 465 961 618 962 711 785 221 293 941 970 626 838 949 964 475 519 589 714 886 972 456 470 191 312 730 821 552 594 352 397 871 905 781 988 487 813 189 921 140 848 884 952 898 956 319 945 526 572 977 996 475 901 238 996 717 858 746 866 993 996 146 726 321 546 240 707 779 996 914 964 450 578 884 927 867 956 896 907 673 904 684 761 864 885 299 903 492 895 442 667 921 934 539 751 276 709 228 522 744 825 80 375 65 421 979 999 372 656 706 754 691 899",
        "output": "11\n472\n996\n22\n33\n29\n42\n27\n31\n60\n57\n64\n25\n43"
      },
      {
        "input": "1 619 948",
        "output": "1\n329\n948\n1"
      },
      {
        "input": "81 177 351 914 947 529 721 562 616 693 704 871 989 528 561 397 566 94 262 400 535 299 583 628 700 868 965 38 595 875 891 553 588 543 682 25 235 729 846 162 720 158 422 921 999 51 193 33 852 715 895 806 959 979 995 877 886 325 884 496 825 927 965 405 611 420 468 232 462 632 964 347 619 448 983 4 980 327 401 718 871 273 532 925 981 106 826 597 751 983 986 611 793 651 787 730 999 50 235 662 800 568 807 628 971 466 788 374 744 794 833 578 733 879 976 332 533 778 831 78 573 920 925 606 723 990 994 519 632 591 746 949 989 440 635 892 967 427 627 617 905 726 834 727 883 780 861 754 897 178 342 199 703 530 884 600 791 586 761 611 898 421 611",
        "output": "9\n439\n986\n23\n39\n33\n7\n12\n59\n28\n61\n45"
      },
      {
        "input": "45 143 690 653 912 410 858 133 217 233 765 572 769 600 811 957 985 580 666 444 876 392 517 54 666 32 727 774 933 529 563 424 571 677 914 720 799 506 716 530 717 547 946 395 491 965 980 398 436 546 558 639 884 464 766 379 676 522 944 37 517 29 590 537 782 51 473 627 946 506 739 0 554 741 889 722 742 833 845 279 651 168 233 907 943 544 656 560 561 820 834",
        "output": "8\n305\n980\n4\n24\n25\n9\n38\n45\n42\n23"
      },
      {
        "input": "85 1 243 382 921 927 948 414 559 15 250 970 992 820 904 629 817 970 976 667 923 973 974 664 791 1 244 785 875 19 547 680 748 246 606 812 980 390 801 470 756 415 513 587 964 502 527 112 258 686 994 400 635 739 907 40 274 818 982 922 965 533 925 668 787 666 778 201 730 405 976 5 428 768 844 221 240 505 974 828 881 43 142 6 286 554 814 479 785 922 944 508 752 88 388 296 346 383 936 119 809 859 894 461 795 481 544 671 885 843 887 191 793 279 617 492 597 753 793 839 888 931 984 949 996 19 442 267 679 364 962 916 995 146 671 933 991 201 523 776 834 862 939 235 288 268 950 513 698 391 929 63 383 484 826 263 344 69 842 551 688 208 262 866 922 945 970 388 939 602 756",
        "output": "9\n550\n974\n41\n38\n78\n21\n80\n59\n40\n45\n11"
      },
      {
        "input": "91 566 922 794 946 853 920 865 892 894 917 469 733 29 69 121 312 983 988 417 979 543 597 746 949 649 782 934 977 89 571 603 766 139 331 52 535 284 666 142 513 311 703 35 525 8 806 9 462 236 984 19 871 934 957 190 556 962 983 740 957 292 492 987 993 489 510 462 649 419 433 666 723 816 996 993 999 892 971 153 205 233 252 493 669 493 607 698 868 491 796 778 860 879 893 939 977 974 988 848 971 834 926 206 345 457 606 560 926 575 677 249 311 134 631 736 854 100 952 46 376 956 984 209 308 2 689 251 321 27 80 571 774 106 476 586 754 667 808 446 642 506 852 874 992 387 662 610 918 147 154 282 923 109 280 335 693 933 970 812 835 424 687 173 577 185 335 470 994 44 384 940 973 389 531 970 992 352 510 868 922 458 815",
        "output": "11\n299\n988\n7\n75\n41\n35\n33\n11\n36\n80\n4\n27\n49"
      },
      {
        "input": "79 500 723 944 982 442 509 798 879 612 930 160 384 932 957 324 599 321 979 646 805 556 585 104 163 378 867 56 927 0 802 601 828 449 670 919 986 386 985 638 921 277 424 379 874 48 728 337 560 398 471 228 917 516 896 577 758 204 328 330 847 188 369 557 674 279 887 926 928 937 993 943 993 791 812 86 388 900 923 614 975 940 956 779 826 403 618 137 377 326 843 165 267 952 977 850 878 373 760 340 936 49 144 736 765 25 721 608 894 807 900 834 958 65 720 337 596 667 819 234 291 439 845 424 877 547 884 671 726 546 582 475 945 193 698 64 309 26 639 603 618 355 411 663 690 31 387 880 963 978 980 123 231 769 772 514 669 143 750",
        "output": "13\n517\n980\n51\n46\n71\n3\n65\n70\n72\n52\n37\n48\n39\n41\n75"
      },
      {
        "input": "96 531 723 932 994 899 995 648 978 308 997 919 954 681 889 411 485 903 918 570 796 169 895 616 668 410 828 623 821 297 863 309 949 511 699 405 977 586 811 99 646 572 910 500 693 324 399 11 345 387 534 540 782 975 982 523 808 995 997 884 952 379 451 716 849 219 980 486 532 800 976 30 969 213 701 153 424 142 727 74 466 575 753 997 1000 13 436 238 887 971 982 553 727 149 752 443 732 263 701 31 670 142 428 769 912 285 425 446 754 152 386 353 967 907 967 510 778 219 981 305 714 315 854 999 1000 911 963 194 439 307 885 712 877 356 500 117 533 293 949 75 126 122 384 896 983 663 972 247 890 321 379 604 927 883 943 716 768 73 615 185 477 287 408 585 799 330 891 344 797 189 830 592 940 140 814 263 455 611 876 328 801 191 297 55 980 115 248 273 339 11 886 281 516",
        "output": "9\n421\n997\n70\n91\n75\n8\n12\n78\n9\n45\n29"
      },
      {
        "input": "49 74 914 289 565 54 104 429 958 998 1000 45 906 732 903 431 775 390 682 46 706 544 715 423 638 844 983 109 393 280 409 372 813 679 991 208 407 46 423 741 921 159 511 136 209 656 702 340 505 900 947 445 633 175 947 696 756 494 716 783 921 860 960 96 861 461 516 598 613 237 481 294 610 201 400 667 999 892 893 225 798 922 932 124 203 143 996 552 876 920 985 890 971 887 987 501 707 483 596",
        "output": "9\n387\n1000\n3\n42\n15\n33\n34\n23\n39\n41\n5"
      },
      {
        "input": "58 411 690 668 999 917 944 741 824 477 719 756 942 932 944 621 842 432 528 716 802 156 214 213 910 964 1000 981 984 68 141 503 526 329 996 311 701 406 655 514 515 431 656 819 936 496 766 326 668 22 551 151 173 172 948 842 992 774 938 316 747 824 967 824 867 359 761 586 725 390 647 591 789 457 584 906 979 556 788 343 801 124 963 378 879 412 501 96 523 600 603 883 910 940 1000 937 940 181 543 662 801 742 828 252 778 43 218 649 873 976 993 992 999 50 785 565 602",
        "output": "10\n437\n984\n15\n26\n43\n20\n58\n50\n32\n46\n48\n14"
      },
      {
        "input": "53 230 298 396 571 702 927 167 314 97 368 496 948 51 847 657 754 649 789 456 846 582 791 312 437 94 872 501 520 293 314 875 942 720 891 591 918 42 291 324 402 615 837 598 800 523 775 906 949 147 656 282 850 505 820 604 662 283 519 523 635 277 647 76 889 481 519 978 999 581 653 305 698 196 558 421 525 451 856 866 981 884 893 893 948 765 922 561 959 57 525 290 703 708 956 789 948 475 840 836 965 929 984 373 587 882 999",
        "output": "7\n672\n999\n19\n20\n33\n35\n17\n24\n34"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 20 5 10 20 25 0 10 30",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-greedy-bookings-4",
    "topic": "greedy-bookings",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "公用機台冷卻排程",
      "en": "Machine cooldown scheduling"
    },
    "description": {
      "zh": "同一資源收到n個加工預約，任何時間只允許一項工作。每項預約的起訖時間已固定，不能縮短、分割或移動。完成一項後，必須至少等待3分鐘才可開始下一項，等待時間不算工作時間。請安排最多項互不衝突的預約。\n\n所有預約以半開區間[s_i,e_i)表示，結束時間不包含在工作中。依結束時間由小至大處理，若相同則開始時間較早者優先，再相同則原編號小者優先；遇到可在目前資源可用時間開始的預約便選取。此固定選擇規則讓多個最佳方案具有一致輸出。報告選取數、純工作時間和、最後一項實際結束時間及所選原編號。\n\n第一項不需預先等待，初始可用時間0。兩區間若恰好相差3分鐘，仍可依序選取。重複區間視為不同預約，但因時間重疊通常只能取其一。保證n≥1且每項起點非負、結束大於開始，至少可安排一項。最後結束時間不加等待，且目標為最大預約數，不是最大工作時間。",
      "en": "Choose fixed intervals on one resource with at least 3 minutes cooldown. Sort by (end,start,original ID), greedily accept if start>=available. Report count, work-duration sum, last actual end, selected IDs. Initial availability0; equality allowed. Optimize count, not duration."
    },
    "variables": {
      "zh": "n預約數、s_i開始、e_i結束、g固定等待、i原編號；K選取數、W工作總時間、F最後實際結束。",
      "en": "n,s_i,e_i,g cooldown,i ID; K chosen,W duration,F final end."
    },
    "definition": {
      "zh": "相鄰被選區間須s_next≥e_prev+3；排序鍵(e_i,s_i,i)遞增。K為選取數，W=Σ(e_i−s_i)，F為最後一項的e_i。",
      "en": "Feasible successive intervals start>=previous end+3; sort by (end,start,ID), K count,W=sum durations,F final end."
    },
    "input": {
      "zh": "n，接n組 s e；1≤n≤100，0≤s<e≤1000。",
      "en": "n then n intervals; n1..100,0<=s<e<=1000."
    },
    "output": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "outputFields": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 3、25、40、4、3、5。",
      "en": "Example 1 gives 3, 25, 40, 4, 3, 5 in the stated order."
    },
    "hint": {
      "zh": "固定等待時間不影響最早結束優先排序。",
      "en": "Constant cooldown preserves earliest-finish greedy ordering."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstarts[n]:Int = []\nends[n]:Int = []\nids[n]:Int = []\nselected[n]:Int = []\nfor i in 0..(n - 1)\n    read s:Int\n    read e:Int\n    starts[i] = s\n    ends[i] = e\n    ids[i] = i + 1\nfor i in 0..(n - 1)\n    best = i\n    j = i + 1\n    while j < n\n        if ends[j] < ends[best] or (ends[j] == ends[best] and starts[j] < starts[best]) or (ends[j] == ends[best] and starts[j] == starts[best] and ids[j] < ids[best])\n            best = j\n        j += 1\n    temp = starts[i]\n    starts[i] = starts[best]\n    starts[best] = temp\n    temp = ends[i]\n    ends[i] = ends[best]\n    ends[best] = temp\n    temp = ids[i]\n    ids[i] = ids[best]\n    ids[best] = temp\navailable = 0\ncount = 0\nwork = 0\nlast = 0\nfor i in 0..(n - 1)\n    if starts[i] >= available\n        selected[count] = ids[i]\n        count += 1\n        work += ends[i] - starts[i]\n        last = ends[i]\n        available = last + 3\nsay count\nsay work\nsay last\nfor i in 0..(count - 1)\n    say selected[i]",
    "cases": [
      {
        "input": "5 0 20 5 10 13 18 0 10 30 40",
        "output": "3\n25\n40\n4\n3\n5"
      },
      {
        "input": "1 0 1",
        "output": "1\n1\n1\n1"
      },
      {
        "input": "100 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000",
        "output": "1\n1000\n1000\n1"
      },
      {
        "input": "100 0 1 9 10 18 19 27 28 36 37 45 46 54 55 63 64 72 73 81 82 90 91 99 100 108 109 117 118 126 127 135 136 144 145 153 154 162 163 171 172 180 181 189 190 198 199 207 208 216 217 225 226 234 235 243 244 252 253 261 262 270 271 279 280 288 289 297 298 306 307 315 316 324 325 333 334 342 343 351 352 360 361 369 370 378 379 387 388 396 397 405 406 414 415 423 424 432 433 441 442 450 451 459 460 468 469 477 478 486 487 495 496 504 505 513 514 522 523 531 532 540 541 549 550 558 559 567 568 576 577 585 586 594 595 603 604 612 613 621 622 630 631 639 640 648 649 657 658 666 667 675 676 684 685 693 694 702 703 711 712 720 721 729 730 738 739 747 748 756 757 765 766 774 775 783 784 792 793 801 802 810 811 819 820 828 829 837 838 846 847 855 856 864 865 873 874 882 883 891 892",
        "output": "100\n100\n892\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100"
      },
      {
        "input": "84 213 298 946 976 526 615 137 426 579 944 301 988 673 751 748 970 859 944 746 880 516 822 161 867 643 779 991 995 793 881 943 950 476 727 109 495 430 496 934 947 606 827 741 762 581 714 310 394 393 520 269 462 149 239 558 646 941 950 910 963 837 984 344 442 930 950 960 981 535 608 259 716 832 969 172 256 593 821 783 937 543 830 744 919 581 985 403 951 103 830 261 400 985 989 785 901 264 266 267 882 415 525 768 888 578 712 83 322 885 961 256 278 981 999 587 768 877 972 721 986 521 846 620 625 205 660 458 835 526 976 567 861 879 911 893 951 916 948 610 823 825 870 769 866 739 986 982 985 981 992 526 864 339 691 723 849 521 571 291 715 908 941 218 935 967 978 274 304",
        "output": "14\n565\n995\n27\n49\n84\n24\n19\n79\n62\n7\n72\n67\n20\n83\n74\n14"
      },
      {
        "input": "39 379 426 885 984 283 663 18 394 74 642 912 934 677 725 844 926 751 884 425 524 484 546 931 950 944 990 831 924 744 800 631 824 966 971 449 734 16 348 432 648 570 735 857 900 622 983 695 931 722 733 918 959 153 295 778 809 680 833 887 973 689 701 970 975 170 780 990 991 206 343 79 520 65 813 282 666 200 382",
        "output": "10\n401\n991\n27\n1\n11\n31\n25\n15\n22\n6\n17\n34"
      },
      {
        "input": "54 297 927 169 678 238 640 487 568 558 574 411 659 743 925 778 880 796 923 766 900 898 937 397 690 92 334 771 960 613 859 578 637 796 894 616 672 546 608 400 448 357 530 390 447 903 928 831 871 287 853 502 970 126 768 359 470 218 284 366 438 550 634 319 602 670 944 687 928 670 973 761 815 963 988 729 998 608 639 572 995 705 753 533 762 874 920 768 804 368 633 553 898 558 964 204 826 712 738 246 671 674 713 882 997 217 568 780 811",
        "output": "9\n464\n988\n29\n30\n4\n16\n51\n44\n24\n43\n37"
      },
      {
        "input": "53 800 978 780 988 264 717 192 535 669 802 402 457 584 757 460 667 806 935 860 951 388 390 909 923 637 701 19 122 670 855 810 897 105 945 231 501 156 252 821 995 898 965 800 949 856 944 525 924 648 752 406 623 952 965 49 431 267 637 762 826 621 749 939 969 555 756 578 718 960 987 610 763 648 684 335 620 207 436 117 811 602 841 793 982 4 741 726 858 737 816 168 844 589 659 300 333 845 894 756 946 35 581 414 916 861 960",
        "output": "10\n568\n965\n14\n19\n48\n11\n6\n47\n5\n49\n12\n27"
      },
      {
        "input": "54 552 1000 565 718 750 756 609 839 968 976 467 705 515 840 183 989 521 823 329 430 136 431 150 466 699 705 448 860 631 780 517 782 198 709 281 288 558 698 70 949 514 964 978 986 463 923 976 990 679 797 188 970 512 889 659 821 5 701 607 708 523 968 638 778 757 770 420 584 318 458 691 996 181 814 81 919 475 636 273 873 414 609 479 625 128 994 48 189 96 895 655 916 927 982 952 954 699 951 759 918 503 993 32 732 159 430 496 961",
        "output": "9\n576\n976\n44\n18\n10\n42\n13\n3\n50\n48\n5"
      },
      {
        "input": "44 455 851 291 392 955 963 574 666 515 522 863 976 130 835 281 666 372 678 232 562 229 373 784 952 730 834 726 874 982 990 885 920 797 953 385 686 811 843 743 963 637 744 457 714 373 737 941 976 90 879 855 944 957 988 433 940 667 925 409 904 209 733 10 204 450 791 872 881 435 849 927 962 878 968 932 967 865 937 786 820 839 863 325 911 149 356 698 840",
        "output": "10\n582\n990\n32\n11\n5\n4\n40\n41\n34\n16\n36\n15"
      },
      {
        "input": "90 264 980 517 917 821 894 739 746 941 952 470 831 388 477 737 927 572 928 696 942 875 925 15 519 268 285 323 920 147 841 295 817 197 738 407 736 957 993 320 559 151 888 844 943 703 868 673 912 105 638 154 507 26 662 412 479 373 695 545 965 70 260 463 618 666 868 337 720 580 885 900 972 400 797 690 903 530 562 1 485 263 975 748 941 457 637 816 889 398 896 871 994 162 535 159 770 615 843 579 837 971 986 760 962 721 796 936 986 461 474 625 852 964 992 214 233 792 966 908 979 655 906 214 464 661 823 991 1000 116 691 942 1000 922 984 372 708 746 858 439 609 344 467 249 983 121 894 609 781 952 962 776 780 273 727 196 512 848 966 16 150 881 970 552 936 305 415 264 797 707 725 413 707 363 397 242 793 206 667 171 631",
        "output": "13\n386\n1000\n80\n58\n13\n87\n55\n39\n85\n4\n76\n44\n5\n51\n64"
      },
      {
        "input": "36 150 897 209 401 61 110 410 662 789 973 655 880 99 207 203 572 298 751 114 853 118 682 384 687 948 959 842 902 614 734 458 707 98 355 359 593 628 933 834 947 790 859 776 805 214 871 550 924 135 259 751 944 365 858 792 915 20 399 867 887 537 750 942 964 911 916 564 953 898 925 858 916",
        "output": "8\n592\n959\n3\n25\n18\n15\n22\n30\n33\n13"
      },
      {
        "input": "12 496 995 681 948 942 967 966 984 228 878 854 857 543 667 453 697 826 844 517 746 929 966 644 837",
        "output": "4\n182\n966\n7\n9\n6\n11"
      },
      {
        "input": "5 642 748 889 996 537 738 255 741 796 859",
        "output": "3\n371\n996\n3\n5\n2"
      },
      {
        "input": "80 728 951 342 615 49 764 208 355 717 735 104 751 282 428 978 991 987 997 571 701 701 739 190 586 458 826 359 663 968 982 707 888 34 938 653 889 685 906 281 590 955 959 699 789 18 183 336 658 237 642 194 840 481 890 71 892 688 865 931 956 928 952 968 985 500 610 764 878 921 944 690 902 905 919 198 442 442 719 877 985 567 779 505 539 629 671 416 934 39 71 246 608 208 634 605 999 871 962 755 945 381 559 787 907 792 879 385 758 58 600 234 851 402 791 361 894 249 789 290 700 285 624 601 727 233 655 266 384 641 810 866 915 177 386 172 618 982 992 596 893 171 971 463 821 916 945 128 908 205 857 355 425 347 979 332 623 225 461 591 610",
        "output": "12\n472\n997\n45\n4\n42\n80\n43\n5\n34\n37\n31\n21\n15\n9"
      },
      {
        "input": "44 648 994 471 996 647 902 467 781 949 976 129 562 687 770 347 894 791 802 543 567 180 449 817 951 487 558 411 895 973 991 939 949 899 922 164 762 596 635 162 169 229 683 537 737 912 962 926 975 443 742 76 278 777 936 399 824 823 870 28 994 375 630 981 982 855 872 472 718 850 928 313 416 972 979 466 630 186 931 457 916 71 998 225 240 815 981 670 806",
        "output": "11\n416\n979\n20\n42\n36\n13\n19\n7\n9\n29\n17\n16\n37"
      },
      {
        "input": "11 429 856 697 725 47 800 209 212 895 953 290 345 553 704 430 681 945 998 851 889 915 974",
        "output": "6\n433\n953\n4\n6\n8\n2\n10\n5"
      },
      {
        "input": "1 234 985",
        "output": "1\n751\n985\n1"
      },
      {
        "input": "94 974 995 31 635 83 992 184 750 57 102 700 780 635 778 302 429 230 460 226 505 676 965 20 452 547 676 337 630 526 647 843 891 986 991 720 996 441 822 124 703 441 815 529 614 637 655 893 961 306 464 851 986 162 676 367 759 755 913 150 780 856 971 714 794 694 983 889 916 24 606 791 906 761 933 342 833 544 862 332 500 510 668 580 892 265 975 354 533 131 620 571 723 51 344 66 100 706 944 971 979 542 956 770 998 162 290 939 951 786 852 795 850 458 967 517 686 287 864 37 869 916 967 592 975 437 957 417 870 470 966 564 772 500 581 413 490 18 564 896 990 548 758 322 941 38 421 582 763 893 934 592 967 228 909 197 666 879 881 936 997 706 754 85 153 898 969 112 777 586 867 214 327 982 997 681 955 978 996 79 97 459 594 668 787 636 982 578 942",
        "output": "12\n529\n991\n90\n53\n8\n67\n23\n81\n56\n79\n34\n54\n50\n17"
      },
      {
        "input": "78 72 584 161 707 534 763 492 757 748 884 161 360 364 660 610 635 228 465 61 124 663 748 598 606 345 389 287 921 863 945 510 748 804 939 6 181 252 684 771 859 107 557 113 304 694 755 741 781 112 993 666 946 269 559 540 696 713 722 760 941 185 393 672 918 375 784 154 546 97 798 961 998 715 880 266 509 647 829 288 421 219 380 335 562 674 886 499 936 593 942 824 861 298 353 339 448 587 881 271 814 327 943 40 867 674 726 875 991 665 703 90 203 503 649 891 903 48 837 73 378 328 913 553 925 860 924 630 732 287 483 868 944 197 225 271 880 314 593 3 23 147 155 669 889 746 994 712 912 126 470 16 763 272 788 41 751",
        "output": "13\n380\n998\n70\n10\n71\n67\n47\n12\n8\n55\n29\n24\n46\n58\n36"
      },
      {
        "input": "70 316 845 132 351 467 472 723 782 284 586 759 806 971 992 947 968 84 360 779 844 628 649 899 974 142 624 904 976 302 663 269 403 561 675 310 869 770 926 583 893 141 785 621 999 414 497 259 921 929 969 629 952 755 869 303 539 607 883 942 954 81 328 517 780 486 912 208 242 697 790 51 944 398 910 483 838 921 957 923 981 983 994 175 337 706 795 995 1000 160 381 76 296 141 474 861 898 219 904 378 552 80 551 839 841 223 344 857 995 940 943 147 514 172 208 257 850 481 620 479 739 641 982 194 985 616 709 253 544 664 804 124 346 479 815 67 72 736 857 615 966",
        "output": "13\n475\n1000\n68\n57\n53\n3\n59\n11\n4\n52\n48\n55\n8\n7\n44"
      },
      {
        "input": "8 198 962 891 986 18 138 381 863 303 529 250 492 849 999 206 800",
        "output": "3\n457\n986\n3\n6\n2"
      },
      {
        "input": "6 309 911 365 513 286 501 318 656 128 911 305 764",
        "output": "1\n215\n501\n3"
      },
      {
        "input": "74 216 243 647 704 36 615 493 683 840 913 860 905 359 623 688 735 206 643 133 342 943 956 224 489 912 998 996 997 492 767 893 969 551 947 304 796 430 524 759 838 596 684 280 821 797 967 294 801 317 808 142 542 609 802 691 737 652 897 409 780 378 850 892 967 527 877 208 780 664 945 666 953 975 989 917 923 195 985 181 622 869 937 302 462 338 426 837 949 791 893 845 943 471 815 818 849 103 356 209 668 425 595 604 961 3 992 969 989 832 976 932 978 60 540 63 820 36 155 632 752 251 774 762 857 709 816 137 546 758 830 745 970 659 836 511 687 183 598 622 885 910 965 66 182 180 523 896 991",
        "output": "12\n620\n997\n59\n1\n43\n19\n21\n8\n65\n6\n38\n11\n54\n14"
      },
      {
        "input": "99 447 618 601 809 290 725 892 956 431 631 620 967 506 839 228 457 488 611 632 915 203 577 676 788 961 983 29 601 614 725 806 882 964 966 963 972 841 941 704 889 352 479 178 649 597 768 932 955 669 824 962 971 122 828 672 906 434 647 403 746 913 979 702 738 593 954 869 910 520 825 828 867 737 1000 984 998 864 980 12 229 274 820 316 667 242 635 253 961 20 231 17 686 84 751 350 762 598 765 311 406 335 574 377 909 890 896 558 694 67 619 156 278 151 165 974 990 305 984 185 897 909 935 199 275 359 532 966 981 452 642 817 969 942 988 733 888 283 792 428 753 519 758 68 264 572 729 536 850 568 638 429 741 110 252 421 674 874 978 782 871 185 263 451 928 725 905 905 983 420 458 619 852 354 868 900 986 801 899 571 960 503 955 865 939 583 595 84 731 237 646 46 642 470 793 462 527 149 734",
        "output": "12\n502\n990\n57\n81\n50\n85\n98\n93\n15\n36\n53\n61\n17\n58"
      },
      {
        "input": "58 828 839 695 859 844 866 270 504 742 771 577 721 320 735 974 994 77 801 513 730 817 997 764 948 929 968 709 828 640 909 383 458 914 942 422 770 3 555 294 892 488 772 420 640 812 822 339 980 675 777 383 489 81 857 133 426 555 634 479 590 987 990 211 948 696 825 389 439 323 818 327 941 969 986 775 855 519 906 704 750 16 787 638 857 297 469 309 810 980 994 762 861 583 710 440 858 5 976 259 799 139 306 616 950 947 983 345 524 235 877 276 590 846 906 565 761",
        "output": "10\n484\n990\n51\n34\n30\n40\n23\n1\n3\n17\n53\n31"
      },
      {
        "input": "25 458 565 999 1000 458 772 94 182 177 243 373 790 114 593 929 963 73 419 301 403 915 994 61 654 579 706 790 853 141 904 66 111 661 921 439 977 415 953 520 855 552 586 482 925 587 964 359 703 228 318",
        "output": "8\n545\n1000\n16\n5\n10\n1\n13\n14\n8\n2"
      },
      {
        "input": "10 390 473 727 794 882 979 14 283 761 964 130 163 184 217 935 955 321 378 370 499",
        "output": "6\n293\n955\n6\n7\n9\n1\n2\n8"
      },
      {
        "input": "83 351 768 574 665 596 864 37 189 32 627 749 878 293 862 513 828 449 511 902 956 231 679 590 782 747 969 191 214 306 590 812 859 894 930 378 463 149 426 356 466 987 998 693 891 74 947 764 846 32 888 154 732 496 992 149 707 894 979 719 838 31 362 79 614 14 878 326 822 287 804 418 600 150 986 710 760 463 978 526 712 823 903 294 647 161 959 955 1000 289 303 736 831 700 723 585 928 405 804 474 684 216 308 120 817 185 375 782 876 644 662 160 186 902 999 386 871 322 869 633 813 500 531 968 977 257 294 803 931 492 909 718 868 745 808 286 757 524 541 342 887 10 703 426 985 997 1000 982 996 891 906 599 790 568 683 376 418 718 828 741 974 563 937 10 71 282 507",
        "output": "14\n457\n996\n82\n56\n14\n63\n78\n9\n69\n55\n47\n67\n16\n75\n62\n74"
      },
      {
        "input": "85 192 896 53 860 352 960 374 927 584 973 593 673 467 766 2 582 893 951 987 989 931 983 450 744 0 635 586 979 752 820 439 818 103 874 341 434 818 891 361 772 60 521 670 704 753 873 24 484 421 501 116 205 397 896 572 862 827 883 622 980 773 924 693 740 23 622 446 877 115 848 84 533 847 982 187 436 806 996 143 362 93 636 972 981 814 839 175 335 687 774 307 914 667 852 572 743 14 438 231 859 293 826 774 785 291 729 575 596 404 493 917 927 860 977 237 418 368 804 634 868 35 957 760 844 649 934 947 955 446 923 583 731 143 630 129 792 998 1000 820 928 242 484 708 855 684 956 965 986 281 716 220 497 22 524 868 956 934 977 625 872 558 752 200 944 64 81 603 819 626 819",
        "output": "13\n489\n1000\n83\n26\n58\n25\n54\n22\n52\n43\n56\n64\n42\n10\n69"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 20 5 10 13 18 0 10 30",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-greedy-bookings-5",
    "topic": "greedy-bookings",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "健身房設備清潔安排",
      "en": "Gym equipment scheduling"
    },
    "description": {
      "zh": "同一健身設備收到n個使用預約，任何時間只允許一項工作。每項預約的起訖時間已固定，不能縮短、分割或移動。完成一項後，必須至少等待8分鐘才可開始下一項，等待時間不算工作時間。請安排最多項互不衝突的預約。\n\n所有預約以半開區間[s_i,e_i)表示，結束時間不包含在工作中。依結束時間由小至大處理，若相同則開始時間較早者優先，再相同則原編號小者優先；遇到可在目前資源可用時間開始的預約便選取。此固定選擇規則讓多個最佳方案具有一致輸出。報告選取數、純工作時間和、最後一項實際結束時間及所選原編號。\n\n第一項不需預先等待，初始可用時間0。兩區間若恰好相差8分鐘，仍可依序選取。重複區間視為不同預約，但因時間重疊通常只能取其一。保證n≥1且每項起點非負、結束大於開始，至少可安排一項。最後結束時間不加等待，且目標為最大預約數，不是最大工作時間。",
      "en": "Choose fixed intervals on one resource with at least 8 minutes cooldown. Sort by (end,start,original ID), greedily accept if start>=available. Report count, work-duration sum, last actual end, selected IDs. Initial availability0; equality allowed. Optimize count, not duration."
    },
    "variables": {
      "zh": "n預約數、s_i開始、e_i結束、g固定等待、i原編號；K選取數、W工作總時間、F最後實際結束。",
      "en": "n,s_i,e_i,g cooldown,i ID; K chosen,W duration,F final end."
    },
    "definition": {
      "zh": "相鄰被選區間須s_next≥e_prev+8；排序鍵(e_i,s_i,i)遞增。K為選取數，W=Σ(e_i−s_i)，F為最後一項的e_i。",
      "en": "Feasible successive intervals start>=previous end+8; sort by (end,start,ID), K count,W=sum durations,F final end."
    },
    "input": {
      "zh": "n，接n組 s e；1≤n≤100，0≤s<e≤1000。",
      "en": "n then n intervals; n1..100,0<=s<e<=1000."
    },
    "output": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "outputFields": {
      "zh": "前三行K、W、F，再依選取順序輸出K行原編號。",
      "en": "K,W,F then K selected IDs."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、15、23、4、3。",
      "en": "Example 1 gives 2, 15, 23, 4, 3 in the stated order."
    },
    "hint": {
      "zh": "固定等待時間不影響最早結束優先排序。",
      "en": "Constant cooldown preserves earliest-finish greedy ordering."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstarts[n]:Int = []\nends[n]:Int = []\nids[n]:Int = []\nselected[n]:Int = []\nfor i in 0..(n - 1)\n    read s:Int\n    read e:Int\n    starts[i] = s\n    ends[i] = e\n    ids[i] = i + 1\nfor i in 0..(n - 1)\n    best = i\n    j = i + 1\n    while j < n\n        if ends[j] < ends[best] or (ends[j] == ends[best] and starts[j] < starts[best]) or (ends[j] == ends[best] and starts[j] == starts[best] and ids[j] < ids[best])\n            best = j\n        j += 1\n    temp = starts[i]\n    starts[i] = starts[best]\n    starts[best] = temp\n    temp = ends[i]\n    ends[i] = ends[best]\n    ends[best] = temp\n    temp = ids[i]\n    ids[i] = ids[best]\n    ids[best] = temp\navailable = 0\ncount = 0\nwork = 0\nlast = 0\nfor i in 0..(n - 1)\n    if starts[i] >= available\n        selected[count] = ids[i]\n        count += 1\n        work += ends[i] - starts[i]\n        last = ends[i]\n        available = last + 8\nsay count\nsay work\nsay last\nfor i in 0..(count - 1)\n    say selected[i]",
    "cases": [
      {
        "input": "5 0 20 5 10 18 23 0 10 30 40",
        "output": "2\n15\n23\n4\n3"
      },
      {
        "input": "1 0 1",
        "output": "1\n1\n1\n1"
      },
      {
        "input": "100 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000",
        "output": "1\n1000\n1000\n1"
      },
      {
        "input": "100 0 1 9 10 18 19 27 28 36 37 45 46 54 55 63 64 72 73 81 82 90 91 99 100 108 109 117 118 126 127 135 136 144 145 153 154 162 163 171 172 180 181 189 190 198 199 207 208 216 217 225 226 234 235 243 244 252 253 261 262 270 271 279 280 288 289 297 298 306 307 315 316 324 325 333 334 342 343 351 352 360 361 369 370 378 379 387 388 396 397 405 406 414 415 423 424 432 433 441 442 450 451 459 460 468 469 477 478 486 487 495 496 504 505 513 514 522 523 531 532 540 541 549 550 558 559 567 568 576 577 585 586 594 595 603 604 612 613 621 622 630 631 639 640 648 649 657 658 666 667 675 676 684 685 693 694 702 703 711 712 720 721 729 730 738 739 747 748 756 757 765 766 774 775 783 784 792 793 801 802 810 811 819 820 828 829 837 838 846 847 855 856 864 865 873 874 882 883 891 892",
        "output": "100\n100\n892\n1\n2\n3\n4\n5\n6\n7\n8\n9\n10\n11\n12\n13\n14\n15\n16\n17\n18\n19\n20\n21\n22\n23\n24\n25\n26\n27\n28\n29\n30\n31\n32\n33\n34\n35\n36\n37\n38\n39\n40\n41\n42\n43\n44\n45\n46\n47\n48\n49\n50\n51\n52\n53\n54\n55\n56\n57\n58\n59\n60\n61\n62\n63\n64\n65\n66\n67\n68\n69\n70\n71\n72\n73\n74\n75\n76\n77\n78\n79\n80\n81\n82\n83\n84\n85\n86\n87\n88\n89\n90\n91\n92\n93\n94\n95\n96\n97\n98\n99\n100"
      },
      {
        "input": "53 487 978 802 858 148 856 746 955 281 903 789 859 410 691 990 996 91 267 321 512 657 796 762 777 143 456 485 682 641 917 343 496 907 983 955 963 154 396 949 983 521 899 258 914 980 986 469 580 71 454 962 992 183 198 109 874 871 997 963 979 915 931 14 743 327 363 956 965 368 556 201 667 153 751 447 682 86 438 892 923 387 435 451 703 421 834 608 891 975 984 224 516 77 610 517 882 291 504 469 944 70 699 812 965 737 969",
        "output": "9\n329\n984\n27\n33\n41\n24\n12\n2\n40\n18\n45"
      },
      {
        "input": "85 551 777 549 793 63 299 317 660 180 328 996 1000 474 964 263 758 958 966 745 901 779 846 374 658 621 700 50 252 545 966 162 332 825 952 96 627 971 986 26 46 298 334 444 547 315 364 496 635 657 921 20 161 624 661 875 927 236 479 194 321 489 595 323 442 236 645 740 994 56 553 264 767 745 819 947 954 804 828 794 918 643 959 72 388 100 453 849 941 90 607 473 521 474 784 509 787 703 990 264 545 549 672 6 724 936 975 851 852 156 776 140 941 158 217 51 307 601 630 967 968 873 902 825 891 530 916 486 894 257 339 363 607 745 879 443 687 222 971 291 752 829 850 45 341 632 969 375 828 285 696 684 840 560 934 488 836 499 852 768 951 44 368 999 1000 926 937 473 730 29 840",
        "output": "12\n339\n1000\n20\n57\n21\n46\n59\n37\n71\n61\n83\n38\n60\n6"
      },
      {
        "input": "39 315 471 616 760 110 624 946 970 800 947 500 811 268 759 483 938 774 847 114 657 19 329 309 354 366 763 792 960 203 446 936 987 558 863 104 721 172 663 756 843 239 660 856 992 261 569 777 982 922 987 170 972 800 946 287 292 157 702 420 829 164 399 254 793 329 569 544 651 801 846 846 859 654 836 404 438 142 681",
        "output": "6\n302\n970\n28\n12\n38\n34\n20\n4"
      },
      {
        "input": "32 351 832 229 335 821 857 156 162 250 923 276 869 426 734 657 993 745 889 711 881 828 839 835 937 910 957 240 778 531 787 274 386 55 416 238 591 583 914 6 526 909 982 808 822 543 652 583 965 417 693 560 641 805 939 110 573 457 991 557 587 24 930 505 932",
        "output": "5\n258\n937\n4\n2\n30\n22\n12"
      },
      {
        "input": "44 507 771 402 813 984 994 141 301 338 828 721 996 111 231 416 449 563 757 56 568 776 929 108 526 204 838 681 859 114 352 761 830 190 330 330 853 61 393 447 809 961 975 69 258 408 854 599 964 70 562 592 738 749 774 959 978 451 760 813 938 899 924 352 743 665 797 610 936 426 615 786 797 105 499 137 928 578 922 293 670 113 964 425 609 178 572 129 416",
        "output": "8\n384\n994\n7\n8\n26\n27\n36\n31\n21\n3"
      },
      {
        "input": "19 394 660 633 792 277 429 229 905 816 828 629 699 313 442 612 965 979 998 214 384 866 868 151 627 186 618 300 704 88 212 968 970 207 772 807 987 779 897",
        "output": "7\n381\n998\n15\n3\n6\n5\n11\n16\n9"
      },
      {
        "input": "50 159 885 755 885 724 860 150 448 799 876 673 958 220 902 121 710 271 965 401 924 389 524 525 592 424 597 713 906 774 995 970 976 699 925 571 712 529 893 352 956 326 523 901 949 821 995 527 767 202 837 553 908 642 770 71 719 159 551 741 771 583 965 808 933 854 957 75 241 150 296 506 672 621 975 721 755 334 499 637 760 653 943 233 299 295 587 145 630 7 811 730 833 225 414 222 417 713 820 363 975",
        "output": "7\n563\n976\n34\n39\n12\n38\n5\n22\n16"
      },
      {
        "input": "96 779 905 322 773 797 799 812 924 996 1000 646 815 629 663 530 737 107 763 646 951 82 811 525 851 830 945 628 905 619 939 125 748 646 719 846 934 938 995 546 795 115 982 261 384 478 952 4 734 701 752 266 732 462 909 667 750 556 967 195 318 252 684 687 729 969 971 466 727 847 898 832 914 258 619 117 878 214 434 198 641 200 689 141 663 339 404 761 849 35 410 83 215 92 804 904 940 867 895 965 970 475 769 517 798 864 919 301 600 383 388 791 807 690 777 425 895 391 610 134 980 762 780 970 980 933 996 162 497 222 880 177 706 840 967 451 843 879 884 556 618 551 624 345 834 589 933 885 896 716 751 684 751 952 958 58 515 942 991 668 750 376 504 60 81 508 651 617 891 182 559 500 501 96 147 242 567 640 935 984 994 609 946 521 748 543 889 986 997 310 449 157 744",
        "output": "15\n418\n994\n82\n87\n30\n55\n86\n70\n7\n32\n61\n3\n69\n48\n77\n33\n90"
      },
      {
        "input": "36 425 961 799 855 974 991 390 409 248 853 195 830 578 881 931 983 328 501 784 910 878 894 544 639 177 468 671 963 764 880 295 910 475 606 958 999 906 953 55 128 318 820 222 860 290 459 400 486 714 813 656 915 43 351 202 221 415 993 42 643 900 930 948 965 349 427 701 941 327 375 192 730",
        "output": "9\n469\n991\n20\n28\n35\n4\n17\n25\n11\n19\n3"
      },
      {
        "input": "89 187 285 402 673 943 987 744 893 859 893 863 936 650 990 659 867 721 900 992 997 962 979 539 974 659 861 831 981 775 936 640 747 970 1000 123 169 41 657 650 927 439 575 627 817 800 813 393 964 64 921 121 781 268 276 494 792 415 696 684 724 629 951 919 956 738 805 243 976 235 427 541 863 154 166 840 856 374 396 576 851 528 748 849 866 445 834 984 997 986 992 872 900 58 501 453 835 122 306 852 864 100 485 263 433 486 497 508 824 459 951 679 713 767 846 514 964 855 869 435 626 966 991 957 993 240 742 732 918 409 631 60 956 606 646 562 682 962 998 705 954 145 888 461 627 311 666 827 887 33 889 733 827 857 946 481 723 134 687 395 969 761 842 221 579 247 556 941 965 805 919 270 446 438 651 404 693 343 732",
        "output": "11\n300\n991\n37\n27\n39\n53\n67\n56\n33\n38\n46\n32\n61"
      },
      {
        "input": "24 477 965 851 903 82 918 328 607 431 877 839 930 993 995 492 903 979 983 420 604 977 998 145 237 175 949 425 924 530 901 192 973 189 969 832 916 164 702 367 811 763 766 392 497 247 641 983 999",
        "output": "6\n258\n995\n12\n22\n21\n2\n9\n7"
      },
      {
        "input": "16 667 881 218 384 733 792 103 637 450 994 937 980 478 694 781 937 798 986 621 872 252 375 967 991 46 440 726 792 312 795 975 997",
        "output": "4\n448\n980\n11\n7\n14\n6"
      },
      {
        "input": "17 550 720 957 1000 184 861 40 608 820 869 518 651 294 418 717 898 787 794 888 913 277 859 116 749 18 400 531 958 462 745 531 909 875 879",
        "output": "6\n639\n1000\n13\n6\n9\n5\n10\n2"
      },
      {
        "input": "4 692 796 504 941 373 724 518 963",
        "output": "1\n351\n724\n3"
      },
      {
        "input": "2 777 829 461 982",
        "output": "1\n52\n829\n1"
      },
      {
        "input": "93 787 970 76 273 937 979 378 384 492 643 119 802 184 428 280 793 602 781 815 933 197 326 755 999 741 967 429 921 502 950 2 960 293 717 111 349 653 765 271 383 466 801 183 284 73 448 873 946 156 185 195 516 57 335 312 640 124 626 892 940 439 945 196 539 832 872 251 439 426 491 853 906 521 871 982 1000 593 837 355 860 671 712 687 781 486 885 30 919 618 840 980 983 720 807 678 904 482 958 542 803 558 623 195 674 56 869 438 949 210 991 980 985 978 993 58 488 867 917 323 664 33 275 420 739 408 775 703 898 653 715 866 870 987 988 584 737 542 875 126 868 843 983 182 356 236 523 342 561 79 82 529 770 328 556 243 879 457 602 705 905 432 934 798 921 632 693 230 536 821 926 709 910 787 887 784 931 503 628 618 887 340 430 551 697 966 984",
        "output": "11\n500\n983\n75\n25\n11\n4\n35\n51\n83\n47\n66\n30\n46"
      },
      {
        "input": "24 52 739 630 940 494 509 599 961 215 743 913 996 250 804 262 322 827 949 404 898 383 985 790 922 297 753 97 230 893 917 919 953 927 935 678 977 932 978 641 769 30 676 877 898 555 801 436 969",
        "output": "6\n365\n935\n14\n8\n3\n20\n22\n17"
      },
      {
        "input": "64 645 692 987 999 356 941 297 483 541 755 442 597 27 316 178 719 3 983 990 992 728 932 153 329 702 790 567 766 857 929 532 631 701 870 253 814 479 645 828 856 290 812 392 952 978 987 58 414 499 540 415 438 242 289 612 626 698 886 76 619 567 732 756 982 358 914 598 629 465 519 824 895 702 878 533 632 977 993 49 919 588 740 25 274 293 773 304 501 911 914 562 718 910 982 763 865 30 408 80 924 796 876 116 754 507 750 259 660 871 882 337 456 285 974 659 751 503 786 387 466 619 976 504 929 613 874 803 901",
        "output": "10\n526\n987\n42\n26\n35\n28\n1\n13\n20\n55\n45\n23"
      },
      {
        "input": "76 317 540 289 792 265 886 500 781 749 891 858 877 694 762 807 952 695 972 21 243 100 604 74 997 801 967 897 975 995 998 86 121 861 903 518 864 619 790 83 595 769 896 819 953 60 645 218 729 903 910 954 958 574 916 841 850 501 594 82 647 289 294 601 989 925 941 971 992 461 816 179 361 110 451 589 875 898 923 101 520 975 987 639 978 16 983 984 994 546 771 91 876 199 369 228 502 701 721 864 872 223 490 250 259 826 964 510 903 904 953 408 520 63 739 701 722 106 181 959 972 606 663 764 936 973 991 0 67 477 743 405 819 873 902 921 996 894 898 527 714 702 972 427 442 119 874 538 652 276 711 86 766",
        "output": "15\n357\n998\n64\n16\n52\n31\n72\n29\n61\n49\n28\n50\n69\n33\n26\n41\n15"
      },
      {
        "input": "75 468 886 462 685 465 496 674 720 994 995 404 809 465 567 999 1000 557 892 383 525 687 904 936 968 172 832 711 973 193 610 671 773 313 400 636 979 545 858 939 981 331 469 854 899 861 899 891 952 826 968 686 932 78 574 625 879 46 605 482 484 397 623 508 515 855 920 779 794 24 266 251 567 269 791 817 926 737 799 648 707 456 787 100 938 86 961 402 627 248 730 676 844 448 605 328 351 117 435 162 995 344 773 164 951 150 295 428 559 732 738 173 503 949 958 171 638 174 981 282 935 769 923 575 664 532 608 589 838 42 537 992 997 952 960 901 958 144 240 934 997 968 981 785 970 515 854 946 952 677 970",
        "output": "12\n349\n995\n69\n48\n30\n32\n63\n40\n55\n34\n22\n74\n71\n5"
      },
      {
        "input": "44 344 684 691 905 663 700 274 813 966 987 371 423 770 862 610 858 662 829 356 546 382 875 916 967 23 694 646 951 731 883 254 389 552 622 160 901 801 995 961 990 3 450 836 846 336 776 261 579 70 464 177 700 832 888 443 941 587 628 855 959 617 793 489 514 232 415 278 810 859 950 680 820 447 792 829 831 718 971 457 755 510 650 886 969 802 904 954 974",
        "output": "7\n381\n987\n16\n32\n17\n3\n38\n35\n5"
      },
      {
        "input": "40 668 741 285 785 156 329 989 995 776 948 426 568 995 997 640 756 353 946 403 904 974 989 767 957 991 992 689 892 998 1000 772 880 522 822 836 899 804 864 693 930 761 965 580 657 694 738 668 944 254 535 337 404 390 804 912 992 560 833 203 766 578 593 936 984 247 816 347 965 467 536 430 486 315 376 495 768 18 991 665 786",
        "output": "8\n465\n997\n3\n26\n36\n31\n23\n19\n32\n7"
      },
      {
        "input": "5 33 149 57 655 978 995 175 838 549 569",
        "output": "3\n153\n995\n1\n5\n3"
      },
      {
        "input": "10 606 618 5 515 541 953 185 752 67 294 951 964 933 999 665 847 429 536 565 749",
        "output": "5\n541\n964\n5\n9\n1\n8\n6"
      },
      {
        "input": "7 330 688 719 966 245 753 919 932 547 787 395 948 382 805",
        "output": "2\n371\n932\n1\n4"
      },
      {
        "input": "84 18 259 656 977 611 926 599 989 150 182 348 595 657 828 586 696 511 607 29 270 621 974 938 976 165 276 307 372 301 606 494 848 80 982 351 582 978 991 528 914 600 909 695 876 341 992 495 811 893 957 36 780 276 944 722 806 887 890 150 344 777 985 707 901 694 898 581 696 274 370 129 671 954 986 401 760 736 851 691 721 506 804 578 756 36 163 195 326 928 979 929 992 532 785 976 997 827 938 812 839 338 377 385 972 195 376 844 861 580 982 640 977 976 983 137 515 371 899 980 996 882 984 987 996 456 780 60 977 937 980 578 823 17 183 738 986 917 988 943 967 520 585 573 913 278 902 560 711 547 937 76 528 516 965 998 999 483 820 705 728 559 987 785 874 465 857 218 906",
        "output": "10\n454\n999\n43\n44\n51\n71\n40\n50\n29\n70\n57\n78"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 20 5 10 18 23 0 10 30",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-recursive-split-1",
    "topic": "recursive-split",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "網購訂單遞迴分批",
      "en": "Recursive online order batching"
    },
    "description": {
      "zh": "處理系統收到一組含n件網購訂單的工作。單次處理最多容納2件；若目前一組不超過此數，即直接處理並結束。若超過，就把目前工作分成兩個非空子組，左組取件數的整數下半部，右組取剩餘部分，再對兩組重複同一規則。所有子組都必須處理完畢，不能只選較大或較小的一邊。\n\n每次真正拆分產生3單位額外成本；每個葉節點直接處理的成本等於其件數。請計算最後葉節點數、拆分次數、全部處理與拆分總成本，以及拆分樹最大深度。根節點深度0，子節點深度比父節點多1。必須使用自訂遞迴函式處理子問題，不可直接固定輸出表格。\n\nn≤2時沒有拆分，葉節點數1、成本n、深度0。奇數件拆分時右組比左組多1，兩組件數和必須等於原組。即使兩個子組大小相同，也代表不同組別，需各自計數。n至少為1，不存在空組或無限遞迴。深度指最長根到葉路徑的邊數，不是總呼叫次數。",
      "en": "A job of n items is directly processed if size<=2; otherwise split into floor(x/2) and remaining items, recursively process both. Each split costs 3, each leaf costs size. Report leaves,splits,total cost,max depth (root0). Require recursion. Equal-size children are distinct; depth is edges not call count."
    },
    "variables": {
      "zh": "n件數、x子問題件數、k單組容量、f拆分費；L(x)葉數、J(x)拆分數、C(x)成本、H(x)深度。",
      "en": "n,x,k threshold,f fee; L leaves,J splits,C cost,H depth."
    },
    "definition": {
      "zh": "x≤2時L=1、J=0、C=x、H=0。否則a=⌊x/2⌋、b=x−a；L(x)=L(a)+L(b)，J(x)=1+J(a)+J(b)，C(x)=3+C(a)+C(b)，H(x)=1+max(H(a),H(b))。",
      "en": "Base x<=2: L=1,J=0,C=x,H=0. Otherwise a=floor(x/2),b=x-a; L=sum,J=1+sum,C=3+sum,H=1+max child."
    },
    "input": {
      "zh": "一個整數n，1≤n≤500。",
      "en": "One integer n1..500."
    },
    "output": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "outputFields": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 9、8、41、4。",
      "en": "Example 1 gives 9, 8, 41, 4 in the stated order."
    },
    "hint": {
      "zh": "先處理x≤k的終止條件。",
      "en": "Handle the base case first."
    },
    "starter": "# Your code\n",
    "solution": "make leaves x:Int -> Int\n    if x <= 2\n        give 1\n    a = (x - x % 2) / 2\n    b = x - a\n    l = leaves a\n    r = leaves b\n    give l + r\nmake depth x:Int -> Int\n    if x <= 2\n        give 0\n    a = (x - x % 2) / 2\n    b = x - a\n    l = depth a\n    r = depth b\n    if l > r\n        give l + 1\n    give r + 1\nread n:Int\ncount = leaves n\nsplits = count - 1\nh = depth n\nsay count\nsay splits\nsay n + 3 * splits\nsay h",
    "cases": [
      {
        "input": "17",
        "output": "9\n8\n41\n4"
      },
      {
        "input": "1",
        "output": "1\n0\n1\n0"
      },
      {
        "input": "2",
        "output": "1\n0\n2\n0"
      },
      {
        "input": "3",
        "output": "2\n1\n6\n1"
      },
      {
        "input": "4",
        "output": "2\n1\n7\n1"
      },
      {
        "input": "5",
        "output": "3\n2\n11\n2"
      },
      {
        "input": "500",
        "output": "256\n255\n1265\n8"
      },
      {
        "input": "455",
        "output": "256\n255\n1220\n8"
      },
      {
        "input": "274",
        "output": "146\n145\n709\n8"
      },
      {
        "input": "446",
        "output": "256\n255\n1211\n8"
      },
      {
        "input": "346",
        "output": "218\n217\n997\n8"
      },
      {
        "input": "320",
        "output": "192\n191\n893\n8"
      },
      {
        "input": "53",
        "output": "32\n31\n146\n5"
      },
      {
        "input": "354",
        "output": "226\n225\n1029\n8"
      },
      {
        "input": "213",
        "output": "128\n127\n594\n7"
      },
      {
        "input": "104",
        "output": "64\n63\n293\n6"
      },
      {
        "input": "286",
        "output": "158\n157\n757\n8"
      },
      {
        "input": "267",
        "output": "139\n138\n681\n8"
      },
      {
        "input": "261",
        "output": "133\n132\n657\n8"
      },
      {
        "input": "280",
        "output": "152\n151\n733\n8"
      },
      {
        "input": "45",
        "output": "29\n28\n129\n5"
      },
      {
        "input": "158",
        "output": "94\n93\n437\n7"
      },
      {
        "input": "101",
        "output": "64\n63\n290\n6"
      },
      {
        "input": "342",
        "output": "214\n213\n981\n8"
      },
      {
        "input": "94",
        "output": "62\n61\n277\n6"
      },
      {
        "input": "177",
        "output": "113\n112\n513\n7"
      },
      {
        "input": "157",
        "output": "93\n92\n433\n7"
      },
      {
        "input": "248",
        "output": "128\n127\n629\n7"
      },
      {
        "input": "326",
        "output": "198\n197\n917\n8"
      },
      {
        "input": "289",
        "output": "161\n160\n769\n8"
      },
      {
        "input": "285",
        "output": "157\n156\n753\n8"
      },
      {
        "input": "404",
        "output": "256\n255\n1169\n8"
      },
      {
        "input": "125",
        "output": "64\n63\n314\n6"
      },
      {
        "input": "234",
        "output": "128\n127\n615\n7"
      },
      {
        "input": "489",
        "output": "256\n255\n1254\n8"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "recursion",
      "function"
    ],
    "batch": 20261209
  },
  {
    "id": "case-recursive-split-2",
    "topic": "recursive-split",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "研究樣本分治處理",
      "en": "Recursive specimen splitting"
    },
    "description": {
      "zh": "處理系統收到一組含n件樣本的工作。單次處理最多容納3件；若目前一組不超過此數，即直接處理並結束。若超過，就把目前工作分成兩個非空子組，左組取件數的整數下半部，右組取剩餘部分，再對兩組重複同一規則。所有子組都必須處理完畢，不能只選較大或較小的一邊。\n\n每次真正拆分產生5單位額外成本；每個葉節點直接處理的成本等於其件數。請計算最後葉節點數、拆分次數、全部處理與拆分總成本，以及拆分樹最大深度。根節點深度0，子節點深度比父節點多1。必須使用自訂遞迴函式處理子問題，不可直接固定輸出表格。\n\nn≤3時沒有拆分，葉節點數1、成本n、深度0。奇數件拆分時右組比左組多1，兩組件數和必須等於原組。即使兩個子組大小相同，也代表不同組別，需各自計數。n至少為1，不存在空組或無限遞迴。深度指最長根到葉路徑的邊數，不是總呼叫次數。",
      "en": "A job of n items is directly processed if size<=3; otherwise split into floor(x/2) and remaining items, recursively process both. Each split costs 5, each leaf costs size. Report leaves,splits,total cost,max depth (root0). Require recursion. Equal-size children are distinct; depth is edges not call count."
    },
    "variables": {
      "zh": "n件數、x子問題件數、k單組容量、f拆分費；L(x)葉數、J(x)拆分數、C(x)成本、H(x)深度。",
      "en": "n,x,k threshold,f fee; L leaves,J splits,C cost,H depth."
    },
    "definition": {
      "zh": "x≤3時L=1、J=0、C=x、H=0。否則a=⌊x/2⌋、b=x−a；L(x)=L(a)+L(b)，J(x)=1+J(a)+J(b)，C(x)=5+C(a)+C(b)，H(x)=1+max(H(a),H(b))。",
      "en": "Base x<=3: L=1,J=0,C=x,H=0. Otherwise a=floor(x/2),b=x-a; L=sum,J=1+sum,C=5+sum,H=1+max child."
    },
    "input": {
      "zh": "一個整數n，1≤n≤500。",
      "en": "One integer n1..500."
    },
    "output": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "outputFields": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 8、7、52、3。",
      "en": "Example 1 gives 8, 7, 52, 3 in the stated order."
    },
    "hint": {
      "zh": "先處理x≤k的終止條件。",
      "en": "Handle the base case first."
    },
    "starter": "# Your code\n",
    "solution": "make leaves x:Int -> Int\n    if x <= 3\n        give 1\n    a = (x - x % 2) / 2\n    b = x - a\n    l = leaves a\n    r = leaves b\n    give l + r\nmake depth x:Int -> Int\n    if x <= 3\n        give 0\n    a = (x - x % 2) / 2\n    b = x - a\n    l = depth a\n    r = depth b\n    if l > r\n        give l + 1\n    give r + 1\nread n:Int\ncount = leaves n\nsplits = count - 1\nh = depth n\nsay count\nsay splits\nsay n + 5 * splits\nsay h",
    "cases": [
      {
        "input": "17",
        "output": "8\n7\n52\n3"
      },
      {
        "input": "1",
        "output": "1\n0\n1\n0"
      },
      {
        "input": "3",
        "output": "1\n0\n3\n0"
      },
      {
        "input": "4",
        "output": "2\n1\n9\n1"
      },
      {
        "input": "6",
        "output": "2\n1\n11\n1"
      },
      {
        "input": "7",
        "output": "3\n2\n17\n2"
      },
      {
        "input": "500",
        "output": "244\n243\n1715\n8"
      },
      {
        "input": "384",
        "output": "128\n127\n1019\n7"
      },
      {
        "input": "105",
        "output": "41\n40\n305\n6"
      },
      {
        "input": "195",
        "output": "67\n66\n525\n7"
      },
      {
        "input": "281",
        "output": "128\n127\n916\n7"
      },
      {
        "input": "496",
        "output": "240\n239\n1691\n8"
      },
      {
        "input": "224",
        "output": "96\n95\n699\n7"
      },
      {
        "input": "263",
        "output": "128\n127\n898\n7"
      },
      {
        "input": "145",
        "output": "64\n63\n460\n6"
      },
      {
        "input": "66",
        "output": "32\n31\n221\n5"
      },
      {
        "input": "443",
        "output": "187\n186\n1373\n8"
      },
      {
        "input": "330",
        "output": "128\n127\n965\n7"
      },
      {
        "input": "383",
        "output": "128\n127\n1018\n7"
      },
      {
        "input": "75",
        "output": "32\n31\n230\n5"
      },
      {
        "input": "76",
        "output": "32\n31\n231\n5"
      },
      {
        "input": "486",
        "output": "230\n229\n1631\n8"
      },
      {
        "input": "497",
        "output": "241\n240\n1697\n8"
      },
      {
        "input": "264",
        "output": "128\n127\n899\n7"
      },
      {
        "input": "115",
        "output": "51\n50\n365\n6"
      },
      {
        "input": "420",
        "output": "164\n163\n1235\n8"
      },
      {
        "input": "207",
        "output": "79\n78\n597\n7"
      },
      {
        "input": "428",
        "output": "172\n171\n1283\n8"
      },
      {
        "input": "113",
        "output": "49\n48\n353\n6"
      },
      {
        "input": "27",
        "output": "11\n10\n77\n4"
      },
      {
        "input": "417",
        "output": "161\n160\n1217\n8"
      },
      {
        "input": "71",
        "output": "32\n31\n226\n5"
      },
      {
        "input": "193",
        "output": "65\n64\n513\n7"
      },
      {
        "input": "152",
        "output": "64\n63\n467\n6"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "recursion",
      "function"
    ],
    "batch": 20261209
  },
  {
    "id": "case-recursive-split-3",
    "topic": "recursive-split",
    "category": "functions",
    "level": 4,
    "title": {
      "zh": "伺服器工作遞迴分派",
      "en": "Recursive job distribution"
    },
    "description": {
      "zh": "處理系統收到一組含n件工作的工作。單次處理最多容納4件；若目前一組不超過此數，即直接處理並結束。若超過，就把目前工作分成兩個非空子組，左組取件數的整數下半部，右組取剩餘部分，再對兩組重複同一規則。所有子組都必須處理完畢，不能只選較大或較小的一邊。\n\n每次真正拆分產生7單位額外成本；每個葉節點直接處理的成本等於其件數。請計算最後葉節點數、拆分次數、全部處理與拆分總成本，以及拆分樹最大深度。根節點深度0，子節點深度比父節點多1。必須使用自訂遞迴函式處理子問題，不可直接固定輸出表格。\n\nn≤4時沒有拆分，葉節點數1、成本n、深度0。奇數件拆分時右組比左組多1，兩組件數和必須等於原組。即使兩個子組大小相同，也代表不同組別，需各自計數。n至少為1，不存在空組或無限遞迴。深度指最長根到葉路徑的邊數，不是總呼叫次數。",
      "en": "A job of n items is directly processed if size<=4; otherwise split into floor(x/2) and remaining items, recursively process both. Each split costs 7, each leaf costs size. Report leaves,splits,total cost,max depth (root0). Require recursion. Equal-size children are distinct; depth is edges not call count."
    },
    "variables": {
      "zh": "n件數、x子問題件數、k單組容量、f拆分費；L(x)葉數、J(x)拆分數、C(x)成本、H(x)深度。",
      "en": "n,x,k threshold,f fee; L leaves,J splits,C cost,H depth."
    },
    "definition": {
      "zh": "x≤4時L=1、J=0、C=x、H=0。否則a=⌊x/2⌋、b=x−a；L(x)=L(a)+L(b)，J(x)=1+J(a)+J(b)，C(x)=7+C(a)+C(b)，H(x)=1+max(H(a),H(b))。",
      "en": "Base x<=4: L=1,J=0,C=x,H=0. Otherwise a=floor(x/2),b=x-a; L=sum,J=1+sum,C=7+sum,H=1+max child."
    },
    "input": {
      "zh": "一個整數n，1≤n≤500。",
      "en": "One integer n1..500."
    },
    "output": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "outputFields": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 5、4、45、3。",
      "en": "Example 1 gives 5, 4, 45, 3 in the stated order."
    },
    "hint": {
      "zh": "先處理x≤k的終止條件。",
      "en": "Handle the base case first."
    },
    "starter": "# Your code\n",
    "solution": "make leaves x:Int -> Int\n    if x <= 4\n        give 1\n    a = (x - x % 2) / 2\n    b = x - a\n    l = leaves a\n    r = leaves b\n    give l + r\nmake depth x:Int -> Int\n    if x <= 4\n        give 0\n    a = (x - x % 2) / 2\n    b = x - a\n    l = depth a\n    r = depth b\n    if l > r\n        give l + 1\n    give r + 1\nread n:Int\ncount = leaves n\nsplits = count - 1\nh = depth n\nsay count\nsay splits\nsay n + 7 * splits\nsay h",
    "cases": [
      {
        "input": "17",
        "output": "5\n4\n45\n3"
      },
      {
        "input": "1",
        "output": "1\n0\n1\n0"
      },
      {
        "input": "4",
        "output": "1\n0\n4\n0"
      },
      {
        "input": "5",
        "output": "2\n1\n12\n1"
      },
      {
        "input": "8",
        "output": "2\n1\n15\n1"
      },
      {
        "input": "9",
        "output": "3\n2\n23\n2"
      },
      {
        "input": "500",
        "output": "128\n127\n1389\n7"
      },
      {
        "input": "269",
        "output": "77\n76\n801\n7"
      },
      {
        "input": "111",
        "output": "32\n31\n328\n5"
      },
      {
        "input": "313",
        "output": "121\n120\n1153\n7"
      },
      {
        "input": "467",
        "output": "128\n127\n1356\n7"
      },
      {
        "input": "487",
        "output": "128\n127\n1376\n7"
      },
      {
        "input": "20",
        "output": "8\n7\n69\n3"
      },
      {
        "input": "351",
        "output": "128\n127\n1240\n7"
      },
      {
        "input": "498",
        "output": "128\n127\n1387\n7"
      },
      {
        "input": "171",
        "output": "64\n63\n612\n6"
      },
      {
        "input": "151",
        "output": "55\n54\n529\n6"
      },
      {
        "input": "427",
        "output": "128\n127\n1316\n7"
      },
      {
        "input": "341",
        "output": "128\n127\n1230\n7"
      },
      {
        "input": "276",
        "output": "84\n83\n857\n7"
      },
      {
        "input": "272",
        "output": "80\n79\n825\n7"
      },
      {
        "input": "109",
        "output": "32\n31\n326\n5"
      },
      {
        "input": "489",
        "output": "128\n127\n1378\n7"
      },
      {
        "input": "179",
        "output": "64\n63\n620\n6"
      },
      {
        "input": "139",
        "output": "43\n42\n433\n6"
      },
      {
        "input": "135",
        "output": "39\n38\n401\n6"
      },
      {
        "input": "361",
        "output": "128\n127\n1250\n7"
      },
      {
        "input": "165",
        "output": "64\n63\n606\n6"
      },
      {
        "input": "167",
        "output": "64\n63\n608\n6"
      },
      {
        "input": "183",
        "output": "64\n63\n624\n6"
      },
      {
        "input": "132",
        "output": "36\n35\n377\n6"
      },
      {
        "input": "420",
        "output": "128\n127\n1309\n7"
      },
      {
        "input": "261",
        "output": "69\n68\n737\n7"
      },
      {
        "input": "76",
        "output": "28\n27\n265\n5"
      },
      {
        "input": "222",
        "output": "64\n63\n663\n6"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "recursion",
      "function"
    ],
    "batch": 20261209
  },
  {
    "id": "case-recursive-split-4",
    "topic": "recursive-split",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "團購商品分組包裝",
      "en": "Recursive group-order packing"
    },
    "description": {
      "zh": "處理系統收到一組含n件團購商品的工作。單次處理最多容納5件；若目前一組不超過此數，即直接處理並結束。若超過，就把目前工作分成兩個非空子組，左組取件數的整數下半部，右組取剩餘部分，再對兩組重複同一規則。所有子組都必須處理完畢，不能只選較大或較小的一邊。\n\n每次真正拆分產生2單位額外成本；每個葉節點直接處理的成本等於其件數。請計算最後葉節點數、拆分次數、全部處理與拆分總成本，以及拆分樹最大深度。根節點深度0，子節點深度比父節點多1。必須使用自訂遞迴函式處理子問題，不可直接固定輸出表格。\n\nn≤5時沒有拆分，葉節點數1、成本n、深度0。奇數件拆分時右組比左組多1，兩組件數和必須等於原組。即使兩個子組大小相同，也代表不同組別，需各自計數。n至少為1，不存在空組或無限遞迴。深度指最長根到葉路徑的邊數，不是總呼叫次數。",
      "en": "A job of n items is directly processed if size<=5; otherwise split into floor(x/2) and remaining items, recursively process both. Each split costs 2, each leaf costs size. Report leaves,splits,total cost,max depth (root0). Require recursion. Equal-size children are distinct; depth is edges not call count."
    },
    "variables": {
      "zh": "n件數、x子問題件數、k單組容量、f拆分費；L(x)葉數、J(x)拆分數、C(x)成本、H(x)深度。",
      "en": "n,x,k threshold,f fee; L leaves,J splits,C cost,H depth."
    },
    "definition": {
      "zh": "x≤5時L=1、J=0、C=x、H=0。否則a=⌊x/2⌋、b=x−a；L(x)=L(a)+L(b)，J(x)=1+J(a)+J(b)，C(x)=2+C(a)+C(b)，H(x)=1+max(H(a),H(b))。",
      "en": "Base x<=5: L=1,J=0,C=x,H=0. Otherwise a=floor(x/2),b=x-a; L=sum,J=1+sum,C=2+sum,H=1+max child."
    },
    "input": {
      "zh": "一個整數n，1≤n≤500。",
      "en": "One integer n1..500."
    },
    "output": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "outputFields": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 4、3、23、2。",
      "en": "Example 1 gives 4, 3, 23, 2 in the stated order."
    },
    "hint": {
      "zh": "先處理x≤k的終止條件。",
      "en": "Handle the base case first."
    },
    "starter": "# Your code\n",
    "solution": "make leaves x:Int -> Int\n    if x <= 5\n        give 1\n    a = (x - x % 2) / 2\n    b = x - a\n    l = leaves a\n    r = leaves b\n    give l + r\nmake depth x:Int -> Int\n    if x <= 5\n        give 0\n    a = (x - x % 2) / 2\n    b = x - a\n    l = depth a\n    r = depth b\n    if l > r\n        give l + 1\n    give r + 1\nread n:Int\ncount = leaves n\nsplits = count - 1\nh = depth n\nsay count\nsay splits\nsay n + 2 * splits\nsay h",
    "cases": [
      {
        "input": "17",
        "output": "4\n3\n23\n2"
      },
      {
        "input": "1",
        "output": "1\n0\n1\n0"
      },
      {
        "input": "5",
        "output": "1\n0\n5\n0"
      },
      {
        "input": "6",
        "output": "2\n1\n8\n1"
      },
      {
        "input": "10",
        "output": "2\n1\n12\n1"
      },
      {
        "input": "11",
        "output": "3\n2\n15\n2"
      },
      {
        "input": "500",
        "output": "128\n127\n754\n7"
      },
      {
        "input": "282",
        "output": "64\n63\n408\n6"
      },
      {
        "input": "138",
        "output": "32\n31\n200\n5"
      },
      {
        "input": "357",
        "output": "101\n100\n557\n7"
      },
      {
        "input": "67",
        "output": "16\n15\n97\n4"
      },
      {
        "input": "393",
        "output": "128\n127\n647\n7"
      },
      {
        "input": "131",
        "output": "32\n31\n193\n5"
      },
      {
        "input": "316",
        "output": "64\n63\n442\n6"
      },
      {
        "input": "69",
        "output": "16\n15\n99\n4"
      },
      {
        "input": "26",
        "output": "8\n7\n40\n3"
      },
      {
        "input": "164",
        "output": "36\n35\n234\n6"
      },
      {
        "input": "151",
        "output": "32\n31\n213\n5"
      },
      {
        "input": "446",
        "output": "128\n127\n700\n7"
      },
      {
        "input": "244",
        "output": "64\n63\n370\n6"
      },
      {
        "input": "273",
        "output": "64\n63\n399\n6"
      },
      {
        "input": "481",
        "output": "128\n127\n735\n7"
      },
      {
        "input": "201",
        "output": "64\n63\n327\n6"
      },
      {
        "input": "115",
        "output": "32\n31\n177\n5"
      },
      {
        "input": "275",
        "output": "64\n63\n401\n6"
      },
      {
        "input": "132",
        "output": "32\n31\n194\n5"
      },
      {
        "input": "161",
        "output": "33\n32\n225\n6"
      },
      {
        "input": "459",
        "output": "128\n127\n713\n7"
      },
      {
        "input": "430",
        "output": "128\n127\n684\n7"
      },
      {
        "input": "253",
        "output": "64\n63\n379\n6"
      },
      {
        "input": "287",
        "output": "64\n63\n413\n6"
      },
      {
        "input": "439",
        "output": "128\n127\n693\n7"
      },
      {
        "input": "211",
        "output": "64\n63\n337\n6"
      },
      {
        "input": "88",
        "output": "24\n23\n134\n5"
      },
      {
        "input": "301",
        "output": "64\n63\n427\n6"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "recursion",
      "function"
    ],
    "batch": 20261209
  },
  {
    "id": "case-recursive-split-5",
    "topic": "recursive-split",
    "category": "functions",
    "level": 5,
    "title": {
      "zh": "影像資料分治壓縮模型",
      "en": "Recursive image splitting"
    },
    "description": {
      "zh": "處理系統收到一組含n件資料單位的工作。單次處理最多容納6件；若目前一組不超過此數，即直接處理並結束。若超過，就把目前工作分成兩個非空子組，左組取件數的整數下半部，右組取剩餘部分，再對兩組重複同一規則。所有子組都必須處理完畢，不能只選較大或較小的一邊。\n\n每次真正拆分產生4單位額外成本；每個葉節點直接處理的成本等於其件數。請計算最後葉節點數、拆分次數、全部處理與拆分總成本，以及拆分樹最大深度。根節點深度0，子節點深度比父節點多1。必須使用自訂遞迴函式處理子問題，不可直接固定輸出表格。\n\nn≤6時沒有拆分，葉節點數1、成本n、深度0。奇數件拆分時右組比左組多1，兩組件數和必須等於原組。即使兩個子組大小相同，也代表不同組別，需各自計數。n至少為1，不存在空組或無限遞迴。深度指最長根到葉路徑的邊數，不是總呼叫次數。",
      "en": "A job of n items is directly processed if size<=6; otherwise split into floor(x/2) and remaining items, recursively process both. Each split costs 4, each leaf costs size. Report leaves,splits,total cost,max depth (root0). Require recursion. Equal-size children are distinct; depth is edges not call count."
    },
    "variables": {
      "zh": "n件數、x子問題件數、k單組容量、f拆分費；L(x)葉數、J(x)拆分數、C(x)成本、H(x)深度。",
      "en": "n,x,k threshold,f fee; L leaves,J splits,C cost,H depth."
    },
    "definition": {
      "zh": "x≤6時L=1、J=0、C=x、H=0。否則a=⌊x/2⌋、b=x−a；L(x)=L(a)+L(b)，J(x)=1+J(a)+J(b)，C(x)=4+C(a)+C(b)，H(x)=1+max(H(a),H(b))。",
      "en": "Base x<=6: L=1,J=0,C=x,H=0. Otherwise a=floor(x/2),b=x-a; L=sum,J=1+sum,C=4+sum,H=1+max child."
    },
    "input": {
      "zh": "一個整數n，1≤n≤500。",
      "en": "One integer n1..500."
    },
    "output": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "outputFields": {
      "zh": "四行 L(n)、J(n)、C(n)、H(n)。",
      "en": "Four lines L(n),J(n),C(n),H(n)."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 4、3、29、2。",
      "en": "Example 1 gives 4, 3, 29, 2 in the stated order."
    },
    "hint": {
      "zh": "先處理x≤k的終止條件。",
      "en": "Handle the base case first."
    },
    "starter": "# Your code\n",
    "solution": "make leaves x:Int -> Int\n    if x <= 6\n        give 1\n    a = (x - x % 2) / 2\n    b = x - a\n    l = leaves a\n    r = leaves b\n    give l + r\nmake depth x:Int -> Int\n    if x <= 6\n        give 0\n    a = (x - x % 2) / 2\n    b = x - a\n    l = depth a\n    r = depth b\n    if l > r\n        give l + 1\n    give r + 1\nread n:Int\ncount = leaves n\nsplits = count - 1\nh = depth n\nsay count\nsay splits\nsay n + 4 * splits\nsay h",
    "cases": [
      {
        "input": "17",
        "output": "4\n3\n29\n2"
      },
      {
        "input": "1",
        "output": "1\n0\n1\n0"
      },
      {
        "input": "6",
        "output": "1\n0\n6\n0"
      },
      {
        "input": "7",
        "output": "2\n1\n11\n1"
      },
      {
        "input": "12",
        "output": "2\n1\n16\n1"
      },
      {
        "input": "13",
        "output": "3\n2\n21\n2"
      },
      {
        "input": "500",
        "output": "128\n127\n1008\n7"
      },
      {
        "input": "462",
        "output": "128\n127\n970\n7"
      },
      {
        "input": "91",
        "output": "16\n15\n151\n4"
      },
      {
        "input": "85",
        "output": "16\n15\n145\n4"
      },
      {
        "input": "408",
        "output": "88\n87\n756\n7"
      },
      {
        "input": "460",
        "output": "128\n127\n968\n7"
      },
      {
        "input": "398",
        "output": "78\n77\n706\n7"
      },
      {
        "input": "38",
        "output": "8\n7\n66\n3"
      },
      {
        "input": "275",
        "output": "64\n63\n527\n6"
      },
      {
        "input": "134",
        "output": "32\n31\n258\n5"
      },
      {
        "input": "290",
        "output": "64\n63\n542\n6"
      },
      {
        "input": "217",
        "output": "57\n56\n441\n6"
      },
      {
        "input": "58",
        "output": "16\n15\n118\n4"
      },
      {
        "input": "415",
        "output": "95\n94\n791\n7"
      },
      {
        "input": "89",
        "output": "16\n15\n149\n4"
      },
      {
        "input": "389",
        "output": "69\n68\n661\n7"
      },
      {
        "input": "321",
        "output": "64\n63\n573\n6"
      },
      {
        "input": "147",
        "output": "32\n31\n271\n5"
      },
      {
        "input": "326",
        "output": "64\n63\n578\n6"
      },
      {
        "input": "150",
        "output": "32\n31\n274\n5"
      },
      {
        "input": "101",
        "output": "21\n20\n181\n5"
      },
      {
        "input": "486",
        "output": "128\n127\n994\n7"
      },
      {
        "input": "380",
        "output": "64\n63\n632\n6"
      },
      {
        "input": "97",
        "output": "17\n16\n161\n5"
      },
      {
        "input": "57",
        "output": "16\n15\n117\n4"
      },
      {
        "input": "375",
        "output": "64\n63\n627\n6"
      },
      {
        "input": "276",
        "output": "64\n63\n528\n6"
      },
      {
        "input": "189",
        "output": "32\n31\n313\n5"
      },
      {
        "input": "167",
        "output": "32\n31\n291\n5"
      },
      {
        "input": "191",
        "output": "32\n31\n315\n5"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "recursion",
      "function"
    ],
    "batch": 20261209
  },
  {
    "id": "case-text-classification-1",
    "topic": "text-classification",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "網購商品標籤分類",
      "en": "Online shopping product tags"
    },
    "description": {
      "zh": "資料庫為每筆商品保存一串以半形逗號分隔的文字標籤。標籤是非空ASCII詞，可能重複；每筆資料至少一個。管理員關注兩種固定標籤「sale」及「new」，希望分類所有記錄並找出最相關的一筆，而不是搜尋整串文字的子字串。\n\n每筆分為只有sale、只有new、兩者都有、兩者皆無四類，分類以是否至少出現一次為準，每筆只歸入一類。相關分數為第一標籤出現次數的2倍加上第二標籤出現次數的3倍；重複標籤仍計入分數。統計全部標籤欄位總數，再找正分數最高的資料編號，平手取最早。若全部分數0，最佳編號−1、分數0。\n\n比對區分大小寫，例如sale與saleX是不同標籤。逗號是分隔符，不算標籤。同筆重複出現分類只計一次，但總欄位數及分數須包含重複出現。輸入沒有空欄或空白，不需處理CSV引號規則。使用SE時必須匯入text並使用text.split。",
      "en": "Each item has comma-separated nonempty ASCII tags. Audit exact case-sensitive tags \"sale\" and \"new\", not substrings. Classify by presence, score=2*count(first)+3*count(second), count all tags and earliest best positive score. None gives -1,0. SE requires text.split."
    },
    "variables": {
      "zh": "n記錄數、s_i第i筆標籤串；a_i,b_i為兩目標出現次數，S_i相關分數、F全部欄數、I最佳編號、M最高正分數。",
      "en": "n,s_i tag string,a_i,b_i counts,S_i score,F tags,I best ID,M max positive."
    },
    "definition": {
      "zh": "S_i=2a_i+3b_i；F=Σ各筆分割後欄位數；分類依(a_i>0,b_i>0)四種組合。M=max(0,S_i)，若M>0則I=min{i:S_i=M}，否則−1。",
      "en": "S_i=2a_i+3b_i; F=sum tag counts; four presence classes; M=max(0,S_i),I=first positive max else -1."
    },
    "input": {
      "zh": "n後接n個逗號分隔標籤串；1≤n≤100，每串1–12個標籤，每標籤1–16個英數字。",
      "en": "n then n comma-separated strings; n1..100,1..12 tags,1..16 alphanumeric chars each."
    },
    "output": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "outputFields": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、1、1、1、6、1、7。",
      "en": "Example 1 gives 1, 1, 1, 1, 6, 1, 7 in the stated order."
    },
    "hint": {
      "zh": "先分割再逐欄比對完整標籤。",
      "en": "Split then compare exact tags."
    },
    "starter": "use text\n# Your code\n",
    "solution": "use text\nread n:Int\nfirst_only = 0\nsecond_only = 0\nboth = 0\nneither = 0\ntotal = 0\nbest = 0\nbest_id = -1\nfor i in 1..n\n    read raw:Text\n    parts = text.split raw \",\"\n    a = 0\n    b = 0\n    total += parts.len\n    for j in 0..(parts.len - 1)\n        tag = string parts[j]\n        if tag == \"sale\"\n            a += 1\n        if tag == \"new\"\n            b += 1\n    if a > 0 and b > 0\n        both += 1\n    else if a > 0\n        first_only += 1\n    else if b > 0\n        second_only += 1\n    else\n        neither += 1\n    score = 2 * a + 3 * b\n    if score > best\n        best = score\n        best_id = i\nsay first_only\nsay second_only\nsay both\nsay neither\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "4 sale,sale,new sale new saleX",
        "output": "1\n1\n1\n1\n6\n1\n7"
      },
      {
        "input": "1 saleX",
        "output": "0\n0\n0\n1\n1\n-1\n0"
      },
      {
        "input": "1 sale",
        "output": "1\n0\n0\n0\n1\n1\n2"
      },
      {
        "input": "1 new",
        "output": "0\n1\n0\n0\n1\n1\n3"
      },
      {
        "input": "100 sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale sale,new,sale",
        "output": "0\n0\n100\n0\n300\n1\n7"
      },
      {
        "input": "5 other,sale NEW,sale,sale,saleX,saleX,NEW,NEW NEW,NEW,new,other,other,other,new,saleX,sale,new,NEW other,other,new,other,saleX new,sale,sale,sale,NEW,NEW",
        "output": "2\n1\n2\n0\n31\n3\n11"
      },
      {
        "input": "96 sale,sale,new,NEW new sale,sale,other,sale,new,sale,saleX,other,new,other other,sale,other,NEW,sale,NEW NEW,NEW,NEW,sale,other new,other,saleX,new,saleX,other,new,sale,other,new sale,NEW,new NEW,new sale,saleX,new,other,sale,other,other NEW,other,sale,other,new,sale,NEW,sale,saleX,other,saleX,other sale,other,saleX NEW,new,other NEW,other,other,NEW,new,saleX,other,NEW,saleX,sale,new,sale other,NEW,saleX,saleX,other,new sale,saleX,new,NEW,NEW NEW,other,NEW,saleX,NEW,sale,other,NEW,sale NEW,other,NEW,sale,saleX,new,other sale,sale,new,saleX new NEW,sale,other,NEW,sale,NEW,sale,sale,NEW,sale,sale,new NEW,saleX,new,sale,NEW,NEW,new,NEW,NEW,other new,other,new,NEW,sale new,saleX,other,sale,NEW,other,new,NEW,NEW,new,new new,NEW other,other,sale,NEW sale,NEW,NEW,saleX,sale,other,other,sale,sale,NEW other,NEW,saleX,other,other,new other,other,other,new,other,new,new new,new,new,new,new,sale,other,NEW,new,sale,new sale,NEW,new,NEW,new,other,new,other,saleX,NEW,other,other new,NEW,saleX,new,sale,new,other,NEW other,sale,sale,new sale,new,other,NEW,NEW,NEW,other NEW,NEW,new,sale,sale,new sale,saleX,new,NEW,other,sale,new,sale,saleX,saleX,other,NEW new,other saleX,NEW,saleX,new,other,sale other,saleX,NEW,new,new,saleX,new sale other,sale,NEW,other NEW,sale,saleX,other,NEW,sale,NEW NEW,saleX,other,new,new,saleX,saleX,sale,sale,sale,NEW,new new,other,NEW,sale NEW,other,new,sale,new,NEW,other,NEW,new,saleX,other,sale new,sale,NEW,new,NEW,other,other,sale,NEW,NEW other,other,new new,other,new,sale other,other,saleX sale,saleX,NEW,new,sale,other,saleX,new,new,other new,saleX,sale sale,new,saleX,saleX,NEW,other,other,new,other new,NEW,other,sale,new new,sale,NEW,NEW other,new,NEW,sale,NEW,other,other,saleX,saleX,sale new,other,saleX,new,sale,sale,other NEW,sale,new,other saleX,sale,sale,NEW,new,NEW saleX,new,sale,NEW,NEW,sale,sale,sale,NEW,NEW,other saleX new,new,other,sale,saleX,saleX,NEW,sale,other sale,other,NEW,saleX,saleX saleX,other,new,other,saleX,new,NEW,sale,sale,saleX,saleX NEW,NEW,other,other,sale,saleX,sale,sale,NEW sale,saleX,other,other,NEW,saleX,other,new,other,NEW,NEW,other other,sale,sale,saleX,new,saleX,NEW,NEW,other,sale saleX sale,NEW,NEW,other,other,other,new,new,saleX,new,NEW,other new,other,sale,other,new,other,other,other saleX,new,NEW NEW,NEW,NEW,other,sale,sale,sale,sale,saleX,saleX,sale new,NEW,NEW,new,new,saleX,sale,NEW saleX,other,other,sale,other,other,saleX,sale,saleX,new,NEW,new other,new,sale,saleX saleX saleX,saleX,saleX NEW sale,other NEW NEW new,other,other,NEW new,saleX,NEW,saleX,NEW,NEW other,other,NEW,new,new sale,other,sale,sale sale,sale,NEW,sale,NEW,new,NEW,other NEW,new,sale,new,new,other,other new,NEW,NEW other,new,saleX,other,new,NEW,saleX,saleX,sale,saleX other,other,NEW,NEW,new,saleX,sale,other,sale,sale,new,new NEW,sale,other,other,saleX,saleX,sale saleX,other,other,saleX,saleX,new,saleX,sale NEW other,saleX,NEW,sale,saleX,saleX,NEW,saleX sale,other,NEW,new,saleX,saleX,other,new,saleX other,sale,new,other,other,NEW,new,new other sale,other,other,saleX,saleX,saleX,saleX,NEW",
        "output": "17\n16\n53\n10\n615\n29\n25"
      },
      {
        "input": "29 saleX,saleX,new,other,new,saleX,sale,sale,other,other NEW,new,new,other,new,other,other,NEW,new,saleX,NEW,new saleX,NEW,sale,NEW,saleX,NEW,other,new,NEW,sale,other sale,saleX,sale new,saleX,sale,sale,saleX,new,other,sale,sale sale,NEW,new,NEW,new,sale,sale,other,new sale,other,saleX,NEW,other,other,other,sale saleX,sale,saleX sale,saleX,new,saleX,saleX,sale,other,other,other,NEW,other sale,new other,sale,NEW,other,other,new sale,NEW,sale saleX,NEW,other,new,sale,other,NEW,new,sale sale,sale,other,sale,new,other,NEW,saleX,new saleX,NEW,other,new,saleX,other,NEW,new,saleX,saleX,other,new sale,saleX,saleX,NEW,sale,sale,sale,saleX,sale,saleX,saleX,saleX new,saleX,saleX,saleX,sale,other,sale,saleX,new,other new,other,saleX,sale,other,other,saleX,sale,new sale,sale sale,NEW,sale,other new,other,other,NEW,other,other,new,sale,saleX,saleX,NEW,saleX other,NEW,NEW NEW,saleX,other,other,saleX,saleX new,saleX,sale,new,new new,NEW,saleX,saleX,saleX,sale,new,sale,sale other,saleX,sale,saleX,new,saleX saleX saleX,NEW,sale,saleX,NEW,NEW,other,NEW,NEW,new,saleX,NEW other,NEW,new,other,NEW,sale,other",
        "output": "7\n2\n17\n3\n215\n2\n15"
      },
      {
        "input": "2 other,sale,sale,saleX,NEW,sale,new,new,other,saleX,NEW NEW",
        "output": "0\n0\n1\n1\n12\n1\n12"
      },
      {
        "input": "53 new,sale,sale,saleX,sale,NEW,NEW,sale,new,sale,sale new,saleX,saleX other,sale,NEW,new,NEW,NEW,other,new saleX,other,other sale,new,saleX,new,other,other,sale,NEW,saleX,other,saleX,NEW NEW,other,saleX,other,other,NEW,new,other,saleX,NEW,sale new,other,other,new,new,other,sale,new,new,saleX,sale new,saleX,new,sale,sale,other,NEW,saleX,sale,saleX,new NEW,sale,saleX,saleX,other,saleX,other,new,sale,sale new,saleX,new,new,sale,new new,NEW,saleX,other other,saleX,other other,sale,saleX,NEW,NEW,saleX,other,other,new,sale saleX,sale,NEW,sale,new,new,other,new,saleX,NEW,sale new NEW,sale,other,saleX,new,sale,sale,saleX other,sale,sale,other,other,new NEW,sale,NEW,NEW,new,new,sale,other,sale,saleX other,NEW,other,saleX,sale saleX,new,sale,NEW other other,NEW,saleX,NEW,new,sale,sale,other,saleX saleX,sale,new,other,sale,NEW,NEW,NEW,new,other saleX,other other,other,new,other,other,sale NEW,sale,sale,other,saleX,new,saleX,sale,other,saleX other,new new,NEW,other,new,saleX,new,other,sale other,NEW,new,NEW,sale,sale,NEW,sale,NEW,other other,NEW,saleX,NEW,other,new,other,saleX other,saleX,NEW,saleX,new,new,sale,new,new NEW,sale,NEW,new,new,other new,other,NEW,saleX,other,sale,NEW,other,saleX,new NEW,sale,sale,new,NEW,other,sale,other,saleX other,saleX,new,other sale,sale,new sale,sale,other,new other,sale,other,new,saleX,new,saleX,NEW,NEW,new,other new,NEW,NEW,saleX,sale,sale,other,saleX,sale new,NEW,new,saleX,new,other,NEW,saleX,new,NEW,saleX sale,NEW saleX,saleX,other,other,other,other other,sale,sale,new,NEW,saleX,saleX,new,NEW,other,sale,sale new,new,sale,other,NEW,saleX,NEW,sale,other,other other,other sale,new,sale,NEW,saleX,other,NEW sale,sale,NEW,saleX saleX,other saleX,new,NEW other,other,sale,saleX,other,saleX,sale new,NEW,saleX,NEW,new,sale,saleX,new,new,other,sale sale sale,saleX,new,NEW,saleX",
        "output": "5\n8\n33\n7\n362\n7\n19"
      },
      {
        "input": "39 saleX,sale,saleX,new,other,new,NEW,saleX,saleX,NEW,sale,new saleX,other,other,NEW,saleX,other,NEW saleX,sale,sale,new,new,other,NEW,NEW,other sale,saleX,new sale,sale,NEW,other,new,NEW,saleX saleX,new,new sale,NEW,saleX,saleX,new,NEW,NEW,other,saleX,new,NEW saleX,NEW new,saleX NEW,NEW,new saleX,other,other,sale NEW,new,other saleX,new saleX,other,NEW,saleX,saleX,saleX,other,new,NEW sale,new,other,sale,saleX,other,sale,sale saleX,other,saleX,new,new,saleX,new,saleX sale sale,other,new,saleX,NEW,new,new,sale other,sale,other,sale,NEW,new other,new,NEW,sale new,new,new,other,other,NEW,other,NEW,other,sale,sale,NEW other,saleX,NEW,sale,other,new,sale,new,sale,NEW,new,sale saleX,other,sale,sale,new,other,new,new saleX,other,new other,other,sale saleX,new,saleX,saleX other,saleX,new,NEW,NEW,new,NEW,other,other saleX,sale,NEW,new,other NEW,sale,saleX,new,NEW,new,new new,saleX,other,other,saleX,sale,sale new,NEW,saleX,NEW,sale,new,new,NEW,new other,new,saleX,other,other,saleX,NEW,new,NEW sale saleX,sale,sale,new,new,other,new,sale sale,new,other,NEW,new,other,saleX,sale,new NEW,sale,NEW,new,saleX,sale,other saleX,sale,new new,other,sale,new,saleX,sale other,other,saleX,new,NEW,other",
        "output": "4\n12\n21\n2\n240\n22\n17"
      },
      {
        "input": "10 NEW,other,new,other,other,new saleX,sale,sale,saleX,sale,sale,other,new new,sale,NEW,other,new,NEW,sale,sale saleX,sale,saleX,new,NEW,other,other,other,sale sale,NEW,NEW new,sale,NEW,sale,other,new,saleX,other,sale,other,other,sale saleX,NEW NEW,saleX,saleX,other,sale,sale,other,saleX,other,NEW,sale,saleX saleX,NEW,sale,sale,other,saleX saleX,sale,saleX,NEW",
        "output": "4\n1\n4\n1\n70\n6\n14"
      },
      {
        "input": "92 new,NEW NEW,new,sale,sale,sale,NEW,other,NEW,other,NEW new,new,other,new,other,new saleX,other,new,other,NEW,saleX,other,other NEW,NEW,new,NEW saleX,saleX,other,new,saleX,NEW,NEW,other,new NEW,sale,new,new,NEW,NEW,new,saleX,other,NEW NEW,saleX,sale,new,saleX,new,new,sale,other,sale,sale new,NEW,new,new NEW,new,saleX NEW,other,sale,sale,new,new,NEW saleX,other,sale,sale,saleX,saleX sale,NEW,sale,other,other,saleX,NEW,other,NEW,other sale,NEW,saleX,saleX,saleX,other,sale,NEW,sale,NEW,new,saleX saleX,sale,sale,other,sale,sale,saleX,sale,saleX NEW,new,NEW,NEW,other NEW,NEW,other,other,new,other,NEW,NEW,saleX,other sale sale,saleX,other,NEW,NEW saleX,sale other,saleX,other sale new,NEW,NEW,NEW,sale,sale,saleX,sale,other,saleX,new sale,other,NEW,new,sale,sale,other,new,NEW,new,sale saleX,NEW,saleX,new new,other,sale,sale,sale,NEW,NEW saleX,sale,saleX,new,saleX,NEW,saleX,sale,other,other,sale,saleX NEW,other,saleX,other,saleX,new,other,saleX sale,sale,NEW,sale,NEW,saleX,saleX other,saleX,new,sale,new,NEW,new saleX,saleX,other,NEW,new,saleX,NEW,sale,sale,NEW,saleX,saleX sale,other,sale,other,NEW,sale sale,NEW,other,NEW,new,NEW,saleX,NEW,NEW other,sale,saleX,sale,sale,NEW,saleX other,new,sale,sale,saleX,other,sale,other,other,other,saleX new,new,saleX,other,saleX NEW,new other,new,saleX,saleX,other,NEW,NEW,NEW,NEW,saleX new,other,NEW,new,NEW,saleX,new,NEW,sale,other other,NEW,NEW,saleX new,new,NEW,NEW,saleX NEW,saleX,other,sale,saleX,sale,new,new,new,NEW,sale new,NEW other,other,new,sale,saleX,NEW,NEW,new,new,NEW other,other,other,new,sale,NEW,other,new,sale,new,new,saleX new,NEW,new,NEW,NEW,new,other new,NEW,sale,sale,new,NEW saleX,saleX,sale,saleX,saleX,sale,sale other,sale,saleX,new,new,NEW,NEW sale saleX,new,saleX,NEW,NEW,other,sale,other,saleX,sale other,other,sale,new,new,new,NEW,NEW NEW,sale,sale,sale,sale,new,saleX,new,other new,sale sale,new,sale,NEW,other saleX,sale new,other sale,new,other,saleX,NEW,sale,saleX,new saleX other,new,sale,new,NEW NEW,NEW,saleX,saleX,saleX,other,other,NEW,other,saleX sale,new sale,other,new,saleX,saleX,other,other,NEW,NEW,NEW,NEW,new new,other,sale,sale sale,NEW,other,saleX,saleX,sale,saleX,saleX,other,other,new new,other,NEW,NEW,new,other,saleX,sale,saleX,other,NEW NEW,other,other,saleX,new,other,NEW,saleX,saleX,other other,sale,other,other other,other,new,saleX,sale,new,sale,sale,saleX,sale saleX,NEW,NEW,new,saleX,saleX,other,sale,new sale,NEW,sale,NEW,NEW,other,new,new,NEW sale,other,other,sale new,NEW,sale,new sale,sale new,saleX NEW,NEW,saleX,sale,other,new,NEW,saleX,sale,NEW new,sale,NEW,sale NEW,other,saleX,NEW,sale,new,NEW saleX,new,saleX,new,NEW,NEW,sale,saleX,sale,saleX,saleX,saleX new,NEW,sale,sale,NEW,other,saleX,sale,other,other,sale,sale new,sale,other,new,sale,new,other,saleX,new,sale,saleX sale,other,saleX other,NEW,other,new,saleX,new,other saleX,other,NEW,NEW,sale NEW,new,sale,new,new,sale,other,other,new,NEW NEW,saleX NEW,sale,saleX,sale,other new,new,NEW,other,saleX,new,saleX,new,saleX,new,other new other,NEW,sale,NEW,saleX,sale,other NEW,new,other other,saleX,new,NEW,NEW,NEW,other",
        "output": "20\n25\n42\n5\n622\n81\n18"
      },
      {
        "input": "4 NEW,saleX,other,other,sale,new,saleX,other,NEW,new,new saleX,sale,new,new,new,new,sale saleX,NEW,other,new,other,new,other,new,new other,NEW,NEW",
        "output": "0\n1\n2\n1\n30\n2\n16"
      },
      {
        "input": "68 NEW,sale,saleX,other,new,saleX,new,sale,NEW saleX,other,sale,saleX,new,sale,saleX,new,sale,new,sale,other saleX,new,other saleX sale,other,new,new,sale,sale other,sale,NEW,saleX,NEW,new,other,sale,new,sale sale,new,NEW,NEW,sale,NEW,new,other,NEW,other,other NEW,NEW,new,new,NEW,new,sale,other,sale,sale,NEW,other other,new,saleX,new,new,saleX,sale,NEW,new,new,new,sale new,NEW,saleX,NEW,other,sale,other,saleX new saleX,saleX,other,sale,saleX sale,other,other,sale sale,new,saleX,other new,other,other,other,NEW,sale,new,saleX,NEW,NEW,NEW saleX,sale,sale,sale,sale,sale,new,other,NEW,sale,new saleX,saleX,saleX,other,saleX,NEW,other,sale other,other,other,sale,new saleX new,sale,new,NEW,sale,new,sale,other other,NEW sale,other,new,other,saleX,NEW,sale new,saleX NEW,sale,NEW,NEW,sale,new,sale,saleX,saleX,sale,other,new saleX,NEW,other,sale,sale,new,sale,NEW,sale,saleX,sale,other new,other,other,new,other,sale,NEW saleX,other,other,new,sale,sale,new,saleX other new,new,saleX,other,new,saleX,saleX,saleX new sale,NEW,sale,new,saleX,new,sale,new,NEW,NEW,new,new other,sale,new,sale,NEW,new,saleX,sale,sale,saleX other,saleX,sale,saleX,new,other saleX,saleX,NEW,sale,sale,other,NEW,new,sale,sale,new,other other,new,new,saleX,saleX,NEW,saleX,NEW saleX,other,other,saleX,other,NEW,new saleX other,NEW,new,other other,new saleX,saleX,new,other other,other,NEW,other,new,sale saleX,saleX,sale,other,new NEW,new,sale,other,NEW,saleX,new,new,NEW,saleX,new,saleX NEW,NEW,sale,NEW,other,sale,new sale,sale,sale,new sale,other,sale sale,new,other,saleX,saleX,NEW,NEW sale,sale,other,NEW,saleX,other saleX,other,other,other,other,NEW,new,new,saleX,sale other,saleX,sale,NEW,saleX,other,sale,sale NEW,other,new,saleX,saleX,sale saleX,NEW,sale,sale,sale,NEW,other,saleX,new,new,NEW,other new,sale,saleX,other,NEW,sale saleX saleX,NEW,saleX,other other,sale,saleX,saleX,new,other,other,new,saleX,NEW,new,saleX new,other,new,other,new,other,new,other NEW new,other,saleX,saleX,NEW,NEW,NEW,sale saleX,saleX,other sale,NEW,new,new,sale,other,saleX,saleX,saleX,saleX,sale,new other,NEW,NEW,sale,NEW,saleX,NEW,sale saleX,new,sale,NEW,saleX NEW,NEW,NEW other,NEW,other,NEW,NEW,sale,sale,saleX,saleX saleX,NEW,new,other,other,new,saleX,new,sale sale,NEW,new,other saleX,sale,sale,sale,new,new",
        "output": "8\n11\n39\n10\n453\n9\n22"
      },
      {
        "input": "59 other,NEW,sale,other,sale,other sale other,new,other,other,saleX,NEW,NEW,saleX NEW,saleX,other,new,NEW,new,saleX,saleX,saleX,NEW other NEW,new,sale,sale,new,NEW,saleX,new,other,NEW,new,other saleX,sale NEW NEW,NEW sale,new,sale,saleX sale,saleX,saleX,other,saleX,saleX saleX,saleX,new,NEW NEW,saleX,new,new,saleX,NEW,other,NEW,NEW,NEW other,other,new,sale,other,saleX,other,sale,saleX,new,NEW NEW,sale other,new,other,sale new,other,NEW,other,sale,new,other,sale,sale,NEW,NEW NEW,saleX,new,sale,NEW,other,NEW,sale,new,sale,new,saleX new,sale,sale,NEW,NEW,sale,NEW sale,NEW,other,NEW,sale,other,new saleX,new,new,other,new,saleX,saleX,NEW,new,new,saleX sale,other new,sale,new,other,new other,NEW,other,saleX,other,NEW,saleX,NEW NEW,NEW,NEW,other,other,other,new,saleX,sale sale,saleX,other,saleX,new,new new,saleX,saleX,other,NEW,other,new,saleX,other,saleX,new,new NEW,new,NEW,sale,sale,sale,sale,other,other,other,other,NEW sale,NEW,other,NEW,sale,saleX,new,other,new,saleX,sale,saleX new,new,saleX,new NEW,NEW,saleX,new,sale,sale,saleX saleX,NEW,saleX,other sale,other,other,saleX,sale,NEW,other,saleX,NEW,NEW,saleX sale,sale,sale NEW NEW,other,saleX,new,new,NEW saleX,other,saleX,saleX,new,NEW,saleX saleX,other,saleX,other,NEW,NEW,sale,other sale,new,saleX,other,other,new,NEW,other,new new,other,saleX,saleX,NEW,NEW,sale,sale,saleX,other,other,NEW new,sale,sale,saleX,sale,NEW,other,sale,NEW,sale,sale,sale other,new NEW,NEW,NEW,saleX,other,new,new,saleX,saleX,other saleX,sale,other,sale,sale,sale,saleX,sale,new sale,other,NEW,new,NEW,new,saleX,other,other,new,sale other,other,sale,saleX,sale,NEW,new,new,sale,saleX,other other,saleX,NEW,other,other,other,other,other,sale,NEW,NEW,NEW new,saleX,sale,other NEW,saleX,saleX,sale,other,new,new,other,NEW,new,other,new sale,saleX,new,NEW,sale,other,new,other NEW,new,new,NEW,new,NEW,new,new,new,sale NEW,sale,new,new,NEW,sale,NEW other,new,sale,NEW,NEW,saleX,new other saleX,other,other,sale,NEW,other NEW,other,other,saleX,other,other,sale,NEW,new,sale saleX,other,new,sale,new,sale,sale,new,NEW,sale,sale new,sale,other,saleX,new,saleX,sale,saleX,saleX new,saleX,NEW,saleX,NEW,NEW,NEW",
        "output": "11\n12\n29\n7\n429\n51\n20"
      },
      {
        "input": "24 sale,new,sale,sale,other,other,other,NEW,saleX,saleX,NEW new,new,new,sale,saleX,sale,sale,saleX,NEW,other,sale,saleX sale,other,NEW other,new,new,NEW,other,sale,saleX,other,new,other,new other,sale,NEW,saleX,new,new,NEW,sale other,NEW,other,NEW,new,NEW,saleX,other,NEW,NEW,sale,NEW saleX,new NEW,saleX,NEW,NEW sale,sale,saleX,new,NEW,saleX,other,new,sale,saleX,new,new sale,NEW,other,NEW,sale,NEW,other,other sale,saleX,NEW,sale,NEW,sale,other new,saleX,new,sale,other,sale,new,new sale,other,other,saleX,NEW sale,saleX,other,saleX,new other,saleX,NEW saleX,NEW,sale,sale,NEW,new,sale,other other,NEW sale NEW,saleX,sale,saleX,sale,NEW,NEW,other,new,sale new,new,new,saleX,saleX,other,saleX,saleX,NEW NEW,NEW,NEW,sale,sale,other,new,sale,saleX,saleX,saleX,other NEW,saleX,new,saleX,sale,saleX,sale,saleX other,NEW,sale,NEW,sale,saleX,NEW,sale,sale,other sale,NEW,saleX",
        "output": "7\n2\n12\n3\n174\n9\n18"
      },
      {
        "input": "62 NEW,sale,saleX,sale,sale,NEW,saleX,new,NEW,new,saleX,saleX saleX,NEW,other,saleX,saleX,sale,sale,saleX,other,other other,other,new,new,new,sale,saleX,other other NEW,saleX,sale,other other,sale,saleX,saleX NEW,other,saleX,sale,NEW,new,saleX sale,other,sale,saleX,NEW,saleX,saleX,new,saleX,other,saleX NEW,other,other,NEW other,other,sale,NEW,sale,new NEW,other,sale,saleX other,NEW,NEW,new sale,sale,NEW,NEW,other,new,saleX,new,new,other,saleX,saleX saleX,NEW,saleX,saleX,sale,other,saleX,sale,new,new,saleX,sale saleX,saleX,new,saleX,NEW,saleX,NEW,sale,other,new,saleX new,NEW,new,other,NEW saleX,sale,new saleX,other,new,saleX,other,sale,other,NEW,new,other,other,sale sale,saleX,sale new,saleX,sale,other new sale,NEW,sale,sale,new,saleX,new,new,saleX,sale sale,sale,NEW,NEW,other,new,saleX,saleX,new,sale,NEW saleX,sale,new,new,new,other,other,new sale,saleX,other,new NEW,sale,other,other,sale new,new new,other NEW,new sale,NEW,other,sale other,other,saleX,other,new,other saleX sale,saleX,sale,saleX,new new saleX,sale,sale,NEW,other saleX,other NEW,sale,saleX,other,sale,NEW,other saleX,NEW,NEW new,saleX,saleX,saleX,saleX,saleX,new,NEW,NEW new,saleX,sale,other,saleX,new,new,new,sale,other,saleX,NEW NEW,NEW,new other,sale,saleX sale,sale,sale,other other,new new,saleX,sale,NEW,saleX new,other,saleX,saleX,saleX,new,NEW,other,saleX,saleX,other new,NEW,NEW new,new,new,new,saleX,NEW,saleX saleX,new,new,other,sale,saleX,other,NEW,sale,other,NEW,other new,new,saleX,saleX,other,NEW,other,new,sale,NEW saleX,other,new,new,other,new,sale saleX,other,saleX,saleX saleX,NEW,other,other,sale,new,saleX,other,saleX,NEW,new other,sale,new,sale other,new,NEW NEW,new,saleX,new,saleX,new NEW,sale,sale,NEW,new,sale,new,other,sale,NEW,sale,new saleX,NEW,NEW,new,new,new,sale,saleX,sale,other,saleX NEW,other NEW,saleX,other NEW,sale,sale,saleX,NEW,NEW,NEW,new,new,NEW,other NEW,saleX,saleX,new,other",
        "output": "11\n17\n26\n8\n376\n57\n19"
      },
      {
        "input": "57 NEW,NEW,new,NEW,new,saleX NEW,NEW,saleX,other,NEW,new sale,new,NEW,NEW,new,other,saleX,sale,sale,saleX,new,saleX other,saleX,new,other,NEW,saleX,sale,saleX,new,other new,new,saleX,NEW,other,saleX,NEW other,saleX,NEW,saleX,other NEW NEW,other,saleX,NEW,saleX,saleX,other,new new,new,saleX,sale,new,new,saleX,sale,NEW,NEW sale,NEW,new,other,other,other,other,other,NEW,saleX,NEW,NEW sale,saleX,other,new,saleX,saleX,new,NEW,new,NEW sale,new,new,saleX,saleX,NEW,saleX,sale,sale,new,saleX,saleX saleX,sale,sale,other,other,NEW,other,new NEW,sale,new,other,saleX,sale,other,NEW,saleX,new NEW,sale,new,sale,sale,saleX,saleX,new NEW saleX,NEW,NEW,new,other,NEW,new,saleX,sale,NEW,other other,NEW,other,sale,NEW,new,sale other,saleX,NEW,saleX,other,NEW,new,new,other other,NEW,sale,other,new,NEW,saleX,other,sale other,new,NEW,NEW,sale,saleX other,sale,other,other,NEW new,NEW,sale,sale saleX,sale,saleX,saleX,saleX,saleX,saleX,saleX,saleX,new other,new,saleX,saleX,saleX,new,sale,new,other,other,sale sale,new other,new saleX,other saleX,sale,new,sale,sale,other,sale,new new,sale,new,saleX,NEW,other,sale other,saleX new,sale,NEW,other,other,saleX saleX NEW,other,sale,NEW,NEW,NEW,other,NEW,other saleX,new,other,saleX,other,NEW,NEW,other,saleX,new,NEW,other new,other,sale,NEW,saleX,other,new,sale,sale,saleX other,other,sale,sale,NEW,new,saleX,NEW,other,new,sale NEW,new,sale,other,NEW,NEW new,new,other,NEW,new,other,saleX,sale other,NEW,sale,NEW,NEW sale,sale,other saleX,other,saleX,NEW,saleX,new,other,NEW,new saleX,new,NEW,sale,sale,new,new,new,sale,other,saleX saleX,new,sale saleX,NEW,new,new,new,other,other saleX new,saleX,sale,other,other,sale,sale,NEW,new,other,NEW new,NEW,sale,NEW,NEW,new,NEW,NEW new,sale,sale,other,other,sale saleX,sale,other,new,new,new,saleX,NEW,saleX,other,new,saleX sale,NEW,NEW,NEW,saleX,NEW,NEW,new,saleX,saleX,other,other NEW,sale,other,other sale,other,NEW,other,saleX,sale other,new,saleX,new,new,sale,sale,sale,NEW,sale sale,saleX,other,NEW,new,saleX,new NEW,NEW,NEW,saleX,sale,NEW,saleX,saleX,saleX,sale,NEW,other NEW,NEW,new,saleX,new,saleX,sale,new,sale,saleX,NEW,other",
        "output": "7\n9\n34\n7\n423\n43\n18"
      },
      {
        "input": "30 saleX,sale,NEW NEW,new,sale,NEW,other,sale,NEW,other,sale,saleX,other new,other,NEW,other,sale,sale,NEW,new saleX,sale,NEW,sale,new,other,new,sale,NEW,sale,new,other sale,NEW,sale,NEW saleX,new,new,saleX,new,sale,sale,other,other NEW,new,NEW,sale,other,other,new,NEW,NEW other,saleX,NEW,other,saleX sale,NEW,other,saleX,saleX,NEW,NEW,NEW,new sale,sale,sale,NEW,other,sale,saleX,saleX new,other NEW,new new,new,saleX,saleX,new,saleX,saleX,sale,other,NEW,NEW,NEW other,sale,new,other,sale,sale,sale,other new,NEW,other,new,saleX,sale,other,saleX,NEW,saleX NEW,new,NEW,other,new,NEW,sale,new new sale,saleX,sale,sale,NEW sale,saleX,sale,sale,NEW,new,sale,saleX NEW,NEW saleX new,NEW,saleX,other NEW,saleX,new,saleX,sale,sale NEW,saleX,sale,sale,NEW,NEW,NEW,new,saleX,NEW,NEW new,NEW,saleX,new,other,new,new,new sale,sale,NEW,saleX,sale,other,saleX,NEW,sale,sale,new,NEW new,saleX,sale,other,sale,sale,saleX,new other,sale,saleX,NEW,NEW,new,new,NEW saleX,NEW,other,sale,saleX,new,other,NEW,saleX,other,new,new new,saleX,saleX,saleX,NEW,other,NEW",
        "output": "4\n6\n17\n3\n213\n4\n17"
      },
      {
        "input": "93 saleX,sale,other,sale,saleX,other,NEW,NEW,NEW,other sale,sale,other new,saleX,other,new,NEW,other,other,NEW,NEW sale,saleX,other,new,new,other,NEW,new,other,new,new NEW new,other,sale,sale sale,saleX,sale,new,NEW,new,new,new,NEW new,new,saleX,sale,sale,new,other,new,new,NEW,saleX,NEW saleX,other,other,NEW,sale,saleX,other,saleX,saleX,other,NEW,NEW saleX,sale,saleX,saleX,sale,new,other,sale,sale,NEW saleX,saleX,saleX,new,sale,sale,NEW,saleX,saleX new,saleX,other,new,other,sale NEW,saleX,saleX,saleX,NEW,saleX,NEW new NEW,sale,other,other other,NEW,saleX NEW,saleX,NEW,other,sale,new,NEW sale,NEW,NEW,new,NEW,other,saleX other,other,NEW,sale,saleX,sale,new NEW saleX,NEW,saleX,saleX,new,saleX,NEW,new,NEW new,other,other,saleX,new other,saleX,NEW,sale new,NEW,saleX other,new,other,NEW,new,saleX,sale,other,other sale,NEW new,new,other,new,NEW,new,NEW saleX,other,sale,NEW,other,other,NEW,other,other,NEW saleX,sale new,sale,NEW NEW,sale,saleX new,other,saleX NEW,NEW,sale,new,new,NEW,sale,saleX,NEW other,new saleX,new,other,new,saleX,other,saleX,saleX,new,saleX,saleX NEW,new,new,other,new,new,other,new,NEW,other,saleX new new,saleX,new,other NEW,other,saleX,sale,sale,saleX,new,sale,NEW other,NEW,NEW,NEW,saleX,sale,saleX sale,sale saleX,NEW,saleX,new,other,saleX NEW,new saleX,NEW,sale,new,sale,NEW saleX saleX,new,other new,saleX,new,new,new,saleX,other,sale,new,saleX,new,NEW new,new,new,other,saleX,NEW,NEW,NEW,sale,NEW saleX,saleX,saleX,saleX,sale,NEW,NEW,NEW,other,sale,new NEW,sale NEW sale,saleX,sale,saleX,other,saleX other,new,other,saleX,NEW,new,saleX,saleX,sale,new,saleX NEW,sale,saleX,NEW new,NEW,new,NEW,new,new,sale,other,other,NEW,sale,other saleX,new,other,NEW,NEW,new,sale,NEW,other,other,new,other saleX,saleX,other,new,other,sale,other new,NEW saleX,saleX,other,NEW,sale,other,saleX,saleX,NEW,new,NEW,new saleX,saleX,other new,saleX,saleX,sale new,sale,sale,NEW,NEW,saleX,other,NEW,sale,saleX new,new,NEW,other,other,new new,saleX,saleX,new,NEW,other,saleX NEW,sale,other,new NEW,sale,new,new,sale,new other,NEW,saleX,NEW,other,new,other,other,sale other,new,other,saleX,NEW new,NEW,NEW sale,new,NEW,sale,new,other,NEW,saleX,saleX,saleX,saleX new,sale,sale,other,NEW,saleX sale,NEW,NEW,sale,sale,other,new NEW,sale,new,new,new,sale,new,other,other,sale sale,new,new,other,other,other,sale,sale,new new,other,sale,saleX,saleX,NEW,saleX,saleX,new,other,sale new,new,saleX,sale,other,sale,saleX,other,NEW,sale,NEW other,sale,other,new,NEW,new,sale,sale sale,new,sale,NEW,saleX,NEW,saleX sale,other,saleX,new,other,NEW,saleX,new,new,sale,new other,NEW,NEW,other,saleX,new new,other,NEW,saleX,other,sale,sale,sale,new,NEW,sale other,other,sale,NEW,sale,sale,NEW,NEW,other sale,saleX,saleX,other,new,sale,other,new,saleX sale,saleX,other,NEW,NEW saleX saleX,saleX,new,sale,saleX,new,saleX,sale,sale,saleX NEW,NEW,new,sale,saleX,NEW,saleX other,sale,new,new other,saleX,new,NEW,sale,NEW,sale,sale,saleX,new other,new,saleX,sale,sale sale,saleX,sale,other,NEW,new,sale,new,sale,NEW,NEW,sale new,new,NEW,new saleX,new,new,other,NEW,sale,other,new",
        "output": "16\n22\n47\n8\n618\n47\n20"
      },
      {
        "input": "28 other,new,NEW other,NEW,new,NEW,other saleX,new,sale,other,sale,saleX,new,NEW saleX,other,NEW,sale,sale,other,NEW,sale,saleX,sale NEW,new,NEW,new,new saleX,sale sale,saleX,other,sale saleX,new,saleX,new,new,other,sale,new,sale,new,saleX,sale saleX,NEW,sale,sale NEW,new,saleX other,sale,NEW,new,NEW,new,other,saleX,new,other,other sale,NEW,other,new,new,new,other,saleX,other,new,new,other new,NEW other,new,NEW,saleX,saleX,NEW,saleX,other,NEW,NEW other saleX,other,NEW,saleX,sale,new,sale,other,new,NEW,other NEW,new,new new,new,other,new,sale,NEW,other sale,NEW,other,new,saleX,sale,saleX,new,NEW new,sale,new,saleX,sale,NEW,sale,other NEW,other,sale,new,other,other,NEW,other,other,NEW,new NEW,saleX,sale,new,saleX,saleX,saleX,saleX,saleX,sale,NEW,new NEW,other,NEW,saleX,other,saleX,new,new,NEW,NEW,NEW,saleX NEW,NEW,new saleX,new other,saleX,sale,other sale,new,other,saleX,sale,NEW,saleX,saleX,new,sale,NEW sale,other,NEW,new,new,sale,saleX,new,NEW,new,saleX,other",
        "output": "5\n10\n12\n1\n197\n8\n21"
      },
      {
        "input": "3 sale,other,new,saleX,sale,new,saleX,saleX saleX sale,new,other,other",
        "output": "0\n0\n2\n1\n13\n1\n10"
      },
      {
        "input": "78 new other,saleX,new,saleX,other,other,other,new saleX,new,sale,other new,NEW,sale,new,sale,new,saleX,NEW,sale,NEW,sale,new saleX,sale,NEW,new,NEW,sale,other,other new,NEW,other,saleX new,sale other,other,new,sale,sale,saleX,new,sale saleX,sale,new,new,other other,sale,sale new,other,NEW,NEW NEW,NEW,other,other,saleX,new,other,new,NEW NEW,new,NEW,new,sale,sale,new,other,new,new,saleX NEW,saleX,NEW,saleX,NEW,NEW other,NEW,sale saleX,NEW,new,saleX,NEW sale,sale,NEW,NEW,sale,new,NEW,NEW,other,saleX other,new,other,saleX sale,new,saleX,other,NEW saleX,other,saleX,new,other,other other,NEW,other,new,new,NEW,saleX NEW sale,sale,NEW,other,new,other,new,saleX,other,new,saleX,new other,saleX,saleX,sale,NEW,sale,saleX other,new,sale,sale,other,saleX,NEW,NEW,NEW,other,other other,NEW,other,NEW,new,NEW,other,NEW,sale sale,NEW,new saleX,other other,other,NEW saleX other,sale,other,NEW,NEW,sale,saleX,saleX,new,saleX,new sale,sale,sale,new other,NEW,sale,other,sale,other,saleX saleX,new,new,other,sale,saleX,saleX,new,other,saleX sale,sale,new,new,saleX,NEW,sale NEW,other NEW,saleX,saleX,sale,saleX,other,saleX,other,NEW,saleX,NEW,saleX sale,new,other,sale,sale,new,new,other,NEW,new,sale other,new,new,sale,new,NEW,saleX,other,other,NEW,NEW sale,sale,NEW,new,NEW,sale,sale,other saleX,sale,new new,saleX,sale,sale,NEW,new,NEW,new,sale,new,sale,NEW other,sale new,other,other,sale,other,other,other,saleX,new,saleX,other,NEW new,NEW,new,sale,sale,sale,NEW,other,saleX,saleX,new sale,sale NEW,other,NEW,sale,saleX,NEW,other sale,saleX,new,sale,NEW,sale,NEW,saleX,saleX,other new sale,new,new,NEW,NEW,other,new,new,sale,saleX NEW,sale,new,saleX saleX,other,other,sale,other,new,other,NEW sale,new,other,NEW,NEW,sale sale,other,NEW,new,other,new,other other,NEW,other,saleX,NEW,new,new,new,saleX,other,saleX NEW,new,new,NEW,saleX,other saleX,saleX,sale,new other,other,NEW,NEW,NEW,saleX,new other,other,sale,new,sale,saleX,NEW,new,NEW,other,new,NEW sale,sale,NEW sale,saleX,sale,NEW,sale,other,other,new,NEW,sale other,new,new,new,other,NEW,saleX,NEW,new,saleX,NEW,other new,sale,new,saleX,other,sale,new,other,sale,saleX,NEW,new other,other,sale,new other,new,new new,saleX,saleX,sale,NEW,new,sale,new new,sale,saleX,other,new,NEW,saleX,other,sale,NEW,new saleX,saleX,other,sale,other,NEW,NEW,other,NEW,new,NEW NEW,new NEW,saleX NEW saleX,NEW,new,sale,sale,NEW,new,new,other,saleX,new,new new,sale,saleX,new,saleX,sale,new,NEW NEW,new,saleX,sale,NEW,sale,saleX,new,sale,saleX,NEW new,new,saleX,new,sale,new saleX,new,saleX new,new NEW,new,NEW",
        "output": "9\n19\n42\n8\n516\n4\n20"
      },
      {
        "input": "34 sale,sale saleX,saleX,saleX,sale,saleX,new,saleX,other,new,other,new other,new saleX,sale,saleX,new,sale,saleX,NEW saleX,saleX,sale,other saleX sale,sale,other,other,NEW,other,other,saleX,new,sale saleX,new,NEW,new,new,other,other,other,sale,other,saleX,other sale,new,NEW,sale,other,sale new,NEW,saleX,new,other,new,other,other,other,other,new sale,NEW,other,new,sale new,NEW,sale,new,new,saleX sale,other,saleX,new,NEW,sale,NEW,other,other sale,sale,sale,other,new saleX,other,other new,saleX,new,sale,sale,saleX,sale,new,new NEW,other,new saleX,saleX,NEW,NEW,other,new,new,new,NEW sale,saleX saleX,saleX,new,sale,sale,saleX,NEW,other sale,new,sale,sale,new new,NEW,NEW,sale,NEW,new,saleX,sale,other new NEW,saleX,other,other,new,sale sale,new,saleX,other,sale,NEW,sale,sale saleX,sale,sale saleX,saleX,NEW,saleX sale,sale,sale sale,sale,other,other,other,NEW,other,sale,sale,other,other saleX new NEW,saleX sale,other,NEW,other,other,other,new NEW,new,NEW,NEW,saleX,NEW,sale",
        "output": "6\n6\n17\n5\n193\n16\n18"
      },
      {
        "input": "20 other,new,sale,other NEW,new,NEW,saleX,new,other,NEW,NEW,sale,sale other,sale,saleX,NEW,new,new,saleX,sale new,new,NEW,new,NEW,NEW saleX,other,sale,saleX,sale,saleX,NEW,NEW,sale,other,sale,new other,other,new,new,NEW,other,NEW,NEW,new,new,NEW,sale saleX,NEW,sale,sale,sale,saleX,NEW,saleX sale,new,other,new,other,saleX,saleX,NEW,saleX sale,other,sale,new,NEW,NEW,new,saleX,other,NEW,new other,sale,sale,saleX,NEW new,sale,other,NEW,NEW NEW,other,new,sale,new,other,other,other,NEW,new,other,NEW sale,NEW,new,new,sale,other,NEW,other,NEW,saleX new,NEW,NEW new,other,NEW,new,saleX,new sale,new sale,new,new,new,NEW,new other,saleX,new,saleX,other,sale,NEW,saleX,NEW,sale,sale NEW,NEW,sale,NEW,NEW,NEW,sale,sale,sale,new,saleX sale,sale,NEW,saleX,other,sale,other,sale",
        "output": "3\n3\n14\n0\n159\n6\n14"
      },
      {
        "input": "82 NEW,new,other,NEW,saleX,sale,other,other,saleX,new sale,saleX,saleX,sale,new,other,sale new new,sale,other,other,other sale,saleX,new,other,other,new,NEW,saleX,new,saleX,other,other new,other,NEW,sale,other,other,sale,other,other,other,other,NEW NEW,sale,saleX other,new,other,sale,other other,new,other,saleX,saleX,new,saleX,other,other,saleX,saleX new saleX,other,NEW,other,saleX,saleX,other,new,NEW,saleX,sale,new NEW,NEW sale,saleX,NEW,sale,new,other,sale,new,new saleX,saleX,NEW,sale,sale,NEW,saleX,sale,NEW,new,other,other NEW,new,saleX,saleX,new,NEW,NEW,other,saleX,NEW saleX,NEW,new,new,other sale,new,NEW,NEW,other,new,saleX,new,NEW sale,new,sale,saleX,saleX,saleX other,NEW,NEW,saleX,other,other new,NEW,sale,new,other,NEW,other,other,saleX,sale,saleX,new other,NEW,saleX,NEW,other,NEW new,saleX,NEW,NEW,new,saleX,NEW,NEW,sale sale,new,new,sale,sale,new,saleX NEW,other,saleX,NEW,NEW,NEW,saleX,new,NEW,other sale,new,saleX,new,sale new,new,other,other,sale,saleX,other sale,other,other,new,NEW other,sale,saleX,other,sale,new,new,other,sale,other,NEW sale,sale NEW,sale,sale,new,NEW,NEW,saleX,new,NEW sale,sale,NEW,new,NEW,other,new,NEW,new,sale,saleX,sale saleX,NEW,other,NEW,other,NEW,saleX,other,sale,sale,sale sale,NEW,NEW,new,sale,NEW,other,other,new,NEW,other new,other,other,new,saleX saleX,other,new saleX,saleX,new,NEW,new,NEW,saleX,saleX,saleX,NEW,new other,NEW,sale,new,NEW,saleX,sale saleX,new,sale sale,new,NEW,sale,other,new,other,new,other,new,sale,sale other,new saleX,NEW,NEW,new,other,NEW,NEW,saleX,new,other,sale,NEW sale,new,other,new,sale,sale,saleX,new,saleX,sale,saleX other,sale,new,NEW,other,NEW,new,new,saleX,saleX new,sale,other,new,saleX,sale,NEW,NEW,other,new NEW new,new new,new,saleX,sale,other,saleX,other,saleX,new,sale saleX,other,other,NEW,NEW,sale,new NEW NEW,sale,sale,saleX,NEW,NEW,other NEW,new,new sale,new,saleX,saleX,NEW,other NEW other,saleX,NEW other,sale,other,NEW new,sale,NEW,other,sale sale,other,saleX,other,NEW,new,saleX other,new,other,other,new other,other,saleX,new new,NEW,NEW,NEW,sale,new,NEW,saleX other,saleX,other,new other,sale,sale,saleX,new,other sale,sale,sale,NEW,other,saleX,other,NEW other,new,saleX,NEW,NEW,sale,sale other,saleX,other,sale,NEW sale,new,other,new,other,NEW new,other,new,other,saleX,new,other,sale,sale,sale,NEW,sale sale,saleX,saleX other,other,NEW,new,new,saleX,other other,NEW,other,sale,other,new,new,other,saleX,saleX,NEW saleX,new,other,saleX,new,NEW,new,saleX saleX,new,saleX,sale,saleX,new,sale,new sale,new,saleX,new,saleX,sale,saleX other,NEW,saleX,saleX,new,saleX saleX,new,saleX saleX,saleX,new new,other,NEW,sale sale,new,saleX NEW,other,sale,saleX,saleX,other,saleX,new,NEW,new,saleX NEW,other,new,NEW,saleX,NEW,sale,NEW,saleX,saleX saleX,saleX,new,NEW,other,sale,saleX,NEW,other saleX,NEW,new,NEW,other",
        "output": "8\n21\n46\n7\n561\n39\n20"
      },
      {
        "input": "91 saleX,sale sale,new,new,new,saleX,sale,sale,other,sale other,sale,new,other,other,saleX,new,saleX,new,other,NEW,NEW NEW,new,other,saleX sale,saleX,sale,saleX,new,NEW,new,sale saleX,other,other,saleX,new,NEW,NEW,NEW,saleX,saleX,sale NEW,other,NEW,other,saleX,new NEW,new,NEW,saleX,saleX,new,saleX,sale,new,new,saleX,saleX NEW,NEW,NEW sale,sale,sale,sale,NEW,new other,saleX,NEW,saleX,NEW,NEW,NEW,other,sale NEW,other,NEW,NEW,other saleX,sale,NEW,saleX,saleX,other,NEW,saleX,saleX saleX,other,sale,new,sale,NEW,new,new,other,sale,NEW other,NEW,new,other,new,new,other,sale,new,other,new new saleX,NEW,new,saleX,NEW,new,new,sale,NEW,saleX NEW,sale,sale,sale,NEW,NEW,NEW,saleX saleX,other,NEW,new NEW,new,sale,saleX,other,saleX,NEW NEW,sale,new,new new,other,NEW,new,saleX,saleX other,new,sale,NEW,saleX,other other,new NEW,sale new,NEW,other,new,new,sale,new,sale sale,sale,new,NEW,new,NEW,NEW,NEW sale,sale,sale,saleX,new,other,sale,saleX,NEW,other,saleX,NEW NEW,NEW,saleX NEW,NEW,sale,other,sale,NEW,other new,sale,NEW,other sale,saleX,saleX,new,NEW,sale,NEW,saleX,NEW NEW,new,other,NEW,other,NEW,new,saleX,sale,sale,saleX,other new,other,other,saleX,new,other,sale,NEW other,other other,sale,other,other,sale saleX,other,saleX,saleX,saleX NEW,saleX,saleX,new,sale,saleX,saleX,new other,saleX,NEW,saleX,NEW,new,other,other,sale,other,sale,other NEW,NEW,sale,NEW,other,sale,new saleX,other,new new,other NEW,sale,saleX saleX,other,other,saleX,sale,sale,other,other,NEW,new new sale,NEW,new,sale,other,new sale,other sale,NEW,other,NEW,saleX,NEW,sale,sale,new,new,new,NEW other,new,other,new other,sale,NEW,sale,saleX,saleX,NEW,sale,NEW,saleX,new,NEW sale,sale,sale new,sale,NEW,saleX,sale,other,new,other sale,other,NEW,other,new,other,other,sale,sale,NEW,saleX new,new,sale,saleX NEW saleX,NEW,NEW,sale,new,sale,saleX,NEW,NEW,other,sale NEW,sale,sale,saleX,new,NEW other,saleX,sale,saleX,sale,saleX other,other,NEW new saleX,other,new,new,NEW,new,other,new sale,saleX,other,saleX,NEW new,sale,sale,other,other,new,new,other,other,sale,new NEW,saleX,other NEW,other,new sale,saleX,saleX,NEW,NEW,NEW,NEW,NEW,new,other,saleX,NEW other,saleX,NEW,NEW,NEW,NEW,sale saleX,sale,sale,saleX,saleX,other saleX,NEW,saleX,other,other,saleX sale,new,saleX,sale,saleX,new,new,new other,NEW,NEW,sale,new,sale,sale,NEW,NEW sale saleX,NEW,other,NEW,sale,NEW sale,saleX,sale,other,saleX,sale sale,saleX,sale,NEW,new new,new,new,NEW,sale,other,other,sale saleX,new,sale,saleX,saleX,sale,new,sale,saleX,other,new other,other,new,NEW,new,other,other,sale,NEW,sale,sale,saleX NEW,NEW,new,saleX,new,new,new NEW,NEW,sale,new,new,sale,saleX,sale,NEW sale sale,new,NEW,NEW,sale sale,new,saleX,new,other,NEW saleX,sale,other,NEW other,sale,other,saleX,new,new,other,new,sale,NEW NEW,other,sale,NEW,new,other,other saleX,sale,other,new,saleX,new NEW,sale,saleX other,new sale other,sale,NEW",
        "output": "22\n15\n45\n9\n578\n63\n18"
      },
      {
        "input": "74 sale,sale,sale,other,new sale,saleX,NEW,NEW,other saleX,other,NEW,sale,NEW other,other,new,saleX,saleX,new,other new,other,other,saleX,sale,other,new,new,saleX,NEW other,NEW,NEW,new,NEW,saleX,other,new,sale,new,NEW other,sale,other,new,saleX,other,saleX,other,NEW,other,other new,sale,NEW,new,NEW,sale,new NEW new,new new,saleX saleX,new,new,new,sale,saleX,NEW,other,other,other,other,sale new,saleX other,saleX,saleX,sale,new,new sale,saleX,other,other,other,other other,sale,other,saleX,NEW new,other,saleX,saleX,saleX,new,other,NEW,sale,other,other,sale NEW,saleX,other,saleX,saleX,other,saleX,sale,NEW,sale sale,sale,NEW,sale,saleX,other,new,other,NEW,new,sale other,new saleX,saleX,saleX,other,NEW new,other,new,sale,new,saleX,sale,saleX sale,new,saleX,saleX,saleX NEW,other,new,sale saleX,other,saleX,NEW,sale,sale,sale,other sale new,sale,sale,NEW,NEW,new saleX,new NEW,new,NEW,other,NEW,NEW,saleX,saleX,saleX,saleX,new,sale other,NEW,saleX,NEW,new,NEW new,saleX NEW,other,saleX,NEW new,NEW,saleX,saleX,sale,new,NEW,saleX,NEW,sale,NEW,other saleX,sale,other,NEW,saleX,NEW,sale,sale,NEW,saleX,sale other,NEW,NEW,NEW,sale,new,new other,saleX,sale,other,saleX,NEW,sale,sale sale,saleX,sale,sale saleX,NEW,other,new,saleX,saleX,other,sale,saleX,sale,new,NEW other,other,other,NEW,NEW,sale,sale new,new,other,other,NEW,new,sale other,sale,sale,saleX,saleX other,new,new,saleX,saleX,NEW,NEW,other,sale,NEW,saleX saleX,saleX,other,other,sale,sale,new,NEW,saleX,NEW,other NEW new,other,new,saleX,other,saleX,new,sale saleX,saleX,NEW saleX,new NEW,NEW,other,NEW,saleX,NEW NEW,saleX,sale,sale,saleX,NEW,sale,saleX,saleX other,saleX,other,saleX,saleX,other,other new,saleX,other,new,sale,sale,other,NEW,other,saleX,NEW other,saleX,NEW,new,NEW,other,other,sale NEW,other,sale NEW,new,NEW,new,other,new,new,saleX,saleX,new other,saleX,sale,NEW,NEW,sale,sale,saleX,sale new,NEW,saleX,saleX,other,sale,NEW,sale,NEW other NEW NEW,sale other,new,new,saleX,other saleX,other,other,NEW,other,new,saleX other,sale,new,saleX,new,sale,NEW,new,new other,other,saleX sale,saleX other,new,NEW,new,other,NEW,sale,saleX,saleX,other new,new,other,saleX,NEW,sale,saleX,new,other,saleX other,saleX,saleX,sale,new new,saleX,other,other,other,other,sale,saleX,new NEW,new,saleX,new new,saleX,NEW,NEW,other,NEW sale sale,saleX,saleX,NEW,NEW,sale,sale,NEW,NEW,new,new,saleX NEW,NEW,sale,other,NEW,other,new,other,other,other,NEW,other sale,sale,NEW,NEW,other,sale,NEW,other,NEW,saleX",
        "output": "19\n14\n31\n10\n485\n62\n16"
      },
      {
        "input": "90 NEW,sale,new,new,other,saleX,sale,other,new,saleX new,other,new,saleX NEW,new,NEW,other,sale,sale,other,new,other,other new NEW,sale,saleX,saleX,NEW,sale,sale,new,other,sale NEW,NEW,saleX,new,saleX,NEW,other,sale other,sale,NEW,sale,other,NEW,NEW,sale sale,new,new,sale,other,new,NEW,NEW,NEW,sale,new,NEW NEW,new,other new,new,other sale,sale,other other,new,new,new,new,other,NEW,new,new sale,NEW,saleX,new NEW,new new,other,new,new,new,other,NEW,saleX sale,new,saleX,NEW,NEW,other saleX,new,NEW,NEW,sale,saleX,saleX new,other NEW,NEW other,other sale,saleX,other,saleX,NEW,sale,other,sale,NEW new,NEW new,other,sale,new,other,NEW,saleX,sale,new,NEW,sale,sale sale,saleX,sale,saleX,NEW,sale NEW,sale,new,NEW,other,sale,new,saleX,new,other new,sale,saleX,other,other,saleX,new,NEW,sale,NEW,new,saleX saleX,NEW,other,saleX,sale,saleX,saleX NEW,NEW,new,other,NEW,sale,other,NEW,other,other new,NEW,NEW,sale other,saleX new,sale,NEW,saleX,sale new,other,new,new,saleX,new,other,saleX new,sale,saleX,saleX,NEW,sale,saleX,sale,new,NEW,NEW,new sale,new other,new,sale,saleX,NEW NEW,new,NEW,NEW,sale,other,NEW new,NEW,other,NEW,saleX,new,other,NEW,other new,saleX,NEW,NEW,NEW,sale,sale,other,NEW NEW,other,NEW,sale,saleX,sale,NEW,other,NEW,sale new,saleX,other new,sale,sale,new,NEW saleX,new sale other,NEW,sale,other,saleX,other,NEW,NEW,other,NEW,other sale,sale,other,other,sale,saleX,NEW NEW,saleX,saleX,NEW,NEW,new,new,new,other,sale new,other,sale,sale,saleX,saleX sale,saleX,sale,NEW,sale,sale,new,sale,NEW new sale,other,saleX,NEW,sale,NEW,NEW,NEW,new,NEW,other,saleX other,new,saleX,other,saleX,NEW,NEW,new,sale,sale,NEW NEW,NEW,new,other,other,new,saleX other,other,saleX sale,new,new,sale,saleX,new,NEW,sale sale,new,other,saleX,NEW,new,sale,other,other,saleX,new NEW saleX,saleX,sale,NEW sale,saleX,sale,new,new,new saleX,other,new NEW,saleX,saleX,sale,new,other,new,saleX,sale,new,NEW NEW,NEW,NEW,other new,NEW,saleX,NEW,NEW,NEW,saleX,saleX,sale,saleX sale,new,saleX,sale,new,other other NEW,NEW,sale saleX,sale,NEW,NEW,other new,new,saleX,NEW,new,other,sale,saleX,new,sale,sale sale,saleX,NEW,saleX,new,other,NEW NEW,sale,saleX new,sale NEW,NEW other,saleX,sale,NEW,new,saleX,new,sale,sale,sale,NEW,sale new,NEW,NEW,saleX,other,sale,other sale saleX,saleX,other,other,saleX,sale saleX,sale,sale,new,other,saleX sale saleX,other,new,NEW,NEW,NEW,new,saleX,sale,saleX new,other,sale,sale,NEW,saleX,new,new,new new,sale,NEW,new NEW,saleX,new,sale new,other,new sale,NEW NEW,new,sale,saleX,saleX,new,sale,NEW,sale,saleX,new,other sale,sale,NEW,NEW,new,NEW,other,saleX,NEW,saleX sale,sale new saleX,other,saleX,new,saleX,NEW sale,sale,NEW,new,new,sale,sale,other,saleX,NEW,sale other,NEW,NEW,saleX",
        "output": "18\n19\n44\n9\n552\n8\n18"
      },
      {
        "input": "12 other,other,NEW,new,other,sale,NEW,new,NEW,new,new,other sale,sale,sale,sale,other,other,saleX,saleX NEW,sale,other,NEW,sale other,other,sale,new,new,NEW sale,saleX,other,saleX,saleX,NEW,NEW,sale,other saleX,other,sale,sale,new,saleX,saleX sale,other,new,sale,other,saleX,saleX,NEW saleX,other,new other,sale other,new,new,saleX,other,saleX,NEW,NEW,NEW,sale other,other,other,NEW,new,new NEW,NEW,NEW,saleX,new,sale,NEW",
        "output": "4\n2\n6\n0\n83\n1\n14"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 sale,sale,new sale new",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-text-classification-2",
    "topic": "text-classification",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "圖書館主題標籤整理",
      "en": "Library topic tags"
    },
    "description": {
      "zh": "資料庫為每筆圖書保存一串以半形逗號分隔的文字標籤。標籤是非空ASCII詞，可能重複；每筆資料至少一個。管理員關注兩種固定標籤「math」及「science」，希望分類所有記錄並找出最相關的一筆，而不是搜尋整串文字的子字串。\n\n每筆分為只有math、只有science、兩者都有、兩者皆無四類，分類以是否至少出現一次為準，每筆只歸入一類。相關分數為第一標籤出現次數的2倍加上第二標籤出現次數的3倍；重複標籤仍計入分數。統計全部標籤欄位總數，再找正分數最高的資料編號，平手取最早。若全部分數0，最佳編號−1、分數0。\n\n比對區分大小寫，例如math與mathX是不同標籤。逗號是分隔符，不算標籤。同筆重複出現分類只計一次，但總欄位數及分數須包含重複出現。輸入沒有空欄或空白，不需處理CSV引號規則。使用SE時必須匯入text並使用text.split。",
      "en": "Each item has comma-separated nonempty ASCII tags. Audit exact case-sensitive tags \"math\" and \"science\", not substrings. Classify by presence, score=2*count(first)+3*count(second), count all tags and earliest best positive score. None gives -1,0. SE requires text.split."
    },
    "variables": {
      "zh": "n記錄數、s_i第i筆標籤串；a_i,b_i為兩目標出現次數，S_i相關分數、F全部欄數、I最佳編號、M最高正分數。",
      "en": "n,s_i tag string,a_i,b_i counts,S_i score,F tags,I best ID,M max positive."
    },
    "definition": {
      "zh": "S_i=2a_i+3b_i；F=Σ各筆分割後欄位數；分類依(a_i>0,b_i>0)四種組合。M=max(0,S_i)，若M>0則I=min{i:S_i=M}，否則−1。",
      "en": "S_i=2a_i+3b_i; F=sum tag counts; four presence classes; M=max(0,S_i),I=first positive max else -1."
    },
    "input": {
      "zh": "n後接n個逗號分隔標籤串；1≤n≤100，每串1–12個標籤，每標籤1–16個英數字。",
      "en": "n then n comma-separated strings; n1..100,1..12 tags,1..16 alphanumeric chars each."
    },
    "output": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "outputFields": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、1、1、1、6、1、7。",
      "en": "Example 1 gives 1, 1, 1, 1, 6, 1, 7 in the stated order."
    },
    "hint": {
      "zh": "先分割再逐欄比對完整標籤。",
      "en": "Split then compare exact tags."
    },
    "starter": "use text\n# Your code\n",
    "solution": "use text\nread n:Int\nfirst_only = 0\nsecond_only = 0\nboth = 0\nneither = 0\ntotal = 0\nbest = 0\nbest_id = -1\nfor i in 1..n\n    read raw:Text\n    parts = text.split raw \",\"\n    a = 0\n    b = 0\n    total += parts.len\n    for j in 0..(parts.len - 1)\n        tag = string parts[j]\n        if tag == \"math\"\n            a += 1\n        if tag == \"science\"\n            b += 1\n    if a > 0 and b > 0\n        both += 1\n    else if a > 0\n        first_only += 1\n    else if b > 0\n        second_only += 1\n    else\n        neither += 1\n    score = 2 * a + 3 * b\n    if score > best\n        best = score\n        best_id = i\nsay first_only\nsay second_only\nsay both\nsay neither\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "4 math,math,science math science mathX",
        "output": "1\n1\n1\n1\n6\n1\n7"
      },
      {
        "input": "1 mathX",
        "output": "0\n0\n0\n1\n1\n-1\n0"
      },
      {
        "input": "1 math",
        "output": "1\n0\n0\n0\n1\n1\n2"
      },
      {
        "input": "1 science",
        "output": "0\n1\n0\n0\n1\n1\n3"
      },
      {
        "input": "100 math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math math,science,math",
        "output": "0\n0\n100\n0\n300\n1\n7"
      },
      {
        "input": "68 other,math,other,other,science,science,science,other,mathX science,mathX,SCIENCE,mathX,math mathX,science,mathX,other,science,science,science science,math,other,math,math,mathX other,mathX,math,math,SCIENCE,math,other,other,mathX,mathX,science,science mathX,math math,mathX,SCIENCE,mathX,math,math other,math,SCIENCE,science,mathX,SCIENCE,other,math,SCIENCE,math,science other,mathX,mathX,SCIENCE,SCIENCE,SCIENCE other,math,SCIENCE,other,science,other,other,science,other,other mathX,math,mathX,other,science,SCIENCE math,math,mathX,other,math,science,other,science,science,math SCIENCE,SCIENCE,mathX,SCIENCE SCIENCE,other,mathX,science,SCIENCE,other,SCIENCE,SCIENCE,math,mathX,other mathX,other,SCIENCE other,math,math,other,math,science,SCIENCE,other SCIENCE,science,other,mathX,mathX,SCIENCE mathX,other,SCIENCE,science,mathX,mathX,science,math,mathX other,SCIENCE,science,SCIENCE,SCIENCE,other,mathX science SCIENCE SCIENCE,other,other,science,mathX,SCIENCE SCIENCE,science math,other,math,math,mathX,mathX,SCIENCE,other,science,other,other math,math,math,mathX,science,mathX,science mathX,science,science,other,mathX mathX,science,SCIENCE,SCIENCE,science,science,mathX,mathX,SCIENCE,math,SCIENCE,science math,math,science,SCIENCE,SCIENCE,other,mathX math,mathX,SCIENCE,math,science,math,science other,math,math,science,math,other,SCIENCE,math,other,mathX,mathX math,SCIENCE,science,math,other,mathX,science,mathX,mathX,math science,other,science mathX,mathX,math mathX,math,mathX,mathX,science mathX,science,science,other,mathX,mathX,science,science other,math,other,math mathX,science,SCIENCE,other science,science,other,other,SCIENCE,SCIENCE,science,math,other,math,SCIENCE,other mathX,SCIENCE,SCIENCE,mathX,science,mathX,math,math,other,math,math,math science,science,SCIENCE,math,SCIENCE,SCIENCE,SCIENCE,mathX,SCIENCE,mathX,science,mathX mathX,other,science,science SCIENCE,science,science,SCIENCE,mathX,mathX,other,mathX,SCIENCE mathX,other,mathX,other,other,SCIENCE,mathX,other,math,math,SCIENCE,SCIENCE science,SCIENCE,mathX,mathX,math,mathX,math,other science,SCIENCE,mathX,science,science,other,SCIENCE,mathX,math other,math,science,other,mathX science,math,science,mathX,math SCIENCE,science,SCIENCE,SCIENCE,other,science,SCIENCE,SCIENCE math,science,math,other,science,math,SCIENCE,SCIENCE,mathX,other,SCIENCE other,mathX mathX,science,science,SCIENCE,SCIENCE,math,science,science,SCIENCE,math,science other,science,math,other,math,other mathX,SCIENCE,other,math science,science,mathX,science,science,other science,math,science,math SCIENCE,math,SCIENCE,mathX,other,science,science science,science,other,mathX,other,SCIENCE,math,SCIENCE,other,math,mathX SCIENCE,SCIENCE,other,other,other,mathX,mathX,SCIENCE,SCIENCE,math SCIENCE,other,mathX,mathX,mathX,other,math,mathX,SCIENCE,SCIENCE,other,science SCIENCE,other,science,other,science,SCIENCE science,SCIENCE,math,math,math,math,math,science math,science,science,math,science,math,mathX,other,other,mathX mathX,mathX,mathX,mathX,math,math,SCIENCE,other,mathX,other math,SCIENCE,SCIENCE,science,mathX,mathX,SCIENCE science,SCIENCE science,mathX,other,math,mathX,science,SCIENCE,math,science SCIENCE,other other",
        "output": "8\n16\n37\n7\n480\n51\n19"
      },
      {
        "input": "61 other,math math other,mathX,other,science,math,SCIENCE mathX,other,SCIENCE,science,mathX,mathX,mathX,mathX mathX,math,math,mathX,other,mathX,science,math,math,math,science math,science,SCIENCE,math,math,SCIENCE mathX,SCIENCE,other,mathX,math,other math,SCIENCE,mathX,other mathX,mathX,mathX,SCIENCE,mathX,mathX,math other,other,other,math,science,other,SCIENCE,mathX,other,other math,science,math,mathX,SCIENCE,math,mathX,other,other,science,science,math math,math,math,mathX,mathX,other,math,math other,other,other,mathX,math,SCIENCE,mathX,science,SCIENCE other,math,other mathX,math,other,mathX,science,science,other,science,SCIENCE,math,science,mathX mathX,other,other,other,mathX,other,mathX mathX,other,SCIENCE science,mathX,other,other,math,mathX,math,math other,SCIENCE,mathX,math,mathX,science,math SCIENCE,SCIENCE,SCIENCE,other,SCIENCE,SCIENCE SCIENCE,science,mathX,mathX,science,math,science,math,other other,SCIENCE,math,science,SCIENCE,mathX,other SCIENCE,other,SCIENCE,mathX,science,science,mathX,math,science,SCIENCE,SCIENCE math,mathX,SCIENCE,other,mathX,mathX,mathX,math,science,science,other SCIENCE math mathX other,science,other,science,science,mathX,SCIENCE math,science,mathX,SCIENCE,mathX,science,mathX,mathX,math mathX,other,other,math,science,math,SCIENCE,SCIENCE,mathX,other,science,SCIENCE other,mathX,other,mathX,mathX,science,math,science,SCIENCE,mathX other,mathX,science,science,SCIENCE,SCIENCE,other,science other,math,SCIENCE,science,mathX,math,SCIENCE,mathX,other,SCIENCE science,SCIENCE,science,mathX,science math mathX,mathX math,other,other,math,math,other,math,science math,mathX,science,mathX,SCIENCE,mathX,math,SCIENCE,mathX,math,other,other other,SCIENCE science,math,math,mathX science,mathX,mathX,math,math,SCIENCE,science,science,science other,mathX,science,science,SCIENCE,other,science,science,SCIENCE,other,SCIENCE other,math,math,math,math,other,mathX mathX,science,other,science,mathX,SCIENCE,other,SCIENCE,other,mathX,science mathX,math,SCIENCE,science,mathX,other science,other,science,other,other,SCIENCE,science,other,SCIENCE,mathX,math,mathX math,SCIENCE,SCIENCE,SCIENCE,other,SCIENCE,other,SCIENCE science,other,science,math,science,science,math,science science,science,science,science,math,other,science,math,mathX science,math,math,mathX,other,math,science,mathX science,SCIENCE,other mathX,SCIENCE,math,science math,mathX,SCIENCE,SCIENCE,math,SCIENCE,mathX,SCIENCE,other,other,SCIENCE,other SCIENCE,SCIENCE,mathX SCIENCE,SCIENCE,other,math,SCIENCE,other,other,other,science,science,other,science math,SCIENCE,math,math,SCIENCE,SCIENCE,mathX,science,math,math SCIENCE,SCIENCE,other,SCIENCE,SCIENCE,other science,other,science,other,mathX,mathX,other,other mathX,mathX,math,math,math,other mathX,science,mathX,science,other,SCIENCE,science math,math,science,mathX,other,science,mathX,mathX,SCIENCE,other,math",
        "output": "13\n9\n30\n9\n438\n48\n19"
      },
      {
        "input": "2 mathX,math,science math,other,SCIENCE,SCIENCE,science,science,mathX,SCIENCE,math",
        "output": "0\n0\n2\n0\n12\n2\n10"
      },
      {
        "input": "15 SCIENCE,math,math mathX,mathX other,science,other,other,math,science other,SCIENCE,mathX math,mathX,SCIENCE,math,other science,mathX,math,other science,other,SCIENCE,science,mathX,other,mathX,SCIENCE,SCIENCE,other,math science,math,other,mathX,SCIENCE,other,mathX,science,mathX,SCIENCE,math math,science,SCIENCE science,mathX,other,science other,other,science,mathX,SCIENCE,science,math,other,science,mathX,mathX,SCIENCE other,math,science,SCIENCE,math,science,science,SCIENCE,math,SCIENCE,other science,mathX,math,other,mathX,math,mathX,SCIENCE,math SCIENCE,science,SCIENCE,mathX,mathX,science,SCIENCE,SCIENCE,mathX math,science,science,SCIENCE,science,math,SCIENCE,mathX,science",
        "output": "2\n2\n9\n2\n102\n15\n16"
      },
      {
        "input": "1 mathX,other,math,SCIENCE,other,other,math",
        "output": "1\n0\n0\n0\n7\n1\n4"
      },
      {
        "input": "73 other,math,other math,mathX,other,math,math,math,mathX,mathX,other,mathX,math other,SCIENCE,SCIENCE,math,other,mathX,science SCIENCE,SCIENCE,other,other,SCIENCE math,SCIENCE,mathX,mathX,mathX,mathX,other,science,science,science,SCIENCE,SCIENCE SCIENCE,science,mathX,math,math,other,math,math,science,science,math mathX,SCIENCE,mathX,SCIENCE math,science,mathX,science,SCIENCE,science,math,science other,other,SCIENCE,math,math,math,science,science SCIENCE,SCIENCE,mathX,SCIENCE,SCIENCE,math,science,SCIENCE,science math,other,mathX,science,other,SCIENCE,science,science,other math mathX other,math,math,mathX,SCIENCE,SCIENCE other,SCIENCE,SCIENCE,other,science,science,mathX,science mathX,SCIENCE mathX,other,math,SCIENCE,math,math,other math,other,science,math,science,science,mathX,other mathX,math,mathX,other,science,other,mathX,math,SCIENCE,science,science mathX,mathX,math,math,math SCIENCE,SCIENCE,mathX,science,mathX,other mathX,math,science,other mathX,SCIENCE,other SCIENCE,other,SCIENCE,other,other,other SCIENCE,other,other,SCIENCE,SCIENCE,mathX,other,math,other SCIENCE,science,SCIENCE,science,mathX,mathX,other,mathX,science,SCIENCE,mathX SCIENCE,science,math,math,other mathX,SCIENCE,math,SCIENCE,mathX SCIENCE,other,SCIENCE,math SCIENCE,math other,science,other,SCIENCE,science,science,mathX,SCIENCE,mathX,other,other science,other,other,science,other,science,mathX,mathX,SCIENCE,science,science mathX,other,SCIENCE,other,mathX,SCIENCE,other,science other,math,mathX,other,other,science,mathX,math,math,math other,other,other,SCIENCE,science,other,SCIENCE,math science other,other,math,science,SCIENCE,science,SCIENCE,mathX,mathX math,science,math,other,math other,mathX,other,science,SCIENCE,mathX science,other,science,SCIENCE,science,math,other,SCIENCE,science,mathX,math,other mathX,math math,math,SCIENCE,other SCIENCE,mathX,math,math,science,other,SCIENCE,mathX mathX,math,other,math SCIENCE,science,mathX,SCIENCE,math,science,science,mathX,other,SCIENCE mathX,science,mathX,other,math,SCIENCE,mathX math,science,mathX,mathX,mathX,mathX,SCIENCE,SCIENCE,science,other,mathX other,SCIENCE,science,math,mathX science,science,math,mathX,SCIENCE SCIENCE,mathX,math,math,other,other,SCIENCE,other other,mathX,mathX,math,science,mathX,other math,mathX,other,other,other,SCIENCE,science,math,mathX,other,SCIENCE,SCIENCE other,SCIENCE,SCIENCE science,math,science,science,math,math,other,science,other,mathX,mathX,mathX other,mathX,SCIENCE,science,mathX,math,other,mathX,math,SCIENCE,mathX,science other,mathX science,science,other,mathX,mathX,science,math,math,science,science SCIENCE,mathX,SCIENCE,math,SCIENCE,SCIENCE,SCIENCE,math,other,math,math SCIENCE,SCIENCE,other,SCIENCE,mathX,other SCIENCE,other,science,other,other,mathX,other,other,science,math,math,math science,other,mathX,math,SCIENCE,SCIENCE science,other,other,math,science,SCIENCE,other,science,math,science,mathX other,math,mathX,other,other,SCIENCE,science science,SCIENCE,science,math,science,SCIENCE,math science,SCIENCE,math SCIENCE mathX,science,other,SCIENCE,other,mathX,math,other,SCIENCE math,other,other SCIENCE math,science,mathX,math,SCIENCE,math,mathX,other,math,other,SCIENCE,SCIENCE science,math,mathX,mathX,SCIENCE,mathX,other,SCIENCE,science,science,math mathX,other,math,math,mathX,SCIENCE,science,science,math,math,science,math science,science,math,math,math,SCIENCE",
        "output": "16\n8\n38\n11\n512\n6\n19"
      },
      {
        "input": "1 other,SCIENCE,SCIENCE",
        "output": "0\n0\n0\n1\n3\n-1\n0"
      },
      {
        "input": "67 math math,mathX,SCIENCE,math,SCIENCE,mathX,other,science science,other,science science,SCIENCE,math,other,math,SCIENCE,other,science math,SCIENCE,science,other,other science,other other,other,other,science,SCIENCE,SCIENCE,other,science,SCIENCE,math math,science,science,mathX,other,SCIENCE,math,SCIENCE,SCIENCE,science math,mathX,science,mathX science,other,SCIENCE,mathX,mathX science,math,math mathX,math,SCIENCE,mathX,math,math,SCIENCE,SCIENCE,SCIENCE,science,mathX other,SCIENCE,math,mathX,other,math,SCIENCE,SCIENCE science,math,mathX,SCIENCE,science,other science other,math,math,math,other,mathX,math,math,science,SCIENCE,mathX SCIENCE,science,SCIENCE,SCIENCE,math,math,math science,mathX,SCIENCE other,other,science,mathX,SCIENCE,mathX math,SCIENCE,science,mathX,math science,SCIENCE,math,other mathX SCIENCE,other,SCIENCE,science,science,SCIENCE,science,math science,science,math,other,mathX,other mathX,SCIENCE,science,science other science,science,mathX,mathX,SCIENCE,other,science,other,math,other,mathX,science mathX,science,math,science,mathX,other other,science,math,other,math,math,other,math,math,other math,mathX,math,other,science,mathX math,science,math,other,math,mathX,SCIENCE,mathX,other other,other,other math,other,mathX,mathX,science,math,other math,other,science,other,SCIENCE,other,other,SCIENCE,science,SCIENCE,other,science other,math,SCIENCE,mathX,mathX,SCIENCE other,other,SCIENCE,other,math,math science,science,science,mathX,mathX,SCIENCE,science,science mathX,science,mathX,math,SCIENCE,SCIENCE,mathX,science,science,SCIENCE other,math,science,math,mathX,math,mathX,SCIENCE,other mathX,other,math,science,math,other,math,science math other,SCIENCE,math,science,math mathX,science,SCIENCE SCIENCE,other,science,mathX,math,other,other,SCIENCE,mathX,other,mathX SCIENCE,science,math,mathX,SCIENCE,math science,other,math,math,SCIENCE math,mathX,mathX,mathX,mathX,science,SCIENCE,math science,mathX math,math,SCIENCE,math,other,other,other,science,science,SCIENCE math,mathX,SCIENCE,mathX,mathX,science,SCIENCE,SCIENCE,mathX,other,math mathX,science,other,science,other,math,mathX,mathX science,math other,SCIENCE,SCIENCE mathX,other,other SCIENCE,science,other mathX,other,science,other other,other,math,other,mathX,other,other,science,SCIENCE,other,math mathX,other,other,mathX,other,other,math,science,mathX science,science,mathX,other,math,science,SCIENCE,science,other mathX,SCIENCE,SCIENCE,mathX,math science science,science,mathX,mathX,other,science science,science,science other,science,science mathX,other,science,SCIENCE,mathX,math,other other,math,science,other,mathX,other,SCIENCE,math,SCIENCE mathX,science,SCIENCE",
        "output": "6\n17\n39\n5\n404\n37\n15"
      },
      {
        "input": "16 other,math mathX,science,mathX,math SCIENCE,SCIENCE,science,SCIENCE,math,other mathX,science,math,science,science,SCIENCE,mathX,SCIENCE science,mathX,science,other,SCIENCE,science,other,math,math,other,math math,science,mathX,mathX,other,science,mathX,other,mathX,science science,other,other math,math,other,mathX,science science,SCIENCE,SCIENCE,SCIENCE,mathX,other,SCIENCE,math,other,SCIENCE,other,science SCIENCE,mathX,mathX,SCIENCE,math,mathX,science,other,science,math,other,other math,mathX,mathX,mathX,SCIENCE,math,science,other,SCIENCE,SCIENCE,other SCIENCE,science,math,SCIENCE,science,mathX,math,math,other,SCIENCE science,math,mathX,SCIENCE,math,science,science,science,math other,science,mathX SCIENCE,SCIENCE,other,math,science,science,science,math,math science,science,other,science,other,math,math,math",
        "output": "1\n2\n13\n0\n123\n13\n18"
      },
      {
        "input": "46 mathX,science,math,math,other,other,mathX,science,science math,SCIENCE,math,mathX,mathX,math,other SCIENCE,other,math,mathX,science,mathX,math SCIENCE,science,other,mathX,science,math,mathX,mathX,math,science,math mathX,science,SCIENCE,mathX mathX,other,other science,other SCIENCE,math,mathX,SCIENCE,science,SCIENCE other,other math,mathX,SCIENCE,mathX,science,science mathX,math,other,math,math,other mathX,math,SCIENCE,other,SCIENCE,other,science,math,mathX,science SCIENCE,other,other,science,math,SCIENCE,SCIENCE,mathX,science,science,mathX,other science,mathX,mathX,mathX math,math,science,mathX other,mathX,other,other,mathX,math,math,mathX,math,math,math other,math,science,science,science,math,mathX,mathX science,other,math science,other,SCIENCE,science,SCIENCE,other mathX,SCIENCE,other,science SCIENCE,SCIENCE,SCIENCE,SCIENCE science,other,other,math other,science math,SCIENCE,science,mathX,math,SCIENCE,other mathX,SCIENCE,math,math,mathX,mathX,science other,SCIENCE,math,mathX,science,math,math,other,SCIENCE,mathX,science SCIENCE,other,mathX,mathX,science mathX mathX,other,science,SCIENCE,math,other,science,science,SCIENCE,science,other mathX,other,SCIENCE,mathX,mathX,science,mathX,science,mathX science,math,math,SCIENCE,mathX,science,SCIENCE,science SCIENCE SCIENCE,SCIENCE,mathX,SCIENCE,math,other mathX other,mathX,mathX,math,mathX,science science,math,other,SCIENCE,mathX,mathX other,SCIENCE,science,science SCIENCE,math,math mathX other,science SCIENCE,math,other,science,mathX,mathX other,mathX science,SCIENCE,SCIENCE,SCIENCE science,science SCIENCE,SCIENCE,science,science,math,mathX,mathX,other,other,mathX,science,SCIENCE math,math,other",
        "output": "6\n12\n20\n8\n253\n4\n15"
      },
      {
        "input": "4 SCIENCE,other,math,mathX,mathX,mathX,SCIENCE math,science SCIENCE,science,SCIENCE mathX",
        "output": "1\n1\n1\n1\n13\n2\n5"
      },
      {
        "input": "77 SCIENCE,science,science,mathX,SCIENCE,other,other mathX,mathX,math,other,mathX,math,science,math,mathX,mathX,math mathX,other,SCIENCE,mathX,science,mathX,SCIENCE,mathX,other,other,other science,SCIENCE,science,other,SCIENCE,other,science,math mathX mathX,SCIENCE,SCIENCE,science other,other,science,mathX,science mathX,mathX,other,math,math,science,math,math,other,SCIENCE,other,other SCIENCE,other,mathX,mathX math,SCIENCE mathX,math,mathX,other,other,mathX,mathX,mathX,other,science mathX,other,math,mathX mathX science,SCIENCE,mathX,other,science,other,science mathX,SCIENCE,other,other,science mathX,science,SCIENCE,science mathX,other,SCIENCE,SCIENCE,science,other,SCIENCE,math other,other,SCIENCE,science,math,science,other,mathX,other,math,math,science SCIENCE,mathX,other other,SCIENCE,SCIENCE,mathX,science,other,other,SCIENCE,mathX,science mathX,science,mathX,science,other,math,science,SCIENCE math,SCIENCE,SCIENCE,math,other,mathX other,other,science,math,science,math,science,math,mathX,mathX,other other,mathX,science,math,mathX science mathX,mathX,science,math,other,math,mathX,mathX,science,science science,mathX,mathX math,science,science,other science,SCIENCE,science,math,science,SCIENCE mathX math,SCIENCE,math,SCIENCE,SCIENCE,mathX,math science,SCIENCE,science mathX,science,other,mathX,SCIENCE,mathX,science,SCIENCE,mathX,SCIENCE other math,mathX mathX,other,math other,other,other,mathX,SCIENCE,science,SCIENCE,SCIENCE,SCIENCE,mathX,SCIENCE SCIENCE,other,mathX,SCIENCE,mathX,SCIENCE,math,math other,math,mathX,mathX,mathX,other,math,SCIENCE,SCIENCE,SCIENCE,science math,mathX,science,math,science,other,other,mathX,mathX,science math,science,SCIENCE science,math,math,other,science,mathX,mathX,mathX,SCIENCE,SCIENCE science,other,mathX,mathX,math,science other,math,math,other,SCIENCE,other,SCIENCE,SCIENCE science,SCIENCE,SCIENCE,SCIENCE,SCIENCE,other,mathX,other mathX,SCIENCE,mathX,SCIENCE,mathX,SCIENCE,mathX,mathX,SCIENCE,SCIENCE mathX,other science,math,other,math,other,science SCIENCE,science,SCIENCE,SCIENCE,science,mathX,other SCIENCE,math,other,math,science,mathX,SCIENCE,other,SCIENCE,SCIENCE,science,mathX SCIENCE,math,other mathX,mathX,science SCIENCE,math,math,math,science,SCIENCE,other mathX,SCIENCE,other,science,science SCIENCE,other,SCIENCE other,math,science science,mathX,mathX,mathX science,mathX,mathX,science,science,SCIENCE SCIENCE,other,mathX,science,mathX,SCIENCE,mathX,science,science,mathX,mathX science,mathX other,science,science SCIENCE,science,other,math,mathX,science other,other,science,mathX,math,math,SCIENCE other,math math,science,math,science,other,other,math,math,math,SCIENCE SCIENCE,science,other,other,mathX,other,science,science,other,science,SCIENCE,math mathX,other,other,other,science,SCIENCE,other math,other,SCIENCE,mathX,science,other,mathX,science other,mathX,other,other,science,math,other,other,SCIENCE,other other,science,math SCIENCE SCIENCE,SCIENCE,science,other,other,mathX,mathX,mathX,mathX,science,mathX SCIENCE,SCIENCE,math,SCIENCE,science,science,mathX,math,other,mathX other,mathX,mathX,math,other,other,other,other,other mathX,other SCIENCE,other,math,other science,other,other,SCIENCE,SCIENCE,math,science,mathX,math,other,science",
        "output": "12\n24\n30\n11\n485\n65\n16"
      },
      {
        "input": "77 math mathX,other,other,other,science,other,math,math,mathX,math,other,science mathX,mathX,math mathX,science,SCIENCE,mathX SCIENCE,math,mathX,SCIENCE,mathX,SCIENCE,mathX,SCIENCE science,SCIENCE,science,other math,science,math,SCIENCE,science SCIENCE,science,SCIENCE,SCIENCE,other,math,mathX,mathX math,science,science,science,SCIENCE,other,mathX,SCIENCE,SCIENCE,other SCIENCE,other,other,math,other,SCIENCE,mathX,mathX,science math,science,SCIENCE,mathX,science,science,math,SCIENCE mathX,math,other,other,SCIENCE,mathX,other,math,other SCIENCE,math,SCIENCE,other,mathX,math,SCIENCE,science,other,SCIENCE,other,science other,math,other,science,other,SCIENCE,mathX science,other,math,SCIENCE,science math,mathX,science,other,mathX,mathX,mathX,math,SCIENCE,SCIENCE mathX,other,math,math,math,mathX,SCIENCE,math,science,science,science,math science,mathX,science,math,SCIENCE,other,SCIENCE science,math,mathX,other,science,science,SCIENCE,math,SCIENCE SCIENCE,math,SCIENCE,SCIENCE SCIENCE,math,other,SCIENCE math,math,SCIENCE,math science,science,other,mathX,mathX,other,science,science math,mathX,science,other,science,SCIENCE,math,math,math,SCIENCE,SCIENCE SCIENCE,science,other,SCIENCE,mathX,SCIENCE,science,SCIENCE,SCIENCE,math science,mathX,math,science,mathX,mathX,SCIENCE,other,math,mathX,math,SCIENCE SCIENCE,SCIENCE,mathX,mathX,math,SCIENCE,SCIENCE,mathX,SCIENCE,science,math science,mathX,math,SCIENCE,mathX,science,other science,other SCIENCE,science,mathX,SCIENCE,other,math,SCIENCE other,mathX,math,other mathX,science,other,mathX,mathX science,other other,SCIENCE,other,math,mathX,other,SCIENCE,SCIENCE,SCIENCE,other,science SCIENCE,SCIENCE,science,mathX SCIENCE,other,math,SCIENCE SCIENCE,other,mathX,mathX,science mathX,math,mathX,other,math,other,SCIENCE math,mathX,math,SCIENCE,science,other SCIENCE,math mathX,other,math,science,SCIENCE math,SCIENCE,other,other,mathX,science,SCIENCE other,math,other,SCIENCE,SCIENCE,science math,science,math,mathX,science,math,mathX,SCIENCE,other other,SCIENCE,mathX,science,mathX mathX,science,mathX,math,science,SCIENCE,mathX,math,math,math,other other,math,SCIENCE,other,SCIENCE,other,science,mathX,science,math,SCIENCE,mathX other,other,other,mathX,mathX,mathX,mathX,other other,science,math other,science,SCIENCE,math SCIENCE,SCIENCE,math,SCIENCE,mathX,math,math,math science,math,other,math,other,SCIENCE,other,science,SCIENCE math other,other,other,SCIENCE,science,SCIENCE SCIENCE,mathX other science,science other,mathX,math,science,math math,mathX,SCIENCE,mathX,other,other,SCIENCE,mathX science math,mathX,other,math,mathX,math,SCIENCE,mathX,math,other,other other,mathX,SCIENCE,other,science,science,SCIENCE,mathX,SCIENCE science,other,math,math,mathX,math,other,other,science,mathX,mathX math,science,science,other,mathX math,mathX,SCIENCE,SCIENCE,SCIENCE,math,mathX,science,math other,science,science,other,math,SCIENCE,mathX,other,science,other other,science,SCIENCE,math,math,SCIENCE,SCIENCE,mathX other,science,other,SCIENCE,science,SCIENCE,other,mathX,science science,other,science,math,mathX,SCIENCE,SCIENCE,science,science,SCIENCE,science other SCIENCE,SCIENCE,science,SCIENCE,other,other,math,other,math SCIENCE,science,mathX,other,science,other,SCIENCE,SCIENCE,other,science,science other,science,science,other,other math,SCIENCE,SCIENCE,other SCIENCE,science,math,mathX,science,math,science,SCIENCE science,SCIENCE,math,science,other,SCIENCE,math,mathX science,math,mathX,mathX,mathX,other",
        "output": "16\n16\n41\n4\n521\n17\n19"
      },
      {
        "input": "25 SCIENCE,mathX math,science,math,SCIENCE,science,SCIENCE,math,SCIENCE,math,science,SCIENCE other,math,mathX,math,SCIENCE,science,science,science,SCIENCE SCIENCE,mathX,other,other,SCIENCE,mathX SCIENCE,science,SCIENCE,mathX,math,other,math,science,SCIENCE other,SCIENCE,SCIENCE,other,math,other,science,other,mathX science,other,other,mathX,math,other,other,mathX,science,math,science math,science,mathX,science,math,SCIENCE,mathX SCIENCE,science,other,SCIENCE,science,other,science,SCIENCE,mathX,mathX,science,mathX other,other other,mathX,other,mathX,science,other science,science,mathX,other,SCIENCE,math,other,SCIENCE science,SCIENCE,math,math,science,science,mathX SCIENCE science,other,mathX,math,science mathX,science,other,SCIENCE math,science,mathX,science,mathX,science,SCIENCE,other science other,SCIENCE,math,other,math,other,mathX,mathX,mathX,SCIENCE SCIENCE SCIENCE,SCIENCE SCIENCE,SCIENCE,SCIENCE,math,other,science,math,other,math,other,math mathX SCIENCE,other science,science,math,science,mathX,science,other,science",
        "output": "1\n4\n12\n8\n153\n2\n17"
      },
      {
        "input": "92 mathX,other,science,mathX other,SCIENCE,science,other,mathX,math,mathX,science,mathX,math mathX,other,science,SCIENCE,science,other mathX,science,SCIENCE other,other,math,SCIENCE,science,science mathX,mathX,science,math,math,other,mathX SCIENCE,math,SCIENCE,math,SCIENCE,math,math,science,other,science,math,math SCIENCE,mathX,mathX SCIENCE,math,other,SCIENCE,science,other,mathX,SCIENCE,other,SCIENCE,science SCIENCE,other,science,other,mathX,math,other,SCIENCE,math math,math,other,science,other,math,math,math,mathX,math,math science,mathX,SCIENCE,other,science,science other,science,other,other mathX,other,mathX,mathX,science mathX,math,other,science,other,science,other SCIENCE,other,SCIENCE,other,math,science science other,math,other,mathX,SCIENCE science,mathX,science,other,mathX,SCIENCE,mathX,mathX,other,other mathX,mathX,mathX,science other,science,math,SCIENCE,mathX,mathX,mathX,science,other,mathX,math SCIENCE,other,other,mathX,other,mathX,other,mathX,math,science,mathX SCIENCE,science,mathX,science,other,math math,math,science,other math,other,mathX,science,SCIENCE,math,SCIENCE math,science,math,other,SCIENCE,science,SCIENCE other SCIENCE,mathX mathX,SCIENCE,science,other,mathX,mathX,science,math,mathX SCIENCE other,SCIENCE,SCIENCE,science,SCIENCE,math,other other,math SCIENCE,math,mathX,mathX SCIENCE,math,science,mathX,science,math,math,science,math,other SCIENCE,math,science,science,math math,mathX,SCIENCE,mathX SCIENCE,other,math,mathX,SCIENCE,math SCIENCE,science,mathX,SCIENCE,mathX,science,science,mathX other,mathX,SCIENCE SCIENCE,mathX,math,mathX,math,science,math,science math,other,other SCIENCE,science,math,math mathX,math,math,mathX,SCIENCE,science,science,math,science,science other,science,SCIENCE,science SCIENCE,math,science,math SCIENCE,SCIENCE SCIENCE,science,science,science,science,mathX,SCIENCE,other other,mathX math,math,math,math,other,math,math,science,SCIENCE,SCIENCE,math other,SCIENCE,mathX,mathX,math,mathX,mathX math,SCIENCE,science,math math SCIENCE,other,science,science math,math,math,math,other math,other,SCIENCE,math,other,other,SCIENCE,SCIENCE,other science,math,SCIENCE,science,mathX,science,SCIENCE,SCIENCE,other,other,math,mathX mathX,science,SCIENCE,mathX,mathX,other,science,other SCIENCE math,SCIENCE,SCIENCE,mathX,mathX,mathX,science,SCIENCE,SCIENCE,SCIENCE,mathX science,mathX,SCIENCE,other,mathX,mathX,math,other,science,science,math other,SCIENCE,math,math,science,other,SCIENCE,science,science,mathX,mathX,science SCIENCE,mathX,science,mathX,SCIENCE,mathX,science,math,other,other,other other,SCIENCE,other,math,mathX,math,mathX,SCIENCE,other,SCIENCE,SCIENCE,science mathX,SCIENCE,mathX,mathX,other,science,science,mathX,mathX,science mathX,math,math,mathX science,SCIENCE,science,mathX,math,science,mathX,mathX,mathX,other,science SCIENCE,SCIENCE,other,SCIENCE,SCIENCE,math,other,math,science other,math math,SCIENCE,other,mathX SCIENCE,science other,other,science,science,mathX,math,SCIENCE,mathX,mathX,science,SCIENCE,science SCIENCE,math,science,SCIENCE,science,SCIENCE math,science,science,science SCIENCE,mathX,science,math,other,other,SCIENCE,other,science,math,math,math other,mathX,science,mathX,science,other,other,other other,science,science,math math,science,SCIENCE,math,other,math mathX,science math,science,mathX,mathX,science mathX,other,other other,mathX,science,mathX,other,science math SCIENCE,science,SCIENCE,SCIENCE,other SCIENCE SCIENCE,other,math math,other,math,science,math SCIENCE,science,SCIENCE math,science,other science,SCIENCE,SCIENCE,science science science,other,mathX,SCIENCE science",
        "output": "15\n25\n42\n10\n543\n7\n18"
      },
      {
        "input": "9 science,math,science,science,science science math,science,science other science,math,other,mathX,SCIENCE,math,SCIENCE,other,mathX,mathX mathX,science,science math,other,SCIENCE,math,other,SCIENCE,mathX,math,mathX,mathX SCIENCE,math,SCIENCE,math science,science,other,other,other,SCIENCE,mathX,other,mathX,math,SCIENCE,other",
        "output": "2\n2\n4\n1\n49\n1\n14"
      },
      {
        "input": "47 SCIENCE,SCIENCE,SCIENCE math,mathX,SCIENCE,mathX,other,mathX,mathX,other,science,mathX,math,other other,math,science,math,mathX,mathX,other,math,math,science,SCIENCE mathX,other,other,other math,math,science,other,math,science,mathX mathX,mathX,SCIENCE,science,other,math,math,math math,mathX,math math,other,other,SCIENCE,mathX,SCIENCE,science,mathX science,mathX,math SCIENCE,mathX,mathX,mathX,other,science,science science,mathX,other,mathX,math,math science,math,SCIENCE,SCIENCE,SCIENCE,math,math SCIENCE,math,other,mathX,science math SCIENCE,science,mathX,math,mathX science,math,science,SCIENCE,science,mathX,math,mathX,SCIENCE,other,science math,other,math,SCIENCE,science,SCIENCE,mathX mathX,mathX,mathX mathX,math,mathX,science science,mathX,mathX mathX,SCIENCE,math,science,other,SCIENCE mathX,SCIENCE,other,science,other,mathX,SCIENCE,other SCIENCE,other,SCIENCE,math,mathX,math SCIENCE,other,other,SCIENCE science,science,math,mathX,science,math,mathX,mathX,SCIENCE other,other,mathX,SCIENCE,SCIENCE,SCIENCE,SCIENCE,science,mathX,SCIENCE,mathX other,math,math,other,math,other,other,science,mathX,mathX,SCIENCE,math mathX,mathX,science,SCIENCE,other,other,other,SCIENCE,SCIENCE,math,science,science SCIENCE,other,mathX,SCIENCE,mathX,other,SCIENCE,math,other,other,science mathX,SCIENCE,science math,other,other,science,mathX,math,math,mathX,SCIENCE,other science,science,mathX,math,math,math,science,SCIENCE,mathX math,math SCIENCE,science,mathX,mathX,mathX,science,math math mathX math,SCIENCE,SCIENCE,mathX,math,SCIENCE,science,science,science,mathX,science,other other,math,science mathX,science science,science,science,math,mathX,science,SCIENCE,SCIENCE,SCIENCE,mathX mathX SCIENCE,SCIENCE,SCIENCE,SCIENCE,math,math,math,mathX,mathX,math other,other,SCIENCE other science,science other,math,science,mathX mathX,SCIENCE,SCIENCE,other,mathX,other,SCIENCE,science",
        "output": "6\n8\n25\n8\n286\n16\n16"
      },
      {
        "input": "92 other,SCIENCE mathX,mathX,mathX,SCIENCE,mathX,SCIENCE,math,science,other,math,other SCIENCE,other,mathX,other,mathX,science,other mathX,SCIENCE,science,SCIENCE science,mathX SCIENCE,SCIENCE mathX mathX,science,other,math,mathX,mathX,science,math,SCIENCE,math,SCIENCE,mathX other,mathX,math,math,math,mathX,math,science science,math,math other,science science other math,math,science,math,other,math,SCIENCE,SCIENCE,math,mathX,math,other math,other,SCIENCE,math,SCIENCE,math mathX,science SCIENCE,other,other,SCIENCE,other,SCIENCE,other mathX science,mathX,other,SCIENCE,science,SCIENCE,math,other science,mathX other,math SCIENCE,other,other,SCIENCE,SCIENCE,mathX mathX,math,science,SCIENCE,other,SCIENCE,other,mathX,SCIENCE,mathX,other,other other,mathX,mathX,science math,math SCIENCE,science,other,SCIENCE,science,math,math other,math,SCIENCE science,SCIENCE,math,SCIENCE,math,SCIENCE,SCIENCE math mathX,math,math,SCIENCE,mathX,math,science,science,SCIENCE other,math,science,math,other,mathX,math,other,other SCIENCE,SCIENCE,SCIENCE math,math,other,other,science,science,mathX,other,other,mathX,SCIENCE science mathX,mathX,other,science,math,other,science science,mathX,science,math,math,mathX,mathX,science,SCIENCE,other,science science,SCIENCE,SCIENCE,SCIENCE,math,SCIENCE,math,other math,SCIENCE,SCIENCE,math,math math,other,math,mathX,other,SCIENCE,SCIENCE,mathX,science science other,mathX SCIENCE science,math,science,SCIENCE,mathX,math mathX,mathX,math,SCIENCE,SCIENCE,mathX,other mathX,other,science,SCIENCE,SCIENCE,other,other,math,math,math,SCIENCE,math math,science,math,science other,other science SCIENCE mathX,mathX other,science,other,math,math,other,science,mathX,SCIENCE,science,science SCIENCE,math,math,math,SCIENCE,math,mathX,math,mathX math,math,SCIENCE,math,SCIENCE,other other,other,SCIENCE,mathX SCIENCE,other,science,SCIENCE,mathX,science,other,SCIENCE mathX,science,math,other,SCIENCE,other,mathX,other,SCIENCE,science,mathX science,science,other,math,math,other,science,science,other math,science,other,SCIENCE,math,mathX,SCIENCE,math other,mathX,other,SCIENCE,science,math,other,math math,mathX math SCIENCE,math science,science,science,math,science science,SCIENCE,other,SCIENCE,math,other,other,SCIENCE mathX,mathX,math,math,other,mathX,math,mathX,mathX SCIENCE,science,SCIENCE,other SCIENCE,SCIENCE,mathX,other,SCIENCE,other science,other,SCIENCE,SCIENCE,SCIENCE,math,other,math,other,SCIENCE other,math math,science,SCIENCE,science,SCIENCE,science,science,other,other,other,other SCIENCE,science,science,SCIENCE,SCIENCE,science math,science,mathX,science,SCIENCE,SCIENCE,mathX,science science,math,mathX,mathX other,mathX,math science,math,SCIENCE,math,mathX mathX,math,science,other,SCIENCE,other,math,math,science,math other,other,SCIENCE,math,SCIENCE,SCIENCE,other,other,science,mathX SCIENCE,math SCIENCE mathX,other,science,math,other,SCIENCE,SCIENCE,SCIENCE mathX mathX,SCIENCE,other,other,other,mathX,science,science SCIENCE,other,math,science,mathX,science,math math,science,other,SCIENCE,math,mathX,math,science,mathX,math,science,SCIENCE science,other,other,SCIENCE,mathX,mathX,science SCIENCE,mathX,other,other,SCIENCE,science SCIENCE,mathX,SCIENCE,science,other,math,SCIENCE,math,other,mathX SCIENCE,mathX,math,SCIENCE,science,SCIENCE,math SCIENCE,science,mathX,other,SCIENCE,mathX,SCIENCE,other,other,math science,math,science,other,other,science,SCIENCE math,mathX,science,other,other,mathX,other,mathX,math,science mathX,mathX,SCIENCE,other,SCIENCE,science,other,mathX,math,SCIENCE,SCIENCE",
        "output": "16\n17\n42\n17\n537\n84\n17"
      },
      {
        "input": "36 mathX,math,other,SCIENCE,other,math,other,other,math SCIENCE,other,SCIENCE,mathX,science,other,science,math,math,SCIENCE other mathX,other,science,science,mathX SCIENCE science,SCIENCE,other,math,math,other,science,science,math other,SCIENCE,mathX,mathX,other,math,mathX,mathX other,mathX,science,SCIENCE,SCIENCE,math,science,other,SCIENCE SCIENCE,mathX,other,math,SCIENCE,other,other,mathX,mathX,math,science mathX,SCIENCE,SCIENCE,science,other,other,science,science,science,math,science mathX,math,SCIENCE,mathX,SCIENCE,science,science math,SCIENCE,science SCIENCE,science,science,math,science other,math,science,mathX,math,math,mathX,mathX,mathX,math,SCIENCE,SCIENCE mathX,mathX,other,SCIENCE SCIENCE,math,science,other,other,other,math,math,other science mathX,other,SCIENCE,mathX,math,mathX,mathX other,other,mathX,SCIENCE other,math,other,science,math,other math,science,math,other,mathX,mathX,science,science,science,math,science mathX,other,science,mathX,SCIENCE,math,other,mathX,math,mathX,science other,other,other,SCIENCE,math,SCIENCE,mathX,science math,science,SCIENCE,mathX,other,other,science other,mathX,SCIENCE,other,SCIENCE,science,other,math other,math,mathX,SCIENCE,other,mathX,other,other,science,math science,science,mathX,other,mathX,other,math science,math,math,mathX,science,SCIENCE,math,SCIENCE SCIENCE,math,mathX,other,SCIENCE,math,math,other,other,math other,math SCIENCE,mathX,SCIENCE,science,mathX,math,science,mathX,math,other mathX,science,mathX,SCIENCE,other,other,mathX,SCIENCE,other SCIENCE,other,math,SCIENCE,SCIENCE,other,other,mathX math,science,other,science,math,mathX,SCIENCE,science,SCIENCE,mathX,mathX math,science,math,mathX,SCIENCE,math,SCIENCE,mathX,math,science,other other,SCIENCE,other,other,SCIENCE,science",
        "output": "6\n4\n22\n4\n269\n21\n21"
      },
      {
        "input": "16 math,other,science,SCIENCE,mathX,other math,other,mathX,science,SCIENCE,science,other,math SCIENCE,other,science,math,science math,science,SCIENCE,science,SCIENCE,mathX,other,other,science,science,mathX,science SCIENCE,mathX,mathX,math,SCIENCE,SCIENCE,mathX,math,other,SCIENCE,math,mathX science,mathX,SCIENCE,science mathX,SCIENCE,math,SCIENCE,SCIENCE,other mathX,mathX other,science,mathX,other,other,science other,SCIENCE,other,SCIENCE,math,other,math,SCIENCE,mathX,science mathX,math,math,other,other,math,mathX,mathX,mathX,SCIENCE,SCIENCE,science mathX,mathX,math,mathX,other,science,SCIENCE math,SCIENCE,SCIENCE,science math,SCIENCE,other,other,SCIENCE,SCIENCE SCIENCE,mathX,SCIENCE,science mathX,math",
        "output": "4\n3\n8\n1\n106\n4\n17"
      },
      {
        "input": "61 mathX,math,mathX,SCIENCE,science,SCIENCE math,other,other,math,other,science,SCIENCE math,SCIENCE,other other,SCIENCE,science,other,science,math,math science,science,mathX,mathX,mathX,science math,other,math,math,science,math,other,SCIENCE,other,mathX,math,SCIENCE math,SCIENCE,science,other,science,mathX science,science,SCIENCE,SCIENCE,other,SCIENCE science,math,math,mathX,math,math,SCIENCE,math,SCIENCE science,SCIENCE,math,math,science,SCIENCE,math,SCIENCE,mathX,science,mathX other,other,mathX,SCIENCE,math,other,SCIENCE mathX,other,science,mathX,SCIENCE,SCIENCE other,other,SCIENCE,mathX,other,other,mathX,science mathX,math,other,science,math,science,other,math,science,other mathX,math,mathX other,math,mathX,mathX,science,mathX,science,math,science,science,mathX mathX,other,other,SCIENCE,science,mathX,math,math,science,science science,science,science,SCIENCE SCIENCE,science,math,science,science,other,science,science,science mathX math,mathX,other,math,other,science,math,science,mathX science,mathX math other,mathX,mathX,SCIENCE,math,math,science,math,other science,mathX,mathX,other,SCIENCE,science math math,science,science,SCIENCE,science,science,other,math,SCIENCE,SCIENCE,mathX math,math,SCIENCE,science other,science,mathX,mathX,mathX,SCIENCE,SCIENCE SCIENCE,mathX,math,science,SCIENCE,science,math other,science,other,science,science,mathX,mathX math,SCIENCE,math,math SCIENCE,other,mathX,mathX,other,science,science math,mathX,other,SCIENCE,science,mathX,other,math mathX,other science,math,math,SCIENCE,science,math other,SCIENCE,other,math,math,other other,science mathX,SCIENCE,math,science mathX,SCIENCE,science,other,science,math,other,mathX SCIENCE,math,SCIENCE,other SCIENCE,other,mathX,other science,math,other,other,mathX,science,science science,mathX,math,math,science,SCIENCE,SCIENCE,SCIENCE science other mathX,other,SCIENCE,math,math,mathX,other,mathX science,science,SCIENCE,other,science,mathX,other,math,SCIENCE,other,other,science SCIENCE,SCIENCE,mathX,math science,mathX,math,other,other mathX other,science,other,other,science,math,math math,science,science,other,math,mathX,mathX,math,other,SCIENCE,other math,science,SCIENCE,math,SCIENCE,science,math,math mathX,other mathX,science,mathX mathX,math,other,SCIENCE,science,math,other,SCIENCE,science other,math,other,math,science,SCIENCE,mathX,mathX,SCIENCE,math,SCIENCE science,mathX,mathX,SCIENCE,mathX,science,science,other SCIENCE,other,science,other,mathX,other,math,math,math,science,SCIENCE,SCIENCE science,other,SCIENCE,science,SCIENCE,math,science,science,other,SCIENCE",
        "output": "10\n14\n31\n6\n389\n19\n20"
      },
      {
        "input": "42 other,math,other,math,science,SCIENCE,other,mathX,math,mathX,other SCIENCE,mathX,math,SCIENCE,other,other,science,science,other,other science,math,mathX,mathX,science,math,SCIENCE,other,other,SCIENCE,mathX,science other,other,SCIENCE,math,math,other other,other,mathX,other,mathX,other,other,science math,other math other,math,SCIENCE,mathX,math,SCIENCE,other,other science,science mathX,SCIENCE,mathX,SCIENCE,math,other,science,mathX,science,SCIENCE,mathX other,SCIENCE,mathX,mathX,math,other,math,mathX,science,other,other mathX,science,SCIENCE other,other,SCIENCE,science,SCIENCE,math,SCIENCE,science,SCIENCE,other,other,math other,SCIENCE,other,SCIENCE,SCIENCE,math,math,science,math math,other other math,mathX,math,other,mathX,other SCIENCE,mathX,other,other,math,other,other,mathX,math SCIENCE science,math,math,mathX,mathX,mathX,SCIENCE,SCIENCE,SCIENCE math,other math,math,other,science,mathX SCIENCE,SCIENCE,mathX,math,other,science SCIENCE,mathX,math,SCIENCE,SCIENCE,science,science,other,science,other,mathX science,SCIENCE science,SCIENCE,mathX,SCIENCE science,other,science,math,math,science,math,SCIENCE,mathX,other,science,other other,math,math mathX mathX,mathX,other math,SCIENCE,other,other,other,science,SCIENCE,SCIENCE,mathX mathX,math,mathX,SCIENCE,other,science,mathX SCIENCE,SCIENCE,science,other,math,math,SCIENCE,science,other other,math,science,science,mathX SCIENCE,mathX,SCIENCE,mathX,math,math,science,SCIENCE,science math,science,mathX,other,math math,SCIENCE,other,mathX,science other,science,other,math,math,math science,science,SCIENCE,other,SCIENCE,science,SCIENCE science,math,science,other,math,SCIENCE,mathX,mathX,mathX,other,science,other science,SCIENCE,other,mathX,math,other,mathX,mathX,mathX,math mathX,mathX,math,math,other,SCIENCE,science",
        "output": "9\n6\n23\n4\n274\n27\n18"
      },
      {
        "input": "60 SCIENCE mathX,SCIENCE,science SCIENCE,math,other,math,other,science,science,science other,SCIENCE mathX,other,math,SCIENCE,other,mathX,mathX,mathX,science SCIENCE,science math,math,SCIENCE,SCIENCE science,math,other,mathX,other,mathX,math,science,mathX science math,SCIENCE,mathX,math,SCIENCE,science,mathX,other,other,SCIENCE,science,mathX SCIENCE,SCIENCE,math,other,other,other,science,mathX math,other,other,SCIENCE,mathX,science,SCIENCE,science SCIENCE math,other other,science,science,math,other,other mathX,SCIENCE,math,other,math other,other,SCIENCE,math math,math,mathX SCIENCE,SCIENCE SCIENCE,other,other,math SCIENCE,mathX math,SCIENCE,SCIENCE,other,math,SCIENCE SCIENCE,SCIENCE,mathX,other,math science,mathX,science,math,SCIENCE,math,math,mathX SCIENCE,mathX,other science,mathX,SCIENCE,science,math,other,SCIENCE,science other,science mathX,math,math,other mathX,mathX,mathX,other other,science,SCIENCE,mathX,SCIENCE,other,science,mathX math,mathX other,mathX,other,math other,SCIENCE SCIENCE,other,science,science,math,math,math,other,mathX other,SCIENCE,SCIENCE,other,other,mathX,math,math,mathX math,other,math,math,math,other,mathX,mathX mathX,other,mathX,mathX,science,science,other,SCIENCE,science,mathX,math,mathX other,science,other,SCIENCE,mathX,mathX,math,science,mathX,SCIENCE,science SCIENCE,other,SCIENCE,math,science,mathX,math mathX,other,other,mathX,math,math,mathX,math,math,other,SCIENCE,SCIENCE other,mathX,mathX,math,mathX,science,math,other,other,SCIENCE,science,mathX other,other,math,other,science,other,mathX,other,math,mathX SCIENCE,math,science SCIENCE mathX,math,science,science other,mathX,math,mathX,mathX,other,other mathX,mathX other,other,science,math,SCIENCE,other science,math,mathX science other,SCIENCE,mathX,other,other,other,other,other,mathX,science,other,math science,SCIENCE,math,other,mathX,mathX,math,science,math,math mathX,other SCIENCE,SCIENCE,science,other,SCIENCE,SCIENCE,mathX mathX,math,SCIENCE,math SCIENCE,SCIENCE,mathX,other,other,math SCIENCE,other,SCIENCE,mathX,mathX,science,other SCIENCE,mathX,SCIENCE,SCIENCE,mathX,other,math other,other,SCIENCE,science,other,math,SCIENCE,mathX science,mathX,SCIENCE,mathX,science,SCIENCE,mathX,mathX,other,mathX",
        "output": "18\n9\n22\n11\n342\n52\n14"
      },
      {
        "input": "55 math,math,other,SCIENCE,other,mathX,SCIENCE,SCIENCE,math,mathX other,mathX mathX,other,SCIENCE,other,science,SCIENCE,math,other,other,SCIENCE,SCIENCE mathX,other,other,science,math,mathX,math,science,other,science,science mathX,SCIENCE,math,SCIENCE,mathX,science,math,science,math,math other,mathX,SCIENCE other,science,other,math SCIENCE,mathX,science,science,mathX,math,other,math,other science,science,SCIENCE,mathX,SCIENCE,math,SCIENCE,SCIENCE,math science,math,SCIENCE,math,mathX,SCIENCE,SCIENCE,mathX SCIENCE,mathX,SCIENCE other,science,other,science,other,science,SCIENCE,mathX,other,SCIENCE,math mathX,SCIENCE,science,math,other,science,science,mathX other,mathX,other,mathX,science,SCIENCE mathX,math,mathX,other,mathX,math,math,SCIENCE,mathX,science,other,other science,other,other,math,mathX,science,science,math,mathX,mathX,math,mathX other,other,mathX SCIENCE,other,math,mathX,SCIENCE other,science,SCIENCE,science,science,SCIENCE,science math,math,SCIENCE,other,math,SCIENCE,math mathX,other,science,science science mathX,mathX,other SCIENCE science,other,other,science,mathX,other,science,math,science,math SCIENCE,mathX,SCIENCE,math,mathX,other SCIENCE,SCIENCE,SCIENCE,science,mathX,math,SCIENCE,math,science science,mathX,science,other,SCIENCE,SCIENCE,SCIENCE,SCIENCE,science,mathX,science mathX other,science,math,science,math,other,science,mathX,science,science,mathX,mathX SCIENCE,mathX,SCIENCE,math,math,science,SCIENCE,science,math,SCIENCE SCIENCE math,SCIENCE,SCIENCE,science,other,science,other,SCIENCE,science,other other,science,other,math,science,SCIENCE,SCIENCE,SCIENCE,science,math,math,math mathX,SCIENCE,math,SCIENCE,math,other,science,other,SCIENCE,math math,other,science,mathX,math,other,SCIENCE,other science,other,other,SCIENCE,science,SCIENCE,mathX,SCIENCE,math,other,SCIENCE SCIENCE,math other,science,mathX,science,science,other,science,SCIENCE SCIENCE,SCIENCE science,other mathX,science,science other,science,other,other math,mathX,math,mathX,other,mathX mathX,mathX,SCIENCE,mathX,SCIENCE,SCIENCE,SCIENCE,other science,other,math,mathX,mathX,SCIENCE,math,SCIENCE,SCIENCE,mathX,other,math other,math,SCIENCE,science,SCIENCE,math,other math,other,SCIENCE,mathX,mathX SCIENCE,science,mathX,SCIENCE,SCIENCE,mathX,mathX,science,SCIENCE,mathX,science math,mathX,SCIENCE,math,science science,mathX,science,other,other,other,other mathX math,SCIENCE,other,math,other,science,mathX,mathX,science mathX,SCIENCE,science math",
        "output": "8\n12\n24\n11\n367\n30\n19"
      },
      {
        "input": "9 mathX,SCIENCE,SCIENCE,mathX,science SCIENCE,SCIENCE science,other,science,other,math,SCIENCE SCIENCE,science,science,mathX,other math,science,SCIENCE,science,mathX,other,math,other,science,mathX SCIENCE,math,other,science mathX science,mathX,math,science,SCIENCE,mathX,mathX,science,other,SCIENCE science,science,science,science,SCIENCE,science,SCIENCE,other,science,science,mathX",
        "output": "0\n3\n4\n2\n54\n9\n21"
      },
      {
        "input": "54 science other,science,SCIENCE,mathX,SCIENCE,other,mathX,SCIENCE science,math,other,other,SCIENCE,other,SCIENCE,math,SCIENCE other,science,math,science,mathX,math,science,SCIENCE,SCIENCE,math,other math,math,SCIENCE mathX,other,mathX,other,other,math,mathX,SCIENCE,science science,math,mathX,math,SCIENCE,SCIENCE,SCIENCE,mathX,mathX,math,other SCIENCE,SCIENCE,math,SCIENCE,math,other,SCIENCE math,math SCIENCE,math,math,mathX,science,mathX,science math,SCIENCE,SCIENCE,SCIENCE,mathX,science,other,science,science,math math,math,other SCIENCE,mathX,math,math,other,SCIENCE,mathX,other,SCIENCE,SCIENCE,mathX mathX,science,science,SCIENCE,other,SCIENCE,science,math,science,math math math,mathX,SCIENCE,other,mathX,science,science,science,SCIENCE science,math SCIENCE,SCIENCE,mathX math,other,mathX mathX,math,mathX,other,other,mathX,SCIENCE science,SCIENCE,math,SCIENCE,math,SCIENCE,math,other other,science,math,other,math,mathX,science,math,science,science,mathX mathX,math,science,SCIENCE,math,math,other science,SCIENCE mathX,mathX,other,other,other,other,other,mathX,math,SCIENCE,mathX science,other SCIENCE,science,SCIENCE other,SCIENCE,science,mathX,mathX,math,other,mathX,SCIENCE,science,science mathX,mathX,mathX,SCIENCE,math,math,math,math,mathX science,math,mathX,math,science,other,math,science SCIENCE,science,other,science,math,SCIENCE,other,SCIENCE,other,other,SCIENCE mathX other,other,other,science,other,other,SCIENCE,other,mathX,SCIENCE,math,SCIENCE other,science,science,math,SCIENCE,science,science,other,SCIENCE,mathX science,science,SCIENCE,SCIENCE,other,mathX,other,other,mathX,other math math,math math,other,math,other,math,SCIENCE,SCIENCE,math,mathX science,math,SCIENCE,science,mathX,math,SCIENCE,science,mathX,science mathX,science,science,SCIENCE,mathX,SCIENCE,math,science,mathX,SCIENCE other,science,SCIENCE,math science,math other,mathX,mathX,mathX,other,other,SCIENCE,science,math,math,mathX science,SCIENCE,math,SCIENCE,other science,SCIENCE,mathX,mathX,science,SCIENCE,other,mathX,science,mathX,mathX,math other,SCIENCE,other,math mathX,other,other other,mathX SCIENCE,math,math,math,math,SCIENCE mathX,math,mathX other,other,other,math,math,math math,mathX,science,math,other,math,mathX science,math,science,other,SCIENCE,SCIENCE,SCIENCE,other,math,SCIENCE,other,math SCIENCE,other,other,math,SCIENCE,SCIENCE,math",
        "output": "18\n6\n26\n4\n359\n22\n18"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 math,math,science math science",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-text-classification-3",
    "topic": "text-classification",
    "category": "data-library",
    "level": 4,
    "title": {
      "zh": "伺服器服務標籤檢查",
      "en": "Server service tags"
    },
    "description": {
      "zh": "資料庫為每筆服務保存一串以半形逗號分隔的文字標籤。標籤是非空ASCII詞，可能重複；每筆資料至少一個。管理員關注兩種固定標籤「web」及「db」，希望分類所有記錄並找出最相關的一筆，而不是搜尋整串文字的子字串。\n\n每筆分為只有web、只有db、兩者都有、兩者皆無四類，分類以是否至少出現一次為準，每筆只歸入一類。相關分數為第一標籤出現次數的2倍加上第二標籤出現次數的3倍；重複標籤仍計入分數。統計全部標籤欄位總數，再找正分數最高的資料編號，平手取最早。若全部分數0，最佳編號−1、分數0。\n\n比對區分大小寫，例如web與webX是不同標籤。逗號是分隔符，不算標籤。同筆重複出現分類只計一次，但總欄位數及分數須包含重複出現。輸入沒有空欄或空白，不需處理CSV引號規則。使用SE時必須匯入text並使用text.split。",
      "en": "Each item has comma-separated nonempty ASCII tags. Audit exact case-sensitive tags \"web\" and \"db\", not substrings. Classify by presence, score=2*count(first)+3*count(second), count all tags and earliest best positive score. None gives -1,0. SE requires text.split."
    },
    "variables": {
      "zh": "n記錄數、s_i第i筆標籤串；a_i,b_i為兩目標出現次數，S_i相關分數、F全部欄數、I最佳編號、M最高正分數。",
      "en": "n,s_i tag string,a_i,b_i counts,S_i score,F tags,I best ID,M max positive."
    },
    "definition": {
      "zh": "S_i=2a_i+3b_i；F=Σ各筆分割後欄位數；分類依(a_i>0,b_i>0)四種組合。M=max(0,S_i)，若M>0則I=min{i:S_i=M}，否則−1。",
      "en": "S_i=2a_i+3b_i; F=sum tag counts; four presence classes; M=max(0,S_i),I=first positive max else -1."
    },
    "input": {
      "zh": "n後接n個逗號分隔標籤串；1≤n≤100，每串1–12個標籤，每標籤1–16個英數字。",
      "en": "n then n comma-separated strings; n1..100,1..12 tags,1..16 alphanumeric chars each."
    },
    "output": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "outputFields": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、1、1、1、6、1、7。",
      "en": "Example 1 gives 1, 1, 1, 1, 6, 1, 7 in the stated order."
    },
    "hint": {
      "zh": "先分割再逐欄比對完整標籤。",
      "en": "Split then compare exact tags."
    },
    "starter": "use text\n# Your code\n",
    "solution": "use text\nread n:Int\nfirst_only = 0\nsecond_only = 0\nboth = 0\nneither = 0\ntotal = 0\nbest = 0\nbest_id = -1\nfor i in 1..n\n    read raw:Text\n    parts = text.split raw \",\"\n    a = 0\n    b = 0\n    total += parts.len\n    for j in 0..(parts.len - 1)\n        tag = string parts[j]\n        if tag == \"web\"\n            a += 1\n        if tag == \"db\"\n            b += 1\n    if a > 0 and b > 0\n        both += 1\n    else if a > 0\n        first_only += 1\n    else if b > 0\n        second_only += 1\n    else\n        neither += 1\n    score = 2 * a + 3 * b\n    if score > best\n        best = score\n        best_id = i\nsay first_only\nsay second_only\nsay both\nsay neither\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "4 web,web,db web db webX",
        "output": "1\n1\n1\n1\n6\n1\n7"
      },
      {
        "input": "1 webX",
        "output": "0\n0\n0\n1\n1\n-1\n0"
      },
      {
        "input": "1 web",
        "output": "1\n0\n0\n0\n1\n1\n2"
      },
      {
        "input": "1 db",
        "output": "0\n1\n0\n0\n1\n1\n3"
      },
      {
        "input": "100 web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web web,db,web",
        "output": "0\n0\n100\n0\n300\n1\n7"
      },
      {
        "input": "75 web,db,webX,DB,other,web,other db,db,webX,webX,web,webX,db,DB,other other,webX,other,DB,other,other,webX other,webX other,web DB,webX,DB,web,DB,db,web,DB,other,webX DB,web,webX,other,other,db,webX,other,DB,db,web,webX DB,DB,webX,web,DB,db,other,other,db,db,web,web webX,web,other,webX,web,webX,db,other other,db,webX,other web,webX,web,other,DB,other,web,other,web,db db,other,web web,webX,DB,DB,other,other,other,db,webX,web,web other,webX,db,web,db,web DB,db,DB,web,web,web,db,other web,web,web,DB,other other,db,DB web,other,other,other,other,other,webX,webX,other db,DB,web,other,DB,db,db other,web,DB,db,DB,db,db,web,DB,web,DB other,other,other,web,web,web,DB,webX,other,other,db,webX web,other,web,other,DB,other,webX db DB,webX,db db,web webX,webX,webX,DB,webX,webX,DB,other,web DB,DB,DB,db,other,web,other,DB other,web,web,webX,DB,webX,other,other,other,other,db,webX db,webX,web,web,other,other,webX other,webX,web,other,web,db,webX,other,DB DB,db,web,webX,db webX,db,other,web,DB,other web,DB,db,db,webX,web,web,webX,other,web,web other,web,DB,db,other,db,web,web DB,web,DB,other,DB,DB,web,webX,webX,webX other other,DB,db,db,db,webX,db,webX,db,db webX,other,DB,webX webX,db,other,other,web,other,web,webX web,web,DB,db,webX,db,web,webX,db,webX web,DB DB,other,other,db,web webX,web,webX,DB webX,webX,webX,db,webX,web,db,web,webX,db,webX web,other,webX,webX,other,webX,other,DB other,db other,webX,DB,other,web,web,web web,web,web,webX,webX,webX DB,db,web,other,web,web webX,DB web,other,web,webX,webX,web,web,other,webX,web other,DB,other db,other other,other,other,other,db,webX,DB,db,other,db,webX,DB web,web,other,db,db,webX,db,db webX,other,DB,db,webX db,web,DB,other,other,webX db,db,webX,db,db,web,web,DB db,db,webX,DB,other,webX,webX other,webX,other,other,other,webX,other,webX,DB other,webX,webX,web web,webX,db DB,webX,webX,db,web,db,db,db,DB,webX,db,web other,webX,web,webX,webX,web,db db,web,webX,other,other,webX,db,db,db,db webX,web,db,webX,other,web,DB,DB,DB web,db,web,web,DB,db,DB,webX other,webX,webX,web,web,db,DB,web,web,web,DB other,db,web,db,web,db,db,webX,webX,webX,DB,webX web,webX,DB,webX,web,db,web,other,other,db,other,DB web,other,db,db,db,web,webX,web,DB,DB,web,webX DB,DB other,DB,other,other,other,DB DB,webX,other,webX,web,other web,web,other,DB,db,db,web,DB,DB",
        "output": "14\n10\n42\n9\n535\n63\n19"
      },
      {
        "input": "77 web,DB,webX,web,other other,db,DB,other,DB,other,DB,db db db,web,webX,other,db,db,other,DB,other,db,other db,DB,DB,db,db web,web,DB,web db,DB,other,webX,other,db,webX DB,web,webX,DB,web,DB,DB,DB,DB,DB,other,db DB,other,other,webX web,web,DB,webX,webX,web,db,webX,webX,other web,webX,DB,DB,other,webX web,web,web,DB,other,web,DB,DB,webX,DB,other other,web,web,other,DB,DB web,webX,DB db,db,db,other,webX,webX,webX,db,DB,DB DB,db,webX,web,DB,db,other,other,webX,web,webX,DB webX,webX,other,webX,DB,db,other,db,web,db other other,webX,DB,db other,webX,web,other,web,db,other,web db,db,other,webX,db,webX web,web,other,DB webX,DB DB,web,webX,webX,DB,webX,DB DB,webX,db,DB,DB,web,other,DB webX,DB,other,db,webX,db web,web,web,webX,other,webX,other other,other,other,other,DB,webX db,web,other,web,other other,web,other,DB,web,db,db,DB,other,db,webX,other other,webX,webX webX,db,DB,other,other,db,webX other,web,web,db,other,webX other,db DB,web,web db,other,web,webX,web web,DB,DB,DB,other,db,webX,other,webX,webX,webX,other webX,webX,db,other webX,webX,web,web,web,webX,other,web DB,webX,DB,web,other,web,other,webX other,DB,web webX,other,other,webX,db,DB webX,other,web,web,DB,web,DB,web,webX,db,db,webX other,webX,DB other,webX,other,web other,db,webX,webX,DB,webX,other,other other,db,DB DB,webX,webX,web,DB,web,DB other,web,db,db other,DB,db web,DB webX,other,web,db,webX,other,DB,webX,DB,web other,db,db,DB,DB,other db,other,db,DB,db,db,db other,DB,web,other,webX,other,DB,db web,DB,DB,webX,other,web,web,db,web DB,DB,webX,db other,DB,webX web,db,web,db,db db,webX web,other,web other,webX,web,DB,DB,webX,db web DB,web,DB,webX,db,db db,other,DB,webX,web,web,web,web,DB,webX,web,DB other,db,DB,DB,webX,DB,web,DB web,web other,other,web,db,webX,DB,other,db,db webX,web,web,other webX,webX,web,db db,web,db,web other,webX,other,web,other,webX,DB db,other,other,web,DB,webX,webX,web,other,DB,DB webX,DB,DB,db,web db,db,webX,db,web,webX,other,other,webX,web db,webX,web,web,web,web,db,web,webX,web webX,other",
        "output": "21\n19\n29\n8\n473\n76\n18"
      },
      {
        "input": "67 DB,DB,other,other,web other,db,db,db,webX,web,web,webX,other other,DB,other,db,webX,db,other,other,DB,webX,webX webX,web,web,web,other,other,db,webX webX,other,web,DB,web,other,other,other,web DB,db,webX,DB,DB,DB,other,other,db,web other db,web,DB,web,web,DB,other,webX,db,DB DB,db,other other,other,web,webX,DB,web,webX,web,DB,web,other,db other,db,other,other,db,web,DB,db db,other,webX,db,web,web,web,webX,webX,db web db,db,db,other,webX,db web,db,other,webX,db,webX,DB,db,other,DB,DB,db other,db,webX,db,web,DB,webX,DB,db,webX,db webX,webX db,DB,db,web,webX,other DB,other,web,DB,webX,DB,webX,web,web,web,web,db webX,web,other,DB,db,web,web,web,DB,other,other,db web,db,web,webX,web,db,webX,other,webX,webX,webX,webX DB,webX,db,DB,db,db web,webX,webX,db other,DB webX,other,db,db,DB,DB,webX,webX webX,webX,webX,db,web,web,other,db,db web,db,DB,db,webX,db,webX,web,DB,DB,db,db db,other,webX other,web,other,web,db,webX,web,other,DB,webX webX,web,other,other,DB,other,DB,db webX,web,webX,db,webX,DB,webX,webX,web,webX webX,db,web,DB DB,DB,db,DB,other,DB,webX other,webX,other,DB,other,other,web,webX,other,webX webX,web,DB,DB,db,webX,db,web,web,webX,db,DB db,webX,webX,DB,other,web webX,db,db,DB,db,webX,other db,other,other,db,other,web web,other,web,other,other,webX,webX,web,DB,DB,other,webX webX,DB,web web,other,webX,db,other,other,other,db,db,other,webX webX,DB,DB,webX,DB,webX,web web DB,web DB db,db,db,web,webX,DB,other,webX,db db,web,DB,DB,web,webX,web,webX DB,other,web,DB,webX,web,DB,web,web,web webX,webX,other,DB other,other,web,web,web,DB,db,web,db,web,webX db,webX web,db,webX,web web DB db,web,webX other,other db,webX,web other other,other,web,db,db,DB,DB,db,DB,other db,webX,other,webX,DB,db,DB db,webX,web,web,db,webX,db,DB,web other,webX,webX,webX,other db db,other,other,db,web,webX,db,other,web,other,web,db webX,DB,db,DB,DB,db,db webX other,other,db,DB,DB,DB,web,DB",
        "output": "11\n12\n34\n10\n450\n27\n19"
      },
      {
        "input": "55 other,webX,other,DB,other,db,db,web,webX,other,web web,other,web,web,other webX,webX,webX,webX,db other,db,web,web,webX,db,web,webX,web,DB,DB db,web,DB,other,db,webX,webX,DB,DB webX,DB,other db web,db,webX,webX,web,other,other other,webX,DB,other,DB,db other,DB,db web,web db webX,DB,webX,db,DB,other,db,other,db,webX,other other webX,other,db,DB,webX,DB,other,DB,webX,other,DB db,other,db,other,webX,db,web,other,DB,db,db other,DB,web,other,web,db,DB,DB,other,webX db,webX,other,web,webX,webX other,db,other,DB,DB,DB,DB,db,db,web,webX,db webX,DB web,DB,db,DB,web,web,db DB,db db,DB db,webX webX,db,webX,other,DB,web DB,web other,db,db,webX,web,DB,db,web,DB other,other,other,DB webX,web,other,web,other,web,webX DB,db other,DB,db,other,web,webX,other web,db,web,db,db,DB,webX other webX,db,web,db,other,webX other,db,db,other,other,webX webX,web,DB,db,webX,DB,DB,db,DB,DB,db DB,webX,web,web,DB,other,other,other webX,web,web,DB,DB,db,DB webX,db,DB,other,other,other,web,web,db,other webX,web,other,db,other,db,other,db,other webX web,webX,web,DB,db,webX,webX webX,db,DB,db,webX,web,webX,db other,db,DB,web,other,DB,webX,db webX,DB,other,db,db webX,webX db,db,web,other,webX,web,DB,web,webX,webX other,web db,other,DB,DB,web,webX,other,web,DB,webX other,web,db,DB,DB,webX,webX,db,DB,other,webX,other other,other,DB,webX web,DB,web,db,db,other,webX other,DB DB,webX,other,DB,webX web,DB,webX,webX,webX,DB,web,db,webX,web",
        "output": "6\n13\n26\n10\n336\n16\n17"
      },
      {
        "input": "74 DB,other,other,DB,db,DB,web,other,other db,other,web web,web,db db,db,DB,other DB,DB,other,db,db,db,other web,other,db,db,DB,other webX,db,DB,DB,webX DB,db,db,db,DB DB,DB,db,db,webX,web,other,other,DB,db,other,webX db,other,webX,DB,DB,web other,web,other,other,webX,web,webX,web,db,web,webX DB db,db,db,other,webX,other,db,other,other web,db,webX,DB,DB,webX,db,web,db other,other,db,webX,db,DB,db web,other,other,webX,other webX,web,other,DB,webX,DB,DB,webX webX,other,DB,webX,DB,db,web,webX,db other,db,db,db,webX,other,DB,DB,webX,other other,db,db,web,webX,web,db,db,webX,db,web webX,db,other,DB webX,db,DB,webX,other,other,webX,DB,DB,other,db db,db,other,db,other,db,other,DB DB,web,db,other,web,webX,db db,DB,db web,DB,DB,web,other,other,db,db,web,db,other DB,webX,webX,web,other,webX,other,web,webX DB webX,other,other,db,webX,db,web,db,webX webX,db,web,other,other,webX,DB,other webX,webX,DB,web,webX webX,DB,db,db,webX,other,webX,DB,webX,webX,webX,webX web,other,DB,other,other,web,db DB,db,DB,other,webX,webX,web,DB,web webX,web,web,DB,db,DB,other,webX,other,db webX,DB,DB,other,web,other,DB,other,db,DB,DB,other other,DB,other DB,db,other,webX,DB,db,webX,db,db other,DB,db,DB,web other,other,db,other,webX,webX,other,DB,web,db,other,db webX,DB,db,web,web,other,web,DB,web,webX,other,DB webX,db,webX,web,web,webX web,db,web,DB,webX,DB,web DB,web DB,db,DB,DB,other,other,db db,web,webX,other,webX web,webX,DB other,db webX,DB,other,webX,DB,other,db,webX,webX,db,web,other db,db webX,db,db,webX,web,db,db DB,DB,webX,webX,webX,DB,web,other,DB,DB,db,other db,db web,other,webX,web,webX DB DB web,DB,webX,webX,webX,other,DB,other other,db,webX,web,DB,db,DB,webX DB,DB,web,web,webX,webX DB,other,DB,db,other,db,db,db,web webX,webX,web,DB,other,web,other webX,webX,DB,db,web,other,DB,DB,db,other,DB DB,webX,webX,web,webX db,db,other,db,webX,webX,webX,other,webX,DB webX,db,web,db,webX,DB,db,webX,web,db DB,web,web,other db,other,DB db,db,DB,other,DB,web,webX,webX,db,db,web DB,DB,other,other,webX other DB,DB,webX webX,db,webX,DB,webX,webX,db,web,other,db webX,webX db,DB,web,webX,other,web,other,DB,web,DB,DB,DB",
        "output": "12\n19\n34\n9\n506\n20\n21"
      },
      {
        "input": "42 web other,other,DB,web DB,db,DB,DB db,DB,webX,web,other,web,web,DB DB other,db,other,other,db,webX,web,web,db,webX,db db,DB,DB,webX,other,webX,other,DB,webX webX,DB,DB,other,db,DB,webX db,db,DB,db,webX,other,other,web,other db,webX,db,web,web web db,other,db,other,other,db db,webX,web,web,DB,web,db,other,other,db,web,DB web,db,other,db,db,DB,webX,db,other,other other,web web,web,other,other web,DB,web,DB,DB,web,db,web,other,DB DB other,webX,webX,DB,webX webX,webX,webX,db,web,webX,webX,other,web web other,webX,web db,webX,web,DB DB,db,other,webX,webX,DB,db,db,db,webX,db,webX other,web web,db,other,webX,web DB,webX,DB,db,other,DB,other web,db,web,DB,webX,web DB,db,web,web webX,web,DB,db,other DB,webX,DB,DB,db,web,other db,other,webX,webX,webX,other,db,web,webX,other,webX db,other,web,other,other other,webX,DB,webX,db,DB,web,other db,web,other,web,db,db,other,webX,webX db,webX,webX,DB,other,other,web,db,webX,DB DB,db,db,web,web,DB,webX other,webX,db,DB,other,web other,DB,other,webX,other,webX,other,DB,other,db,web,DB other,web,webX,web,web,db,webX,DB,other,other,webX,DB other,DB,DB,webX,webX,webX other,db,web,other,other,web,webX,db",
        "output": "8\n6\n24\n4\n269\n13\n17"
      },
      {
        "input": "97 web,webX db,web,webX,web db,DB,web,db,webX,DB,DB,db,webX,DB,webX,webX other,other,webX,other other,web,web,webX,web,webX,DB,db,web,db,other,other other,DB,db,other,webX,DB,other other,web,other,db,DB,db,other,other web,web,db,web,db,web,DB,web,other,web DB,webX,other,db,DB,web other,db,db,db,web,web,DB,DB,other,other,db,web other,other,web,webX,DB,db,webX,webX,other,db,db,webX other,webX,DB,web,web,other,web,db,webX,other db,webX,web,db,other,db,db,DB,db,DB,webX DB,DB,other,other,web,DB,webX,DB,other,other,web,db other,DB,DB,other,webX,DB,web,webX,DB,DB webX,DB,web,web webX,other,other,db,other,web,db,webX,db,web other,other,DB,webX,db,DB,other,webX,webX,other,webX,other webX,other,webX,db,web,DB,web,db other,webX,webX,other db,other webX,other,webX,other,webX,DB,other,other,web,webX,db web,webX,DB,webX,other,web,other web,web,other,webX,webX web,other webX,other,webX,other,web,db,other,db web other,other,web,web,db,DB,DB,db,db DB,DB,other,other,other,webX,DB,db,db web,webX,web,web,db,web,webX,DB,webX,db,webX other,db,db DB,db,web,webX,webX,webX,other,web,other,other,web DB,web,other,web,web,db,web,web,other,other db,web,DB,DB,DB,other other,other,db,db,webX,db,webX,db,db db,DB,DB,webX,web,web,webX,DB,web webX,webX,db,webX db,webX web,webX,web,db,DB,other,db,db,db DB,DB,db,DB,web,webX,DB,webX,web,DB,db,other other,DB db,webX,webX,webX,DB,web,db,web,DB webX,web,db,other,DB,DB,other,webX,webX,webX,db,web DB,other,DB,other,db,other,webX,other other,db,DB other,DB,other,other,db,other,db db,webX,DB,webX,webX,other,webX,DB DB other,web,web,webX,web,webX,webX web,DB,db,DB,web,web,webX,web,DB,web,other,db other,DB,other,other,other,web,db,web,db,db,db,db web,web,db,DB,webX,db,webX DB,DB,webX,webX,web,db,web,other,other,DB,web other,DB,other,DB web,DB,DB webX,DB,db,DB,web,DB,other,DB,db,other db,DB,DB,webX,web,other,db,other,webX,db other,webX,webX,webX,db,db,other,db DB,DB,db,web,webX,DB DB,web,DB,db,webX,web,db,web web,web,db,webX other,other,db DB,DB,db,DB,db other,db,webX,DB,webX,db db,other,web,web,DB,DB,other db,other,web webX,webX,DB,web,DB,db,web,other DB,db,db,webX,DB,webX,other,db,db,webX,web webX,DB,webX,web,other,other,db,web db,DB,db,web web,DB,webX,DB,web,db other,other,web,web,DB,db,webX,webX,webX,DB,DB webX,webX,webX,webX,web,other,web db web,db,db,webX,other,DB,web,DB,webX,web web,DB,web other,db,other,web webX,DB,DB,web,other db,other,other,db,other,db,webX,db db,db,webX,other db,db,web web,db,other,other,DB,db,other,DB,web,other,webX web,other,web,db,webX webX DB,other,DB,DB,web,DB,db,webX,DB,db,web web,web,DB,web,webX,other,db other,DB,other,DB,other,DB,web,other,DB,DB db,DB,other,web,other,webX other,other,other,other,other DB,web,DB,webX,webX,DB,DB,other,web,webX,webX,db DB,DB,webX DB,webX,db,webX,DB,db,web,DB,web db,webX,web,webX,db web,DB,db,DB,webX,db,db web,DB,webX,db,web,db,DB,db,web webX,DB,DB,db,db db,DB,other,DB,db,webX,db,db,other",
        "output": "13\n21\n55\n8\n694\n51\n19"
      },
      {
        "input": "33 DB,DB web,web,db,other,db,DB,web,other,db,webX DB,webX,DB webX,other,web,web,web,DB,webX,webX,db,other,webX DB,webX,DB,db,webX,db,other,DB,db,db db,web,db,web,other,web,db,web,webX other,db,db,web,db,webX,web,web,DB,web,other DB,web,DB other,webX,db,web,webX,other,DB,web,webX,web,web,other db,web,other db,web,other,other,db,db webX,other,DB,web,db,DB,web,web,webX,db,other,db webX,webX,db,other,webX,webX,DB other,webX,webX,web,other other,db,db,DB,other,db,db,db,db,db,web web,webX,db,other,web,web other,DB,DB,DB,other,other,web,web,db,db,other,db db,db,other,other,DB webX,other,other,webX,db,webX,other,db webX,db,webX,webX,webX,db,other,DB,DB,DB webX,db,DB,webX,web,other,web,other,DB,DB web web,db,webX,web web,webX,db,web,DB,other,web,other,webX other,DB,DB,db,web,other,DB web,db,DB,DB,DB,other,other,webX web,DB,DB,other,db,db,db,web DB,other,other,other,webX webX,DB,other,DB,web,db,db,db,DB,other,other,other web,DB,web,other,other,db,DB DB webX,db,other,other,other,web,other,webX,DB,other,db db,webX,other,other,webX,DB,db",
        "output": "3\n6\n20\n4\n246\n15\n23"
      },
      {
        "input": "84 DB,other web,webX,web,other,web,web,web webX,other web,webX,DB,DB,webX,web,db,DB,other,other,DB,DB webX,other,web,other db,db,db,DB,webX,DB,web,DB,DB,db,web,other db,db,db,webX,web,web,db,webX,db,other,web db,db,db,DB,webX,web,webX,web webX db,other,webX,web,DB,web,other,webX DB,DB,other webX,web,web,DB,web,DB db,web,web,webX,web,web web,DB,other,other,DB,webX,db,DB webX,DB,db,web,DB,webX other,webX,db,other,DB,webX,DB,other,db,web webX,DB,other,webX,db,web,DB,other,DB,DB web,webX,webX,web db,DB,DB,db,web,web other,webX,web other,webX,other,web,other,db,other DB,db,other,db,DB,DB,web DB other,DB,webX,db,DB,DB,other,DB,other webX,db,DB,DB,DB web,web,web,other,webX web,DB,web,other,webX,db,DB db,db,other,web,other webX,webX,other,web,db db,db,other,other,web,db,DB webX,db,other DB,DB,DB,other,other,other,DB DB,db,webX,DB,DB webX,webX,web,webX,webX,db,web,webX DB,webX,webX,other,DB,DB webX,db,db,DB,web other,other,webX,webX,db,web,DB,db,webX,webX web,webX,other web,other,other,other db,webX,DB,webX,db,DB,DB db,web,other,db,other,web,other,DB,web,webX,webX,db web,webX,other,db,other,web,web,web,other,db,DB,web web,webX web,web,other,other,webX,db,web,webX,webX,webX,web,other web,other,web,webX,other,DB,webX db,db db,DB,DB,webX,other,web,other,webX,webX,db,web web webX,DB DB,webX,webX,webX,web,web,DB,web,webX webX,other,web,webX web,webX,webX,webX,DB,DB,DB,web,web,other,webX other,other,webX,web,other,DB,other,web,db,web,other webX,db,db,webX,webX,other,other webX,other,DB,DB,web,webX,web DB,DB,web web,DB,web,web,DB,web,webX,webX,db,db,db,DB DB,web,db,db,db,web,web other,DB,db db,other,webX,db,other,db,webX,web,web,db web,other,DB,web,db,web,db,other,webX,other,db,db db,db,DB,webX,webX,other,web,web,db,webX,DB web,DB,web,other,other,webX,webX,other,DB,db,webX webX,DB,db,web,other,DB,db,db,db,webX,db,db other,db,db DB,db,other,other,db,webX,other,webX,webX,web,other,webX other,other other,DB,other,DB web,db,other,db,db,web,webX,DB,web,webX,db,DB db,db,web,webX,web,db,db,db,other,web db,web,other,web,web,DB,DB,DB,webX,db db,db,web,webX,DB,db,DB,web,other,DB,other web webX,web,DB,webX,DB,DB,db,db db,webX,webX,DB,db,DB,other,web,other,other,db,DB DB,other,webX,webX,other,web,webX,webX,web DB,db db,webX,db,other,DB db,other,DB,db,db,DB,db,db,web other,web,DB,webX,db,db,db,db,DB,DB,DB db webX,web,webX,other,other,db,db,web,web,web,webX other,other,DB,DB,DB webX",
        "output": "18\n12\n42\n12\n575\n7\n21"
      },
      {
        "input": "17 web,webX,DB,db,webX,DB,webX,web,DB,db db,web,db,other,web,webX,other,db,other,db,db,webX web,other,db db,web,web,db,web,other web,other,webX,webX,other,webX,webX DB,webX,db,db,DB other,db,DB webX,web,db,web,web,DB,web,webX,db,webX webX,web,other,webX,DB,webX,db,DB,other,db,other other,db db,DB,DB other web,webX,web,web web,web,DB,web,web,other,web,other,other other,web,other,other,other other,web other,webX,webX,DB,webX,other,other,DB",
        "output": "5\n4\n6\n2\n101\n2\n19"
      },
      {
        "input": "47 db db,web,DB,db,web other,db,DB,DB,DB,db,DB,db,db other,DB other,DB,DB web,other,webX,other,db,webX,webX webX,DB,webX,db,web db,webX db,db,other,db,webX,webX,other,other,other web,web web,DB,webX,webX DB,db,other,other,DB,other,db,webX,webX other web,web,web,webX,other,webX,webX,other,db,webX,db,DB DB,web,db,db,webX,other,web,db,web,other,DB,DB db,web,DB,db,other,DB other,webX db,other other db,webX,webX,web,other,DB,webX DB,web,webX,db,DB,DB,DB,webX,DB,web,DB,db DB,web web,other,DB,webX,webX,web,webX,other,db,web,web DB,web web webX,db,db,other,DB,DB,db,webX,other,db,other,db webX,webX,web,other,webX,webX,DB,DB,db,db,webX,other DB,db webX,db,db,db,web,web db,DB,DB webX,web,webX,other,other,db,db,DB,db,web DB,db,webX,webX,web,web,webX,DB,web,db,web,db other,other,DB,db,db,other,DB,other,webX,DB,other,web web,DB,web,other,webX,webX,web,DB,db,db,web,webX web,DB,DB,db,other,web,db,DB web,DB,other,other,db,webX DB,db,DB other,other,DB,DB,other,DB,webX,db,DB,web DB,webX,other,other,web DB,web,webX,web,web,DB,web,other web,other,webX,DB,other,webX,webX db,DB,DB,other,DB,webX,other,web,webX,other web,DB,db,db,webX,other,webX,db,other,other,other other,web,webX,webX,webX,DB,webX DB,db,db,db,other,db,other,webX,db,other,DB webX web,other,other,other,other,other,other,DB,other,DB,web,DB",
        "output": "10\n11\n20\n6\n309\n32\n17"
      },
      {
        "input": "66 DB,db,webX,DB,other,other,webX,db,other,webX,webX web,DB,DB,db,web,db,db,other other,web,web,web,other,other,web,other other,DB web,other,db web,other,web web,db,other,web,db,DB,db,other,DB,other,web webX,db,other,web,webX,webX,DB,other,other web,web,DB,DB,DB other,web,web,web,webX,webX,other DB,DB,webX,db,DB,web,webX DB,webX,other,web,other,web,web,DB,web webX,db db,DB,web,db,other,DB,webX,db,webX web,DB,webX,web,DB,webX,DB,other,DB,webX webX,web,db,DB,other,db,db,DB,DB,web,DB DB,db,webX,db,web,DB,webX,web,other,db,other,other webX,web,db,db,webX,web,web,webX,webX,db,other db,web,db,web,DB,other,other,DB,other,web,db other,db,other,db,DB,DB,DB,db,DB,other other,DB,DB,webX,other,DB,DB,web,webX,other,web db,webX,web,web,webX other,DB,db,other,DB,DB,db other,db,db,web other,DB other DB,web,webX db,webX,other,web,db,other,DB,webX,web web,web,DB webX,DB,other other,webX,web,db,webX,DB,DB,web,web,web,web,DB webX,other,webX,db,DB,other,DB,web db,DB,DB,db,webX other,web,other,webX,other,webX,db,other,DB,other DB,db other,db,webX,DB,DB other,db,other,webX,web,webX,web,db other,DB,web,db,DB,web,db,webX,DB other,webX,db,other webX,DB,web,web,web,other web,db,web,db,web,db other,web,other,webX,other,other,db other,web,web,DB,webX,web,web,web web,db,DB,db,other,db,DB,db db,DB,other,db,webX,webX,other,DB DB,webX,db,db db,webX,webX other other DB,webX,other,webX,webX,DB,other,other,db,db webX,db,DB,db db db,db,web,web,web,DB,DB,webX,webX,db,other,other web,other,DB,web,other,db,webX,DB,web,other,webX db,other,db,other,DB,web,db,DB,other,webX DB,other,db,db,other,webX,web,webX web,DB,webX,web,webX,web,db,webX,webX,webX,other other,DB,db,db,other,web,webX,webX,other,other,webX DB,other,DB,webX,webX webX,db,DB,webX,db,web,db,db,webX web,webX,db,DB,DB db,other,db,DB,web,DB web,webX,DB,DB,db,DB,other,webX,DB,other,DB,DB web,webX,db webX,db,web,webX,web,db,DB,webX other,DB,web",
        "output": "12\n14\n33\n7\n451\n7\n15"
      },
      {
        "input": "12 DB,DB,db,web,DB,other,db,other,db webX,web,web,webX,webX,DB,DB,web,webX,web other web,db,DB,DB,web webX,other,web,webX,webX db,web,DB,web,other other,other,web,webX DB,other,db,db,db,other,web,DB DB,web,DB,webX,web,DB,DB,db,other web,webX,DB,webX,web,other,webX,webX,web,db,webX other,web,other,other,db,DB,db db,DB,webX,db,other,DB,web,db,db,DB,webX",
        "output": "3\n0\n8\n1\n85\n12\n14"
      },
      {
        "input": "61 db,webX,webX,other,web,web,db,other,web,db,other web webX,webX,webX,web web,webX,DB,db,other,web web,other,web,DB,web,webX,other,webX,DB,DB,web db,db,db,web,db,webX,db,DB,webX,other web,db,web,web,other,web DB,web other,db,other,webX,other other db,web,db,webX,other,db,web,db,webX,web,db webX,web,DB,DB,other,webX,other DB,webX,DB,webX,DB,DB,webX web,web,web,db,webX,webX,web,other,other,web,web,webX db,other,web other,web,DB,db,web,webX DB,other,webX,webX,db,db,DB,web,db,db,webX,DB DB,webX,webX,other,other,web webX,webX,web,db,webX,db,other,DB,webX,webX,db webX web,db,db,web,web,web,DB,db webX,web,db,web,web web,web,DB,db,web,webX,web other,other,other DB,db,other DB,DB,web,db,DB,DB,db,webX db,DB,db,DB,db,DB web,DB,web,DB,db,web db,DB,web,db db,web,web,other webX,other,db,other,other,db,webX,other webX,db,webX,webX,web web,DB,other,DB,webX,DB,webX,webX,other,db,DB,web web,other,web,web,webX,DB web,webX,other,web webX,other db,other,db,db,webX,DB,other,web,webX DB,webX,DB,DB,other DB webX,other,DB,other,webX,other web,webX other,DB,db,other,web,web other,webX,webX,webX,web,db,webX,other,web,webX,other,db db,DB,other,DB,DB,web,DB,web,db,other DB,web,db,DB,webX,db,web,DB webX,web,other,other db,DB,db,db,DB,webX,webX,web,DB,db,web,db DB,other,web,db,web,other,webX other,db,DB,DB,web,webX,webX webX,other,web,webX,DB,other,other,other,DB web,webX,DB other,DB,db,other webX,other webX,web web,other webX,other,other,other,db,web,web,web db,DB,other,DB,webX,webX,webX,DB,DB,web,web webX,db,other,webX,other,db,DB,webX web,other,webX,other web,web,web,DB,web,webX DB,webX,web,other",
        "output": "17\n6\n29\n9\n376\n11\n21"
      },
      {
        "input": "87 webX,db,webX,web,webX,webX,web,web,web,webX DB,DB,web,web,other,DB,other other,other,DB,webX,webX,other,other,webX,webX,DB,other,webX webX,db,webX,DB,webX,DB,web,webX web db,DB,DB,other,db other,webX,web,other,other,web,web,db,web,webX,webX DB,other,DB,db,DB,other,other,web,web other,other,DB,other,webX,DB,DB db,DB,webX,DB,other,DB,webX,DB,db,webX,webX other,web,db,db,DB,DB,other,db,DB,DB webX,other,other,other,other,DB,DB,web,DB,db webX,web,db,DB,webX DB,DB,other,DB,other other,web,DB,web,webX,other,web,web,other,db,db other,other,webX,other,other,web,DB,DB,db DB,db,other,DB,web,db,web,other DB,web,other,DB,other,other,other,webX,web,DB,webX,DB db,web webX,web,web,web,other,DB,webX,other,other,web,other,DB web,db,db db other,webX,DB,db other,db,web,DB,web,other,webX db,other,webX,DB,DB,db,other,DB,webX,other,db,other DB,DB,DB,other db web,other webX,web,other,other,DB,db,DB,webX,web,web db web,other,DB db DB,other web,db,db,db,webX,web,other,web,other other,db,web,other webX,db,web,db,other,other,other,db,web web,db,webX,db,webX,DB,db,db,web,webX,db,DB other,web,db,other,db,db,webX,web,db,other,DB,web DB,other,webX db,web web,web,DB,web,DB,web,DB,other,DB,db,DB webX,db,webX,webX,DB,db,web,webX DB,DB,DB,web webX,db,DB,webX,other,web,db,DB,web,web,db db,DB,web,db,DB,db,DB,other db,other db,db,webX,db,webX web,DB,db,web,other,webX web,DB,web,DB,db,web,db,web web,DB,web,other,webX,webX,webX,web,DB other,webX,DB,DB,webX,webX,other,web webX,other,other,DB DB,webX,DB,web,webX web,db DB,web,other,DB,web,web,webX,webX,webX db,DB,DB,db,web,db,DB,web webX DB,webX,other,db,webX,webX,DB,db,DB DB,db,db,web,webX,db,DB,webX,webX DB,web,db web,db,web,db DB,web,web,db,db,DB,DB,DB,web DB,db,db,web,web,web,db,web,DB,db DB,DB,webX,web,db,db,db web,webX,DB other webX,web,other,DB,web,other,webX,db,webX,webX,DB webX,webX,web,other,other,DB,webX,web,web webX web,webX,db,web,webX,other,DB,web,webX,web DB,webX,webX,web,DB db,db,DB,webX,webX webX,db,web,other,DB,other webX,webX,db,db,db,web,db,web,DB webX,web,other,other,webX other,db,DB,web,web,other,webX,db,web,webX,webX webX,other,web,other,db,other,DB,DB,DB db,webX,DB,web DB,web,DB,DB,other,db,db,other,other,other web,web,DB,webX,db,web webX,webX,db,DB,db,db,web web,webX,DB,other,DB,db,webX other,DB,DB,DB,other,other,db,db,webX,other,DB,webX webX,other,webX,db,web,web DB,DB,web,other,db other webX,DB,other,db,web,DB,web,DB,db,other,webX,db",
        "output": "15\n13\n48\n11\n582\n63\n20"
      },
      {
        "input": "68 webX,web,db,DB,web webX,web other,DB,DB,webX,db DB,webX,webX,other,db,DB db,db,DB,other db DB,web webX,webX,webX,db,webX,other DB,other,db,DB db,web,web,webX,webX db,other,other DB,webX,other db,web,web,web,other,webX,DB other,DB,web,web,db,other,db,DB DB,db other,DB,web,other,other,webX,db,DB,web webX,db,DB,DB,other,db,other,web,DB,web,web,webX webX,other,db,webX,webX,DB db,web web,webX,DB web,web,webX,web,web,DB,other,DB,db webX,DB,webX,webX,other,db,web,DB,DB other,db,webX,web,DB,web,db,webX,webX other,web,other,DB,db,db webX,web other,web,web,other,DB other,webX,DB,db,DB,DB webX,web,db,DB,DB,other,db,web,other,webX,DB,DB web,db,db,web,other,webX,db,web,DB,DB,webX web,db webX,DB,db,DB webX,webX,db,DB,DB,webX webX,webX,DB,webX,other,db,webX,webX,web DB,other,web DB,db,other,web web,web,DB,webX,DB,db,webX,web,other,other,web db,db,db,DB db,web,DB,webX,other,web,other,other,other,web,webX,other web,webX,db db,DB,webX,other,DB,web,webX,other,db,webX,db,webX DB,db,db,DB,db,db other,db,db,other,webX,db,DB,DB,webX,other,DB,DB web,db,DB,DB,webX,webX,webX,other,db,web web,other,DB,db,webX,db,db DB,db,web,other,db,other,other,webX other,web,web,web,DB webX,DB,other web,DB,db,DB,db webX,webX,webX,web,db,db,web,webX,web,other db,other,web,DB,webX,web,web,webX other,webX,webX,other,web,other,db,web,db,webX webX,webX,DB webX,webX,db,db web,web,db other,db,other,db,db,webX db,DB,web,other,other web,other,DB,DB,webX,web,other,DB,db webX,DB,web,web,DB,web webX,web,db,db,other other,other webX,webX,web,webX,web,webX,DB,web,other,other,webX DB,web,other,other,webX,web,DB,other,web,db,db other,web,DB,webX,db,other other,web,webX,other,web webX web,other,DB,db,webX,web,db db,db,webX,other,web,db,DB,web,db,other,web webX,webX,webX,DB,other,DB,other,db,db,other,webX",
        "output": "10\n18\n35\n5\n424\n67\n18"
      },
      {
        "input": "98 DB,DB,web db,webX,other,DB web,webX,DB,db,web,other other,DB,DB,other,webX,db,db,webX,other,web web,webX,DB,DB,other,webX,webX DB,DB,DB,other,db,webX,webX,webX other,webX,DB,webX,webX,webX,web,webX,other webX,db,other,db,DB,webX db,webX,web,DB,webX,webX,web,webX,DB,other db,web,web,web,db,web,webX,web DB,db,web,DB,web,db,db,web,webX,DB,other,DB web,web,web,web db,webX,web,other,webX DB webX,other,other,DB,web,web webX,DB,webX,DB,db,DB,DB,web,other,other,web,DB other,other,webX,other,DB,web,other,webX web,db,DB,webX,db db,web other,web,DB db,webX,db,web,webX other,db,webX,db,webX webX,db,webX,other,other,DB,db,web,web,webX,other web,web,db,other,db,db web,DB,other,DB DB,other other,db,DB,other DB,other DB,other,other,DB web,web,other,DB,db,web,db,web other DB,db,web,webX web,DB db,web,DB,DB,web,web,other,db,web,webX,other,DB other,other,webX,other,webX,DB,other web,web,other,webX,db,other,other,web,db,other DB,DB,db,other db,DB,webX,webX,webX,DB webX,web,DB,DB,DB,DB,webX,DB,db db,web,db,web,web,DB,DB,other,db,db,other web,db,webX,other,other,db,other,other,DB,web,other DB,web,DB DB,webX,db,webX,DB,webX,web,web web,db DB,webX,web,web,DB,db,web,DB,DB,db,webX webX,webX,web,DB,webX,other webX,DB,DB,web,db,db webX,web,db,other,webX,db,DB,DB,web web other,web,other,webX,other,db,webX,other,db,webX,DB DB,other,web,webX,webX,other,db,web,DB,webX other,other,web other,DB,webX,DB,web,DB,webX,DB,web,db db,other,web,webX,webX,DB,webX,webX webX webX,DB,web,webX db,DB,db,other,other,DB,DB db,webX,web,db,DB,web,webX other,DB,webX,other,other other,db,db,DB,webX,other,DB web,db,web,db,webX,web,db,other,other webX,webX,db,other,DB,other,other,web,DB web,other,web,DB,web,db,db,other,webX,db other,other,DB,DB,db,db,DB,webX,web,web,web,other web,DB,web,other,web,webX,web web,db,webX,webX DB,webX,web,web,DB,webX,other,db,DB,other web,db,DB,DB,DB,web,web,DB,web other,db,db,db,web,webX,db db,web,DB,webX,web,webX,webX,DB,DB db,web,web,other,webX,db,DB,other,db,DB other,webX,web webX,db,DB,web,DB,db,webX,other,web,webX web webX,DB,DB,db,webX,web,webX,DB,webX,DB web,other,webX,db,db,webX,web,webX,other,db db,DB,webX,other,DB,web,other web,web db,db webX,DB,db,DB,web,web,webX,db,db,DB DB,webX,db,other,web,other,other,web DB,DB,db,web,db,webX,db,webX,DB db,other db,other,db,other,DB DB,web,other web,db,DB,db,webX,other web,DB,DB,DB,db web,web,webX,DB,other,db,other,db,other,DB,db,web webX,web,db,other,db,web,other,db other,DB,web,web,other,web,web,DB,db,db DB,db,other,DB db,web,web,DB webX,db db,DB,db,web,web,web,DB,DB,db,webX,DB,web DB,webX,other,web,other,DB,DB,other,web,webX,web web,db,web,webX,other,other,other,other,db web,other,DB,other,web,web,db,webX other,other,DB,web,webX,webX,web,web,db,web,web,db",
        "output": "20\n14\n56\n8\n657\n40\n18"
      },
      {
        "input": "2 webX,webX,webX,web,webX,DB web",
        "output": "2\n0\n0\n0\n7\n1\n2"
      },
      {
        "input": "62 other,web,other,other web,other other,other other other,DB,other,db,db,web,web,other,webX,DB,webX,web DB,DB,web,web,web,DB,DB,other,db,db,web,webX other,DB,db,web,DB,web DB,db,other,other,web,other,other,other,webX,db,webX,db db,other web,web webX,db,DB,DB,db,DB web,db,DB,db,DB,webX,other,DB db,other other,db,db,DB,DB,db,other web,webX,DB,webX,DB,DB,db,other,webX,db,other,DB db,DB,DB,web,webX,webX,DB,web web,web,DB,db,db,webX,db,web db,db webX,DB,DB,db,other,web,webX,webX,db,DB,DB db,webX,webX,DB,db,DB,webX,other other,other DB,webX,other,webX,webX,web,webX,web,web,webX,db db,db,webX,DB,web other,DB,web,DB,DB,other,db web,web,webX,db,web,other web,other DB,webX,webX,DB,other,webX,DB,other,webX,db,webX other,other,web,db,other,web,webX other,webX,web,webX,DB,other,web,web,web webX,other,other,webX,web,other,DB other,webX,db,web,webX,other,DB,DB,web,web,web,db DB,DB,db,web,web,webX,other,web,DB,db,web,webX webX,web,web,db,webX,web,other,other,other,web,web db,webX,web,db,webX,web,web,DB,db,other,web,other web,DB,web,web,db,web,webX,db,DB,other,other,DB DB,DB DB,web,webX,other db,webX,DB,DB,web,other,other,db webX,web,other,db,webX,DB,other,other webX,web,web other,webX,webX web,db,DB,db,DB,DB,web,webX,webX,webX,web web DB,DB,DB,DB webX,webX,webX,web,DB webX,db,DB db,other,db,DB DB,web,webX,web,web,webX,webX,webX,webX,DB db,db,DB,web,webX,web,webX,DB,db,DB web,other,DB,web,webX,DB,other,DB,other,db,web,web webX,web,web,db,DB,DB,web,other,web,DB,db,web DB,db,web other,webX,db,web,other,db web,web,db other,DB,db,web,webX,db,DB web,other,DB,DB,other,webX,db,other,webX,web,web,other webX,web,web,other,db,web,other,db,DB,DB,DB web,webX,db,DB,DB,DB,other webX,DB,web,web,DB,other,DB,db,db,web DB,DB,web,web,other,DB,web,webX DB,web,webX,web,webX,other,other,web,DB DB,webX,DB,web,webX,web,web",
        "output": "14\n9\n33\n6\n436\n34\n17"
      },
      {
        "input": "77 other,web,webX,db,webX,web,db,webX,db,webX db,other,DB,other,webX,web,web,web web,webX,other DB,web,web,DB,other,DB,other,other,DB,db,webX other,other,db,db,db,DB,webX other,DB,db,webX,web,webX,webX,DB,web other other,other,web,db,web,db,webX,db,db,DB,db other,db,webX,other,db,DB,webX,other,DB webX,web,db,web,webX,web,DB,web web db,web,db,web,DB,db,db,DB,other,web web,DB,other webX,other,db,other,DB,webX,web,db db,web,other,web,DB,other,other web,DB,db,webX,web db,web DB,other,other,web,webX,other DB,db,DB,webX,webX,webX,DB,web,web other,webX,db,web,webX web,web,web,other other web,other,web,webX,DB,web,other,webX,webX,webX,other,webX webX,web,webX,db,db,DB,db webX,web,web,DB,other,webX,web,db,DB other,web,web,db,webX,other DB,other,web,web,web,other,other,webX,db db,db,webX,other,webX,other,DB db,web,DB,other,webX,webX,other,DB,other web,db,other,other,db,other,web,other,web,other,other,db other,other,DB,webX,web,db,DB,db,other,db,DB webX,web,other,other,DB,web,web web,web,web,DB,web DB,other,DB,DB,db db,db,db,DB,other,webX,db,other,other db webX,DB,DB web,db,db,DB,db,webX,db,other other,webX,db,web,webX,DB DB,webX,db,other,DB,DB,db,web,db,db,DB DB,db,DB DB,other webX,web web,webX,web,web,webX,DB,DB,web DB,DB,DB,other,other,db,web,other,web other,other,web,webX,webX,webX,webX other,db,webX,DB,other,web,webX,other,db,web DB,DB,web,DB,db,webX,webX,other,other other,db,web,DB,other,DB,other,db other,web,DB,web,web,webX,db,webX,webX,db,db other,db,DB,db,other,web,DB other,web,DB,db,DB,other,web,db,other,db,other other,web DB,DB,webX,webX,DB,web,db,other,other DB,webX,db,DB,DB,db other,db,web,web other,db,DB,other,web,webX,DB,web,web web,webX,DB,webX other,webX,web,db,web,web DB,db,DB,web,DB,web,other,web,db,other other,db DB,web,webX,db,web,webX,web,DB web,web db,DB,DB,web other,webX,webX,db webX,DB,web,other DB,web,webX,other,webX,DB,web,webX,web,web web,web DB,webX,web,DB,webX,webX,DB,db DB,other,DB,DB,web,other,db,web webX,db,web,db,other,web,web,web webX,other,DB,db,web DB,web,db,db,web,db,DB,web other,db,web,webX web,webX,webX web other,other,web,webX,web",
        "output": "20\n10\n43\n4\n498\n8\n19"
      },
      {
        "input": "75 db,DB,db DB,other,db,db,webX,webX,webX,db,webX,webX,DB other,other,DB,webX,db,other,web web,other,DB,webX,webX,other,db,DB db,web,db other,db,webX,web,DB,webX,db,DB,web,DB webX,other,db,webX,web,other webX,db,web,web,DB,webX,webX,webX,other,web web,DB,other,DB,DB,web,DB,other,db,other,db,webX web,db,webX other,webX,DB,other,db,db,webX web,DB,web,DB,db other,web,webX,other,webX,web,webX,other,db,web DB,webX db,webX,DB,db,webX,webX,db,DB,other web web,other,web,web,other,DB,web,DB,web web,DB,webX,db,DB,other,db,web,webX,db webX,webX,other,DB,other,db,web,db,db web,DB,DB,DB,db,db,webX other,web,webX,web,webX,db DB,web,db,web DB,DB,other,webX,DB,other,DB webX,other,other,web,other,other,webX,other,web,other,DB db,web,web DB,DB,DB,web DB,DB,other,web,web,webX,web DB,DB,web,other,webX,db,web,webX,other,webX,web,other web,DB,web,DB,web,webX,webX,web,db,DB,DB,other db,db,DB,other,other,db,db,other,webX,other web,other db,webX,DB,DB,other,web,web,other,db DB,DB,web,web,DB,DB DB,other web,DB,webX,web,db,webX,webX,db,web,other,db webX,other,web,DB,db,other,webX,DB,web web,other,DB,other,DB,webX,webX other,web,other,DB,webX,web,webX,webX DB,DB,DB,web,DB webX,db,other,web,other,other db,DB,webX,db,db,webX,web,webX,DB,webX,other,db webX,DB,DB,webX,webX,other,other other,DB,db,other,web,other,webX,db webX,db,DB db,db web,DB,db,web,other,web,webX,web,other,db web,other,other,other other,web,db,db,DB,other,other,DB other,db,web,db,other,db DB,web,other,webX,DB,DB,db,db,webX,webX other,DB,webX,other,db,db,webX,DB,webX,web,web,webX other,webX,other,webX,web,web other,DB,web,DB,web,webX webX,other,db,other,other,webX,db,db webX,other,DB,db,web,db,web,web,db,DB,DB db,other,web,DB,webX,DB,db,webX,web,db,DB,db DB,db,other,other,other,web,web,webX,webX,other db,other,db,webX,other,db DB,db,webX,web,web,other,db,db,other,db,webX,DB db,DB other,other,web,webX,web,web,web,webX,db other,db,webX,DB,web,webX,webX,DB db,db,DB other,other,DB web,DB,DB,DB db DB,other,web,webX,db,web,db,web,webX,other DB,webX,web,DB,db,webX,webX web,db,web webX,webX,other,db,db,webX,db,webX web,web,other,other,DB,webX,web,web web,db,db,other,web,webX db,web,db,DB,DB,DB,other,webX,db,webX,DB,db other,db,DB,DB,webX,other web,webX,web,other,webX",
        "output": "16\n14\n40\n5\n531\n56\n16"
      },
      {
        "input": "9 webX,webX,webX,DB DB,web,DB,db,webX,DB,webX,web,DB,DB db,other,web,web,web,db,other,DB,other,webX,webX webX,web,db web,DB,webX,DB,web,web web DB,webX,db,webX,web,db,webX DB,DB,web,DB,db,other,web,web,db,DB,web DB,webX,DB,webX,db,DB,DB,other",
        "output": "2\n1\n5\n1\n61\n8\n14"
      },
      {
        "input": "97 webX,other,webX webX,db,DB,webX web,webX,db,webX,webX,webX,web webX,db,web,other,web,web,other,web,DB,webX,db,webX other,web,db,webX,DB,other,other,other,DB,web,other web,DB,other,db,webX,web,webX,db,db,db,DB other,other,webX,web webX,other,db,webX,web,web,web,db DB,other,other,web,other other,webX,webX,db,db,db other,DB,webX,web,webX,webX,DB,webX web,webX,web,DB,web,web other,DB,web,other,db web,db,DB,DB,other db,db webX,other,DB,web,DB,DB,webX,db,db,other,DB,other webX,DB,db,web,DB,web,DB,DB,other,other db,other,DB,webX other,DB,web,web,DB,other,DB,db,DB,db web,DB,webX,web,DB,other,web,db,web,webX,other webX,webX,webX,web,webX,db,web DB,webX,webX,webX,db,webX,other,web,DB,other,web db,db,web,DB,webX,webX,webX,web,DB,DB webX,db,db,DB,DB db,web,web,other,db,web,db,DB,DB,DB,DB,db web,web,other,db,other,other,webX,webX,other,web,db,db web,db,webX,web web,other,webX,web,other,DB,db,webX web,db,web webX,webX,other,web,db,db,db,DB other,webX,other,db,webX,DB,db,webX,db,DB DB,other,other,webX,webX,web,other,other,db,DB,webX,other webX,webX,webX,DB,other,DB,DB webX,db,DB,web,webX,web,web,DB web,other,webX,web,web,webX,web,db,other,db,db,db other,web,web,DB,DB,db,db,db webX,DB,DB,webX,web,other,db,DB,webX,other,other web,db,webX,db webX,other,other,other,other,other,DB,db,web,other DB,webX,db,web,other,webX,webX,other,DB,web,db DB,web web,DB,db,DB,other,webX,webX,other,DB,DB db,webX,webX,web,other,webX,DB,webX,web,webX,other,webX webX,web,DB,webX,db,web,web db,db,web,webX,db DB,webX DB,web,DB,webX,web,db,db,web,other,DB other,DB,db,web db,other,webX,DB,web,db,DB,other,other,other,other DB,other,other,other,webX,other,db,DB,web,web,DB web,web,web,other,DB,webX db,web,other,web,DB,web,other,DB DB,webX,web,webX,webX,db,other,webX,DB web other web,webX,other,webX,web,webX webX,web,DB,DB,other,db web,web,db,webX,DB,other,webX db,db,db,db,other,other,webX,other,webX,web,web DB,other,other,web,db,DB,webX,webX,web,db other,db,db,db,web,db webX,web,DB,webX,DB webX,web,other,DB,other,db,webX,db,DB,DB DB,web,DB web,web,other,webX web,other,webX,DB,db,DB,DB,webX,DB,other,DB db,webX,db,web web,DB,webX,webX,webX,db web,webX,DB,other,web,webX,other,DB db,db,webX,web,webX,webX,webX,web,db,web,other,web DB,db other,other,other,web,db,DB,DB,DB,other,other,webX db,db,DB,db,other,DB,DB webX,DB,webX,other,web,db,web,db webX,other,db,other,web db,webX,db,DB,db,other other,web,web,db db,other,db,webX,other,db,DB,other,DB,web,webX web,other,DB,other,other,other,webX,other,db,other,web DB,web,webX,webX,webX,web,db,db other other,webX,other,webX,DB,db,db,DB,web,webX,DB,db other,webX other,webX,db,webX,other,web,other,DB,other,web,webX,web web,DB,other,other,other,DB,web,db,web,db,DB,web other,other,webX,web,web,db,DB,db,db,DB,webX,webX db,other,DB,db,webX,DB,DB,DB,webX,webX,web other,web,web,db,web,db,DB,other,web,web,other db,DB,web,db other,web,webX webX,web web other,other,db,web web,web,webX,webX,webX,webX,DB,web,other,web webX,web,other,other,web,webX,db,DB,webX,other other,webX,webX,db,other,web,other,webX,db db,db",
        "output": "16\n10\n65\n6\n716\n35\n20"
      },
      {
        "input": "17 DB,web,db,webX,db,DB,other,DB,other,DB,other webX,db,other,webX,other web,other,db,other,db,web,DB other,web webX webX,db,web,DB,web other,other,webX,web,DB,webX,db DB,web db,other,DB,DB,db DB,DB,DB,other,db,web,webX,webX,other DB,db,webX,db,other,other db,db,webX,DB,db,db,DB,other,DB,webX web,DB,DB,db,other DB,other,web,other,other other,webX,db,other,web,db webX db,web,webX,webX,db,web",
        "output": "3\n4\n8\n2\n93\n12\n12"
      },
      {
        "input": "6 other,webX,db,DB,db DB web webX,other,webX,web,other,webX db db",
        "output": "2\n3\n0\n1\n15\n1\n6"
      },
      {
        "input": "85 DB,DB,web,DB DB web,web,other,other db,db,DB,DB,DB,other,db,other,web,other,webX web,web,webX,web,webX,other,other,db,other other,DB,other,other,web,DB,web,other,web,other,other webX webX,webX,webX other DB,other,db,DB,db,webX,other,other,web DB,webX,db,db,db,db,web,webX,DB,webX,DB DB,db,db,web,db,db,other,db,db db,webX,DB DB web,webX,web web,webX,webX,webX,other,webX web,webX,DB,other,web,DB,DB web,webX webX,DB,DB,DB,other,DB,DB,web,other webX db,webX,DB,webX,web,other,other,db,DB,db web webX,webX,webX,DB,webX,webX,db,other other,DB,DB,webX,webX,db,db,db,DB,other,db,webX DB,other,db,web,web,other,web,db,db,web,web other,webX,webX,other,webX,web,webX other,webX,db,db,DB,DB,db,DB,webX db,db,web,web,db,db,db,other,DB,web,webX other,other,DB,db,webX,web,db,web,webX,other,webX,web other,DB,db,db,webX,other,other,db web,other,web,webX,other,webX,other,webX,db,other,other,webX webX,DB,web,db,db,DB web,db,DB,webX,other,DB,web,other,db,db webX,other,DB,DB,other,DB,webX,webX,other other,DB,DB,web,DB,webX db,DB,web webX,webX,DB,other,webX web,webX,other,other,db,web,webX,DB webX,web,webX,DB,other DB,web,webX,DB,DB,web,db,DB,db,db DB,webX,web,webX db,other,DB,other,webX,web,db,db,db,db other,web,web,webX,other,other,other,DB,DB,other,webX DB DB,DB,webX,db web,DB,db,other,webX,other,webX,DB,DB,web,webX,webX web,other,other,db,web,web DB,db,other,web,other,web,webX web,webX,webX,webX,web,other,db,DB other,db,other,web other,other,other,other db,DB,other,other,other,db,web web,DB,web,webX,webX,other,db webX,db,other,web,web,DB,db DB other,other,other,web,other,webX,DB,db,webX,db,db,other web,DB db,web,DB,web,DB,webX,webX,web,DB,DB,db web,db,db,webX,web webX,db,web,other,webX,webX,DB,db web,webX,DB,other,web,other other,DB,webX,other,webX,DB,web,db,webX,db,DB db,db,web,web,web,db,DB,other db,web,db other,db,db,web web,other,db,other,webX,db,DB,DB db,other,db web,other,other,webX,db,other,db,DB,other,web,db,db webX,DB,db,webX db,other,db,web,web,web,DB,web,webX,webX web,webX,db,DB,db webX,other,web,web,webX,other,DB,web,web,other,DB other,DB,web,DB,db,webX,webX,other,db,db,db db,other,web,db,webX,db other web,DB,webX,DB,webX,other,db,webX,DB other,other,web,webX,webX,other,DB,web,web,webX,web webX,other,web,other,DB other,web other,DB,webX,DB web,other,db,other webX,webX,DB,other,webX webX,DB other webX,webX,web,other,db,web,other",
        "output": "20\n8\n41\n16\n553\n28\n21"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 web,web,db web db",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-text-classification-4",
    "topic": "text-classification",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "遊戲物件標籤分類",
      "en": "Game object tag audit"
    },
    "description": {
      "zh": "資料庫為每筆物件保存一串以半形逗號分隔的文字標籤。標籤是非空ASCII詞，可能重複；每筆資料至少一個。管理員關注兩種固定標籤「rare」及「quest」，希望分類所有記錄並找出最相關的一筆，而不是搜尋整串文字的子字串。\n\n每筆分為只有rare、只有quest、兩者都有、兩者皆無四類，分類以是否至少出現一次為準，每筆只歸入一類。相關分數為第一標籤出現次數的2倍加上第二標籤出現次數的3倍；重複標籤仍計入分數。統計全部標籤欄位總數，再找正分數最高的資料編號，平手取最早。若全部分數0，最佳編號−1、分數0。\n\n比對區分大小寫，例如rare與rareX是不同標籤。逗號是分隔符，不算標籤。同筆重複出現分類只計一次，但總欄位數及分數須包含重複出現。輸入沒有空欄或空白，不需處理CSV引號規則。使用SE時必須匯入text並使用text.split。",
      "en": "Each item has comma-separated nonempty ASCII tags. Audit exact case-sensitive tags \"rare\" and \"quest\", not substrings. Classify by presence, score=2*count(first)+3*count(second), count all tags and earliest best positive score. None gives -1,0. SE requires text.split."
    },
    "variables": {
      "zh": "n記錄數、s_i第i筆標籤串；a_i,b_i為兩目標出現次數，S_i相關分數、F全部欄數、I最佳編號、M最高正分數。",
      "en": "n,s_i tag string,a_i,b_i counts,S_i score,F tags,I best ID,M max positive."
    },
    "definition": {
      "zh": "S_i=2a_i+3b_i；F=Σ各筆分割後欄位數；分類依(a_i>0,b_i>0)四種組合。M=max(0,S_i)，若M>0則I=min{i:S_i=M}，否則−1。",
      "en": "S_i=2a_i+3b_i; F=sum tag counts; four presence classes; M=max(0,S_i),I=first positive max else -1."
    },
    "input": {
      "zh": "n後接n個逗號分隔標籤串；1≤n≤100，每串1–12個標籤，每標籤1–16個英數字。",
      "en": "n then n comma-separated strings; n1..100,1..12 tags,1..16 alphanumeric chars each."
    },
    "output": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "outputFields": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、1、1、1、6、1、7。",
      "en": "Example 1 gives 1, 1, 1, 1, 6, 1, 7 in the stated order."
    },
    "hint": {
      "zh": "先分割再逐欄比對完整標籤。",
      "en": "Split then compare exact tags."
    },
    "starter": "use text\n# Your code\n",
    "solution": "use text\nread n:Int\nfirst_only = 0\nsecond_only = 0\nboth = 0\nneither = 0\ntotal = 0\nbest = 0\nbest_id = -1\nfor i in 1..n\n    read raw:Text\n    parts = text.split raw \",\"\n    a = 0\n    b = 0\n    total += parts.len\n    for j in 0..(parts.len - 1)\n        tag = string parts[j]\n        if tag == \"rare\"\n            a += 1\n        if tag == \"quest\"\n            b += 1\n    if a > 0 and b > 0\n        both += 1\n    else if a > 0\n        first_only += 1\n    else if b > 0\n        second_only += 1\n    else\n        neither += 1\n    score = 2 * a + 3 * b\n    if score > best\n        best = score\n        best_id = i\nsay first_only\nsay second_only\nsay both\nsay neither\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "4 rare,rare,quest rare quest rareX",
        "output": "1\n1\n1\n1\n6\n1\n7"
      },
      {
        "input": "1 rareX",
        "output": "0\n0\n0\n1\n1\n-1\n0"
      },
      {
        "input": "1 rare",
        "output": "1\n0\n0\n0\n1\n1\n2"
      },
      {
        "input": "1 quest",
        "output": "0\n1\n0\n0\n1\n1\n3"
      },
      {
        "input": "100 rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare rare,quest,rare",
        "output": "0\n0\n100\n0\n300\n1\n7"
      },
      {
        "input": "16 other,other,other,quest,QUEST,other quest,quest rareX,rareX,other quest,quest,QUEST,rare,other,rare rare,QUEST,rareX,rare,QUEST,other,quest,rare,quest,rare other,other,other,rare,QUEST,QUEST rareX,rare,QUEST,rare,other,rare,QUEST,QUEST QUEST,rare,rare rare,other,rare,QUEST,other,rareX other,rareX,QUEST,rareX,other,rareX,QUEST,rareX,QUEST,rareX,rareX,rare rare,QUEST,rareX,rare,rare,quest,rare,quest,QUEST,other,QUEST,other rare,rareX,quest,other QUEST,rare,QUEST,rareX,rareX rareX,quest,rare,quest,rareX,other,QUEST,rareX,QUEST QUEST,rareX,quest,QUEST,rare,quest,QUEST,rareX,quest quest,rareX,rareX,rare,QUEST,QUEST,other,quest,rareX",
        "output": "6\n2\n7\n1\n110\n5\n14"
      },
      {
        "input": "84 rareX QUEST,rareX,quest,quest,rare,quest,QUEST other,rare,QUEST,quest,quest,rare,quest quest,rare,QUEST,QUEST,other,QUEST,quest other,quest,rare,QUEST,quest,quest,other,other,quest,QUEST,rare,rareX quest,other,QUEST,QUEST,rareX,quest,QUEST,QUEST,quest,QUEST QUEST,QUEST,quest,quest,quest,quest,quest,rareX,rareX,rareX other,QUEST,rare,other,other,rare,rareX rareX,rareX,other,other,quest,rare,quest,other,other,rareX,rareX QUEST,quest,QUEST,quest,quest,QUEST rare,quest,rareX,rareX,quest,rare,rareX,rare,QUEST,QUEST quest,QUEST,quest,rareX,rare,rareX,rareX,other,quest quest,other,other,rare,other,other rareX,other,other,rareX,QUEST,rareX,rare,QUEST QUEST,other,rareX quest,other,quest QUEST,QUEST,other rare,rareX,quest,other,rare,quest,quest,other,rare QUEST,rare,QUEST,QUEST other,rare quest,quest,rare,quest,other,QUEST,QUEST,QUEST,QUEST QUEST,QUEST,rareX,quest,quest,rareX,rare,rareX other,QUEST,rareX,other,rareX,rare,rareX,quest,quest,other,quest QUEST,other,QUEST,rareX,rare,other,QUEST,rareX rareX,rare,rare rareX,rare,rareX,QUEST,rare,other,rare,rare rare,QUEST,quest QUEST,quest,other,rareX,quest,quest,QUEST,quest,rare,QUEST,other,rareX other,QUEST other,other quest,rareX,rare,quest,QUEST,QUEST QUEST,rare,other,quest,quest,rare,quest,quest,other,rare rareX,quest,rare,other quest,rare,rare,quest rareX,quest,quest,quest,quest,rare,QUEST,rare,rareX,quest,QUEST,rareX other,quest,rareX,other,quest,quest,rareX,quest,other,rare,rare rare,other,rare,rare,other,quest,other,quest,rareX quest,rareX,other,rare,QUEST,other,quest,rareX,quest,rareX,QUEST,rare QUEST,rare,quest,QUEST,rare,quest,rareX rareX,rareX,other,QUEST,QUEST,other,quest,quest rare,other,rare,other,rareX,quest,rareX,rareX,QUEST,other,rareX rare,QUEST,rare,QUEST,rare,QUEST,rare,other,QUEST,other,rare quest,rareX,rare,rare,rareX quest,rareX,other,QUEST,rareX,rare,rareX,QUEST,rareX,QUEST QUEST,rare,rare,other,other,rareX,quest,quest,rare,other,other other,rareX,other,quest,rare,rareX,QUEST,quest,other,quest,rare other,quest,other,QUEST,quest,quest,quest,quest,quest,rareX,rare,quest other,other,rare,rareX quest,rareX,rare,rare,quest,QUEST,other quest,rare rareX,rareX,other,rare,rare,QUEST,rare,other,QUEST,QUEST,rare,rareX quest,quest,rareX,rareX,QUEST,other,rare QUEST,other,rareX,rareX,rareX rare,QUEST,quest other,rareX,rare,quest,other,other,QUEST rare,QUEST quest,QUEST,other,quest,rare,rareX,QUEST,other,quest,rareX rare,rare,other,QUEST QUEST,rare,rare,other,quest,rare other,quest,rare,rare rare,other,quest,quest,QUEST,QUEST,QUEST quest,rare,rare,rareX,other,other rareX,QUEST,rareX,QUEST,quest,rare,rare,QUEST,other,quest other QUEST,QUEST,QUEST,rare,QUEST,other,quest,other,QUEST,quest,quest,rare QUEST,other,other,rareX,QUEST,QUEST,rareX,rare,other,other,other,rare QUEST,other QUEST,rareX QUEST,QUEST,QUEST,QUEST,quest,QUEST,other,QUEST,rare,other,QUEST,quest QUEST,rare,rare,QUEST,rare,QUEST,other,quest rare,QUEST,QUEST,other,QUEST QUEST,quest,rare,other,rare,rare,quest,rareX,QUEST,rareX,QUEST QUEST,other,QUEST,QUEST,QUEST,rareX,rareX,QUEST,quest,rare QUEST,rare quest,rareX,other,rareX,rare,rareX,rareX,rareX,rare,QUEST,QUEST,rare other,rareX,other,QUEST,other,QUEST other,QUEST,rare other,rare,rareX,rareX,other,rareX,quest,QUEST,QUEST,rare rare QUEST,rare,rareX,other,rareX,quest,QUEST,QUEST,rareX,quest,QUEST,QUEST rare,rare,rareX,other,rare,quest,quest rareX,QUEST QUEST,rareX,other,QUEST,other,QUEST,other,rare,rare,rare,rare,quest rare,rare,other,other",
        "output": "18\n5\n50\n11\n597\n47\n23"
      },
      {
        "input": "39 other,rare,rareX,quest,rareX,other,rareX,rareX other,rareX,quest,QUEST,rareX,rare,rare other,quest,other quest,rareX,QUEST,other,rareX,rare,rareX,rare,other QUEST,quest,QUEST,quest,QUEST,quest,quest,quest,QUEST,QUEST,rareX rare,rare,rare other,quest,rare,quest,rareX,rareX,rare,rare,QUEST,other quest,other,rareX,QUEST,rare,QUEST,quest,quest rareX,other quest,quest,other,other,QUEST,rare,quest,rare,rare,QUEST,QUEST other,quest,other,rareX,QUEST,QUEST,quest QUEST,quest,quest,other,QUEST,rare,other,quest,rareX rareX rareX,rare,rareX,QUEST,other rareX,rare,other,rareX,quest,rare,rareX,other,rare QUEST,rare,other,QUEST,other,other,rare,other,QUEST,quest QUEST QUEST,rare rare,other,rareX quest,rareX,rareX,QUEST,rare,QUEST,QUEST other,quest,rare,rare,QUEST,quest,QUEST,quest,QUEST,rareX,QUEST quest,rareX,QUEST,rare,quest,rareX,rare,other,QUEST,rareX quest,rareX,rare,other,rare,rare,other,quest,rare,rare rareX,other,rare,other,rareX rareX,quest,QUEST,rareX,rare other,rareX,rare rare,other,other,rareX rareX,QUEST,rareX,rare,rare,other quest quest,rareX,other,QUEST quest,rareX,rareX,rare,rare,QUEST rareX,QUEST,QUEST,QUEST,other,rare rare,rareX,QUEST,QUEST,rare,QUEST quest,QUEST other,QUEST,rareX,other,quest,rare,other,QUEST,other,rare,other,rareX other,rare,quest,other,rareX,QUEST,rare other,rareX,quest,quest,other,other quest,QUEST,rareX,rare,QUEST,other,rare,quest,QUEST,quest rare,rareX,other,other,quest,QUEST,rare,rare",
        "output": "10\n7\n19\n3\n248\n23\n16"
      },
      {
        "input": "80 rareX,rare,QUEST,rareX,quest,rare,quest,other rare,rareX,other,rare,other,rareX,quest,quest rareX,QUEST,other,rare rareX,QUEST,rareX,other,other rare other,QUEST,rare,other,rareX,rare,rare,rare,quest,rareX,rareX quest,quest,other,quest,QUEST,rare,QUEST,rare,quest quest,QUEST,other,QUEST,other,other,QUEST,other,other,QUEST,rare,quest QUEST,other,other,rare,rareX,other,rare,other QUEST,other,QUEST,rare,rare,rare,rare rare,rare,quest,QUEST,other,quest other,rareX,rare,rare,quest,quest rareX,rareX rare,other,rareX,quest,quest,rareX,quest rare,other,other,QUEST,other,rare,other,rare,rare,rare,quest,rare rare,rareX,other,QUEST,other,quest,rare,quest,other,other,quest,rareX other,QUEST quest,rare,rareX,other,quest,other,other rare,rareX,QUEST,rareX,rare,rare,quest,rare,quest,other,quest rareX,rareX,QUEST,rare,rareX,other,rare,other,QUEST,QUEST,rareX,QUEST rare,rare,other,rare rareX,rareX,QUEST,rareX,QUEST,rareX,other,other,rareX,quest QUEST,rareX,quest,rareX,rare,quest,rareX,QUEST,rare,rare QUEST,rare,rareX rareX,quest,rare,quest rareX,rare quest,QUEST,quest,other,quest quest,rareX,other rareX,rare,rareX,rareX,QUEST,rare,rareX,rare,quest,quest,quest,rareX other,rare,rareX,other,other,other,quest,other,quest,rareX,quest quest,other,QUEST,other,rareX,QUEST,rareX,quest,rare,QUEST other,quest,other,other,rare,other,other,QUEST,rare other rare,rareX,rareX,quest,QUEST,other,QUEST,QUEST,quest other,rare QUEST,rare,QUEST,QUEST,rare,QUEST,QUEST,QUEST,other rare,rareX,quest,rare,rare,other,other,rareX,rareX rareX,rare,rare,rare,other,other,QUEST,rareX,other,quest quest other,other,quest,QUEST,rare,quest,rare,quest rare,rareX,other,QUEST,QUEST other,QUEST,QUEST,QUEST,other,rare,other,QUEST rareX,quest,rareX,QUEST,rare,other,rare,rareX,other,rare,quest QUEST,QUEST,QUEST rare,other,QUEST,QUEST,rare,quest,other other,quest,other,quest,rareX,rare,other,QUEST,rareX,QUEST,QUEST other,other,rareX,quest,other,QUEST other rareX,other,quest,other,other,quest,rare,rare,rareX,rareX,quest,rare other,QUEST,rareX QUEST,quest,rareX,QUEST,rare,QUEST,quest,QUEST,rareX,other,quest quest,other,other,quest,quest,rareX rare rare,quest rare,QUEST,rareX,quest,QUEST,other quest,rare,quest,QUEST,rare quest,quest,other,rareX,quest QUEST,QUEST,rareX,other,rare,other,QUEST,rareX,rare,QUEST,other quest,rareX,rareX,other,rareX,QUEST,rareX,rareX,rare,rare,quest rareX,QUEST,rare,quest,rareX,QUEST rareX,rareX,rareX,QUEST,quest,QUEST,QUEST,QUEST,rareX,rare,other rareX,rare,rareX,quest,quest,QUEST,QUEST,quest,QUEST,quest,rare other,rare rare,other,rareX,rareX,QUEST,QUEST,QUEST,other,QUEST,QUEST,QUEST QUEST,QUEST rare,rare,other,QUEST rare,rare,quest,other,other,quest,rareX other,rare,quest,rare,rare,rare,rare,rare QUEST,quest,quest,other,other,other,rareX,quest,quest,other,quest,quest other,QUEST other,rareX,QUEST,rare,rare,rareX,QUEST,quest,rare,rareX,QUEST other,QUEST,rareX,other,rareX,other,quest,rareX,other,QUEST other,quest,rare,rare,other,rare,other,quest,rareX rare,quest rareX,other,other,rare,rare,QUEST,other,other,other quest,quest,rareX,QUEST,QUEST,rare rare,rare,rare,rareX,other,quest,rare,other,rare,other,rareX QUEST,quest,other,other,rareX,rare,QUEST,other,other,rare other,rare,other,rareX,QUEST,other,rare other,rare,QUEST,other,rare,other,other,rareX,rareX,other,rareX",
        "output": "20\n9\n42\n9\n569\n69\n18"
      },
      {
        "input": "85 quest,rare QUEST,rare,other,rareX,QUEST,other,other,quest,other,quest rare,other,QUEST,quest,QUEST,other,other,rare,other,QUEST,rareX QUEST,other,rareX quest,QUEST quest,rareX quest,QUEST,rare,rare,quest,QUEST,quest,rareX,rareX,rare rare,rareX,rareX,rare,other,rareX,rareX,rareX quest,other,quest quest,quest,other,rareX,QUEST,rareX,quest,QUEST rareX,QUEST,rare,QUEST,rareX,rare,rare other,QUEST,quest,rare,rareX,rare,QUEST,rare,quest quest,rareX,quest,QUEST,quest,other,QUEST,other,rare,rare,QUEST rareX,rareX quest,other,rare,rareX,other,rare,rare,rare,quest,rareX rare,rare,quest,other,rare,rareX,rareX,rare QUEST,quest,QUEST,other,rare,other QUEST,QUEST,quest,QUEST,quest,rare,other other,other,QUEST,rareX,quest,quest other,other,rare,QUEST other,QUEST,QUEST,quest,rareX,rare,rare,other,rareX,other quest,rareX,other,QUEST,rareX,rare,other,QUEST,QUEST,rareX,rareX QUEST,other,quest,rare rare,rare,quest,rareX,rare,other,QUEST,rare,quest,quest,quest rare,rare,rare,quest,rare rareX,rareX,quest,rare,rareX,quest,rareX,QUEST,rareX,other other,rareX,rare,rareX,rare quest,rare,QUEST,quest,rare,rare,rare,quest,other,rareX,other,QUEST rare,rare,other quest rare,other,QUEST,other,other,rare,rare,other,QUEST,rareX other,rareX,QUEST rare,rare,rare,other,rare,quest,QUEST,QUEST,other,rare,QUEST,QUEST rareX,quest,rareX,other,other,QUEST,other other,quest,rareX quest,rare,other,rareX,rareX,QUEST,quest,rare,other,quest,rareX,QUEST quest,other,QUEST other,quest,QUEST,rare,rare,other,rareX other,other,quest,quest,rare,rare,QUEST,rare,rareX,rareX,quest,QUEST rareX,rareX,rare,quest quest other,rareX,quest,rareX,QUEST,QUEST,rare,quest,other quest,quest,other,other,quest,rare,rare,rareX rare,quest,quest,QUEST,rare,rareX,rareX,QUEST,QUEST rare,rareX,other,quest,other,QUEST,rareX,QUEST other,rare,rare,rare,QUEST,quest,QUEST rareX QUEST,rareX,rare,other QUEST,rare,QUEST,quest,quest quest,other,QUEST,QUEST,rare other,QUEST,rareX,rare,quest,rareX,other QUEST,QUEST,rare,rare,other,rareX,QUEST rareX other,other,rareX,rareX,quest,rare,other,other,QUEST,other QUEST,quest,rareX,QUEST,quest rareX,other,rare,quest,other,rare,other,QUEST,other,QUEST,quest,rare QUEST,QUEST,QUEST,QUEST,quest,QUEST,rareX,other rare,rare,quest,other,QUEST,QUEST,rare QUEST,rareX,QUEST,other,rare,other,rare,other,quest,rareX,quest other,rare,rareX,rare,other,rareX,rare,rareX rareX,rareX,rareX,rare,quest,other rareX,QUEST,QUEST,rare,rareX,quest,rare,QUEST,QUEST,rare,rareX rareX,QUEST,quest rareX,rareX,rareX,other,QUEST,other,QUEST,rareX,QUEST rareX,QUEST,rareX rare,other,quest,QUEST QUEST,quest quest,rareX,rare,other other,QUEST,rare,rareX,other,rare,rareX,rareX,QUEST,QUEST QUEST,QUEST quest,rare,QUEST,quest rare,rare,QUEST,quest QUEST,QUEST,other,other,rareX,QUEST,quest,rareX,quest other,rare,QUEST,rareX,rare,rare,other,rare quest,quest QUEST,other rare,rare,quest,QUEST,other,quest,rareX,other,rareX,quest,QUEST QUEST,QUEST,rare rare quest,other,quest,rare,QUEST,rareX,rareX,quest,QUEST rare,quest,rare,other,rare,quest,rareX,other,quest,rareX,rareX,rare rareX,rareX,quest,rare,other,other,quest,rareX,QUEST rareX,other,QUEST,rare,rare,rareX,rareX,rare,quest,QUEST quest,quest,quest,QUEST,quest,QUEST,rare rare,quest,quest,other,rareX,rareX,quest,rare,other,other,rareX",
        "output": "13\n16\n47\n9\n563\n24\n20"
      },
      {
        "input": "41 quest,QUEST,QUEST,QUEST,quest,rareX,other,rare,QUEST,rare,rare,other other,rareX,rare,rareX,rare,quest,rare,rareX,quest rareX quest,rare,other,quest,other,rare,quest,other,QUEST,quest rare,QUEST,QUEST,QUEST,other,quest,other,rareX,QUEST rareX,rareX,QUEST quest,quest other,other,rare,quest rare,quest,other,other,other,rareX,quest,quest quest,rare,QUEST,quest,QUEST,quest,quest,rareX,rare,other,rareX,other rareX,quest,rare,rareX rare,rare,rare,quest,QUEST,rareX,quest,quest,quest,rareX,rareX quest,rareX,other,other,other,other,quest,other,quest,rareX quest,rare,rareX QUEST,rareX,rare,quest,rare,other,rare,rareX,rare other other,rareX,rareX,QUEST,quest,rare,rare quest,rare,rareX,rare other,rare quest,quest,rareX,quest,other,other,quest QUEST,rare QUEST rareX,QUEST,QUEST QUEST,quest,quest,rare,QUEST,rare,rare quest,quest,rare,QUEST,quest rare,rare,other,other,other,rare,rare,other,quest,quest,quest,QUEST QUEST,other,QUEST,QUEST,rare,quest QUEST,quest,rare,QUEST,QUEST,rare other,QUEST,other,rareX,other,rareX,rare,quest,other,other,rareX rare,rare,other,quest,rareX,QUEST,rareX,rare,other,quest,quest other,quest,quest,other,quest,quest,other,other,rare,QUEST other,other quest,quest,rareX,QUEST,other,QUEST rare,rare,rareX,rareX,quest,QUEST,other,rare QUEST,rareX,other,other,rareX,rareX,rareX,quest,quest rareX,rareX,quest,other,rare,other,QUEST,QUEST rareX,other,rare,other,quest,rare,QUEST,rareX,QUEST,quest quest,other,quest,rare,quest,QUEST,other,quest,rareX,quest QUEST,rare,quest,quest,quest,rareX,QUEST,QUEST,QUEST other,rare,QUEST,rareX,other,quest,other,QUEST,quest,rare rare,quest,rareX,rareX,other",
        "output": "2\n5\n28\n6\n279\n12\n18"
      },
      {
        "input": "32 quest,QUEST,QUEST,QUEST,QUEST,rare,QUEST,rareX,rareX,rareX other,rareX,quest,rare,rareX,rareX,QUEST,rare,other,rareX,QUEST,rare rare,quest other,quest,other,QUEST,QUEST,quest,quest,quest,other,quest,QUEST,QUEST rare,quest,rare,rareX,rare,quest other,quest,rareX,QUEST,QUEST,other QUEST,rare,QUEST,other,rare,rare,rareX,rareX,QUEST,other QUEST,other,rare,quest,QUEST,rareX QUEST,rare,QUEST other,other rareX,quest,rare,quest,rareX,rare,rare,quest,quest,rareX,QUEST,quest rareX,rare,rare,quest quest,rareX,rare,quest rareX,quest,quest,other,rare,other,other,rareX,rareX,rareX,QUEST,rare rare,other,quest other,other,QUEST rare,quest,rareX,rare,quest,QUEST,QUEST quest,quest,quest,rareX,quest,other,QUEST,other,other other,rareX,rareX,quest,quest,rareX,other QUEST,rareX,quest,other,rareX,rareX,rare quest,quest,other other,rare,quest,rareX,rare rareX,rareX,other,other quest,rare,rareX,other,rareX,rare,rare,QUEST,QUEST,quest,QUEST QUEST,rare,rare,rareX,rareX,QUEST,other QUEST,quest,rare,quest,QUEST other,other,other,quest,QUEST,other,quest,quest quest,rareX quest,rareX,QUEST,quest,rareX,QUEST,QUEST rareX,other,rareX quest,quest,rareX,quest,other,other,rare,rare,quest,quest,quest rare,rare,other,QUEST,rare,rare,quest,quest,rareX,rareX",
        "output": "3\n8\n17\n4\n213\n31\n22"
      },
      {
        "input": "44 quest,other,rareX rareX,other,rare,QUEST,other quest,other,quest,other,quest,quest,rareX rare,quest quest QUEST quest,other,QUEST,rareX,QUEST,other,other,QUEST,rare,QUEST quest,QUEST,rare,rare,QUEST,rareX,rareX,rare,rareX,quest,QUEST rare other,QUEST,QUEST quest,quest,rare,quest,other,rare,quest,rare rare,quest,quest,QUEST,rare,rareX QUEST,rare,rare,rareX,rareX,rareX,rareX,QUEST,rareX rareX,QUEST,other,QUEST,other quest,rare,rareX,rareX,QUEST,other,other rareX,rareX,quest quest,quest,rareX,rare,quest,rareX,other,rareX,rareX QUEST,other,other,QUEST,other,other,quest,QUEST other,rare,quest,rareX,QUEST,QUEST,rare,QUEST,rare,quest,rare,QUEST rareX,other rare,rareX,rareX,quest,rare,rare,rareX,other QUEST,QUEST,other,other,other,rare,rare,rare,QUEST,quest QUEST,QUEST,other,rare,other,rareX,quest,QUEST rareX,other,rare,rare,quest,rare,rareX,QUEST,other,quest,other rareX quest rareX,rareX,rare,QUEST,rareX,rareX,other,quest,rareX,rare,quest,rare QUEST,rareX,quest,rare,quest,other,rare,QUEST,other,other,quest,rareX quest,other,rare,quest,quest,rare,QUEST,quest,QUEST,quest,rareX rareX,rareX,rareX,other,QUEST,quest,other,QUEST,rareX,rareX,rare,QUEST QUEST,other,other,QUEST,QUEST,other,rareX,QUEST,other,quest,other rareX,QUEST,quest,other rare,other,quest rareX,rare,rareX,QUEST,other,rareX,quest,quest,rare,rareX quest,other,QUEST,other,other,QUEST,other,rareX,rare,quest,rare rare,other rareX rareX,rare rareX,QUEST,rareX,rareX,quest,quest,rare QUEST,rareX,rare,rareX,other,rare,quest,rareX QUEST,other,other,rare,quest rare,quest,rareX,QUEST,rareX,other other,rareX,quest,other,rare,quest,other QUEST,other,rareX,other,rareX,rare,quest,QUEST,rareX,rare,QUEST",
        "output": "5\n8\n25\n6\n287\n29\n19"
      },
      {
        "input": "68 rareX,other,QUEST,other,rareX,QUEST,QUEST,rare,quest,rare,quest rareX,QUEST,rare,QUEST,rare,rareX,rare,quest rare,quest,QUEST,other,other,rare,QUEST,rare quest,quest,rare,quest other,rareX,other,rareX,quest,quest,other,rareX,rareX,rareX rare,rare,rare,rare,rare,rare other,rareX,rareX,rareX,QUEST,QUEST,rare,rareX,rare quest,rare,rare,QUEST,rare other,QUEST,quest,rare other,rareX,other,QUEST,QUEST,quest rareX,rare,rareX,rareX QUEST,rare,rareX,quest,rare,rareX,rareX,QUEST,QUEST,rare,other,quest other,quest,rare,other,rare,other,quest rare,QUEST,other,rareX,QUEST,quest quest,QUEST rare,quest,rare,rare,rare,QUEST,rareX,quest,quest quest,rareX,other,quest,QUEST,QUEST,QUEST,rareX,rare,quest quest,quest,QUEST,quest,rare rare rareX,rare,rare,QUEST,rare,rare,rare,rareX,rare rare,other,rareX,QUEST,other rare,other,QUEST,QUEST other,QUEST,rare,rareX,other,quest,rare,QUEST,QUEST other,QUEST,other,other,rare,other,quest,other,other,rareX,QUEST other,rare,rare other,rareX,quest,rareX,rare rareX,rareX,quest other,rare,other,QUEST,other,quest,rareX,quest,rareX,quest,other quest,QUEST,other,rare,QUEST,other,quest,other,quest,QUEST,other rare,other,quest,QUEST,rareX,QUEST,quest,rare,quest rare QUEST,quest,rare rareX,other,rare,rareX,rareX,QUEST,rareX,QUEST,other,quest,rare,quest QUEST,rare,rareX,quest,other,quest,other,quest,QUEST,rare,other,quest QUEST,rareX,rare,rareX,other,rare,quest,quest,QUEST,QUEST,quest QUEST,other,QUEST,rare,QUEST,QUEST,QUEST rare,QUEST,QUEST,quest,rareX,QUEST,other,rareX other,rare,QUEST,rare,other,rare,rareX,QUEST,quest,other,QUEST,rare QUEST,quest,quest,other,rareX,quest,rare quest,rareX QUEST,QUEST,rareX,other,rare,rareX,QUEST,QUEST rareX,rareX quest,rareX,rare,rareX quest,rareX,rare,rareX,quest,rare,rare,rare,rareX,QUEST rare,rareX,QUEST,rare,rare,rare,rare rareX,quest,quest,quest,quest,other,rare,quest,QUEST,other QUEST,QUEST,rareX,rare,QUEST,quest,quest,rareX,rareX QUEST,QUEST,other other,other,other,rare,rareX,rare,rareX,quest,other,other,rareX QUEST,other,quest rare,rareX,rareX,quest,quest,QUEST,QUEST,rare other,rare other,rare,QUEST QUEST,other,rare,quest,other,other rareX,rareX,other,rare,other,other,rare,rareX,QUEST,QUEST,rareX,rareX quest,quest,rare QUEST QUEST quest,QUEST,rareX,rareX,quest,rare,quest,other other,rare,other,QUEST,rare,rare,other,rare rare,QUEST,rareX,rareX,QUEST rare,rare,quest,rare rareX,rareX,other,quest,quest,QUEST other,rareX,quest,QUEST,QUEST,quest,other rareX,other,rare,quest,rareX,rareX,other,other,rare,other,other QUEST rare,rare,quest,rareX,QUEST,rareX,rareX,quest,QUEST,rare,quest,rareX rare,other,quest,quest,quest,QUEST,quest,QUEST,other,QUEST,rare",
        "output": "17\n8\n38\n5\n458\n16\n17"
      },
      {
        "input": "7 other,quest,other,quest,rare,rare,QUEST,quest,other,rare,other other,rareX QUEST,rare,rareX,rare,other,rareX other rareX,rare,QUEST,rare QUEST,other,QUEST rareX,QUEST,rare,quest",
        "output": "2\n0\n2\n3\n31\n1\n15"
      },
      {
        "input": "95 rare,rareX,other,rare,other,rare,other,QUEST,QUEST quest,rare,other,other,QUEST,quest,rare,QUEST,rare QUEST,QUEST,rare,rare,rareX,other,rare,rareX,rare,other,rare,QUEST other,rareX,quest,QUEST,rareX,rareX,other,other,quest,other other,rareX,rare,rareX other,other QUEST,quest,rareX,quest,QUEST,other,quest,quest,rare,rareX,other other,rareX,quest,rareX,quest,QUEST,quest QUEST rare,rareX,other,quest,rare,other,other,QUEST,rare,rareX other,quest,rare,rare QUEST,rareX,quest,other,QUEST,rareX,other,rareX,other,other,rareX rare,QUEST,rareX quest,QUEST,other,rareX other,rareX,rare rare,rare rareX,rare,quest,rare,rareX,rare,other rare,QUEST,rare,rare,other,quest,quest,rareX,rareX,other,rare QUEST,other,rareX,other,QUEST,rare,rare,rare,other,other other,QUEST,rare,other,rare QUEST,rareX,rare,quest,rareX,rare,quest,other,quest quest,rare,QUEST,rare,rareX,other rare,rare,QUEST,rare,QUEST,QUEST,rareX,rare,QUEST rare,QUEST,rareX,quest,rare,rareX,quest,QUEST,rareX,other,other other,QUEST,quest,QUEST,rare,QUEST,rareX,other,quest quest,other,other,quest,quest,quest,QUEST,rare,quest,QUEST,QUEST,rare rareX,other,quest,rareX rare,rareX,quest,rare,other,quest,other rareX,rare,rareX,QUEST QUEST,rareX QUEST rare other,QUEST,rareX,QUEST,other,rare,other,rareX,rareX,QUEST QUEST,rare,QUEST,rareX,quest,other,rareX,rareX,QUEST,rare,QUEST rareX,rareX,quest,quest,rareX,other,rare,QUEST,rare,other,quest,quest rare,QUEST,quest,rareX rare,QUEST,QUEST,QUEST,QUEST,rareX,other,other,QUEST,quest,rareX rareX,other,other,rareX,other rare,rareX,QUEST,quest,other,rare other,rareX,rareX,rareX,QUEST,rare,quest,rare QUEST,QUEST,rareX,rare rare,quest,other,rareX,other,other,QUEST,QUEST,rareX,rareX other,rare,other,rare,rare,quest rareX,quest,rareX,rareX,QUEST,other,other,QUEST QUEST,rareX,QUEST,quest,other QUEST,quest,QUEST quest,rareX,rareX,rareX QUEST,QUEST,rare,rare,other,quest,other quest,rare,QUEST rareX,rare,rareX,QUEST,other,quest QUEST,rareX,rareX,rareX,quest,rareX,rareX rare,rareX rareX,rare,quest rareX,QUEST,quest,other,quest,QUEST QUEST,other,rare,other,quest,QUEST,quest,rareX,other,rare other,QUEST,other,rare,other,rare,rareX,quest,other,QUEST,rare,QUEST quest,quest,quest,rare,quest,rare,other,other,rareX,rare,other,rareX QUEST,quest,rare,rareX,other,quest,QUEST,quest,rareX,rare quest,rareX,quest QUEST,rareX,QUEST,other,rareX,quest,rare,quest rare,rareX,quest,quest,other,QUEST,quest,rare,other other,quest,QUEST,rare QUEST,rareX,rareX,rare,quest,QUEST,quest QUEST,other,other,quest,other,QUEST,rareX,other,QUEST,rare rareX,other,rareX other,rare quest,QUEST,rare,other,rare,rare,rare,QUEST,rare other,other,QUEST,quest,other rare,other,rare QUEST,QUEST,quest,rareX rare,rare,other,QUEST,rareX,rareX,QUEST,rare,QUEST,other rareX,QUEST,rareX,QUEST,other,rareX,other,other,other,rare,rareX quest,rare,rare,rare,rareX,rareX,quest,rareX,quest,other QUEST,rareX,quest,rareX,QUEST quest,quest,other,rare,QUEST,QUEST,rare,quest,quest,QUEST QUEST,QUEST,quest,QUEST,QUEST,other,rareX,QUEST,other,rare,other,QUEST rare,rare,other,rare,quest QUEST,rareX,rareX,rare,QUEST,other,quest,other,QUEST QUEST,rareX QUEST rareX,other,quest,rare,rareX,other,rare,QUEST,other QUEST,rareX,QUEST,quest,other,quest,other,quest,QUEST,quest,quest,rareX rareX,other,rare,rareX,quest,rareX,QUEST QUEST,QUEST,rare,other,other rareX,QUEST,quest,quest,QUEST,other,rareX rareX,rare,rare,other,QUEST rare,QUEST,rare,rare,QUEST,QUEST,rareX other,other,quest,rare,rareX,quest,QUEST,rare rareX,rareX,QUEST,rare,rareX,other,rare,other,rareX rareX,QUEST,QUEST,other,other,QUEST,quest,QUEST,rare rare,QUEST,rareX,QUEST,other other,rareX,other,QUEST,rareX,quest,QUEST,QUEST,rareX,rareX quest,quest,quest,other,other,other QUEST,rareX quest",
        "output": "23\n20\n43\n9\n639\n26\n19"
      },
      {
        "input": "65 rare,QUEST,rare,quest,rare rare,rareX,quest,quest,quest,rare,rare,rareX,rare rare,QUEST,other,quest,QUEST,rareX,rareX,rareX rare,rareX,other,rare,rareX,rare,rareX other,quest,QUEST,other,rare,rareX,rare,rareX quest,QUEST,quest,quest,QUEST,other rare,other,quest,other,quest other,quest quest,rare,quest,quest,rareX,rareX,QUEST,rare,other,QUEST,rareX QUEST,quest,other,QUEST,quest,QUEST,quest,rareX,other,rare rareX,quest,quest,QUEST,other,quest quest,other,quest,other,other,other,rareX,other,quest,other,quest,other rare,quest,QUEST,QUEST rareX,other,rareX,rare,rareX,rare,QUEST,other,quest,rare,other rare,other,rareX,rare,QUEST,rareX,other rareX,rareX,other other,quest,rare,other,QUEST,rareX,rare,QUEST,quest,other rareX,quest,other,rareX,QUEST,quest,QUEST,quest,quest QUEST,rare,QUEST,QUEST,rare,rare quest,other,rare,quest,other,rare,rareX QUEST,rare,rare,other,other,other,other,QUEST,other,quest,rareX,quest rareX,rareX,quest,QUEST,quest,rareX,other QUEST,rare,quest,quest,QUEST,rare,quest,rareX,quest,quest rareX,QUEST,other,QUEST,other other,rareX,rare,rare,rareX,rareX rareX,rareX,rareX,rare,quest quest,rare,quest,quest,rare,quest QUEST,quest,rareX,QUEST rareX,quest,quest,rare,QUEST,rareX,rare,other,rare,other,other,rare rareX,quest QUEST,quest,rare,rareX,QUEST,QUEST,rareX,QUEST,QUEST,other rare,other,rareX,rare,rare,quest quest,other,rareX rare,quest,other,other,rareX,rareX,rare QUEST,other,rare,rareX,QUEST quest,rare,quest,rare,rareX,quest,rareX,rareX,other,rare,quest,rare other,rare,rareX other,QUEST,rareX,QUEST,rareX,quest,QUEST rareX,QUEST,other,other,rare,QUEST,rareX,rare,other,QUEST,rare QUEST,QUEST,quest,other,quest,rare,quest rare,rare,rare,quest,rareX,other,rareX,quest,rareX,other,quest quest,rare,other,quest,rareX,quest rare,QUEST quest,rareX,rareX,rare,QUEST,rareX,quest,rare,QUEST,QUEST other,other,other rareX,other rare,QUEST,rare,rare,other,rareX,QUEST,QUEST,other QUEST,rare,rare,QUEST,rareX,QUEST rareX,rare,rare,other,other,rare,rareX,rareX,QUEST,rareX,QUEST rare,other,rare,quest,QUEST,other,other,QUEST rare,QUEST,quest,quest,rareX,rareX,QUEST,quest,rare,QUEST rareX,QUEST,QUEST,quest,other,rare,QUEST other,rareX,QUEST,quest,quest,QUEST,quest quest,rare,rare,rareX,rare,other,quest,quest,quest QUEST,QUEST rareX,QUEST,quest,quest,rareX rareX,other,other,QUEST,rareX,quest,quest,rareX,rare other,other,rare,quest,rareX,rareX,rareX other,other,QUEST,rareX,rare,rare,rare,rareX,other rareX,other,rare,other,rareX,quest QUEST,other,QUEST,other,rareX,other,rare,QUEST,quest rare,quest,quest,other,other quest,rare,rare,other,quest,rare,rare other,rareX,quest,other,rare,rare,rare,rare,quest,rare,rareX other,quest,rareX,other,quest,rareX,rareX,quest,quest,QUEST,other",
        "output": "12\n13\n35\n5\n468\n36\n20"
      },
      {
        "input": "70 rare,other,quest,rareX,other,rareX,other,rareX,rareX,rareX,rareX quest,other,other,rare,quest,rare,other,rare,QUEST rareX,rare,other,QUEST,quest,other,quest,rare,rareX,rareX rareX,QUEST,quest,rareX rareX,QUEST,QUEST,rareX,QUEST,other,other other,QUEST,rareX,QUEST rare QUEST,rareX,other,quest,quest,QUEST,rareX,rareX rare,QUEST,rare,other rare,other,rare,QUEST,rareX,rareX,rare,quest,quest,rare,QUEST QUEST,quest,other,QUEST,rare,QUEST,quest,rareX,other,quest rareX,other,rareX,other,quest,other,rareX,quest,rare,other QUEST,other,rareX,other QUEST,rareX,rare,other,other,other,QUEST,quest,rareX other,QUEST,quest,other,QUEST,QUEST,rare,rare,quest,other,rareX,other QUEST,rareX,rareX,other other,rareX rareX,quest,QUEST,QUEST,other,rare,quest,rare,rareX,quest,quest,rare rare,other,QUEST,other,rare,QUEST,QUEST,rare,other,rareX,quest,quest rare,quest,QUEST,rare,rareX,QUEST,rareX,quest,rareX,other,rareX rareX,rare,quest other quest,rareX,rare,QUEST,rareX,rareX,QUEST,QUEST,rareX other other,rareX,other,rare,rareX,rareX,QUEST,rareX,rareX,other,quest,rare quest,rareX,QUEST,quest,QUEST,QUEST rareX,quest,QUEST QUEST,quest,rareX,QUEST,rareX,rare quest,quest,rare,quest other,rare,other,other quest,quest,rare,other other,other,QUEST,rareX,QUEST,rare QUEST,other,other,quest,rare,rare,QUEST,rareX,rareX,rareX,rareX rareX,quest,quest rare,QUEST,quest,QUEST,rare,rare,QUEST,other,QUEST QUEST,QUEST,other,rare,other other,quest,rareX,quest,QUEST,rare,rare,rare,QUEST,rare,rare other rareX,other,other,rareX,other,QUEST,other,rare,other,other quest,other,QUEST,other,other,QUEST,rare,quest rare,quest,rareX,quest,QUEST,rareX,rareX quest,quest rareX,rare,QUEST,other,rare,QUEST,rare,rareX other,QUEST,quest,rare,rare,rareX,rare,rare,quest,quest,QUEST rareX,other,other,rare,quest,quest,rare other,QUEST QUEST,other,rare,other,quest,QUEST,other,other,rareX,QUEST rare,rareX,other,rareX,other,other,other,quest,other,other,QUEST,quest rareX,rare,other,rare,rareX,other,rare,QUEST,rare,QUEST,other rareX,rareX,QUEST,other,rare,other,QUEST,QUEST other,rareX,quest,rareX,rareX,QUEST,other rare,rareX,rare,other,quest,QUEST,rare,QUEST,quest QUEST,quest,rare,rareX QUEST,other,rareX,other,rare,QUEST,rareX,rare,QUEST,rare,rareX other,rareX,rareX,QUEST,QUEST,rare,rare,quest,quest,quest QUEST,rareX,other,rareX,other,QUEST,rare,other,other,other,quest QUEST,quest,other other,QUEST,rare quest,quest,QUEST,quest,QUEST,rareX quest,quest,other,QUEST,quest,quest,QUEST rare QUEST,quest,rare,rareX,other,quest,rareX,QUEST,quest,rareX rareX,QUEST,rare rare,QUEST,rare,QUEST rareX,rareX,QUEST,other,quest rareX,rare,other,other,rare,rareX,rare,rare quest,other,quest,rareX,other,rare other,quest,rare,rareX,rareX,quest,quest QUEST,quest,rare,rare rareX,rareX,rareX,rare,rare",
        "output": "16\n11\n34\n9\n474\n18\n18"
      },
      {
        "input": "10 quest,quest,quest,QUEST,rare,quest rare,rareX,quest,quest,rareX,rare,quest,rare,rareX,quest QUEST,other,other,quest,QUEST,rareX,rareX,quest,other,QUEST,QUEST other,quest,QUEST,QUEST,rareX,QUEST,rare,other,rare,quest rare,other,QUEST,rare,QUEST,rare,other,QUEST,QUEST,other rare,rareX,rare,QUEST,quest,other,QUEST,QUEST,rare quest,QUEST QUEST,rareX,QUEST,quest,quest QUEST,rare,QUEST other,quest,rareX,QUEST,other,QUEST,rare,rare,rareX,quest",
        "output": "2\n3\n5\n0\n76\n2\n18"
      },
      {
        "input": "41 quest,other,QUEST,other,rareX QUEST rareX,other,rare,QUEST rare,other,rareX,other,rare,rare,rare,rare,rareX,rare,rareX,QUEST other,quest,rareX,rareX,rareX,rare,rare,QUEST QUEST,rareX,rareX,quest,other quest,QUEST,rare,quest,quest,rare QUEST,other,quest,rare,rare,rareX,rare,quest other,rareX rare,rare,rare,other,rareX,QUEST,quest rareX,rareX,QUEST rare rare,rareX,rareX,quest,QUEST,quest,rare,rareX,quest,rare quest,rare,quest,quest quest,rare,quest rareX,rareX,quest,quest,rareX quest,other,QUEST,rareX,QUEST,rare,other,rareX,quest,rare rareX,rareX,QUEST,other,rare,QUEST,rare,quest,rare,rare other,other,QUEST,rareX,rareX,other,rareX,QUEST,other rareX,QUEST,QUEST,other,rareX,QUEST,other,rareX,other,quest,rareX,rare rareX,QUEST,rare,quest,quest,rareX other,rareX,other,quest,QUEST,QUEST,rareX QUEST,rareX,quest,rare,rareX,rareX,rare,rareX,other,other,quest,rare rareX,rare,rareX,other,quest,other,QUEST,other,rareX,rareX rareX,other,other rareX quest,QUEST,quest,quest,QUEST,rare,rare,QUEST,quest,QUEST,rareX,other rare,rareX,QUEST,other,QUEST,rareX,rare,QUEST,quest,QUEST QUEST,quest,rare,QUEST,other,rareX,quest,quest,QUEST,other QUEST,quest,rareX,QUEST rareX,rareX,other,other,quest,rare,rareX,rareX,rareX,other quest,QUEST,quest,rare,quest,QUEST,rare rareX,rare,other,QUEST,rare,QUEST,quest,QUEST,rare,quest,quest other,rare,rareX,other,QUEST,rare,QUEST,QUEST,QUEST,rareX quest,rareX,QUEST,rareX,other,rare,QUEST,quest rare,rare,rareX other,QUEST,QUEST,rareX,other,other quest,rare,rare,rare,quest rareX,rareX quest,QUEST,rareX other,other,other,rareX,other,QUEST,rare",
        "output": "6\n6\n21\n8\n272\n27\n16"
      },
      {
        "input": "35 rare,other QUEST,rare,quest,quest quest,rare,quest,quest,rare,quest rare,rareX,quest rare,quest,quest,other,QUEST rareX,rare,rare,QUEST,rare,rareX,other,rareX rareX,QUEST,quest,QUEST,other,rare,rare other,other,rareX,rare,rare,rareX,rare rareX,QUEST,quest,QUEST rareX,QUEST,QUEST,QUEST,rareX,QUEST,QUEST rare,rareX,rare,rare,quest,rare,quest,other quest,quest rareX,QUEST rareX,rare,quest,QUEST,QUEST,QUEST,rare quest,rare,rare,other,quest,rareX,QUEST,rareX,other,QUEST,quest rareX,quest,rare,other,quest,other,other,rareX,quest,QUEST,QUEST,rare QUEST,QUEST,other,quest,quest,rare,other,rare other,other,quest,rareX,rareX,other,rare,quest,QUEST,other quest,rare,quest,rare,quest,rareX,rare,quest,other,rare,other,QUEST quest,other,QUEST,other,other,QUEST,quest,rare,quest,other quest,rareX other QUEST,other,rare rareX rare,QUEST,quest,QUEST,QUEST,rareX QUEST,QUEST,rareX,other,rareX,QUEST,rareX,quest rareX,QUEST,quest,rare,rare quest,QUEST,rare,rare,quest,quest,QUEST,rare,rareX,other,quest rareX,rareX,rareX,other,QUEST,rareX,quest,other QUEST,quest,QUEST,rareX,other,QUEST,rare,rare,rare,rare rareX,quest,rareX rareX,quest,rareX,other,quest,rare quest,quest,rare,rare,rareX,quest other,other quest,quest,rare,rareX,rare,QUEST,quest,QUEST,other,QUEST,quest",
        "output": "4\n6\n20\n5\n218\n19\n20"
      },
      {
        "input": "99 rare,other,rareX quest,QUEST,other,quest,quest other,rare,rare rare,rare QUEST,rare,rare,QUEST,QUEST,other,QUEST,rare,quest,rareX,rareX,other other,quest,rareX,QUEST,QUEST,rareX rare,QUEST,other rare,other,QUEST,quest,rareX,QUEST other,other,QUEST,other,quest,rare,rare,rareX,rareX,rareX,QUEST,other rareX,QUEST,rareX,quest,quest,rare,rareX,quest,QUEST,rareX,QUEST,other QUEST,other,rareX,quest,rare,other,other,QUEST,rareX,quest,QUEST QUEST,other,QUEST,QUEST,QUEST other,rare,QUEST,rareX,other,other,quest,rareX,quest,rare QUEST,quest,rareX rare,rare,rare,quest,QUEST,rareX,rareX,quest,rareX,other,rare,other quest,other,rareX,rare,QUEST rareX rareX,QUEST,QUEST,rare,rareX rare,other,QUEST,other,quest,QUEST,QUEST,rareX,rare,rareX rareX,rareX,rare,other,other,quest,other,rare,rare rareX other,rare,rareX,quest,other,other,QUEST quest,rare,QUEST,rareX,QUEST,rare,rare,rareX,other,QUEST,rareX,rare rare,rareX,rareX,rareX other,quest,rare,QUEST,rare,quest,QUEST,quest,QUEST quest,QUEST,quest,other,other,rare,quest,rare,other QUEST,rareX,other,rareX,other,other,rare other,quest,rare rareX,quest,rareX,rare,other,rare,rareX,QUEST,quest,rare,quest,QUEST other,quest,QUEST,other,other,QUEST,quest,quest,other,rareX,rareX other,QUEST,quest,QUEST,rare,rare,other,QUEST,rare,quest,rare quest,QUEST,other,rareX,rareX,quest,other rare,quest,QUEST,quest,other,QUEST quest quest,other,quest,QUEST rareX,rareX,rare,rareX,other,quest,QUEST,quest,rareX QUEST,other,other,rareX,rare quest,QUEST other,QUEST,rare,rare,QUEST,other,other,QUEST,rare,QUEST,other,other rareX,quest,rareX,QUEST,other,QUEST,quest,rare,rareX,QUEST,quest rareX,rareX,rare other,QUEST,QUEST,other,rareX,QUEST,other,other,quest,QUEST,rareX,quest rare,quest,QUEST,other rare,quest,quest,rareX,other,QUEST,quest,other rare,rare,QUEST,other,rare,rareX,quest,QUEST,quest,QUEST,rare rareX,quest,rareX,rare,quest,other,other,rare,quest,rareX,rare rare,quest,rareX,quest,rareX rare quest rareX,other,quest,QUEST,rare other,quest,other,rareX,quest,other,QUEST,quest,quest,QUEST quest,rare,QUEST,rareX,other,rareX,quest,quest,rare,rare,quest QUEST,QUEST,quest,quest,rareX,other,QUEST,quest,rare,other,other,QUEST other,quest,QUEST,QUEST,rareX,rareX,quest quest,other,rare,other,other,rareX rareX,rareX,quest,other,rare,QUEST,rare,QUEST,rareX,rare,QUEST quest,QUEST,rare,rareX,rareX,quest rareX,QUEST,QUEST,other,QUEST,QUEST,rareX,quest,other,QUEST,other,rare quest,rare,rareX,other,other,rareX,quest,QUEST,quest,quest,rareX other,rareX,rare,rare,rare,quest,other,rare rareX,rareX,QUEST,QUEST,QUEST,quest,quest,quest,rareX,other,quest rareX,other,rare,quest,rare,other rareX,QUEST,rareX,QUEST,QUEST rareX,QUEST,quest,rareX,quest,rareX rareX,rareX,other,quest,quest,rare,QUEST,quest,other rare,quest,rareX other,rare,other,rare,rare,other,quest quest,other,rareX,QUEST,quest,quest,rareX,quest,other,QUEST,quest,quest rareX,rare other,QUEST,rare,QUEST,rareX,other,rareX rare,rare,quest,rare quest,rareX,other,other,rareX,QUEST quest,other rareX,QUEST,other,quest,other,quest,rareX,QUEST,QUEST other,rareX,rareX,other,other,rareX,rareX,other,rareX other,rare,rare,rareX,QUEST,other,QUEST,quest,other,other,rare quest,QUEST,quest,rareX,rare,other,other,rare,rare,QUEST rare,rare,other,rareX,other,quest,QUEST,QUEST,QUEST,rareX rareX,rare,QUEST,QUEST,rare,QUEST,rare,rare,QUEST,quest,QUEST rare,quest quest,rare,rare,rareX,quest,rare,other rare,quest,rare,quest,rareX,QUEST,rareX,rareX,quest,other,rareX,quest QUEST,rareX,QUEST,QUEST rare,rareX,quest,quest other,QUEST quest,QUEST,quest,quest,quest,quest,rare,other,QUEST,QUEST,other quest,rareX,other quest,rare,quest,other,quest,quest,quest,rareX,other,quest,other rareX,other rare rare,other,QUEST,QUEST,rare,rareX,other,rare rare,QUEST,QUEST,rare,other quest,QUEST,quest QUEST,QUEST,other,rareX,rareX,rareX QUEST other rareX,QUEST,quest,quest,rare other,QUEST,QUEST,rare,other,rare,other,quest,quest quest,other",
        "output": "16\n21\n51\n11\n672\n88\n20"
      },
      {
        "input": "36 rare,rare,other,quest,rareX,quest,rare,rareX quest,quest,rareX,quest,other,rare other,quest,other,rare,rareX rareX,rare,other,other,quest rareX,QUEST,other,QUEST,QUEST,quest,rareX,rareX,rare,other rareX,other,quest,quest,QUEST,other,rare,other QUEST,rareX,other,QUEST,QUEST,quest,QUEST,other,QUEST,rare,quest,QUEST rare,rareX,other,QUEST quest,QUEST,rare,rare,rareX,other,other,rareX,other,QUEST rare,rare,rareX,QUEST,rare,other,QUEST,quest quest,rareX,rare,quest,rareX,rareX,other,rareX,quest,quest,rareX,QUEST rare,rare,other,other,QUEST,quest rareX,rareX,quest,QUEST,rare,other,QUEST,quest,QUEST,rare,rare,QUEST quest,QUEST,QUEST rareX,quest,rare,other,other,rare,quest rareX,rareX,other,other,rare rareX,rareX other rare,rare,rareX,rareX,rareX,other quest,QUEST,QUEST,rare,quest,rareX,quest,rareX,quest,rare,other rareX,other,rareX,QUEST,rareX,quest,other quest,rareX,QUEST,other,quest,rareX,rare,QUEST,rare rareX,rare,rare,other,other,rare,other,rare,other,other,rare,QUEST quest,QUEST,quest,QUEST,quest,quest,rareX,rare QUEST,other,rareX,quest,QUEST,other,other,rareX,other,quest,rare quest,other,rareX,other rareX,quest,rareX,QUEST,QUEST,rare,other quest,other,rareX,other,rare,rareX,other,other,quest,other,quest,rare rareX,quest,rare,QUEST,rare,rareX,QUEST quest,quest,quest,other rare,rare,QUEST,other,other,other,rareX,other,rare,QUEST,rareX quest,quest,quest,quest,QUEST,other,QUEST,rare,other rareX,rare,other,rareX,other,QUEST quest,rare other,other,rareX,other,rare,QUEST,other,rareX,QUEST,quest,rare rare,other,quest,rare",
        "output": "6\n4\n24\n2\n265\n20\n16"
      },
      {
        "input": "16 other,quest QUEST,rareX,rare,QUEST,other,quest,rare,rare rareX,QUEST,rareX,quest,rareX,other QUEST,rareX,QUEST,QUEST,rare rare,QUEST,rareX,rare,quest,rareX,rareX,other,other,quest quest rare,QUEST,other,QUEST,other,rare,QUEST,QUEST,quest,QUEST,quest,quest other,QUEST,rareX,quest,rare,QUEST,rareX,other,quest,other,QUEST rare QUEST,rare,quest,rare,rare,rare,rare,other,quest,rareX,quest rareX,QUEST,other,quest,QUEST,rare,quest,QUEST,other,other,rare,QUEST rare,other,QUEST,other,QUEST,QUEST,QUEST,other,rareX,other,quest,QUEST other,quest,other,other rare,quest,rareX,quest,QUEST,QUEST,other,rareX rare,QUEST,QUEST,rareX,rareX rareX,other",
        "output": "3\n4\n8\n1\n110\n10\n19"
      },
      {
        "input": "82 QUEST,rareX,quest,rareX,rareX rareX other QUEST,rare,other,QUEST,rare,quest rare,other,quest,QUEST,other rare,other,QUEST,QUEST,other,other,other,rareX rareX,rareX,QUEST,rareX,other rare,QUEST,rare,quest,QUEST,rareX,other,quest,QUEST,other,other,quest rareX,rare,QUEST,quest,quest,other,quest rare,quest,quest quest,rare,quest rareX other,quest,quest,QUEST,other,rareX,QUEST rareX,rareX,rare,other,QUEST,rareX,other rare other,quest,rare,rare,QUEST,QUEST,other,rare,QUEST other,rare,rareX,quest,rare,quest,QUEST,quest,other rareX,quest,rare,rareX,quest,quest,rare,rare,rare rareX,rare,rare,rare,QUEST,other,rare,quest other rare,other,QUEST,QUEST,QUEST,other,other,rare,other QUEST,rareX,rareX,quest,other,other,rareX,other,quest,rareX,rare rare,rare,other,other,rareX,quest,rareX,QUEST,other rare,rare rare,quest,rare,quest,rareX,other,quest,quest,quest,quest,rare,rare quest,quest,other,rare,rareX,QUEST other,QUEST,quest rareX,QUEST rareX,rareX,rare,other,rareX,quest,quest,QUEST,other,other,rareX rare rare,QUEST,quest,other,other other,rareX,rare quest,quest,QUEST,rare,QUEST,quest,other,QUEST,quest,other,quest other,quest,rareX,rare,rareX,QUEST,QUEST,other,QUEST rare,QUEST,rare,rare rare,rare,rare,other,rareX,rareX,rare,other,QUEST rareX,QUEST,QUEST,rareX,rareX,other,other rareX,quest,QUEST,QUEST,quest,QUEST,QUEST,quest QUEST,other rareX,rareX,other,quest,rareX,rareX,QUEST,rare,rare,other,rareX other,rareX,quest,QUEST,rareX,rareX,QUEST,rare,QUEST,quest rareX rareX,other QUEST,QUEST,quest,other,QUEST quest,rare,rare,rareX other,QUEST,other,QUEST,rareX,quest,quest,rare rare,rareX,QUEST,rareX,rareX,quest,quest,rare rareX,quest quest,QUEST,QUEST,other,quest,rareX,QUEST,other,rareX,QUEST,rareX,rare rare,quest,QUEST,other other,other,QUEST,rareX,quest,QUEST,QUEST,QUEST quest,QUEST,other,rare,rareX,QUEST,QUEST,quest,QUEST,other,quest rare,other,rareX,QUEST other,QUEST,other,QUEST,rare,rare,rare rare,quest,quest,rare,other,quest other,rare,rareX,quest,rareX,rare other,QUEST,rareX,QUEST,other,QUEST,quest,rareX rare,quest,rare,other,other,rare QUEST,rareX,QUEST,rareX,rare,QUEST,quest,other,rareX,other,rareX rare,quest,rareX rareX,rare,QUEST,QUEST,other,rare,quest other,rare,QUEST,other,QUEST quest,rare,rare,other,rareX,rare,quest QUEST,other,quest,quest QUEST,other,quest,QUEST,QUEST,other,rare,other,rareX,rare QUEST,quest,QUEST,QUEST,other,QUEST,rareX,rareX,QUEST other,rareX,rareX rare,QUEST,QUEST,other,QUEST,quest,rare,other,rare quest,rare,quest,other,QUEST other,rareX other,other,rareX,quest,QUEST,QUEST,quest,QUEST,rareX,other rareX,rareX,rare,other,quest,QUEST,rare,other,rareX,other,QUEST,QUEST other,rareX,other,quest,other,other,rare QUEST,rareX,other,QUEST,other,rareX,QUEST,quest other,QUEST,other,QUEST,quest,rareX rareX,rare,rareX,rare,rareX,rare,other,other,QUEST other,rare,quest,rare,rare,quest,rareX,rareX,rareX,quest,quest rare,rareX,rareX,other,other,quest QUEST,rare quest,QUEST,QUEST,rare,QUEST,rareX,quest,quest,rare,rare,rare rareX,QUEST,quest rareX,rare,QUEST,rare,other,quest,other,rareX,other,rare,QUEST,other",
        "output": "14\n14\n42\n12\n527\n25\n26"
      },
      {
        "input": "99 QUEST,rare,other quest,rareX,QUEST,quest,rareX,QUEST,other,quest rare,quest other,QUEST,QUEST,QUEST,QUEST,other,rareX,other,QUEST rareX,quest,rare,rare other,quest,other,QUEST,rare other,quest,other,QUEST,rare,rareX,rareX,rareX,quest,QUEST rareX,rareX,rareX,other,quest,quest,other rare,rare,other,QUEST,other rare,QUEST,other,other,rareX,QUEST,QUEST,rareX other,QUEST,rareX,QUEST,rareX,rare,rare,QUEST,other,QUEST,other,QUEST rare,quest,quest,rare,rareX,quest,QUEST,quest,rareX,other rareX,quest,rareX,rareX quest,rareX rare,rare rareX,quest,QUEST,rare,rare,rare,rareX,QUEST,other,QUEST,other rare,other,quest,rareX,quest,other,QUEST,other,rare rareX,quest,rare,QUEST,other,QUEST,rare other,quest,other,rareX,quest,rare,QUEST,rareX,rare,rare,quest,QUEST rareX,QUEST,rare,rareX,rare,quest rare,rareX,QUEST,other,rare,other,quest,QUEST,quest,rare,rare,rare rare,QUEST,rare,rareX,other,other,QUEST,QUEST,quest,rareX,other,rare rareX,QUEST rare,rareX,quest,QUEST,QUEST,other,rareX,quest,rareX,QUEST,rareX,QUEST quest,other,other,rare,rare,quest,QUEST,quest,rareX,other,rare,rare quest,rareX,quest,rareX,other,QUEST,quest,rare,rareX,other,rareX,quest QUEST,rareX,QUEST,rareX,QUEST,quest,QUEST rareX,QUEST,QUEST,quest,other,quest,quest,rare QUEST QUEST,rare,rare,other QUEST,rareX,QUEST,rare,quest,quest,quest,rareX rareX,quest,other,rare,quest,quest QUEST,other,rare,rareX,QUEST,QUEST,QUEST,other,quest quest,other,quest quest,other,other,rare,rare,rare,quest,other,quest,rareX QUEST,rareX,quest,quest,QUEST quest,rare,QUEST,rareX,rare,other,QUEST,other,quest,other,rare,rareX other,QUEST,other,quest rareX,rare quest,rare,quest,quest,rare,rare,rareX other,QUEST,rare,QUEST,rareX,QUEST,other,QUEST,QUEST,other,rareX QUEST rareX,other,quest quest,QUEST QUEST,rare,quest,rareX,QUEST,rareX,quest,rareX,QUEST rareX,rare,QUEST,quest rare,QUEST,QUEST,rareX,other,rareX,quest,QUEST,QUEST,rareX,QUEST,quest other,rareX,other QUEST,quest,QUEST,other quest rare,rare,other,other,quest,QUEST,QUEST,other QUEST,quest,QUEST,rareX,QUEST,other,other rareX,rare quest,QUEST,other,QUEST,rare quest,QUEST other,rare rareX,QUEST,rareX,other,other,rareX,rareX,rareX,rareX,rareX rareX,other,QUEST,QUEST rareX,quest,QUEST,rareX,QUEST,rareX,other,QUEST quest quest,rareX,quest,rareX,rareX,QUEST,rareX,rareX,rareX,quest,QUEST,rare rareX,quest,QUEST rare quest other rare,QUEST,quest,rareX,rare,rare,quest,QUEST,other,rareX,rare,other other,rare,QUEST,rareX,rareX,rareX,rareX,QUEST QUEST,other,rare,quest,rareX,QUEST,quest,other,rareX rare,other,rare,other,QUEST,quest,other,rare,QUEST,rareX rare,rareX,rareX,rareX,quest,QUEST,quest,QUEST QUEST QUEST,quest other,rare,rare QUEST,quest,other,QUEST,other,rareX rare,quest,rareX,rareX,quest,rareX,other,QUEST,QUEST,QUEST,other rare,quest,rareX,QUEST,other,other,rareX,rare,rare rare,QUEST,QUEST,other,QUEST,quest,other other,quest,QUEST,quest,rare rare,QUEST,rareX,quest,QUEST,rare,quest,quest other,quest,rare,rareX,other,quest quest,rare,other QUEST,rareX,rare,QUEST,quest,rare,rareX,rare,rareX,other rare,QUEST,rareX,other,rare,other rare,rareX,rareX,quest,rare,rare,QUEST,quest QUEST rare,other rareX,rare,rare,rareX,rare,QUEST,QUEST,other,rareX,other QUEST other,QUEST,quest,other,rare,rareX,rareX,QUEST,QUEST,rareX rare,other,rareX,quest,quest quest,QUEST,QUEST,QUEST,other,rare,quest,quest,other,rareX,quest,rare rare,quest,rareX rareX,rare,other,other,rareX,rareX,other rareX,QUEST,QUEST,other,other,quest,quest QUEST,other,QUEST,quest,rare,rareX,rare,rareX,quest,QUEST,other quest,quest other,QUEST,other,rareX,rareX,rareX,rareX,rareX,rare other,quest rare,rareX,other,quest,other,rare,other,rareX,quest",
        "output": "18\n23\n47\n11\n624\n25\n17"
      },
      {
        "input": "38 rare,quest,rareX,quest QUEST,other,other,rareX rareX,QUEST QUEST,QUEST,rareX,rareX,QUEST,quest,other,QUEST,other,QUEST QUEST,other,other,quest,quest other,QUEST,rare,quest,QUEST,QUEST,other rareX rare,rareX,other,rareX,rareX,rareX,other rare,QUEST,other,rareX,other,rare,QUEST,rare,quest,rareX,other other,QUEST,rareX,rareX,quest,rare,QUEST,other QUEST,rareX rareX,quest rare,rare,other,other QUEST,other,QUEST,QUEST,other,rareX,quest,quest,QUEST,rareX rare,other,quest,rare,rare rareX,quest,rare,QUEST,QUEST,QUEST,other,quest rareX,quest,QUEST,QUEST,rareX,rare,rare quest,rare,quest,quest,quest,rare,other,quest,rareX,rareX rare,quest,quest other,rare,quest,QUEST other,other,quest,rareX,other,rareX,rare other,other rareX,quest,quest,quest,other,rareX,other other,rare,rareX,QUEST,other,quest,quest QUEST,rareX,rare,rare,rareX,rareX,other,quest,other rare,QUEST,quest,QUEST,rare,rareX,QUEST,QUEST,rare quest,rareX,rare,QUEST,quest,QUEST,rareX,other,rareX quest,rare,rareX,other rareX,QUEST,quest,rareX,other,other,quest,rareX,QUEST,QUEST,rare,other quest,rare,quest,QUEST other,rare,quest QUEST,rare,QUEST,other,quest,quest,quest,quest,rare,quest,rareX quest,QUEST,rare,rare,rareX,QUEST rareX,other,rareX,rare,rare,rareX,rareX,other,quest,rare,QUEST,other quest,QUEST,other,rare,rareX,rareX,other,rare,rare,quest,rare other,rare,rare,quest QUEST,QUEST,QUEST,rare,rare,rare other,quest,rareX,rare,rare,other,rareX,rareX,QUEST,rareX,rareX",
        "output": "3\n5\n25\n5\n248\n18\n19"
      },
      {
        "input": "52 rareX,rareX,other rareX,rare quest,QUEST other,other,rare,rareX,QUEST,other,quest,other,rare,other QUEST,rareX,rare,QUEST rare,quest,rare,other,quest,other quest,quest,rare,quest rare,rare,quest,rareX,rare,rare,rareX,other,QUEST,quest,QUEST other,rareX,quest,quest,other,other,rareX,rare,rareX,other QUEST,quest,QUEST,rareX,quest,rareX,rareX other,QUEST,other,other,other,other,rare,other,other quest,quest,QUEST,QUEST,QUEST,quest,rareX,other,quest quest,rareX,rareX,QUEST,QUEST,other,quest,rare,rareX,other,rareX,QUEST quest,rare,other,rare rare,rare,quest,other other,QUEST,rareX,other,quest,quest,quest,rare,rareX,quest,rareX rare,rareX,other,other,QUEST rareX,QUEST rare,rareX,quest,QUEST QUEST rare,quest QUEST,QUEST rare,rare,rareX,rareX,quest,quest,quest,QUEST rare,rare,QUEST,other,quest,QUEST,rareX,quest rare,rare quest other,quest,QUEST,quest rareX,rareX,QUEST,other,rareX,other other rare,rareX,quest,quest,QUEST,quest,rare,QUEST,QUEST,other,rareX,rareX rareX,rareX,rareX,quest,rareX,rare,QUEST,QUEST QUEST,rare rare,quest,rareX,other,other,rareX rare,QUEST,rare,other,quest,other quest,rareX,rareX,rareX,QUEST,quest rare,rare,rare,other,other,QUEST,rare,QUEST,QUEST,QUEST,QUEST rare,rare,rare,rare,other,QUEST QUEST,other,QUEST,rare,other,quest,other,quest,rare,QUEST other,quest,QUEST,quest,other,QUEST rare,other,rare,QUEST,rareX,other,rareX,rareX,other,quest,quest other,rare,rareX,rare,other,rare,rare,quest,QUEST,rareX,rareX,QUEST rare,quest,quest,rareX,QUEST,rare,rareX,rareX,other,rareX rare,QUEST,QUEST,QUEST,rareX quest,QUEST,other,rare,quest,other,QUEST,rare,other,rareX,rareX,other rareX,quest,QUEST,QUEST,QUEST,other,quest,rareX QUEST,rare,rareX,other,rare,quest,QUEST,QUEST QUEST,rare,QUEST,rareX,QUEST,rare,quest,QUEST,other,QUEST,QUEST,other rareX,quest,rareX,quest,other,other,QUEST,rare,rareX,other,quest rare,QUEST,other,rare,rare rareX other,quest,other,QUEST,QUEST,other,other,rare,rare,rare,QUEST other,other,QUEST,QUEST,QUEST,QUEST",
        "output": "10\n8\n26\n8\n339\n8\n14"
      },
      {
        "input": "99 other,quest,quest,QUEST,QUEST,QUEST,QUEST,other,other QUEST,rareX,QUEST,rareX,other,quest,rareX,rare,other quest,rareX,rare,quest quest QUEST,rare,rare,QUEST,quest,rare,other,rareX,rare,rare rare,rare,quest other,other,rareX,rareX,rare,rare other,quest,rareX,QUEST,quest,other rareX,rareX,rareX,quest,rare,rareX,other,QUEST,QUEST QUEST,other,rareX,QUEST,rare,QUEST,other,quest,rareX,rare,rare rareX,QUEST,rareX,QUEST QUEST QUEST rare,QUEST,rare,rareX,rareX,QUEST,other,QUEST,rare,rare,QUEST,rare quest,quest,rare,QUEST quest,QUEST,rare other,rareX,quest,rare,rareX quest QUEST,quest rare,quest,quest,rare,rareX,QUEST,quest,quest,rare QUEST,quest,rare,other,rareX,quest,rareX,rareX,rareX,QUEST,rareX,other QUEST,rare,QUEST rareX,other,rare,quest,other,rare,quest,rare,rare other,quest,QUEST,rare,QUEST,rareX,quest,QUEST,QUEST,rareX rare,quest,other,quest,rareX,other rareX,rareX,rare,quest,rareX QUEST,rare,quest,rare,other,rareX,rare,QUEST,rare quest,rare,other,QUEST,rare,QUEST,QUEST,other,QUEST,quest,rareX,other rare,other,rare,rare,quest,QUEST rareX,rare QUEST,QUEST QUEST,other,other,rareX rareX,other QUEST,quest,rareX,rare,quest,quest,other QUEST,other,other,other rare,quest,rare,other,rareX rareX,QUEST,quest,quest,quest,other,rare rareX,rare,quest,rare,rare,QUEST,QUEST,rareX,QUEST,rareX,QUEST other,rareX,QUEST,rareX,rare,QUEST,other,other,quest quest,quest,rareX,rare,rareX,other,quest QUEST,other,QUEST,rareX QUEST,rare,rare other,QUEST QUEST,rareX,other,QUEST,QUEST,rareX,rareX,rareX,QUEST,rareX,QUEST,QUEST quest,other,quest,quest,QUEST,other other,QUEST,other,rareX,other QUEST,rareX,quest,QUEST,rareX,rare,other,quest,QUEST rare,QUEST,other,other,QUEST,rareX,rare,other,QUEST,other,rareX rareX,QUEST,QUEST,rare,QUEST,quest,other,quest,other,quest,rare,rareX QUEST,quest,QUEST,rare,rareX,quest,QUEST,rare,rareX,rare quest,rare,rareX,QUEST,QUEST,rare,quest,quest rare,quest,rareX quest,quest,other,QUEST,rareX,quest,rare,rareX,rareX,QUEST,rare,other other,rare,rare,rare,rareX,other,QUEST,other,rare,QUEST,rareX,rare quest,rare,quest,rare,quest,QUEST,rareX,rareX QUEST,rareX,other,QUEST,rare,other QUEST,other,QUEST QUEST,rareX,quest,rareX,other,quest,rareX,QUEST,QUEST,rareX quest,other,rare,rareX,rare,quest,QUEST,quest,quest other,rareX,rareX,rare,other,quest,quest,quest,quest,quest,QUEST,quest QUEST,other,other,other,other,rare,quest,quest,rareX,QUEST rareX,other,quest,rare,rare,QUEST,rare other,rare,rareX other,rareX,QUEST,other,quest,QUEST,rareX QUEST,rare,QUEST,QUEST,quest,rare,rareX QUEST,other,QUEST,quest,rare,other,QUEST,rareX,quest,QUEST,rare QUEST,QUEST,quest,rareX,other,QUEST,QUEST,other,other,QUEST rareX,rare,rareX,QUEST other,rareX,QUEST,rare,other,other,rareX,rareX,quest rare,QUEST,QUEST,quest,rareX,rare,rareX,quest,QUEST,rare,QUEST,rareX rareX,rareX,rare,rareX rareX,other,QUEST,QUEST,quest,rareX,QUEST,other,rareX,rareX,other,QUEST quest,QUEST,rareX,quest,QUEST,rareX,rareX,rareX,QUEST,rareX,other,QUEST quest,rareX,rareX,other,rare,rareX,rareX,quest,rare,other,rare,other rare,QUEST,rare,rare,other,other,QUEST other,rareX,rare,quest,rare rare,other,quest,rare rareX,rareX,QUEST,rareX,quest,rare QUEST,other,rareX,QUEST,quest,QUEST,rare,quest,QUEST,QUEST,rareX rare,quest,rare,other,QUEST,other,rare,rare rare,rare,rare,quest,QUEST,quest,QUEST,quest,rare QUEST,rareX QUEST,rareX,quest,rareX,rare,rareX,rare,QUEST,QUEST,rareX,rare,quest quest,rareX,rare,rareX rareX,rareX,QUEST,other,other,quest,rare,rareX,rare,QUEST,QUEST,rareX rare,rareX,quest rareX,rareX,rareX,rareX,QUEST rare rare,quest,rareX,other,rare,quest rare,QUEST quest,rare,rare,rareX,QUEST,quest,QUEST rare,rare,quest,QUEST,rare,rareX,other,quest,rare,rareX,rare rare,rareX,other,other rare rareX,quest,rare quest rareX,other,QUEST,rare,rare,quest,quest,other rareX,other quest,quest,QUEST,quest,other,other,QUEST,rare,rareX,QUEST,rareX",
        "output": "16\n12\n56\n15\n664\n60\n20"
      },
      {
        "input": "41 rare other,rareX,QUEST,QUEST,rareX,rare,quest QUEST,rare,rare,other,quest,other,rare,quest quest,other rare,other,rare,QUEST,QUEST,QUEST,QUEST,other,quest rare,rare quest,other,rare,rare,quest,rareX,rareX,rareX,quest quest,other,QUEST,QUEST,quest,QUEST,other,quest rare quest,QUEST,QUEST,rare,QUEST,rareX,other,rareX,QUEST,quest,rare,rare QUEST,rare,QUEST,rareX,rare,quest,quest,other,rareX,other,rare rare,rare QUEST,QUEST,rare,rare,other,rare,quest,quest,QUEST,quest,rare other,rareX,rareX,rare,other,other,other,rare,rare,other quest,rare,other,rare,rare,rareX,rare,quest,quest,quest,QUEST,other rare,other,quest,rareX,other,other,rareX,rare,quest,QUEST,rare rare,rareX,quest,QUEST,other,quest,rare,other,quest,quest other,quest,rare,other,quest,QUEST,QUEST,QUEST,rare,other,quest,rareX other,quest,other,other,rare,quest,rare,rare,rare,rareX,QUEST QUEST,rareX quest,rareX,quest,other,QUEST,QUEST,other,quest,QUEST,rareX,QUEST,rareX QUEST,other,other,rare,quest,rareX,rare,rare,other,rare,rare other,rareX,rareX,other,rareX rareX,rare,QUEST rare,quest,rare,rareX,other,rareX,QUEST,rareX,QUEST,QUEST,rare,quest quest,QUEST,quest,rareX,QUEST,rareX,other,rareX,quest,rareX,other QUEST,other,quest,QUEST,rareX rare,rare,other,rareX,other,quest,QUEST,rareX,rareX,other,rare other,QUEST,other,quest,QUEST,other,rare,rare,rareX,rare quest quest,other,rareX,rareX,quest,QUEST,QUEST,QUEST,rareX,rare QUEST,other,rare,rare,rare rareX,other,quest,other,QUEST,rare,quest,quest,QUEST rare,other,rare,rare,other,rare quest,quest,rare,QUEST,quest,other,rareX,quest other,rareX,other,other,rare,quest QUEST,quest,other,rareX,quest QUEST,other,rare,other,QUEST,QUEST,other,QUEST QUEST,other,other,rareX,QUEST,QUEST,rare,QUEST,rareX rareX,other,quest QUEST,other,rare,QUEST,QUEST",
        "output": "11\n8\n20\n2\n306\n15\n20"
      },
      {
        "input": "76 QUEST,quest,rareX,rare,quest quest,quest,other,rareX,quest,rareX,quest QUEST other,rareX,other,rare,other,other,other,rareX,other,QUEST,rare rare,rareX,other,other,QUEST,rare,other,QUEST,rare,rare,rareX,other quest,rareX,quest,QUEST,rare,quest,rareX,other,other,rareX QUEST,QUEST,rare rareX,quest,rare,rareX,QUEST,other,quest,other,rare,rareX,other rare,other,quest,QUEST,QUEST,quest,other,rare,quest,quest QUEST rareX,rare,other,quest,other rare other,rareX,other quest QUEST,other rareX,quest,rare quest,other,rare,other,quest,rareX,quest,rareX,rareX,quest,QUEST other other,other,rareX,other,QUEST,other QUEST,quest,rare,quest,QUEST,rareX QUEST,other,rareX other,quest,rareX,rare,other,QUEST other,QUEST,rare,other,rare,rare,other,rareX QUEST,rareX,QUEST,quest,quest QUEST,other,other,rare,QUEST,quest,rare,QUEST,other,quest,rareX QUEST,rare,QUEST,QUEST,QUEST,other,QUEST,rareX,rareX,rareX QUEST rare,rare,quest,rareX,other,QUEST,rare,rareX,QUEST,other QUEST,QUEST,quest,other,quest,rareX,quest rare,rareX,quest,quest,quest,QUEST,quest,quest,other rareX,rare,rare,rareX,rareX,other,rareX,other,quest,rareX,other rare,rare rareX,other,other,quest,rareX other rare rare,other rare,QUEST,rare,rareX,other,quest,QUEST rareX,rare,other,rareX,quest,rareX,other,rareX,rareX rareX,QUEST,other,quest,rare,QUEST QUEST,QUEST,QUEST rareX,QUEST rareX,other,other,quest,rareX,quest rare,rare rareX,QUEST,QUEST,other,QUEST,rareX,quest,quest,rareX,rareX,other,other QUEST,rare,rare,other,rare,other other,rareX,rareX,other,rareX,QUEST other,rareX,other,quest,rare,QUEST,rare,rare,other,other rare,other QUEST,rare,rare rare,other,rare,rare,QUEST,QUEST,quest,QUEST,rare,rareX,other rare,other,rare,rareX,rareX,rareX,rareX,QUEST,quest,rare QUEST,QUEST,rare,rareX,other,QUEST,other,rare,rareX QUEST,other,QUEST,quest,rare,other,rare,quest,rare,rare,rare,other rareX,quest,other,rare,rareX,rare rareX,other,quest,QUEST,rare,other,QUEST QUEST,other,rareX,QUEST,QUEST,rareX,other,quest,QUEST,other,quest,quest QUEST,quest,rare,quest,other,quest QUEST,quest,rareX,rareX,other,rare,other,quest,other,other rare,rareX,rareX,other,QUEST,quest,quest,QUEST,rare,QUEST,QUEST,QUEST rareX,rareX,rareX,QUEST,rareX,rare,QUEST,quest,rare,rare,quest rareX,quest,QUEST,rareX,rare,QUEST,rare,rare other,other,other,rare rareX,QUEST,rareX,quest,QUEST,QUEST,rareX,rare,quest,QUEST rareX,other,rare,rare,QUEST,QUEST,other quest,rareX,other,other,quest,QUEST,rareX,other,quest,rare,rareX rare,quest rare,rare,quest,quest,quest rare,QUEST,QUEST,rareX,QUEST rare,rare,other,rareX,QUEST,other QUEST,rareX,other,rareX,QUEST,other,rare,rare,rare,rare,quest QUEST,QUEST,quest,QUEST,rare,QUEST,rareX,rare,other rare,QUEST,rareX,other,QUEST,rareX,QUEST,rare,rareX,quest,quest rareX,QUEST,other,other,quest,rareX,rare,rare,rare,rare,quest,QUEST quest,QUEST,rare rare other,quest,rareX,rareX,rareX,QUEST,QUEST,rare,rareX,rareX",
        "output": "19\n8\n37\n12\n497\n30\n17"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 rare,rare,quest rare quest",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-text-classification-5",
    "topic": "text-classification",
    "category": "data-library",
    "level": 5,
    "title": {
      "zh": "校園活動標籤報表",
      "en": "Campus event tag report"
    },
    "description": {
      "zh": "資料庫為每筆活動保存一串以半形逗號分隔的文字標籤。標籤是非空ASCII詞，可能重複；每筆資料至少一個。管理員關注兩種固定標籤「sport」及「music」，希望分類所有記錄並找出最相關的一筆，而不是搜尋整串文字的子字串。\n\n每筆分為只有sport、只有music、兩者都有、兩者皆無四類，分類以是否至少出現一次為準，每筆只歸入一類。相關分數為第一標籤出現次數的2倍加上第二標籤出現次數的3倍；重複標籤仍計入分數。統計全部標籤欄位總數，再找正分數最高的資料編號，平手取最早。若全部分數0，最佳編號−1、分數0。\n\n比對區分大小寫，例如sport與sportX是不同標籤。逗號是分隔符，不算標籤。同筆重複出現分類只計一次，但總欄位數及分數須包含重複出現。輸入沒有空欄或空白，不需處理CSV引號規則。使用SE時必須匯入text並使用text.split。",
      "en": "Each item has comma-separated nonempty ASCII tags. Audit exact case-sensitive tags \"sport\" and \"music\", not substrings. Classify by presence, score=2*count(first)+3*count(second), count all tags and earliest best positive score. None gives -1,0. SE requires text.split."
    },
    "variables": {
      "zh": "n記錄數、s_i第i筆標籤串；a_i,b_i為兩目標出現次數，S_i相關分數、F全部欄數、I最佳編號、M最高正分數。",
      "en": "n,s_i tag string,a_i,b_i counts,S_i score,F tags,I best ID,M max positive."
    },
    "definition": {
      "zh": "S_i=2a_i+3b_i；F=Σ各筆分割後欄位數；分類依(a_i>0,b_i>0)四種組合。M=max(0,S_i)，若M>0則I=min{i:S_i=M}，否則−1。",
      "en": "S_i=2a_i+3b_i; F=sum tag counts; four presence classes; M=max(0,S_i),I=first positive max else -1."
    },
    "input": {
      "zh": "n後接n個逗號分隔標籤串；1≤n≤100，每串1–12個標籤，每標籤1–16個英數字。",
      "en": "n then n comma-separated strings; n1..100,1..12 tags,1..16 alphanumeric chars each."
    },
    "output": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "outputFields": {
      "zh": "七行：只第一標籤、只第二標籤、都有、皆無的記錄數；F、I、M。",
      "en": "Seven lines first-only,second-only,both,neither,F,I,M."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 1、1、1、1、6、1、7。",
      "en": "Example 1 gives 1, 1, 1, 1, 6, 1, 7 in the stated order."
    },
    "hint": {
      "zh": "先分割再逐欄比對完整標籤。",
      "en": "Split then compare exact tags."
    },
    "starter": "use text\n# Your code\n",
    "solution": "use text\nread n:Int\nfirst_only = 0\nsecond_only = 0\nboth = 0\nneither = 0\ntotal = 0\nbest = 0\nbest_id = -1\nfor i in 1..n\n    read raw:Text\n    parts = text.split raw \",\"\n    a = 0\n    b = 0\n    total += parts.len\n    for j in 0..(parts.len - 1)\n        tag = string parts[j]\n        if tag == \"sport\"\n            a += 1\n        if tag == \"music\"\n            b += 1\n    if a > 0 and b > 0\n        both += 1\n    else if a > 0\n        first_only += 1\n    else if b > 0\n        second_only += 1\n    else\n        neither += 1\n    score = 2 * a + 3 * b\n    if score > best\n        best = score\n        best_id = i\nsay first_only\nsay second_only\nsay both\nsay neither\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "4 sport,sport,music sport music sportX",
        "output": "1\n1\n1\n1\n6\n1\n7"
      },
      {
        "input": "1 sportX",
        "output": "0\n0\n0\n1\n1\n-1\n0"
      },
      {
        "input": "1 sport",
        "output": "1\n0\n0\n0\n1\n1\n2"
      },
      {
        "input": "1 music",
        "output": "0\n1\n0\n0\n1\n1\n3"
      },
      {
        "input": "100 sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport sport,music,sport",
        "output": "0\n0\n100\n0\n300\n1\n7"
      },
      {
        "input": "85 music,sport,sportX other,other,MUSIC,other music,MUSIC,MUSIC,sport,MUSIC,sportX,other,other,sport,music,sport,other other,sportX,other,other,sport,MUSIC,music,sportX,other,other,other sport,other,MUSIC,other,other,sportX,other,sport,MUSIC,sport other,other,sportX,sportX other,MUSIC,MUSIC,sportX MUSIC,other sportX,other,other,other,sport,sport,MUSIC,sportX,sport,sportX,MUSIC,sportX MUSIC,sport,music sport,other,MUSIC,MUSIC,sportX,MUSIC,sportX,MUSIC,MUSIC music,sportX,sport,music,sportX,MUSIC,sportX MUSIC,sportX,sportX,other,MUSIC,MUSIC,other,music music,sportX,MUSIC,sport,other,music,other,MUSIC,sport music,sportX,other,other,sportX,sportX,other,sportX,sportX,sport,MUSIC,MUSIC MUSIC,sport,other,MUSIC music sport,music,music,music,sportX,sportX sportX,sport,music,MUSIC,sport,MUSIC,sport,other MUSIC sport,MUSIC,sportX,music,sport music,sportX,sport,sportX,music other,music,MUSIC,music,music,music,MUSIC,other sportX,music,music,sport,MUSIC,sportX,sport music,sport,other,music,MUSIC,sport,sport,sportX,MUSIC,sport,sportX sport,music,music,MUSIC,other,sport,sport,sport,other,music,MUSIC,sport other,sportX,music,other,sportX,sportX,sport,music,other,MUSIC sport,sportX,sportX,MUSIC,MUSIC,sportX,other,sportX,sportX,sport,MUSIC,sport sport,sport,MUSIC,sportX,other,music,music,sportX,other,sportX,sportX,MUSIC sport,sport,MUSIC,music,MUSIC,music sport,MUSIC,sportX,sport,other,MUSIC,sportX,other,other,other,sport,sportX sportX,sportX,sport,other,other,music,sportX,sportX,MUSIC,sportX MUSIC,sport,MUSIC,music,sport,music,music,other,music sportX,sport MUSIC other,music,sport,MUSIC,sportX,MUSIC,sport,other MUSIC,other,MUSIC,other,sport,MUSIC sport,other,sport,sportX,other,sport,sport,MUSIC,other,sport music,sportX,other,other,other,music,music,MUSIC,sportX MUSIC,other,music,sportX,music,other,sportX,music,other,sportX sportX,sport,other music,other,sport sport,other,sportX,other sportX,music,music,sport,music,MUSIC,sportX,MUSIC,sport music,sportX,other,sport,other,sportX,other,MUSIC,other,MUSIC music,other,sport,music,MUSIC,sportX,music MUSIC,sportX,MUSIC,sport,music,MUSIC,sportX,MUSIC,sportX,MUSIC,sport music,sport,sportX,MUSIC,sport,MUSIC sport,other,music,sport,music,other MUSIC,sportX,music,MUSIC,music music,sportX,MUSIC,MUSIC,other sportX,music,music,MUSIC sportX,MUSIC,sportX,MUSIC sportX,music,music,music sportX,sport,sportX,music,other,sportX,MUSIC,MUSIC,sportX,sportX sport,sportX,sportX sport,sport,sportX,sport,MUSIC music,sport,MUSIC,sportX,other,music,sportX,music,music,sportX,music MUSIC,music,sportX,sportX,sportX,sport,MUSIC,MUSIC,other,sport,music,other other,other,music,sportX,other,MUSIC,MUSIC,music,MUSIC,sport,other,sportX other,sport,other,MUSIC,music,music,sport,sportX music,MUSIC,other,sportX,MUSIC,sportX,sport,sportX,sportX,other,music sportX,music,other,other,other,sport,sport,MUSIC,music,other sportX,sportX,MUSIC,sport,other,music sportX,other,sport,other,other,other MUSIC,sportX,sportX,MUSIC,sportX,other,MUSIC sportX MUSIC,other sportX,sport,music sportX,other,sportX,MUSIC,other,MUSIC,sportX,sport,music,other,MUSIC sport music,sportX,other,MUSIC,music,other music,other,other,sport,music,sportX,other,sport,sportX,other sportX,music,MUSIC,music,other,other sport,sportX,sportX,sport,MUSIC,MUSIC,music,sport,MUSIC,sportX,sportX,other MUSIC,sport,MUSIC,music,sport,sportX MUSIC,MUSIC,other,MUSIC,other,other,other,MUSIC,other,sportX,sportX sportX sportX,other,sportX,other,other,other,other,MUSIC,music,MUSIC,sportX,music MUSIC,sportX,sportX,MUSIC,music MUSIC,music,other,MUSIC sport,MUSIC,sport sport,sport music,other,other,music,music,music,sportX,sportX,sport,sport,MUSIC,sportX other,sportX,MUSIC,sportX,other,MUSIC",
        "output": "17\n14\n41\n13\n591\n26\n19"
      },
      {
        "input": "81 sportX,sport,sportX,music,sportX,sport,sport,sportX,other,sportX,sport,other sport,music,music,sportX,sportX,music,MUSIC,other,sportX,sportX,MUSIC,other sport,music,sportX,sport,sport,other sport,other,sportX,MUSIC other,sportX,sportX,MUSIC,MUSIC,other,other,music,sportX,other,MUSIC,sport MUSIC,sportX,sportX,MUSIC,MUSIC,MUSIC,music,music,sport,sportX,other,other music,other,sportX,sport,MUSIC,sportX,music,sportX,sportX,sport,other,MUSIC music,MUSIC,other,sport,music,MUSIC,other,sportX,MUSIC,sportX,other,music MUSIC,other,music,sportX other,MUSIC,sportX,other,music,music,music,sportX,other,MUSIC,MUSIC sport,music,sport,MUSIC,sport,music,MUSIC,MUSIC,sport,MUSIC,sportX MUSIC,sport,sport,other,sport,music,sport,sportX,sport,sportX MUSIC,music,MUSIC,music music,MUSIC,MUSIC,sport,sport,music,music,MUSIC,MUSIC,sportX MUSIC,music,sport,sportX,sport,other,MUSIC,sportX,sport sportX sportX other,other,other,MUSIC,music,music,MUSIC,other,sport,other,music,sport sportX,MUSIC other,MUSIC sportX,sportX,sport,music,other,music MUSIC,sportX,sportX,sport music sportX,sportX,sport,sport music,music,music,music,music,other,sport MUSIC,MUSIC,MUSIC,other,sport,other,music,MUSIC sport,other,sport,MUSIC,sport,sportX,music,music sport,sportX,other,music,music,other,sportX,sportX MUSIC,sport MUSIC,other,other other,MUSIC,MUSIC,other,music,sport,sport,sport,other,sportX,sport MUSIC,sportX,music,other,music,music,MUSIC,music sport,other sport,MUSIC,other,MUSIC,sport,music,music,music,sportX,sportX,other other,sportX,sport,music,sportX,other,MUSIC,other,music other,other,music,other,sport,other,music,music,sport music,MUSIC,MUSIC,MUSIC,other,MUSIC,sport,other,other,music,sportX sportX,sportX,music other,sport,music,sport,other,music,sportX,music,MUSIC,music,other MUSIC,other,sportX,sportX,sportX,other sport,sportX,sport,MUSIC,sportX other,sport,sportX,music,sportX,sport,other,sportX,other MUSIC,other,MUSIC,music,sport,other,MUSIC,sport,music,MUSIC,other sport,sportX,music,sportX,music,sportX,music sport,other,sport,sport,sport,sportX MUSIC sport,music,other,MUSIC,sportX,sport,sportX,MUSIC,MUSIC,MUSIC,sport,sportX sportX,music,sportX,MUSIC,sportX,music,sportX,sportX music,music,other,music,sport,MUSIC,other,sport,music,other music,MUSIC,MUSIC,other,other,sport,sport,music,music,music,sport other,sportX,sport,other,MUSIC,other,other,other,sportX,sportX,music,sportX sportX,MUSIC,music,sportX,other,sport,other,other,MUSIC,MUSIC,sport music,music,music,sport,music,MUSIC,MUSIC,music,sportX other,sportX,other,other sportX,MUSIC,MUSIC,music,music,other,sport,music,music,sportX,sport sportX,music,other other,music,music,MUSIC,sportX,MUSIC,sport,MUSIC,sport music,sport,other,other,music,sportX,other,MUSIC,MUSIC music,music,sport,sport,sportX,sportX,MUSIC,sportX,sportX music,sportX,other,MUSIC,other,sportX,music,sportX,MUSIC,sportX,sport,MUSIC music,MUSIC,sportX,sport sportX,other,other,sportX,MUSIC,music,sportX,sport,other,MUSIC sport,other,sport,sport,music,other,other,sport,music,sport,music,sportX other,sportX,other,sport,sport,other music,MUSIC,music,MUSIC,MUSIC,other,sport,sportX music,MUSIC,sport,other,music,other,sport,sport,other,other sport,sport music,sportX,sport,MUSIC,sportX music,other,sportX,other,other,music,sport,sport,sport,MUSIC,sport,sport music,sportX,sport,other,music,other,other,sport,other,MUSIC sportX,MUSIC,other,music,sportX,music,sport,MUSIC,MUSIC sportX,sport,music,MUSIC,music music,sportX,MUSIC,sport,music,sportX,sportX,music sportX,MUSIC,MUSIC,sportX,other,music,other,sport,music,sport,sportX,sport other,music,MUSIC,MUSIC,sportX,music,sport,music,sport,sport,sport,other sportX,sport,sport,sportX,music,music sport,MUSIC,MUSIC,other,music,sportX,sportX,music,sport sport,sportX,other,music,music sport,sportX,other,MUSIC,sportX,sportX,music,sportX,MUSIC,other sport,MUSIC,other,sport,MUSIC,MUSIC,other,MUSIC MUSIC,MUSIC,sport,sport,other,sportX,other",
        "output": "11\n8\n54\n8\n630\n63\n19"
      },
      {
        "input": "98 music,MUSIC,music,music,sport MUSIC,sport sportX,music,music,MUSIC,sport music,sportX,MUSIC,other,other,sportX other,sport,other,sportX,sport music,other,MUSIC,sport,sportX,music other,sport,MUSIC MUSIC,sport,sport,other,sport,sport,sportX,MUSIC,music,MUSIC other,music,music,MUSIC MUSIC,MUSIC,music,sportX,sportX,music,sportX,sport,music,MUSIC,sportX,sportX MUSIC,music,MUSIC,music,sportX,music,sportX sportX,sportX,MUSIC,sport,sport,sportX,sportX sport,MUSIC,other,MUSIC,sportX,sportX,music,other,music,other,music,sportX music,other,other,music other,sportX,other,other,MUSIC,other,sport other,other,music,other,music,sport,sportX,sport sportX,sportX,MUSIC,other,music MUSIC,sportX,sport,MUSIC,other,other,sport MUSIC,other,sportX sportX,sport,sport,MUSIC,other,music,other other,MUSIC,music,MUSIC,sportX,sport sport,sport,sportX MUSIC,sportX,sport,other,MUSIC,MUSIC,sportX,other,sportX,music sportX,sport,MUSIC,sport,other,sport,MUSIC,other sport,other,sportX,sportX,sportX,other sportX,other,sportX,music,music,sportX,music,sport,sportX,sport,sportX sportX,MUSIC,MUSIC,music,music,sport,music,MUSIC music,sport,sportX music,other music,sportX,other,MUSIC,MUSIC,MUSIC,sportX,other,other,music other,music,other,other,MUSIC,sport,other,sportX,music,other,sportX other,sportX,music,sportX,sport MUSIC,MUSIC,sport,sport,music,music,sport,other,MUSIC,sportX MUSIC MUSIC,music,sport,sport,sportX,sportX music,MUSIC,music,other music,sport,other,other,MUSIC,music other,sport,sportX,music,sportX,sport music,sport,sportX,music,sportX,other,other,sport MUSIC,sportX sportX,sportX,other,sport sportX,sportX,other,MUSIC,MUSIC,sport sport,music,sportX music,MUSIC,sportX,MUSIC,music,sport MUSIC,sport,music,music,music,MUSIC,sport,music,other,sportX,MUSIC,sport sportX,music,sportX,sportX,sport,music,other MUSIC,music,other,MUSIC sport,MUSIC,other,other,sportX music,other,MUSIC,sport,music MUSIC,music,MUSIC,sportX,sportX,sport,sport,sport,sportX,MUSIC sport,sportX,sportX,MUSIC sport,music,music,music,MUSIC,MUSIC,other,sportX,other,other sport,MUSIC,sportX,music,sportX,MUSIC,sportX,sport,sportX,sportX,music music,sportX,other,music,sportX,sport,other,other,music sportX,sportX,sport,MUSIC,sportX,sportX,music MUSIC,music,other,other,sportX,sport,MUSIC sport,other,sportX,sport,sportX,other,other,MUSIC,music,MUSIC,sport,other other,sport,other,MUSIC,other,sport,other,music sport,MUSIC,MUSIC,sport other,sportX,music,sportX,music,sport,sportX,sportX,sportX MUSIC,other,sportX,other,other,music,sportX,other,MUSIC sport,sport,other,MUSIC,other,sport,sportX music,MUSIC,sportX,sportX sportX,MUSIC,sportX,music,MUSIC,sportX,other MUSIC,sportX MUSIC,music music,music,music,MUSIC,music,sport,sportX,MUSIC,other,sportX sport,other,sportX,MUSIC sportX,other,sportX,other,MUSIC,MUSIC,sportX,sportX,music,MUSIC MUSIC,MUSIC,sport,sportX,sport,sport,music,sport MUSIC,sportX,MUSIC,music,music,other,other,sportX,other,sportX,other,sport sportX,other,other,MUSIC sportX,MUSIC music,music,other,sport,sport,music,music music,MUSIC,MUSIC MUSIC,sport,sportX,other,music,other,MUSIC music,MUSIC,sport,MUSIC,MUSIC music,music,sportX,music,other,other,music,other,other,MUSIC music,sport other,MUSIC,other,MUSIC,other MUSIC,music,MUSIC,sportX,other,other,MUSIC,music,sport,sport,sport sportX,MUSIC,sportX,sportX,music sport,other,other,sport,sport,sport,music,sportX,sportX,music,other sport,music,other,other,sport,music,music,other,other,music,MUSIC other,music sportX,music,MUSIC,sportX,sportX,music sport,sportX,sportX,sport sportX,sport,sportX,other,other,sport,MUSIC other,sportX,MUSIC,sportX,MUSIC,other,sport,sport,other,MUSIC,sportX other,music,music,other,sportX,music,MUSIC sport,music,sportX,music,MUSIC,other sportX,music,music,MUSIC,MUSIC MUSIC,sport,sportX,sportX,sport,music,sportX,sportX,sport,sportX,sport,music sport,MUSIC,MUSIC,sport,MUSIC,music,sport,MUSIC,sport,sport other,other,music,music,other MUSIC,music,other,sport,sport,other,other,sport sport,MUSIC,other,sportX,MUSIC,MUSIC,other,MUSIC music,sportX,sport,music,MUSIC,MUSIC,sportX",
        "output": "20\n22\n49\n7\n650\n45\n18"
      },
      {
        "input": "47 sport,MUSIC,other,sport sport music,sport,MUSIC,other,MUSIC,sportX,sportX,music sport,sport,other,MUSIC,sportX,sport,sportX,sport,MUSIC,MUSIC,sportX,MUSIC MUSIC,sport,music,MUSIC,sportX,sportX,MUSIC,sport sport other music,MUSIC,MUSIC,music,sportX,other MUSIC,sportX,music,MUSIC,sport,music,other,MUSIC other music,music,MUSIC,sportX,other sportX,music,music,sportX,other MUSIC,sport,sportX,MUSIC,other,MUSIC,sportX,sport,music,other,other,MUSIC sport,sportX,MUSIC,music,sport,music,MUSIC,music,sport,sport other,MUSIC,sport,music,other,music,MUSIC other,MUSIC,other,sportX,other,MUSIC,music,MUSIC,other,other,MUSIC,sport other,MUSIC,MUSIC,sport,MUSIC,MUSIC,music sport,sport,MUSIC,other MUSIC,MUSIC,sportX,sport,music,sport,other other,sport,MUSIC,MUSIC,MUSIC,sportX,sportX,MUSIC,MUSIC,sport,sport,other sport,other,sportX,sport,other,MUSIC music,other,sport,sportX other,other,sportX,sportX,MUSIC,other,other,music,music,sport,sport,sport other,other,music,MUSIC,music,music sportX,sportX,sportX,other,sport,music,other,music other,MUSIC,other,sportX,MUSIC,other,music,music,music,sportX sportX,sport other,sportX,sport,sportX,MUSIC,other,other,other,music,MUSIC other,music,music,other,music,sport,other music,sport,music,sport,other music,sportX,sportX,music,MUSIC,sport,other,other,music,MUSIC,music MUSIC,sportX,sport,MUSIC,sport,music,other,music,other sportX,MUSIC,sport,music,music,sportX,sportX,MUSIC,MUSIC,sport,MUSIC,MUSIC sport,MUSIC,MUSIC music,sport,other,other sportX,sport,music,MUSIC,MUSIC,sport,sport,sportX,MUSIC sportX sportX,music,other,music,MUSIC,other,sportX sport,MUSIC,sportX,sportX,sport,sport,sport,other,sportX,MUSIC,MUSIC,sportX sport,music,MUSIC,other other,sport,MUSIC,sport,sportX,sport,sportX,MUSIC,other sportX,MUSIC,music,other,sportX sportX,music,other,sportX,music,sportX,sport,other,sport,sport,other,MUSIC other,MUSIC,sport,sportX,music,sport,music,MUSIC,other,music sport,music,sport,MUSIC,sportX sportX,MUSIC,sport,other,music,sportX,other,other MUSIC,music,sportX,other,music,other,sportX,MUSIC,sport,sport,MUSIC",
        "output": "11\n7\n26\n3\n333\n14\n17"
      },
      {
        "input": "53 MUSIC music,MUSIC,sport,sport,music other,sportX MUSIC,music,MUSIC,other,MUSIC sport,music,sport,music,other,sport sportX sportX,music,sportX,MUSIC,sport,music,music other,MUSIC,sportX sportX,other,MUSIC,sport,music music,sportX music,other,MUSIC,sportX,sportX,music MUSIC,sportX,sport,sport,music,other,other,MUSIC,MUSIC music,MUSIC,MUSIC sport,MUSIC,sport,music,sport,music,other MUSIC,music,sport,MUSIC,other sportX,MUSIC,sportX,sport sportX,MUSIC,MUSIC,MUSIC,sportX,music,MUSIC,music,sport,sportX,other,MUSIC other,sportX,MUSIC,sportX,sport,other other,MUSIC,sportX,sportX,sportX,music,music,other music,sport,MUSIC,music,MUSIC,sport,sportX,other,sport,MUSIC,MUSIC MUSIC other,MUSIC,music,music,MUSIC music,other,sportX,sportX,sportX,other,other,MUSIC,music,other,MUSIC sport,music,music,sport,other,other sport other,sport,sport,sportX,other,sport,MUSIC,sportX,sport,sport other,sport,MUSIC,sport other,sport,music,sport,MUSIC,MUSIC,other,sportX,sportX,MUSIC,other,sportX MUSIC,MUSIC,other,other,music,music music,other,MUSIC,sportX,sport,MUSIC other,sportX,other,other,other,MUSIC,sport,sport,other other,sportX,other,MUSIC,MUSIC MUSIC,other,music,MUSIC sport,other,MUSIC,other,MUSIC,other,MUSIC sportX,sportX,music,music MUSIC,music,sportX,sportX,MUSIC,MUSIC,MUSIC,sport,sportX other,music,music,sportX sport,sportX,other,sportX,sportX,other MUSIC,sport,other,MUSIC,MUSIC,sport MUSIC,sport,MUSIC,other,other,music,sportX,music,sport other,MUSIC,sportX,music,MUSIC,sport,MUSIC sportX,other,sport,sport,sport,sportX,sportX,other other,MUSIC,other,music,sport,sportX,sport,sport sport,sport,music,music,sportX other,music,other,MUSIC,music,MUSIC,other,sportX,MUSIC,sport music,MUSIC,sportX,sport,sportX,MUSIC,sport,MUSIC,other,music music other,music,MUSIC,MUSIC,sport,MUSIC,MUSIC,sport sportX,sport,other,other,MUSIC music,other,other,music,other,sport,MUSIC,sport sport,other,sportX,MUSIC sportX,sport,music,sportX,MUSIC,sport,sportX,MUSIC,music,other,MUSIC other,sportX,music",
        "output": "12\n13\n22\n6\n321\n5\n12"
      },
      {
        "input": "23 sportX,music,sport,other,sport,sportX,sportX,MUSIC,MUSIC,other,music sport,sportX,sportX,other,sport,other,other music,sportX,sport,MUSIC,sportX,music,sport,sport other,other,MUSIC,sport,sport,MUSIC,music,music,MUSIC,MUSIC,music sportX,other,other,music,MUSIC,music,music sport,sportX,sportX,MUSIC,MUSIC,sportX,music,MUSIC,sportX MUSIC,MUSIC,sportX,other music,sportX,MUSIC,sportX,other,MUSIC sport,MUSIC,sport,music,sport,sportX,sportX,music,sportX,music,sport music,other,sport,sport,MUSIC,MUSIC,sportX,sportX,other,MUSIC,other,sport sport,other,MUSIC,sport,other,sport,MUSIC,sportX,music,music,sport,music other,MUSIC,music,sportX,MUSIC,sportX,music sportX,sportX,other,sportX,sport,other,MUSIC,music,sport sport,MUSIC,other,music,MUSIC,other,sport sport,MUSIC,sport other,music,MUSIC,music,sport,other,sportX sportX,MUSIC,other,sportX,music,sportX,music,sportX,MUSIC,sportX,MUSIC,other music,sportX,music,sportX,sport,other,MUSIC,MUSIC,music,other,MUSIC sport,MUSIC,music,music,sport MUSIC,sport,music,sport,other,MUSIC,music,other,MUSIC,music,other sport,music,other,other,MUSIC,music,sportX,sport,other,other,music sportX,sportX sport,MUSIC,other,music,sport",
        "output": "2\n4\n15\n2\n188\n9\n17"
      },
      {
        "input": "52 sportX,MUSIC,music,music,other,sportX music,sport,MUSIC,other,sport,music,MUSIC,sport,MUSIC,sportX sport,MUSIC,MUSIC sportX,other,other,other,MUSIC sportX,music,sport other,sport other,sport,music,other,other,other,sport,MUSIC,sportX other,sport,other,sportX,other,MUSIC other,other,other,sportX,other,sport MUSIC,sportX,sport,music,MUSIC,MUSIC,sport,music MUSIC sport,MUSIC,other MUSIC other,MUSIC,other,music,music,sportX,sportX,music,other,MUSIC other,sport other,other,other,other,MUSIC sport,music,sportX,other,other,music,sportX,music,other sport,sport,MUSIC,music,sportX,sport,sportX,sport,sportX other,music,sport,sportX,other MUSIC,music,other,MUSIC,other other,sport,sportX,music,MUSIC,sport,sportX,MUSIC,music,sportX,sportX,sportX sport,MUSIC,MUSIC,sportX,sport,music sport,other,other MUSIC,sport,music,sportX,other,music,music,MUSIC,sport,other,music sportX,sport other,sport,sportX,sportX,music MUSIC,music,sportX other,sportX,sportX,music,sport,sportX,MUSIC,sportX,other,sportX sport,music,other,music,music,MUSIC,other sportX,sport,sport other,MUSIC,other,sportX,other,other,MUSIC,other,other,music sport,sport,sportX,MUSIC sport,MUSIC sportX,MUSIC,sportX,MUSIC,music,music,sport,MUSIC,sportX,music,sport,MUSIC music,music,sport,other,music,MUSIC music,sport,sportX,sportX,sportX,MUSIC,other,sportX,sportX,sport,sportX,sport other,MUSIC,MUSIC,music,sport,sportX,music,MUSIC,sport,sport,sportX music sportX,sportX,other,sportX sport,other,sportX,MUSIC,sportX,sportX MUSIC,sport music sportX,music,sportX,other,sportX,MUSIC,sport,sportX,MUSIC other,MUSIC,other,music other,sport,sport,MUSIC,other,MUSIC,other,sportX,other music,other,MUSIC,sport,sport,sport,other music,music,sport,sport,sportX,other,music,sport,other,music other,music,MUSIC,other,music,other,sportX music,sport,sportX,other,other,sportX,other other,MUSIC,sportX,music,sport,music,sportX other,music,sport,sport,sportX,other,sport,other sport,other,other,MUSIC,MUSIC,MUSIC,other,MUSIC,MUSIC,sport,other,other",
        "output": "15\n9\n23\n5\n321\n47\n18"
      },
      {
        "input": "94 music,sportX,music,music,MUSIC,music,music,other,sport MUSIC music,music,sport,music,MUSIC,MUSIC,sport,music sportX,sport,music,sport,music sport,sport,music,music,other,sportX,music,music music,other,sport,sportX,sportX,music,MUSIC sport,music,sport,music,sportX,sportX,sport,sportX,music other,other,music,sportX,other,MUSIC,other,MUSIC,MUSIC,sportX,music,MUSIC music,sport,music,other,sportX,sport,sport,other,other,other,sport,sport MUSIC,MUSIC,sport,other,other,other,music,sport,other,sportX MUSIC,sport other,sportX,music,music,other,other,MUSIC,sport,MUSIC,sportX,MUSIC other,sport,sportX,MUSIC other,MUSIC,other,sportX,music,sportX MUSIC,MUSIC,other,sportX,other,sportX,other sport other,music,MUSIC,sport,sportX,music,other,music,music,sport,sportX,other music,MUSIC,music,MUSIC,other,sportX,sportX music,other,other,music,sport,sport,MUSIC,sport,other,music MUSIC,sport,sport,other,sportX,sportX,sportX,music,other,other,music MUSIC,other,MUSIC,music,MUSIC,MUSIC,sportX,music,music,music,MUSIC other,sport,MUSIC,other,other,sport,other other,music,sportX,sport,music other,sport,sportX sportX,other,sportX MUSIC,sport,sportX,other,sportX,sportX,sportX,music,music,MUSIC,other sport MUSIC,other sport,sport,sport,sportX,music,sportX,music,MUSIC,sportX,sport sportX,other,sportX,sportX,sport,sport,MUSIC music sportX,music,music other,MUSIC,MUSIC,MUSIC,sportX,sport,other,other sportX,MUSIC,other,sportX,sport,sportX,MUSIC,music,sportX,other sportX,sport,music,sportX,music,sportX,sportX,sportX,sport other,MUSIC,MUSIC sportX,MUSIC,sportX,sport,other,sport,other,sport music,other,MUSIC,MUSIC,other,music,sportX,other,MUSIC,other music,sport,sportX,sport music,other,music,sportX MUSIC,sport,sport,sportX,other,other,MUSIC,sport,MUSIC,sportX other,sportX,music,music,MUSIC,music,sport,sportX,music other,sportX,other,MUSIC,sport,sport,music,sport,MUSIC,sport,other,sport music,sportX,music,other,other,sport,sport,MUSIC,other,sport,MUSIC,sportX sportX,other,sport,sportX,sport,other,music,other,music,other,music,sportX sportX,sportX,other,MUSIC,MUSIC,sportX,sportX,other,sport,sportX other,sportX,music,other,MUSIC,sportX,music,other other,music,music,sport,sport,music,sportX,sportX,sportX,MUSIC,music,sport music,music,other,sportX,MUSIC,other,music,sportX,sport,other,other sport,sport,sportX,music,sportX,sportX,sport,MUSIC,music,MUSIC,MUSIC,sportX music,sportX,sport,MUSIC,sportX,sportX,other,other,MUSIC,sportX sport,other,music,sport,MUSIC,sport,sportX,sportX,music,music sport,sport,sportX,sportX,other,sport,sport,sport,sport,music,sport sport,sportX sportX,other,sportX,music,sport,other,other sportX,MUSIC,MUSIC,sport,music,music,sport,sportX other,music,sportX,sport,other,MUSIC,MUSIC,sportX sportX,music,music,MUSIC other,sportX,sportX,sportX,other,sportX,other,MUSIC,music,sportX other,other,music music,MUSIC,MUSIC,music,music,sport,MUSIC music,sportX,sport,music,music,sport,sport,sport sportX,other other,sport,other MUSIC,sport,other,music,sportX,sportX,sportX,music,sport other,sportX,sportX MUSIC,MUSIC,other,MUSIC,MUSIC,sport,sportX sport,sport MUSIC,other,sportX,other,MUSIC sportX,other,sportX,sport,MUSIC,sportX,sportX,other,MUSIC,sportX,music sportX,other,MUSIC,sport,music,MUSIC,sportX,other,sportX,MUSIC MUSIC,sport,sportX other,sportX,MUSIC,sport sportX music,music,sportX,music,music,other,other,other,other sport,music,music,sportX,sport,MUSIC,MUSIC,other,MUSIC,music music,other,sportX,MUSIC,MUSIC,sport,music,MUSIC,MUSIC,sportX,sportX,MUSIC music,other sport,other,sport,sportX,sportX sport,other,music,music,sport,other,sport,sport sportX,other,MUSIC,other,music,sport,sportX,MUSIC,music,music sportX,other,MUSIC,sport,MUSIC,MUSIC,MUSIC,MUSIC,MUSIC music,sportX,music,sport music,other,sport,sport,music,MUSIC,sportX,sportX,other,music,sportX,music other,other,MUSIC,other,sportX,other,MUSIC,MUSIC,music,other,MUSIC,other sportX,music,sport,sportX,sportX,sportX,music,MUSIC,sport,sportX,music,sport other,music,sport,sport,MUSIC,music,MUSIC,MUSIC music,sportX,MUSIC,music sportX,sport,sport sport,sportX,other,music,sport,MUSIC sport,sportX,MUSIC,sport,MUSIC music,sportX,music,other,sportX,music sportX,sportX,MUSIC,sport sportX,MUSIC,music",
        "output": "22\n18\n45\n9\n672\n48\n18"
      },
      {
        "input": "29 sportX,sportX,other,other,sportX sport,other,sport,sportX MUSIC,sport,sport,sport,sport,sportX,MUSIC,music,sportX,music,MUSIC,other sport,sportX,sport,other,other,other MUSIC,other,sport sport,MUSIC,sport,MUSIC,MUSIC,sportX,other,other,music,other,MUSIC other,sportX,music,other,other,sport other,music,MUSIC,sport,other,MUSIC,MUSIC,music,music,music,other,sportX sport,sport,music,MUSIC,other,sportX,sportX,sportX,other,sportX sport,MUSIC,sportX,sport,MUSIC,other,MUSIC,sportX,music,MUSIC sportX,other,other,music,MUSIC,sportX,sportX,sport,other,sportX MUSIC,sportX,MUSIC,sport,music,MUSIC MUSIC,MUSIC,sportX,sportX,other,other,music other,MUSIC sport,MUSIC,MUSIC,sportX sport,other,MUSIC,sport,music,MUSIC,music,sport,music sport,music,sport,music music,music,sportX,MUSIC,MUSIC sportX,sportX,MUSIC,sport,sport,music MUSIC,other,MUSIC other,sportX,sport,other,MUSIC sport,music other,music,sport,sport,sportX,MUSIC,sportX,sportX,other sport,other,music,sportX,other,MUSIC sport MUSIC sportX,sportX,MUSIC,other,other,other MUSIC,sport,other,MUSIC,music,MUSIC,other,sportX other,MUSIC,music",
        "output": "6\n3\n15\n5\n176\n16\n15"
      },
      {
        "input": "15 sport,MUSIC,other,sportX,other,other,sport,MUSIC,other,sportX music,MUSIC,MUSIC,other,music,sport,sportX,other,MUSIC MUSIC,MUSIC,music,sportX,other,MUSIC,other,sport,other,sportX,MUSIC,music sportX,other sport,sportX,music,sport music,sportX sportX,music,MUSIC,sport MUSIC,music sport,sport,sportX,sport,sportX,MUSIC,MUSIC,MUSIC,MUSIC,sportX,other,sport sportX,sport,sportX,music,other,other,MUSIC,other,other,other,MUSIC music,MUSIC,sport,sportX,music,music,other,music other,sportX,music,sportX,sport,other,MUSIC sport,music,MUSIC,other,sportX,other,MUSIC,other,sport music,other,music,other,sportX,other,sport,music,sportX,sport,sport,sportX MUSIC,sportX,other,sportX,other,sport,other,music",
        "output": "2\n2\n10\n1\n112\n14\n15"
      },
      {
        "input": "17 sportX,sportX,other,sport,MUSIC,other,sportX,music,MUSIC,sport,music MUSIC,MUSIC,music,sport,music,music,sportX,sportX,other,sportX,sport music sport,sport,sport music,sport MUSIC,MUSIC other,MUSIC,music,music,MUSIC,music,MUSIC,MUSIC,other,sportX MUSIC,MUSIC,sport,MUSIC,sportX,other,other,other,sport,music,sportX,music sport,sport,sportX,other,sport,MUSIC,sport,sportX,MUSIC,other sportX,sportX,music,other,other sportX,sport,MUSIC,sportX,music,MUSIC music,music,sportX,other,sportX,other,music sport,music,other,music,other,music,MUSIC,sport music,MUSIC,other,MUSIC,music,sport,sport,MUSIC,MUSIC,other sportX,sportX,music,music,music music music,sportX,sport,other,MUSIC,music",
        "output": "2\n6\n8\n1\n110\n2\n13"
      },
      {
        "input": "72 MUSIC,sportX,sport music,music,music,sportX,other,other,MUSIC,other,sport,MUSIC,MUSIC,music other,music,sport,MUSIC,music,sportX,other,MUSIC,MUSIC,sportX music MUSIC,music other,sportX,music,MUSIC sportX,MUSIC sportX music,sportX,sportX,sport,music,sportX,sport,MUSIC,sport,MUSIC,other,MUSIC sportX,sportX,MUSIC,MUSIC,sport,MUSIC,sportX,MUSIC,sportX,other sportX,other sportX music,sportX,MUSIC,sportX,music,sportX sportX,other,music,sportX,sport,sportX,sportX sport,MUSIC,sport,MUSIC sportX sportX,music,sportX,MUSIC sportX,MUSIC,sport,sport,MUSIC,sportX,other,sportX music,music,other,music,music,MUSIC sport,sportX,other,sport sport,music,music,sport,music,sportX sport,music,sport,sport,sport,sportX,sportX,music,other,sportX MUSIC,sport,other,music,music,other music,sport,other,MUSIC sport,sportX,sportX,music sport,sport sportX,other,music,other,sport,music,MUSIC,sport,sportX,music,sport sportX,MUSIC,sport,music,other,sport,other,music,other,other,sportX sportX,music,MUSIC,MUSIC,other,other,sport,other,other,other,MUSIC,sportX music,music,MUSIC,music,sportX,MUSIC,other,other,sportX,sportX,sportX,other MUSIC,music,other,other,music,sport,other,sportX,other,sportX music,sportX,MUSIC other,music,sport,MUSIC other,music,music,MUSIC,music,other,music,MUSIC,music,MUSIC,sportX MUSIC,MUSIC,sportX,other,sportX,sport music,sportX,MUSIC,sportX,sportX,MUSIC,other MUSIC music,sportX,sportX,sport,other,MUSIC,MUSIC,other music,music,music,music,music,music MUSIC,music,music,other,MUSIC,other,music,music,other,sportX,sportX sport,sportX,MUSIC,other,sport,music,other,sportX,MUSIC,MUSIC,sport,sport MUSIC,MUSIC,sportX,MUSIC,sport,sport,sportX,MUSIC music,other,sport MUSIC,sport,sportX,sportX MUSIC,MUSIC,other,sport,sport,other,other,sport sport,other,sportX,sportX,sportX,sport,sportX,MUSIC,MUSIC,sportX music,MUSIC,other,other,music,sportX,sport MUSIC,other,MUSIC MUSIC,MUSIC,sportX,sportX,sport,sportX other sportX,MUSIC,MUSIC,sport,music sport,sportX,other,MUSIC,other,sportX,other music,music,sportX,music,MUSIC,sportX,other,sportX,other MUSIC,sportX,sportX,sport,sportX,sport,sportX sport,sport,sportX,music,MUSIC music,sport,sportX,sport,sportX,music,music,other,sport music,sport,sportX,other,sport sport,other,other,music,sport,other,sport sport,music,music,other,MUSIC,sportX,sport music,sport,sportX,MUSIC sport,music,sportX,MUSIC,MUSIC,sport,MUSIC,other,MUSIC,sportX,other sportX,sportX,other,other other,sport,sportX,sport,MUSIC,sport,music,music,other,music sportX sport,music,other,sportX,music,MUSIC sportX,music,music,MUSIC sport,other,other,other sport,other,music,music,other,music,sport,sport,other sportX,other,sportX,sport MUSIC,sport sport,sport,other,MUSIC,sportX,MUSIC,MUSIC,MUSIC,music,music music,sportX,other,other",
        "output": "17\n15\n30\n10\n441\n39\n18"
      },
      {
        "input": "45 sport,other,sportX,sportX,other,MUSIC,sportX,music,MUSIC,MUSIC,sportX,sportX MUSIC,other,other,other,sportX,sport,MUSIC,music MUSIC,other,MUSIC,other,sport,sportX,other,other,sportX,MUSIC,other,other other,sportX,sportX sport,music,other,MUSIC,sport,sport,music,sport,sportX,other,other music,music,sport sportX,MUSIC,MUSIC,sport,music,MUSIC,sport,sport,other,sport,other,other music,sportX,MUSIC sport,sport,sportX,MUSIC,music,music,music,MUSIC,other,MUSIC sport,music,MUSIC,sportX,sportX,MUSIC,music,sportX,sportX,sportX,other sport,MUSIC MUSIC,other,other,MUSIC,other sportX,other,other other,music MUSIC,MUSIC,sport,sportX music,music,MUSIC sportX,MUSIC,MUSIC,sport,other sport,other sport MUSIC,MUSIC,sportX,music,MUSIC,music sportX,sport,other,other,sportX,MUSIC music,sportX,sportX,MUSIC sportX,music,other,music,music,MUSIC,MUSIC,other sport,sportX,music,sport,sportX,other,other,music,music MUSIC,sportX,MUSIC,sportX,MUSIC music,sport,music,other,music,MUSIC,other,other,sportX,MUSIC,MUSIC,other other,sport,sportX,MUSIC,sportX,music,sport,sportX,sport,music,music,music music,MUSIC,other MUSIC,MUSIC,music,sport,sportX,music,sport,music music,music,music,sport,other,MUSIC,other,sport,music music,music,music,MUSIC sportX sportX other,music,MUSIC,sportX,music,music sport,sportX,sportX,MUSIC music MUSIC,music,music,sport,sport,other sportX,music,other,other,sport,MUSIC,other,music,sport,music sportX,sport,MUSIC,music,sportX sport,other,other,sportX,other music,sport,MUSIC,sport,sportX,MUSIC,other,other,sportX,sportX sport,sportX,MUSIC,other,sportX,sport,sport,other,music,music sportX,music,sport,sport,sportX,sport,music,other music,sportX,other,sport,MUSIC,MUSIC music",
        "output": "9\n11\n19\n6\n272\n27\n18"
      },
      {
        "input": "64 other,MUSIC,MUSIC,sportX,sport,sportX,sportX,sport,sport,other,MUSIC MUSIC,music,music,MUSIC,sportX,MUSIC,MUSIC MUSIC,other,sport sport MUSIC,MUSIC,other,other,MUSIC music,other,music,other,sport,MUSIC,music sport other,music,other,MUSIC music,sportX,MUSIC,MUSIC,MUSIC,sportX,other,other,other,music,music music,MUSIC,music,other,sport,MUSIC MUSIC,sportX,music,sportX,sport,other,other,MUSIC,sportX sportX,sportX,music,music,other,MUSIC,music MUSIC,MUSIC,sport,sportX,music,sportX,sportX,other,sportX,music,MUSIC other,MUSIC,sportX,music,sportX,sport,sport other,music,sportX,music,MUSIC,music,sportX,music,sport other,sportX,sportX,other,sportX,MUSIC,MUSIC other,other,other,MUSIC,sportX MUSIC,sportX,MUSIC sport,MUSIC,MUSIC,music,sportX,sportX,music,other MUSIC,MUSIC,sportX,music,other,sport sportX,MUSIC,other sport,other,MUSIC,music,other,other sport,sportX,sport sportX,sportX,MUSIC,other,other,sport,other,MUSIC,other,music MUSIC,other,other,sport,music,sport,music,sportX,sport,sportX,sport,MUSIC other,music,sport,MUSIC,other,music,MUSIC,sportX other,music,MUSIC,music sport,sport,MUSIC,MUSIC music,other,sportX,MUSIC,sportX,sportX,other other,music,music,other,MUSIC,sportX,sportX,sport sport,sportX,other,sport,MUSIC,MUSIC,other,other sport,MUSIC,sport,MUSIC,sport,sport sportX,other,sport,MUSIC,sportX,sportX,sportX,MUSIC,music,sport,other MUSIC,other other sport,other,MUSIC,MUSIC,sportX,MUSIC,sportX,sportX,music,sportX,MUSIC,other sport,sportX,sport,sportX sport,other,music,sportX sport,MUSIC,sportX,music sportX other,music,other,MUSIC sport,other,MUSIC,other,sport,sport,sport,music,sportX,sport,other,sport music,sportX,MUSIC,sport,MUSIC,music,music,music,sportX,MUSIC music,sportX,MUSIC MUSIC,MUSIC,other,music,sportX,sportX,MUSIC,music,other,MUSIC sport,sportX,MUSIC,sportX,sportX,other sportX,other,MUSIC,other,MUSIC,sport,MUSIC,music,music,sportX,other,other sport,MUSIC,other sportX,other,other,MUSIC,sportX,MUSIC,other,sportX,music,music,sport music,sport,sportX,MUSIC,MUSIC,MUSIC MUSIC,other,sport,sportX,MUSIC,sportX,sport,sportX,MUSIC,sport,MUSIC,MUSIC sportX,other,sportX,other,other,other,sport,music sportX,sportX,MUSIC,MUSIC,MUSIC music,music,sport,music,sport,sport,sport,MUSIC,other,music,sportX sport,sportX,music,music,music,sportX,sportX,sportX,other other,MUSIC,music,sportX,MUSIC,MUSIC,MUSIC,sportX,sport,MUSIC,sport sportX,music,music,MUSIC,music,sport,other,other,other,MUSIC sport,sport,sport,music,music,music,other,MUSIC,sport,music,sport,sport sportX,MUSIC,music,sport,other,other,other MUSIC MUSIC,music,MUSIC,sportX,music,sport other,MUSIC,sport,sportX,MUSIC,other,sportX,other,sport,sport other,music,sport,music,MUSIC,music,sport,music,other,MUSIC,music,other sport,other,other",
        "output": "14\n9\n31\n10\n440\n58\n24"
      },
      {
        "input": "63 sportX,MUSIC,music,music,MUSIC,sportX,music,sport,sport,MUSIC,sport other,music,sport,other,music,music MUSIC,MUSIC,other,sportX,sportX,sport,sport,MUSIC,other sportX,music,MUSIC,sport,other,MUSIC,MUSIC,MUSIC,other,MUSIC,MUSIC sport,sport,sportX,MUSIC,MUSIC,other,MUSIC,sportX,sportX,sportX other,MUSIC,sport,sport,other,music,MUSIC,sportX,sportX sport,MUSIC,sportX,other,other,music sportX,MUSIC,music,sport,music,MUSIC,MUSIC,sportX,sport other,sportX,other,sportX,sportX,other,sportX MUSIC,sport,sportX,music,music,sport,MUSIC,music,sport,MUSIC,sport sport,other,sport,sport,music,other,MUSIC,MUSIC,MUSIC,music other,MUSIC,MUSIC,sportX,MUSIC,sport,MUSIC sportX,MUSIC,MUSIC,sportX,sport,music,sportX,MUSIC,MUSIC,MUSIC music,sport,MUSIC,sport,other,MUSIC,sportX,music,sport,sport,MUSIC sport,sport,MUSIC,sportX,sport,sportX,sportX,sportX,other,MUSIC other,MUSIC,music,sport,other,other,sportX,music,other,music,other,sportX other,sport music,sportX,MUSIC,sportX,MUSIC,sportX,sport,sportX,music,MUSIC,MUSIC music,MUSIC,sport sport,MUSIC,sport,sportX,sport,other sport,sport,sportX,sportX MUSIC,music,music,music,music,other,other,music,sport MUSIC,music,music,music,sport other,sportX,sport,sport,sport,other,MUSIC other,sport,sport music,MUSIC,MUSIC sportX music,other sportX sport,other,sport,sportX,sport music,sport,music,other,music music,sportX,sportX,sport,music,sport,sportX,music other,music,music,sport,sportX,sport,sportX,music other,music MUSIC,MUSIC,MUSIC sportX,music,music,music,other sport,sport,MUSIC,other,sportX,sportX,other,sport,other music,other,sportX,sport,MUSIC,other sport,sport,sport,music,sportX,music music,sport,MUSIC,music,MUSIC,sportX,music,MUSIC,sport,music sportX,sportX,music,sportX,sportX,music,MUSIC,sportX,sportX,other,other,MUSIC sportX,other,music,MUSIC MUSIC,sport,sportX music,sportX,MUSIC,music music,other,sportX,other,other,other other,MUSIC,MUSIC,sport,sport,sport sportX,sportX,sportX,sport,other,other,other,MUSIC sportX,music,other,MUSIC,sportX,sportX,sport,other,sport sportX,sportX,music,music,music,MUSIC,MUSIC,other MUSIC,sport,other,sportX music,other,MUSIC,sportX,other sport,MUSIC music,MUSIC,sport,MUSIC,MUSIC,music,other,other,sportX sportX,music,MUSIC,other,sportX,music,MUSIC,sport,music,MUSIC,other,sportX other,sportX,other,music,other,sport,MUSIC,sport,other,other,sportX other,sportX,sport,MUSIC,sport,MUSIC,sport,music,other MUSIC,music,MUSIC,music,sportX,sportX,sport,MUSIC,other,MUSIC,other,MUSIC other,music,sportX other,sportX,MUSIC,sport,other,sport,other,music sportX,sportX,sportX,sportX,music,other,sportX,MUSIC,other,other,music other other,music,MUSIC sport",
        "output": "17\n13\n28\n5\n424\n10\n17"
      },
      {
        "input": "26 sport,other,MUSIC,music,sport,other,other,sportX,music,music,sportX music,other,sportX,other sportX,sport,music,MUSIC,sportX,other,MUSIC,music,other,sportX sportX,MUSIC,sport,sport,MUSIC,sport,sport,MUSIC,MUSIC other,sport,sport,sportX,other,music,music,other,music,MUSIC,music sport,sport,sport,sport sportX MUSIC other,other,sportX,sportX sport,other,other sport,MUSIC,sportX MUSIC,other,music,sportX,sportX,sport,MUSIC,music,music,music,MUSIC,MUSIC music,music,sportX,sportX,sportX,other,sportX,sportX other,sport,other,music,MUSIC MUSIC,MUSIC,MUSIC,sport,sportX,MUSIC,music,MUSIC,music,other,other other,other,sport,sportX,sport,sport,sportX music,MUSIC,sportX,sportX,sportX,MUSIC,sport,MUSIC,music,MUSIC sportX,sportX other,sport,MUSIC,sport,other MUSIC,other,sportX,MUSIC,other,MUSIC sport,MUSIC,other,other,sportX sport music,music,sportX,music,other,music,MUSIC,sportX,other,other sport sportX,music,other,MUSIC sportX,music,music,other,sport,MUSIC,sportX,music,other,sport,other,music",
        "output": "9\n4\n8\n5\n160\n5\n16"
      },
      {
        "input": "74 sport,other,MUSIC,music music,sport,other,music,sport music,sport,other,sportX,music,other,sport,other,sportX,music MUSIC other,other,sportX,sportX,sport,other,sportX,other,MUSIC sport,MUSIC,sportX sportX,music sportX,sportX,MUSIC,music,other,other,sportX,sport,sportX,sport sport,sport,music,sportX,MUSIC,MUSIC,other,sportX,other sport,sport,music,sport,other,sport,sport,other other,other,music,MUSIC,MUSIC,sportX,MUSIC MUSIC,MUSIC,other,sportX other,other,other,MUSIC,MUSIC,music,sport,MUSIC,sportX,other sport,sport music,sportX,other,music,sportX other other,sportX,other,MUSIC,other,other,sport,MUSIC,music MUSIC,music,MUSIC,MUSIC,MUSIC,other,sportX,MUSIC,sportX,MUSIC music,sportX,sport,other,music,sportX,MUSIC,music,other,sport,other,other sport,sport music,music MUSIC,sport,other,MUSIC,other,MUSIC,sport,sportX other,MUSIC,music,sport,other sportX,sportX,sportX,sport,other,music,other,sport,sportX,sport other,music,sportX,sportX,other,MUSIC,music,music,sportX,sportX MUSIC,sport,sport,other,sportX,sportX,sport,music,sportX,sportX music,other,MUSIC MUSIC,MUSIC,sportX,sportX,sportX,other,MUSIC MUSIC,other,music other,MUSIC,music,sportX,sport,other music,sport,other,other,MUSIC,MUSIC,sport,other,sportX,music,sportX,MUSIC other,sport,sport,music,sportX,music,sportX,MUSIC,sport,other,sportX,other sportX,music music sport,sportX,other,MUSIC,MUSIC,MUSIC,other,other sport music,MUSIC,MUSIC,MUSIC,music,music,music,MUSIC other,other,sport other,sport,MUSIC,music,MUSIC,sportX music,sport,music,other,MUSIC,sport,other,MUSIC,sport,sport MUSIC,sport,music,other,music,music,other,other,music,sportX,other,other MUSIC,other,MUSIC,other,sportX,other,sportX other MUSIC,other,sport,other,other,sport sport,sportX,other,sport,other,MUSIC sportX,MUSIC,sport,sportX,other,music,sportX,other other,music,sportX,sport,other,MUSIC,sportX other,other,other,sportX,MUSIC,sport,MUSIC,music,sport,sport,MUSIC music,MUSIC,MUSIC,sport,sportX other,sport sport,MUSIC,sport,sport other,other sportX,MUSIC,other,other,sport,sport sportX,music,other,sportX,MUSIC,MUSIC,sport sportX,MUSIC,sport,MUSIC,sportX other,other,sportX,sportX,other sportX,MUSIC,music sport,music,MUSIC,MUSIC,other,MUSIC,sport other,music,sport,other,MUSIC,music,sport sportX,sport,music,MUSIC,sportX sport,music,other,music sport music,sport,MUSIC,sportX,MUSIC,other,MUSIC,other,music sportX,other,other,music,sport,sport sport,sportX,sportX,music,music,sportX,MUSIC,sport other,other,other,music,sport,music,music,MUSIC,sport,sportX,sportX MUSIC,sport,MUSIC,sportX,sportX,sportX,sport,music,sport,sportX sport,music,sportX sportX,music,MUSIC,music,sportX sport,other,music,MUSIC,other,sportX,other,sport MUSIC,sportX,other,sportX music,other,sportX,sport,sport,music,sportX,other music,sportX,MUSIC,sport,sportX other,MUSIC,MUSIC,sportX,music,other,music,sportX,sport,MUSIC,MUSIC,MUSIC",
        "output": "15\n13\n37\n9\n460\n40\n14"
      },
      {
        "input": "51 sportX,other,music,sportX,MUSIC,MUSIC,sportX MUSIC,other,other,MUSIC,sportX,music other,music,sport,other,sportX,MUSIC,MUSIC,MUSIC sportX,music,other,music sport,sportX,sport,sportX,MUSIC,other,music other,other,MUSIC,other,sportX,MUSIC,other,MUSIC sportX,sportX other sport,sportX,sport,music,music,MUSIC,MUSIC,sportX sport,music,sport,music,music,music,sport,other,other MUSIC,sport,sportX,sportX,music,sport,music,MUSIC,MUSIC,MUSIC,other,MUSIC sport,sportX,sportX sportX,music music,sport,MUSIC,MUSIC,other,other sport,music,sport,other,sport,sport,music,MUSIC,MUSIC,other MUSIC,MUSIC,other,sportX,sportX,sport,sport,MUSIC MUSIC,sportX,sport,MUSIC,sportX,sport,music,other sport,sport,sportX,sportX other,sportX,music,music,music,sportX,sport other,music,other,MUSIC,MUSIC,MUSIC,music,music,sportX,sport sportX,sport,sportX,MUSIC music,MUSIC,MUSIC,other,other,sport,sport,music,sportX sport,MUSIC,music,sportX,MUSIC,other,sport,music,sportX,music,MUSIC,sport sport,other other,sport,music,other other,other,sport,other,MUSIC,other,MUSIC,sportX,sportX music,MUSIC,sportX,sport,other,sportX,music,MUSIC sport,sport,music,MUSIC,music,sportX sport,other,MUSIC,music sport,sport music,music,MUSIC,music,music,music,sportX,other sportX,other,sport,other,MUSIC,MUSIC,sport,MUSIC,sport MUSIC,other,other,MUSIC,sportX,other,music,MUSIC music,other other,MUSIC,sportX,sport,other,sport,other music,music,music,MUSIC,other,MUSIC,sport,sport MUSIC,MUSIC,sportX sport,sport,other,other,sport,other,other,other,other,MUSIC,MUSIC,MUSIC music,sport,sport,other other,MUSIC,sport,MUSIC,sport,sport,music,sport sport,other,other,sport,sport other,other,MUSIC,other,MUSIC,MUSIC,sportX,other,sportX,other sport,music,sport,music,other,music,music,music,MUSIC,sportX sport,sportX,sportX,music other,sportX,other,MUSIC,MUSIC,music,other,MUSIC,sport,sportX,MUSIC,music MUSIC,MUSIC,sport sportX sportX,other,MUSIC,sport,music,sport,other other other,other,sport,other other,music,music,sport,other,music,other,MUSIC,other,other,sportX",
        "output": "13\n7\n24\n7\n327\n43\n19"
      },
      {
        "input": "63 sport,other,MUSIC other,MUSIC,music,sport,other music,sport,MUSIC,MUSIC,music,sport,sport,sport,music other,MUSIC,other,other,music,other,MUSIC,music,sportX music,music,MUSIC,other,MUSIC,other,music MUSIC,other,sport,other,other,sport,sportX sportX,MUSIC,other,music music,other music,other,music,MUSIC,sportX,sportX,sportX,sport,sport,MUSIC MUSIC,MUSIC,MUSIC,music MUSIC sport,sport,other,sport,other,other,sportX,music,other,other,other sportX,sport,music,MUSIC,MUSIC,other,music other,music,MUSIC,MUSIC,sportX,music,music MUSIC,sportX,sportX,sport,sportX,sport,music,sport,sport,sport,sport,sportX MUSIC,sportX,other,sport,music,MUSIC,music,sport,sport,sport,other music,MUSIC,MUSIC,other,MUSIC,other,sport,MUSIC,other,music,MUSIC other,music,MUSIC,MUSIC,sportX,music,music,MUSIC,sport,sport MUSIC,music,other,other,MUSIC,sport sport,other,music,sportX,MUSIC,MUSIC,sportX,MUSIC sport,sport sport,music,other,MUSIC,sport MUSIC,music,MUSIC,music,sport,other,other,other,MUSIC,music,sport music,music,MUSIC other,other,sportX,music,sportX,MUSIC,sportX,music,other,sportX,sportX,MUSIC other,sportX,sportX,other,sportX,MUSIC sport sport,music,MUSIC,music,other,sportX MUSIC,music,music,other,sport,other sport,sportX,other,music,sport,music,music sport,sport,other,other,music,other,MUSIC,MUSIC,other,music,sportX,sportX other,music,other,other,music,sportX,other music,MUSIC sportX,other,music,other,sport,other,MUSIC,other,MUSIC,MUSIC,music,sportX MUSIC,MUSIC,sportX,sportX,sportX,sport,sport,other,sportX,sport,sport music,MUSIC,MUSIC,other,sportX,sport,sportX,sport,sportX,sportX MUSIC,sportX,other,MUSIC,MUSIC,music other,MUSIC,sport,sportX,other,MUSIC,sport,sport other,MUSIC music,MUSIC,MUSIC,MUSIC,MUSIC,music,other,music,other,sport sportX,music music,MUSIC,sport,music,MUSIC,MUSIC,sportX,sport,other,sportX music,sport,sportX,other sport,music,MUSIC,other,MUSIC other,music,other,other,other,music,music,music,other,other,sport,other MUSIC,music,sport MUSIC,sportX,MUSIC,sport,music,other,music sport,sportX,MUSIC,music,MUSIC,other,sportX,music,MUSIC,music,sportX sport,other,other,sport,sport,sportX,MUSIC,sportX,MUSIC,music,MUSIC sport music,music,other,other MUSIC,other,sport MUSIC,MUSIC,sportX,music,sport,other,sport,MUSIC,MUSIC,other,other sport,music,music,MUSIC,sport,sportX,music music sportX,MUSIC,music,sport,sportX,MUSIC sport,music,other,other,other,MUSIC,MUSIC,other,MUSIC,sport,MUSIC,sportX other,MUSIC,music,music,music,music,music,other,sportX,music,sport music,music,other,other,other,other,MUSIC,music,sportX,sport,MUSIC,sportX music,sport,sportX,music sportX,sport,music,sport,sport,music sportX,other,other,music,sportX,sport other,other,other,sportX,music,sport",
        "output": "8\n14\n38\n3\n438\n58\n20"
      },
      {
        "input": "61 music,sport,other,other other,music,MUSIC,other,sport,MUSIC,MUSIC,MUSIC,music,music sportX,other,sport,music,MUSIC,sportX,music,music,other,MUSIC,sport MUSIC music,MUSIC,sport,sportX,music,sport,other,sport,MUSIC,music,MUSIC music,other,MUSIC,sport,music,other,sportX,other,sportX,music,music,sport sport,sport,sport,sportX,MUSIC,sportX,sport,other,sportX,sport,music sportX,music,music music,MUSIC,music,MUSIC,MUSIC,MUSIC,music,MUSIC MUSIC,MUSIC,sport,sport,MUSIC,sport,sport,other,sport,other,MUSIC sportX,MUSIC,sportX,sport,sport,music,other,MUSIC,sportX music,sport,sportX,music,other sportX,music,MUSIC,music,sport,sportX,music,sportX,other,MUSIC,music music,music,sport,other,sportX,music,music,sportX,other,sport other,music,music,sportX,MUSIC,music,music,other sport,music,sportX music,other,MUSIC,other,sportX,other,other,MUSIC,MUSIC,other,music sportX,MUSIC,music,other,music other,music,MUSIC,MUSIC,sportX,MUSIC,sport,sportX MUSIC,sport,music,MUSIC,other,MUSIC,other,other other,MUSIC,sport,other music,music,music,sportX,sport other,MUSIC,MUSIC,sportX,other,MUSIC,MUSIC,MUSIC,MUSIC sport,sport,other,sport,sportX,music,sportX music,MUSIC,MUSIC sport,sport,sport,other,MUSIC,sport,sportX,music MUSIC,sportX,sport,MUSIC,other,other sportX,other,other,sport,sport,MUSIC,other,other,sport other,other,music,music,MUSIC,MUSIC,other,sportX,MUSIC,sportX,sport sportX,sportX,sportX,other sportX,sport,MUSIC,other,sportX,other,other,other,sport music,other other,MUSIC,sport,MUSIC,music,music,other,MUSIC,sportX,sport,music,music MUSIC,sportX,MUSIC,sportX,sportX,music,sportX,sport,sportX,other music,sport,sport,sportX,other,music,sport,sport MUSIC,MUSIC,MUSIC,music,music other,sport,music,other,MUSIC,music,music,sportX,other,music,sportX,MUSIC sport,sportX sportX,sport,music,MUSIC MUSIC,sportX,music,MUSIC,music,sportX,other,music,MUSIC MUSIC,other,sport,music sportX other,other,sport,MUSIC music,other,music,sport,sport,music,MUSIC,sport,other,sportX sportX,music,sportX,sportX,sport,other,other,sportX,sport,sport,MUSIC sportX other,sportX,sportX sport,sportX sportX,music,sportX,other,MUSIC other,music,music,other,MUSIC,MUSIC,MUSIC,sport,sportX sport,MUSIC,sport,MUSIC,MUSIC,sportX,music,sportX other,sportX,sport,music,sportX sport,other,other,sportX,sport,sport,music,sportX,other other,sportX,other sport,MUSIC,music,MUSIC,sportX,MUSIC,sportX,sport,other,MUSIC,music,music music,sport,other,sport,other,sportX,MUSIC,sportX,music,MUSIC music,other,sport,other,music,MUSIC,sport,sport,MUSIC music,MUSIC,other,music,music,MUSIC,music,MUSIC,sportX,music MUSIC,other,music,sport,other sportX sport,sport,other,music,sportX,music,sportX,MUSIC,sportX,music,MUSIC,sport",
        "output": "8\n11\n34\n8\n433\n6\n16"
      },
      {
        "input": "23 other,other,MUSIC,MUSIC sport sport sport,sport,sport,sport,music,MUSIC,other,music,MUSIC,other,sport,music other,MUSIC,MUSIC,music sportX,sport,sportX,sport,music,sport,sport,sportX,music,sportX,sport other,MUSIC,sport,music,sportX,music,sportX,sport,music,sportX sportX,MUSIC,music sport,music,sportX,music,music,sport,music,sportX,other other,MUSIC,music,other,other,sportX,music,music,music sportX,MUSIC,sport,MUSIC MUSIC,other,MUSIC,sportX,sportX,sport,MUSIC,MUSIC,sportX,music other,other other,MUSIC,MUSIC,sport,sportX,sportX,sport,sport,other sportX sportX,music,MUSIC,sportX,MUSIC,other sport,other,other other,music,MUSIC,sport,MUSIC,MUSIC,sportX,MUSIC,sportX sport,other sportX,sport,other,sportX,other,sportX,sport,sport,MUSIC,sportX,sport other,sportX,sportX,sportX,sport,sportX,other,music,MUSIC,sport,MUSIC sportX sport,sportX,music,MUSIC,other,other,sportX,music",
        "output": "7\n4\n8\n4\n141\n4\n19"
      },
      {
        "input": "50 MUSIC,sportX other,sportX,MUSIC,sport,music,sport,other,music,MUSIC,sport,sportX,sportX music,other sport,MUSIC,sportX,sport,MUSIC,sport,MUSIC,sportX,music,sportX sport,sport,MUSIC,sport music,MUSIC,music,MUSIC,sport,sport,other music,sportX,MUSIC,sportX,music,other,sportX,other,sportX,other,sport sportX,sportX,MUSIC,other,other,other,other sportX,music,other,other,music,sport,other,sport,sport,music,sportX sportX,MUSIC,other,sportX,sport,sport MUSIC,music,MUSIC,music sportX,sport,MUSIC sportX sport,other,sport,MUSIC,sport sportX,music,sportX,sport,sportX,sport,other,other MUSIC,sport,other,music,other,MUSIC,MUSIC,sportX,MUSIC,sportX,MUSIC sportX,sportX,sport,sport,other,sport sportX,sportX,MUSIC,MUSIC,sportX,other,sport,sport,MUSIC sportX,other,other,MUSIC,music MUSIC,other,sport,other,MUSIC,sportX,sportX,sport,sport music,sportX,MUSIC,sport,music,sportX,sportX,other,MUSIC,sport,sportX,sportX MUSIC,sport,sportX music,sport,sportX sport,sport other,sportX,sportX,MUSIC,MUSIC,music,music,other,MUSIC,sport,sportX,MUSIC other,MUSIC,music,other,sport,music,MUSIC,MUSIC other,sportX,sport,MUSIC,music,sportX,other,MUSIC,music,other,sportX,music sportX,MUSIC,music,music music,sport,music sportX,sportX,MUSIC other,music,other,sport,MUSIC,other,other,sportX,music,sportX other,MUSIC,sportX,sport,MUSIC,music,other MUSIC,sport music,sport,sportX,other,music,other,MUSIC sportX,MUSIC,music,MUSIC,other,MUSIC,MUSIC,other,music,other,sport MUSIC,sportX,other,MUSIC,sportX,MUSIC,sport,MUSIC,other,music music,sport,MUSIC,sportX,music,sportX,other,sportX,MUSIC,other,other,other music,sportX,other,MUSIC,other,sportX,MUSIC,MUSIC sport,sport,MUSIC,music,sportX,other,other,MUSIC,music,other,sportX,other sportX,music,sportX,sport,other,other,MUSIC,music,sport,MUSIC,MUSIC,sportX MUSIC,music,sportX,music,other,sportX other,MUSIC,MUSIC,sport,other,MUSIC,sportX,music,music,other sportX,other,MUSIC,sport,sport,music,other,music,other,sportX,music sport,other,music,sport,music,music,sport,MUSIC,other,sportX MUSIC sport,MUSIC other,music,sportX,other,other,MUSIC,MUSIC,sportX,sportX,sport,sport music,sport,music,sport,sport,sportX,MUSIC sport sport,MUSIC,sport,sport,music,sport,sport",
        "output": "12\n6\n27\n5\n352\n9\n15"
      },
      {
        "input": "75 other music,other,sportX,sportX,sportX sportX,sport,other sportX,music,MUSIC,MUSIC,MUSIC,other sportX,music,sportX,sportX,sport,MUSIC,music,sportX MUSIC,sportX,sport music,MUSIC,other,other,other,sport,sportX,MUSIC sportX,sportX,sportX,sportX,music,sport,sportX music,sport,sportX,music,other,other,music,sportX other,other,MUSIC,other,MUSIC,other,MUSIC,sport,other,music,music,music MUSIC,music,music,sportX,other,music,MUSIC,MUSIC,sport,music sport,other,other,music,music,sport sport,sport,sportX,music sportX,sportX,sportX,sport,MUSIC,sport,sport,MUSIC sportX,other,music,sport,music,other,MUSIC,sport,music,sportX,music MUSIC music sport,other,MUSIC,music,other,MUSIC,sportX,music,sport,other,other,MUSIC MUSIC,sport,sportX,MUSIC sport,other other MUSIC,other,music,music,sport,sportX,other MUSIC,sport,sportX,sportX,sportX,music sport,other,music,other MUSIC,other,other MUSIC sportX,other,other,other,other,MUSIC,sport,music MUSIC,other,MUSIC,music,music other,sport,sportX,MUSIC,other,MUSIC sportX music sport,MUSIC,MUSIC,MUSIC,sportX,music,MUSIC,music,sport,MUSIC music,sportX,MUSIC,MUSIC,sportX,music,sportX,other,sportX,sport,music,sportX MUSIC,other,sport,MUSIC,other,MUSIC music,MUSIC,other,MUSIC,other,music,music,sportX sport,MUSIC,sport,MUSIC,sport,MUSIC music,MUSIC,sport,MUSIC,sportX,sportX,sport,MUSIC,sportX music,other,other,music,sport,sport,MUSIC,music,sportX MUSIC,sportX,sportX,music,music,other,other,sport,sport,sport,other,sport music,other,sport,sport,MUSIC,sport,MUSIC,sport,sport,music,sport sportX,other,music,other,other,sportX,music,MUSIC,sport,MUSIC sport,other,other,other,sportX,MUSIC,music,sport MUSIC,music,other,MUSIC,music,MUSIC,sportX,sport,sportX,other,sport music,music,sport,sport,MUSIC,sportX,music,MUSIC,MUSIC,sportX,sportX MUSIC music,music,sportX,sport,sportX other,other,MUSIC sport,sport,music,other other,other music,MUSIC,other,MUSIC,sportX,sportX,sport,other,sport music,music,sportX,MUSIC sport music,music MUSIC,music,sportX,MUSIC,sportX,MUSIC other,sport,other,other,music,sportX,music other,other,sport,other,other,sportX,MUSIC MUSIC,sportX,other,other,other,music,other,sportX,other,music,other MUSIC,other,sport,music,music,sportX,music,sportX,MUSIC,sport sport,MUSIC,music music,other,other,music,music,other sportX,music,sport,MUSIC,sport,sportX other,sport,other,other,sport music,music,sport,MUSIC,music,MUSIC,MUSIC,sportX,other sportX,other,music music,MUSIC,music,music sport sport,other,music,sportX,sportX,sport,other,sport,other music,MUSIC,music,music,other,MUSIC,MUSIC,sportX,sportX,other,sportX,sportX sportX,other,music music,sport,MUSIC music,sportX,music,other other,MUSIC,music,MUSIC,MUSIC,sportX,sportX,music,sport,other sport,sport,sport,other,other,MUSIC,music,sport,sport,other,MUSIC,sportX sport,sport,MUSIC other,sportX,MUSIC,other,sport",
        "output": "14\n16\n36\n9\n456\n40\n18"
      },
      {
        "input": "6 sportX,sport,music,music,music,sportX MUSIC,sport,sport,music,sport,music,MUSIC,MUSIC,music sportX sportX,other,sport,MUSIC,other,other,music,sport,sportX,MUSIC,sport sportX,other,sport,sportX,other,other,sport,MUSIC,other sport,other,other,sportX,sport,other,sport,MUSIC,sport,sport",
        "output": "2\n0\n3\n1\n46\n2\n15"
      },
      {
        "input": "23 sport,sport,other,other,other,sport,MUSIC,sportX,other,sport,sport other,MUSIC,sportX,other,sport,sportX,sportX music,music,sport,other,music,music MUSIC,other,music,MUSIC,music,sportX other,other,sportX,sport,sportX,sport,music,sport,MUSIC MUSIC,sport,music,music,sportX,sportX,MUSIC sportX,music,sport,other,sport,sport MUSIC,sportX,sport,sport,other,music sportX,music,MUSIC,music music,sportX,music,other,sport,sportX,sport MUSIC,sport,MUSIC,sportX,music,other,music,sportX,music,MUSIC,sportX MUSIC,other,MUSIC other,MUSIC other,other,MUSIC MUSIC,music,sport,other,MUSIC,sportX,MUSIC,sport,MUSIC sport sportX MUSIC,sport sportX,other,sport,sportX,MUSIC,music,MUSIC sportX,other,MUSIC,music,other,sport,music,sportX,music sport,sport,other,sport,music,music sportX,music,music,music,MUSIC,sportX,music,MUSIC,MUSIC,sport,sport MUSIC,sport,sport,other,sport,sportX",
        "output": "5\n2\n12\n4\n140\n22\n16"
      },
      {
        "input": "49 other,music,MUSIC,MUSIC,sport,sport sport,sport sportX,other,sportX,music,other,other,MUSIC,MUSIC,MUSIC,other other,sport,MUSIC,MUSIC,other,sportX,MUSIC,other sport,MUSIC,sport,MUSIC,sport,sport,other,sportX other,sportX,sport MUSIC,sport sportX,music,MUSIC,sportX,sport,sportX MUSIC,other,sport,MUSIC,sport,sportX,other,sport,other,sportX,other sport music,sport,sport,other,sportX,sportX,sportX,other sportX,other,sportX,other,sport,sport,sportX,other,sport other,sportX,other,other,other music,sport,music,sport sport,sportX music,music,other,MUSIC,MUSIC,sportX,music,sportX,MUSIC sportX,sport,music,music,other,other,music,sport other,music,other,music,sportX,other,sport MUSIC,music,MUSIC,MUSIC,music,sportX,other,MUSIC,sportX,sportX,MUSIC other,music,MUSIC,music,music,sportX,music,MUSIC,sport,sportX other,music,sportX,sport,other,sport,other,sport,MUSIC,music,sportX,music sportX,MUSIC,MUSIC,sport,other,MUSIC,MUSIC,other,sport,other,other,other sport,sport,music,sport,music,other,sport sport,sport,sportX,sportX,music,other,MUSIC sport,sportX,music,sport,sport,sportX,music sportX,music,music,sport,sportX,sportX,other,music,sport music,music,other,sportX,sport sportX,MUSIC,music,sport,music,other,sport,music,sportX,sportX,sportX sportX,sport,music,sportX,sportX,sport,sport,other,sportX,sport sportX,sport,sport,sport,music sport sport sportX,sport,sportX,MUSIC,sportX,sport,MUSIC,sportX,sport,music,sport sportX,MUSIC,MUSIC,sport,other,other,music sportX sportX,MUSIC MUSIC,other,sportX other,sportX,sportX,other,music,other,sport,music sport,sport sport,sport,sportX,music,MUSIC,sportX,sport,MUSIC,sport other,MUSIC,sportX,MUSIC,sport,sportX,sportX,music,MUSIC,other,sportX,other other,sportX,music,sport,other,MUSIC,MUSIC music,sportX,other,sportX,music,sportX music sportX,MUSIC,sportX,MUSIC,MUSIC sport,sportX,other,sportX,other,music,other,sport,music,sportX,sport,music sportX,music,music,other,music,music,other,MUSIC,music,other,sport,sportX music,sport,sportX,other,sportX,sport,music sport,other",
        "output": "14\n5\n25\n5\n324\n47\n17"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "4 sport,sport,music sport music",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "text"
    ],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-robust-measurement-1",
    "topic": "robust-measurement",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "商品重量偏差抽樣",
      "en": "Product weight deviation samples"
    },
    "description": {
      "zh": "品質檢查員針對n批產品，每批收集五個重量相對標準值的整數偏差（可正可負）。測量可能出現極端值，故使用中位數作代表：將五個值由小到大排列後的第三個值。原始資料可能含負值或重複值，不可直接把讀入順序的第三筆當中位數。\n\n以該批中位數M為基準，任一測量值與M的絕對差嚴格大於8時，該筆為離群值。完全沒有離群值的批次才算穩定。統計穩定批數、不穩定批數、全部批次離群值總筆數、所有中位數總和，以及穩定批次中中位數最大的批號及中位數。平手取最早，沒有穩定批次則編號−1、值0。\n\n恰好相差8不算離群。五筆完全相同時必定穩定，中位數本身不會是離群值。即使某批不穩定，其中位數仍須加進總和，離群值也須計入總數。選最佳時不可把負中位數排除。SE解法須使用statistics.median與math.abs。不同批次分別計算中位數，不能將全部測量資料混在一起排序。",
      "en": "Each batch has five signed readings. Median is the third sorted value. Outlier iff abs(reading-median)>8; stable iff zero outliers. Report stable/unstable counts,total outliers,sum of all medians,earliest highest stable batch and median or -1,0. SE requires statistics.median and math.abs."
    },
    "variables": {
      "zh": "n批數、a_(i,j)第i批第j次測量、M_i中位數、C_i離群筆數、R穩定數、O離群總數、S中位數和。",
      "en": "n,a_(i,j),M_i median,C_i outliers,R stable,O total outliers,S median sum."
    },
    "definition": {
      "zh": "M_i=排序後第3項；C_i=Σ_{j=1..5}[abs(a_(i,j)−M_i)>8]；R=Σ[C_i=0]，O=ΣC_i，S=ΣM_i；最佳為C_i=0時最大M_i，平手最小i。",
      "en": "M_i median,C_i=count(abs(a-M_i)>8); R=count C_i=0,O=sum C_i,S=sum M_i; earliest stable max."
    },
    "input": {
      "zh": "n，接n組五整數；1≤n≤100，−1000≤a_(i,j)≤1000。",
      "en": "n then five values per batch; n1..100,values ±1000."
    },
    "output": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "outputFields": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、1、2、-10、1、0。",
      "en": "Example 1 gives 2, 1, 2, -10, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "每批先求中位數，再逐筆比較。",
      "en": "Compute median before checking all readings."
    },
    "starter": "use statistics\nuse math\n# Your code\n",
    "solution": "use statistics\nuse math\nread n:Int\nstable = 0\noutliers = 0\ntotal = 0\nbest_id = -1\nbest = -1000000\nfor i in 1..n\n    read a[5]:Int\n    med = int (statistics.median a)\n    total += med\n    count = 0\n    for x in a\n        diff = math.abs (x - med)\n        if diff > 8\n            count += 1\n    outliers += count\n    if count == 0\n        stable += 1\n        if med > best\n            best = med\n            best_id = i\nif best_id == -1\n    best = 0\nsay stable\nsay n - stable\nsay outliers\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "3 0 0 0 8 8 -10 -10 -10 -10 -10 0 0 0 9 9",
        "output": "2\n1\n2\n-10\n1\n0"
      },
      {
        "input": "1 -1000 -1000 -1000 -1000 -1000",
        "output": "1\n0\n0\n-1000\n1\n-1000"
      },
      {
        "input": "1 -1000 -1000 0 1000 1000",
        "output": "0\n1\n4\n0\n-1\n0"
      },
      {
        "input": "100 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "100\n0\n0\n100000\n1\n1000"
      },
      {
        "input": "15 -274 -278 -264 -275 -282 -9 -4 3 -6 -25 -726 -757 -728 -718 -739 447 451 444 438 432 300 320 319 311 302 129 130 139 145 166 327 324 329 337 349 227 227 242 233 252 677 698 698 694 698 -690 -682 -703 -684 -711 -605 -627 -609 -630 -620 448 454 441 444 456 460 453 445 464 468 935 940 935 944 919 767 759 740 758 740",
        "output": "1\n14\n28\n2436\n12\n448"
      },
      {
        "input": "16 -568 -529 -534 -529 -531 -469 -461 -449 -456 -466 -517 -523 -517 -540 -548 -779 -766 -781 -757 -768 -888 -887 -905 -888 -889 425 436 429 430 417 313 318 318 309 321 -708 -702 -703 -692 -695 716 717 710 731 715 739 752 722 748 721 -868 -875 -881 -904 -885 839 814 835 820 842 -192 -197 -194 -195 -208 -565 -573 -549 -578 -542 -504 -514 -515 -526 -494 -739 -729 -733 -725 -703",
        "output": "0\n16\n29\n-3720\n-1\n0"
      },
      {
        "input": "78 795 784 794 797 774 -358 -395 -387 -370 -371 168 186 178 165 191 -435 -443 -437 -429 -429 679 682 702 681 678 -132 -134 -160 -128 -162 -337 -353 -373 -366 -349 -649 -652 -633 -646 -648 366 353 382 355 369 -614 -623 -632 -596 -604 -181 -200 -186 -203 -211 -373 -374 -358 -360 -391 736 761 734 755 753 -685 -690 -715 -701 -720 581 563 582 579 568 -222 -261 -224 -253 -246 -255 -270 -247 -274 -251 -375 -390 -372 -354 -370 -864 -845 -842 -847 -855 525 513 520 539 519 -625 -648 -638 -650 -624 144 150 173 137 145 37 41 34 39 31 74 53 64 65 77 961 947 951 955 934 267 281 281 267 265 254 229 248 225 233 647 661 635 667 668 -782 -786 -770 -778 -791 -267 -250 -247 -284 -283 -217 -209 -208 -227 -222 -122 -112 -127 -108 -114 469 491 473 458 496 -828 -832 -817 -827 -819 531 518 520 499 493 -905 -905 -902 -875 -892 151 131 117 142 137 -633 -597 -620 -628 -633 -495 -499 -492 -498 -508 -398 -407 -416 -396 -399 -647 -664 -673 -666 -661 145 124 142 153 123 306 313 277 295 279 860 887 881 862 857 -910 -896 -896 -911 -907 -236 -271 -257 -261 -267 437 437 455 465 433 -839 -837 -829 -851 -854 816 833 806 802 827 -864 -893 -892 -903 -897 268 256 284 256 283 335 352 368 368 346 964 956 935 936 950 -85 -74 -79 -58 -70 -311 -283 -282 -302 -281 728 732 726 712 728 -415 -393 -386 -410 -409 -751 -754 -719 -753 -722 -546 -555 -547 -530 -556 -872 -876 -862 -852 -857 193 191 200 207 206 390 410 425 407 426 -827 -854 -825 -837 -854 280 256 258 262 270 257 265 252 245 268 610 608 616 612 613 101 81 81 104 104 -426 -421 -442 -425 -452 97 107 123 96 136 295 304 296 269 291 590 562 560 582 570 -123 -130 -149 -158 -159 819 816 798 812 803 -772 -810 -811 -811 -776 106 108 103 102 95 701 700 687 698 715 -378 -384 -418 -387 -398 -51 -85 -80 -56 -78",
        "output": "4\n74\n173\n-3361\n66\n612"
      },
      {
        "input": "92 659 665 658 641 657 -635 -606 -623 -616 -629 568 564 549 568 576 -764 -762 -775 -764 -779 30 9 17 4 29 505 521 525 517 529 573 562 582 578 574 -575 -603 -600 -572 -595 529 506 535 506 535 -218 -207 -216 -227 -232 -855 -862 -845 -860 -845 -304 -305 -287 -294 -279 -621 -617 -589 -586 -606 -578 -563 -552 -575 -567 -565 -562 -572 -570 -600 -144 -150 -137 -143 -157 -561 -553 -568 -562 -557 -356 -354 -342 -339 -367 912 908 901 917 926 648 631 638 637 646 -516 -489 -488 -514 -509 771 774 793 763 770 850 847 814 848 824 111 83 122 109 111 881 889 887 899 873 -598 -613 -594 -615 -592 930 930 922 905 907 339 357 345 339 332 635 638 632 667 659 -262 -240 -264 -263 -259 -910 -932 -930 -901 -918 419 393 396 401 396 262 272 264 264 267 935 912 909 945 925 249 238 210 241 238 -296 -318 -317 -329 -315 352 327 348 321 346 -942 -945 -956 -933 -940 691 700 700 706 692 190 196 209 194 204 -546 -547 -570 -579 -566 -61 -67 -80 -69 -75 161 181 179 165 168 -378 -397 -377 -390 -380 34 14 14 14 11 919 938 951 937 949 -651 -634 -644 -620 -621 942 937 940 937 912 -468 -472 -477 -451 -465 738 721 722 745 723 159 164 136 139 139 629 645 646 612 615 882 897 881 888 890 408 392 384 406 402 569 547 568 568 556 902 923 922 898 906 -796 -806 -799 -791 -787 -619 -611 -584 -608 -608 302 290 273 280 268 62 37 33 45 63 -877 -868 -883 -867 -860 -622 -653 -659 -650 -653 -505 -521 -498 -499 -507 280 290 306 277 304 -245 -272 -265 -255 -266 -855 -830 -826 -828 -844 376 375 360 353 388 -851 -832 -824 -816 -833 691 691 689 674 709 598 593 588 619 589 894 879 905 917 898 202 208 234 210 225 -258 -225 -238 -234 -254 373 383 373 396 379 491 496 475 479 506 -509 -537 -519 -530 -513 362 370 347 370 371 -815 -836 -808 -806 -820 809 826 811 824 805 598 578 580 585 584 55 40 44 49 71 -292 -306 -314 -320 -288 114 90 120 90 102 -652 -656 -654 -649 -649 809 837 823 836 824 -701 -701 -692 -718 -718 -361 -349 -359 -346 -324 -893 -897 -866 -884 -892 -564 -572 -570 -584 -580 -876 -864 -860 -861 -862 -361 -328 -354 -335 -330 -816 -807 -819 -836 -800",
        "output": "3\n89\n182\n1073\n33\n264"
      },
      {
        "input": "36 -753 -761 -761 -757 -756 -487 -491 -472 -461 -496 -276 -257 -280 -260 -244 -121 -121 -150 -117 -129 448 452 431 453 440 472 487 463 467 462 -275 -285 -306 -275 -279 -431 -466 -468 -463 -450 316 312 315 297 286 -748 -720 -712 -739 -750 -333 -305 -323 -309 -335 -584 -573 -567 -584 -584 315 349 312 312 326 -81 -87 -96 -113 -85 142 137 147 152 138 804 794 812 803 799 780 804 804 812 802 212 210 208 243 218 74 82 79 66 78 161 139 148 161 171 486 480 500 491 483 -16 -50 -24 -52 -40 -619 -643 -651 -634 -633 117 119 112 112 132 -524 -537 -517 -519 -515 -862 -878 -852 -878 -876 -143 -166 -150 -175 -145 -699 -730 -721 -728 -727 133 119 113 124 100 -152 -149 -162 -151 -160 -516 -527 -518 -548 -550 -559 -533 -568 -557 -556 179 146 151 155 175 -479 -488 -493 -460 -481 -672 -673 -673 -667 -670 -440 -443 -421 -414 -442",
        "output": "2\n34\n68\n-5256\n35\n-672"
      },
      {
        "input": "51 138 118 139 152 116 916 925 930 904 895 703 709 679 704 684 -249 -256 -241 -241 -271 523 514 500 528 505 -161 -158 -165 -184 -157 -170 -149 -138 -152 -134 -374 -403 -379 -395 -406 52 46 33 56 35 818 822 814 823 817 350 345 323 336 339 427 409 414 423 394 -705 -727 -720 -723 -714 313 313 327 306 331 814 811 808 834 808 -683 -706 -711 -708 -715 -509 -522 -535 -504 -506 948 940 950 940 932 348 346 354 351 334 -26 0 12 2 -14 70 62 54 82 56 -10 -5 -12 20 -15 590 583 594 579 604 846 859 843 862 838 -490 -475 -489 -462 -453 -545 -541 -541 -550 -532 336 326 363 328 352 511 547 541 525 523 -679 -705 -691 -681 -677 -890 -914 -907 -916 -913 691 712 694 680 677 750 741 734 729 736 761 765 772 763 765 368 391 381 365 396 -676 -665 -646 -649 -654 10 10 17 9 1 596 589 588 572 585 772 773 764 776 783 -757 -744 -726 -750 -749 560 575 542 569 565 -410 -408 -420 -420 -423 -804 -801 -786 -809 -785 -767 -746 -768 -769 -778 77 70 89 91 56 518 537 524 514 506 -192 -209 -194 -206 -225 603 628 603 630 611 -212 -234 -229 -214 -228 45 40 48 47 18 -9 -32 -5 -29 -21 -808 -793 -802 -773 -791",
        "output": "2\n49\n104\n4268\n10\n818"
      },
      {
        "input": "49 -148 -178 -147 -140 -140 -350 -320 -331 -341 -342 735 749 743 726 760 468 477 467 443 450 -109 -139 -145 -142 -128 -715 -715 -698 -722 -734 -102 -106 -120 -119 -98 -245 -245 -244 -264 -251 272 262 256 275 277 901 897 896 922 890 -235 -206 -227 -239 -230 541 549 580 546 567 -684 -683 -687 -706 -721 -139 -131 -125 -140 -128 -18 6 -7 -8 -1 -327 -337 -338 -324 -303 503 501 518 498 486 448 428 447 441 422 -37 -47 -61 -27 -30 955 946 957 954 949 420 442 434 429 431 67 55 48 53 62 758 758 759 746 740 -556 -571 -559 -581 -591 -443 -462 -455 -430 -463 -891 -863 -874 -870 -897 -757 -773 -782 -772 -785 116 149 151 131 147 -269 -284 -273 -281 -266 646 614 627 629 624 -307 -341 -335 -317 -319 61 68 88 56 51 556 562 562 565 550 -543 -560 -558 -531 -561 -901 -912 -910 -886 -888 329 344 314 324 337 80 81 56 78 79 -548 -548 -551 -551 -534 -212 -185 -195 -213 -186 41 22 38 36 42 -464 -451 -447 -467 -457 938 938 937 922 916 721 716 728 716 716 577 559 575 596 575 -732 -723 -734 -735 -744 572 578 585 564 592 -564 -575 -595 -579 -559 247 251 260 268 232 718 712 719 715 697",
        "output": "1\n48\n99\n1338\n20\n954"
      },
      {
        "input": "4 -588 -601 -573 -576 -595 -584 -569 -554 -584 -593 -882 -916 -912 -897 -912 -371 -392 -363 -398 -403",
        "output": "0\n4\n11\n-2476\n-1\n0"
      },
      {
        "input": "91 -53 -57 -49 -62 -52 -36 -45 -56 -50 -27 -879 -883 -896 -863 -860 902 930 931 907 928 -406 -422 -435 -415 -441 -771 -798 -798 -770 -801 -427 -435 -427 -421 -414 -687 -702 -691 -721 -709 -787 -800 -800 -818 -810 -721 -699 -717 -716 -701 334 358 327 328 359 -278 -272 -276 -284 -285 -330 -349 -338 -317 -337 -331 -345 -323 -306 -332 -293 -327 -329 -316 -306 549 544 534 533 524 853 871 846 870 843 -848 -835 -843 -844 -836 -633 -628 -617 -605 -609 266 289 278 275 288 -581 -559 -581 -561 -586 -750 -732 -756 -734 -749 -118 -106 -86 -118 -89 364 350 365 381 387 -684 -699 -678 -695 -707 -777 -747 -759 -749 -759 -587 -584 -585 -601 -600 -192 -204 -182 -171 -200 109 88 101 80 90 352 339 328 340 327 -128 -134 -143 -119 -145 -643 -662 -664 -640 -647 -396 -394 -401 -376 -394 -228 -214 -217 -222 -229 460 471 458 482 461 936 928 933 959 925 615 636 607 641 622 177 168 162 147 163 51 50 59 38 55 107 112 140 130 135 247 244 257 261 248 -639 -634 -634 -635 -649 -152 -143 -153 -141 -123 -822 -814 -831 -799 -821 166 151 153 157 165 64 59 45 51 35 -310 -335 -329 -333 -320 681 677 688 705 675 -921 -924 -911 -913 -933 37 56 45 37 56 505 506 470 482 498 153 136 135 147 147 524 518 547 532 527 160 182 176 161 198 -487 -461 -478 -467 -460 -855 -867 -865 -879 -874 792 800 807 822 801 660 642 671 667 680 716 743 728 717 731 856 833 830 831 838 17 52 21 19 36 -828 -832 -834 -829 -841 -458 -450 -466 -475 -467 684 690 691 710 724 -737 -737 -768 -765 -765 616 616 617 634 614 712 746 727 715 739 -151 -154 -161 -162 -143 804 812 820 809 805 413 424 412 398 416 -628 -617 -625 -618 -624 373 374 384 344 363 766 771 762 743 763 135 161 134 137 154 -841 -842 -829 -841 -839 -587 -612 -611 -613 -614 585 611 577 575 613 133 109 112 137 119 -254 -262 -260 -266 -246 45 43 51 24 19 67 69 73 81 64 -866 -871 -894 -869 -864 -349 -326 -356 -342 -324 808 792 796 772 797 -915 -923 -897 -897 -927 315 319 314 314 317 486 456 477 465 451 -650 -622 -620 -629 -640 -109 -106 -95 -90 -92 -714 -714 -713 -751 -749 508 470 498 483 476",
        "output": "5\n86\n189\n-5866\n86\n315"
      },
      {
        "input": "88 293 273 281 276 291 192 209 212 217 205 704 688 718 696 686 804 805 805 788 810 534 529 535 530 552 591 594 622 618 593 -369 -360 -335 -342 -337 -699 -698 -727 -711 -688 151 149 136 144 173 -325 -299 -311 -305 -323 927 907 900 903 923 -289 -281 -287 -290 -283 -773 -776 -787 -769 -764 -387 -371 -355 -354 -359 821 807 822 793 820 920 895 905 895 888 901 917 919 913 922 -299 -291 -274 -309 -293 178 174 201 205 208 367 390 395 362 376 266 247 270 257 236 860 829 847 856 863 455 441 469 448 466 -120 -91 -125 -99 -111 308 306 306 310 296 100 71 94 95 93 579 593 594 596 613 319 353 353 332 339 -634 -662 -665 -650 -653 -321 -299 -310 -330 -324 -602 -571 -567 -575 -567 -600 -590 -586 -575 -584 365 366 371 377 359 436 421 439 414 408 -893 -920 -903 -905 -888 -405 -416 -403 -394 -410 427 437 436 457 438 198 218 196 223 199 35 41 54 41 58 355 368 385 359 372 -268 -270 -254 -245 -264 866 903 869 894 881 -787 -762 -789 -756 -788 -109 -109 -128 -136 -145 174 157 175 179 177 500 492 491 506 514 -680 -661 -662 -673 -679 708 685 707 687 725 -505 -470 -503 -480 -467 65 70 47 75 57 430 453 429 445 447 941 952 922 951 929 71 70 94 95 68 -25 -39 -31 -27 -10 360 328 328 343 347 560 558 561 595 583 -271 -298 -287 -266 -286 -326 -337 -308 -306 -341 352 312 350 323 345 -763 -768 -761 -774 -740 -960 -957 -926 -943 -948 426 404 426 406 410 612 601 634 641 635 -313 -340 -333 -335 -353 398 387 398 386 390 -690 -688 -712 -711 -700 -344 -362 -348 -343 -345 453 440 454 454 434 -522 -505 -513 -500 -497 825 791 790 815 795 -527 -538 -513 -521 -514 -532 -524 -498 -519 -499 459 446 453 424 438 636 630 640 637 619 -589 -589 -566 -585 -552 765 729 731 744 755 628 661 624 656 640 -844 -827 -828 -820 -821 587 589 576 592 595 583 582 610 589 604 179 178 183 160 168 819 820 844 827 830 934 930 912 948 924 -633 -639 -622 -647 -640 394 388 385 405 379 219 204 212 196 194 691 721 692 684 709 -525 -507 -511 -523 -516",
        "output": "2\n86\n190\n9908\n65\n390"
      },
      {
        "input": "45 -547 -561 -542 -535 -540 -484 -512 -507 -481 -485 -704 -691 -692 -717 -699 150 137 153 155 130 -394 -371 -380 -402 -379 -675 -683 -684 -663 -658 -13 25 9 25 4 -877 -878 -860 -878 -884 883 893 894 870 860 401 416 393 393 394 709 685 709 672 709 -398 -422 -406 -410 -413 873 904 903 892 909 74 79 51 52 58 872 877 892 897 885 7 22 8 30 22 -652 -627 -623 -629 -645 -758 -751 -747 -770 -777 179 150 173 181 160 615 619 593 597 610 -167 -172 -152 -150 -154 -322 -332 -315 -311 -321 92 83 96 99 62 -260 -261 -255 -256 -255 -294 -328 -326 -297 -312 44 63 30 34 30 202 197 175 200 172 -37 -48 -43 -42 -35 -23 -28 -36 -31 -20 -751 -728 -765 -751 -733 787 820 797 820 817 32 30 26 26 25 445 443 420 449 450 143 129 135 125 131 -340 -332 -318 -318 -319 335 342 345 348 315 -528 -530 -550 -526 -522 -672 -666 -676 -693 -665 877 869 870 852 861 5 -6 -12 -29 -25 -399 -401 -381 -401 -405 438 449 451 444 443 63 67 58 65 74 731 726 731 718 729 -515 -530 -507 -519 -511",
        "output": "5\n40\n77\n-780\n42\n444"
      },
      {
        "input": "74 813 779 782 805 798 529 544 537 529 545 -281 -294 -295 -293 -273 116 118 135 117 115 899 891 875 905 892 -80 -105 -102 -79 -92 -576 -567 -573 -572 -562 910 924 897 904 896 -17 8 -1 2 -22 897 929 914 914 925 -647 -645 -680 -652 -649 -896 -907 -919 -911 -906 63 68 55 63 58 -918 -892 -893 -912 -903 392 422 416 404 384 -633 -649 -654 -634 -655 -238 -254 -261 -249 -244 80 88 76 90 93 -158 -183 -168 -170 -155 -940 -915 -917 -903 -930 -168 -201 -161 -165 -189 338 318 340 337 313 -667 -640 -634 -649 -664 -383 -392 -409 -376 -371 -459 -471 -453 -477 -474 -867 -865 -875 -874 -871 686 685 694 664 694 856 840 858 846 839 111 97 76 88 79 107 79 80 83 74 257 259 253 268 265 -526 -520 -514 -521 -528 244 249 224 244 238 419 382 408 396 387 278 263 251 243 257 836 820 819 823 819 268 259 258 239 268 557 554 586 574 586 2 -5 -1 -8 -14 877 893 891 881 890 341 351 363 349 374 202 202 221 228 239 -906 -907 -912 -935 -908 -187 -189 -180 -175 -181 -86 -92 -78 -54 -79 375 350 350 384 352 -474 -477 -477 -508 -472 66 60 50 40 57 520 504 514 515 506 -257 -255 -238 -239 -242 -897 -928 -905 -915 -903 566 583 575 580 577 859 841 849 843 846 829 829 816 853 846 906 904 902 895 911 758 796 784 776 787 202 225 218 195 224 -562 -574 -558 -553 -565 -908 -920 -902 -907 -917 216 205 192 229 193 650 662 677 676 648 -723 -701 -723 -717 -711 603 606 635 605 624 -345 -369 -373 -341 -361 -190 -185 -188 -209 -197 333 354 369 359 350 221 216 228 245 213 -557 -585 -574 -577 -556 712 732 709 713 716 42 36 54 65 50 507 508 534 508 528 -271 -281 -274 -278 -282 382 368 367 392 395 590 584 584 582 573",
        "output": "6\n68\n146\n5541\n2\n537"
      },
      {
        "input": "18 228 203 238 230 211 -203 -215 -204 -217 -184 -859 -881 -862 -878 -861 712 708 687 711 692 788 787 783 795 790 601 584 583 610 618 256 267 261 261 278 884 895 880 863 878 -880 -903 -901 -887 -881 122 108 119 102 131 -374 -381 -403 -401 -380 -104 -95 -85 -90 -107 -578 -573 -589 -578 -602 64 58 54 42 39 31 40 29 4 6 -634 -660 -652 -672 -648 352 365 358 352 374 147 175 172 141 166",
        "output": "1\n17\n41\n533\n5\n788"
      },
      {
        "input": "13 916 897 926 900 908 -287 -302 -320 -301 -313 475 476 482 468 502 959 943 920 940 934 -222 -210 -210 -219 -232 -213 -206 -238 -207 -201 940 962 940 959 957 116 127 125 117 121 -256 -252 -268 -280 -278 827 789 796 810 813 923 930 926 934 927 17 41 8 35 17 -34 -14 -13 -30 -23",
        "output": "2\n11\n27\n4137\n11\n927"
      },
      {
        "input": "2 -28 -49 -46 -57 -32 134 128 145 113 144",
        "output": "0\n2\n6\n88\n-1\n0"
      },
      {
        "input": "96 57 59 41 53 46 536 537 558 524 545 -62 -36 -59 -70 -40 -556 -577 -541 -567 -545 -98 -118 -103 -93 -106 -403 -394 -414 -401 -400 -87 -111 -101 -98 -109 438 427 445 430 429 342 340 322 351 328 463 475 482 475 468 18 4 -2 -9 -11 763 780 776 786 774 344 330 335 345 337 615 621 625 607 618 -715 -715 -720 -730 -719 -163 -171 -171 -181 -154 -57 -53 -61 -40 -56 -706 -691 -721 -691 -720 -735 -719 -738 -739 -745 928 938 931 911 924 866 860 864 830 852 25 26 36 39 49 -325 -339 -320 -312 -349 820 791 801 829 800 831 821 821 808 834 -342 -357 -357 -335 -340 -164 -156 -133 -159 -166 343 349 313 322 321 -532 -511 -512 -538 -521 -825 -815 -822 -845 -844 802 778 782 796 779 138 135 129 132 122 108 132 132 123 127 120 118 96 113 120 -71 -97 -101 -81 -86 767 751 766 766 777 -460 -427 -438 -461 -431 -768 -766 -767 -764 -737 -359 -352 -369 -365 -374 165 171 177 181 164 -20 -23 -59 -56 -45 -628 -618 -617 -641 -640 -168 -162 -165 -157 -163 -312 -287 -313 -323 -305 493 509 516 516 504 587 553 583 554 590 -81 -76 -103 -95 -77 -844 -822 -822 -824 -847 847 857 841 854 826 495 477 514 511 482 -888 -912 -886 -902 -907 -897 -870 -868 -898 -885 69 70 40 38 41 -748 -784 -769 -748 -777 -394 -412 -417 -427 -397 611 608 624 599 603 549 555 561 553 569 841 856 863 842 854 -767 -772 -772 -758 -766 -577 -570 -591 -564 -560 -5 2 -10 -4 -11 -595 -583 -596 -601 -585 -926 -920 -913 -919 -924 -377 -383 -399 -398 -381 -377 -392 -386 -381 -399 381 390 406 391 390 757 786 753 785 759 369 334 371 370 366 -636 -621 -631 -623 -638 -139 -141 -168 -154 -148 -826 -845 -838 -821 -817 -794 -809 -777 -797 -806 891 887 913 889 923 -61 -57 -65 -59 -71 -207 -200 -198 -205 -200 -288 -272 -273 -303 -268 753 760 735 740 759 400 398 402 380 380 -554 -578 -579 -579 -553 -731 -733 -721 -743 -722 -408 -400 -400 -417 -402 -291 -310 -317 -291 -285 -118 -130 -114 -134 -118 763 762 767 801 777 -131 -112 -131 -121 -131 745 761 734 736 766 956 943 941 931 933 705 689 692 715 708 -699 -697 -711 -723 -708 316 328 316 318 340 619 631 608 602 615 74 102 104 69 94 467 461 477 475 473 -540 -514 -543 -537 -547 305 328 339 318 334 -39 -49 -65 -67 -50",
        "output": "5\n91\n196\n-103\n13\n337"
      },
      {
        "input": "27 -672 -640 -668 -675 -653 -328 -329 -311 -330 -328 -223 -212 -190 -193 -202 -778 -769 -740 -770 -750 -755 -755 -759 -772 -751 361 359 375 369 349 -895 -926 -888 -907 -903 560 585 555 553 551 57 56 61 83 78 488 502 511 490 505 -194 -232 -212 -196 -229 -342 -341 -350 -347 -352 621 639 606 637 641 854 828 866 831 844 -392 -387 -391 -394 -426 299 310 332 313 303 -764 -759 -761 -737 -744 707 689 674 705 703 -767 -736 -746 -769 -756 -72 -81 -79 -71 -71 704 712 712 725 713 169 161 162 144 140 527 540 553 533 521 -256 -220 -241 -248 -234 66 66 89 56 82 559 576 581 586 566 -826 -843 -826 -833 -865",
        "output": "1\n26\n58\n-1216\n12\n-347"
      },
      {
        "input": "96 259 221 256 257 233 -787 -802 -782 -807 -791 839 835 862 845 852 203 184 205 207 194 -931 -930 -937 -903 -935 -779 -798 -795 -792 -802 900 916 919 914 923 -240 -246 -234 -207 -209 354 374 371 360 381 290 302 304 286 284 385 363 385 383 394 -269 -274 -274 -246 -280 -851 -848 -841 -866 -838 189 209 182 213 182 -18 8 8 -8 9 690 700 689 693 710 305 331 306 334 306 -839 -859 -868 -842 -863 -835 -845 -840 -865 -840 511 521 542 525 509 -567 -576 -580 -593 -591 334 327 342 320 342 514 538 508 517 498 286 287 302 300 289 627 652 630 623 635 26 35 46 57 45 -922 -936 -924 -920 -899 -106 -96 -95 -129 -128 -688 -689 -687 -681 -669 -82 -112 -105 -109 -109 764 748 780 770 742 302 273 304 272 268 -892 -894 -905 -892 -896 -68 -100 -98 -98 -88 -322 -339 -335 -331 -345 649 654 632 650 635 647 646 649 663 647 239 264 253 276 276 919 957 922 918 926 628 594 622 618 595 -155 -148 -158 -143 -149 -547 -546 -547 -561 -550 194 196 212 217 227 -626 -641 -630 -610 -621 -761 -750 -748 -734 -734 506 530 518 541 544 -88 -69 -86 -69 -68 -639 -647 -631 -621 -647 -774 -781 -750 -759 -777 11 -1 17 16 10 -920 -935 -949 -921 -940 -253 -277 -287 -267 -275 316 311 297 297 282 620 630 607 602 613 927 947 960 933 921 -132 -148 -109 -111 -113 -481 -482 -517 -500 -496 -387 -418 -395 -405 -399 719 720 740 748 755 558 551 571 561 560 31 17 10 21 37 886 884 869 887 882 -250 -258 -257 -257 -243 469 446 471 452 452 -562 -569 -549 -547 -539 522 520 516 528 538 801 795 818 810 817 -108 -98 -104 -107 -121 891 911 886 891 887 879 878 859 882 859 22 -1 18 6 5 -344 -361 -375 -344 -347 744 732 743 741 740 447 445 457 459 456 -407 -384 -393 -393 -405 -719 -692 -691 -718 -717 -514 -493 -521 -519 -513 -593 -596 -574 -575 -585 328 346 352 341 316 -31 2 -5 -15 -28 -657 -619 -652 -649 -632 852 832 820 853 832 -277 -271 -287 -272 -271 -76 -72 -78 -76 -79 499 524 511 511 516 -81 -90 -66 -79 -99 91 103 91 107 98 -663 -671 -685 -686 -674 -867 -840 -852 -850 -842 143 144 141 105 112 642 638 621 611 639 332 316 319 336 340 420 425 446 429 437 678 681 658 657 659 207 216 199 189 196 950 937 954 946 941",
        "output": "1\n95\n196\n4456\n84\n-76"
      },
      {
        "input": "36 -744 -752 -742 -766 -766 -734 -743 -769 -757 -758 -52 -32 -64 -69 -64 -588 -585 -614 -614 -609 -165 -155 -129 -131 -165 -763 -768 -774 -768 -767 -231 -223 -231 -191 -212 616 596 610 603 588 -386 -415 -399 -412 -376 249 261 234 247 233 -389 -411 -409 -393 -402 328 317 320 296 311 -173 -176 -150 -156 -150 490 525 519 491 525 -308 -305 -316 -306 -316 -403 -398 -379 -400 -377 760 769 752 761 758 -280 -271 -274 -285 -270 -265 -279 -249 -284 -278 -143 -148 -150 -162 -169 675 669 667 687 688 581 566 573 589 592 368 382 389 404 385 -362 -340 -353 -372 -352 -349 -360 -373 -365 -357 432 411 440 425 422 365 362 378 391 358 540 557 549 547 539 -692 -715 -693 -721 -709 -784 -807 -817 -794 -818 766 781 768 770 742 250 228 226 222 221 180 149 153 174 183 266 250 282 273 283 419 420 412 413 433 621 635 644 644 641",
        "output": "2\n34\n76\n3\n15\n-308"
      },
      {
        "input": "93 -868 -901 -876 -900 -906 -212 -203 -207 -194 -210 870 879 908 903 908 288 259 254 271 255 731 736 725 718 734 511 529 524 535 513 356 366 369 362 371 -51 -55 -58 -37 -24 228 219 190 214 202 -29 -9 -22 -19 -16 -533 -559 -537 -550 -557 504 506 504 490 487 -492 -485 -483 -483 -472 -15 -23 -35 -21 -33 -109 -120 -119 -102 -114 -524 -495 -525 -505 -522 157 174 177 174 143 910 926 923 944 947 -708 -743 -738 -719 -734 873 869 853 874 872 -239 -228 -231 -239 -248 -623 -624 -642 -645 -654 284 267 282 257 296 827 815 816 843 830 585 610 614 608 581 -710 -705 -699 -692 -718 -315 -296 -313 -283 -294 417 406 383 395 390 292 286 261 278 269 938 912 914 928 926 724 727 732 731 747 -822 -854 -847 -835 -823 335 360 333 340 346 -480 -478 -498 -480 -489 -80 -77 -80 -108 -88 -914 -913 -916 -890 -880 530 530 502 517 507 -327 -331 -343 -335 -334 734 718 731 731 722 78 60 59 76 77 -673 -666 -676 -652 -653 -238 -256 -218 -218 -249 -103 -102 -95 -77 -77 601 588 575 602 603 131 139 135 154 141 -398 -358 -375 -385 -383 96 112 85 118 113 -106 -81 -117 -120 -89 -949 -965 -944 -940 -964 -40 -44 -27 -57 -35 308 326 310 331 306 700 696 685 688 690 127 126 142 151 137 141 152 169 140 166 309 289 307 300 315 400 382 386 387 386 686 709 695 698 684 848 843 828 854 841 -692 -697 -676 -701 -675 -538 -544 -541 -550 -575 471 470 475 460 466 564 562 564 562 600 309 292 300 279 293 226 255 226 258 248 -818 -799 -824 -797 -808 799 827 815 816 831 57 73 68 43 53 142 149 160 159 159 869 868 873 889 863 866 881 875 872 853 -929 -906 -908 -900 -935 416 427 437 416 430 -877 -898 -870 -862 -864 -150 -153 -177 -179 -154 115 117 105 111 134 -620 -600 -597 -631 -610 -85 -94 -102 -110 -118 -157 -159 -171 -169 -178 498 486 500 491 482 335 326 326 332 303 445 472 467 454 483 542 546 538 526 533 542 538 560 545 553 538 543 529 539 542 354 333 341 346 337 -708 -718 -709 -711 -736 423 430 434 462 437 -735 -740 -738 -732 -721 -772 -786 -788 -796 -774 -478 -472 -448 -456 -471 -480 -501 -503 -479 -491 865 845 868 846 878 -617 -611 -636 -641 -607",
        "output": "0\n93\n204\n5720\n-1\n0"
      },
      {
        "input": "32 -855 -852 -830 -849 -815 -809 -835 -815 -811 -833 -169 -160 -162 -165 -151 -519 -526 -544 -546 -533 -792 -769 -781 -786 -804 -569 -602 -588 -599 -568 -628 -599 -592 -608 -616 586 600 592 581 580 -442 -454 -421 -439 -441 -386 -396 -393 -395 -373 645 624 632 645 636 479 503 481 495 471 751 749 721 721 738 -220 -218 -239 -231 -219 660 661 664 660 664 3 -2 -10 -21 -12 895 912 891 878 903 841 829 807 838 845 669 677 672 646 645 -264 -249 -263 -259 -259 -406 -381 -394 -367 -405 -90 -78 -83 -60 -75 707 739 736 726 737 913 918 928 914 935 439 416 420 416 452 168 193 173 168 185 -522 -506 -532 -526 -525 -427 -419 -425 -409 -419 -569 -574 -600 -583 -571 -69 -61 -91 -73 -89 -207 -237 -238 -213 -212 -29 -55 -26 -41 -28",
        "output": "1\n31\n67\n-218\n15\n661"
      },
      {
        "input": "17 -408 -415 -421 -409 -419 651 678 674 665 660 160 175 140 180 150 709 686 696 690 676 131 118 122 128 103 662 659 655 670 680 -230 -227 -205 -215 -230 -748 -727 -744 -745 -744 -15 -13 -24 -19 -13 90 80 93 107 97 -548 -537 -566 -554 -542 822 824 839 848 826 214 207 215 214 197 199 198 220 188 204 -758 -784 -751 -785 -776 814 842 836 843 809 -87 -69 -92 -60 -67",
        "output": "1\n16\n33\n1673\n1\n-415"
      },
      {
        "input": "5 384 376 357 378 373 236 224 228 206 207 415 422 416 406 411 226 238 249 252 231 -353 -351 -345 -353 -359",
        "output": "1\n4\n8\n900\n5\n-353"
      },
      {
        "input": "45 305 301 307 271 305 -402 -419 -436 -437 -408 296 306 291 330 316 723 705 708 721 698 -485 -504 -480 -483 -478 -116 -109 -120 -110 -109 -603 -622 -625 -599 -614 -568 -584 -563 -585 -569 936 921 912 902 925 -727 -736 -721 -740 -727 -289 -309 -286 -311 -320 -351 -336 -348 -346 -354 597 618 612 591 612 71 44 32 54 43 557 563 542 541 564 456 476 472 462 475 -145 -128 -143 -145 -116 -366 -349 -345 -351 -335 106 100 117 113 125 270 273 274 303 303 761 795 791 781 781 -514 -511 -508 -538 -519 -919 -928 -931 -930 -932 243 262 235 249 240 -44 -28 -51 -47 -39 86 74 104 71 85 -748 -732 -715 -716 -708 864 883 886 895 891 404 399 430 419 407 957 946 960 933 926 -547 -537 -561 -546 -567 -297 -334 -315 -328 -305 323 313 304 328 339 -356 -381 -367 -371 -351 -169 -171 -158 -176 -173 876 903 877 895 894 71 82 69 74 93 951 921 928 930 940 356 385 377 355 362 480 480 483 483 445 507 509 500 505 523 -498 -476 -499 -489 -471 -449 -443 -462 -448 -468 602 618 587 586 592 -906 -889 -902 -909 -890",
        "output": "0\n45\n100\n2307\n-1\n0"
      },
      {
        "input": "65 574 564 574 566 567 22 21 5 14 19 396 388 414 399 393 902 897 895 875 883 608 584 584 574 601 -582 -608 -585 -584 -587 -842 -840 -836 -862 -860 664 642 671 672 662 -90 -81 -80 -85 -64 -185 -160 -169 -170 -183 -839 -866 -855 -865 -864 392 388 420 398 420 841 815 812 815 822 64 55 69 54 75 -396 -390 -422 -404 -405 513 508 518 513 528 605 624 614 618 612 531 534 513 528 520 414 428 425 417 438 -948 -929 -954 -950 -923 -434 -465 -435 -468 -458 824 851 840 832 820 887 889 858 860 861 805 799 800 832 829 -770 -753 -751 -763 -760 452 442 431 446 434 860 854 858 870 849 803 783 786 798 815 817 810 807 830 840 -221 -214 -235 -214 -242 152 147 147 138 152 -63 -79 -62 -69 -47 -474 -466 -439 -467 -456 -959 -965 -939 -957 -966 -438 -444 -434 -429 -423 -473 -465 -443 -477 -453 -481 -486 -483 -491 -481 623 622 633 628 659 947 934 917 925 935 217 223 200 186 194 314 318 338 302 303 -941 -924 -918 -904 -916 -807 -781 -797 -773 -778 -271 -250 -258 -285 -287 573 586 569 584 570 464 464 477 459 479 -468 -492 -501 -501 -493 -459 -480 -446 -479 -475 -942 -944 -933 -919 -941 771 776 803 796 780 -611 -634 -640 -618 -638 526 508 512 516 506 -239 -247 -239 -243 -240 -948 -955 -943 -938 -928 -518 -537 -512 -528 -534 -18 16 3 22 -1 -3 -6 -2 -6 12 -656 -660 -665 -678 -673 478 468 471 472 471 408 421 404 416 435 -569 -593 -594 -582 -576 -62 -39 -50 -58 -69 -14 -5 -22 -4 -13 -760 -740 -742 -764 -744 -764 -772 -790 -797 -783",
        "output": "4\n61\n126\n62\n1\n567"
      },
      {
        "input": "50 -691 -720 -716 -725 -720 -134 -157 -152 -144 -156 29 58 51 62 39 -789 -799 -791 -801 -789 -26 -24 -9 -29 -18 -90 -83 -62 -60 -83 719 729 725 747 717 -828 -807 -793 -800 -796 -8 -30 -30 -47 -37 -595 -593 -600 -609 -590 -508 -491 -495 -517 -485 -672 -664 -673 -648 -643 54 55 52 40 54 619 611 615 613 602 39 73 73 69 62 517 498 490 492 489 -877 -888 -891 -881 -878 -952 -922 -921 -943 -922 -192 -188 -218 -214 -182 -500 -469 -484 -487 -501 -847 -842 -854 -827 -837 421 441 431 440 458 591 590 593 606 611 5 20 25 5 25 -261 -278 -264 -256 -257 -333 -312 -327 -321 -321 114 119 149 137 145 -164 -180 -149 -158 -146 564 579 600 587 592 457 451 452 440 446 -249 -271 -253 -271 -284 -9 -20 -30 -15 -40 66 79 62 63 58 -230 -254 -259 -259 -226 -635 -629 -633 -627 -606 -102 -118 -117 -113 -95 -346 -333 -338 -330 -349 -222 -221 -200 -203 -225 669 661 670 681 654 -733 -742 -742 -733 -721 -839 -827 -824 -852 -820 -776 -754 -757 -745 -742 -259 -260 -254 -255 -253 -406 -401 -408 -403 -417 -726 -754 -730 -727 -739 810 777 812 795 811 621 624 637 604 630 -692 -721 -721 -727 -689 -476 -458 -474 -441 -465 849 865 871 882 849",
        "output": "1\n49\n94\n-7892\n43\n-255"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 0 0 0 8 8 -10 -10 -10 -10 -10 0 0 0 9",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "statistics",
      "math"
    ],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-robust-measurement-2",
    "topic": "robust-measurement",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "電路電壓品質檢查",
      "en": "Voltage quality check"
    },
    "description": {
      "zh": "品質檢查員針對n批產品，每批收集五個電壓讀值的整數測量值。測量可能出現極端值，故使用中位數作代表：將五個值由小到大排列後的第三個值。原始資料可能含負值或重複值，不可直接把讀入順序的第三筆當中位數。\n\n以該批中位數M為基準，任一測量值與M的絕對差嚴格大於5時，該筆為離群值。完全沒有離群值的批次才算穩定。統計穩定批數、不穩定批數、全部批次離群值總筆數、所有中位數總和，以及穩定批次中中位數最大的批號及中位數。平手取最早，沒有穩定批次則編號−1、值0。\n\n恰好相差5不算離群。五筆完全相同時必定穩定，中位數本身不會是離群值。即使某批不穩定，其中位數仍須加進總和，離群值也須計入總數。選最佳時不可把負中位數排除。SE解法須使用statistics.median與math.abs。不同批次分別計算中位數，不能將全部測量資料混在一起排序。",
      "en": "Each batch has five signed readings. Median is the third sorted value. Outlier iff abs(reading-median)>5; stable iff zero outliers. Report stable/unstable counts,total outliers,sum of all medians,earliest highest stable batch and median or -1,0. SE requires statistics.median and math.abs."
    },
    "variables": {
      "zh": "n批數、a_(i,j)第i批第j次測量、M_i中位數、C_i離群筆數、R穩定數、O離群總數、S中位數和。",
      "en": "n,a_(i,j),M_i median,C_i outliers,R stable,O total outliers,S median sum."
    },
    "definition": {
      "zh": "M_i=排序後第3項；C_i=Σ_{j=1..5}[abs(a_(i,j)−M_i)>5]；R=Σ[C_i=0]，O=ΣC_i，S=ΣM_i；最佳為C_i=0時最大M_i，平手最小i。",
      "en": "M_i median,C_i=count(abs(a-M_i)>5); R=count C_i=0,O=sum C_i,S=sum M_i; earliest stable max."
    },
    "input": {
      "zh": "n，接n組五整數；1≤n≤100，−1000≤a_(i,j)≤1000。",
      "en": "n then five values per batch; n1..100,values ±1000."
    },
    "output": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "outputFields": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、1、2、-10、1、0。",
      "en": "Example 1 gives 2, 1, 2, -10, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "每批先求中位數，再逐筆比較。",
      "en": "Compute median before checking all readings."
    },
    "starter": "use statistics\nuse math\n# Your code\n",
    "solution": "use statistics\nuse math\nread n:Int\nstable = 0\noutliers = 0\ntotal = 0\nbest_id = -1\nbest = -1000000\nfor i in 1..n\n    read a[5]:Int\n    med = int (statistics.median a)\n    total += med\n    count = 0\n    for x in a\n        diff = math.abs (x - med)\n        if diff > 5\n            count += 1\n    outliers += count\n    if count == 0\n        stable += 1\n        if med > best\n            best = med\n            best_id = i\nif best_id == -1\n    best = 0\nsay stable\nsay n - stable\nsay outliers\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "3 0 0 0 5 5 -10 -10 -10 -10 -10 0 0 0 6 6",
        "output": "2\n1\n2\n-10\n1\n0"
      },
      {
        "input": "1 -1000 -1000 -1000 -1000 -1000",
        "output": "1\n0\n0\n-1000\n1\n-1000"
      },
      {
        "input": "1 -1000 -1000 0 1000 1000",
        "output": "0\n1\n4\n0\n-1\n0"
      },
      {
        "input": "100 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "100\n0\n0\n100000\n1\n1000"
      },
      {
        "input": "36 -459 -482 -479 -453 -476 479 473 484 489 455 363 338 343 370 338 943 938 939 929 921 -108 -103 -100 -119 -93 -514 -522 -530 -519 -524 -396 -395 -382 -396 -385 496 500 492 466 478 -632 -629 -646 -634 -622 231 236 229 258 235 438 424 443 413 443 548 586 555 556 575 -901 -917 -918 -910 -923 348 341 331 329 330 674 669 666 649 659 -269 -273 -247 -252 -257 415 409 398 406 408 -533 -544 -538 -546 -560 -205 -170 -198 -207 -197 12 -25 -13 -15 -10 -824 -813 -829 -834 -836 -111 -101 -86 -88 -116 780 776 784 772 777 -898 -905 -920 -914 -893 659 663 646 678 647 -87 -116 -99 -121 -93 -683 -667 -658 -675 -675 -689 -698 -717 -715 -696 768 736 741 763 762 296 323 301 332 295 -245 -237 -259 -269 -276 -500 -482 -507 -496 -505 -620 -595 -614 -601 -597 -927 -935 -943 -912 -944 578 583 591 573 593 76 93 105 79 82",
        "output": "0\n36\n98\n-1609\n-1\n0"
      },
      {
        "input": "99 -33 -19 -33 -1 4 788 785 799 783 770 417 417 436 439 423 936 919 938 925 909 830 850 837 858 827 -173 -174 -173 -205 -183 -515 -525 -518 -551 -518 501 492 495 495 518 275 251 239 263 274 897 871 875 908 901 584 564 572 558 591 157 118 145 129 156 649 637 637 655 641 -705 -702 -729 -711 -740 -861 -864 -838 -857 -856 -689 -664 -666 -666 -683 606 599 607 607 600 -57 -23 -61 -54 -39 514 544 546 513 538 394 397 421 385 420 921 899 927 913 919 816 815 835 846 815 -190 -177 -182 -204 -196 221 200 222 204 213 -693 -675 -695 -680 -679 269 258 271 258 263 305 282 316 301 312 735 733 727 703 721 196 214 210 229 219 -740 -742 -725 -728 -721 761 756 767 765 772 250 224 257 254 246 -759 -753 -748 -768 -753 929 943 939 942 942 -635 -636 -657 -634 -650 -830 -843 -865 -851 -827 -940 -932 -943 -949 -953 -363 -374 -370 -373 -367 796 797 768 788 791 851 830 847 827 853 -418 -432 -414 -408 -414 258 249 274 263 254 361 367 353 380 375 -46 -51 -33 -40 -55 -817 -809 -848 -826 -847 339 350 337 347 338 -619 -620 -604 -633 -622 -542 -526 -541 -519 -541 779 753 774 756 777 -118 -136 -116 -133 -102 -577 -568 -582 -566 -587 -404 -420 -420 -415 -396 904 897 903 892 923 -586 -604 -594 -608 -580 -182 -168 -167 -185 -177 609 602 608 585 602 450 435 448 460 444 302 307 310 312 295 326 317 316 320 343 269 265 271 264 288 -134 -167 -167 -163 -162 -134 -131 -133 -128 -134 162 167 163 180 185 -622 -629 -623 -600 -615 -321 -316 -323 -343 -356 906 915 916 923 919 798 811 777 793 782 -151 -146 -129 -122 -150 273 277 300 280 285 -674 -651 -668 -661 -660 -37 -64 -39 -57 -37 675 688 672 677 688 -505 -496 -521 -490 -515 -55 -84 -63 -51 -76 190 163 167 154 175 719 715 750 732 728 457 477 480 455 463 293 287 308 292 290 -292 -257 -273 -253 -268 -525 -505 -517 -505 -525 29 8 32 2 5 -204 -219 -195 -226 -203 -60 -90 -99 -98 -89 446 463 445 432 458 186 219 187 200 181 -682 -680 -677 -664 -647 229 255 238 227 250 -698 -702 -709 -684 -695 81 95 92 115 91 192 212 209 192 214 117 98 102 98 116 -71 -56 -68 -73 -62 -293 -294 -284 -261 -279 355 340 349 328 333 -840 -859 -853 -839 -866 185 193 192 185 191 -723 -716 -733 -703 -720 60 38 59 35 40 -476 -475 -495 -490 -502",
        "output": "1\n98\n264\n5505\n62\n-133"
      },
      {
        "input": "26 -300 -321 -328 -326 -302 578 591 573 562 574 -852 -827 -850 -832 -834 -155 -174 -166 -155 -147 -661 -695 -674 -661 -676 -821 -811 -815 -808 -814 -405 -383 -413 -407 -394 -612 -650 -641 -639 -619 -422 -407 -424 -425 -426 -500 -501 -489 -505 -485 145 153 133 165 158 -367 -393 -369 -393 -383 415 422 419 406 426 -228 -220 -226 -225 -207 110 125 136 130 125 846 832 869 830 838 776 764 763 772 794 838 832 854 839 856 390 398 416 403 398 203 196 214 227 227 889 891 876 894 888 -321 -308 -341 -316 -308 413 415 425 423 400 -909 -917 -903 -904 -917 211 211 221 203 227 464 488 489 493 490",
        "output": "0\n26\n67\n-263\n-1\n0"
      },
      {
        "input": "57 64 79 80 83 89 69 48 57 62 56 95 74 70 96 98 -867 -900 -876 -888 -893 3 23 14 -3 -1 -928 -913 -906 -905 -916 -239 -212 -225 -209 -237 -625 -645 -640 -628 -608 691 657 659 690 693 559 548 540 555 561 -553 -536 -560 -544 -572 554 562 563 542 579 -699 -697 -711 -712 -714 -880 -888 -888 -879 -881 -638 -659 -631 -648 -650 426 418 428 421 449 645 622 623 644 628 -192 -199 -212 -188 -201 -31 -54 -41 -38 -38 677 704 695 669 672 -31 -44 -34 -14 -32 -649 -633 -647 -636 -638 251 242 247 254 248 -876 -884 -888 -868 -863 521 532 507 546 520 -691 -690 -693 -680 -691 126 91 108 106 105 -393 -393 -408 -390 -392 101 86 91 95 109 -552 -539 -523 -533 -536 -50 -50 -57 -86 -57 -138 -136 -130 -156 -148 -238 -216 -245 -234 -208 236 260 251 240 274 264 298 299 303 303 506 486 506 504 505 147 152 159 161 141 -799 -789 -813 -791 -821 816 827 800 795 808 352 361 352 355 353 -2 -26 -1 -36 -27 -552 -542 -545 -557 -550 789 805 781 806 775 531 539 535 536 506 -511 -519 -504 -530 -530 887 893 922 912 896 673 705 688 668 706 -229 -225 -232 -240 -240 -629 -621 -626 -611 -602 659 680 669 679 650 -276 -279 -307 -281 -300 288 289 260 255 281 414 425 440 423 410 -754 -772 -785 -767 -771 19 14 31 27 -4 -166 -142 -143 -162 -152 -293 -280 -300 -297 -309",
        "output": "0\n57\n154\n-2116\n-1\n0"
      },
      {
        "input": "8 -913 -889 -917 -882 -890 471 448 472 435 436 -166 -171 -145 -134 -135 21 54 53 23 53 -904 -910 -928 -897 -900 125 113 96 122 88 626 637 650 652 637 791 786 820 823 824",
        "output": "0\n8\n25\n132\n-1\n0"
      },
      {
        "input": "41 -530 -518 -512 -520 -517 -498 -510 -504 -514 -491 -870 -870 -846 -851 -843 -383 -351 -369 -386 -381 -497 -508 -506 -509 -498 597 609 585 617 610 6 0 13 2 14 820 855 840 821 817 168 191 177 191 192 -723 -735 -728 -722 -731 -496 -470 -502 -472 -476 -767 -765 -771 -792 -789 -546 -575 -559 -571 -569 -287 -287 -288 -291 -266 -346 -340 -327 -337 -353 -331 -346 -333 -343 -324 -136 -129 -147 -151 -141 575 569 554 553 569 335 353 345 366 373 -615 -635 -648 -641 -612 239 234 244 215 229 -395 -391 -367 -386 -375 -723 -735 -719 -733 -751 941 936 953 950 927 -869 -873 -873 -900 -872 116 140 131 137 116 17 15 1 -18 -15 622 630 624 645 624 -47 -23 -24 -46 -35 152 153 162 145 153 -537 -532 -543 -525 -532 -499 -500 -506 -497 -498 -888 -896 -920 -898 -884 -50 -66 -50 -69 -46 -227 -257 -259 -230 -233 -756 -781 -752 -773 -779 73 43 45 64 47 323 336 323 340 330 114 108 114 136 121 -142 -149 -151 -139 -150 -60 -30 -53 -43 -51",
        "output": "0\n41\n112\n-7126\n-1\n0"
      },
      {
        "input": "71 493 507 515 528 529 -660 -665 -680 -658 -676 -448 -449 -461 -484 -474 247 246 244 266 250 -698 -716 -709 -690 -723 -26 -23 -30 -8 -33 -73 -68 -47 -85 -65 297 279 290 290 279 -551 -539 -533 -557 -561 -867 -853 -880 -855 -884 -272 -251 -270 -259 -264 583 573 580 600 594 -562 -591 -595 -582 -583 -411 -440 -413 -416 -432 -430 -409 -427 -436 -404 794 790 786 802 790 -665 -643 -647 -643 -651 -835 -864 -831 -839 -853 -852 -844 -836 -833 -848 -810 -814 -820 -841 -816 201 195 208 189 211 -333 -345 -363 -345 -355 280 270 263 248 255 -354 -360 -383 -368 -380 -408 -396 -410 -384 -397 -550 -570 -559 -575 -548 632 653 643 663 637 860 845 854 874 868 -61 -76 -64 -75 -94 -697 -676 -678 -697 -666 -431 -435 -461 -466 -470 634 640 618 627 633 -270 -261 -266 -273 -284 -339 -326 -356 -339 -364 -530 -523 -554 -527 -558 154 145 148 140 136 -634 -655 -654 -662 -634 220 247 234 246 249 -503 -502 -520 -517 -520 841 852 855 853 841 -893 -865 -873 -883 -863 -138 -152 -127 -136 -132 642 670 660 661 653 143 150 160 122 125 106 135 100 137 133 -179 -158 -181 -149 -169 522 502 516 504 486 744 738 729 720 739 -563 -542 -547 -566 -539 679 664 658 655 683 -709 -713 -720 -706 -691 671 670 677 664 677 -83 -84 -105 -99 -73 945 938 946 944 935 -908 -874 -880 -869 -872 -396 -395 -392 -389 -390 -736 -717 -729 -753 -753 834 815 825 811 830 232 225 255 251 262 -284 -277 -293 -294 -309 145 154 153 151 120 -521 -511 -500 -513 -498 -938 -915 -922 -946 -935 -405 -416 -402 -418 -401 556 551 591 563 555 269 273 282 295 269 -687 -689 -663 -667 -662 577 583 580 577 613 383 379 379 369 393 669 658 655 676 660 94 118 112 93 123",
        "output": "1\n70\n198\n-6195\n56\n-392"
      },
      {
        "input": "6 -17 -47 -13 -39 -27 -753 -769 -750 -738 -775 -785 -783 -787 -768 -763 850 848 873 847 855 601 590 619 598 603 834 813 805 822 828",
        "output": "0\n6\n16\n710\n-1\n0"
      },
      {
        "input": "17 -285 -259 -291 -279 -279 -411 -434 -430 -416 -428 515 521 497 528 526 198 164 170 167 172 916 912 900 926 892 26 45 40 43 49 113 140 115 122 118 -594 -618 -596 -613 -601 331 306 302 316 323 -663 -647 -639 -648 -659 -351 -370 -336 -353 -345 -257 -249 -253 -261 -248 -54 -41 -36 -39 -62 725 731 748 749 737 908 919 910 931 918 -240 -236 -228 -231 -238 -226 -214 -232 -237 -230",
        "output": "0\n17\n43\n668\n-1\n0"
      },
      {
        "input": "81 -797 -816 -808 -806 -811 194 170 183 158 181 347 341 364 370 364 -293 -310 -300 -281 -278 825 815 811 840 812 306 306 304 307 325 447 445 431 436 452 -749 -761 -752 -754 -748 128 132 95 128 99 -478 -492 -472 -502 -485 -150 -152 -164 -148 -169 -811 -824 -813 -795 -787 -305 -310 -293 -275 -275 -864 -844 -862 -881 -861 922 944 904 936 938 -841 -840 -829 -849 -831 -137 -153 -160 -135 -167 599 602 569 592 569 878 874 867 845 875 -51 -30 -52 -40 -58 -39 -45 -27 -32 -40 776 765 765 748 749 -415 -416 -400 -407 -389 -199 -223 -227 -191 -199 -314 -312 -311 -334 -349 716 730 739 741 724 -51 -21 -58 -28 -55 -683 -702 -703 -705 -675 151 175 155 170 161 360 351 379 372 375 480 490 497 515 511 -727 -720 -727 -724 -728 666 652 665 680 663 -487 -487 -484 -462 -457 -590 -593 -593 -586 -582 -385 -392 -368 -375 -375 -656 -680 -673 -644 -661 744 712 710 727 716 257 260 296 292 286 416 439 440 416 431 110 80 94 101 89 -266 -256 -250 -250 -255 -241 -233 -226 -235 -217 -831 -811 -816 -808 -824 338 344 319 348 308 -212 -211 -221 -232 -205 -709 -700 -688 -686 -700 769 740 771 761 773 -529 -522 -548 -548 -528 -733 -717 -709 -709 -705 -240 -210 -218 -218 -229 -928 -942 -912 -934 -927 -425 -435 -421 -418 -428 -195 -187 -187 -193 -177 -227 -222 -195 -191 -215 260 246 281 256 251 -289 -304 -296 -319 -298 628 630 657 642 667 398 403 392 374 404 -350 -350 -341 -360 -344 -416 -384 -394 -402 -394 -107 -117 -104 -96 -92 -217 -221 -235 -232 -213 802 796 810 827 834 -889 -856 -853 -878 -874 -531 -535 -533 -551 -550 540 568 558 547 559 -842 -854 -861 -852 -830 49 50 71 66 72 -807 -777 -787 -772 -789 -610 -596 -614 -605 -591 721 723 723 730 706 847 860 849 852 831 -892 -871 -869 -872 -893 350 317 313 349 315 -736 -724 -710 -727 -740 -146 -140 -132 -123 -131 160 139 141 160 159 -648 -646 -638 -644 -637 -334 -339 -321 -320 -322 -930 -941 -924 -933 -921",
        "output": "0\n81\n226\n-8880\n-1\n0"
      },
      {
        "input": "41 81 41 79 47 54 -223 -220 -217 -224 -219 -512 -507 -519 -491 -517 -227 -236 -245 -232 -242 -36 -30 -53 -34 -64 -959 -938 -929 -949 -950 -82 -76 -104 -110 -94 -142 -113 -129 -104 -142 -671 -670 -654 -673 -658 -920 -890 -911 -905 -887 153 128 120 140 149 758 751 749 759 785 -797 -791 -801 -777 -809 -795 -759 -797 -798 -781 -647 -649 -638 -652 -646 -372 -353 -345 -346 -334 -111 -116 -109 -79 -107 364 389 389 382 374 177 171 157 181 154 -634 -614 -645 -647 -627 745 742 755 738 757 402 422 396 408 403 -120 -81 -105 -120 -101 -58 -51 -55 -51 -67 -487 -476 -503 -477 -484 -761 -751 -768 -736 -752 220 225 198 222 232 871 883 876 849 858 16 3 4 41 33 -157 -167 -149 -136 -169 411 407 409 408 432 487 478 488 478 471 407 442 438 428 440 -282 -281 -301 -281 -269 681 656 692 666 695 803 800 793 817 795 -436 -458 -444 -443 -435 885 897 883 907 884 -180 -184 -212 -186 -189 323 319 308 284 308 536 531 532 536 527",
        "output": "2\n39\n111\n-1249\n41\n532"
      },
      {
        "input": "40 -937 -952 -955 -953 -933 -230 -219 -225 -229 -215 -638 -622 -626 -625 -629 -714 -708 -722 -712 -709 869 873 887 863 884 120 101 105 102 107 -141 -136 -149 -157 -160 436 418 447 444 430 436 426 422 444 416 -350 -346 -350 -337 -334 545 563 548 563 546 26 33 21 43 45 -649 -669 -661 -663 -648 147 154 121 133 115 751 776 756 770 744 -426 -420 -429 -425 -427 -282 -317 -294 -308 -313 -1 9 2 2 25 -760 -763 -737 -767 -742 -667 -685 -692 -695 -697 -939 -957 -939 -940 -950 -77 -65 -56 -73 -79 -844 -807 -823 -808 -830 -50 -60 -39 -41 -35 589 559 575 563 578 432 445 418 435 428 -506 -534 -502 -516 -521 378 390 395 410 408 318 333 310 311 333 -119 -119 -126 -137 -99 309 294 282 280 285 -625 -631 -605 -618 -629 -722 -730 -718 -697 -727 775 788 770 798 759 -38 -63 -41 -44 -74 712 714 696 701 723 884 874 904 898 886 -240 -224 -237 -231 -233 -389 -381 -379 -372 -384 -221 -240 -257 -228 -231",
        "output": "0\n40\n106\n-2915\n-1\n0"
      },
      {
        "input": "9 -106 -112 -135 -105 -132 50 32 55 38 47 585 589 618 601 590 -221 -211 -214 -223 -222 -652 -664 -658 -644 -662 -42 -77 -54 -60 -59 -897 -887 -888 -900 -902 784 799 791 805 807 938 908 903 936 925",
        "output": "0\n9\n26\n414\n-1\n0"
      },
      {
        "input": "85 537 551 538 539 571 160 183 189 181 154 809 815 816 808 780 63 54 70 78 48 -13 -5 10 21 18 570 564 552 543 567 909 878 885 879 909 -355 -357 -353 -357 -355 838 831 837 831 835 -84 -76 -103 -83 -91 -77 -83 -65 -61 -72 208 192 210 185 200 892 932 925 892 915 766 758 760 760 761 -479 -457 -463 -470 -477 -1 8 19 28 11 -164 -163 -179 -150 -176 841 815 827 814 842 442 445 478 450 455 -895 -894 -914 -914 -910 -897 -909 -891 -917 -920 -287 -305 -272 -306 -305 809 798 795 817 782 -655 -638 -645 -657 -674 351 389 362 374 384 -409 -424 -406 -444 -410 509 515 505 509 506 307 317 309 328 305 -853 -863 -843 -855 -883 -20 -12 -33 -3 -9 737 705 738 708 719 106 108 113 112 136 -847 -849 -876 -855 -876 717 741 740 713 725 424 402 393 391 388 367 362 369 390 387 759 758 759 778 777 -651 -661 -657 -645 -644 202 176 192 178 207 -248 -237 -242 -255 -233 380 405 418 411 380 438 446 456 446 441 -900 -875 -893 -899 -912 567 569 556 574 552 -226 -224 -204 -190 -213 -385 -406 -401 -410 -410 -694 -729 -711 -693 -723 -848 -854 -842 -864 -863 199 228 208 213 223 -516 -542 -511 -508 -517 -524 -506 -503 -515 -519 304 297 281 299 300 269 272 251 272 261 -679 -682 -677 -713 -698 -211 -195 -200 -191 -213 -413 -397 -404 -386 -397 719 701 720 735 720 226 210 210 240 236 756 785 789 769 769 -181 -212 -212 -203 -182 -831 -831 -841 -830 -832 567 563 533 558 565 -460 -469 -460 -468 -459 602 623 625 600 619 300 298 298 304 284 853 858 846 841 874 -953 -965 -956 -956 -935 684 701 685 679 681 246 226 212 234 241 -772 -785 -788 -771 -785 390 414 396 397 401 -171 -157 -182 -188 -181 -615 -609 -638 -618 -638 854 838 854 846 858 742 719 732 728 739 443 422 452 435 423 24 29 12 1 -6 914 906 882 905 907 185 191 191 205 177 397 371 363 395 402 -94 -95 -87 -91 -84 -247 -242 -247 -269 -254 -868 -859 -890 -872 -865 -661 -672 -670 -676 -687 -549 -536 -542 -548 -514",
        "output": "2\n83\n233\n4599\n9\n835"
      },
      {
        "input": "74 -169 -144 -153 -153 -131 -457 -484 -476 -490 -458 567 573 590 601 571 944 956 919 931 955 -560 -539 -566 -566 -566 -189 -183 -179 -159 -167 -534 -534 -519 -519 -535 -295 -295 -299 -266 -279 -675 -660 -679 -654 -680 790 827 791 790 807 -82 -58 -63 -68 -58 162 149 159 147 124 -123 -127 -94 -94 -124 -751 -751 -777 -760 -770 -168 -207 -170 -171 -190 696 689 693 688 699 793 808 819 816 818 -599 -588 -614 -597 -617 -638 -641 -624 -648 -624 795 769 790 777 784 -181 -192 -195 -196 -211 284 298 299 301 310 -668 -666 -677 -650 -648 -887 -886 -886 -910 -913 -449 -435 -443 -447 -442 -799 -769 -774 -795 -762 683 699 718 692 691 758 753 753 748 759 516 502 514 501 504 66 85 68 83 54 -617 -603 -623 -610 -590 852 850 866 866 870 893 909 895 877 908 -17 -31 -42 -16 -40 920 941 926 913 919 -434 -459 -444 -444 -448 -434 -407 -438 -428 -442 85 93 99 83 93 -89 -114 -103 -108 -111 -776 -771 -736 -752 -748 806 838 836 839 824 -517 -523 -509 -507 -496 663 677 675 671 669 -855 -836 -836 -855 -854 469 478 490 470 460 -52 -58 -33 -60 -42 448 461 478 485 484 -489 -497 -472 -476 -476 -327 -332 -333 -336 -340 -189 -194 -174 -163 -156 -297 -304 -298 -313 -324 302 324 291 293 288 192 172 180 212 195 -78 -86 -88 -66 -72 -572 -577 -559 -569 -566 153 143 148 147 146 40 32 2 23 31 -454 -448 -452 -433 -449 300 310 302 323 329 -115 -99 -130 -130 -112 -254 -261 -272 -255 -276 235 250 236 238 240 863 842 861 870 873 -715 -686 -692 -714 -695 317 350 336 316 338 586 602 611 595 611 -413 -420 -400 -401 -402 -866 -871 -858 -865 -865 507 498 492 477 479 132 131 117 128 129 664 660 677 689 683 -64 -49 -66 -73 -71 -453 -471 -484 -470 -470 665 656 673 667 677",
        "output": "0\n74\n197\n24\n-1\n0"
      },
      {
        "input": "21 193 178 209 184 190 -479 -495 -501 -482 -485 387 408 395 416 420 -645 -657 -658 -655 -666 138 125 122 144 141 113 107 86 116 87 589 614 602 592 589 172 164 200 166 190 150 159 132 143 130 -754 -761 -752 -739 -726 -746 -743 -747 -757 -776 -586 -567 -571 -565 -562 -435 -442 -435 -426 -451 400 409 415 391 389 706 732 725 732 701 -794 -811 -816 -787 -801 -564 -567 -553 -531 -545 564 554 579 576 590 -146 -164 -159 -175 -178 -350 -386 -364 -365 -359 -805 -799 -832 -796 -807",
        "output": "0\n21\n65\n-2879\n-1\n0"
      },
      {
        "input": "64 -904 -895 -893 -915 -901 68 88 64 70 57 11 49 28 24 18 -542 -518 -520 -558 -558 362 360 381 362 362 689 712 710 711 720 -58 -82 -71 -77 -72 -712 -735 -711 -711 -713 436 426 432 420 421 471 450 474 464 446 -834 -829 -828 -862 -852 925 944 933 921 937 -429 -424 -415 -425 -403 629 644 660 646 649 -456 -467 -455 -439 -443 -74 -81 -90 -101 -78 -264 -262 -263 -255 -270 732 718 725 724 737 453 429 427 455 430 292 279 281 297 281 898 879 876 872 893 253 259 274 276 267 910 944 919 929 927 46 22 53 37 18 663 649 666 655 662 85 52 81 46 53 212 229 231 230 199 -618 -644 -610 -626 -611 300 296 309 283 301 -808 -813 -801 -832 -828 480 464 487 471 464 666 642 643 646 665 7 11 33 21 25 317 322 323 309 305 -515 -505 -501 -534 -502 842 804 814 837 808 -505 -481 -487 -510 -495 -198 -170 -168 -187 -181 -23 -18 -30 -3 -7 -647 -644 -663 -649 -666 -543 -561 -556 -532 -547 37 42 61 47 41 566 572 543 545 565 421 420 458 429 421 -314 -322 -319 -315 -315 246 260 250 270 251 -351 -371 -352 -360 -357 612 621 619 603 596 -363 -365 -348 -363 -343 -322 -313 -314 -334 -318 -809 -807 -788 -789 -815 626 606 630 617 622 50 50 81 65 75 -486 -509 -512 -481 -514 -544 -549 -545 -546 -554 36 22 18 31 17 -673 -681 -673 -699 -688 412 385 392 395 391 244 220 213 247 240 39 11 28 36 32 -393 -393 -398 -425 -408 247 253 269 264 261 -297 -307 -292 -281 -272 -698 -706 -712 -686 -708",
        "output": "0\n64\n168\n816\n-1\n0"
      },
      {
        "input": "55 -488 -472 -466 -481 -467 -646 -634 -636 -631 -639 -180 -189 -176 -176 -204 -953 -935 -966 -939 -945 135 146 141 137 138 -837 -832 -861 -861 -848 -527 -510 -534 -512 -512 386 375 356 384 355 381 389 370 389 383 -322 -309 -314 -347 -336 -939 -918 -933 -925 -912 -285 -279 -287 -294 -273 -204 -173 -175 -190 -169 -166 -177 -152 -155 -143 -510 -531 -527 -520 -510 -922 -938 -953 -932 -934 -150 -168 -170 -138 -163 -368 -390 -372 -375 -376 385 357 383 386 355 782 764 766 765 780 828 806 837 806 824 -805 -791 -773 -799 -798 631 649 638 629 635 930 923 917 902 933 906 894 899 922 907 -925 -932 -924 -916 -903 950 948 932 948 952 -809 -799 -793 -808 -808 79 89 65 75 77 -812 -797 -801 -783 -812 341 329 337 306 311 -439 -435 -420 -436 -451 -786 -770 -785 -798 -773 82 94 89 72 72 553 541 539 563 545 -837 -828 -831 -849 -848 -561 -534 -548 -550 -552 -143 -149 -152 -140 -155 503 510 483 498 493 267 266 272 252 263 303 304 292 291 298 -213 -227 -205 -236 -229 692 707 696 686 706 -778 -780 -772 -775 -759 680 659 668 688 659 -706 -692 -702 -701 -688 -665 -683 -690 -678 -676 -900 -873 -887 -912 -894 -63 -50 -89 -88 -52 39 19 49 20 39 -554 -553 -564 -565 -565 -683 -717 -688 -688 -707 392 380 362 370 360 92 90 103 86 85 -797 -782 -801 -805 -803",
        "output": "0\n55\n150\n-8687\n-1\n0"
      },
      {
        "input": "92 594 614 608 605 613 651 672 681 688 661 914 910 904 905 914 525 524 531 523 510 -254 -248 -243 -264 -259 -99 -76 -87 -104 -84 395 431 414 427 403 737 712 729 724 721 570 550 549 561 545 -799 -794 -784 -802 -778 473 485 481 493 502 -150 -164 -168 -162 -189 -364 -359 -369 -364 -348 -286 -297 -291 -289 -298 651 634 631 634 631 -945 -950 -925 -919 -932 -411 -406 -373 -396 -384 545 518 530 528 514 -919 -927 -916 -909 -912 168 154 159 156 139 -201 -218 -200 -216 -211 -894 -891 -859 -866 -879 -561 -568 -550 -550 -571 809 823 829 845 827 331 316 334 328 332 -408 -381 -406 -411 -384 337 342 325 336 333 119 133 98 95 131 123 136 119 106 119 -718 -722 -718 -695 -717 420 420 408 437 429 173 167 148 140 147 -453 -448 -469 -456 -448 -727 -708 -708 -708 -702 -343 -353 -348 -329 -320 285 303 285 287 318 388 396 387 409 410 850 865 836 871 871 -943 -921 -931 -947 -921 -50 -58 -50 -81 -86 -415 -382 -381 -404 -390 428 408 394 416 393 503 514 513 500 509 194 229 207 220 211 890 873 895 899 896 277 298 302 309 299 -703 -741 -733 -709 -741 -829 -833 -817 -838 -823 316 326 317 323 319 -624 -598 -603 -623 -594 -809 -785 -797 -805 -805 -441 -421 -438 -412 -419 -885 -872 -850 -865 -869 541 555 542 538 548 903 935 899 931 923 776 775 761 793 766 -655 -654 -647 -664 -631 -484 -472 -479 -465 -482 312 322 322 305 319 93 74 83 89 94 -259 -241 -255 -235 -231 432 409 435 404 423 -16 -12 0 3 7 -701 -688 -698 -719 -692 441 415 444 419 443 -480 -449 -441 -469 -451 -553 -558 -537 -569 -562 660 653 647 657 649 12 -21 -19 3 -23 606 630 603 629 628 51 31 56 44 27 795 827 831 795 823 626 619 646 616 632 -449 -450 -462 -467 -463 -358 -381 -371 -368 -348 -176 -206 -203 -186 -192 -218 -211 -223 -227 -231 -222 -233 -222 -247 -220 -112 -102 -93 -115 -119 -514 -511 -537 -517 -500 -556 -567 -553 -557 -577 68 47 69 79 74 -154 -150 -125 -122 -151 -224 -200 -205 -212 -217 170 191 180 193 187 -798 -774 -798 -784 -777 -774 -771 -766 -766 -778 -809 -822 -820 -834 -817 203 231 208 195 194 149 152 159 173 189 -102 -70 -99 -101 -82 -312 -310 -326 -317 -304",
        "output": "0\n92\n243\n-3416\n-1\n0"
      },
      {
        "input": "10 -913 -915 -917 -931 -911 -393 -414 -421 -420 -399 898 915 884 905 903 -24 -13 -15 -43 -29 312 340 321 319 342 -396 -369 -384 -362 -375 -316 -346 -336 -323 -332 -451 -456 -466 -436 -459 -921 -912 -915 -900 -904 -447 -451 -424 -450 -442",
        "output": "0\n10\n26\n-2651\n-1\n0"
      },
      {
        "input": "31 345 364 330 358 351 210 190 206 202 207 -132 -151 -165 -166 -149 824 796 833 825 797 -661 -692 -682 -692 -689 502 498 482 477 503 826 837 824 829 837 -730 -737 -709 -705 -736 -495 -502 -496 -531 -528 -394 -367 -370 -365 -367 -24 -19 -25 -42 -21 134 110 133 116 137 -742 -755 -749 -723 -754 324 304 319 312 326 888 916 898 899 924 -786 -791 -797 -787 -808 809 783 790 809 790 527 526 536 555 543 -797 -802 -827 -789 -805 553 564 586 589 582 770 793 797 790 779 650 643 655 646 637 416 424 411 431 414 -783 -790 -797 -793 -783 -17 -55 -21 -17 -27 -856 -854 -859 -860 -852 635 633 641 620 626 63 67 33 35 60 606 606 624 628 621 686 677 679 680 699 -905 -913 -875 -901 -875",
        "output": "1\n30\n78\n2440\n26\n-856"
      },
      {
        "input": "69 -75 -93 -66 -96 -59 -959 -940 -943 -927 -940 470 472 502 501 487 -292 -306 -330 -328 -293 -419 -409 -417 -385 -415 483 476 470 474 478 -208 -210 -235 -216 -247 -571 -549 -561 -563 -564 -451 -430 -451 -443 -433 300 296 264 276 297 311 340 338 308 330 -159 -170 -166 -151 -162 -513 -519 -529 -523 -518 857 844 850 867 875 696 690 706 712 698 -215 -236 -213 -229 -207 378 340 343 359 339 253 257 278 241 269 216 221 217 244 218 -942 -928 -953 -948 -941 328 320 305 321 336 691 677 672 711 680 -484 -489 -493 -482 -475 -277 -308 -296 -286 -289 661 691 699 676 664 -158 -174 -170 -183 -173 947 929 937 920 936 554 543 560 565 537 -681 -700 -708 -709 -681 139 132 132 151 131 440 433 424 411 429 474 496 494 481 467 -575 -572 -558 -553 -553 -850 -839 -821 -829 -831 579 592 599 603 603 466 471 472 473 469 -514 -538 -503 -533 -532 -552 -540 -548 -546 -517 148 122 119 132 116 -222 -201 -207 -201 -218 -334 -341 -340 -346 -320 -927 -902 -914 -941 -921 -772 -801 -791 -802 -796 217 215 246 243 225 872 885 868 876 880 445 444 455 450 454 -501 -500 -520 -531 -528 -916 -927 -936 -923 -913 487 478 484 480 469 -542 -512 -535 -534 -523 669 665 657 667 675 724 710 745 747 727 -197 -209 -185 -216 -184 65 63 49 46 56 153 140 151 144 171 -571 -602 -565 -576 -575 -678 -677 -649 -677 -656 515 516 535 539 537 -471 -485 -478 -491 -503 -26 -50 -40 -36 -20 364 359 364 387 375 -615 -622 -654 -615 -649 848 840 824 845 861 559 540 549 545 564 -175 -152 -164 -143 -174 201 187 198 201 216 662 647 669 653 679 845 847 814 813 818 718 747 721 711 720",
        "output": "1\n68\n195\n1783\n36\n471"
      },
      {
        "input": "64 -481 -467 -447 -450 -471 446 454 461 462 446 -437 -448 -422 -418 -453 474 451 483 448 455 782 775 785 777 784 964 938 951 954 949 71 40 48 41 37 -893 -885 -912 -878 -874 -81 -69 -81 -54 -60 -269 -281 -279 -259 -243 -205 -192 -214 -189 -223 623 602 599 620 614 -831 -822 -838 -817 -840 933 966 935 952 941 581 570 598 577 589 -269 -252 -281 -271 -289 -453 -471 -469 -446 -471 -497 -519 -522 -494 -493 305 321 334 331 297 9 3 10 17 -7 508 498 480 506 491 419 433 419 432 433 838 876 852 841 847 785 808 802 785 786 929 915 898 902 909 692 718 689 696 695 -751 -768 -762 -773 -763 887 880 892 866 882 -814 -806 -835 -810 -835 637 632 642 654 623 789 779 773 788 790 395 412 407 420 422 234 269 252 252 252 -166 -142 -145 -149 -159 -193 -199 -195 -182 -190 -111 -129 -141 -126 -116 59 29 63 57 50 760 747 767 746 764 51 36 45 57 33 -616 -635 -640 -629 -641 -591 -622 -598 -595 -606 -577 -587 -576 -575 -604 -544 -559 -539 -549 -526 638 647 642 625 634 -712 -733 -722 -716 -729 -896 -879 -881 -893 -885 -445 -434 -453 -428 -454 927 950 951 924 935 -179 -178 -169 -190 -175 414 414 413 416 391 914 922 899 909 909 420 423 428 415 416 845 824 841 847 837 572 558 572 551 546 -144 -131 -126 -130 -128 53 54 34 63 56 141 162 164 171 147 -317 -309 -299 -321 -315 348 387 351 353 350 -242 -231 -245 -241 -224 88 76 52 89 90 -610 -630 -611 -609 -621 -692 -679 -697 -707 -670 -291 -315 -324 -317 -296",
        "output": "0\n64\n176\n5186\n-1\n0"
      },
      {
        "input": "88 704 668 681 671 698 717 726 716 732 736 -17 -33 -25 -28 -16 -498 -497 -493 -491 -495 -174 -142 -148 -163 -156 -525 -532 -543 -523 -556 -225 -200 -226 -224 -188 -350 -330 -363 -335 -363 -219 -195 -207 -219 -197 -693 -720 -726 -693 -707 -538 -528 -534 -546 -552 -86 -93 -108 -103 -97 149 175 180 187 152 -827 -823 -806 -796 -802 198 203 203 198 198 254 245 253 258 238 -902 -898 -903 -914 -893 -321 -303 -308 -319 -334 -308 -318 -315 -320 -329 -441 -443 -432 -435 -452 -449 -460 -439 -443 -427 532 523 544 551 541 514 523 514 530 517 338 314 324 327 342 -818 -799 -794 -828 -792 -419 -408 -422 -433 -435 242 243 250 225 224 -637 -652 -670 -642 -643 -218 -239 -224 -224 -213 -193 -193 -210 -174 -196 -939 -930 -938 -909 -946 -756 -754 -744 -746 -779 583 603 606 576 592 404 379 409 394 407 -959 -944 -938 -958 -937 -373 -381 -393 -355 -365 -893 -866 -877 -866 -868 -968 -928 -954 -928 -950 -374 -395 -392 -390 -390 253 263 250 262 246 -451 -460 -452 -456 -476 609 611 581 610 615 307 312 317 308 320 -627 -621 -644 -632 -631 133 95 111 120 128 819 800 800 800 826 -160 -155 -180 -157 -190 713 688 706 703 716 544 545 546 551 556 133 135 153 136 138 -317 -304 -310 -322 -335 -587 -553 -581 -560 -560 617 602 610 591 597 761 728 737 756 763 476 489 504 507 511 -580 -592 -588 -570 -592 -313 -287 -305 -307 -316 369 359 354 359 374 -379 -349 -346 -360 -341 -36 -31 -31 -62 -35 383 388 386 386 404 469 477 483 492 465 655 624 636 639 659 482 493 484 492 466 40 66 34 48 36 932 949 961 932 945 -496 -512 -500 -515 -503 -169 -185 -174 -151 -153 -118 -130 -142 -108 -131 -260 -280 -253 -271 -257 416 403 407 409 424 523 518 525 524 520 -434 -456 -451 -458 -432 573 596 580 594 602 246 256 245 277 243 -460 -471 -470 -445 -473 245 240 252 238 238 -715 -697 -725 -721 -723 -618 -616 -613 -610 -635 -905 -931 -916 -916 -910 71 55 66 71 56 -88 -86 -58 -80 -59 -630 -664 -659 -668 -645 921 914 916 910 925 789 801 819 818 791 -167 -161 -163 -166 -173 -887 -888 -884 -895 -864 278 248 282 273 281",
        "output": "3\n85\n227\n-6085\n72\n523"
      },
      {
        "input": "73 -289 -287 -272 -286 -279 -463 -485 -476 -487 -465 -331 -301 -311 -325 -298 289 295 274 289 307 -794 -821 -792 -801 -791 354 348 358 358 351 185 197 161 163 164 -349 -355 -342 -355 -358 11 -5 -3 0 19 -819 -800 -809 -823 -793 -147 -163 -137 -138 -163 322 314 299 308 293 -332 -357 -355 -331 -348 -69 -87 -65 -71 -75 -637 -638 -658 -657 -676 425 425 441 428 451 -125 -104 -125 -104 -86 -81 -113 -106 -101 -92 -467 -500 -476 -476 -471 -114 -100 -106 -135 -117 -138 -131 -148 -136 -145 274 283 287 284 273 92 92 71 86 61 254 268 290 289 293 -166 -170 -171 -164 -158 -456 -463 -478 -449 -447 684 688 679 717 681 -652 -674 -662 -647 -646 865 860 845 863 843 -485 -486 -488 -475 -475 -217 -236 -232 -222 -219 -793 -807 -811 -819 -793 889 892 887 900 907 233 212 211 201 220 -42 -21 -51 -37 -56 31 45 28 31 58 -250 -276 -259 -285 -261 785 785 768 789 783 480 477 487 499 502 -562 -574 -586 -580 -556 230 247 237 241 233 701 698 710 688 689 -850 -839 -849 -864 -858 -593 -608 -588 -578 -613 -910 -892 -902 -910 -892 680 656 693 657 673 -516 -493 -504 -498 -502 -493 -488 -505 -496 -484 -562 -584 -575 -569 -576 -548 -530 -517 -536 -533 -513 -476 -484 -509 -505 640 643 669 660 666 341 340 362 345 351 -681 -686 -703 -671 -709 -357 -354 -337 -327 -340 -649 -636 -644 -637 -646 -16 -9 -10 -11 3 17 5 9 19 3 6 -33 3 -30 -20 -451 -460 -459 -475 -458 -711 -712 -742 -730 -718 -396 -372 -384 -369 -373 188 170 185 177 202 238 251 262 245 240 -363 -332 -330 -362 -343 185 158 193 188 161 -14 18 -5 18 -10 631 635 616 619 648 -931 -934 -933 -964 -967 492 503 509 519 481 405 409 409 407 390 -881 -848 -878 -872 -847 -85 -83 -59 -92 -83",
        "output": "0\n73\n201\n-8362\n-1\n0"
      },
      {
        "input": "94 -496 -500 -504 -506 -501 776 776 788 771 761 -168 -160 -161 -173 -137 -574 -571 -555 -542 -536 -573 -562 -576 -587 -579 140 156 149 159 167 193 161 195 174 191 -771 -742 -752 -772 -742 47 70 50 81 59 -430 -414 -443 -435 -448 188 184 200 170 181 292 308 319 311 296 -598 -611 -608 -580 -590 647 662 629 655 648 -568 -600 -587 -566 -589 -895 -889 -882 -908 -890 -822 -840 -825 -820 -818 -54 -62 -58 -67 -85 389 391 380 386 356 816 798 813 792 819 923 922 924 902 918 877 870 864 861 866 709 707 721 739 728 455 439 437 460 437 145 155 150 155 155 92 70 81 85 86 -798 -807 -793 -816 -819 658 658 664 670 669 -304 -304 -270 -293 -287 -352 -338 -323 -322 -339 449 467 434 470 437 -276 -296 -267 -279 -281 674 634 638 638 674 490 467 477 463 498 -217 -247 -234 -225 -211 851 828 825 849 840 424 421 445 427 423 698 710 722 731 733 145 175 155 166 154 -193 -206 -233 -208 -208 772 741 744 756 768 -287 -321 -322 -298 -323 -294 -331 -294 -329 -298 429 437 458 458 458 695 664 692 677 700 50 66 85 84 63 100 81 104 76 87 317 329 292 299 293 102 101 113 108 110 -72 -80 -67 -68 -60 640 642 629 620 638 -468 -493 -488 -477 -492 730 768 749 760 765 -930 -925 -938 -913 -906 762 763 739 737 735 -752 -729 -741 -735 -734 276 294 279 264 276 -755 -749 -723 -723 -727 430 427 439 463 426 -368 -349 -380 -377 -346 -897 -888 -889 -884 -881 797 799 769 774 801 -900 -904 -885 -910 -911 -469 -442 -454 -443 -450 -448 -452 -468 -464 -467 938 930 923 914 923 591 591 575 594 586 176 170 151 172 155 -431 -434 -453 -446 -439 -84 -104 -121 -112 -95 -620 -629 -630 -647 -640 143 174 154 169 180 -604 -611 -592 -631 -624 911 928 901 894 905 940 942 966 931 948 -206 -229 -234 -219 -214 872 888 861 897 884 914 930 900 923 933 -778 -757 -778 -778 -757 -91 -89 -94 -120 -114 592 583 598 596 597 34 34 24 29 47 -593 -555 -565 -570 -565 -689 -705 -713 -698 -693 214 178 197 206 174 -315 -332 -321 -316 -331 -546 -559 -557 -540 -554 -857 -842 -864 -850 -863 73 41 74 65 75 -167 -137 -144 -143 -141 -654 -632 -643 -643 -646 411 381 415 398 406 -377 -398 -392 -375 -373 483 486 486 472 466",
        "output": "1\n93\n250\n2722\n1\n-501"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 0 0 0 5 5 -10 -10 -10 -10 -10 0 0 0 6",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "statistics",
      "math"
    ],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-robust-measurement-3",
    "topic": "robust-measurement",
    "category": "math-library",
    "level": 4,
    "title": {
      "zh": "實驗室溫度批次統計",
      "en": "Lab temperature batches"
    },
    "description": {
      "zh": "品質檢查員針對n批產品，每批收集五個溫度的整數測量值。測量可能出現極端值，故使用中位數作代表：將五個值由小到大排列後的第三個值。原始資料可能含負值或重複值，不可直接把讀入順序的第三筆當中位數。\n\n以該批中位數M為基準，任一測量值與M的絕對差嚴格大於3時，該筆為離群值。完全沒有離群值的批次才算穩定。統計穩定批數、不穩定批數、全部批次離群值總筆數、所有中位數總和，以及穩定批次中中位數最大的批號及中位數。平手取最早，沒有穩定批次則編號−1、值0。\n\n恰好相差3不算離群。五筆完全相同時必定穩定，中位數本身不會是離群值。即使某批不穩定，其中位數仍須加進總和，離群值也須計入總數。選最佳時不可把負中位數排除。SE解法須使用statistics.median與math.abs。不同批次分別計算中位數，不能將全部測量資料混在一起排序。",
      "en": "Each batch has five signed readings. Median is the third sorted value. Outlier iff abs(reading-median)>3; stable iff zero outliers. Report stable/unstable counts,total outliers,sum of all medians,earliest highest stable batch and median or -1,0. SE requires statistics.median and math.abs."
    },
    "variables": {
      "zh": "n批數、a_(i,j)第i批第j次測量、M_i中位數、C_i離群筆數、R穩定數、O離群總數、S中位數和。",
      "en": "n,a_(i,j),M_i median,C_i outliers,R stable,O total outliers,S median sum."
    },
    "definition": {
      "zh": "M_i=排序後第3項；C_i=Σ_{j=1..5}[abs(a_(i,j)−M_i)>3]；R=Σ[C_i=0]，O=ΣC_i，S=ΣM_i；最佳為C_i=0時最大M_i，平手最小i。",
      "en": "M_i median,C_i=count(abs(a-M_i)>3); R=count C_i=0,O=sum C_i,S=sum M_i; earliest stable max."
    },
    "input": {
      "zh": "n，接n組五整數；1≤n≤100，−1000≤a_(i,j)≤1000。",
      "en": "n then five values per batch; n1..100,values ±1000."
    },
    "output": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "outputFields": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、1、2、-10、1、0。",
      "en": "Example 1 gives 2, 1, 2, -10, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "每批先求中位數，再逐筆比較。",
      "en": "Compute median before checking all readings."
    },
    "starter": "use statistics\nuse math\n# Your code\n",
    "solution": "use statistics\nuse math\nread n:Int\nstable = 0\noutliers = 0\ntotal = 0\nbest_id = -1\nbest = -1000000\nfor i in 1..n\n    read a[5]:Int\n    med = int (statistics.median a)\n    total += med\n    count = 0\n    for x in a\n        diff = math.abs (x - med)\n        if diff > 3\n            count += 1\n    outliers += count\n    if count == 0\n        stable += 1\n        if med > best\n            best = med\n            best_id = i\nif best_id == -1\n    best = 0\nsay stable\nsay n - stable\nsay outliers\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "3 0 0 0 3 3 -10 -10 -10 -10 -10 0 0 0 4 4",
        "output": "2\n1\n2\n-10\n1\n0"
      },
      {
        "input": "1 -1000 -1000 -1000 -1000 -1000",
        "output": "1\n0\n0\n-1000\n1\n-1000"
      },
      {
        "input": "1 -1000 -1000 0 1000 1000",
        "output": "0\n1\n4\n0\n-1\n0"
      },
      {
        "input": "100 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "100\n0\n0\n100000\n1\n1000"
      },
      {
        "input": "75 52 59 56 62 75 -788 -805 -795 -810 -817 920 927 925 943 923 -659 -679 -694 -677 -694 361 392 383 367 359 653 672 670 674 662 -296 -263 -271 -275 -283 -264 -278 -296 -281 -292 851 837 876 859 842 601 587 601 594 570 -856 -875 -880 -857 -876 -564 -564 -542 -544 -573 300 302 318 336 298 649 669 661 653 665 -793 -791 -785 -779 -792 -763 -726 -726 -731 -738 935 938 937 935 933 -843 -828 -853 -841 -839 -450 -428 -450 -430 -438 670 654 650 663 648 -750 -752 -743 -766 -754 108 128 112 122 108 147 127 116 133 149 643 621 616 635 612 -922 -925 -920 -930 -940 113 125 134 108 134 405 391 409 402 384 -384 -381 -410 -411 -411 -945 -922 -934 -942 -907 -63 -49 -53 -32 -54 107 129 122 134 109 -328 -325 -310 -309 -317 500 520 515 523 489 -920 -905 -925 -896 -908 105 119 94 127 97 -477 -471 -468 -496 -493 368 404 397 365 399 227 218 218 223 235 683 681 715 685 686 554 531 555 551 536 -892 -920 -902 -919 -889 512 496 505 497 483 -507 -485 -513 -484 -508 -527 -515 -504 -536 -524 -505 -516 -504 -506 -514 755 776 774 749 745 -818 -794 -792 -788 -816 389 402 394 387 397 285 288 299 271 291 203 197 216 204 213 804 783 810 780 787 -183 -156 -165 -159 -185 -108 -71 -106 -76 -90 501 534 505 512 519 151 175 170 145 179 806 825 839 805 830 168 146 154 144 144 -592 -592 -612 -622 -617 29 37 35 26 45 -304 -273 -304 -300 -278 -735 -754 -756 -731 -752 189 185 197 205 184 931 929 944 936 963 -569 -576 -563 -546 -555 -263 -241 -252 -260 -267 87 87 56 87 77 -473 -479 -499 -475 -486 -662 -654 -668 -666 -646 -381 -377 -399 -405 -403 811 814 808 841 808 -431 -429 -432 -450 -427 -382 -385 -355 -372 -352 183 213 211 223 189 -724 -709 -720 -725 -708 -636 -632 -666 -663 -632",
        "output": "1\n74\n247\n-3874\n17\n935"
      },
      {
        "input": "84 671 654 683 670 690 481 514 509 490 503 323 316 305 317 293 694 712 726 705 722 -250 -262 -270 -232 -244 534 537 537 516 518 -383 -386 -353 -349 -359 924 935 919 921 923 137 130 130 144 141 182 159 189 172 198 619 634 623 604 609 328 345 326 335 344 -327 -341 -344 -362 -339 105 125 107 95 123 332 353 345 341 345 -473 -483 -478 -502 -490 403 421 427 423 396 -263 -244 -232 -240 -267 -234 -208 -230 -246 -242 743 717 750 737 745 69 95 90 77 86 -432 -453 -445 -442 -447 -21 6 -12 -17 -24 7 17 29 5 21 -385 -361 -352 -361 -363 -649 -678 -645 -676 -644 -159 -143 -154 -145 -145 -881 -892 -898 -870 -877 -395 -402 -380 -388 -378 830 800 796 795 794 454 482 452 478 455 301 284 289 280 278 24 3 0 27 14 339 344 324 350 336 364 376 372 387 393 -809 -789 -807 -787 -815 -752 -745 -776 -770 -768 91 92 101 120 114 759 750 745 765 739 438 403 442 421 441 663 661 671 658 655 378 380 387 363 393 -852 -870 -850 -851 -850 -325 -331 -336 -318 -336 756 777 780 753 759 432 423 406 420 419 482 503 495 489 479 405 411 376 381 380 -302 -316 -306 -317 -291 -131 -118 -120 -139 -147 509 506 486 489 513 -444 -439 -436 -430 -418 434 438 424 449 443 742 730 727 730 740 -912 -892 -901 -897 -901 -760 -757 -753 -755 -747 323 338 322 327 344 -163 -177 -192 -186 -160 947 948 934 959 937 -895 -898 -896 -889 -872 -302 -287 -301 -274 -275 -563 -567 -584 -575 -592 -906 -903 -903 -883 -890 -642 -632 -644 -637 -627 -284 -262 -248 -268 -254 -211 -223 -221 -230 -219 -507 -506 -493 -483 -504 -419 -406 -417 -399 -435 656 664 645 673 666 -570 -573 -574 -596 -577 -376 -348 -386 -383 -351 826 843 828 825 861 519 503 515 515 494 -392 -386 -411 -402 -409 -770 -798 -775 -794 -770 -607 -598 -633 -606 -628 -149 -152 -170 -177 -143 -253 -254 -224 -230 -235 -511 -535 -506 -513 -516 -688 -688 -686 -688 -699 98 124 111 129 94 -609 -589 -613 -599 -600 714 700 728 721 723 -612 -638 -636 -604 -601",
        "output": "0\n84\n268\n-1414\n-1\n0"
      },
      {
        "input": "79 -313 -297 -314 -330 -312 -491 -489 -464 -464 -483 134 124 155 159 140 699 731 696 710 695 784 779 812 806 791 123 140 110 131 118 -585 -594 -596 -566 -580 217 237 229 215 209 907 930 928 935 912 1 34 17 17 30 494 504 485 518 498 -580 -577 -573 -567 -565 405 419 394 404 413 -367 -351 -355 -358 -374 -305 -317 -326 -314 -334 -566 -573 -572 -565 -560 -199 -201 -204 -224 -199 782 773 791 782 752 796 772 787 769 781 717 710 704 706 713 145 132 124 133 136 -276 -280 -266 -275 -253 -66 -77 -84 -67 -77 898 899 887 900 887 -556 -551 -569 -571 -580 652 632 634 643 646 -825 -808 -831 -835 -829 918 891 891 895 887 844 857 854 852 854 -505 -500 -491 -490 -480 -624 -603 -603 -614 -596 837 842 842 848 840 -838 -857 -858 -853 -839 -346 -327 -349 -329 -342 -365 -366 -364 -369 -382 -730 -709 -731 -735 -728 522 496 503 517 495 69 50 46 72 63 -42 -57 -46 -36 -34 615 595 601 604 598 -39 -40 -25 -23 -44 -459 -465 -484 -492 -464 -553 -550 -552 -523 -557 -375 -379 -351 -390 -380 699 704 721 706 710 -61 -65 -60 -70 -61 -686 -705 -699 -714 -696 -247 -245 -255 -240 -237 259 249 233 231 250 -817 -791 -816 -819 -828 -906 -884 -900 -883 -890 458 460 430 429 451 500 495 495 500 493 -337 -310 -337 -319 -333 545 545 539 558 547 83 120 92 99 87 -678 -649 -655 -654 -662 425 434 452 450 457 -744 -742 -725 -756 -746 855 866 837 864 839 838 865 874 863 874 391 401 396 413 407 55 32 45 19 41 1 -3 -20 20 -18 -359 -354 -369 -350 -385 -411 -411 -419 -421 -423 -162 -144 -174 -156 -172 404 380 404 375 373 -877 -874 -876 -864 -882 -316 -336 -302 -318 -309 -461 -444 -445 -447 -439 -739 -749 -746 -738 -768 -91 -81 -73 -91 -104 -251 -245 -255 -279 -277 -624 -645 -617 -622 -616 -342 -365 -366 -356 -347 485 486 502 471 467 -617 -599 -598 -594 -619 -198 -219 -200 -210 -186",
        "output": "0\n79\n243\n-2367\n-1\n0"
      },
      {
        "input": "4 -466 -469 -492 -488 -461 -62 -71 -73 -90 -72 -82 -98 -81 -80 -70 793 770 793 784 774",
        "output": "0\n4\n11\n162\n-1\n0"
      },
      {
        "input": "24 -71 -53 -45 -51 -54 -632 -640 -653 -648 -647 -896 -919 -916 -899 -907 509 509 533 531 506 706 680 714 702 716 11 6 7 18 -5 -822 -815 -830 -830 -814 -283 -291 -311 -273 -312 45 61 76 61 42 -746 -751 -737 -757 -737 7 -26 -29 -24 -18 363 355 343 351 363 -607 -604 -596 -596 -585 -674 -695 -678 -677 -676 674 665 676 689 683 -569 -573 -563 -565 -577 674 668 645 658 676 -719 -709 -707 -697 -720 -926 -931 -906 -930 -899 -812 -811 -809 -805 -793 215 242 235 222 239 -962 -942 -955 -938 -944 -313 -291 -292 -312 -291 833 826 833 827 813",
        "output": "0\n24\n76\n-4968\n-1\n0"
      },
      {
        "input": "96 -871 -847 -870 -862 -850 -676 -689 -660 -668 -676 -128 -135 -150 -120 -130 -646 -656 -663 -669 -649 -252 -269 -254 -257 -261 -101 -107 -84 -79 -105 559 562 564 543 579 376 382 357 364 360 428 450 429 457 449 -692 -706 -673 -693 -684 -50 -53 -49 -62 -41 305 309 333 309 337 -461 -444 -455 -454 -448 -783 -796 -799 -777 -793 -877 -892 -889 -892 -877 -452 -460 -442 -437 -460 -76 -86 -73 -80 -100 -254 -250 -260 -277 -251 -453 -454 -444 -448 -433 -528 -520 -518 -534 -549 -543 -547 -569 -534 -533 76 64 62 42 47 226 225 260 255 238 808 821 803 797 803 681 680 674 673 654 13 13 43 47 20 -899 -912 -897 -887 -903 329 363 363 330 362 -697 -706 -713 -694 -708 120 117 155 130 146 -441 -453 -447 -461 -455 157 133 128 131 126 51 79 59 53 75 -499 -501 -505 -507 -502 683 661 657 662 674 -648 -638 -629 -662 -635 318 338 326 339 351 -548 -552 -558 -558 -536 447 470 443 456 460 -178 -218 -203 -218 -207 -197 -219 -196 -198 -219 391 381 381 386 397 -568 -572 -560 -560 -567 135 144 136 119 119 -410 -395 -394 -401 -398 777 773 757 770 749 -180 -218 -206 -186 -215 716 730 713 720 745 132 106 118 111 102 783 773 753 791 782 447 425 437 435 438 -511 -499 -511 -497 -505 113 137 124 144 121 127 144 143 143 122 -62 -26 -30 -31 -43 259 276 263 262 277 -616 -636 -625 -615 -619 279 269 272 299 294 615 594 617 607 622 215 199 225 219 188 -595 -605 -624 -613 -616 20 7 5 0 -12 -748 -747 -721 -744 -734 878 894 863 864 884 17 31 13 18 7 -343 -319 -343 -342 -329 591 612 597 591 605 908 920 915 921 912 -502 -517 -518 -509 -482 444 446 426 455 434 361 373 392 382 372 -90 -116 -104 -112 -109 -664 -671 -665 -673 -642 -960 -926 -956 -948 -960 272 260 295 276 298 58 81 47 49 71 466 454 442 454 438 -114 -117 -99 -89 -88 576 583 550 565 550 533 550 542 543 536 209 243 223 218 231 -605 -599 -591 -597 -570 893 905 898 903 885 84 87 73 84 80 -40 -57 -66 -45 -34 -125 -116 -105 -117 -122 52 70 51 34 32 477 493 479 497 504 -782 -809 -772 -777 -807 540 547 547 520 528 -396 -413 -383 -410 -405 -24 -38 -12 -5 -15 803 812 815 824 834 -249 -233 -241 -246 -230 -123 -103 -111 -91 -115 -5 20 3 5 23",
        "output": "0\n96\n315\n-1864\n-1\n0"
      },
      {
        "input": "36 121 132 123 141 160 440 438 438 425 436 -277 -261 -270 -246 -268 933 905 932 913 917 -814 -832 -812 -810 -835 749 777 747 749 775 -622 -609 -617 -611 -624 451 447 446 427 416 518 540 537 536 530 -337 -357 -361 -359 -340 663 673 665 657 664 648 652 658 655 671 -53 -56 -68 -80 -63 -946 -935 -924 -946 -932 67 59 78 74 46 374 391 374 374 377 -603 -588 -598 -611 -621 -634 -625 -632 -608 -622 715 721 717 723 742 -207 -224 -230 -224 -239 -759 -739 -735 -752 -733 722 724 732 719 753 -628 -638 -629 -655 -646 -740 -747 -726 -762 -725 373 391 382 399 366 910 911 897 891 922 134 130 124 118 145 721 692 715 717 707 -755 -739 -738 -726 -742 789 761 757 782 767 283 294 293 305 281 830 845 838 821 819 887 890 915 911 896 794 815 822 798 800 420 407 431 433 431 -510 -504 -501 -505 -537",
        "output": "0\n36\n113\n4710\n-1\n0"
      },
      {
        "input": "38 421 426 429 435 440 -686 -707 -682 -683 -694 123 119 120 131 131 -240 -206 -222 -217 -209 -50 -25 -43 -32 -39 -133 -132 -115 -137 -120 905 890 905 875 891 -308 -289 -309 -314 -329 -426 -422 -418 -442 -440 -92 -71 -101 -99 -95 361 364 357 362 361 830 851 814 849 820 476 452 450 472 462 -508 -490 -499 -507 -512 -802 -781 -820 -800 -809 -39 -46 -56 -38 -61 298 288 305 282 291 831 818 807 832 823 -214 -199 -203 -189 -208 650 685 653 688 661 -236 -253 -253 -239 -215 -446 -444 -431 -415 -411 -710 -710 -713 -730 -725 -707 -730 -720 -693 -702 948 949 920 935 952 135 168 161 140 168 -99 -75 -82 -76 -70 -924 -921 -921 -936 -956 114 121 117 131 111 643 618 635 644 624 870 868 853 870 871 723 730 733 757 755 702 712 710 708 682 -700 -700 -697 -693 -691 -948 -937 -961 -950 -955 -499 -488 -510 -494 -483 914 943 904 916 939 62 74 64 88 57",
        "output": "0\n38\n121\n1330\n-1\n0"
      },
      {
        "input": "76 -742 -735 -718 -729 -731 882 865 882 891 884 144 133 124 122 134 665 656 666 663 665 -621 -608 -588 -604 -592 -817 -823 -820 -820 -788 -550 -551 -542 -555 -572 153 131 133 116 120 464 454 480 473 453 338 327 329 337 345 912 937 926 932 938 435 441 430 448 423 -615 -629 -637 -623 -631 -479 -469 -472 -477 -479 465 439 467 431 446 183 191 180 199 173 564 552 569 555 565 761 764 752 769 759 -102 -96 -122 -125 -110 764 794 776 766 792 -881 -884 -886 -892 -860 -541 -528 -561 -527 -552 922 941 913 907 924 801 819 815 798 803 854 880 881 859 856 773 758 787 775 764 486 486 490 459 473 -751 -724 -740 -750 -731 743 757 738 775 758 -626 -610 -627 -617 -627 205 201 210 199 173 278 261 286 275 284 479 497 497 487 498 -601 -597 -576 -585 -605 -571 -557 -548 -545 -555 187 215 217 214 205 -38 -34 -46 -18 -52 430 426 407 393 415 459 470 454 473 447 155 181 192 168 175 -483 -511 -517 -505 -513 824 827 853 831 845 -379 -378 -377 -379 -363 517 539 520 514 509 -511 -519 -498 -498 -512 -667 -672 -646 -662 -652 -503 -498 -525 -518 -512 -410 -419 -387 -409 -387 366 373 346 374 375 -699 -724 -694 -730 -727 2 -29 -1 -12 -20 7 5 34 1 10 -537 -522 -522 -535 -525 -354 -345 -351 -359 -367 857 861 892 879 879 -819 -837 -809 -836 -832 929 925 928 959 925 -424 -406 -402 -398 -419 -28 -1 -32 -34 -5 789 772 789 788 791 520 515 544 522 513 -415 -415 -400 -395 -412 -908 -920 -888 -890 -894 778 756 774 763 760 834 800 833 797 824 -68 -47 -61 -43 -52 329 333 322 300 317 390 390 394 384 409 -36 -49 -38 -20 -35 418 415 406 400 425 -667 -694 -664 -687 -669 -366 -391 -390 -375 -382 653 648 648 658 648 -250 -250 -271 -256 -279 85 97 89 77 74 -316 -297 -296 -313 -307",
        "output": "0\n76\n233\n5064\n-1\n0"
      },
      {
        "input": "55 -205 -210 -209 -215 -197 -387 -378 -367 -369 -381 896 902 922 910 909 -318 -325 -296 -321 -320 -407 -391 -403 -381 -387 -561 -554 -557 -547 -565 -740 -747 -731 -761 -730 580 589 561 563 567 -320 -285 -320 -313 -297 -107 -95 -86 -89 -73 216 221 208 231 204 2 19 8 11 10 -265 -244 -234 -265 -232 550 543 537 538 554 708 715 690 708 707 356 338 343 352 336 -60 -75 -66 -90 -57 5 -29 -13 -21 -29 -876 -852 -843 -877 -871 -666 -667 -688 -680 -671 587 600 589 619 618 641 642 654 672 676 464 465 491 473 456 -226 -212 -231 -195 -218 943 928 932 954 950 -51 -60 -30 -38 -41 842 858 872 871 878 -240 -273 -266 -260 -268 464 488 462 448 457 -427 -422 -405 -403 -424 -636 -664 -637 -642 -659 538 537 507 527 537 359 362 360 388 396 297 317 289 315 309 -592 -553 -574 -592 -579 505 491 487 496 509 -731 -732 -743 -720 -727 902 908 902 891 914 881 867 868 867 860 894 901 884 901 897 269 247 248 253 243 -793 -781 -769 -790 -776 -133 -133 -116 -123 -126 -386 -351 -347 -382 -358 550 565 549 551 541 -180 -154 -159 -156 -157 -950 -955 -954 -931 -961 782 766 804 776 775 -465 -497 -483 -493 -497 -367 -340 -336 -339 -355 -193 -187 -197 -174 -187 773 762 772 767 742 -216 -235 -243 -250 -248 856 874 888 854 870 746 740 753 755 751",
        "output": "0\n55\n182\n4215\n-1\n0"
      },
      {
        "input": "58 49 78 66 68 63 -562 -539 -535 -561 -547 -363 -359 -378 -357 -358 -150 -133 -164 -131 -133 410 410 379 372 372 410 397 405 421 413 -867 -867 -894 -867 -865 -176 -181 -162 -191 -189 -372 -380 -349 -357 -375 949 968 950 951 968 -90 -97 -105 -116 -123 679 680 705 684 690 372 376 347 352 372 -257 -258 -265 -270 -283 779 762 760 768 760 396 397 398 405 389 222 230 216 209 234 162 187 164 181 176 253 286 283 263 274 -153 -164 -177 -185 -187 -615 -608 -618 -637 -631 -839 -844 -826 -829 -847 506 502 489 519 517 -156 -168 -168 -165 -158 341 362 353 330 325 -623 -626 -627 -638 -623 -141 -141 -133 -117 -108 585 583 589 616 603 174 200 180 163 196 -694 -698 -700 -691 -706 -662 -677 -677 -680 -697 54 57 80 69 79 -213 -245 -216 -223 -234 305 296 296 299 313 -424 -404 -427 -419 -404 -547 -515 -546 -516 -516 -698 -701 -702 -693 -687 -98 -108 -124 -130 -133 -334 -319 -333 -301 -306 -753 -728 -754 -753 -720 571 566 590 583 593 904 894 899 885 898 -487 -503 -511 -499 -488 191 171 186 161 168 612 599 590 613 590 -573 -596 -589 -586 -595 836 847 837 858 830 311 293 294 323 314 -137 -123 -116 -128 -118 -523 -513 -546 -537 -528 -777 -791 -779 -753 -762 636 667 638 641 653 659 664 655 662 647 647 645 635 653 647 909 911 917 928 917 525 535 508 523 516 15 22 23 3 12 -647 -664 -650 -651 -654",
        "output": "0\n58\n183\n497\n-1\n0"
      },
      {
        "input": "45 -821 -823 -805 -819 -797 -813 -811 -837 -829 -840 569 565 560 570 566 -753 -767 -762 -767 -772 66 70 73 59 65 112 124 121 109 110 -872 -858 -884 -883 -869 881 873 894 876 901 567 571 561 554 566 337 318 333 316 323 470 464 482 478 465 117 109 103 121 123 -260 -285 -270 -267 -274 -877 -862 -878 -892 -874 150 148 143 134 151 -72 -42 -47 -42 -65 -763 -761 -752 -761 -740 222 218 217 198 196 691 703 689 686 689 -242 -236 -216 -229 -221 -95 -125 -97 -118 -94 -362 -368 -341 -345 -379 -209 -238 -225 -203 -237 802 798 774 799 811 -88 -112 -92 -113 -118 -207 -228 -207 -217 -218 618 608 633 642 614 885 886 907 921 920 -458 -473 -485 -473 -466 -466 -440 -476 -448 -444 661 675 652 686 673 -322 -337 -327 -299 -310 765 796 762 772 771 -18 -38 -14 -46 -23 121 113 134 128 105 -10 -37 -42 -7 -28 823 816 835 824 805 19 7 -2 2 10 -736 -745 -731 -754 -722 694 709 698 709 693 -600 -578 -593 -591 -587 -948 -927 -936 -938 -914 97 120 85 105 97 -173 -179 -189 -170 -154 146 125 140 155 133",
        "output": "0\n45\n145\n-405\n-1\n0"
      },
      {
        "input": "32 -953 -953 -944 -914 -937 769 777 770 779 764 50 74 46 73 50 -160 -170 -145 -140 -173 -540 -518 -547 -514 -525 755 743 729 762 764 519 522 521 515 548 -84 -108 -97 -90 -73 -879 -904 -879 -884 -882 251 230 253 225 261 454 464 447 473 468 -768 -774 -769 -761 -751 847 863 853 842 850 800 808 823 799 811 -125 -103 -118 -130 -128 578 610 591 609 610 -235 -231 -259 -237 -236 46 60 48 57 54 377 377 374 404 373 -482 -476 -481 -511 -489 294 269 282 275 279 839 853 850 833 844 526 540 550 535 529 955 928 937 951 938 376 339 345 342 364 -946 -932 -928 -938 -909 477 450 451 448 460 -266 -282 -270 -286 -274 167 181 154 177 176 842 877 877 881 847 321 313 329 303 330 -167 -146 -153 -136 -144",
        "output": "0\n32\n99\n4711\n-1\n0"
      },
      {
        "input": "44 495 526 495 499 512 48 39 55 70 50 623 646 640 623 635 205 234 212 237 207 75 89 86 81 89 -94 -101 -101 -97 -120 -212 -200 -192 -215 -200 126 148 155 118 144 -2 -33 -19 -30 -8 468 445 436 468 469 198 180 186 182 173 637 674 650 636 676 537 506 505 523 532 -74 -63 -44 -75 -76 478 495 490 485 460 366 367 360 390 370 122 128 126 134 108 -98 -131 -104 -107 -118 -906 -892 -914 -901 -900 -708 -682 -687 -675 -684 381 383 385 395 377 765 766 773 794 796 -663 -671 -667 -677 -667 -121 -117 -130 -99 -98 927 922 927 896 904 940 927 943 963 938 -887 -894 -861 -876 -889 650 646 660 664 653 935 914 909 912 906 336 322 322 354 328 916 923 897 920 917 137 120 110 110 121 -41 -21 -22 -10 -44 317 311 308 294 325 896 896 918 892 911 696 700 690 684 689 729 691 725 690 694 670 658 652 666 668 196 177 205 200 190 -20 -26 14 -18 -9 195 201 184 196 201 -733 -757 -759 -749 -749 445 457 453 479 448 582 614 593 620 584",
        "output": "0\n44\n138\n10524\n-1\n0"
      },
      {
        "input": "16 291 298 306 285 301 -155 -156 -183 -161 -155 -179 -188 -214 -181 -199 -599 -583 -585 -609 -573 581 579 566 558 559 914 917 898 915 890 616 622 646 622 629 442 442 450 435 434 -885 -903 -878 -892 -901 -361 -396 -400 -361 -379 -637 -632 -603 -641 -623 70 100 101 69 81 929 921 930 903 940 172 155 184 161 185 712 709 724 717 704 371 381 378 397 381",
        "output": "0\n16\n52\n2285\n-1\n0"
      },
      {
        "input": "2 263 243 255 261 266 -827 -801 -813 -819 -806",
        "output": "0\n2\n7\n-552\n-1\n0"
      },
      {
        "input": "4 -96 -66 -106 -83 -82 -93 -83 -86 -72 -82 -231 -210 -204 -205 -198 -685 -667 -687 -661 -697",
        "output": "0\n4\n11\n-1056\n-1\n0"
      },
      {
        "input": "53 45 33 20 14 21 -505 -485 -496 -512 -493 718 743 723 752 732 923 910 897 927 920 915 916 919 925 952 515 481 502 479 477 599 594 611 588 575 -878 -892 -861 -860 -870 -25 -28 -50 -44 -58 583 574 547 545 550 -428 -428 -457 -449 -436 -40 -31 -32 -24 -40 -227 -242 -250 -256 -251 -676 -685 -681 -693 -687 855 870 870 883 883 313 320 311 289 303 484 499 497 471 464 784 810 784 797 810 781 763 782 779 773 781 809 805 805 814 -523 -553 -546 -526 -558 -397 -373 -377 -381 -379 -710 -704 -713 -694 -707 -912 -920 -902 -925 -914 -819 -844 -816 -827 -811 -416 -406 -398 -415 -413 690 717 725 727 714 -52 -57 -48 -70 -41 -128 -143 -130 -119 -122 -774 -764 -764 -789 -776 437 414 411 420 437 -664 -672 -646 -647 -638 -771 -786 -773 -796 -797 518 507 517 533 529 711 707 676 716 698 -370 -375 -407 -388 -380 -287 -265 -296 -281 -297 50 77 62 70 82 838 837 857 849 862 -564 -604 -581 -585 -587 -253 -226 -260 -228 -240 -440 -409 -433 -429 -431 -130 -146 -123 -124 -122 299 301 300 297 293 -846 -840 -819 -831 -812 681 700 663 681 667 -16 -50 -19 -44 -23 93 80 68 74 58 517 508 516 520 541 -637 -611 -613 -639 -630 -917 -947 -918 -933 -939 405 399 387 408 404 96 132 130 116 120",
        "output": "0\n53\n173\n197\n-1\n0"
      },
      {
        "input": "7 -670 -656 -672 -664 -672 919 923 901 925 921 -247 -234 -231 -249 -216 276 275 246 256 259 625 617 627 609 602 -431 -451 -431 -449 -435 -790 -813 -784 -798 -812",
        "output": "0\n7\n22\n-340\n-1\n0"
      },
      {
        "input": "96 -294 -319 -309 -304 -293 -303 -317 -331 -327 -301 -230 -223 -240 -231 -207 790 808 808 813 812 619 611 623 625 607 -814 -801 -795 -803 -809 -875 -880 -849 -852 -871 234 217 245 233 243 396 378 410 389 383 -929 -957 -927 -945 -957 845 830 836 843 842 396 369 383 370 380 -457 -431 -445 -431 -435 932 931 939 907 932 -824 -852 -835 -846 -836 154 166 178 156 158 732 769 749 753 768 850 860 846 834 842 -331 -344 -320 -346 -320 932 914 940 908 909 934 912 924 919 907 -347 -367 -358 -361 -368 -438 -472 -432 -459 -463 918 916 905 929 926 -538 -525 -537 -541 -522 -467 -488 -475 -495 -465 -59 -75 -74 -90 -81 -258 -261 -227 -226 -262 49 47 42 39 40 592 588 586 594 565 785 789 794 814 814 86 68 55 73 58 710 715 712 713 714 222 188 195 199 183 271 281 265 279 267 -482 -496 -468 -473 -487 -935 -929 -915 -926 -922 206 172 192 181 189 758 770 782 756 758 11 43 49 28 22 466 430 460 445 446 918 901 920 907 892 -711 -704 -697 -686 -693 393 388 397 372 365 -589 -617 -616 -622 -618 638 654 667 630 668 -314 -336 -323 -315 -322 -910 -916 -915 -938 -935 -234 -238 -209 -225 -211 -195 -223 -215 -200 -219 -455 -438 -458 -436 -450 -122 -138 -128 -113 -127 198 227 201 221 232 439 452 454 470 456 543 579 570 568 562 -780 -803 -773 -802 -793 688 687 678 686 684 -313 -293 -307 -307 -290 -720 -712 -732 -732 -740 -603 -607 -624 -606 -625 -60 -49 -87 -89 -72 831 832 836 845 815 931 944 949 946 943 729 749 740 744 723 452 478 462 466 442 -501 -522 -489 -526 -491 -318 -327 -330 -334 -326 -719 -714 -737 -715 -727 -33 -34 -38 -54 -54 736 732 720 727 717 729 723 711 707 738 598 610 573 601 602 691 681 703 706 704 -518 -531 -504 -525 -517 -156 -125 -140 -126 -129 -552 -544 -560 -539 -543 293 325 320 295 309 -187 -186 -156 -170 -162 -425 -428 -430 -438 -446 -604 -599 -578 -611 -591 852 847 833 839 830 427 414 400 428 402 626 627 654 630 650 465 455 430 469 442 -751 -778 -781 -781 -782 -336 -338 -320 -317 -342 -689 -690 -715 -689 -695 -326 -310 -316 -323 -300 -593 -568 -589 -584 -570 -542 -537 -541 -525 -516 -402 -397 -365 -391 -363 61 56 39 40 36 -187 -156 -160 -160 -167 234 235 228 210 236 99 91 114 105 98 -8 -6 17 -18 12",
        "output": "1\n95\n316\n2933\n33\n713"
      },
      {
        "input": "77 570 576 607 578 601 659 652 647 654 623 -736 -732 -747 -714 -715 844 839 835 834 851 850 851 882 853 862 -561 -559 -563 -555 -530 -886 -878 -864 -862 -868 -850 -846 -836 -838 -855 -706 -714 -719 -697 -712 -734 -727 -750 -756 -727 831 851 824 849 826 -550 -567 -542 -564 -555 -74 -74 -104 -78 -77 853 826 860 852 841 355 373 374 359 380 234 230 215 216 204 -934 -942 -961 -941 -938 832 855 839 863 829 -213 -211 -213 -235 -215 -865 -896 -870 -874 -888 416 396 427 420 399 -574 -569 -581 -570 -583 -522 -523 -523 -511 -503 512 487 488 477 479 -709 -727 -700 -728 -731 197 163 192 189 195 519 533 521 527 554 277 284 270 269 268 -567 -583 -568 -556 -583 -136 -144 -144 -153 -157 133 114 114 144 135 324 341 343 324 339 -669 -687 -688 -699 -664 937 934 959 955 956 -122 -122 -108 -142 -142 -373 -350 -350 -351 -374 686 688 686 686 707 -877 -872 -849 -874 -879 -154 -165 -170 -171 -154 -562 -576 -594 -597 -562 217 244 242 217 237 -146 -150 -157 -158 -156 480 456 458 483 476 -595 -595 -587 -566 -570 149 157 134 134 129 391 371 360 387 385 -193 -199 -207 -216 -184 443 452 454 446 438 -625 -640 -619 -613 -624 -579 -608 -577 -580 -597 419 398 389 385 386 116 136 139 143 138 644 652 645 647 628 -745 -752 -758 -761 -759 643 617 617 640 635 -209 -213 -220 -229 -224 -934 -904 -926 -915 -933 339 329 355 320 331 780 793 783 757 782 -647 -648 -649 -660 -627 289 293 296 302 308 -583 -584 -581 -583 -600 -784 -789 -801 -786 -780 806 822 803 786 809 -246 -233 -217 -234 -239 582 604 598 578 572 -761 -760 -731 -759 -766 688 679 661 689 675 298 322 317 323 296 143 161 135 172 157 -249 -255 -224 -245 -262 -271 -245 -265 -245 -275 335 330 345 364 336 199 185 190 198 195 -497 -521 -520 -518 -486 188 217 214 187 191 -693 -701 -697 -715 -686",
        "output": "0\n77\n233\n-3016\n-1\n0"
      },
      {
        "input": "8 414 396 418 404 413 -158 -172 -143 -163 -177 532 546 544 557 536 -737 -757 -759 -755 -737 -334 -358 -346 -335 -340 326 323 340 340 360 203 200 188 186 201 885 876 886 907 873",
        "output": "0\n8\n25\n1124\n-1\n0"
      },
      {
        "input": "75 -862 -853 -843 -863 -858 -786 -766 -763 -774 -752 45 15 48 24 46 -572 -573 -555 -552 -554 -687 -658 -662 -674 -691 -629 -653 -638 -630 -641 339 361 335 344 364 -363 -333 -330 -358 -355 42 25 45 38 28 577 569 569 560 575 371 371 360 365 372 775 779 764 756 763 404 411 390 386 406 27 33 26 23 23 -197 -195 -166 -197 -187 302 306 329 302 323 665 649 644 671 665 -315 -309 -305 -306 -319 -715 -711 -704 -727 -710 101 98 98 76 106 291 275 287 281 289 -135 -124 -107 -109 -141 -263 -290 -298 -280 -278 -657 -648 -634 -655 -627 273 255 255 288 261 658 648 685 658 651 453 468 453 444 447 603 604 631 605 618 -232 -251 -239 -237 -251 398 400 410 398 400 -827 -834 -800 -803 -833 -246 -254 -243 -256 -272 -193 -177 -176 -208 -204 846 870 868 865 861 -812 -784 -788 -824 -791 -806 -781 -789 -787 -809 319 301 326 314 310 -24 -21 -21 -10 -7 -174 -175 -188 -171 -160 -440 -458 -446 -453 -472 200 208 195 196 197 -661 -663 -678 -667 -645 -776 -789 -771 -780 -772 833 831 848 831 841 -343 -315 -338 -333 -325 335 311 298 334 328 125 138 137 124 149 -648 -662 -666 -645 -653 -409 -418 -404 -407 -429 270 259 257 248 272 -91 -77 -85 -74 -92 452 414 429 418 436 396 417 417 413 418 442 442 438 450 449 -693 -663 -671 -687 -682 440 446 442 441 440 -933 -921 -911 -934 -948 856 881 866 870 850 -253 -237 -233 -261 -269 -689 -705 -671 -673 -692 508 497 493 473 489 -154 -139 -154 -156 -160 -859 -829 -844 -856 -844 492 515 505 497 482 -170 -158 -164 -163 -190 637 665 636 668 657 533 525 513 517 542 319 306 329 310 342 -65 -36 -56 -47 -44 -843 -824 -828 -842 -836 -687 -695 -713 -676 -685 563 542 545 550 558 493 491 510 499 491 -817 -808 -812 -811 -832 430 456 466 465 461",
        "output": "0\n75\n234\n-3057\n-1\n0"
      },
      {
        "input": "23 -116 -130 -107 -130 -140 -324 -319 -326 -309 -304 -12 -20 -19 -26 -32 123 129 129 95 129 778 773 774 797 788 -80 -102 -76 -63 -80 452 447 479 454 447 58 66 68 97 93 846 824 833 851 824 873 907 907 896 899 -189 -190 -204 -196 -196 117 80 111 104 77 421 416 411 424 441 69 96 101 107 86 916 891 924 897 887 -122 -141 -102 -106 -110 469 475 466 488 477 226 197 204 236 214 515 495 497 513 518 217 226 217 207 235 -801 -806 -786 -767 -777 412 414 414 399 424 -764 -769 -766 -782 -785",
        "output": "0\n23\n76\n4100\n-1\n0"
      },
      {
        "input": "18 -52 -17 -20 -49 -36 -290 -279 -305 -283 -295 -191 -198 -182 -183 -191 501 502 500 489 472 895 887 911 881 907 606 608 606 592 584 357 378 352 360 373 -788 -789 -791 -776 -762 120 97 123 99 132 145 123 140 131 142 32 20 44 39 49 -57 -53 -66 -69 -89 12 9 14 -12 13 -329 -345 -363 -363 -357 -507 -536 -524 -505 -530 104 90 97 98 84 -327 -325 -324 -303 -307 85 102 105 91 113",
        "output": "0\n18\n54\n295\n-1\n0"
      },
      {
        "input": "95 -665 -663 -656 -631 -650 -841 -872 -844 -855 -844 -279 -281 -277 -282 -289 -469 -473 -466 -470 -494 311 322 337 305 325 -719 -708 -727 -695 -698 832 832 814 838 843 -882 -877 -881 -859 -852 105 105 130 97 113 356 332 363 337 339 443 423 424 422 440 -941 -946 -914 -919 -926 -671 -699 -665 -675 -702 207 209 229 239 243 296 314 307 278 278 337 321 345 315 335 121 120 121 105 120 626 642 614 624 612 746 765 766 780 760 -108 -120 -105 -119 -105 240 246 265 249 226 747 731 761 764 747 -440 -433 -436 -409 -416 -542 -571 -539 -555 -573 648 648 628 638 620 -80 -93 -79 -95 -93 907 881 905 894 906 18 -1 13 12 -1 -587 -602 -603 -615 -597 -949 -933 -959 -942 -945 -119 -126 -120 -112 -130 650 653 640 637 665 -788 -778 -750 -768 -776 -531 -548 -542 -555 -533 713 733 729 705 714 -175 -158 -171 -155 -183 514 486 491 514 495 -737 -761 -756 -772 -744 426 455 452 455 445 -126 -138 -135 -156 -142 -314 -301 -328 -329 -298 278 305 288 280 278 45 64 65 68 43 -823 -814 -821 -819 -787 703 719 703 698 726 376 386 404 402 374 -442 -444 -430 -461 -444 -102 -94 -78 -88 -108 -136 -156 -147 -159 -145 628 642 643 646 619 -280 -258 -259 -285 -257 -192 -174 -185 -200 -187 -395 -394 -381 -380 -390 -509 -533 -515 -523 -521 681 673 667 676 666 -206 -185 -200 -178 -178 -450 -467 -486 -456 -471 882 852 856 857 850 487 477 474 484 486 -287 -281 -270 -274 -277 296 273 286 296 272 -315 -339 -322 -332 -348 -582 -579 -587 -588 -580 464 476 455 475 473 -62 -62 -73 -67 -62 -632 -619 -625 -607 -621 -314 -314 -317 -307 -303 246 234 228 249 245 145 126 123 114 119 -204 -220 -200 -195 -223 753 750 752 724 746 -600 -612 -631 -628 -593 -885 -880 -893 -888 -883 817 834 809 807 820 -105 -127 -102 -129 -98 699 685 670 694 662 -183 -177 -163 -188 -166 -469 -474 -480 -458 -453 -246 -233 -242 -254 -242 -605 -602 -574 -575 -582 -92 -55 -77 -57 -58 -881 -866 -867 -860 -874 275 269 268 277 252 507 500 508 522 539 721 730 733 738 735 -373 -367 -379 -347 -370 459 445 438 464 444 761 791 776 785 761 -55 -27 -41 -61 -39 -39 -33 -2 -2 -23 -281 -271 -282 -278 -290 -587 -577 -577 -570 -600 -548 -552 -549 -541 -571 -300 -296 -309 -306 -318 -573 -572 -588 -591 -567",
        "output": "0\n95\n289\n-4164\n-1\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 0 0 0 3 3 -10 -10 -10 -10 -10 0 0 0 4",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "statistics",
      "math"
    ],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-robust-measurement-4",
    "topic": "robust-measurement",
    "category": "math-library",
    "level": 5,
    "title": {
      "zh": "3D列印尺寸品質",
      "en": "3D print quality survey"
    },
    "description": {
      "zh": "品質檢查員針對n批產品，每批收集五個尺寸偏差的整數測量值。測量可能出現極端值，故使用中位數作代表：將五個值由小到大排列後的第三個值。原始資料可能含負值或重複值，不可直接把讀入順序的第三筆當中位數。\n\n以該批中位數M為基準，任一測量值與M的絕對差嚴格大於2時，該筆為離群值。完全沒有離群值的批次才算穩定。統計穩定批數、不穩定批數、全部批次離群值總筆數、所有中位數總和，以及穩定批次中中位數最大的批號及中位數。平手取最早，沒有穩定批次則編號−1、值0。\n\n恰好相差2不算離群。五筆完全相同時必定穩定，中位數本身不會是離群值。即使某批不穩定，其中位數仍須加進總和，離群值也須計入總數。選最佳時不可把負中位數排除。SE解法須使用statistics.median與math.abs。不同批次分別計算中位數，不能將全部測量資料混在一起排序。",
      "en": "Each batch has five signed readings. Median is the third sorted value. Outlier iff abs(reading-median)>2; stable iff zero outliers. Report stable/unstable counts,total outliers,sum of all medians,earliest highest stable batch and median or -1,0. SE requires statistics.median and math.abs."
    },
    "variables": {
      "zh": "n批數、a_(i,j)第i批第j次測量、M_i中位數、C_i離群筆數、R穩定數、O離群總數、S中位數和。",
      "en": "n,a_(i,j),M_i median,C_i outliers,R stable,O total outliers,S median sum."
    },
    "definition": {
      "zh": "M_i=排序後第3項；C_i=Σ_{j=1..5}[abs(a_(i,j)−M_i)>2]；R=Σ[C_i=0]，O=ΣC_i，S=ΣM_i；最佳為C_i=0時最大M_i，平手最小i。",
      "en": "M_i median,C_i=count(abs(a-M_i)>2); R=count C_i=0,O=sum C_i,S=sum M_i; earliest stable max."
    },
    "input": {
      "zh": "n，接n組五整數；1≤n≤100，−1000≤a_(i,j)≤1000。",
      "en": "n then five values per batch; n1..100,values ±1000."
    },
    "output": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "outputFields": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、1、2、-10、1、0。",
      "en": "Example 1 gives 2, 1, 2, -10, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "每批先求中位數，再逐筆比較。",
      "en": "Compute median before checking all readings."
    },
    "starter": "use statistics\nuse math\n# Your code\n",
    "solution": "use statistics\nuse math\nread n:Int\nstable = 0\noutliers = 0\ntotal = 0\nbest_id = -1\nbest = -1000000\nfor i in 1..n\n    read a[5]:Int\n    med = int (statistics.median a)\n    total += med\n    count = 0\n    for x in a\n        diff = math.abs (x - med)\n        if diff > 2\n            count += 1\n    outliers += count\n    if count == 0\n        stable += 1\n        if med > best\n            best = med\n            best_id = i\nif best_id == -1\n    best = 0\nsay stable\nsay n - stable\nsay outliers\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "3 0 0 0 2 2 -10 -10 -10 -10 -10 0 0 0 3 3",
        "output": "2\n1\n2\n-10\n1\n0"
      },
      {
        "input": "1 -1000 -1000 -1000 -1000 -1000",
        "output": "1\n0\n0\n-1000\n1\n-1000"
      },
      {
        "input": "1 -1000 -1000 0 1000 1000",
        "output": "0\n1\n4\n0\n-1\n0"
      },
      {
        "input": "100 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "100\n0\n0\n100000\n1\n1000"
      },
      {
        "input": "23 -435 -411 -408 -414 -418 252 270 235 260 255 465 451 431 464 450 163 171 157 154 146 -963 -929 -938 -958 -938 -929 -921 -933 -922 -932 -866 -873 -855 -857 -889 -953 -952 -950 -944 -934 496 467 495 465 491 -601 -608 -572 -571 -608 82 51 70 64 80 487 481 499 505 487 -457 -444 -458 -474 -477 816 817 836 839 821 851 847 861 852 874 -497 -493 -520 -512 -486 -306 -291 -298 -282 -285 -15 5 -8 -15 -10 643 619 642 634 647 523 552 533 530 514 -132 -103 -108 -95 -108 463 486 487 483 476 799 837 803 821 826",
        "output": "0\n23\n83\n-2\n-1\n0"
      },
      {
        "input": "91 406 405 394 399 415 -128 -151 -140 -144 -157 161 147 150 148 171 -655 -637 -660 -644 -665 -265 -232 -254 -240 -230 -716 -700 -696 -720 -726 -323 -340 -324 -336 -317 -130 -129 -98 -96 -126 -396 -382 -397 -384 -390 658 666 658 686 654 548 537 562 530 528 -557 -536 -539 -531 -559 893 880 905 877 895 631 622 626 622 611 621 613 624 635 632 131 157 154 144 151 915 912 910 884 888 -22 -13 -27 -19 -33 183 169 188 181 193 845 820 836 833 817 -29 -16 -9 -45 -25 719 685 702 706 697 431 419 449 457 445 112 88 73 109 78 5 6 -30 -11 -7 935 917 920 954 928 469 483 457 456 458 -515 -508 -534 -539 -512 307 303 322 306 328 784 808 793 787 782 -362 -363 -398 -374 -366 -446 -419 -421 -430 -446 181 163 174 167 190 194 177 182 173 199 -263 -262 -272 -264 -283 788 771 763 786 761 -143 -151 -148 -158 -134 -822 -828 -800 -824 -805 173 166 146 178 151 780 764 764 783 785 -424 -428 -405 -399 -415 -895 -882 -877 -883 -882 646 681 675 677 685 -917 -912 -897 -915 -902 -581 -574 -572 -546 -546 228 252 243 246 242 816 801 827 805 801 -720 -702 -721 -704 -707 -46 -41 -54 -26 -28 618 607 586 611 585 -466 -485 -465 -489 -465 -42 -26 -34 -51 -21 916 915 949 927 922 -533 -548 -530 -522 -559 471 446 447 469 464 622 653 619 617 649 326 327 337 312 331 641 630 655 659 659 451 473 472 452 484 369 384 381 377 389 -733 -735 -739 -709 -706 796 785 805 782 794 -766 -794 -780 -799 -793 -408 -409 -405 -418 -391 -928 -920 -960 -928 -930 166 150 159 154 179 -888 -899 -926 -913 -916 -495 -517 -499 -513 -524 446 451 433 429 425 918 923 919 916 915 -320 -322 -305 -305 -325 -707 -700 -706 -693 -683 -808 -828 -803 -824 -810 -619 -598 -619 -615 -593 234 253 215 246 253 909 923 921 918 929 -809 -780 -804 -784 -784 -65 -60 -87 -76 -60 -297 -313 -318 -301 -321 -480 -499 -503 -506 -506 785 786 794 812 805 393 425 427 391 399 925 942 928 935 913 -454 -458 -452 -473 -442 296 277 291 281 291 -365 -383 -352 -383 -376 -626 -646 -614 -649 -613 465 464 455 448 450 -381 -361 -367 -354 -359 -438 -432 -457 -429 -428 -614 -619 -628 -614 -623",
        "output": "0\n91\n326\n2706\n-1\n0"
      },
      {
        "input": "49 624 609 642 629 622 -62 -33 -57 -51 -43 -509 -523 -502 -523 -509 66 80 77 83 80 -608 -613 -613 -600 -608 33 25 17 29 29 617 636 620 634 630 752 764 728 731 764 110 111 110 111 83 372 379 382 388 392 158 150 184 167 175 832 829 817 835 830 -917 -917 -923 -913 -919 662 680 671 689 670 41 68 42 41 69 218 234 212 217 203 -92 -98 -86 -68 -67 161 134 133 140 171 -206 -226 -229 -221 -227 -272 -255 -288 -262 -258 775 765 738 739 744 149 147 161 174 160 558 561 558 571 569 109 128 130 136 121 -590 -608 -572 -575 -580 940 928 956 953 943 210 219 201 204 237 805 794 795 790 815 -637 -632 -642 -619 -620 -254 -249 -261 -240 -236 53 54 69 36 48 -864 -875 -869 -872 -855 -777 -774 -774 -792 -797 470 461 472 481 455 -62 -37 -54 -37 -55 849 819 846 842 846 -436 -439 -411 -407 -438 758 754 762 768 740 781 778 748 744 746 604 605 615 612 603 12 11 5 12 -5 756 769 760 769 758 -81 -65 -62 -86 -68 -958 -940 -919 -952 -929 401 416 388 385 411 458 449 452 461 455 -262 -292 -299 -285 -265 88 103 88 84 97 -278 -270 -273 -259 -279",
        "output": "0\n49\n164\n5588\n-1\n0"
      },
      {
        "input": "84 -131 -145 -145 -136 -147 -708 -702 -691 -689 -679 -455 -449 -433 -470 -469 -100 -111 -102 -117 -97 577 576 567 577 560 329 356 357 331 353 730 750 740 754 742 -420 -441 -451 -457 -452 -178 -163 -186 -159 -178 -196 -180 -162 -164 -187 939 944 956 935 925 755 774 768 770 757 -440 -450 -434 -447 -439 792 785 798 772 808 -871 -892 -888 -887 -886 320 332 336 321 343 272 282 252 262 270 461 491 490 458 462 475 483 503 486 507 -53 -48 -34 -47 -40 -437 -457 -468 -449 -450 -17 -42 -55 -19 -46 145 147 140 141 138 193 174 177 191 173 402 399 425 395 405 -351 -331 -327 -325 -314 -957 -933 -930 -931 -965 549 558 568 581 589 674 650 671 665 675 -285 -308 -282 -307 -310 -198 -198 -224 -217 -205 839 866 840 849 863 810 800 813 785 803 912 890 895 902 904 549 552 552 570 546 709 713 717 699 698 -540 -515 -532 -542 -528 80 89 80 100 114 159 163 157 132 170 -416 -446 -419 -426 -415 255 232 255 231 245 613 624 622 626 598 -347 -354 -344 -350 -374 -466 -460 -460 -454 -450 615 619 604 617 603 888 914 892 892 912 730 723 728 755 736 -524 -495 -497 -506 -509 408 406 414 415 418 101 86 86 85 88 -678 -660 -674 -685 -666 33 19 35 29 37 146 166 175 161 151 -261 -257 -244 -233 -252 -862 -860 -855 -881 -852 -73 -65 -75 -64 -71 -181 -189 -200 -219 -184 798 822 810 808 815 -389 -408 -416 -403 -404 335 336 316 342 340 919 906 900 891 893 -536 -573 -570 -535 -540 714 712 718 699 717 -23 -5 -9 -21 -22 490 474 472 468 495 -731 -716 -719 -732 -730 35 30 15 36 5 194 226 210 227 218 -368 -389 -360 -385 -366 205 181 210 198 203 -300 -285 -271 -277 -286 -717 -719 -720 -725 -727 16 19 0 24 -2 173 200 194 200 187 -483 -495 -478 -455 -463 873 902 894 906 890 346 365 365 363 375 -612 -600 -607 -594 -614 759 757 734 761 743 -208 -222 -219 -211 -223 -779 -770 -780 -757 -793 -646 -654 -645 -659 -630 84 85 96 68 69 -1 2 -8 10 -13",
        "output": "0\n84\n281\n5584\n-1\n0"
      },
      {
        "input": "15 -624 -651 -628 -638 -632 838 844 835 818 822 780 795 791 809 783 -311 -306 -302 -306 -295 345 321 314 328 341 430 416 396 406 415 664 660 694 680 695 -198 -218 -190 -198 -213 15 9 24 -1 2 -190 -204 -195 -185 -198 -591 -612 -594 -621 -613 720 711 710 743 715 -92 -82 -69 -79 -96 687 649 649 685 667 403 401 426 398 391",
        "output": "0\n15\n55\n2816\n-1\n0"
      },
      {
        "input": "91 764 729 745 759 755 -332 -366 -368 -369 -362 843 851 854 872 876 -598 -629 -599 -629 -599 -836 -858 -823 -827 -840 333 338 352 345 363 -460 -449 -475 -463 -455 -740 -741 -712 -741 -715 -489 -486 -488 -479 -503 -654 -629 -647 -647 -625 -707 -723 -736 -707 -725 -350 -347 -367 -367 -371 122 106 106 101 95 -505 -538 -510 -506 -542 72 103 80 69 68 -222 -194 -202 -199 -229 -278 -271 -249 -275 -280 -15 1 0 -39 -21 -547 -569 -565 -560 -559 172 163 173 148 162 235 204 238 216 226 844 816 832 834 821 721 689 699 717 707 296 304 307 308 313 -613 -612 -647 -641 -618 -518 -495 -499 -494 -496 447 443 435 450 446 258 284 262 278 269 -176 -193 -186 -194 -192 -693 -687 -720 -701 -703 -237 -272 -245 -261 -261 -120 -108 -88 -119 -89 823 839 817 825 817 699 695 696 675 687 -345 -331 -368 -345 -347 -440 -455 -453 -470 -442 -202 -223 -209 -224 -223 454 487 487 478 479 233 257 222 239 226 108 101 107 69 108 717 724 711 725 711 724 695 699 706 699 -276 -294 -289 -292 -305 556 548 560 576 573 257 258 239 258 260 -715 -692 -705 -689 -696 -192 -213 -212 -200 -220 42 72 48 39 63 -598 -573 -600 -564 -590 111 140 139 142 134 -662 -653 -673 -686 -659 906 901 888 877 910 -508 -483 -501 -491 -482 50 32 39 41 26 247 276 257 266 284 73 75 89 86 99 -286 -287 -285 -272 -279 221 241 213 253 248 230 233 209 230 241 723 731 742 750 724 437 409 431 442 416 -309 -322 -306 -333 -324 392 386 360 364 364 -332 -338 -331 -345 -319 -505 -506 -506 -520 -499 738 722 725 716 733 731 698 728 707 710 688 676 686 685 680 820 812 830 823 827 -576 -543 -540 -545 -577 99 71 93 80 100 -919 -931 -937 -907 -935 490 481 503 483 473 546 558 566 565 571 900 912 901 885 899 642 638 642 666 654 900 882 891 901 909 427 439 419 416 442 -340 -319 -325 -327 -340 -700 -701 -698 -685 -689 889 884 872 895 891 -302 -313 -296 -296 -281 903 934 941 937 923 693 703 693 726 722 177 211 185 213 186 -713 -713 -716 -730 -730 -845 -817 -845 -821 -831 -108 -100 -133 -132 -121 764 743 748 750 770 -120 -136 -123 -135 -143 344 329 346 349 327",
        "output": "0\n91\n300\n4715\n-1\n0"
      },
      {
        "input": "71 349 358 326 361 353 29 48 35 30 35 237 254 262 250 244 -615 -617 -615 -626 -610 312 292 300 302 312 -304 -295 -288 -286 -274 427 436 421 430 448 -517 -524 -535 -511 -506 -458 -429 -425 -451 -446 942 920 947 925 917 -690 -694 -700 -714 -680 13 42 14 46 31 656 661 681 686 664 -536 -533 -531 -547 -557 914 897 915 910 909 459 469 450 477 453 -531 -522 -519 -519 -541 -559 -572 -542 -568 -558 -853 -851 -847 -850 -875 436 437 464 435 459 692 699 728 696 724 -604 -634 -627 -629 -635 284 292 317 286 296 -554 -547 -532 -528 -541 914 931 950 947 925 -500 -501 -496 -486 -503 918 888 902 902 904 606 595 609 624 599 -894 -895 -882 -903 -884 -307 -319 -327 -319 -335 206 205 173 177 196 -905 -901 -917 -899 -923 617 599 598 615 613 -596 -597 -599 -606 -581 611 614 634 649 611 324 335 354 322 359 939 904 901 939 903 -499 -522 -512 -508 -513 -797 -803 -810 -799 -809 428 427 417 418 429 255 235 260 263 264 -600 -580 -597 -599 -589 120 120 115 123 106 -62 -58 -47 -49 -62 563 593 596 572 567 -99 -98 -80 -89 -104 857 862 881 857 855 -41 -50 -48 -40 -54 -571 -557 -571 -580 -560 956 917 947 934 947 -235 -234 -200 -227 -228 -288 -298 -276 -296 -298 210 182 196 178 190 -581 -595 -579 -589 -600 -582 -585 -557 -561 -595 113 118 117 140 140 -693 -677 -693 -699 -703 715 740 736 750 742 218 231 242 236 223 -285 -270 -274 -281 -261 406 419 397 409 404 -484 -478 -490 -471 -463 501 482 497 472 471 81 100 112 100 89 790 821 808 783 811 -425 -401 -388 -424 -403 847 838 832 838 828 -182 -166 -165 -175 -175 565 569 593 575 587 200 188 201 186 203 696 713 683 709 714",
        "output": "0\n71\n240\n3650\n-1\n0"
      },
      {
        "input": "33 265 248 255 239 233 716 689 682 717 684 220 227 209 236 246 269 281 284 249 279 -721 -706 -704 -705 -722 -859 -853 -847 -847 -856 317 347 342 333 343 -308 -305 -288 -320 -320 478 486 494 504 476 320 315 341 338 327 -63 -77 -82 -77 -58 -308 -314 -333 -311 -301 -287 -285 -286 -280 -300 489 476 471 486 474 -87 -99 -99 -68 -101 627 659 623 651 652 -841 -826 -819 -827 -823 -798 -819 -825 -790 -823 -324 -323 -307 -320 -331 187 178 194 169 198 -552 -524 -545 -534 -545 166 160 150 152 157 830 839 835 837 831 221 214 230 220 220 -602 -615 -606 -595 -622 -760 -791 -786 -777 -793 527 535 530 532 523 -828 -840 -808 -822 -838 -67 -64 -61 -66 -60 -104 -110 -82 -92 -96 631 622 606 629 607 -528 -528 -553 -544 -533 780 767 788 785 784",
        "output": "0\n33\n112\n-1006\n-1\n0"
      },
      {
        "input": "79 314 310 317 285 303 -819 -823 -820 -812 -790 876 873 852 860 873 -555 -572 -544 -541 -541 -137 -161 -128 -140 -157 611 580 582 582 602 672 672 645 650 651 874 869 879 877 845 -273 -285 -293 -278 -274 863 866 893 867 865 -350 -374 -350 -357 -355 -672 -671 -645 -673 -664 333 327 321 309 308 309 322 324 318 313 -349 -361 -349 -334 -339 -577 -549 -549 -574 -544 -382 -375 -396 -382 -404 848 840 836 842 838 915 928 940 920 912 -348 -327 -338 -363 -330 567 561 538 558 546 -684 -694 -676 -692 -702 -453 -421 -442 -448 -445 -589 -560 -561 -589 -562 -326 -299 -319 -292 -327 -698 -696 -698 -712 -708 -931 -922 -920 -911 -911 440 466 468 451 436 -932 -956 -930 -934 -949 171 132 155 164 131 663 688 691 680 675 -146 -130 -133 -140 -131 400 414 434 423 399 -899 -891 -889 -874 -877 -73 -64 -70 -57 -67 378 360 368 357 393 -328 -328 -345 -355 -362 -818 -793 -804 -801 -786 -541 -525 -532 -534 -528 29 -6 12 5 26 -663 -664 -651 -653 -649 -662 -657 -649 -647 -649 111 133 141 120 117 800 826 814 810 800 -318 -305 -292 -297 -313 -692 -701 -699 -687 -680 501 476 493 491 496 -206 -192 -208 -184 -199 356 376 373 365 338 119 137 136 132 127 246 265 267 255 237 741 755 746 736 730 898 877 896 891 864 -870 -842 -834 -868 -849 -141 -119 -148 -143 -124 -729 -717 -725 -717 -725 858 872 888 868 889 -524 -529 -534 -552 -559 336 337 352 329 342 -667 -639 -665 -670 -652 -478 -483 -484 -490 -494 -569 -568 -579 -553 -577 -204 -194 -190 -200 -196 -417 -412 -414 -429 -432 -781 -785 -765 -766 -784 609 602 581 585 610 872 880 878 876 855 49 71 74 63 46 -815 -817 -825 -816 -836 -499 -502 -515 -507 -515 -814 -799 -828 -836 -817 178 176 165 197 161 -531 -530 -542 -542 -521 890 871 892 866 872 771 754 765 756 790 -928 -929 -911 -944 -920 -690 -662 -681 -665 -682 913 907 907 878 907 282 308 288 316 313",
        "output": "0\n79\n270\n-5124\n-1\n0"
      },
      {
        "input": "18 -129 -102 -101 -101 -123 -623 -595 -589 -616 -606 -46 -54 -65 -50 -61 -936 -927 -926 -939 -938 243 262 249 276 242 900 924 913 925 905 -72 -98 -79 -100 -72 -604 -597 -612 -621 -591 604 597 583 573 590 48 60 56 57 75 61 54 78 56 48 -162 -165 -172 -185 -188 -880 -873 -892 -862 -864 -932 -904 -914 -917 -904 921 923 926 922 948 -881 -852 -849 -882 -852 894 905 901 907 914 136 114 126 140 124",
        "output": "0\n18\n62\n-1373\n-1\n0"
      },
      {
        "input": "40 -326 -314 -308 -325 -306 853 851 868 853 836 147 126 152 142 153 -230 -202 -230 -208 -202 -397 -413 -389 -404 -385 -35 -47 -36 -45 -41 857 828 835 841 823 -700 -695 -697 -701 -692 -22 -17 -42 -53 -17 347 363 346 363 351 939 925 925 923 925 172 178 190 185 189 -109 -106 -88 -93 -115 564 569 579 589 562 -892 -906 -886 -902 -884 639 648 647 650 646 -388 -389 -376 -373 -390 -820 -841 -833 -855 -825 719 722 700 720 688 416 416 443 439 425 -551 -547 -524 -541 -526 -548 -575 -558 -540 -548 857 855 854 868 879 -525 -525 -522 -514 -514 -91 -111 -97 -100 -89 -594 -607 -598 -622 -593 460 476 486 477 448 -803 -805 -794 -806 -807 878 890 877 870 895 -684 -687 -687 -687 -724 -290 -289 -282 -278 -287 -410 -383 -406 -398 -400 -595 -581 -593 -578 -582 -748 -732 -733 -739 -733 821 810 819 833 831 -119 -103 -117 -123 -108 -214 -246 -214 -216 -248 321 351 329 319 350 -253 -252 -248 -269 -250 -357 -335 -347 -332 -339",
        "output": "0\n40\n129\n-1605\n-1\n0"
      },
      {
        "input": "17 -310 -297 -296 -332 -322 901 911 899 915 896 558 572 596 576 580 538 548 560 557 565 -466 -483 -459 -459 -461 407 396 397 404 387 -500 -494 -517 -516 -519 -71 -76 -45 -72 -72 313 320 323 349 311 194 186 176 210 209 926 913 931 929 905 -170 -170 -178 -194 -165 341 322 335 317 311 -214 -237 -209 -217 -226 -947 -956 -953 -945 -952 866 859 887 887 877 -258 -272 -265 -277 -245",
        "output": "0\n17\n59\n2107\n-1\n0"
      },
      {
        "input": "92 877 867 872 863 861 -363 -357 -367 -349 -347 -226 -219 -220 -254 -238 932 956 930 949 934 902 897 889 904 874 -936 -938 -929 -922 -907 -338 -327 -321 -333 -312 941 956 941 957 925 944 953 960 940 953 -795 -789 -816 -791 -807 -397 -364 -377 -395 -384 -45 -28 -51 -53 -46 -222 -197 -198 -226 -205 -261 -251 -265 -278 -256 -179 -213 -186 -199 -176 -208 -204 -212 -231 -202 -808 -779 -811 -808 -804 -46 -49 -47 -29 -58 675 669 677 702 669 433 446 422 445 421 -570 -574 -576 -592 -572 728 742 709 720 736 -446 -454 -433 -462 -454 -209 -229 -222 -202 -222 204 222 216 198 220 562 561 540 548 558 580 571 559 575 557 -395 -395 -390 -391 -386 457 440 460 472 442 845 880 842 857 844 -512 -540 -525 -541 -509 -595 -624 -590 -589 -610 785 784 781 778 790 622 632 601 635 630 649 632 659 659 633 696 692 703 704 695 74 49 74 78 62 -935 -934 -932 -928 -917 214 251 249 225 216 -886 -882 -889 -860 -880 -799 -801 -799 -799 -805 -743 -770 -763 -756 -747 490 504 478 492 481 -12 -24 -23 -3 3 269 254 258 255 251 796 773 780 760 764 504 538 502 532 530 892 895 905 878 906 242 252 274 277 244 581 564 557 564 586 830 831 830 848 818 14 49 37 17 30 -539 -503 -536 -515 -511 -488 -472 -494 -490 -470 -581 -572 -575 -557 -588 -776 -787 -788 -784 -774 -884 -896 -864 -861 -876 668 666 686 667 655 -331 -299 -305 -334 -328 270 263 277 263 279 -388 -407 -406 -390 -406 150 140 120 139 139 -931 -922 -949 -946 -921 721 702 686 709 682 -520 -546 -538 -539 -554 -224 -202 -216 -227 -205 -784 -784 -790 -798 -786 748 748 782 785 755 855 880 877 870 884 493 474 487 455 472 857 835 848 853 845 782 787 787 793 773 63 47 38 74 51 -140 -149 -136 -148 -138 915 923 926 930 917 -239 -220 -211 -200 -228 -832 -841 -802 -840 -806 -676 -695 -714 -707 -691 951 954 930 952 939 682 677 693 688 687 699 677 710 710 691 -684 -677 -671 -686 -672 75 77 76 66 54 -64 -65 -63 -64 -92 584 584 565 566 591 847 846 874 855 872 741 741 724 741 739 -191 -197 -190 -183 -169 -673 -660 -650 -681 -672 380 407 405 392 402 -936 -957 -927 -926 -942 -735 -761 -749 -724 -747",
        "output": "0\n92\n312\n5701\n-1\n0"
      },
      {
        "input": "9 -577 -569 -595 -562 -572 485 477 505 482 497 -224 -251 -224 -237 -237 606 627 607 620 632 -762 -776 -749 -742 -763 -382 -370 -350 -367 -347 679 677 656 683 669 -392 -404 -385 -401 -368 122 131 99 93 95",
        "output": "0\n9\n33\n-449\n-1\n0"
      },
      {
        "input": "29 175 176 150 175 146 321 321 332 320 328 -90 -69 -102 -79 -86 384 386 405 373 401 -513 -507 -512 -541 -537 -687 -687 -672 -687 -708 81 80 58 57 79 550 540 523 542 527 726 727 736 701 737 364 364 379 360 362 662 680 666 695 680 751 741 765 741 752 -657 -643 -648 -630 -639 -187 -161 -169 -167 -160 63 71 84 72 98 -357 -361 -348 -354 -330 -228 -217 -244 -228 -205 -555 -563 -554 -567 -564 -62 -79 -48 -61 -61 359 369 381 362 366 452 454 458 484 471 669 671 680 666 684 759 764 753 731 733 527 543 542 534 521 852 855 828 854 858 -402 -405 -400 -407 -386 -65 -63 -51 -59 -55 -954 -943 -951 -958 -959 -534 -566 -567 -532 -549",
        "output": "0\n29\n90\n2465\n-1\n0"
      },
      {
        "input": "25 -840 -845 -846 -850 -866 905 914 910 920 889 -318 -315 -316 -295 -317 -527 -526 -493 -513 -498 774 786 752 773 761 -957 -931 -931 -941 -954 -2 -23 -20 -2 16 633 641 653 666 661 -617 -614 -602 -596 -590 -369 -349 -368 -352 -334 -540 -542 -542 -545 -537 -816 -832 -845 -822 -843 -892 -890 -863 -863 -862 484 460 456 473 452 -867 -841 -854 -860 -846 -512 -483 -519 -521 -495 555 589 594 592 584 676 674 673 652 678 421 390 419 417 412 -952 -961 -966 -967 -961 -190 -176 -208 -199 -189 -186 -205 -196 -201 -207 -154 -155 -160 -178 -159 -481 -501 -489 -489 -490 379 371 359 349 375",
        "output": "0\n25\n82\n-4328\n-1\n0"
      },
      {
        "input": "37 -678 -648 -666 -665 -655 299 305 312 301 309 218 209 211 182 196 444 421 439 439 408 -611 -587 -607 -594 -623 -677 -694 -711 -673 -712 224 234 222 233 207 202 206 201 195 197 255 273 260 273 262 652 669 654 636 634 -691 -674 -670 -691 -673 644 626 619 633 646 -403 -419 -411 -416 -389 -624 -590 -609 -604 -617 273 280 280 296 307 -159 -169 -175 -187 -190 39 64 66 58 58 691 682 716 712 680 582 588 575 615 584 -870 -879 -869 -902 -872 51 26 60 60 25 -468 -475 -465 -459 -490 -917 -917 -922 -935 -921 -531 -551 -523 -513 -542 -58 -24 -51 -34 -51 502 476 488 499 470 474 478 459 469 473 -263 -239 -231 -246 -235 535 541 562 526 526 -190 -176 -196 -174 -179 -471 -451 -449 -447 -446 908 884 897 884 920 -865 -846 -853 -847 -853 -13 -12 -13 -18 -8 -579 -575 -568 -567 -565 -208 -227 -194 -198 -207 39 6 39 24 30",
        "output": "0\n37\n126\n-2174\n-1\n0"
      },
      {
        "input": "30 828 820 827 810 805 405 396 406 409 398 -822 -829 -829 -828 -813 484 493 492 485 497 225 225 246 235 221 -164 -150 -153 -139 -150 825 838 805 839 829 -946 -944 -916 -923 -926 -203 -192 -197 -222 -227 474 483 475 459 455 -662 -678 -684 -698 -668 798 781 763 798 799 -30 -43 -69 -57 -40 779 805 782 805 787 -909 -906 -885 -906 -902 -603 -615 -627 -602 -596 -484 -511 -507 -479 -490 -763 -765 -783 -774 -787 733 755 746 754 751 -527 -498 -505 -496 -514 925 911 920 917 916 -335 -338 -359 -352 -333 649 647 641 626 642 -753 -731 -755 -724 -734 320 303 310 298 322 -38 -48 -65 -68 -73 829 830 821 825 846 654 687 664 678 684 -487 -505 -520 -506 -519 582 551 587 561 575",
        "output": "0\n30\n105\n1783\n-1\n0"
      },
      {
        "input": "42 -112 -101 -95 -116 -118 -194 -226 -191 -208 -187 -629 -610 -637 -635 -633 -251 -259 -258 -280 -261 296 298 298 313 309 280 279 269 288 295 370 365 382 395 404 -908 -904 -890 -911 -903 828 844 832 847 843 -196 -203 -212 -203 -195 -165 -156 -164 -156 -159 -408 -405 -413 -394 -378 -391 -396 -402 -422 -395 -472 -463 -455 -443 -457 -873 -866 -875 -853 -850 -791 -759 -771 -786 -763 359 367 355 384 370 343 325 317 331 334 -651 -634 -668 -640 -640 -38 -42 -30 -50 -39 -255 -268 -243 -278 -262 -178 -210 -179 -183 -202 -174 -169 -173 -161 -169 813 810 807 788 793 -304 -337 -319 -314 -314 -740 -727 -731 -705 -732 -72 -50 -84 -49 -64 124 118 142 137 112 19 1 11 -11 -13 -455 -445 -475 -458 -458 -246 -236 -225 -230 -235 -664 -704 -702 -684 -689 33 42 62 35 50 -402 -369 -383 -391 -403 -90 -76 -99 -80 -75 31 31 24 22 36 660 690 655 687 684 -750 -768 -742 -767 -758 -884 -866 -880 -864 -889 468 440 440 443 447 -172 -145 -158 -135 -143 74 78 99 96 81",
        "output": "0\n42\n148\n-6683\n-1\n0"
      },
      {
        "input": "4 -241 -244 -216 -214 -227 420 420 424 418 443 11 8 1 -4 0 587 579 585 554 588",
        "output": "0\n4\n12\n779\n-1\n0"
      },
      {
        "input": "67 896 892 902 926 901 776 803 777 773 795 -493 -480 -495 -503 -508 219 215 200 216 217 463 469 471 433 448 113 104 122 112 107 769 768 757 793 759 381 397 371 399 398 -357 -346 -331 -349 -343 700 697 702 724 732 -309 -307 -314 -321 -307 181 202 217 218 188 -324 -344 -345 -324 -351 262 263 248 261 270 -818 -822 -808 -846 -833 240 231 214 202 204 -218 -223 -244 -230 -233 -856 -844 -865 -866 -844 -207 -203 -212 -238 -212 -927 -923 -940 -928 -926 -918 -924 -931 -945 -930 -765 -770 -778 -758 -794 -685 -671 -696 -685 -694 56 29 39 38 43 238 239 264 246 243 774 762 781 781 757 -399 -384 -379 -371 -384 812 830 836 803 837 726 717 740 726 745 -524 -525 -500 -519 -504 147 150 148 163 173 -834 -853 -826 -846 -856 -790 -779 -761 -771 -763 -125 -160 -137 -153 -138 -315 -315 -277 -278 -283 900 891 923 904 918 -540 -525 -549 -524 -544 -316 -327 -294 -317 -323 30 52 56 27 38 864 866 897 866 896 837 832 800 800 805 -315 -306 -286 -291 -285 35 24 46 36 51 -654 -663 -649 -647 -662 -588 -568 -601 -574 -579 -497 -486 -473 -480 -505 -179 -160 -182 -181 -165 -662 -638 -643 -677 -672 -374 -382 -378 -373 -353 -273 -272 -299 -303 -303 -791 -771 -775 -776 -759 475 449 460 451 470 687 660 679 663 692 629 638 656 624 654 -820 -788 -800 -787 -788 -556 -591 -572 -579 -567 -801 -801 -794 -799 -818 -891 -891 -874 -898 -906 -501 -475 -480 -482 -497 585 577 566 575 561 262 239 247 239 240 23 11 30 22 45 -784 -788 -774 -808 -775 -209 -196 -202 -231 -196 605 623 601 600 614 -936 -934 -937 -905 -929 -157 -167 -149 -150 -160",
        "output": "0\n67\n225\n-6989\n-1\n0"
      },
      {
        "input": "79 -92 -77 -85 -64 -87 500 502 486 523 494 -28 -22 -33 -17 -17 -520 -517 -496 -492 -524 142 120 126 138 115 -402 -393 -369 -376 -382 183 172 190 163 195 -865 -867 -846 -854 -851 550 543 538 549 554 -514 -531 -538 -531 -510 -175 -171 -173 -142 -145 719 730 734 725 707 -607 -598 -582 -601 -608 473 454 480 476 466 124 126 125 127 138 670 656 679 670 667 -162 -139 -138 -132 -150 833 825 835 839 831 -501 -521 -514 -530 -501 -907 -916 -916 -903 -911 79 83 86 75 66 -870 -876 -874 -842 -840 260 277 265 265 274 -420 -452 -434 -449 -447 -720 -738 -735 -739 -732 676 698 706 700 700 455 441 454 435 443 -305 -280 -297 -282 -310 -947 -928 -926 -955 -961 521 503 515 520 543 196 190 162 191 166 427 421 438 436 450 27 55 53 48 27 -803 -789 -781 -795 -803 -721 -722 -721 -708 -709 458 449 456 444 424 -187 -171 -166 -178 -192 22 44 33 31 42 785 807 773 798 776 -655 -656 -672 -682 -663 405 373 408 382 373 -818 -825 -845 -847 -834 -407 -406 -422 -397 -384 722 683 720 695 721 237 219 212 212 223 -438 -423 -439 -416 -440 107 121 99 137 98 851 848 876 866 863 -925 -910 -911 -898 -915 -692 -684 -697 -711 -685 532 518 499 513 506 -813 -819 -826 -843 -846 -609 -624 -592 -628 -604 -401 -378 -377 -404 -370 -798 -831 -824 -835 -806 -443 -409 -438 -423 -409 -918 -926 -908 -948 -927 718 681 707 681 694 -819 -815 -829 -794 -810 -673 -646 -670 -668 -639 -673 -669 -671 -668 -690 -819 -822 -852 -844 -831 -590 -615 -591 -587 -587 179 173 167 197 198 473 481 490 458 488 871 872 892 879 888 -433 -428 -460 -464 -466 -106 -105 -105 -101 -95 926 924 954 939 949 -649 -630 -616 -632 -616 -840 -814 -840 -814 -838 -886 -891 -899 -898 -886 691 692 687 669 681 -410 -421 -415 -404 -431 332 338 314 324 318 114 95 97 86 102 844 854 859 840 867 -593 -569 -588 -596 -589 852 831 835 825 838",
        "output": "0\n79\n274\n-8244\n-1\n0"
      },
      {
        "input": "31 383 372 371 406 397 613 625 643 604 640 -829 -861 -856 -865 -836 32 35 17 37 14 -908 -918 -895 -907 -888 375 373 372 400 368 333 328 356 361 332 -887 -899 -908 -927 -926 -862 -854 -854 -836 -869 700 702 686 675 689 908 884 890 905 875 172 179 185 171 174 195 187 200 189 200 551 521 545 553 553 953 931 952 963 949 -924 -924 -911 -931 -941 625 610 616 628 613 155 184 179 179 184 -527 -550 -523 -523 -526 698 702 683 689 695 -141 -113 -134 -129 -114 145 158 160 155 149 -743 -762 -753 -751 -764 -539 -556 -564 -535 -567 912 914 925 915 928 411 394 400 414 387 222 229 218 215 203 -505 -486 -509 -504 -491 343 365 358 360 339 533 529 525 544 528 929 958 968 965 940",
        "output": "0\n31\n107\n3303\n-1\n0"
      },
      {
        "input": "45 -84 -70 -107 -106 -75 -404 -401 -401 -422 -393 630 633 641 654 638 671 653 672 659 667 -549 -546 -516 -529 -537 -201 -175 -198 -165 -193 -919 -945 -924 -912 -939 -633 -638 -651 -662 -638 -843 -830 -837 -810 -840 -107 -137 -116 -110 -101 686 684 655 682 661 182 177 172 195 179 -898 -890 -884 -919 -908 -761 -797 -785 -761 -800 -522 -483 -485 -495 -497 -397 -410 -404 -400 -396 588 613 582 582 605 -610 -616 -629 -620 -603 48 13 16 19 45 -199 -191 -168 -183 -178 449 424 445 413 453 251 267 287 275 273 307 316 305 304 326 -276 -289 -281 -295 -297 -284 -281 -285 -284 -260 -331 -342 -342 -330 -340 531 530 539 555 536 482 459 465 486 497 -51 -72 -35 -44 -44 -311 -308 -307 -311 -302 -787 -805 -783 -791 -791 -194 -201 -202 -203 -196 -788 -789 -756 -757 -776 -908 -926 -919 -913 -921 941 955 932 940 930 -643 -653 -641 -640 -657 17 29 34 16 32 163 198 168 196 175 949 957 933 944 931 -199 -165 -184 -168 -175 -774 -803 -781 -794 -780 128 128 140 164 127 127 89 118 89 127 38 53 29 38 56 -448 -420 -412 -433 -428",
        "output": "0\n45\n157\n-5892\n-1\n0"
      },
      {
        "input": "14 -124 -119 -115 -120 -116 -398 -394 -404 -421 -414 -851 -873 -862 -846 -873 857 849 829 830 835 -195 -178 -193 -182 -193 -93 -102 -115 -88 -81 -76 -45 -59 -74 -73 -371 -351 -333 -335 -352 -205 -197 -179 -211 -187 -363 -355 -385 -360 -357 -145 -157 -148 -150 -168 168 196 199 198 173 798 798 806 829 798 -526 -531 -528 -511 -536",
        "output": "0\n14\n46\n-1501\n-1\n0"
      },
      {
        "input": "84 769 786 768 793 783 458 473 490 486 469 544 538 521 536 550 -311 -309 -309 -322 -340 -407 -430 -433 -433 -405 877 849 842 870 875 120 129 146 132 120 855 856 861 873 874 -431 -442 -442 -436 -428 -281 -305 -282 -278 -290 932 916 943 926 928 110 111 119 120 140 322 322 338 343 330 -791 -798 -800 -792 -796 114 119 122 87 97 482 476 472 497 498 -42 -67 -74 -78 -72 447 443 455 443 476 345 362 343 327 355 -661 -666 -673 -683 -674 -153 -150 -138 -120 -137 376 356 358 374 346 -453 -460 -462 -461 -482 -717 -725 -711 -722 -710 934 915 934 917 917 346 345 342 341 341 -833 -834 -814 -810 -812 525 540 512 503 532 735 732 745 719 736 260 228 240 256 225 779 772 765 767 773 -617 -642 -624 -654 -617 781 776 796 773 770 -603 -572 -577 -588 -598 -306 -308 -321 -338 -318 211 205 212 202 221 -766 -761 -766 -777 -781 -934 -936 -937 -914 -939 -475 -487 -505 -482 -486 -312 -308 -315 -325 -308 645 626 647 655 660 -421 -452 -450 -451 -458 169 164 177 193 172 675 675 660 678 647 781 784 802 798 773 382 384 357 392 389 724 762 725 723 759 892 920 914 894 900 -456 -433 -437 -451 -452 266 296 269 268 294 -317 -324 -307 -317 -295 120 117 128 115 96 638 603 616 631 624 276 255 284 263 257 -395 -398 -397 -393 -375 27 18 33 21 36 239 237 222 236 212 -421 -396 -422 -417 -413 598 605 580 579 607 -844 -828 -852 -848 -824 -448 -452 -465 -459 -458 -475 -488 -466 -491 -461 -798 -798 -825 -832 -805 -772 -772 -766 -777 -788 -159 -142 -151 -138 -137 311 312 313 305 293 765 794 765 778 791 750 736 737 727 741 -582 -557 -574 -586 -551 -74 -46 -49 -72 -56 15 -7 -1 -14 -15 623 595 611 614 623 14 18 -10 7 2 602 568 599 592 583 19 22 18 10 14 -608 -582 -582 -577 -597 -172 -167 -159 -155 -148 -204 -192 -202 -192 -213 -375 -375 -373 -388 -397 587 564 594 588 593 -712 -730 -701 -705 -725 -743 -727 -746 -743 -723 239 248 229 249 260 -799 -829 -811 -837 -813",
        "output": "0\n84\n282\n2699\n-1\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 0 0 0 2 2 -10 -10 -10 -10 -10 0 0 0 3",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "statistics",
      "math"
    ],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-robust-measurement-5",
    "topic": "robust-measurement",
    "category": "math-library",
    "level": 5,
    "title": {
      "zh": "聲音訊號振幅分析",
      "en": "Audio amplitude batches"
    },
    "description": {
      "zh": "品質檢查員針對n批產品，每批收集五個振幅的整數測量值。測量可能出現極端值，故使用中位數作代表：將五個值由小到大排列後的第三個值。原始資料可能含負值或重複值，不可直接把讀入順序的第三筆當中位數。\n\n以該批中位數M為基準，任一測量值與M的絕對差嚴格大於12時，該筆為離群值。完全沒有離群值的批次才算穩定。統計穩定批數、不穩定批數、全部批次離群值總筆數、所有中位數總和，以及穩定批次中中位數最大的批號及中位數。平手取最早，沒有穩定批次則編號−1、值0。\n\n恰好相差12不算離群。五筆完全相同時必定穩定，中位數本身不會是離群值。即使某批不穩定，其中位數仍須加進總和，離群值也須計入總數。選最佳時不可把負中位數排除。SE解法須使用statistics.median與math.abs。不同批次分別計算中位數，不能將全部測量資料混在一起排序。",
      "en": "Each batch has five signed readings. Median is the third sorted value. Outlier iff abs(reading-median)>12; stable iff zero outliers. Report stable/unstable counts,total outliers,sum of all medians,earliest highest stable batch and median or -1,0. SE requires statistics.median and math.abs."
    },
    "variables": {
      "zh": "n批數、a_(i,j)第i批第j次測量、M_i中位數、C_i離群筆數、R穩定數、O離群總數、S中位數和。",
      "en": "n,a_(i,j),M_i median,C_i outliers,R stable,O total outliers,S median sum."
    },
    "definition": {
      "zh": "M_i=排序後第3項；C_i=Σ_{j=1..5}[abs(a_(i,j)−M_i)>12]；R=Σ[C_i=0]，O=ΣC_i，S=ΣM_i；最佳為C_i=0時最大M_i，平手最小i。",
      "en": "M_i median,C_i=count(abs(a-M_i)>12); R=count C_i=0,O=sum C_i,S=sum M_i; earliest stable max."
    },
    "input": {
      "zh": "n，接n組五整數；1≤n≤100，−1000≤a_(i,j)≤1000。",
      "en": "n then five values per batch; n1..100,values ±1000."
    },
    "output": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "outputFields": {
      "zh": "六行R、n−R、O、S、最佳批號、最佳中位數（無穩定時−1及0）。",
      "en": "Six lines R,n-R,O,S,best ID,best median or -1,0."
    },
    "sampleExplanation": {
      "zh": "範例一依照上述規則計算，輸出各欄位依序為 2、1、2、-10、1、0。",
      "en": "Example 1 gives 2, 1, 2, -10, 1, 0 in the stated order."
    },
    "hint": {
      "zh": "每批先求中位數，再逐筆比較。",
      "en": "Compute median before checking all readings."
    },
    "starter": "use statistics\nuse math\n# Your code\n",
    "solution": "use statistics\nuse math\nread n:Int\nstable = 0\noutliers = 0\ntotal = 0\nbest_id = -1\nbest = -1000000\nfor i in 1..n\n    read a[5]:Int\n    med = int (statistics.median a)\n    total += med\n    count = 0\n    for x in a\n        diff = math.abs (x - med)\n        if diff > 12\n            count += 1\n    outliers += count\n    if count == 0\n        stable += 1\n        if med > best\n            best = med\n            best_id = i\nif best_id == -1\n    best = 0\nsay stable\nsay n - stable\nsay outliers\nsay total\nsay best_id\nsay best",
    "cases": [
      {
        "input": "3 0 0 0 12 12 -10 -10 -10 -10 -10 0 0 0 13 13",
        "output": "2\n1\n2\n-10\n1\n0"
      },
      {
        "input": "1 -1000 -1000 -1000 -1000 -1000",
        "output": "1\n0\n0\n-1000\n1\n-1000"
      },
      {
        "input": "1 -1000 -1000 0 1000 1000",
        "output": "0\n1\n4\n0\n-1\n0"
      },
      {
        "input": "100 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "100\n0\n0\n100000\n1\n1000"
      },
      {
        "input": "85 -127 -151 -132 -152 -128 -889 -864 -867 -881 -893 839 869 838 857 855 214 240 219 225 247 -7 -14 -27 -10 -41 54 81 56 83 79 231 256 239 252 258 -438 -419 -424 -430 -431 -281 -257 -256 -279 -246 -399 -425 -425 -428 -411 -949 -931 -943 -937 -945 -338 -363 -351 -349 -363 233 233 229 233 205 767 758 761 763 745 932 945 925 944 933 -795 -765 -794 -761 -765 161 150 156 153 160 -651 -675 -672 -671 -658 -902 -890 -897 -907 -882 484 456 448 471 482 756 753 774 783 764 -546 -533 -535 -525 -532 -461 -467 -490 -463 -481 893 891 876 889 869 476 439 444 436 441 -762 -760 -746 -753 -739 -815 -831 -816 -813 -827 380 381 390 373 367 -254 -255 -283 -265 -255 -914 -946 -923 -932 -952 -725 -720 -709 -696 -720 454 492 476 484 477 -528 -549 -560 -563 -534 -865 -829 -863 -831 -856 -912 -920 -948 -942 -940 -837 -842 -841 -867 -833 877 864 894 860 891 555 580 567 564 561 495 500 509 476 505 -406 -377 -374 -400 -383 715 708 695 727 716 0 2 0 -4 -10 733 745 709 723 732 -644 -613 -621 -623 -618 409 370 380 383 394 148 173 166 173 152 -627 -623 -634 -643 -650 281 286 308 300 281 -74 -54 -79 -81 -42 844 869 858 868 835 -630 -643 -647 -655 -619 -578 -564 -568 -577 -558 250 258 245 250 271 55 49 48 69 49 498 487 487 472 483 -260 -277 -241 -250 -270 -621 -617 -602 -596 -613 -38 -19 -35 -18 -44 855 855 820 845 823 -337 -348 -352 -345 -355 -216 -207 -224 -217 -204 -319 -319 -305 -315 -335 -920 -933 -938 -926 -935 729 733 735 732 732 -785 -792 -767 -799 -764 645 657 646 635 630 -218 -200 -216 -229 -219 -152 -157 -146 -147 -164 -626 -631 -643 -651 -634 -286 -297 -303 -286 -272 472 463 434 445 441 103 105 138 121 122 -84 -64 -63 -56 -67 -307 -313 -310 -316 -323 734 707 713 735 729 -644 -654 -642 -656 -675 833 839 839 837 834 117 96 129 100 90 860 859 879 843 839 553 518 522 547 522 -304 -284 -280 -292 -276 -795 -810 -807 -821 -808 558 556 571 571 571 696 663 671 669 668 298 265 284 291 269",
        "output": "12\n73\n126\n-3131\n15\n933"
      },
      {
        "input": "36 -608 -604 -598 -634 -609 810 778 772 786 808 889 895 894 898 877 -920 -908 -902 -899 -922 -272 -257 -253 -257 -270 66 63 79 80 70 258 223 246 235 237 818 825 843 830 813 -499 -530 -523 -510 -523 -238 -245 -244 -228 -238 310 305 310 319 320 350 372 373 354 341 534 537 526 542 508 918 926 919 905 929 624 624 628 600 606 859 839 850 836 834 119 132 117 132 115 283 269 280 300 278 653 661 655 671 689 577 559 580 588 586 -60 -70 -74 -42 -54 722 724 707 698 731 -670 -677 -668 -672 -682 110 119 128 138 122 101 101 86 86 120 -717 -730 -725 -712 -730 -420 -419 -430 -429 -423 -134 -123 -129 -117 -101 75 74 92 73 65 379 393 387 402 401 -548 -549 -562 -551 -536 269 262 242 252 236 -125 -127 -125 -148 -152 544 518 552 514 528 286 266 267 249 285 -67 -41 -62 -31 -36",
        "output": "5\n31\n52\n5237\n11\n310"
      },
      {
        "input": "85 -639 -650 -638 -633 -652 138 122 125 134 128 500 505 517 507 498 -138 -134 -154 -140 -152 -556 -547 -561 -555 -575 95 104 78 115 81 178 185 189 174 199 -375 -369 -385 -388 -396 -367 -366 -349 -383 -370 735 728 720 740 733 772 750 767 746 753 -319 -310 -317 -332 -333 606 596 601 601 634 766 772 795 767 800 740 718 719 743 733 262 243 262 239 261 538 534 557 557 539 -595 -604 -626 -609 -607 658 666 647 662 663 802 783 781 804 796 -246 -222 -247 -214 -210 427 444 409 411 422 658 656 674 678 687 -439 -439 -416 -435 -445 642 612 618 629 637 -791 -783 -797 -802 -783 -164 -178 -164 -166 -183 -594 -580 -587 -601 -614 -8 -21 0 -5 -19 375 364 345 365 379 771 767 791 796 784 -480 -464 -481 -457 -471 -789 -789 -783 -757 -775 -424 -424 -416 -424 -432 -716 -719 -727 -709 -725 -645 -611 -623 -627 -631 -168 -178 -169 -191 -195 -63 -75 -76 -47 -65 -609 -597 -591 -574 -569 -204 -184 -180 -186 -189 -814 -803 -812 -817 -840 401 403 404 407 418 531 539 564 533 534 -198 -207 -192 -192 -213 401 377 397 402 379 97 116 105 91 103 -184 -191 -184 -173 -180 276 275 249 255 277 458 487 491 483 471 -102 -83 -113 -85 -99 -765 -794 -762 -771 -769 -221 -219 -207 -209 -228 -440 -450 -450 -465 -449 -859 -840 -836 -839 -867 -866 -880 -872 -853 -862 -328 -336 -352 -319 -352 924 921 946 940 950 -404 -421 -433 -421 -416 -137 -110 -131 -135 -123 -635 -643 -649 -638 -649 -266 -284 -286 -272 -290 615 641 610 632 620 404 404 405 386 394 -944 -958 -944 -948 -938 353 350 340 347 347 619 620 623 656 636 366 348 362 364 342 754 772 772 772 755 920 944 949 937 945 96 100 107 119 115 771 750 758 776 742 -761 -762 -743 -754 -749 473 497 487 485 480 -184 -179 -184 -177 -168 30 40 39 57 35 625 605 593 616 605 598 571 606 599 582 338 336 324 342 318 608 602 593 593 616 -23 -18 -10 -30 -28 252 257 263 251 247 416 422 424 404 409 -590 -585 -582 -616 -610 633 623 639 633 612 347 346 353 360 357",
        "output": "16\n69\n107\n4008\n3\n505"
      },
      {
        "input": "51 -385 -361 -359 -353 -368 -112 -109 -123 -113 -114 30 5 10 8 10 17 -3 14 6 -6 331 355 356 366 347 -611 -641 -605 -621 -616 -481 -451 -451 -476 -447 64 52 65 36 30 -269 -242 -267 -271 -281 169 176 152 161 177 -417 -393 -404 -382 -388 -427 -415 -433 -416 -442 262 281 256 251 267 -858 -872 -875 -866 -877 -725 -699 -702 -732 -720 -307 -330 -312 -307 -325 -701 -719 -698 -682 -704 -248 -240 -256 -256 -255 -432 -448 -427 -430 -452 -182 -175 -180 -183 -175 -340 -302 -304 -326 -337 17 18 15 29 3 -169 -157 -185 -165 -172 684 677 707 704 676 309 326 317 295 299 766 752 777 755 764 -87 -114 -105 -102 -97 46 13 41 39 13 -677 -673 -683 -688 -683 -315 -289 -303 -310 -317 -92 -75 -79 -90 -101 -823 -810 -816 -814 -809 359 374 369 352 373 881 859 851 861 867 -312 -292 -285 -301 -315 -33 -36 -10 -3 -15 730 756 721 726 737 333 330 320 344 339 -683 -672 -692 -678 -662 305 296 300 295 283 135 147 117 141 132 318 281 318 300 281 -794 -758 -773 -787 -766 474 453 468 469 444 318 338 346 330 329 107 109 110 107 111 766 766 745 762 769 -128 -141 -118 -129 -124 361 356 374 356 354 -716 -717 -715 -707 -722 418 443 414 442 442",
        "output": "7\n44\n66\n-3045\n46\n109"
      },
      {
        "input": "52 60 59 61 72 70 -225 -231 -212 -201 -215 252 234 258 239 252 -121 -119 -122 -127 -93 -238 -252 -248 -250 -244 517 534 514 534 500 313 340 330 319 312 -859 -891 -886 -895 -866 75 95 81 76 95 890 887 868 891 881 -221 -240 -224 -214 -229 597 574 588 577 603 842 839 836 841 828 198 168 197 181 203 -418 -435 -450 -433 -450 313 335 295 335 317 -733 -736 -717 -703 -711 101 95 90 120 103 -377 -380 -380 -376 -390 882 865 866 895 891 -918 -893 -927 -927 -907 -909 -945 -937 -938 -909 -898 -881 -906 -895 -895 655 669 656 665 672 294 291 286 274 278 -502 -504 -518 -520 -516 475 478 481 489 487 662 654 660 655 652 -855 -831 -843 -859 -859 188 215 215 211 219 -101 -90 -90 -95 -104 -627 -615 -622 -635 -626 272 266 281 295 299 701 712 710 707 713 -204 -205 -205 -179 -208 603 570 579 585 570 802 809 802 791 824 607 582 604 606 588 -66 -74 -94 -75 -82 -100 -92 -95 -76 -98 -298 -278 -308 -283 -292 48 47 74 53 63 -431 -430 -418 -403 -399 -948 -942 -951 -952 -949 716 712 701 715 726 -224 -221 -209 -203 -191 -295 -272 -265 -299 -288 -810 -837 -814 -841 -828 -772 -771 -765 -746 -752 -837 -841 -817 -847 -827 681 649 659 653 651 5 -31 3 -8 -25",
        "output": "12\n40\n70\n-1297\n13\n839"
      },
      {
        "input": "74 514 526 529 511 517 -771 -771 -755 -763 -744 -420 -443 -451 -427 -455 -120 -115 -115 -98 -117 -775 -758 -770 -758 -766 296 315 319 328 324 590 598 595 585 603 -738 -750 -740 -759 -743 -304 -270 -305 -302 -269 767 741 771 738 772 232 245 254 235 258 682 697 675 668 683 465 467 469 455 476 -260 -253 -249 -222 -239 -147 -124 -135 -143 -141 395 385 375 400 377 238 235 215 219 248 -414 -414 -411 -387 -403 861 873 884 848 856 -269 -287 -278 -273 -283 21 20 20 9 12 569 554 546 547 547 559 545 544 552 538 -656 -658 -649 -623 -620 -6 -5 16 8 -2 -403 -384 -404 -385 -385 802 826 819 788 824 -69 -73 -101 -74 -91 -590 -599 -593 -598 -619 -773 -799 -792 -796 -769 778 780 771 774 790 -962 -965 -964 -969 -937 807 795 805 818 798 247 224 215 232 220 -104 -104 -107 -104 -109 392 400 388 390 394 663 662 660 656 666 -580 -590 -596 -571 -596 214 189 183 194 217 915 897 915 931 903 -892 -906 -912 -907 -896 200 221 211 191 205 253 251 251 231 250 769 778 754 743 778 746 755 744 741 749 -505 -486 -476 -486 -487 -717 -712 -709 -728 -711 -775 -787 -812 -796 -800 592 570 583 587 580 -695 -703 -681 -673 -687 -940 -915 -942 -908 -909 366 383 369 354 376 -62 -70 -61 -78 -80 132 153 155 153 145 -137 -139 -120 -114 -111 -313 -300 -305 -324 -334 -261 -287 -272 -264 -286 -792 -790 -774 -809 -811 -577 -574 -585 -573 -573 -270 -292 -282 -295 -300 414 409 419 421 416 -166 -161 -195 -174 -166 -731 -703 -707 -716 -703 -346 -337 -358 -325 -319 -294 -269 -280 -263 -280 -15 -24 -11 0 -14 -926 -950 -956 -948 -926 526 509 492 512 516 -123 -107 -119 -106 -119 892 900 916 891 921 -253 -258 -250 -229 -236 905 937 926 915 937 831 823 824 851 841 822 844 835 833 815",
        "output": "14\n60\n92\n343\n31\n778"
      },
      {
        "input": "94 -340 -351 -347 -370 -367 -361 -346 -369 -348 -364 -663 -669 -686 -674 -668 523 527 536 539 548 -421 -391 -396 -404 -419 -492 -492 -501 -472 -501 -552 -534 -536 -561 -542 862 862 854 875 873 741 727 753 745 759 -482 -457 -480 -476 -482 -13 -4 15 5 -2 -236 -233 -227 -207 -230 -442 -419 -458 -430 -438 -759 -755 -768 -771 -781 227 212 235 236 242 637 603 608 620 614 701 699 700 704 681 -210 -216 -203 -231 -239 -742 -722 -731 -743 -739 690 690 687 705 703 441 446 462 473 464 374 364 400 380 382 175 190 184 190 178 -445 -448 -460 -455 -456 480 472 487 483 459 -925 -930 -933 -935 -943 -340 -345 -357 -338 -360 -597 -614 -615 -592 -588 623 610 624 646 612 -787 -777 -788 -767 -774 -68 -82 -67 -104 -89 -821 -798 -801 -820 -830 -493 -487 -468 -468 -503 -511 -518 -517 -526 -542 -747 -725 -746 -746 -736 461 459 443 468 447 -878 -864 -850 -875 -879 -474 -465 -462 -465 -481 323 308 322 320 301 -208 -220 -235 -211 -220 109 101 87 111 122 627 618 652 650 651 580 571 570 554 583 391 394 413 419 415 4 20 0 -6 -6 -421 -432 -424 -450 -448 466 452 446 451 462 -510 -507 -475 -501 -487 -547 -527 -536 -561 -539 -862 -858 -872 -871 -842 886 877 899 889 889 -538 -556 -529 -563 -543 555 526 562 539 547 497 502 507 514 484 -928 -931 -926 -906 -936 -940 -947 -928 -967 -942 -560 -578 -579 -570 -568 -419 -426 -435 -412 -418 893 912 906 924 906 -708 -690 -688 -701 -694 279 281 258 278 277 -70 -62 -66 -39 -72 -134 -148 -147 -151 -155 -10 -23 -29 -36 -18 60 64 75 78 70 -55 -56 -24 -49 -40 290 280 277 257 286 942 950 954 942 956 -424 -400 -394 -398 -386 -557 -575 -588 -569 -579 484 483 479 505 502 -37 -39 -49 -26 -47 -701 -682 -683 -713 -704 -495 -486 -499 -521 -508 126 156 141 133 136 160 149 146 146 148 568 550 542 541 552 -7 -1 -18 -13 -26 -88 -65 -80 -98 -96 -544 -549 -553 -560 -536 -900 -885 -876 -874 -887 -265 -243 -246 -244 -258 620 626 642 613 614 658 657 656 641 660 325 304 329 328 310 61 42 72 43 51 -358 -328 -337 -337 -351 861 868 884 864 854 -385 -403 -408 -406 -395 -274 -262 -270 -272 -270 747 732 745 720 732 -794 -778 -768 -759 -782 -362 -352 -341 -365 -347 -403 -413 -394 -405 -397",
        "output": "11\n83\n121\n-7790\n68\n950"
      },
      {
        "input": "81 -468 -487 -478 -472 -469 -907 -942 -926 -938 -919 -813 -824 -803 -796 -831 838 822 843 847 837 -113 -114 -99 -113 -116 -726 -725 -712 -716 -707 151 159 155 172 168 520 507 532 512 526 734 736 761 752 750 199 211 227 222 197 -181 -177 -187 -170 -198 -704 -722 -698 -705 -700 -341 -362 -370 -345 -362 778 769 798 793 790 -230 -231 -250 -243 -254 -820 -801 -827 -822 -827 422 428 404 414 420 -681 -657 -649 -652 -664 335 349 347 341 329 -253 -251 -255 -241 -240 40 20 29 27 31 -537 -548 -546 -532 -525 -72 -83 -80 -100 -86 -239 -241 -234 -264 -236 886 865 882 889 851 -205 -221 -229 -200 -206 -18 -17 -23 -4 -32 -457 -433 -466 -429 -452 226 205 194 201 212 14 10 7 15 3 404 389 371 385 377 542 537 534 523 549 -207 -229 -207 -214 -200 831 840 856 829 828 -277 -278 -257 -253 -253 784 767 801 772 789 -196 -224 -207 -223 -223 89 96 103 117 100 -175 -189 -189 -203 -191 -789 -780 -806 -772 -802 -491 -517 -517 -502 -496 823 836 801 811 802 -854 -857 -891 -876 -894 631 634 598 622 594 26 21 8 6 33 949 948 916 927 924 446 474 457 450 475 405 412 425 397 425 35 8 37 25 21 186 163 166 172 161 -939 -908 -945 -906 -928 -493 -463 -475 -498 -484 -710 -699 -716 -729 -712 -750 -719 -747 -751 -724 73 71 107 76 68 -802 -808 -829 -800 -813 -40 -55 -43 -55 -18 898 885 899 887 884 -443 -450 -456 -457 -433 421 400 390 425 403 307 313 296 296 302 -50 -50 -64 -54 -35 -67 -60 -99 -100 -60 -16 -28 1 -2 -23 81 108 79 104 102 105 125 136 130 139 -287 -253 -279 -279 -282 660 660 660 670 654 -424 -448 -438 -451 -416 8 12 28 3 15 85 103 86 103 110 -778 -802 -780 -797 -791 181 162 177 182 171 790 806 784 786 772 -686 -687 -661 -672 -655 -370 -356 -357 -377 -349 341 333 342 338 340 -686 -705 -711 -695 -707 19 -7 -12 8 20 -460 -469 -486 -479 -464 120 136 107 122 120",
        "output": "10\n71\n118\n-3518\n58\n887"
      },
      {
        "input": "12 895 896 906 911 883 47 28 53 58 34 228 238 221 223 257 -471 -473 -455 -466 -480 -671 -671 -685 -651 -652 450 433 465 441 439 244 241 255 240 239 882 879 868 890 889 -944 -916 -921 -925 -935 -72 -85 -86 -76 -86 -182 -187 -156 -165 -169 919 920 955 952 949",
        "output": "0\n12\n19\n1363\n-1\n0"
      },
      {
        "input": "19 -717 -749 -737 -738 -745 -548 -545 -550 -541 -513 -218 -240 -251 -239 -232 366 368 362 367 370 -722 -742 -724 -753 -733 -522 -524 -557 -539 -556 -573 -564 -596 -594 -599 -625 -630 -601 -633 -616 855 860 843 857 845 756 779 756 780 743 -615 -585 -607 -609 -611 465 439 441 466 447 812 797 794 808 784 -640 -616 -603 -608 -638 870 844 868 873 865 253 232 245 222 241 -567 -571 -548 -551 -557 -253 -258 -253 -237 -237 275 299 276 282 301",
        "output": "2\n17\n29\n-1435\n9\n855"
      },
      {
        "input": "44 525 563 528 546 526 -154 -167 -156 -153 -156 497 515 516 533 497 200 182 203 179 191 -929 -926 -900 -905 -922 -553 -553 -535 -562 -561 -637 -639 -663 -649 -639 -162 -148 -164 -156 -159 444 414 430 440 415 -841 -838 -844 -835 -867 -460 -484 -466 -494 -493 -196 -221 -228 -223 -198 -160 -185 -164 -185 -182 -402 -380 -400 -375 -385 -332 -340 -312 -339 -333 720 724 731 748 729 635 638 623 623 634 624 614 632 617 604 454 485 471 478 466 -641 -677 -657 -665 -640 -278 -264 -267 -259 -253 408 405 385 382 405 -689 -685 -693 -698 -685 356 356 388 365 369 -137 -153 -145 -139 -150 548 540 554 529 550 -582 -559 -557 -585 -582 -942 -926 -911 -930 -943 -497 -461 -493 -489 -500 271 275 296 305 301 -4 15 10 6 -5 347 350 350 341 320 522 518 523 494 487 10 0 17 17 -10 865 892 862 892 882 -37 -62 -72 -36 -46 292 304 287 271 301 71 87 56 87 62 936 955 934 923 921 666 686 672 684 662 767 748 752 777 777 504 496 509 504 513 890 892 895 886 893 -834 -856 -827 -822 -848",
        "output": "9\n35\n61\n2109\n43\n892"
      },
      {
        "input": "87 332 351 338 355 344 -28 -9 -31 -37 -41 554 576 578 580 553 497 509 508 470 481 135 145 157 157 166 765 774 767 793 787 -178 -205 -201 -218 -179 53 61 62 40 53 727 736 738 713 738 -833 -853 -832 -842 -839 -402 -376 -368 -383 -405 14 14 -14 -10 4 -708 -725 -729 -730 -708 740 756 726 743 747 -348 -358 -356 -359 -336 278 272 309 301 309 -393 -388 -402 -388 -387 -1 17 -21 14 -1 250 277 249 257 273 853 860 859 857 844 -124 -116 -140 -125 -144 82 75 87 98 71 -937 -946 -925 -920 -922 -65 -85 -103 -104 -103 830 831 828 819 835 390 388 394 396 401 -376 -383 -363 -391 -359 954 937 930 961 966 -592 -593 -626 -621 -614 -27 -30 -37 -42 -21 184 164 182 182 167 467 468 459 480 465 704 686 682 718 689 -122 -109 -111 -130 -143 -562 -541 -560 -555 -561 -431 -417 -423 -440 -433 52 58 37 61 42 273 293 283 291 280 356 362 350 369 358 912 890 876 875 875 -651 -626 -656 -636 -618 692 707 720 691 698 -324 -339 -327 -328 -339 -449 -451 -421 -451 -425 -332 -317 -322 -341 -324 626 617 611 624 630 152 125 132 127 125 834 850 837 845 833 -520 -500 -493 -502 -488 562 562 550 558 540 -203 -211 -207 -185 -193 -890 -888 -897 -882 -919 -540 -550 -549 -521 -518 -77 -50 -59 -75 -73 -461 -448 -460 -456 -455 -358 -341 -360 -341 -373 -519 -550 -520 -517 -519 -215 -192 -211 -210 -231 -94 -78 -98 -83 -61 -460 -455 -474 -478 -446 -415 -421 -403 -392 -423 -646 -661 -667 -643 -644 533 546 559 558 550 222 204 201 235 221 -19 -34 -28 -31 -6 -852 -859 -869 -840 -837 96 88 114 109 101 25 38 45 48 27 -334 -334 -334 -300 -315 874 846 866 858 837 -544 -525 -518 -517 -553 847 857 862 880 841 907 880 915 881 877 -89 -105 -88 -72 -90 55 63 41 47 55 -202 -200 -235 -211 -234 630 598 604 608 619 611 605 605 578 572 -121 -142 -130 -138 -143 -845 -845 -848 -876 -862 241 247 226 238 251 751 721 744 759 726 -53 -46 -44 -74 -50 -902 -903 -906 -887 -877 -377 -364 -377 -361 -358 155 156 142 145 156 -604 -604 -611 -581 -587",
        "output": "8\n79\n133\n978\n25\n830"
      },
      {
        "input": "61 345 372 366 344 376 294 293 311 299 319 349 358 343 351 360 -446 -440 -428 -436 -421 -163 -165 -180 -189 -177 242 221 242 246 237 58 65 82 86 73 -244 -274 -273 -247 -251 916 880 916 884 903 -781 -787 -795 -778 -767 -22 5 -2 -35 -15 187 183 164 194 172 337 307 316 311 327 -470 -480 -465 -455 -460 237 234 221 236 256 583 565 563 575 598 -381 -359 -362 -362 -372 -735 -758 -765 -751 -749 -671 -669 -680 -672 -696 -712 -712 -728 -731 -734 601 584 573 584 568 -591 -595 -611 -602 -619 -852 -847 -872 -867 -840 733 702 713 707 732 -66 -99 -72 -83 -87 -832 -840 -844 -819 -835 -729 -723 -754 -728 -719 -104 -114 -114 -125 -105 -76 -102 -105 -99 -90 -308 -303 -313 -295 -291 -539 -528 -544 -540 -564 149 126 131 122 152 506 522 510 530 533 434 448 448 418 421 -42 -10 -32 -7 -45 -913 -926 -912 -908 -911 617 611 629 598 614 -493 -495 -505 -495 -510 750 725 720 752 722 -595 -598 -600 -576 -596 213 230 248 221 249 273 288 291 276 296 764 750 770 775 776 468 452 450 436 461 -75 -91 -58 -81 -84 271 253 244 243 271 -168 -167 -185 -153 -176 821 816 822 844 816 -900 -908 -887 -899 -881 812 820 812 823 803 212 183 203 183 192 -579 -560 -546 -574 -576 -836 -831 -862 -825 -836 740 728 732 739 754 887 902 892 904 907 727 762 757 746 752 221 214 196 219 201 -673 -692 -694 -662 -696 -122 -144 -117 -120 -113 149 139 117 127 139 -769 -769 -774 -763 -775",
        "output": "5\n56\n88\n-1137\n50\n812"
      },
      {
        "input": "93 -633 -608 -601 -601 -630 -897 -911 -889 -873 -906 -40 -41 -60 -27 -63 -163 -195 -183 -171 -169 99 103 93 83 90 -785 -769 -765 -780 -760 -654 -630 -667 -664 -661 863 883 881 857 866 903 876 889 896 870 251 260 252 256 254 -725 -720 -708 -706 -686 768 748 745 744 758 -438 -450 -436 -444 -445 557 522 544 544 550 -138 -126 -149 -157 -132 -186 -151 -167 -164 -151 -479 -491 -473 -466 -489 121 107 115 86 102 -10 -14 -11 16 6 -378 -408 -377 -387 -413 -347 -352 -326 -351 -316 -797 -822 -803 -809 -815 -191 -181 -181 -189 -161 397 398 417 382 385 190 172 194 194 174 -444 -446 -460 -460 -451 905 895 894 888 888 -692 -675 -675 -670 -687 210 181 219 214 220 428 398 407 425 396 484 482 471 502 482 245 265 275 271 268 -303 -291 -314 -315 -307 -664 -625 -649 -655 -663 -346 -337 -334 -328 -315 391 403 389 391 380 -226 -230 -225 -223 -226 -486 -493 -499 -495 -509 -643 -648 -612 -636 -637 541 529 519 521 538 485 478 512 515 513 -631 -606 -605 -641 -611 -474 -474 -497 -491 -477 768 745 772 764 748 -613 -581 -583 -596 -573 -729 -725 -724 -709 -706 808 836 831 829 835 21 20 52 52 35 -437 -439 -454 -454 -472 -25 -8 -25 -38 -7 107 144 113 114 145 -340 -320 -338 -350 -358 295 304 270 301 273 620 590 622 605 622 -442 -453 -424 -445 -436 -337 -342 -346 -348 -333 596 608 592 610 608 -452 -482 -459 -486 -463 699 722 713 726 731 34 39 28 46 28 -899 -901 -899 -908 -926 116 146 142 148 118 -475 -467 -450 -450 -485 649 653 625 625 646 -930 -945 -958 -941 -948 -774 -768 -772 -800 -803 -522 -503 -528 -496 -525 -263 -247 -253 -261 -232 -938 -944 -944 -964 -938 -33 -36 -35 -72 -54 -470 -462 -478 -457 -466 -716 -723 -703 -720 -730 511 505 508 525 512 -360 -371 -339 -375 -355 390 402 397 389 383 -562 -553 -565 -527 -543 276 307 281 267 297 367 359 340 371 366 -581 -617 -587 -580 -582 -635 -648 -648 -635 -642 -165 -143 -140 -151 -130 355 348 347 329 356 -610 -601 -583 -580 -613 -51 -50 -48 -47 -67 618 600 600 623 614 39 22 23 8 1 317 328 292 301 299 357 384 366 369 376 855 856 877 847 838 802 786 807 802 774 729 723 718 735 715 497 470 470 503 507 -842 -810 -809 -839 -839",
        "output": "14\n79\n136\n-6178\n27\n894"
      },
      {
        "input": "41 453 456 450 468 480 247 218 245 217 224 111 125 133 139 118 -116 -106 -111 -114 -118 337 332 315 300 338 -904 -893 -904 -906 -887 -3 -3 2 11 1 606 583 574 604 574 61 85 87 55 89 -82 -74 -84 -68 -82 223 250 247 234 224 -130 -116 -130 -124 -101 601 584 602 584 569 804 798 804 771 800 767 771 765 773 784 -573 -584 -574 -581 -593 104 101 115 107 90 689 706 687 702 692 818 792 814 787 808 -531 -525 -535 -541 -553 -647 -640 -617 -607 -629 -666 -645 -626 -633 -634 -479 -492 -476 -456 -487 -389 -370 -355 -385 -379 -473 -497 -474 -463 -482 464 440 445 442 471 -231 -256 -231 -254 -257 -166 -201 -201 -187 -181 450 435 433 451 429 -143 -131 -124 -118 -123 254 258 252 290 271 -618 -610 -583 -586 -613 136 127 114 145 133 -168 -169 -198 -162 -192 -923 -941 -952 -940 -954 -414 -402 -396 -414 -406 301 283 272 302 303 118 109 139 109 141 -689 -717 -696 -693 -721 904 884 887 896 886 -194 -214 -183 -215 -180",
        "output": "4\n37\n62\n-140\n7\n1"
      },
      {
        "input": "80 -842 -834 -811 -830 -812 -805 -808 -786 -789 -791 419 423 429 422 417 -21 -27 -31 -22 -33 -936 -952 -916 -920 -916 653 662 666 649 669 106 91 115 100 120 -479 -494 -481 -477 -496 221 253 240 248 253 -541 -512 -549 -520 -551 -242 -243 -223 -223 -251 -727 -739 -743 -720 -734 -514 -513 -495 -501 -512 -838 -823 -834 -819 -836 214 226 229 234 222 -821 -822 -831 -817 -802 -694 -691 -696 -668 -675 -759 -743 -727 -726 -751 711 690 720 684 716 705 705 712 708 705 902 923 914 921 931 -740 -742 -742 -728 -721 -122 -110 -103 -106 -91 -943 -939 -936 -924 -923 -669 -677 -679 -672 -679 554 567 568 540 542 793 818 814 806 817 303 296 292 299 291 -813 -796 -788 -822 -827 -4 -12 -11 -16 -10 -858 -855 -890 -854 -852 347 332 339 319 334 181 174 187 176 176 608 596 575 604 573 -120 -112 -87 -99 -113 -704 -682 -681 -666 -681 -787 -785 -814 -804 -808 -203 -192 -201 -197 -188 -933 -962 -964 -959 -941 -36 -37 -31 -33 -38 -258 -275 -240 -238 -260 808 817 810 797 798 -885 -867 -874 -875 -878 -606 -603 -616 -592 -611 -325 -340 -360 -328 -340 -151 -121 -127 -150 -150 595 596 571 589 563 -317 -311 -316 -320 -333 -769 -775 -770 -742 -757 -786 -806 -775 -808 -792 408 395 405 410 415 411 408 438 401 428 459 451 435 436 447 -850 -818 -834 -841 -838 -131 -122 -128 -123 -123 -369 -369 -364 -334 -359 -450 -462 -476 -458 -461 -340 -332 -333 -300 -305 908 926 916 919 913 -457 -450 -461 -434 -437 -370 -371 -363 -339 -361 -673 -663 -675 -686 -666 -55 -82 -73 -60 -63 -202 -198 -188 -196 -183 -549 -515 -537 -533 -528 -686 -713 -720 -705 -717 323 333 301 312 337 -652 -618 -648 -654 -647 -116 -106 -88 -108 -99 -716 -701 -707 -735 -728 517 532 527 529 535 851 883 850 868 882 -746 -736 -745 -741 -748 921 940 931 916 926 792 780 780 775 787 -781 -758 -784 -774 -762 875 864 877 863 876 -836 -868 -865 -839 -848 -588 -576 -580 -575 -566 -869 -866 -859 -850 -862",
        "output": "21\n59\n98\n-14934\n59\n916"
      },
      {
        "input": "85 595 572 581 585 600 924 919 924 934 912 514 511 504 524 503 720 730 723 755 752 -618 -627 -599 -624 -599 49 83 69 49 52 -400 -378 -376 -416 -386 96 100 79 91 74 -840 -849 -839 -857 -837 5 -2 -13 -3 1 -79 -60 -68 -91 -86 6 9 21 25 7 818 791 797 818 789 -125 -119 -103 -122 -92 -771 -769 -778 -789 -779 305 275 301 290 307 -23 -27 -9 -42 -26 128 135 133 147 142 808 772 775 796 804 255 245 262 261 274 -286 -282 -294 -274 -290 -111 -122 -117 -121 -139 924 887 906 915 908 682 677 678 695 684 945 928 926 947 937 604 605 602 604 627 -596 -607 -604 -596 -619 -721 -703 -724 -718 -704 887 919 917 902 908 -57 -66 -81 -86 -54 -52 -42 -29 -40 -39 461 461 455 448 440 -465 -470 -457 -443 -452 -461 -466 -487 -475 -486 -32 -59 -40 -46 -26 -36 -59 -66 -45 -72 -611 -600 -618 -604 -608 46 53 62 51 79 701 672 663 681 663 -647 -674 -680 -662 -657 -341 -359 -353 -350 -379 -27 -50 -18 -46 -44 -480 -485 -466 -494 -498 576 597 594 589 585 197 199 198 197 183 -401 -427 -421 -404 -411 -568 -549 -549 -557 -558 346 372 374 368 356 908 931 908 912 939 45 32 28 13 50 514 512 533 516 507 769 787 767 763 757 584 575 554 588 571 -946 -940 -928 -932 -948 606 613 632 632 620 -635 -656 -638 -670 -633 -938 -947 -926 -946 -947 934 940 928 929 939 -708 -686 -710 -688 -693 309 289 304 297 294 258 254 286 259 254 -599 -607 -609 -601 -597 877 854 863 887 868 728 738 705 724 720 841 873 870 859 870 59 67 62 78 65 -464 -458 -479 -478 -481 -412 -421 -444 -437 -440 13 15 9 46 12 -939 -940 -921 -915 -919 -731 -717 -733 -711 -728 579 576 572 593 576 -187 -164 -176 -168 -161 -880 -903 -889 -901 -895 -41 -50 -74 -56 -75 -722 -731 -718 -702 -721 -708 -731 -709 -712 -728 -16 -11 -15 11 -16 -471 -475 -467 -476 -474 -99 -96 -96 -88 -90 785 765 765 772 784 -308 -295 -316 -290 -293 -71 -86 -82 -80 -63 -169 -176 -140 -148 -173 713 708 711 705 682",
        "output": "15\n70\n106\n2173\n25\n937"
      },
      {
        "input": "65 445 431 454 455 425 585 584 568 588 577 -770 -741 -767 -750 -736 -165 -183 -169 -150 -181 718 737 702 725 738 -809 -801 -819 -795 -784 -452 -448 -477 -466 -462 -644 -640 -662 -651 -667 843 852 832 848 829 -423 -415 -423 -454 -452 -751 -759 -770 -766 -752 168 153 149 159 145 -169 -163 -170 -186 -162 -543 -556 -546 -542 -546 476 488 496 478 465 -524 -541 -545 -532 -554 -668 -659 -691 -685 -679 783 776 773 776 769 -804 -816 -821 -808 -825 -833 -829 -827 -817 -823 203 200 192 201 209 615 581 592 604 578 -649 -643 -651 -648 -669 -725 -734 -709 -718 -704 363 370 367 355 381 721 700 714 721 689 -620 -657 -621 -648 -656 -730 -706 -717 -732 -699 -173 -167 -172 -196 -167 -800 -802 -815 -815 -808 -734 -747 -734 -747 -738 890 891 871 894 882 -33 -60 -22 -45 -33 391 411 411 396 396 298 319 320 308 292 910 912 926 908 928 -753 -719 -753 -756 -741 372 383 374 381 367 889 862 855 882 885 -672 -703 -705 -689 -683 859 852 855 864 829 -308 -279 -285 -276 -297 375 353 357 376 363 -35 -14 -35 -12 -23 541 540 532 567 558 98 137 134 98 122 -15 -31 -7 1 -32 -575 -584 -595 -588 -585 348 336 324 319 346 895 875 873 860 894 -304 -331 -308 -336 -332 -525 -514 -515 -498 -503 472 462 467 439 459 -310 -288 -291 -309 -300 947 940 950 952 943 469 462 491 480 468 558 527 535 519 526 -188 -207 -188 -182 -196 -403 -443 -442 -421 -431 695 704 720 702 726 -325 -328 -345 -334 -359 310 293 306 308 316 -34 -23 -52 -23 -54 52 59 78 74 67 695 720 702 710 699",
        "output": "13\n52\n83\n360\n55\n947"
      },
      {
        "input": "26 -658 -683 -653 -673 -663 -35 -32 -31 -57 -52 228 211 227 229 219 67 45 35 40 50 -887 -863 -864 -880 -872 -873 -855 -864 -863 -858 803 814 820 811 816 277 295 317 286 290 358 391 392 369 372 -45 -56 -41 -50 -75 854 861 876 841 851 421 416 434 432 412 -93 -75 -72 -80 -93 692 699 676 672 680 330 319 315 343 330 -728 -725 -700 -707 -733 -149 -140 -130 -125 -128 -199 -229 -200 -204 -210 564 536 535 546 543 -358 -365 -363 -365 -364 -587 -583 -585 -588 -582 -470 -484 -477 -494 -469 -890 -892 -881 -921 -901 747 738 756 732 747 50 45 46 55 62 -375 -348 -374 -362 -354",
        "output": "5\n21\n30\n-929\n7\n814"
      },
      {
        "input": "97 684 671 652 651 666 -41 -39 -40 -31 -27 -28 -45 -37 -9 -7 -110 -108 -127 -96 -116 36 39 29 33 41 718 697 699 719 721 -164 -154 -181 -171 -165 138 160 163 168 134 774 775 765 751 774 -253 -275 -242 -259 -263 -580 -587 -586 -593 -571 134 147 129 163 150 -770 -779 -750 -755 -766 527 532 514 498 509 -915 -899 -937 -916 -927 -209 -205 -194 -227 -216 754 752 778 755 747 -57 -58 -69 -70 -67 -235 -232 -245 -243 -246 -886 -885 -915 -912 -900 -29 -8 -23 -33 -8 762 754 778 767 773 630 615 650 629 618 -3 -3 -21 -16 2 -98 -101 -115 -123 -103 314 281 303 283 289 -675 -667 -686 -687 -706 897 894 897 923 929 -250 -263 -278 -281 -269 411 417 430 416 419 621 623 634 623 658 529 501 514 510 537 569 571 569 590 558 322 358 334 351 331 79 79 89 86 55 815 822 820 801 818 560 561 568 579 576 -954 -929 -943 -919 -930 -285 -257 -286 -254 -288 -820 -830 -833 -821 -822 -483 -489 -489 -497 -513 712 706 714 722 726 -40 -42 -40 -24 -50 100 107 108 107 111 -294 -286 -297 -291 -291 -691 -694 -692 -662 -674 -349 -359 -379 -378 -359 411 423 409 395 398 30 35 41 36 24 468 490 491 473 470 -494 -518 -529 -529 -509 587 587 566 571 558 -652 -656 -647 -669 -649 -827 -832 -844 -827 -822 -341 -338 -353 -334 -339 -282 -269 -289 -289 -287 -880 -889 -877 -907 -891 615 605 601 592 593 -857 -825 -834 -851 -846 131 146 131 121 119 213 190 207 208 206 487 485 467 468 469 832 829 829 812 808 919 894 910 909 887 324 310 319 320 325 -6 28 10 0 26 58 64 67 39 56 -376 -385 -387 -375 -358 184 165 175 159 179 812 795 814 810 791 -658 -671 -674 -661 -659 -673 -677 -665 -684 -647 354 345 331 339 361 152 166 160 177 155 -75 -93 -80 -64 -91 -463 -446 -454 -461 -445 79 89 64 82 67 -533 -503 -510 -502 -531 -408 -409 -428 -444 -425 -867 -875 -856 -849 -868 135 133 134 97 98 130 133 122 141 137 -378 -378 -375 -387 -409 864 845 841 850 866 -652 -647 -660 -649 -623 -273 -277 -274 -282 -271 677 695 709 701 702 -381 -420 -414 -418 -391 -687 -678 -677 -690 -680 201 169 183 183 196 -819 -792 -818 -811 -799 -749 -750 -757 -748 -753 43 38 42 65 50 458 489 486 483 463 901 920 918 908 923 850 825 842 818 815 414 412 399 407 419",
        "output": "16\n81\n133\n727\n42\n714"
      },
      {
        "input": "57 -334 -312 -331 -306 -323 -341 -317 -350 -329 -342 -452 -420 -430 -418 -451 -787 -771 -786 -765 -772 -280 -287 -273 -281 -292 43 38 39 49 33 421 420 435 454 437 862 862 869 870 862 -559 -570 -560 -553 -547 -17 -48 -11 -45 -38 715 730 723 736 743 -859 -846 -851 -875 -850 -660 -659 -643 -657 -645 784 790 792 795 776 -848 -838 -851 -856 -834 608 617 609 588 592 -748 -774 -750 -768 -763 -876 -883 -853 -854 -865 361 374 358 365 364 605 618 628 626 618 551 561 561 563 570 -898 -881 -912 -916 -887 -78 -91 -107 -79 -100 391 411 407 387 426 919 915 888 924 919 399 361 362 363 388 173 180 186 150 149 -827 -840 -838 -848 -862 -418 -412 -397 -416 -382 -803 -831 -804 -819 -814 -950 -956 -961 -962 -963 112 117 105 117 108 698 663 672 700 684 926 933 906 924 911 -90 -69 -63 -65 -72 55 94 75 73 72 -789 -789 -760 -781 -767 321 314 306 315 312 667 644 672 663 650 671 674 706 683 693 -108 -138 -130 -118 -148 -29 -8 -28 0 4 925 931 941 927 926 293 265 264 296 288 -341 -317 -324 -338 -326 -903 -898 -884 -911 -902 228 254 232 234 222 -327 -349 -315 -343 -313 -892 -878 -903 -912 -883 -591 -602 -574 -602 -572 -177 -167 -192 -183 -160 -946 -918 -912 -912 -943 -83 -79 -88 -101 -94 -388 -354 -378 -370 -372 162 183 175 162 196 -343 -321 -327 -341 -335 310 314 322 342 316",
        "output": "9\n48\n84\n-4400\n8\n862"
      },
      {
        "input": "87 -265 -242 -240 -275 -236 -263 -272 -255 -257 -255 545 565 527 564 552 908 909 899 886 873 605 593 627 624 614 -420 -430 -411 -413 -450 919 938 941 942 919 -901 -897 -874 -894 -900 -57 -69 -54 -89 -78 -451 -454 -438 -464 -448 -897 -888 -893 -880 -889 -298 -320 -307 -324 -329 -65 -90 -102 -90 -74 -689 -682 -699 -700 -705 792 791 805 791 802 -237 -249 -237 -223 -224 -556 -551 -563 -560 -565 -316 -279 -290 -291 -291 884 873 894 901 863 -945 -921 -940 -929 -932 -218 -228 -212 -229 -228 818 814 811 798 783 -843 -873 -870 -851 -849 -586 -586 -599 -600 -603 -585 -557 -587 -587 -575 -183 -218 -190 -194 -186 -682 -673 -677 -678 -665 397 428 424 427 391 326 337 320 319 343 -569 -569 -571 -599 -596 -455 -457 -444 -452 -474 101 81 88 95 104 -506 -533 -528 -506 -518 -216 -228 -219 -238 -232 -43 -61 -61 -50 -48 -269 -282 -305 -283 -267 392 412 394 422 410 184 184 151 178 150 757 747 769 767 769 622 623 620 603 622 -371 -368 -360 -398 -385 -788 -759 -759 -776 -796 99 83 86 78 76 -742 -736 -742 -753 -727 682 708 708 676 709 -411 -413 -413 -396 -408 -473 -449 -468 -472 -452 -655 -641 -647 -663 -651 739 740 757 749 738 -486 -483 -493 -456 -471 56 51 44 39 55 -862 -846 -840 -844 -838 437 433 467 443 461 767 767 781 746 779 743 745 756 755 733 -409 -391 -387 -419 -402 -808 -787 -789 -783 -800 -508 -509 -528 -536 -543 -722 -748 -711 -741 -737 -37 -63 -52 -54 -32 109 115 94 120 96 -251 -233 -238 -226 -211 -740 -742 -751 -738 -736 259 230 248 236 244 -700 -727 -707 -699 -713 -592 -608 -599 -614 -618 873 882 882 859 857 -370 -371 -377 -391 -378 322 316 309 321 324 -359 -325 -340 -351 -347 -369 -367 -387 -353 -367 -240 -269 -247 -265 -276 -394 -378 -408 -384 -393 403 394 385 389 389 814 832 839 818 824 910 896 889 891 909 -270 -250 -261 -238 -231 255 268 240 258 243 792 797 794 781 795 549 553 566 568 553 606 609 614 599 617 29 21 41 34 48 390 378 392 376 378 870 871 892 888 869 791 814 798 818 789 -810 -790 -785 -803 -797 554 565 550 564 553",
        "output": "12\n75\n121\n-3575\n55\n745"
      },
      {
        "input": "83 -220 -221 -235 -219 -228 -14 -17 -23 12 15 4 19 6 26 28 -654 -658 -628 -657 -629 -672 -678 -665 -655 -662 582 569 578 587 575 346 359 324 337 321 116 135 109 109 113 381 355 389 387 387 -878 -871 -872 -866 -874 584 593 592 603 609 99 126 132 104 114 -93 -86 -93 -85 -71 -594 -568 -576 -572 -598 -156 -141 -165 -145 -141 -572 -599 -604 -596 -573 818 810 803 814 805 593 565 596 576 561 812 813 804 810 803 241 278 268 253 270 33 66 58 52 67 -46 -47 -61 -77 -54 903 907 912 932 917 -473 -494 -495 -494 -491 -712 -720 -724 -712 -707 120 113 97 118 107 17 39 16 35 39 442 469 464 455 475 519 507 535 540 505 -747 -756 -773 -757 -744 -659 -634 -657 -640 -643 -168 -159 -153 -158 -178 453 420 435 421 428 881 842 870 878 842 -97 -84 -118 -104 -111 754 757 777 749 745 22 -8 18 31 22 -427 -435 -402 -431 -442 -776 -776 -767 -772 -773 241 227 225 254 230 163 127 132 159 132 657 651 652 641 645 -491 -477 -485 -488 -505 734 732 735 746 713 858 885 887 857 854 -614 -610 -603 -616 -615 -100 -99 -81 -79 -94 -273 -290 -266 -271 -284 667 678 667 670 678 575 562 550 565 572 -601 -621 -595 -629 -635 461 459 477 446 479 -417 -396 -415 -415 -408 566 569 582 571 582 -177 -192 -189 -175 -167 -403 -380 -394 -391 -379 -388 -383 -364 -382 -384 550 533 531 552 539 -373 -382 -393 -369 -376 773 764 761 767 751 929 960 935 927 963 -494 -491 -521 -502 -487 -805 -768 -769 -782 -783 588 578 588 589 590 -25 -30 -18 -31 -26 103 132 120 113 116 826 809 803 821 829 -42 -29 -39 -20 -48 -438 -444 -427 -444 -419 631 605 624 608 636 -441 -423 -411 -404 -418 64 89 63 70 64 177 182 161 200 185 432 437 463 444 436 359 370 382 362 369 -604 -617 -596 -615 -608 275 308 276 310 302 317 310 326 324 296 -334 -310 -308 -329 -336 695 685 660 670 696 -306 -331 -308 -318 -295 731 735 728 743 731 -633 -655 -621 -620 -626",
        "output": "15\n68\n103\n5271\n17\n810"
      },
      {
        "input": "63 50 52 44 27 49 -190 -192 -208 -193 -182 939 916 904 921 906 -653 -668 -653 -651 -669 852 851 879 851 867 -185 -170 -174 -163 -146 440 471 451 457 445 -499 -483 -513 -504 -498 -351 -379 -370 -377 -381 919 916 916 912 943 -41 -44 -20 -42 -39 -753 -766 -744 -765 -769 583 605 570 579 596 489 496 482 479 465 -406 -386 -403 -399 -396 908 898 921 913 901 459 467 478 469 470 794 824 799 798 828 278 289 272 254 287 -751 -738 -741 -727 -745 -735 -708 -737 -700 -716 865 854 870 847 867 362 355 344 359 334 -70 -72 -52 -58 -40 126 109 119 113 128 880 889 874 888 878 -639 -640 -639 -637 -629 -49 -38 -37 -57 -45 478 492 513 510 501 295 313 310 294 297 -562 -568 -553 -542 -550 806 805 795 779 806 930 917 944 955 927 408 419 399 421 408 147 167 143 153 151 -810 -793 -808 -793 -791 818 787 787 819 790 700 708 737 706 708 -8 -18 -20 -3 -8 -323 -319 -320 -338 -312 -920 -947 -917 -929 -917 762 753 769 776 771 -342 -353 -315 -350 -350 -837 -822 -818 -818 -833 684 679 687 717 682 374 374 372 351 370 463 453 456 473 478 -670 -658 -640 -640 -648 -90 -66 -83 -82 -101 131 151 122 135 142 -127 -106 -125 -112 -104 811 789 825 815 796 55 67 61 59 72 565 571 596 563 563 -448 -463 -461 -446 -447 132 112 129 122 121 -504 -505 -493 -508 -504 -897 -888 -919 -911 -882 -585 -611 -589 -609 -584 -265 -233 -254 -242 -257 553 557 539 544 569 760 759 751 766 790 -674 -673 -664 -680 -672",
        "output": "10\n53\n79\n5538\n26\n880"
      },
      {
        "input": "13 -271 -267 -296 -286 -272 794 774 776 775 777 -82 -80 -74 -96 -81 796 820 785 814 801 852 874 874 867 875 50 43 38 35 31 -627 -616 -589 -598 -603 -816 -786 -804 -782 -781 450 475 463 478 483 -680 -665 -680 -668 -682 -714 -746 -736 -731 -715 -446 -466 -485 -452 -456 50 30 31 30 50",
        "output": "1\n12\n21\n-614\n6\n38"
      },
      {
        "input": "67 275 257 276 244 277 -434 -462 -455 -426 -458 367 364 394 377 373 796 796 795 784 788 610 622 639 638 638 -352 -340 -345 -359 -364 -135 -166 -160 -133 -129 422 425 436 415 423 349 381 379 357 370 878 863 881 882 850 -784 -756 -759 -765 -780 797 781 796 793 769 -848 -870 -850 -866 -846 511 520 528 519 509 -330 -323 -339 -331 -338 -794 -767 -793 -786 -767 132 162 141 154 127 -507 -498 -507 -517 -496 -424 -416 -416 -403 -408 507 519 530 517 495 -868 -900 -871 -896 -863 571 566 583 588 578 625 651 639 651 619 -304 -331 -335 -319 -329 242 252 246 218 255 190 181 155 189 193 -343 -339 -322 -339 -316 4 18 15 37 33 797 811 805 828 822 -467 -471 -462 -450 -450 613 599 608 606 601 95 60 80 96 90 607 598 602 617 617 -938 -950 -938 -918 -913 948 969 932 958 962 -324 -345 -347 -329 -329 -232 -223 -237 -218 -240 319 317 295 300 281 -748 -754 -759 -751 -758 -165 -132 -157 -160 -129 313 313 311 294 309 856 832 847 831 856 -740 -734 -765 -745 -753 293 295 322 298 309 135 133 133 154 122 -36 -31 -64 -51 -59 298 298 279 315 297 184 175 188 199 176 -846 -853 -817 -846 -823 118 119 103 134 102 666 655 667 675 687 861 868 880 858 887 9 -6 -21 -2 5 -711 -719 -724 -739 -721 460 448 436 469 468 345 341 345 341 361 -461 -499 -489 -487 -478 -213 -213 -252 -236 -250 -305 -317 -321 -294 -309 -675 -669 -650 -640 -657 -10 -42 -38 -25 -30 540 526 540 509 529 -789 -790 -793 -773 -782 759 793 773 779 762 -571 -532 -559 -544 -542 -903 -880 -882 -915 -881 -889 -884 -870 -896 -878",
        "output": "10\n57\n94\n404\n4\n795"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入。",
          "en": "Missing input."
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "首欄不是整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "3 0 0 0 12 12 -10 -10 -10 -10 -10 0 0 0 13",
        "reason": {
          "zh": "輸入欄位不足。",
          "en": "Missing required field."
        }
      }
    ],
    "mode": "native",
    "modules": [
      "statistics",
      "math"
    ],
    "requirements": [
      "array",
      "loop"
    ],
    "batch": 20261209
  }
];
export const expandedTopicsD=[
  {
    "id": "grid-components",
    "category": "functions",
    "zh": "格網連通區與洪水填充",
    "en": "Grid connected components"
  },
  {
    "id": "weighted-routing",
    "category": "functions",
    "zh": "加權圖最短路徑",
    "en": "Weighted graph shortest paths"
  },
  {
    "id": "coin-optimization",
    "category": "functions",
    "zh": "完全背包與最少件數",
    "en": "Unbounded knapsack"
  },
  {
    "id": "greedy-bookings",
    "category": "functions",
    "zh": "貪婪演算法與活動選擇",
    "en": "Greedy interval scheduling"
  },
  {
    "id": "recursive-split",
    "category": "functions",
    "zh": "遞迴分治與呼叫樹",
    "en": "Recursive divide and conquer"
  },
  {
    "id": "text-classification",
    "category": "data-library",
    "zh": "文字分割與標籤比對",
    "en": "Text parsing and tag matching"
  },
  {
    "id": "robust-measurement",
    "category": "math-library",
    "zh": "中位數與離群值檢查",
    "en": "Median and outlier checks"
  }
];
