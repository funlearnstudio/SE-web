export const expandedB=[
  {
    "id": "case-periodic-production-1",
    "topic": "periodic-production",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "連續展覽售票預測",
      "en": "Exhibition ticket schedule"
    },
    "description": {
      "zh": "售票亭需要預估接下來 n 天能處理多少票券。第一天的基本計畫為 p，此後每天增加 s，但設備每天最多處理 cap 單位。每第 7 天進行例行停機，當天完全沒有產出。每第 11 天可使用額外資源，增加至多 3 單位的產量，但同樣不能超出每日上限。\n\n停機優先於額外產能：若某一天同時符合兩個週期，該天仍完全停機，不領取額外產量。基本計畫依日曆日成長，不會因停機而延後。額外產量只計實際增加的部分，例如基本計畫已達上限時加成為0。每日累計產量達到目標 g 後，仍繼續記錄到最後一天。\n\np 可大於 cap，此時基本量直接以 cap 計；s 可為0。若所有日期皆無產出，最高單日產量為0。首次達標只觀察第1至n天的日末累計，未達則輸出−1，g 保證為正。停機天數只計符合週期的日期，不把其他零產量日期算作停機。",
      "en": "Forecast n days with base p+(i-1)s capped at cap. Every 7th day stops. Every 11th calendar day gets up to 3 extra units if working.\n\nMaintenance takes precedence. Growth follows calendar days. Extra counts only actual added units. Continue after reaching target g.\n\np may exceed cap, s may be zero. All-zero output has peak 0. First target is measured at day end, -1 if absent. Only scheduled stops count."
    },
    "variables": {
      "zh": "n為天數、p首日計畫、s每日成長、cap每日上限、g累計目標；P_i基本產量、A_i實際產量、B_i實際額外量。",
      "en": "n days,p initial,s growth,cap limit,g target; P_i base,A_i actual,B_i extra."
    },
    "definition": {
      "zh": "P_i=min(cap,p+(i−1)s)。若 i mod 7=0，A_i=B_i=0；否則 B_i=min(3,cap−P_i) 當 i mod 11=0，其餘0，A_i=P_i+B_i。總量ΣA_i，額外ΣB_i。",
      "en": "Base=min(cap,p+(i-1)s); stop at multiples of 7; otherwise extra=min(3,cap-base) at multiples of 11. Actual=base+extra."
    },
    "input": {
      "zh": "n p s cap g，五個整數；n 1–365，p,s 0–100，cap 1–1000，g 1–365000。",
      "en": "n p s cap g; n1..365,p,s0..100,cap1..1000,g1..365000."
    },
    "output": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "outputFields": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "sampleExplanation": {
      "zh": "範例一：全期總產量1169、停機11天、實際加成3，首次達標日15。",
      "en": "Example 1: Total 1169, stops 11, bonus 3."
    },
    "hint": {
      "zh": "先判停機，再加額外產能。",
      "en": "Check maintenance first."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread p:Int\nread s:Int\nread cap:Int\nread g:Int\ntotal = 0\nstops = 0\nextra = 0\npeak = 0\nfirst = -1\nfor i in 1..n\n    x = p + (i - 1) * s\n    if x > cap\n        x = cap\n    if i % 7 == 0\n        x = 0\n        stops += 1\n    else if i % 11 == 0\n        b = 3\n        if b > cap - x\n            b = cap - x\n        x += b\n        extra += b\n    total += x\n    if x > peak\n        peak = x\n    if first == -1 and total >= g\n        first = i\nsay total\nsay stops\nsay extra\nsay peak\nsay first",
    "cases": [
      {
        "input": "77 2 1 20 100",
        "output": "1169\n11\n3\n20\n15"
      },
      {
        "input": "1 100 0 1 1",
        "output": "1\n0\n0\n1\n1"
      },
      {
        "input": "365 0 0 1 365000",
        "output": "29\n52\n29\n1\n-1"
      },
      {
        "input": "11 20 0 20 1",
        "output": "200\n1\n0\n20\n1"
      },
      {
        "input": "1 0 0 1 1",
        "output": "0\n0\n0\n0\n-1"
      },
      {
        "input": "365 100 100 1000 365000",
        "output": "308800\n52\n0\n1000\n-1"
      },
      {
        "input": "62 9 87 400 285524",
        "output": "20515\n8\n0\n400\n-1"
      },
      {
        "input": "252 58 48 780 332878",
        "output": "163223\n36\n3\n780\n-1"
      },
      {
        "input": "359 48 75 354 184773",
        "output": "108252\n51\n0\n354\n-1"
      },
      {
        "input": "123 68 67 606 13692",
        "output": "61942\n17\n0\n606\n31"
      },
      {
        "input": "42 89 25 674 102551",
        "output": "17910\n6\n6\n674\n-1"
      },
      {
        "input": "55 52 100 661 153078",
        "output": "29574\n7\n0\n661\n-1"
      },
      {
        "input": "159 75 1 488 174360",
        "output": "21123\n22\n36\n233\n-1"
      },
      {
        "input": "105 69 1 376 267523",
        "output": "10869\n15\n24\n172\n-1"
      },
      {
        "input": "297 63 4 904 311305",
        "output": "154070\n42\n51\n904\n-1"
      },
      {
        "input": "227 60 77 274 173817",
        "output": "53019\n32\n0\n274\n-1"
      },
      {
        "input": "253 97 14 660 167235",
        "output": "133041\n36\n9\n660\n-1"
      },
      {
        "input": "166 49 70 304 242198",
        "output": "42872\n23\n0\n304\n-1"
      },
      {
        "input": "34 26 40 319 347079",
        "output": "8399\n4\n0\n319\n-1"
      },
      {
        "input": "82 84 23 301 288450",
        "output": "20315\n11\n0\n301\n-1"
      },
      {
        "input": "50 55 89 146 361340",
        "output": "6185\n7\n0\n146\n-1"
      },
      {
        "input": "151 14 37 41 82410",
        "output": "5303\n21\n0\n41\n-1"
      },
      {
        "input": "280 26 87 194 286548",
        "output": "46311\n40\n0\n194\n-1"
      },
      {
        "input": "278 17 37 524 19917",
        "output": "121819\n39\n3\n524\n52"
      },
      {
        "input": "195 92 15 519 151605",
        "output": "81623\n27\n6\n519\n-1"
      },
      {
        "input": "141 8 90 807 364241",
        "output": "93955\n20\n0\n807\n-1"
      },
      {
        "input": "228 46 89 661 33164",
        "output": "127201\n32\n0\n661\n62"
      },
      {
        "input": "9 25 43 403 244223",
        "output": "1490\n1\n0\n369\n-1"
      },
      {
        "input": "305 46 30 325 171997",
        "output": "83809\n43\n0\n325\n-1"
      },
      {
        "input": "39 78 99 342 193466",
        "output": "11133\n5\n0\n342\n-1"
      },
      {
        "input": "285 58 1 276 285883",
        "output": "47117\n40\n51\n276\n-1"
      },
      {
        "input": "65 95 71 108 217386",
        "output": "6035\n9\n0\n108\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "77 2 1 20",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-periodic-production-2",
    "topic": "periodic-production",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "手機維修中心服務量",
      "en": "Phone repair service capacity"
    },
    "description": {
      "zh": "手機維修中心需要預估接下來 n 天能完成多少筆維修訂單。第一天的基本計畫為 p，此後每天增加 s，但設備每天最多處理 cap 單位。每第 5 天進行例行停機，當天完全沒有產出。每第 13 天可使用額外資源，增加至多 2 單位的產量，但同樣不能超出每日上限。\n\n停機優先於額外產能：若某一天同時符合兩個週期，該天仍完全停機，不領取額外產量。基本計畫依日曆日成長，不會因停機而延後。額外產量只計實際增加的部分，例如基本計畫已達上限時加成為0。每日累計產量達到目標 g 後，仍繼續記錄到最後一天。\n\np 可大於 cap，此時基本量直接以 cap 計；s 可為0。若所有日期皆無產出，最高單日產量為0。首次達標只觀察第1至n天的日末累計，未達則輸出−1，g 保證為正。停機天數只計符合週期的日期，不把其他零產量日期算作停機。",
      "en": "Forecast n days with base p+(i-1)s capped at cap. Every 5th day stops. Every 13th calendar day gets up to 2 extra units if working.\n\nMaintenance takes precedence. Growth follows calendar days. Extra counts only actual added units. Continue after reaching target g.\n\np may exceed cap, s may be zero. All-zero output has peak 0. First target is measured at day end, -1 if absent. Only scheduled stops count."
    },
    "variables": {
      "zh": "n為天數、p首日計畫、s每日成長、cap每日上限、g累計目標；P_i基本產量、A_i實際產量、B_i實際額外量。",
      "en": "n days,p initial,s growth,cap limit,g target; P_i base,A_i actual,B_i extra."
    },
    "definition": {
      "zh": "P_i=min(cap,p+(i−1)s)。若 i mod 5=0，A_i=B_i=0；否則 B_i=min(2,cap−P_i) 當 i mod 13=0，其餘0，A_i=P_i+B_i。總量ΣA_i，額外ΣB_i。",
      "en": "Base=min(cap,p+(i-1)s); stop at multiples of 5; otherwise extra=min(2,cap-base) at multiples of 13. Actual=base+extra."
    },
    "input": {
      "zh": "n p s cap g，五個整數；n 1–365，p,s 0–100，cap 1–1000，g 1–365000。",
      "en": "n p s cap g; n1..365,p,s0..100,cap1..1000,g1..365000."
    },
    "output": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "outputFields": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "sampleExplanation": {
      "zh": "範例一：全期總產量898、停機13天、實際加成2，首次達標日14。",
      "en": "Example 1: Total 898, stops 13, bonus 2."
    },
    "hint": {
      "zh": "先判停機，再加額外產能。",
      "en": "Check maintenance first."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread p:Int\nread s:Int\nread cap:Int\nread g:Int\ntotal = 0\nstops = 0\nextra = 0\npeak = 0\nfirst = -1\nfor i in 1..n\n    x = p + (i - 1) * s\n    if x > cap\n        x = cap\n    if i % 5 == 0\n        x = 0\n        stops += 1\n    else if i % 13 == 0\n        b = 2\n        if b > cap - x\n            b = cap - x\n        x += b\n        extra += b\n    total += x\n    if x > peak\n        peak = x\n    if first == -1 and total >= g\n        first = i\nsay total\nsay stops\nsay extra\nsay peak\nsay first",
    "cases": [
      {
        "input": "65 2 1 20 100",
        "output": "898\n13\n2\n20\n14"
      },
      {
        "input": "1 100 0 1 1",
        "output": "1\n0\n0\n1\n1"
      },
      {
        "input": "365 0 0 1 365000",
        "output": "23\n73\n23\n1\n-1"
      },
      {
        "input": "13 20 0 20 1",
        "output": "220\n2\n0\n20\n1"
      },
      {
        "input": "1 0 0 1 1",
        "output": "0\n0\n0\n0\n-1"
      },
      {
        "input": "365 100 100 1000 365000",
        "output": "288000\n73\n0\n1000\n-1"
      },
      {
        "input": "292 26 25 458 104301",
        "output": "103844\n58\n2\n458\n-1"
      },
      {
        "input": "207 6 69 811 180606",
        "output": "130233\n41\n0\n811\n-1"
      },
      {
        "input": "147 92 83 324 363637",
        "output": "37785\n29\n0\n324\n-1"
      },
      {
        "input": "314 87 100 989 28052",
        "output": "245212\n62\n0\n989\n41"
      },
      {
        "input": "203 93 42 729 295219",
        "output": "114467\n40\n2\n729\n-1"
      },
      {
        "input": "223 73 8 793 195314",
        "output": "115461\n44\n10\n793\n-1"
      },
      {
        "input": "297 95 11 48 187999",
        "output": "11424\n59\n0\n48\n-1"
      },
      {
        "input": "344 83 51 457 52921",
        "output": "124738\n68\n0\n457\n148"
      },
      {
        "input": "353 34 69 175 234362",
        "output": "49309\n70\n0\n175\n-1"
      },
      {
        "input": "293 44 30 484 149467",
        "output": "110802\n58\n2\n484\n-1"
      },
      {
        "input": "87 36 52 20 132324",
        "output": "1400\n17\n0\n20\n-1"
      },
      {
        "input": "198 93 80 676 294715",
        "output": "105323\n39\n0\n676\n-1"
      },
      {
        "input": "194 73 94 191 238206",
        "output": "29654\n38\n0\n191\n-1"
      },
      {
        "input": "184 15 11 280 12404",
        "output": "38672\n36\n2\n280\n68"
      },
      {
        "input": "314 83 33 12 251616",
        "output": "3024\n62\n0\n12\n-1"
      },
      {
        "input": "339 31 88 491 145056",
        "output": "132220\n67\n0\n491\n-1"
      },
      {
        "input": "204 38 28 357 275363",
        "output": "56842\n40\n0\n357\n-1"
      },
      {
        "input": "244 26 19 10 129170",
        "output": "1960\n48\n0\n10\n-1"
      },
      {
        "input": "347 79 84 213 189040",
        "output": "59030\n69\n0\n213\n-1"
      },
      {
        "input": "341 40 6 280 190099",
        "output": "72414\n68\n6\n280\n-1"
      },
      {
        "input": "77 27 8 525 313246",
        "output": "19760\n15\n8\n525\n-1"
      },
      {
        "input": "209 53 25 981 11455",
        "output": "150294\n41\n4\n981\n33"
      },
      {
        "input": "60 32 79 577 120791",
        "output": "25769\n12\n0\n577\n-1"
      },
      {
        "input": "315 85 53 193 313216",
        "output": "48471\n63\n0\n193\n-1"
      },
      {
        "input": "68 98 31 395 347426",
        "output": "20341\n13\n0\n395\n-1"
      },
      {
        "input": "60 22 13 229 14633",
        "output": "9512\n12\n2\n229\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "65 2 1 20",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-periodic-production-3",
    "topic": "periodic-production",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "校園資源回收排程",
      "en": "Recycling schedule"
    },
    "description": {
      "zh": "回收站需要預估接下來 n 天能處理多少箱。第一天的基本計畫為 p，此後每天增加 s，但設備每天最多處理 cap 單位。每第 6 天進行例行停機，當天完全沒有產出。每第 9 天可使用額外資源，增加至多 4 單位的產量，但同樣不能超出每日上限。\n\n停機優先於額外產能：若某一天同時符合兩個週期，該天仍完全停機，不領取額外產量。基本計畫依日曆日成長，不會因停機而延後。額外產量只計實際增加的部分，例如基本計畫已達上限時加成為0。每日累計產量達到目標 g 後，仍繼續記錄到最後一天。\n\np 可大於 cap，此時基本量直接以 cap 計；s 可為0。若所有日期皆無產出，最高單日產量為0。首次達標只觀察第1至n天的日末累計，未達則輸出−1，g 保證為正。停機天數只計符合週期的日期，不把其他零產量日期算作停機。",
      "en": "Forecast n days with base p+(i-1)s capped at cap. Every 6th day stops. Every 9th calendar day gets up to 4 extra units if working.\n\nMaintenance takes precedence. Growth follows calendar days. Extra counts only actual added units. Continue after reaching target g.\n\np may exceed cap, s may be zero. All-zero output has peak 0. First target is measured at day end, -1 if absent. Only scheduled stops count."
    },
    "variables": {
      "zh": "n為天數、p首日計畫、s每日成長、cap每日上限、g累計目標；P_i基本產量、A_i實際產量、B_i實際額外量。",
      "en": "n days,p initial,s growth,cap limit,g target; P_i base,A_i actual,B_i extra."
    },
    "definition": {
      "zh": "P_i=min(cap,p+(i−1)s)。若 i mod 6=0，A_i=B_i=0；否則 B_i=min(4,cap−P_i) 當 i mod 9=0，其餘0，A_i=P_i+B_i。總量ΣA_i，額外ΣB_i。",
      "en": "Base=min(cap,p+(i-1)s); stop at multiples of 6; otherwise extra=min(4,cap-base) at multiples of 9. Actual=base+extra."
    },
    "input": {
      "zh": "n p s cap g，五個整數；n 1–365，p,s 0–100，cap 1–1000，g 1–365000。",
      "en": "n p s cap g; n1..365,p,s0..100,cap1..1000,g1..365000."
    },
    "output": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "outputFields": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "sampleExplanation": {
      "zh": "範例一：全期總產量754、停機9天、實際加成4，首次達標日14。",
      "en": "Example 1: Total 754, stops 9, bonus 4."
    },
    "hint": {
      "zh": "先判停機，再加額外產能。",
      "en": "Check maintenance first."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread p:Int\nread s:Int\nread cap:Int\nread g:Int\ntotal = 0\nstops = 0\nextra = 0\npeak = 0\nfirst = -1\nfor i in 1..n\n    x = p + (i - 1) * s\n    if x > cap\n        x = cap\n    if i % 6 == 0\n        x = 0\n        stops += 1\n    else if i % 9 == 0\n        b = 4\n        if b > cap - x\n            b = cap - x\n        x += b\n        extra += b\n    total += x\n    if x > peak\n        peak = x\n    if first == -1 and total >= g\n        first = i\nsay total\nsay stops\nsay extra\nsay peak\nsay first",
    "cases": [
      {
        "input": "54 2 1 20 100",
        "output": "754\n9\n4\n20\n14"
      },
      {
        "input": "1 100 0 1 1",
        "output": "1\n0\n0\n1\n1"
      },
      {
        "input": "365 0 0 1 365000",
        "output": "20\n60\n20\n1\n-1"
      },
      {
        "input": "9 20 0 20 1",
        "output": "160\n1\n0\n20\n1"
      },
      {
        "input": "1 0 0 1 1",
        "output": "0\n0\n0\n0\n-1"
      },
      {
        "input": "365 100 100 1000 365000",
        "output": "300904\n60\n4\n1000\n-1"
      },
      {
        "input": "187 17 26 303 225457",
        "output": "45712\n31\n4\n303\n-1"
      },
      {
        "input": "36 11 16 162 86187",
        "output": "4145\n6\n4\n162\n-1"
      },
      {
        "input": "264 77 69 572 222427",
        "output": "123962\n44\n0\n572\n-1"
      },
      {
        "input": "110 48 44 38 202595",
        "output": "3496\n18\n0\n38\n-1"
      },
      {
        "input": "35 31 76 792 57218",
        "output": "19954\n5\n4\n792\n-1"
      },
      {
        "input": "218 34 61 733 25649",
        "output": "129470\n36\n4\n733\n49"
      },
      {
        "input": "218 30 3 851 101533",
        "output": "64587\n36\n48\n681\n-1"
      },
      {
        "input": "332 4 77 77 263417",
        "output": "21256\n55\n0\n77\n-1"
      },
      {
        "input": "49 33 45 657 105807",
        "output": "22828\n8\n4\n657\n-1"
      },
      {
        "input": "163 52 37 296 11069",
        "output": "39384\n27\n0\n296\n49"
      },
      {
        "input": "25 24 57 556 343013",
        "output": "9172\n4\n4\n556\n-1"
      },
      {
        "input": "130 4 73 317 361232",
        "output": "33718\n21\n0\n317\n-1"
      },
      {
        "input": "218 7 19 575 185730",
        "output": "97108\n36\n8\n575\n-1"
      },
      {
        "input": "348 100 81 422 203411",
        "output": "121578\n58\n0\n422\n-1"
      },
      {
        "input": "298 68 37 260 225086",
        "output": "64150\n49\n0\n260\n-1"
      },
      {
        "input": "63 85 28 770 198147",
        "output": "33261\n10\n4\n770\n-1"
      },
      {
        "input": "209 81 83 85 254641",
        "output": "14871\n34\n0\n85\n-1"
      },
      {
        "input": "144 74 54 891 152208",
        "output": "101102\n24\n4\n891\n-1"
      },
      {
        "input": "234 66 84 709 97860",
        "output": "135686\n39\n0\n709\n170"
      },
      {
        "input": "317 26 33 680 129070",
        "output": "174267\n52\n4\n680\n238"
      },
      {
        "input": "40 5 63 608 231280",
        "output": "17769\n6\n4\n608\n-1"
      },
      {
        "input": "235 11 24 28 264886",
        "output": "5471\n39\n0\n28\n-1"
      },
      {
        "input": "98 56 78 453 52547",
        "output": "35941\n16\n0\n453\n-1"
      },
      {
        "input": "314 18 99 788 277509",
        "output": "203343\n52\n0\n788\n-1"
      },
      {
        "input": "64 31 30 882 19433",
        "output": "36861\n10\n8\n882\n41"
      },
      {
        "input": "80 19 85 708 250251",
        "output": "44563\n13\n4\n708\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "54 2 1 20",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-periodic-production-4",
    "topic": "periodic-production",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "溫室自動灌溉規劃",
      "en": "Greenhouse irrigation"
    },
    "description": {
      "zh": "溫室需要預估接下來 n 天能處理多少水量單位。第一天的基本計畫為 p，此後每天增加 s，但設備每天最多處理 cap 單位。每第 4 天進行例行停機，當天完全沒有產出。每第 10 天可使用額外資源，增加至多 5 單位的產量，但同樣不能超出每日上限。\n\n停機優先於額外產能：若某一天同時符合兩個週期，該天仍完全停機，不領取額外產量。基本計畫依日曆日成長，不會因停機而延後。額外產量只計實際增加的部分，例如基本計畫已達上限時加成為0。每日累計產量達到目標 g 後，仍繼續記錄到最後一天。\n\np 可大於 cap，此時基本量直接以 cap 計；s 可為0。若所有日期皆無產出，最高單日產量為0。首次達標只觀察第1至n天的日末累計，未達則輸出−1，g 保證為正。停機天數只計符合週期的日期，不把其他零產量日期算作停機。",
      "en": "Forecast n days with base p+(i-1)s capped at cap. Every 4th day stops. Every 10th calendar day gets up to 5 extra units if working.\n\nMaintenance takes precedence. Growth follows calendar days. Extra counts only actual added units. Continue after reaching target g.\n\np may exceed cap, s may be zero. All-zero output has peak 0. First target is measured at day end, -1 if absent. Only scheduled stops count."
    },
    "variables": {
      "zh": "n為天數、p首日計畫、s每日成長、cap每日上限、g累計目標；P_i基本產量、A_i實際產量、B_i實際額外量。",
      "en": "n days,p initial,s growth,cap limit,g target; P_i base,A_i actual,B_i extra."
    },
    "definition": {
      "zh": "P_i=min(cap,p+(i−1)s)。若 i mod 4=0，A_i=B_i=0；否則 B_i=min(5,cap−P_i) 當 i mod 10=0，其餘0，A_i=P_i+B_i。總量ΣA_i，額外ΣB_i。",
      "en": "Base=min(cap,p+(i-1)s); stop at multiples of 4; otherwise extra=min(5,cap-base) at multiples of 10. Actual=base+extra."
    },
    "input": {
      "zh": "n p s cap g，五個整數；n 1–365，p,s 0–100，cap 1–1000，g 1–365000。",
      "en": "n p s cap g; n1..365,p,s0..100,cap1..1000,g1..365000."
    },
    "output": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "outputFields": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "sampleExplanation": {
      "zh": "範例一：全期總產量470、停機10天、實際加成5，首次達標日15。",
      "en": "Example 1: Total 470, stops 10, bonus 5."
    },
    "hint": {
      "zh": "先判停機，再加額外產能。",
      "en": "Check maintenance first."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread p:Int\nread s:Int\nread cap:Int\nread g:Int\ntotal = 0\nstops = 0\nextra = 0\npeak = 0\nfirst = -1\nfor i in 1..n\n    x = p + (i - 1) * s\n    if x > cap\n        x = cap\n    if i % 4 == 0\n        x = 0\n        stops += 1\n    else if i % 10 == 0\n        b = 5\n        if b > cap - x\n            b = cap - x\n        x += b\n        extra += b\n    total += x\n    if x > peak\n        peak = x\n    if first == -1 and total >= g\n        first = i\nsay total\nsay stops\nsay extra\nsay peak\nsay first",
    "cases": [
      {
        "input": "40 2 1 20 100",
        "output": "470\n10\n5\n20\n15"
      },
      {
        "input": "1 100 0 1 1",
        "output": "1\n0\n0\n1\n1"
      },
      {
        "input": "365 0 0 1 365000",
        "output": "18\n91\n18\n1\n-1"
      },
      {
        "input": "10 20 0 20 1",
        "output": "160\n2\n0\n20\n1"
      },
      {
        "input": "1 0 0 1 1",
        "output": "0\n0\n0\n0\n-1"
      },
      {
        "input": "365 100 100 1000 365000",
        "output": "270300\n91\n0\n1000\n-1"
      },
      {
        "input": "212 81 86 215 274904",
        "output": "34003\n53\n0\n215\n-1"
      },
      {
        "input": "139 64 72 585 176485",
        "output": "59595\n34\n0\n585\n-1"
      },
      {
        "input": "51 40 86 497 86842",
        "output": "18130\n12\n0\n497\n-1"
      },
      {
        "input": "206 29 43 791 214706",
        "output": "116973\n51\n5\n791\n-1"
      },
      {
        "input": "28 2 4 304 53974",
        "output": "1139\n7\n5\n106\n-1"
      },
      {
        "input": "52 87 96 467 293049",
        "output": "17361\n13\n0\n467\n-1"
      },
      {
        "input": "190 46 43 808 149094",
        "output": "109912\n47\n5\n808\n-1"
      },
      {
        "input": "132 25 19 81 47808",
        "output": "7908\n33\n0\n81\n-1"
      },
      {
        "input": "149 36 71 907 254473",
        "output": "96926\n37\n5\n907\n-1"
      },
      {
        "input": "301 23 39 550 20693",
        "output": "121238\n75\n5\n550\n58"
      },
      {
        "input": "140 73 4 820 168377",
        "output": "36680\n35\n35\n625\n-1"
      },
      {
        "input": "177 89 69 550 201560",
        "output": "71626\n44\n0\n550\n-1"
      },
      {
        "input": "121 66 79 140 101989",
        "output": "12666\n30\n0\n140\n-1"
      },
      {
        "input": "9 25 11 447 151237",
        "output": "461\n2\n0\n113\n-1"
      },
      {
        "input": "145 42 53 503 263416",
        "output": "52978\n36\n0\n503\n-1"
      },
      {
        "input": "317 32 84 355 24838",
        "output": "83773\n79\n0\n355\n95"
      },
      {
        "input": "181 52 66 791 229535",
        "output": "103900\n45\n5\n791\n-1"
      },
      {
        "input": "33 34 20 1 203062",
        "output": "25\n8\n0\n1\n-1"
      },
      {
        "input": "124 44 31 303 122413",
        "output": "27172\n31\n0\n303\n-1"
      },
      {
        "input": "352 15 47 955 260342",
        "output": "244370\n88\n5\n955\n-1"
      },
      {
        "input": "186 72 54 48 61642",
        "output": "6720\n46\n0\n48\n-1"
      },
      {
        "input": "248 62 15 888 129066",
        "output": "147501\n62\n15\n888\n221"
      },
      {
        "input": "252 9 85 47 188486",
        "output": "8845\n63\n0\n47\n-1"
      },
      {
        "input": "103 54 77 882 320148",
        "output": "64814\n25\n5\n882\n-1"
      },
      {
        "input": "298 99 2 548 94850",
        "output": "84670\n74\n55\n548\n-1"
      },
      {
        "input": "206 100 89 928 353864",
        "output": "140336\n51\n5\n928\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "40 2 1 20",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-periodic-production-5",
    "topic": "periodic-production",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "電路板測試工站",
      "en": "PCB test station"
    },
    "description": {
      "zh": "測試站需要預估接下來 n 天能處理多少電路板。第一天的基本計畫為 p，此後每天增加 s，但設備每天最多處理 cap 單位。每第 8 天進行例行停機，當天完全沒有產出。每第 15 天可使用額外資源，增加至多 6 單位的產量，但同樣不能超出每日上限。\n\n停機優先於額外產能：若某一天同時符合兩個週期，該天仍完全停機，不領取額外產量。基本計畫依日曆日成長，不會因停機而延後。額外產量只計實際增加的部分，例如基本計畫已達上限時加成為0。每日累計產量達到目標 g 後，仍繼續記錄到最後一天。\n\np 可大於 cap，此時基本量直接以 cap 計；s 可為0。若所有日期皆無產出，最高單日產量為0。首次達標只觀察第1至n天的日末累計，未達則輸出−1，g 保證為正。停機天數只計符合週期的日期，不把其他零產量日期算作停機。",
      "en": "Forecast n days with base p+(i-1)s capped at cap. Every 8th day stops. Every 15th calendar day gets up to 6 extra units if working.\n\nMaintenance takes precedence. Growth follows calendar days. Extra counts only actual added units. Continue after reaching target g.\n\np may exceed cap, s may be zero. All-zero output has peak 0. First target is measured at day end, -1 if absent. Only scheduled stops count."
    },
    "variables": {
      "zh": "n為天數、p首日計畫、s每日成長、cap每日上限、g累計目標；P_i基本產量、A_i實際產量、B_i實際額外量。",
      "en": "n days,p initial,s growth,cap limit,g target; P_i base,A_i actual,B_i extra."
    },
    "definition": {
      "zh": "P_i=min(cap,p+(i−1)s)。若 i mod 8=0，A_i=B_i=0；否則 B_i=min(6,cap−P_i) 當 i mod 15=0，其餘0，A_i=P_i+B_i。總量ΣA_i，額外ΣB_i。",
      "en": "Base=min(cap,p+(i-1)s); stop at multiples of 8; otherwise extra=min(6,cap-base) at multiples of 15. Actual=base+extra."
    },
    "input": {
      "zh": "n p s cap g，五個整數；n 1–365，p,s 0–100，cap 1–1000，g 1–365000。",
      "en": "n p s cap g; n1..365,p,s0..100,cap1..1000,g1..365000."
    },
    "output": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "outputFields": {
      "zh": "五行：總產量、停機天數、實際額外產量、最高單日產量、首次達標日（無−1）。",
      "en": "Five lines: total,stop days,extra,peak,first target (-1 if none)."
    },
    "sampleExplanation": {
      "zh": "範例一：全期總產量1947、停機15天、實際加成4，首次達標日14。",
      "en": "Example 1: Total 1947, stops 15, bonus 4."
    },
    "hint": {
      "zh": "先判停機，再加額外產能。",
      "en": "Check maintenance first."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread p:Int\nread s:Int\nread cap:Int\nread g:Int\ntotal = 0\nstops = 0\nextra = 0\npeak = 0\nfirst = -1\nfor i in 1..n\n    x = p + (i - 1) * s\n    if x > cap\n        x = cap\n    if i % 8 == 0\n        x = 0\n        stops += 1\n    else if i % 15 == 0\n        b = 6\n        if b > cap - x\n            b = cap - x\n        x += b\n        extra += b\n    total += x\n    if x > peak\n        peak = x\n    if first == -1 and total >= g\n        first = i\nsay total\nsay stops\nsay extra\nsay peak\nsay first",
    "cases": [
      {
        "input": "120 2 1 20 100",
        "output": "1947\n15\n4\n20\n14"
      },
      {
        "input": "1 100 0 1 1",
        "output": "1\n0\n0\n1\n1"
      },
      {
        "input": "365 0 0 1 365000",
        "output": "21\n45\n21\n1\n-1"
      },
      {
        "input": "15 20 0 20 1",
        "output": "280\n1\n0\n20\n1"
      },
      {
        "input": "1 0 0 1 1",
        "output": "0\n0\n0\n0\n-1"
      },
      {
        "input": "365 100 100 1000 365000",
        "output": "315700\n45\n0\n1000\n-1"
      },
      {
        "input": "225 38 66 75 189551",
        "output": "14738\n28\n0\n75\n-1"
      },
      {
        "input": "206 23 35 213 154901",
        "output": "37938\n25\n0\n213\n-1"
      },
      {
        "input": "310 14 69 526 109787",
        "output": "140937\n38\n0\n526\n243"
      },
      {
        "input": "180 52 54 462 39353",
        "output": "71260\n22\n0\n462\n101"
      },
      {
        "input": "172 100 57 232 336378",
        "output": "34807\n21\n0\n232\n-1"
      },
      {
        "input": "302 64 17 783 266156",
        "output": "193581\n37\n12\n783\n-1"
      },
      {
        "input": "226 59 81 346 171898",
        "output": "67846\n28\n0\n346\n-1"
      },
      {
        "input": "153 3 100 357 220090",
        "output": "47022\n19\n0\n357\n-1"
      },
      {
        "input": "226 13 19 945 126669",
        "output": "166317\n28\n18\n945\n179"
      },
      {
        "input": "159 3 24 548 147909",
        "output": "70825\n19\n6\n548\n-1"
      },
      {
        "input": "321 46 84 796 143490",
        "output": "220112\n40\n0\n796\n211"
      },
      {
        "input": "66 67 83 817 238536",
        "output": "43790\n8\n0\n817\n-1"
      },
      {
        "input": "357 25 10 786 245699",
        "output": "220050\n44\n30\n786\n-1"
      },
      {
        "input": "296 71 55 920 124749",
        "output": "231790\n37\n6\n920\n163"
      },
      {
        "input": "74 0 30 57 49927",
        "output": "3621\n9\n0\n57\n-1"
      },
      {
        "input": "269 12 61 39 166790",
        "output": "9177\n33\n0\n39\n-1"
      },
      {
        "input": "10 25 52 935 118976",
        "output": "2201\n1\n0\n493\n-1"
      },
      {
        "input": "110 99 40 143 20758",
        "output": "13823\n13\n0\n143\n-1"
      },
      {
        "input": "348 72 4 884 64085",
        "output": "196868\n43\n72\n884\n175"
      },
      {
        "input": "144 90 88 705 283001",
        "output": "86373\n18\n0\n705\n-1"
      },
      {
        "input": "317 99 39 149 59313",
        "output": "41361\n39\n0\n149\n-1"
      },
      {
        "input": "188 66 29 422 176982",
        "output": "67417\n23\n0\n422\n-1"
      },
      {
        "input": "273 30 75 521 217153",
        "output": "122657\n34\n0\n521\n-1"
      },
      {
        "input": "144 4 11 677 312603",
        "output": "66725\n18\n24\n677\n-1"
      },
      {
        "input": "212 74 12 287 57465",
        "output": "51552\n26\n6\n287\n-1"
      },
      {
        "input": "144 62 43 144 115584",
        "output": "18023\n18\n0\n144\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "120 2 1 20",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-digit-audit-1",
    "topic": "digit-audit",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "圖書館條碼檢查",
      "en": "Library barcode audit"
    },
    "description": {
      "zh": "資料庫以固定 6 位十進位數字表示圖書編號。輸入時為方便處理，只提供非負整數，因此左側的0可能省略。系統必須先在概念上補足至 6 位，再逐位分析；原始編號的所有位數都要計入，包括補上的0。\n\n從右至左將個位編為0、十位編為1，以此類推。偶數編號位的權重為1，奇數編號位權重為3。把每個位數乘其權重後加總，得到加權校驗值 C；C 被 7 整除時編號有效。另需計算一般各位和、0的數量、校驗餘數，以及反轉全部固定位數後視為整數的值。\n\nn=0 仍代表 6 個0，而不是一位；反轉後所有前導0省略，不輸出固定寬度字串。若原編號末尾有0，反轉後自然變成前導0；相同數字在不同位置分別計算。這不是加密演算法，只是本題自訂的校驗規則。有效與否只看加權和，不能以一般各位和或 n 本身的餘數代替。",
      "en": "Treat n as a fixed-width 6-digit decimal ID, including leading zeros.\n\nRightmost digit index0. Weights 1 on even indices, 3 on odd. Valid iff weighted sum divisible by 7. Report digit sum, weighted sum, remainder, zero count, validity and reversed integer.\n\nZero means 6 zeros. Reverse is printed as an integer. This is a toy checksum; use weighted sum, not n or unweighted sum."
    },
    "variables": {
      "zh": "n原始整數；d_i為從右第i位，i=0..5；S各位和、C加權和、R餘數、Z零位數、V有效旗標、B反轉。",
      "en": "n integer; d_i right-indexed digit; S sum,C weighted sum,R remainder,Z zeros,V validity,B reversal."
    },
    "definition": {
      "zh": "d_i=⌊n/10^i⌋ mod10；S=Σd_i，C=Σ(d_i×w_i)，i偶數時w_i=1，否則3。R=C mod7，V=[R=0]，B=Σd_i×10^(5−i)。",
      "en": "d_i=floor(n/10^i) mod10; S=sum(d_i), C=sum(d_i*w_i), weights 1/3; R=C mod7, V=[R=0], reverse B."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤999999。",
      "en": "One integer n 0..999999."
    },
    "output": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "outputFields": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "sampleExplanation": {
      "zh": "範例一：原編號補足固定位數後，各位和6、加權和16，除以7餘2，共3個0。",
      "en": "Example 1: Digit sum 6, weighted sum 16, remainder 2."
    },
    "hint": {
      "zh": "固定執行指定次數，不要在商變0時提前停止。",
      "en": "Process exactly the stated width."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\ns = 0\nc = 0\nz = 0\nrev = 0\nweight = 1\nrepeat 6\n    d = x % 10\n    x = (x - d) / 10\n    s += d\n    c += d * weight\n    if d == 0\n        z += 1\n    rev = rev * 10 + d\n    weight = 4 - weight\nr = c % 7\nvalid = 0\nif r == 0\n    valid = 1\nsay s\nsay c\nsay r\nsay z\nsay valid\nsay rev",
    "cases": [
      {
        "input": "12030",
        "output": "6\n16\n2\n3\n0\n30210"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n6\n1\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n1\n5\n0\n100000"
      },
      {
        "input": "100000",
        "output": "1\n3\n3\n5\n0\n1"
      },
      {
        "input": "999999",
        "output": "54\n108\n3\n0\n0\n999999"
      },
      {
        "input": "134292",
        "output": "21\n49\n0\n0\n1\n292431"
      },
      {
        "input": "883087",
        "output": "34\n72\n2\n1\n0\n780388"
      },
      {
        "input": "50584",
        "output": "22\n38\n3\n2\n0\n485050"
      },
      {
        "input": "380948",
        "output": "32\n46\n4\n1\n0\n849083"
      },
      {
        "input": "65205",
        "output": "18\n28\n0\n2\n1\n502560"
      },
      {
        "input": "291381",
        "output": "24\n46\n4\n0\n0\n183192"
      },
      {
        "input": "112222",
        "output": "10\n20\n6\n0\n0\n222211"
      },
      {
        "input": "605404",
        "output": "19\n41\n6\n2\n0\n404506"
      },
      {
        "input": "829",
        "output": "19\n23\n2\n3\n0\n928000"
      },
      {
        "input": "966809",
        "output": "38\n68\n5\n1\n0\n908669"
      },
      {
        "input": "894926",
        "output": "38\n66\n3\n0\n0\n629498"
      },
      {
        "input": "860989",
        "output": "40\n72\n2\n1\n0\n989068"
      },
      {
        "input": "657089",
        "output": "35\n77\n0\n1\n1\n980756"
      },
      {
        "input": "615552",
        "output": "24\n56\n0\n0\n1\n255516"
      },
      {
        "input": "90651",
        "output": "21\n31\n3\n2\n0\n156090"
      },
      {
        "input": "833946",
        "output": "33\n63\n0\n0\n1\n649338"
      },
      {
        "input": "343124",
        "output": "17\n33\n5\n0\n0\n421343"
      },
      {
        "input": "87724",
        "output": "28\n46\n4\n1\n0\n427780"
      },
      {
        "input": "490553",
        "output": "26\n44\n2\n1\n0\n355094"
      },
      {
        "input": "879448",
        "output": "40\n82\n5\n0\n0\n844978"
      },
      {
        "input": "484106",
        "output": "23\n39\n4\n1\n0\n601484"
      },
      {
        "input": "639587",
        "output": "38\n84\n0\n0\n1\n785936"
      },
      {
        "input": "727260",
        "output": "24\n64\n1\n1\n0\n62727"
      },
      {
        "input": "947482",
        "output": "34\n82\n5\n0\n0\n284749"
      },
      {
        "input": "192055",
        "output": "22\n38\n3\n1\n0\n550291"
      },
      {
        "input": "550121",
        "output": "14\n28\n0\n1\n1\n121055"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-digit-audit-2",
    "topic": "digit-audit",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "校慶票券校驗",
      "en": "Fair ticket checksum"
    },
    "description": {
      "zh": "資料庫以固定 7 位十進位數字表示票券編號。輸入時為方便處理，只提供非負整數，因此左側的0可能省略。系統必須先在概念上補足至 7 位，再逐位分析；原始編號的所有位數都要計入，包括補上的0。\n\n從右至左將個位編為0、十位編為1，以此類推。偶數編號位的權重為1，奇數編號位權重為2。把每個位數乘其權重後加總，得到加權校驗值 C；C 被 11 整除時編號有效。另需計算一般各位和、0的數量、校驗餘數，以及反轉全部固定位數後視為整數的值。\n\nn=0 仍代表 7 個0，而不是一位；反轉後所有前導0省略，不輸出固定寬度字串。若原編號末尾有0，反轉後自然變成前導0；相同數字在不同位置分別計算。這不是加密演算法，只是本題自訂的校驗規則。有效與否只看加權和，不能以一般各位和或 n 本身的餘數代替。",
      "en": "Treat n as a fixed-width 7-digit decimal ID, including leading zeros.\n\nRightmost digit index0. Weights 1 on even indices, 2 on odd. Valid iff weighted sum divisible by 11. Report digit sum, weighted sum, remainder, zero count, validity and reversed integer.\n\nZero means 7 zeros. Reverse is printed as an integer. This is a toy checksum; use weighted sum, not n or unweighted sum."
    },
    "variables": {
      "zh": "n原始整數；d_i為從右第i位，i=0..6；S各位和、C加權和、R餘數、Z零位數、V有效旗標、B反轉。",
      "en": "n integer; d_i right-indexed digit; S sum,C weighted sum,R remainder,Z zeros,V validity,B reversal."
    },
    "definition": {
      "zh": "d_i=⌊n/10^i⌋ mod10；S=Σd_i，C=Σ(d_i×w_i)，i偶數時w_i=1，否則2。R=C mod11，V=[R=0]，B=Σd_i×10^(6−i)。",
      "en": "d_i=floor(n/10^i) mod10; S=sum(d_i), C=sum(d_i*w_i), weights 1/2; R=C mod11, V=[R=0], reverse B."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤9999999。",
      "en": "One integer n 0..9999999."
    },
    "output": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "outputFields": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "sampleExplanation": {
      "zh": "範例一：原編號補足固定位數後，各位和6、加權和11，除以11餘0，共4個0。",
      "en": "Example 1: Digit sum 6, weighted sum 11, remainder 0."
    },
    "hint": {
      "zh": "固定執行指定次數，不要在商變0時提前停止。",
      "en": "Process exactly the stated width."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\ns = 0\nc = 0\nz = 0\nrev = 0\nweight = 1\nrepeat 7\n    d = x % 10\n    x = (x - d) / 10\n    s += d\n    c += d * weight\n    if d == 0\n        z += 1\n    rev = rev * 10 + d\n    weight = 3 - weight\nr = c % 11\nvalid = 0\nif r == 0\n    valid = 1\nsay s\nsay c\nsay r\nsay z\nsay valid\nsay rev",
    "cases": [
      {
        "input": "12030",
        "output": "6\n11\n0\n4\n1\n302100"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n7\n1\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n1\n6\n0\n1000000"
      },
      {
        "input": "1000000",
        "output": "1\n1\n1\n6\n0\n1"
      },
      {
        "input": "9999999",
        "output": "63\n90\n2\n0\n0\n9999999"
      },
      {
        "input": "1030392",
        "output": "18\n27\n5\n2\n0\n2930301"
      },
      {
        "input": "282243",
        "output": "21\n29\n7\n1\n0\n3422820"
      },
      {
        "input": "389680",
        "output": "34\n54\n10\n2\n0\n869830"
      },
      {
        "input": "5864896",
        "output": "46\n67\n1\n0\n0\n6984685"
      },
      {
        "input": "5369666",
        "output": "41\n59\n4\n0\n0\n6669635"
      },
      {
        "input": "7054970",
        "output": "32\n43\n10\n2\n0\n794507"
      },
      {
        "input": "5963783",
        "output": "41\n61\n6\n0\n0\n3873695"
      },
      {
        "input": "4383790",
        "output": "34\n49\n5\n1\n0\n973834"
      },
      {
        "input": "5020013",
        "output": "11\n12\n1\n3\n0\n3100205"
      },
      {
        "input": "5636320",
        "output": "25\n39\n6\n1\n0\n236365"
      },
      {
        "input": "1401363",
        "output": "18\n29\n7\n1\n0\n3631041"
      },
      {
        "input": "4271798",
        "output": "38\n50\n6\n0\n0\n8971724"
      },
      {
        "input": "6405357",
        "output": "30\n44\n0\n1\n1\n7535046"
      },
      {
        "input": "4823963",
        "output": "35\n52\n8\n0\n0\n3693284"
      },
      {
        "input": "5545701",
        "output": "27\n37\n4\n1\n0\n1075455"
      },
      {
        "input": "4015836",
        "output": "27\n35\n2\n1\n0\n6385104"
      },
      {
        "input": "2322550",
        "output": "19\n29\n7\n1\n0\n552232"
      },
      {
        "input": "7783373",
        "output": "38\n55\n0\n0\n1\n3733877"
      },
      {
        "input": "6655954",
        "output": "40\n56\n1\n0\n0\n4595566"
      },
      {
        "input": "4956133",
        "output": "31\n49\n5\n0\n0\n3316594"
      },
      {
        "input": "2899581",
        "output": "42\n67\n1\n0\n0\n1859982"
      },
      {
        "input": "975709",
        "output": "37\n51\n7\n2\n0\n9075790"
      },
      {
        "input": "4899951",
        "output": "45\n67\n1\n0\n0\n1599984"
      },
      {
        "input": "7151828",
        "output": "32\n36\n3\n0\n0\n8281517"
      },
      {
        "input": "9441461",
        "output": "29\n40\n7\n0\n0\n1641449"
      },
      {
        "input": "5877612",
        "output": "36\n52\n8\n0\n0\n2167785"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-digit-audit-3",
    "topic": "digit-audit",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "電子零件批號分析",
      "en": "Part batch audit"
    },
    "description": {
      "zh": "資料庫以固定 8 位十進位數字表示零件批號。輸入時為方便處理，只提供非負整數，因此左側的0可能省略。系統必須先在概念上補足至 8 位，再逐位分析；原始編號的所有位數都要計入，包括補上的0。\n\n從右至左將個位編為0、十位編為1，以此類推。偶數編號位的權重為1，奇數編號位權重為5。把每個位數乘其權重後加總，得到加權校驗值 C；C 被 13 整除時編號有效。另需計算一般各位和、0的數量、校驗餘數，以及反轉全部固定位數後視為整數的值。\n\nn=0 仍代表 8 個0，而不是一位；反轉後所有前導0省略，不輸出固定寬度字串。若原編號末尾有0，反轉後自然變成前導0；相同數字在不同位置分別計算。這不是加密演算法，只是本題自訂的校驗規則。有效與否只看加權和，不能以一般各位和或 n 本身的餘數代替。",
      "en": "Treat n as a fixed-width 8-digit decimal ID, including leading zeros.\n\nRightmost digit index0. Weights 1 on even indices, 5 on odd. Valid iff weighted sum divisible by 13. Report digit sum, weighted sum, remainder, zero count, validity and reversed integer.\n\nZero means 8 zeros. Reverse is printed as an integer. This is a toy checksum; use weighted sum, not n or unweighted sum."
    },
    "variables": {
      "zh": "n原始整數；d_i為從右第i位，i=0..7；S各位和、C加權和、R餘數、Z零位數、V有效旗標、B反轉。",
      "en": "n integer; d_i right-indexed digit; S sum,C weighted sum,R remainder,Z zeros,V validity,B reversal."
    },
    "definition": {
      "zh": "d_i=⌊n/10^i⌋ mod10；S=Σd_i，C=Σ(d_i×w_i)，i偶數時w_i=1，否則5。R=C mod13，V=[R=0]，B=Σd_i×10^(7−i)。",
      "en": "d_i=floor(n/10^i) mod10; S=sum(d_i), C=sum(d_i*w_i), weights 1/5; R=C mod13, V=[R=0], reverse B."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤99999999。",
      "en": "One integer n 0..99999999."
    },
    "output": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "outputFields": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "sampleExplanation": {
      "zh": "範例一：原編號補足固定位數後，各位和6、加權和26，除以13餘0，共5個0。",
      "en": "Example 1: Digit sum 6, weighted sum 26, remainder 0."
    },
    "hint": {
      "zh": "固定執行指定次數，不要在商變0時提前停止。",
      "en": "Process exactly the stated width."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\ns = 0\nc = 0\nz = 0\nrev = 0\nweight = 1\nrepeat 8\n    d = x % 10\n    x = (x - d) / 10\n    s += d\n    c += d * weight\n    if d == 0\n        z += 1\n    rev = rev * 10 + d\n    weight = 6 - weight\nr = c % 13\nvalid = 0\nif r == 0\n    valid = 1\nsay s\nsay c\nsay r\nsay z\nsay valid\nsay rev",
    "cases": [
      {
        "input": "12030",
        "output": "6\n26\n0\n5\n1\n3021000"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n8\n1\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n1\n7\n0\n10000000"
      },
      {
        "input": "10000000",
        "output": "1\n5\n5\n7\n0\n1"
      },
      {
        "input": "99999999",
        "output": "72\n216\n8\n0\n0\n99999999"
      },
      {
        "input": "8297871",
        "output": "42\n106\n2\n1\n0\n17879280"
      },
      {
        "input": "8208109",
        "output": "28\n68\n3\n3\n0\n90180280"
      },
      {
        "input": "13693842",
        "output": "36\n92\n1\n0\n0\n24839631"
      },
      {
        "input": "3932640",
        "output": "27\n87\n9\n2\n0\n4623930"
      },
      {
        "input": "15417415",
        "output": "28\n80\n2\n0\n0\n51471451"
      },
      {
        "input": "12435892",
        "output": "34\n110\n6\n0\n0\n29853421"
      },
      {
        "input": "11051209",
        "output": "19\n27\n1\n2\n0\n90215011"
      },
      {
        "input": "8704988",
        "output": "44\n120\n3\n2\n0\n88940780"
      },
      {
        "input": "14781161",
        "output": "29\n89\n11\n0\n0\n16118741"
      },
      {
        "input": "14468845",
        "output": "40\n108\n4\n0\n0\n54886441"
      },
      {
        "input": "15643468",
        "output": "37\n101\n10\n0\n0\n86434651"
      },
      {
        "input": "5296708",
        "output": "37\n69\n4\n2\n0\n80769250"
      },
      {
        "input": "13006987",
        "output": "34\n94\n3\n2\n0\n78960031"
      },
      {
        "input": "16320157",
        "output": "25\n61\n9\n1\n0\n75102361"
      },
      {
        "input": "15211345",
        "output": "22\n54\n2\n0\n0\n54311251"
      },
      {
        "input": "15263676",
        "output": "36\n88\n10\n0\n0\n67636251"
      },
      {
        "input": "13585280",
        "output": "32\n108\n4\n1\n0\n8258531"
      },
      {
        "input": "6838023",
        "output": "30\n102\n11\n2\n0\n32083860"
      },
      {
        "input": "15979084",
        "output": "43\n151\n8\n1\n0\n48097951"
      },
      {
        "input": "14153513",
        "output": "23\n47\n8\n0\n0\n31535141"
      },
      {
        "input": "11821404",
        "output": "21\n61\n9\n1\n0\n40412811"
      },
      {
        "input": "4485295",
        "output": "37\n109\n5\n1\n0\n59258440"
      },
      {
        "input": "13160175",
        "output": "24\n60\n8\n1\n0\n57106131"
      },
      {
        "input": "4734894",
        "output": "39\n119\n2\n1\n0\n49843740"
      },
      {
        "input": "4671220",
        "output": "22\n58\n6\n2\n0\n2217640"
      },
      {
        "input": "127578",
        "output": "30\n90\n12\n2\n0\n87572100"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-digit-audit-4",
    "topic": "digit-audit",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "網購訂單編號驗證",
      "en": "Online order ID audit"
    },
    "description": {
      "zh": "資料庫以固定 6 位十進位數字表示訂單編號。輸入時為方便處理，只提供非負整數，因此左側的0可能省略。系統必須先在概念上補足至 6 位，再逐位分析；原始編號的所有位數都要計入，包括補上的0。\n\n從右至左將個位編為0、十位編為1，以此類推。偶數編號位的權重為1，奇數編號位權重為7。把每個位數乘其權重後加總，得到加權校驗值 C；C 被 17 整除時編號有效。另需計算一般各位和、0的數量、校驗餘數，以及反轉全部固定位數後視為整數的值。\n\nn=0 仍代表 6 個0，而不是一位；反轉後所有前導0省略，不輸出固定寬度字串。若原編號末尾有0，反轉後自然變成前導0；相同數字在不同位置分別計算。這不是加密演算法，只是本題自訂的校驗規則。有效與否只看加權和，不能以一般各位和或 n 本身的餘數代替。",
      "en": "Treat n as a fixed-width 6-digit decimal ID, including leading zeros.\n\nRightmost digit index0. Weights 1 on even indices, 7 on odd. Valid iff weighted sum divisible by 17. Report digit sum, weighted sum, remainder, zero count, validity and reversed integer.\n\nZero means 6 zeros. Reverse is printed as an integer. This is a toy checksum; use weighted sum, not n or unweighted sum."
    },
    "variables": {
      "zh": "n原始整數；d_i為從右第i位，i=0..5；S各位和、C加權和、R餘數、Z零位數、V有效旗標、B反轉。",
      "en": "n integer; d_i right-indexed digit; S sum,C weighted sum,R remainder,Z zeros,V validity,B reversal."
    },
    "definition": {
      "zh": "d_i=⌊n/10^i⌋ mod10；S=Σd_i，C=Σ(d_i×w_i)，i偶數時w_i=1，否則7。R=C mod17，V=[R=0]，B=Σd_i×10^(5−i)。",
      "en": "d_i=floor(n/10^i) mod10; S=sum(d_i), C=sum(d_i*w_i), weights 1/7; R=C mod17, V=[R=0], reverse B."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤999999。",
      "en": "One integer n 0..999999."
    },
    "output": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "outputFields": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "sampleExplanation": {
      "zh": "範例一：原編號補足固定位數後，各位和6、加權和36，除以17餘2，共3個0。",
      "en": "Example 1: Digit sum 6, weighted sum 36, remainder 2."
    },
    "hint": {
      "zh": "固定執行指定次數，不要在商變0時提前停止。",
      "en": "Process exactly the stated width."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\ns = 0\nc = 0\nz = 0\nrev = 0\nweight = 1\nrepeat 6\n    d = x % 10\n    x = (x - d) / 10\n    s += d\n    c += d * weight\n    if d == 0\n        z += 1\n    rev = rev * 10 + d\n    weight = 8 - weight\nr = c % 17\nvalid = 0\nif r == 0\n    valid = 1\nsay s\nsay c\nsay r\nsay z\nsay valid\nsay rev",
    "cases": [
      {
        "input": "12030",
        "output": "6\n36\n2\n3\n0\n30210"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n6\n1\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n1\n5\n0\n100000"
      },
      {
        "input": "100000",
        "output": "1\n7\n7\n5\n0\n1"
      },
      {
        "input": "999999",
        "output": "54\n216\n12\n0\n0\n999999"
      },
      {
        "input": "138800",
        "output": "20\n74\n6\n2\n0\n8831"
      },
      {
        "input": "425007",
        "output": "18\n72\n4\n2\n0\n700524"
      },
      {
        "input": "391771",
        "output": "28\n94\n9\n0\n0\n177193"
      },
      {
        "input": "807115",
        "output": "22\n118\n16\n1\n0\n511708"
      },
      {
        "input": "460162",
        "output": "19\n79\n11\n1\n0\n261064"
      },
      {
        "input": "383312",
        "output": "20\n62\n11\n0\n0\n213383"
      },
      {
        "input": "14693",
        "output": "23\n101\n16\n1\n0\n396410"
      },
      {
        "input": "466502",
        "output": "23\n83\n15\n1\n0\n205664"
      },
      {
        "input": "952153",
        "output": "25\n121\n2\n0\n0\n351259"
      },
      {
        "input": "934070",
        "output": "23\n143\n7\n2\n0\n70439"
      },
      {
        "input": "170790",
        "output": "24\n84\n16\n2\n0\n97071"
      },
      {
        "input": "988175",
        "output": "38\n182\n12\n0\n0\n571889"
      },
      {
        "input": "277353",
        "output": "27\n111\n9\n0\n0\n353772"
      },
      {
        "input": "179460",
        "output": "27\n123\n4\n1\n0\n64971"
      },
      {
        "input": "330291",
        "output": "18\n90\n5\n1\n0\n192033"
      },
      {
        "input": "11178",
        "output": "18\n66\n15\n1\n0\n871110"
      },
      {
        "input": "958055",
        "output": "32\n164\n11\n1\n0\n550859"
      },
      {
        "input": "968286",
        "output": "39\n189\n2\n0\n0\n682869"
      },
      {
        "input": "44191",
        "output": "19\n97\n12\n1\n0\n191440"
      },
      {
        "input": "398748",
        "output": "39\n129\n10\n0\n0\n847893"
      },
      {
        "input": "12550",
        "output": "13\n55\n4\n2\n0\n55210"
      },
      {
        "input": "911208",
        "output": "21\n81\n13\n1\n0\n802119"
      },
      {
        "input": "530942",
        "output": "23\n77\n9\n1\n0\n249035"
      },
      {
        "input": "865064",
        "output": "29\n143\n7\n1\n0\n460568"
      },
      {
        "input": "628922",
        "output": "29\n125\n6\n0\n0\n229826"
      },
      {
        "input": "332807",
        "output": "23\n53\n2\n1\n0\n708233"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-digit-audit-5",
    "topic": "digit-audit",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "倉庫貨品追蹤碼",
      "en": "Warehouse tracking checksum"
    },
    "description": {
      "zh": "資料庫以固定 9 位十進位數字表示追蹤編號。輸入時為方便處理，只提供非負整數，因此左側的0可能省略。系統必須先在概念上補足至 9 位，再逐位分析；原始編號的所有位數都要計入，包括補上的0。\n\n從右至左將個位編為0、十位編為1，以此類推。偶數編號位的權重為1，奇數編號位權重為4。把每個位數乘其權重後加總，得到加權校驗值 C；C 被 19 整除時編號有效。另需計算一般各位和、0的數量、校驗餘數，以及反轉全部固定位數後視為整數的值。\n\nn=0 仍代表 9 個0，而不是一位；反轉後所有前導0省略，不輸出固定寬度字串。若原編號末尾有0，反轉後自然變成前導0；相同數字在不同位置分別計算。這不是加密演算法，只是本題自訂的校驗規則。有效與否只看加權和，不能以一般各位和或 n 本身的餘數代替。",
      "en": "Treat n as a fixed-width 9-digit decimal ID, including leading zeros.\n\nRightmost digit index0. Weights 1 on even indices, 4 on odd. Valid iff weighted sum divisible by 19. Report digit sum, weighted sum, remainder, zero count, validity and reversed integer.\n\nZero means 9 zeros. Reverse is printed as an integer. This is a toy checksum; use weighted sum, not n or unweighted sum."
    },
    "variables": {
      "zh": "n原始整數；d_i為從右第i位，i=0..8；S各位和、C加權和、R餘數、Z零位數、V有效旗標、B反轉。",
      "en": "n integer; d_i right-indexed digit; S sum,C weighted sum,R remainder,Z zeros,V validity,B reversal."
    },
    "definition": {
      "zh": "d_i=⌊n/10^i⌋ mod10；S=Σd_i，C=Σ(d_i×w_i)，i偶數時w_i=1，否則4。R=C mod19，V=[R=0]，B=Σd_i×10^(8−i)。",
      "en": "d_i=floor(n/10^i) mod10; S=sum(d_i), C=sum(d_i*w_i), weights 1/4; R=C mod19, V=[R=0], reverse B."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤999999999。",
      "en": "One integer n 0..999999999."
    },
    "output": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "outputFields": {
      "zh": "六行 S、C、R、Z、V、B，V為0或1。",
      "en": "Six lines S,C,R,Z,V,B; V=0 or1."
    },
    "sampleExplanation": {
      "zh": "範例一：原編號補足固定位數後，各位和6、加權和21，除以19餘2，共6個0。",
      "en": "Example 1: Digit sum 6, weighted sum 21, remainder 2."
    },
    "hint": {
      "zh": "固定執行指定次數，不要在商變0時提前停止。",
      "en": "Process exactly the stated width."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\ns = 0\nc = 0\nz = 0\nrev = 0\nweight = 1\nrepeat 9\n    d = x % 10\n    x = (x - d) / 10\n    s += d\n    c += d * weight\n    if d == 0\n        z += 1\n    rev = rev * 10 + d\n    weight = 5 - weight\nr = c % 19\nvalid = 0\nif r == 0\n    valid = 1\nsay s\nsay c\nsay r\nsay z\nsay valid\nsay rev",
    "cases": [
      {
        "input": "12030",
        "output": "6\n21\n2\n6\n0\n30210000"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n9\n1\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n1\n8\n0\n100000000"
      },
      {
        "input": "100000000",
        "output": "1\n1\n1\n8\n0\n1"
      },
      {
        "input": "999999999",
        "output": "81\n189\n18\n0\n0\n999999999"
      },
      {
        "input": "10245796",
        "output": "34\n85\n9\n2\n0\n697542010"
      },
      {
        "input": "12914450",
        "output": "26\n83\n7\n2\n0\n54419210"
      },
      {
        "input": "1734840",
        "output": "27\n72\n15\n3\n0\n48437100"
      },
      {
        "input": "11234974",
        "output": "31\n73\n16\n1\n0\n479432110"
      },
      {
        "input": "7828966",
        "output": "46\n112\n17\n2\n0\n669828700"
      },
      {
        "input": "12663391",
        "output": "31\n88\n12\n1\n0\n193366210"
      },
      {
        "input": "10619954",
        "output": "35\n98\n3\n2\n0\n459916010"
      },
      {
        "input": "5006225",
        "output": "20\n44\n6\n4\n0\n522600500"
      },
      {
        "input": "16468630",
        "output": "34\n82\n6\n2\n0\n36864610"
      },
      {
        "input": "7745490",
        "output": "36\n99\n4\n3\n0\n94547700"
      },
      {
        "input": "13852958",
        "output": "41\n89\n13\n1\n0\n859258310"
      },
      {
        "input": "11438788",
        "output": "40\n103\n8\n1\n0\n887834110"
      },
      {
        "input": "10126859",
        "output": "32\n71\n14\n2\n0\n958621010"
      },
      {
        "input": "9595055",
        "output": "38\n83\n7\n3\n0\n550595900"
      },
      {
        "input": "8370160",
        "output": "25\n52\n14\n4\n0\n61073800"
      },
      {
        "input": "7627292",
        "output": "35\n101\n6\n2\n0\n292726700"
      },
      {
        "input": "156886",
        "output": "34\n79\n3\n3\n0\n688651000"
      },
      {
        "input": "7925882",
        "output": "41\n107\n12\n2\n0\n288529700"
      },
      {
        "input": "2702938",
        "output": "31\n67\n10\n3\n0\n839207200"
      },
      {
        "input": "259004",
        "output": "20\n53\n15\n5\n0\n400952000"
      },
      {
        "input": "15712972",
        "output": "34\n85\n9\n1\n0\n279217510"
      },
      {
        "input": "747768",
        "output": "39\n99\n4\n3\n0\n867747000"
      },
      {
        "input": "14500690",
        "output": "25\n70\n13\n4\n0\n96005410"
      },
      {
        "input": "5470728",
        "output": "33\n51\n13\n3\n0\n827074500"
      },
      {
        "input": "15429378",
        "output": "39\n102\n7\n1\n0\n873924510"
      },
      {
        "input": "11685419",
        "output": "35\n74\n17\n1\n0\n914586110"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-fraction-balance-1",
    "topic": "fraction-balance",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "食譜材料比例合併",
      "en": "Recipe ingredient ratios"
    },
    "description": {
      "zh": "兩筆食譜材料份量記錄使用精確分數表示，第一筆為 a/b，第二筆為 c/d。為了避免浮點近似造成後續比對誤差，系統以分子分母儲存結果。本次運算規則為第一筆乘 1，再加上第二筆的 1 倍。兩筆記錄的分母可能完全不同，不能直接將分子相加減。\n\n先通分得到尚未化簡的分子 N 和正分母 D，再找出 |N| 與 D 的最大公因數 G，同時除以 G 後得到最簡分數 P/Q。分母必須為正，負號只放在分子。輸出原分子、原分母、公因數、最簡分子分母和結果符號。原分母固定取兩輸入分母的乘積，不得改用最小公倍數，因為報表需要保留原始通分方式。\n\na,c 可為0或負數，b,d 保證正數。當 N=0 時，gcd(0,D)=D，因此最簡結果是0/1；不允許輸出0/0。輸入分數不一定已化簡，也不限制其絕對值小於1。最大公因數必須對非負整數求取，不能直接以負數餘數反覆迭代。",
      "en": "Combine exact rational values a/b and c/d as 1*(a/b)+(1)*(c/d). No floating point.\n\nCross multiply for N,D; divide both by gcd(abs(N),D). Raw denominator must be b*d, not lcm. Report raw and reduced fraction and sign.\n\nSigned numerators, positive denominators. Zero reduces to 0/1. Inputs need not be reduced or proper fractions."
    },
    "variables": {
      "zh": "a,b,c,d 為兩分數分子分母；N,D 未化簡分子分母；G 最大公因數；P,Q 最簡分子分母；S 符號。",
      "en": "a,b,c,d input fractions; N,D raw; G gcd; P,Q reduced; S sign."
    },
    "definition": {
      "zh": "N=1ad+(1)cb，D=bd；G=gcd(abs(N),D)，gcd(x,0)=x，gcd(x,y)=gcd(y,x mod y)。P=N/G，Q=D/G，S=sign(N)。",
      "en": "N=1ad+(1)cb,D=bd; G=gcd(abs(N),D), P=N/G,Q=D/G, S=sign(N)."
    },
    "input": {
      "zh": "四整數 a b c d；−1000≤a,c≤1000，1≤b,d≤1000。",
      "en": "a b c d; numerators -1000..1000, denominators1..1000."
    },
    "output": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "outputFields": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "sampleExplanation": {
      "zh": "範例一：通分後36/54，共同因數18，約分成2/3。",
      "en": "Example 1: Raw 36/54, gcd 18, reduced 2/3."
    },
    "hint": {
      "zh": "分子先取絕對值求 gcd，但保留原分子的符號。",
      "en": "Use absolute numerator for gcd."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nn = 1 * a * d + (1) * c * b\nden = b * d\nx = n\nif x < 0\n    x = -x\ny = den\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\ng = x\nsign_value = 0\nif n > 0\n    sign_value = 1\nelse if n < 0\n    sign_value = -1\nsay n\nsay den\nsay g\nsay n / g\nsay den / g\nsay sign_value",
    "cases": [
      {
        "input": "2 6 3 9",
        "output": "36\n54\n18\n2\n3\n1"
      },
      {
        "input": "0 1 0 1000",
        "output": "0\n1000\n1000\n0\n1\n0"
      },
      {
        "input": "1 2 -1 2",
        "output": "0\n4\n4\n0\n1\n0"
      },
      {
        "input": "-1000 1000 1000 1000",
        "output": "0\n1000000\n1000000\n0\n1\n0"
      },
      {
        "input": "-1000 1 -1000 1",
        "output": "-2000\n1\n1\n-2000\n1\n-1"
      },
      {
        "input": "1000 1000 1000 1000",
        "output": "2000000\n1000000\n1000000\n2\n1\n1"
      },
      {
        "input": "-140 733 202 530",
        "output": "73866\n388490\n2\n36933\n194245\n1"
      },
      {
        "input": "-790 174 -560 39",
        "output": "-128250\n6786\n18\n-7125\n377\n-1"
      },
      {
        "input": "980 55 693 421",
        "output": "450695\n23155\n5\n90139\n4631\n1"
      },
      {
        "input": "-747 852 -537 154",
        "output": "-572562\n131208\n6\n-95427\n21868\n-1"
      },
      {
        "input": "-447 257 -118 89",
        "output": "-70109\n22873\n1\n-70109\n22873\n-1"
      },
      {
        "input": "-184 755 -481 614",
        "output": "-476131\n463570\n1\n-476131\n463570\n-1"
      },
      {
        "input": "-466 413 550 126",
        "output": "168434\n52038\n14\n12031\n3717\n1"
      },
      {
        "input": "-750 27 223 323",
        "output": "-236229\n8721\n3\n-78743\n2907\n-1"
      },
      {
        "input": "-2 905 332 627",
        "output": "299206\n567435\n1\n299206\n567435\n1"
      },
      {
        "input": "-345 220 267 914",
        "output": "-256590\n201080\n10\n-25659\n20108\n-1"
      },
      {
        "input": "-137 239 -426 370",
        "output": "-152504\n88430\n2\n-76252\n44215\n-1"
      },
      {
        "input": "918 558 502 817",
        "output": "1030122\n455886\n18\n57229\n25327\n1"
      },
      {
        "input": "684 989 -434 306",
        "output": "-219922\n302634\n2\n-109961\n151317\n-1"
      },
      {
        "input": "-640 481 -635 873",
        "output": "-864155\n419913\n1\n-864155\n419913\n-1"
      },
      {
        "input": "-605 277 -750 891",
        "output": "-746805\n246807\n3\n-248935\n82269\n-1"
      },
      {
        "input": "977 277 -13 691",
        "output": "671506\n191407\n1\n671506\n191407\n1"
      },
      {
        "input": "963 870 -203 949",
        "output": "737277\n825630\n3\n245759\n275210\n1"
      },
      {
        "input": "97 130 -700 405",
        "output": "-51715\n52650\n5\n-10343\n10530\n-1"
      },
      {
        "input": "-860 79 -819 287",
        "output": "-311521\n22673\n7\n-44503\n3239\n-1"
      },
      {
        "input": "-852 904 -828 840",
        "output": "-1464192\n759360\n192\n-7626\n3955\n-1"
      },
      {
        "input": "-853 746 -229 795",
        "output": "-848969\n593070\n1\n-848969\n593070\n-1"
      },
      {
        "input": "-834 423 -296 636",
        "output": "-655632\n269028\n36\n-18212\n7473\n-1"
      },
      {
        "input": "282 501 933 344",
        "output": "564441\n172344\n3\n188147\n57448\n1"
      },
      {
        "input": "748 759 38 266",
        "output": "227810\n201894\n418\n545\n483\n1"
      },
      {
        "input": "-558 530 -709 686",
        "output": "-758558\n363580\n2\n-379279\n181790\n-1"
      },
      {
        "input": "921 232 -307 960",
        "output": "812936\n222720\n8\n101617\n27840\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "2 6 3",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-fraction-balance-2",
    "topic": "fraction-balance",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "社團預算比例差",
      "en": "Budget share difference"
    },
    "description": {
      "zh": "兩筆預算記錄使用精確分數表示，第一筆為 a/b，第二筆為 c/d。為了避免浮點近似造成後續比對誤差，系統以分子分母儲存結果。本次運算規則為第一筆乘 1，再減去第二筆的 1 倍。兩筆記錄的分母可能完全不同，不能直接將分子相加減。\n\n先通分得到尚未化簡的分子 N 和正分母 D，再找出 |N| 與 D 的最大公因數 G，同時除以 G 後得到最簡分數 P/Q。分母必須為正，負號只放在分子。輸出原分子、原分母、公因數、最簡分子分母和結果符號。原分母固定取兩輸入分母的乘積，不得改用最小公倍數，因為報表需要保留原始通分方式。\n\na,c 可為0或負數，b,d 保證正數。當 N=0 時，gcd(0,D)=D，因此最簡結果是0/1；不允許輸出0/0。輸入分數不一定已化簡，也不限制其絕對值小於1。最大公因數必須對非負整數求取，不能直接以負數餘數反覆迭代。",
      "en": "Combine exact rational values a/b and c/d as 1*(a/b)+(-1)*(c/d). No floating point.\n\nCross multiply for N,D; divide both by gcd(abs(N),D). Raw denominator must be b*d, not lcm. Report raw and reduced fraction and sign.\n\nSigned numerators, positive denominators. Zero reduces to 0/1. Inputs need not be reduced or proper fractions."
    },
    "variables": {
      "zh": "a,b,c,d 為兩分數分子分母；N,D 未化簡分子分母；G 最大公因數；P,Q 最簡分子分母；S 符號。",
      "en": "a,b,c,d input fractions; N,D raw; G gcd; P,Q reduced; S sign."
    },
    "definition": {
      "zh": "N=1ad+(-1)cb，D=bd；G=gcd(abs(N),D)，gcd(x,0)=x，gcd(x,y)=gcd(y,x mod y)。P=N/G，Q=D/G，S=sign(N)。",
      "en": "N=1ad+(-1)cb,D=bd; G=gcd(abs(N),D), P=N/G,Q=D/G, S=sign(N)."
    },
    "input": {
      "zh": "四整數 a b c d；−1000≤a,c≤1000，1≤b,d≤1000。",
      "en": "a b c d; numerators -1000..1000, denominators1..1000."
    },
    "output": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "outputFields": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "sampleExplanation": {
      "zh": "範例一：通分後0/54，共同因數54，約分成0/1。",
      "en": "Example 1: Raw 0/54, gcd 54, reduced 0/1."
    },
    "hint": {
      "zh": "分子先取絕對值求 gcd，但保留原分子的符號。",
      "en": "Use absolute numerator for gcd."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nn = 1 * a * d + (-1) * c * b\nden = b * d\nx = n\nif x < 0\n    x = -x\ny = den\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\ng = x\nsign_value = 0\nif n > 0\n    sign_value = 1\nelse if n < 0\n    sign_value = -1\nsay n\nsay den\nsay g\nsay n / g\nsay den / g\nsay sign_value",
    "cases": [
      {
        "input": "2 6 3 9",
        "output": "0\n54\n54\n0\n1\n0"
      },
      {
        "input": "0 1 0 1000",
        "output": "0\n1000\n1000\n0\n1\n0"
      },
      {
        "input": "1 2 -1 2",
        "output": "4\n4\n4\n1\n1\n1"
      },
      {
        "input": "-1000 1000 1000 1000",
        "output": "-2000000\n1000000\n1000000\n-2\n1\n-1"
      },
      {
        "input": "-1000 1 -1000 1",
        "output": "0\n1\n1\n0\n1\n0"
      },
      {
        "input": "1000 1000 1000 1000",
        "output": "0\n1000000\n1000000\n0\n1\n0"
      },
      {
        "input": "601 143 -795 861",
        "output": "631146\n123123\n3\n210382\n41041\n1"
      },
      {
        "input": "-725 850 -112 527",
        "output": "-286875\n447950\n425\n-675\n1054\n-1"
      },
      {
        "input": "357 694 382 28",
        "output": "-255112\n19432\n8\n-31889\n2429\n-1"
      },
      {
        "input": "28 677 -110 784",
        "output": "96422\n530768\n2\n48211\n265384\n1"
      },
      {
        "input": "912 357 -145 541",
        "output": "545157\n193137\n3\n181719\n64379\n1"
      },
      {
        "input": "-325 289 368 657",
        "output": "-319877\n189873\n1\n-319877\n189873\n-1"
      },
      {
        "input": "-17 710 -528 415",
        "output": "367825\n294650\n25\n14713\n11786\n1"
      },
      {
        "input": "572 998 93 499",
        "output": "192614\n498002\n998\n193\n499\n1"
      },
      {
        "input": "-523 95 54 122",
        "output": "-68936\n11590\n2\n-34468\n5795\n-1"
      },
      {
        "input": "-895 460 475 46",
        "output": "-259670\n21160\n230\n-1129\n92\n-1"
      },
      {
        "input": "-422 626 905 509",
        "output": "-781328\n318634\n2\n-390664\n159317\n-1"
      },
      {
        "input": "-31 484 619 883",
        "output": "-326969\n427372\n1\n-326969\n427372\n-1"
      },
      {
        "input": "-557 213 -181 746",
        "output": "-376969\n158898\n1\n-376969\n158898\n-1"
      },
      {
        "input": "-983 4 560 416",
        "output": "-411168\n1664\n32\n-12849\n52\n-1"
      },
      {
        "input": "159 642 -550 312",
        "output": "402708\n200304\n12\n33559\n16692\n1"
      },
      {
        "input": "734 45 488 630",
        "output": "440460\n28350\n90\n4894\n315\n1"
      },
      {
        "input": "936 967 -661 527",
        "output": "1132459\n509609\n1\n1132459\n509609\n1"
      },
      {
        "input": "-737 767 849 862",
        "output": "-1286477\n661154\n1\n-1286477\n661154\n-1"
      },
      {
        "input": "767 38 -25 695",
        "output": "534015\n26410\n5\n106803\n5282\n1"
      },
      {
        "input": "-427 226 257 406",
        "output": "-231444\n91756\n4\n-57861\n22939\n-1"
      },
      {
        "input": "312 454 -998 999",
        "output": "764780\n453546\n2\n382390\n226773\n1"
      },
      {
        "input": "847 222 944 743",
        "output": "419753\n164946\n1\n419753\n164946\n1"
      },
      {
        "input": "-940 398 634 369",
        "output": "-599192\n146862\n2\n-299596\n73431\n-1"
      },
      {
        "input": "-17 131 536 297",
        "output": "-75265\n38907\n1\n-75265\n38907\n-1"
      },
      {
        "input": "-909 320 -609 740",
        "output": "-477780\n236800\n20\n-23889\n11840\n-1"
      },
      {
        "input": "-311 337 -824 733",
        "output": "49725\n247021\n1\n49725\n247021\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "2 6 3",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-fraction-balance-3",
    "topic": "fraction-balance",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "感測器校正比例",
      "en": "Sensor calibration ratio"
    },
    "description": {
      "zh": "兩筆校正量記錄使用精確分數表示，第一筆為 a/b，第二筆為 c/d。為了避免浮點近似造成後續比對誤差，系統以分子分母儲存結果。本次運算規則為第一筆乘 2，再加上第二筆的 1 倍。兩筆記錄的分母可能完全不同，不能直接將分子相加減。\n\n先通分得到尚未化簡的分子 N 和正分母 D，再找出 |N| 與 D 的最大公因數 G，同時除以 G 後得到最簡分數 P/Q。分母必須為正，負號只放在分子。輸出原分子、原分母、公因數、最簡分子分母和結果符號。原分母固定取兩輸入分母的乘積，不得改用最小公倍數，因為報表需要保留原始通分方式。\n\na,c 可為0或負數，b,d 保證正數。當 N=0 時，gcd(0,D)=D，因此最簡結果是0/1；不允許輸出0/0。輸入分數不一定已化簡，也不限制其絕對值小於1。最大公因數必須對非負整數求取，不能直接以負數餘數反覆迭代。",
      "en": "Combine exact rational values a/b and c/d as 2*(a/b)+(1)*(c/d). No floating point.\n\nCross multiply for N,D; divide both by gcd(abs(N),D). Raw denominator must be b*d, not lcm. Report raw and reduced fraction and sign.\n\nSigned numerators, positive denominators. Zero reduces to 0/1. Inputs need not be reduced or proper fractions."
    },
    "variables": {
      "zh": "a,b,c,d 為兩分數分子分母；N,D 未化簡分子分母；G 最大公因數；P,Q 最簡分子分母；S 符號。",
      "en": "a,b,c,d input fractions; N,D raw; G gcd; P,Q reduced; S sign."
    },
    "definition": {
      "zh": "N=2ad+(1)cb，D=bd；G=gcd(abs(N),D)，gcd(x,0)=x，gcd(x,y)=gcd(y,x mod y)。P=N/G，Q=D/G，S=sign(N)。",
      "en": "N=2ad+(1)cb,D=bd; G=gcd(abs(N),D), P=N/G,Q=D/G, S=sign(N)."
    },
    "input": {
      "zh": "四整數 a b c d；−1000≤a,c≤1000，1≤b,d≤1000。",
      "en": "a b c d; numerators -1000..1000, denominators1..1000."
    },
    "output": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "outputFields": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "sampleExplanation": {
      "zh": "範例一：通分後54/54，共同因數54，約分成1/1。",
      "en": "Example 1: Raw 54/54, gcd 54, reduced 1/1."
    },
    "hint": {
      "zh": "分子先取絕對值求 gcd，但保留原分子的符號。",
      "en": "Use absolute numerator for gcd."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nn = 2 * a * d + (1) * c * b\nden = b * d\nx = n\nif x < 0\n    x = -x\ny = den\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\ng = x\nsign_value = 0\nif n > 0\n    sign_value = 1\nelse if n < 0\n    sign_value = -1\nsay n\nsay den\nsay g\nsay n / g\nsay den / g\nsay sign_value",
    "cases": [
      {
        "input": "2 6 3 9",
        "output": "54\n54\n54\n1\n1\n1"
      },
      {
        "input": "0 1 0 1000",
        "output": "0\n1000\n1000\n0\n1\n0"
      },
      {
        "input": "1 2 -1 2",
        "output": "2\n4\n2\n1\n2\n1"
      },
      {
        "input": "-1000 1000 1000 1000",
        "output": "-1000000\n1000000\n1000000\n-1\n1\n-1"
      },
      {
        "input": "-1000 1 -1000 1",
        "output": "-3000\n1\n1\n-3000\n1\n-1"
      },
      {
        "input": "1000 1000 1000 1000",
        "output": "3000000\n1000000\n1000000\n3\n1\n1"
      },
      {
        "input": "74 402 -639 72",
        "output": "-246222\n28944\n18\n-13679\n1608\n-1"
      },
      {
        "input": "166 432 667 513",
        "output": "458460\n221616\n324\n1415\n684\n1"
      },
      {
        "input": "-948 342 -869 332",
        "output": "-926670\n113544\n6\n-154445\n18924\n-1"
      },
      {
        "input": "551 152 610 134",
        "output": "240388\n20368\n76\n3163\n268\n1"
      },
      {
        "input": "-24 322 -437 530",
        "output": "-166154\n170660\n2\n-83077\n85330\n-1"
      },
      {
        "input": "-702 945 563 268",
        "output": "155763\n253260\n27\n5769\n9380\n1"
      },
      {
        "input": "826 80 577 769",
        "output": "1316548\n61520\n4\n329137\n15380\n1"
      },
      {
        "input": "-32 491 880 716",
        "output": "386256\n351556\n4\n96564\n87889\n1"
      },
      {
        "input": "-832 678 453 81",
        "output": "172350\n54918\n18\n9575\n3051\n1"
      },
      {
        "input": "461 774 219 52",
        "output": "217450\n40248\n2\n108725\n20124\n1"
      },
      {
        "input": "-186 158 305 202",
        "output": "-26954\n31916\n2\n-13477\n15958\n-1"
      },
      {
        "input": "-499 186 223 813",
        "output": "-769896\n151218\n18\n-42772\n8401\n-1"
      },
      {
        "input": "880 382 -769 555",
        "output": "683042\n212010\n2\n341521\n106005\n1"
      },
      {
        "input": "-611 535 229 80",
        "output": "24755\n42800\n5\n4951\n8560\n1"
      },
      {
        "input": "797 272 -24 478",
        "output": "755404\n130016\n4\n188851\n32504\n1"
      },
      {
        "input": "-662 653 800 379",
        "output": "20604\n247487\n1\n20604\n247487\n1"
      },
      {
        "input": "748 666 -232 978",
        "output": "1308576\n651348\n12\n109048\n54279\n1"
      },
      {
        "input": "-90 68 619 991",
        "output": "-136288\n67388\n4\n-34072\n16847\n-1"
      },
      {
        "input": "-153 414 -998 407",
        "output": "-537714\n168498\n18\n-29873\n9361\n-1"
      },
      {
        "input": "382 468 -786 84",
        "output": "-303672\n39312\n24\n-12653\n1638\n-1"
      },
      {
        "input": "-735 170 101 20",
        "output": "-12230\n3400\n10\n-1223\n340\n-1"
      },
      {
        "input": "-636 93 532 523",
        "output": "-615780\n48639\n3\n-205260\n16213\n-1"
      },
      {
        "input": "434 152 -614 75",
        "output": "-28228\n11400\n4\n-7057\n2850\n-1"
      },
      {
        "input": "-484 863 -809 938",
        "output": "-1606151\n809494\n1\n-1606151\n809494\n-1"
      },
      {
        "input": "-974 6 -210 835",
        "output": "-1627840\n5010\n10\n-162784\n501\n-1"
      },
      {
        "input": "-303 490 572 554",
        "output": "-55444\n271460\n4\n-13861\n67865\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "2 6 3",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-fraction-balance-4",
    "topic": "fraction-balance",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "地圖比例尺比較",
      "en": "Map scale comparison"
    },
    "description": {
      "zh": "兩筆比例記錄使用精確分數表示，第一筆為 a/b，第二筆為 c/d。為了避免浮點近似造成後續比對誤差，系統以分子分母儲存結果。本次運算規則為第一筆乘 3，再減去第二筆的 1 倍。兩筆記錄的分母可能完全不同，不能直接將分子相加減。\n\n先通分得到尚未化簡的分子 N 和正分母 D，再找出 |N| 與 D 的最大公因數 G，同時除以 G 後得到最簡分數 P/Q。分母必須為正，負號只放在分子。輸出原分子、原分母、公因數、最簡分子分母和結果符號。原分母固定取兩輸入分母的乘積，不得改用最小公倍數，因為報表需要保留原始通分方式。\n\na,c 可為0或負數，b,d 保證正數。當 N=0 時，gcd(0,D)=D，因此最簡結果是0/1；不允許輸出0/0。輸入分數不一定已化簡，也不限制其絕對值小於1。最大公因數必須對非負整數求取，不能直接以負數餘數反覆迭代。",
      "en": "Combine exact rational values a/b and c/d as 3*(a/b)+(-1)*(c/d). No floating point.\n\nCross multiply for N,D; divide both by gcd(abs(N),D). Raw denominator must be b*d, not lcm. Report raw and reduced fraction and sign.\n\nSigned numerators, positive denominators. Zero reduces to 0/1. Inputs need not be reduced or proper fractions."
    },
    "variables": {
      "zh": "a,b,c,d 為兩分數分子分母；N,D 未化簡分子分母；G 最大公因數；P,Q 最簡分子分母；S 符號。",
      "en": "a,b,c,d input fractions; N,D raw; G gcd; P,Q reduced; S sign."
    },
    "definition": {
      "zh": "N=3ad+(-1)cb，D=bd；G=gcd(abs(N),D)，gcd(x,0)=x，gcd(x,y)=gcd(y,x mod y)。P=N/G，Q=D/G，S=sign(N)。",
      "en": "N=3ad+(-1)cb,D=bd; G=gcd(abs(N),D), P=N/G,Q=D/G, S=sign(N)."
    },
    "input": {
      "zh": "四整數 a b c d；−1000≤a,c≤1000，1≤b,d≤1000。",
      "en": "a b c d; numerators -1000..1000, denominators1..1000."
    },
    "output": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "outputFields": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "sampleExplanation": {
      "zh": "範例一：通分後36/54，共同因數18，約分成2/3。",
      "en": "Example 1: Raw 36/54, gcd 18, reduced 2/3."
    },
    "hint": {
      "zh": "分子先取絕對值求 gcd，但保留原分子的符號。",
      "en": "Use absolute numerator for gcd."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nn = 3 * a * d + (-1) * c * b\nden = b * d\nx = n\nif x < 0\n    x = -x\ny = den\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\ng = x\nsign_value = 0\nif n > 0\n    sign_value = 1\nelse if n < 0\n    sign_value = -1\nsay n\nsay den\nsay g\nsay n / g\nsay den / g\nsay sign_value",
    "cases": [
      {
        "input": "2 6 3 9",
        "output": "36\n54\n18\n2\n3\n1"
      },
      {
        "input": "0 1 0 1000",
        "output": "0\n1000\n1000\n0\n1\n0"
      },
      {
        "input": "1 2 -1 2",
        "output": "8\n4\n4\n2\n1\n1"
      },
      {
        "input": "-1000 1000 1000 1000",
        "output": "-4000000\n1000000\n1000000\n-4\n1\n-1"
      },
      {
        "input": "-1000 1 -1000 1",
        "output": "-2000\n1\n1\n-2000\n1\n-1"
      },
      {
        "input": "1000 1000 1000 1000",
        "output": "2000000\n1000000\n1000000\n2\n1\n1"
      },
      {
        "input": "-989 286 78 604",
        "output": "-1814376\n172744\n8\n-226797\n21593\n-1"
      },
      {
        "input": "360 246 924 900",
        "output": "744696\n221400\n72\n10343\n3075\n1"
      },
      {
        "input": "825 767 256 238",
        "output": "392698\n182546\n2\n196349\n91273\n1"
      },
      {
        "input": "60 739 641 862",
        "output": "-318539\n637018\n1\n-318539\n637018\n-1"
      },
      {
        "input": "-722 992 642 976",
        "output": "-2750880\n968192\n32\n-85965\n30256\n-1"
      },
      {
        "input": "-133 833 -432 769",
        "output": "53025\n640577\n7\n7575\n91511\n1"
      },
      {
        "input": "-755 747 959 676",
        "output": "-2247513\n504972\n3\n-749171\n168324\n-1"
      },
      {
        "input": "-102 712 124 85",
        "output": "-114298\n60520\n2\n-57149\n30260\n-1"
      },
      {
        "input": "-894 182 267 577",
        "output": "-1596108\n105014\n2\n-798054\n52507\n-1"
      },
      {
        "input": "-583 952 780 587",
        "output": "-1769223\n558824\n1\n-1769223\n558824\n-1"
      },
      {
        "input": "-66 659 -259 767",
        "output": "18815\n505453\n1\n18815\n505453\n1"
      },
      {
        "input": "-451 169 -109 697",
        "output": "-924620\n117793\n1\n-924620\n117793\n-1"
      },
      {
        "input": "-698 944 -879 806",
        "output": "-857988\n760864\n4\n-214497\n190216\n-1"
      },
      {
        "input": "-592 675 863 464",
        "output": "-1406589\n313200\n3\n-468863\n104400\n-1"
      },
      {
        "input": "-327 639 510 125",
        "output": "-448515\n79875\n45\n-9967\n1775\n-1"
      },
      {
        "input": "995 198 318 617",
        "output": "1778781\n122166\n3\n592927\n40722\n1"
      },
      {
        "input": "538 390 348 966",
        "output": "1423404\n376740\n36\n39539\n10465\n1"
      },
      {
        "input": "17 122 800 690",
        "output": "-62410\n84180\n10\n-6241\n8418\n-1"
      },
      {
        "input": "-4 607 903 336",
        "output": "-552153\n203952\n21\n-26293\n9712\n-1"
      },
      {
        "input": "-34 791 -213 316",
        "output": "136251\n249956\n1\n136251\n249956\n1"
      },
      {
        "input": "596 176 -247 963",
        "output": "1765316\n169488\n4\n441329\n42372\n1"
      },
      {
        "input": "467 389 -580 559",
        "output": "1008779\n217451\n1\n1008779\n217451\n1"
      },
      {
        "input": "96 843 -25 54",
        "output": "36627\n45522\n3\n12209\n15174\n1"
      },
      {
        "input": "699 557 706 868",
        "output": "1426954\n483476\n2\n713477\n241738\n1"
      },
      {
        "input": "-16 782 -190 755",
        "output": "112340\n590410\n10\n11234\n59041\n1"
      },
      {
        "input": "-895 693 750 697",
        "output": "-2391195\n483021\n3\n-797065\n161007\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "2 6 3",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-fraction-balance-5",
    "topic": "fraction-balance",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "分段實驗進度估計",
      "en": "Experiment progress ratio"
    },
    "description": {
      "zh": "兩筆進度記錄使用精確分數表示，第一筆為 a/b，第二筆為 c/d。為了避免浮點近似造成後續比對誤差，系統以分子分母儲存結果。本次運算規則為第一筆乘 2，再加上第二筆的 3 倍。兩筆記錄的分母可能完全不同，不能直接將分子相加減。\n\n先通分得到尚未化簡的分子 N 和正分母 D，再找出 |N| 與 D 的最大公因數 G，同時除以 G 後得到最簡分數 P/Q。分母必須為正，負號只放在分子。輸出原分子、原分母、公因數、最簡分子分母和結果符號。原分母固定取兩輸入分母的乘積，不得改用最小公倍數，因為報表需要保留原始通分方式。\n\na,c 可為0或負數，b,d 保證正數。當 N=0 時，gcd(0,D)=D，因此最簡結果是0/1；不允許輸出0/0。輸入分數不一定已化簡，也不限制其絕對值小於1。最大公因數必須對非負整數求取，不能直接以負數餘數反覆迭代。",
      "en": "Combine exact rational values a/b and c/d as 2*(a/b)+(3)*(c/d). No floating point.\n\nCross multiply for N,D; divide both by gcd(abs(N),D). Raw denominator must be b*d, not lcm. Report raw and reduced fraction and sign.\n\nSigned numerators, positive denominators. Zero reduces to 0/1. Inputs need not be reduced or proper fractions."
    },
    "variables": {
      "zh": "a,b,c,d 為兩分數分子分母；N,D 未化簡分子分母；G 最大公因數；P,Q 最簡分子分母；S 符號。",
      "en": "a,b,c,d input fractions; N,D raw; G gcd; P,Q reduced; S sign."
    },
    "definition": {
      "zh": "N=2ad+(3)cb，D=bd；G=gcd(abs(N),D)，gcd(x,0)=x，gcd(x,y)=gcd(y,x mod y)。P=N/G，Q=D/G，S=sign(N)。",
      "en": "N=2ad+(3)cb,D=bd; G=gcd(abs(N),D), P=N/G,Q=D/G, S=sign(N)."
    },
    "input": {
      "zh": "四整數 a b c d；−1000≤a,c≤1000，1≤b,d≤1000。",
      "en": "a b c d; numerators -1000..1000, denominators1..1000."
    },
    "output": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "outputFields": {
      "zh": "六行 N、D、G、P、Q、S；S 為−1、0或1。",
      "en": "Six lines N,D,G,P,Q,S."
    },
    "sampleExplanation": {
      "zh": "範例一：通分後90/54，共同因數18，約分成5/3。",
      "en": "Example 1: Raw 90/54, gcd 18, reduced 5/3."
    },
    "hint": {
      "zh": "分子先取絕對值求 gcd，但保留原分子的符號。",
      "en": "Use absolute numerator for gcd."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nn = 2 * a * d + (3) * c * b\nden = b * d\nx = n\nif x < 0\n    x = -x\ny = den\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\ng = x\nsign_value = 0\nif n > 0\n    sign_value = 1\nelse if n < 0\n    sign_value = -1\nsay n\nsay den\nsay g\nsay n / g\nsay den / g\nsay sign_value",
    "cases": [
      {
        "input": "2 6 3 9",
        "output": "90\n54\n18\n5\n3\n1"
      },
      {
        "input": "0 1 0 1000",
        "output": "0\n1000\n1000\n0\n1\n0"
      },
      {
        "input": "1 2 -1 2",
        "output": "-2\n4\n2\n-1\n2\n-1"
      },
      {
        "input": "-1000 1000 1000 1000",
        "output": "1000000\n1000000\n1000000\n1\n1\n1"
      },
      {
        "input": "-1000 1 -1000 1",
        "output": "-5000\n1\n1\n-5000\n1\n-1"
      },
      {
        "input": "1000 1000 1000 1000",
        "output": "5000000\n1000000\n1000000\n5\n1\n1"
      },
      {
        "input": "768 779 539 273",
        "output": "1678971\n212667\n21\n79951\n10127\n1"
      },
      {
        "input": "-150 158 -827 263",
        "output": "-470898\n41554\n2\n-235449\n20777\n-1"
      },
      {
        "input": "-820 736 -995 840",
        "output": "-3574560\n618240\n480\n-7447\n1288\n-1"
      },
      {
        "input": "187 376 14 887",
        "output": "347530\n333512\n2\n173765\n166756\n1"
      },
      {
        "input": "-675 359 -659 856",
        "output": "-1865343\n307304\n1\n-1865343\n307304\n-1"
      },
      {
        "input": "114 891 669 247",
        "output": "1844553\n220077\n3\n614851\n73359\n1"
      },
      {
        "input": "-432 327 -649 352",
        "output": "-940797\n115104\n33\n-28509\n3488\n-1"
      },
      {
        "input": "443 487 153 176",
        "output": "379469\n85712\n1\n379469\n85712\n1"
      },
      {
        "input": "533 615 -254 506",
        "output": "70766\n311190\n82\n863\n3795\n1"
      },
      {
        "input": "298 396 723 418",
        "output": "1108052\n165528\n44\n25183\n3762\n1"
      },
      {
        "input": "-645 257 -609 253",
        "output": "-795909\n65021\n1\n-795909\n65021\n-1"
      },
      {
        "input": "197 138 -670 142",
        "output": "-221432\n19596\n4\n-55358\n4899\n-1"
      },
      {
        "input": "865 459 65 953",
        "output": "1738195\n437427\n1\n1738195\n437427\n1"
      },
      {
        "input": "-915 881 -738 66",
        "output": "-2071314\n58146\n6\n-345219\n9691\n-1"
      },
      {
        "input": "514 791 -783 941",
        "output": "-890711\n744331\n1\n-890711\n744331\n-1"
      },
      {
        "input": "-895 297 -886 775",
        "output": "-2176676\n230175\n1\n-2176676\n230175\n-1"
      },
      {
        "input": "-406 395 417 131",
        "output": "387773\n51745\n1\n387773\n51745\n1"
      },
      {
        "input": "-361 130 786 133",
        "output": "210514\n17290\n2\n105257\n8645\n1"
      },
      {
        "input": "26 897 471 578",
        "output": "1297517\n518466\n13\n99809\n39882\n1"
      },
      {
        "input": "-230 932 479 533",
        "output": "1094104\n496756\n4\n273526\n124189\n1"
      },
      {
        "input": "902 823 -777 154",
        "output": "-1640597\n126742\n7\n-234371\n18106\n-1"
      },
      {
        "input": "352 783 209 757",
        "output": "1023869\n592731\n1\n1023869\n592731\n1"
      },
      {
        "input": "321 39 27 699",
        "output": "451917\n27261\n9\n50213\n3029\n1"
      },
      {
        "input": "985 451 324 870",
        "output": "2152272\n392370\n6\n358712\n65395\n1"
      },
      {
        "input": "-49 455 400 276",
        "output": "518952\n125580\n84\n6178\n1495\n1"
      },
      {
        "input": "-560 776 -458 665",
        "output": "-1811024\n516040\n8\n-226378\n64505\n-1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "2 6 3",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-prime-factor-report-1",
    "topic": "prime-factor-report",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "齒輪齒數因數分析",
      "en": "Gear tooth factor report"
    },
    "description": {
      "zh": "工程師需要分析齒輪齒數 n 的整數結構，將它寫成質數的乘積。質數是大於1、只有1和自身兩個正因數的整數。任何大於1的正整數都能唯一分解為質數冪的乘積（不計乘法順序），這份報表利用分解結果整理可能的分組數。\n\n請統計所有質因數含重複的總數、不同質因數數量、正因數個數、最大質因數、至少為2的質因數數量（含重複），以及是否不含任何質數平方因數。最後的旗標為1代表每個質因數的指數都至多1，也就是不存在質數 p 使 p² 整除 n。正因數數量包含1與n，但質因數本身不含1。\n\nn=1 的分解為空乘積，因此質因數總數、種類、最大質因數及門檻計數皆0；正因數只有1，平方自由旗標為1。重複質因數如 2³ 要計三次但只算一種類。完全平方數的平方根不可在因數計數中重複。若 n 本身為質數，正因數數量必為2。",
      "en": "Analyze the integer n via unique prime factorization. A prime is >1 with exactly two positive divisors.\n\nReport factor multiplicity, distinct primes, divisor count, largest prime, multiplicity of primes >=2, and square-free flag. Divisors include 1 and n.\n\nn=1 has empty factors, divisor count1, square-free1. Exponents count multiplicity; distinct counts once. A prime has exactly two divisors."
    },
    "variables": {
      "zh": "n為輸入；p_i為各相異質因數，e_i為正指數；A含重複總數、B種類數、D正因數數、M最大質因數、K門檻數、S平方自由旗標。",
      "en": "n; p_i primes,e_i exponents; A,B,D,M,K,S results."
    },
    "definition": {
      "zh": "n=∏p_i^e_i；A=Σe_i，B=質因數種類數，D=∏(e_i+1)，M=max(p_i)（空為0），K=Σ_{p_i≥2}e_i，S=1 當全部 e_i≤1。",
      "en": "n=product(p_i^e_i); A=sum(e_i), B distinct, D=product(e_i+1), M=max prime or0, K=sum exponents for p_i>=2, S=[all e_i<=1]."
    },
    "input": {
      "zh": "一個整數 n，1≤n≤1000000。",
      "en": "One integer n 1..1000000."
    },
    "output": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "outputFields": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "sampleExplanation": {
      "zh": "範例一：n=360含6個質因數（重複計），3種類，正因數共有24個。",
      "en": "Example 1: n=360 has 6 prime factors with multiplicity and 24 divisors."
    },
    "hint": {
      "zh": "用試除法記錄每個質因數的指數，最後剩餘大於1時亦是質因數。",
      "en": "Trial division by d while d*d<=remaining."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nall_count = 0\ndistinct = 0\ndivisors = 1\nlargest = 0\nqualified = 0\nsquarefree = 1\nd = 2\nwhile d * d <= x\n    power = 0\n    while x % d == 0\n        x /= d\n        power += 1\n    if power > 0\n        distinct += 1\n        all_count += power\n        divisors *= power + 1\n        largest = d\n        if d >= 2\n            qualified += power\n        if power > 1\n            squarefree = 0\n    d += 1\nif x > 1\n    all_count += 1\n    distinct += 1\n    divisors *= 2\n    largest = x\n    if x >= 2\n        qualified += 1\nsay all_count\nsay distinct\nsay divisors\nsay largest\nsay qualified\nsay squarefree",
    "cases": [
      {
        "input": "360",
        "output": "6\n3\n24\n5\n6\n0"
      },
      {
        "input": "1",
        "output": "0\n0\n1\n0\n0\n1"
      },
      {
        "input": "2",
        "output": "1\n1\n2\n2\n1\n1"
      },
      {
        "input": "9973",
        "output": "1\n1\n2\n9973\n1\n1"
      },
      {
        "input": "999983",
        "output": "1\n1\n2\n999983\n1\n1"
      },
      {
        "input": "1000000",
        "output": "12\n2\n49\n5\n12\n0"
      },
      {
        "input": "65536",
        "output": "16\n1\n17\n2\n16\n0"
      },
      {
        "input": "2310",
        "output": "5\n5\n32\n11\n5\n1"
      },
      {
        "input": "564315",
        "output": "4\n4\n16\n2213\n4\n1"
      },
      {
        "input": "215969",
        "output": "3\n3\n8\n449\n3\n1"
      },
      {
        "input": "113730",
        "output": "5\n5\n32\n223\n5\n1"
      },
      {
        "input": "651399",
        "output": "3\n3\n8\n31019\n3\n1"
      },
      {
        "input": "358512",
        "output": "8\n5\n80\n97\n8\n0"
      },
      {
        "input": "26982",
        "output": "4\n3\n12\n1499\n4\n0"
      },
      {
        "input": "352157",
        "output": "3\n3\n8\n263\n3\n1"
      },
      {
        "input": "314780",
        "output": "4\n3\n12\n15739\n4\n0"
      },
      {
        "input": "758870",
        "output": "5\n5\n32\n293\n5\n1"
      },
      {
        "input": "691403",
        "output": "3\n2\n6\n1307\n3\n0"
      },
      {
        "input": "288667",
        "output": "2\n2\n4\n15193\n2\n1"
      },
      {
        "input": "993083",
        "output": "4\n3\n12\n1559\n4\n0"
      },
      {
        "input": "70081",
        "output": "3\n3\n8\n277\n3\n1"
      },
      {
        "input": "710133",
        "output": "3\n3\n8\n3533\n3\n1"
      },
      {
        "input": "537169",
        "output": "1\n1\n2\n537169\n1\n1"
      },
      {
        "input": "697576",
        "output": "5\n3\n16\n7927\n5\n0"
      },
      {
        "input": "770150",
        "output": "5\n4\n24\n211\n5\n0"
      },
      {
        "input": "256519",
        "output": "3\n3\n8\n587\n3\n1"
      },
      {
        "input": "117841",
        "output": "1\n1\n2\n117841\n1\n1"
      },
      {
        "input": "389224",
        "output": "5\n3\n16\n4423\n5\n0"
      },
      {
        "input": "789175",
        "output": "3\n2\n6\n31567\n3\n0"
      },
      {
        "input": "573029",
        "output": "2\n2\n4\n1429\n2\n1"
      },
      {
        "input": "163313",
        "output": "2\n2\n4\n829\n2\n1"
      },
      {
        "input": "142269",
        "output": "3\n3\n8\n1009\n3\n1"
      },
      {
        "input": "153194",
        "output": "2\n2\n4\n76597\n2\n1"
      },
      {
        "input": "54323",
        "output": "1\n1\n2\n54323\n1\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-prime-factor-report-2",
    "topic": "prime-factor-report",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "活動分組整除規劃",
      "en": "Event group divisors"
    },
    "description": {
      "zh": "工程師需要分析參與人數 n 的整數結構，將它寫成質數的乘積。質數是大於1、只有1和自身兩個正因數的整數。任何大於1的正整數都能唯一分解為質數冪的乘積（不計乘法順序），這份報表利用分解結果整理可能的分組數。\n\n請統計所有質因數含重複的總數、不同質因數數量、正因數個數、最大質因數、至少為3的質因數數量（含重複），以及是否不含任何質數平方因數。最後的旗標為1代表每個質因數的指數都至多1，也就是不存在質數 p 使 p² 整除 n。正因數數量包含1與n，但質因數本身不含1。\n\nn=1 的分解為空乘積，因此質因數總數、種類、最大質因數及門檻計數皆0；正因數只有1，平方自由旗標為1。重複質因數如 2³ 要計三次但只算一種類。完全平方數的平方根不可在因數計數中重複。若 n 本身為質數，正因數數量必為2。",
      "en": "Analyze the integer n via unique prime factorization. A prime is >1 with exactly two positive divisors.\n\nReport factor multiplicity, distinct primes, divisor count, largest prime, multiplicity of primes >=3, and square-free flag. Divisors include 1 and n.\n\nn=1 has empty factors, divisor count1, square-free1. Exponents count multiplicity; distinct counts once. A prime has exactly two divisors."
    },
    "variables": {
      "zh": "n為輸入；p_i為各相異質因數，e_i為正指數；A含重複總數、B種類數、D正因數數、M最大質因數、K門檻數、S平方自由旗標。",
      "en": "n; p_i primes,e_i exponents; A,B,D,M,K,S results."
    },
    "definition": {
      "zh": "n=∏p_i^e_i；A=Σe_i，B=質因數種類數，D=∏(e_i+1)，M=max(p_i)（空為0），K=Σ_{p_i≥3}e_i，S=1 當全部 e_i≤1。",
      "en": "n=product(p_i^e_i); A=sum(e_i), B distinct, D=product(e_i+1), M=max prime or0, K=sum exponents for p_i>=3, S=[all e_i<=1]."
    },
    "input": {
      "zh": "一個整數 n，1≤n≤1000000。",
      "en": "One integer n 1..1000000."
    },
    "output": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "outputFields": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "sampleExplanation": {
      "zh": "範例一：n=360含6個質因數（重複計），3種類，正因數共有24個。",
      "en": "Example 1: n=360 has 6 prime factors with multiplicity and 24 divisors."
    },
    "hint": {
      "zh": "用試除法記錄每個質因數的指數，最後剩餘大於1時亦是質因數。",
      "en": "Trial division by d while d*d<=remaining."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nall_count = 0\ndistinct = 0\ndivisors = 1\nlargest = 0\nqualified = 0\nsquarefree = 1\nd = 2\nwhile d * d <= x\n    power = 0\n    while x % d == 0\n        x /= d\n        power += 1\n    if power > 0\n        distinct += 1\n        all_count += power\n        divisors *= power + 1\n        largest = d\n        if d >= 3\n            qualified += power\n        if power > 1\n            squarefree = 0\n    d += 1\nif x > 1\n    all_count += 1\n    distinct += 1\n    divisors *= 2\n    largest = x\n    if x >= 3\n        qualified += 1\nsay all_count\nsay distinct\nsay divisors\nsay largest\nsay qualified\nsay squarefree",
    "cases": [
      {
        "input": "360",
        "output": "6\n3\n24\n5\n3\n0"
      },
      {
        "input": "1",
        "output": "0\n0\n1\n0\n0\n1"
      },
      {
        "input": "2",
        "output": "1\n1\n2\n2\n0\n1"
      },
      {
        "input": "9973",
        "output": "1\n1\n2\n9973\n1\n1"
      },
      {
        "input": "999983",
        "output": "1\n1\n2\n999983\n1\n1"
      },
      {
        "input": "1000000",
        "output": "12\n2\n49\n5\n6\n0"
      },
      {
        "input": "65536",
        "output": "16\n1\n17\n2\n0\n0"
      },
      {
        "input": "2310",
        "output": "5\n5\n32\n11\n4\n1"
      },
      {
        "input": "936644",
        "output": "3\n2\n6\n234161\n1\n0"
      },
      {
        "input": "656237",
        "output": "1\n1\n2\n656237\n1\n1"
      },
      {
        "input": "186419",
        "output": "1\n1\n2\n186419\n1\n1"
      },
      {
        "input": "461462",
        "output": "3\n3\n8\n1289\n2\n1"
      },
      {
        "input": "368030",
        "output": "5\n5\n32\n149\n4\n1"
      },
      {
        "input": "56956",
        "output": "4\n3\n12\n491\n2\n0"
      },
      {
        "input": "259460",
        "output": "4\n3\n12\n12973\n2\n0"
      },
      {
        "input": "10097",
        "output": "2\n2\n4\n439\n2\n1"
      },
      {
        "input": "936788",
        "output": "3\n2\n6\n234197\n1\n0"
      },
      {
        "input": "324076",
        "output": "3\n2\n6\n81019\n1\n0"
      },
      {
        "input": "106003",
        "output": "2\n2\n4\n1493\n2\n1"
      },
      {
        "input": "616616",
        "output": "8\n4\n72\n13\n5\n0"
      },
      {
        "input": "167545",
        "output": "3\n3\n8\n4787\n3\n1"
      },
      {
        "input": "446467",
        "output": "2\n2\n4\n63781\n2\n1"
      },
      {
        "input": "524627",
        "output": "2\n2\n4\n1867\n2\n1"
      },
      {
        "input": "319775",
        "output": "3\n2\n6\n12791\n3\n0"
      },
      {
        "input": "841889",
        "output": "1\n1\n2\n841889\n1\n1"
      },
      {
        "input": "373316",
        "output": "3\n2\n6\n93329\n1\n0"
      },
      {
        "input": "778104",
        "output": "7\n4\n48\n107\n4\n0"
      },
      {
        "input": "882043",
        "output": "3\n3\n8\n769\n3\n1"
      },
      {
        "input": "251360",
        "output": "7\n3\n24\n1571\n2\n0"
      },
      {
        "input": "235763",
        "output": "2\n2\n4\n21433\n2\n1"
      },
      {
        "input": "548662",
        "output": "3\n3\n8\n6691\n2\n1"
      },
      {
        "input": "318559",
        "output": "1\n1\n2\n318559\n1\n1"
      },
      {
        "input": "763915",
        "output": "2\n2\n4\n152783\n2\n1"
      },
      {
        "input": "87893",
        "output": "2\n2\n4\n6761\n2\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-prime-factor-report-3",
    "topic": "prime-factor-report",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "方形拼板尺寸選擇",
      "en": "Tile grid factor analysis"
    },
    "description": {
      "zh": "工程師需要分析拼板數量 n 的整數結構，將它寫成質數的乘積。質數是大於1、只有1和自身兩個正因數的整數。任何大於1的正整數都能唯一分解為質數冪的乘積（不計乘法順序），這份報表利用分解結果整理可能的分組數。\n\n請統計所有質因數含重複的總數、不同質因數數量、正因數個數、最大質因數、至少為5的質因數數量（含重複），以及是否不含任何質數平方因數。最後的旗標為1代表每個質因數的指數都至多1，也就是不存在質數 p 使 p² 整除 n。正因數數量包含1與n，但質因數本身不含1。\n\nn=1 的分解為空乘積，因此質因數總數、種類、最大質因數及門檻計數皆0；正因數只有1，平方自由旗標為1。重複質因數如 2³ 要計三次但只算一種類。完全平方數的平方根不可在因數計數中重複。若 n 本身為質數，正因數數量必為2。",
      "en": "Analyze the integer n via unique prime factorization. A prime is >1 with exactly two positive divisors.\n\nReport factor multiplicity, distinct primes, divisor count, largest prime, multiplicity of primes >=5, and square-free flag. Divisors include 1 and n.\n\nn=1 has empty factors, divisor count1, square-free1. Exponents count multiplicity; distinct counts once. A prime has exactly two divisors."
    },
    "variables": {
      "zh": "n為輸入；p_i為各相異質因數，e_i為正指數；A含重複總數、B種類數、D正因數數、M最大質因數、K門檻數、S平方自由旗標。",
      "en": "n; p_i primes,e_i exponents; A,B,D,M,K,S results."
    },
    "definition": {
      "zh": "n=∏p_i^e_i；A=Σe_i，B=質因數種類數，D=∏(e_i+1)，M=max(p_i)（空為0），K=Σ_{p_i≥5}e_i，S=1 當全部 e_i≤1。",
      "en": "n=product(p_i^e_i); A=sum(e_i), B distinct, D=product(e_i+1), M=max prime or0, K=sum exponents for p_i>=5, S=[all e_i<=1]."
    },
    "input": {
      "zh": "一個整數 n，1≤n≤1000000。",
      "en": "One integer n 1..1000000."
    },
    "output": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "outputFields": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "sampleExplanation": {
      "zh": "範例一：n=360含6個質因數（重複計），3種類，正因數共有24個。",
      "en": "Example 1: n=360 has 6 prime factors with multiplicity and 24 divisors."
    },
    "hint": {
      "zh": "用試除法記錄每個質因數的指數，最後剩餘大於1時亦是質因數。",
      "en": "Trial division by d while d*d<=remaining."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nall_count = 0\ndistinct = 0\ndivisors = 1\nlargest = 0\nqualified = 0\nsquarefree = 1\nd = 2\nwhile d * d <= x\n    power = 0\n    while x % d == 0\n        x /= d\n        power += 1\n    if power > 0\n        distinct += 1\n        all_count += power\n        divisors *= power + 1\n        largest = d\n        if d >= 5\n            qualified += power\n        if power > 1\n            squarefree = 0\n    d += 1\nif x > 1\n    all_count += 1\n    distinct += 1\n    divisors *= 2\n    largest = x\n    if x >= 5\n        qualified += 1\nsay all_count\nsay distinct\nsay divisors\nsay largest\nsay qualified\nsay squarefree",
    "cases": [
      {
        "input": "360",
        "output": "6\n3\n24\n5\n1\n0"
      },
      {
        "input": "1",
        "output": "0\n0\n1\n0\n0\n1"
      },
      {
        "input": "2",
        "output": "1\n1\n2\n2\n0\n1"
      },
      {
        "input": "9973",
        "output": "1\n1\n2\n9973\n1\n1"
      },
      {
        "input": "999983",
        "output": "1\n1\n2\n999983\n1\n1"
      },
      {
        "input": "1000000",
        "output": "12\n2\n49\n5\n6\n0"
      },
      {
        "input": "65536",
        "output": "16\n1\n17\n2\n0\n0"
      },
      {
        "input": "2310",
        "output": "5\n5\n32\n11\n3\n1"
      },
      {
        "input": "605826",
        "output": "6\n4\n32\n863\n2\n0"
      },
      {
        "input": "290863",
        "output": "2\n2\n4\n1217\n2\n1"
      },
      {
        "input": "962677",
        "output": "1\n1\n2\n962677\n1\n1"
      },
      {
        "input": "362157",
        "output": "3\n3\n8\n1979\n2\n1"
      },
      {
        "input": "314959",
        "output": "3\n3\n8\n191\n3\n1"
      },
      {
        "input": "289232",
        "output": "5\n2\n10\n18077\n1\n0"
      },
      {
        "input": "587314",
        "output": "5\n4\n24\n461\n4\n0"
      },
      {
        "input": "334911",
        "output": "2\n2\n4\n111637\n1\n1"
      },
      {
        "input": "868433",
        "output": "2\n2\n4\n45707\n2\n1"
      },
      {
        "input": "592676",
        "output": "5\n4\n24\n347\n3\n0"
      },
      {
        "input": "692566",
        "output": "5\n4\n24\n191\n4\n0"
      },
      {
        "input": "418639",
        "output": "2\n2\n4\n32203\n2\n1"
      },
      {
        "input": "92861",
        "output": "1\n1\n2\n92861\n1\n1"
      },
      {
        "input": "427921",
        "output": "2\n2\n4\n32917\n2\n1"
      },
      {
        "input": "647926",
        "output": "3\n3\n8\n2473\n2\n1"
      },
      {
        "input": "400609",
        "output": "3\n3\n8\n461\n3\n1"
      },
      {
        "input": "657349",
        "output": "3\n3\n8\n8537\n3\n1"
      },
      {
        "input": "492346",
        "output": "2\n2\n4\n246173\n1\n1"
      },
      {
        "input": "9444",
        "output": "4\n3\n12\n787\n1\n0"
      },
      {
        "input": "843258",
        "output": "5\n5\n32\n569\n3\n1"
      },
      {
        "input": "28639",
        "output": "2\n2\n4\n2203\n2\n1"
      },
      {
        "input": "526788",
        "output": "5\n3\n18\n14633\n1\n0"
      },
      {
        "input": "597814",
        "output": "3\n3\n8\n42701\n2\n1"
      },
      {
        "input": "481245",
        "output": "3\n3\n8\n32083\n2\n1"
      },
      {
        "input": "842366",
        "output": "3\n3\n8\n60169\n2\n1"
      },
      {
        "input": "610769",
        "output": "2\n2\n4\n21061\n2\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-prime-factor-report-4",
    "topic": "prime-factor-report",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "儲存區塊容量分解",
      "en": "Storage block factors"
    },
    "description": {
      "zh": "工程師需要分析儲存單位數 n 的整數結構，將它寫成質數的乘積。質數是大於1、只有1和自身兩個正因數的整數。任何大於1的正整數都能唯一分解為質數冪的乘積（不計乘法順序），這份報表利用分解結果整理可能的分組數。\n\n請統計所有質因數含重複的總數、不同質因數數量、正因數個數、最大質因數、至少為7的質因數數量（含重複），以及是否不含任何質數平方因數。最後的旗標為1代表每個質因數的指數都至多1，也就是不存在質數 p 使 p² 整除 n。正因數數量包含1與n，但質因數本身不含1。\n\nn=1 的分解為空乘積，因此質因數總數、種類、最大質因數及門檻計數皆0；正因數只有1，平方自由旗標為1。重複質因數如 2³ 要計三次但只算一種類。完全平方數的平方根不可在因數計數中重複。若 n 本身為質數，正因數數量必為2。",
      "en": "Analyze the integer n via unique prime factorization. A prime is >1 with exactly two positive divisors.\n\nReport factor multiplicity, distinct primes, divisor count, largest prime, multiplicity of primes >=7, and square-free flag. Divisors include 1 and n.\n\nn=1 has empty factors, divisor count1, square-free1. Exponents count multiplicity; distinct counts once. A prime has exactly two divisors."
    },
    "variables": {
      "zh": "n為輸入；p_i為各相異質因數，e_i為正指數；A含重複總數、B種類數、D正因數數、M最大質因數、K門檻數、S平方自由旗標。",
      "en": "n; p_i primes,e_i exponents; A,B,D,M,K,S results."
    },
    "definition": {
      "zh": "n=∏p_i^e_i；A=Σe_i，B=質因數種類數，D=∏(e_i+1)，M=max(p_i)（空為0），K=Σ_{p_i≥7}e_i，S=1 當全部 e_i≤1。",
      "en": "n=product(p_i^e_i); A=sum(e_i), B distinct, D=product(e_i+1), M=max prime or0, K=sum exponents for p_i>=7, S=[all e_i<=1]."
    },
    "input": {
      "zh": "一個整數 n，1≤n≤1000000。",
      "en": "One integer n 1..1000000."
    },
    "output": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "outputFields": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "sampleExplanation": {
      "zh": "範例一：n=360含6個質因數（重複計），3種類，正因數共有24個。",
      "en": "Example 1: n=360 has 6 prime factors with multiplicity and 24 divisors."
    },
    "hint": {
      "zh": "用試除法記錄每個質因數的指數，最後剩餘大於1時亦是質因數。",
      "en": "Trial division by d while d*d<=remaining."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nall_count = 0\ndistinct = 0\ndivisors = 1\nlargest = 0\nqualified = 0\nsquarefree = 1\nd = 2\nwhile d * d <= x\n    power = 0\n    while x % d == 0\n        x /= d\n        power += 1\n    if power > 0\n        distinct += 1\n        all_count += power\n        divisors *= power + 1\n        largest = d\n        if d >= 7\n            qualified += power\n        if power > 1\n            squarefree = 0\n    d += 1\nif x > 1\n    all_count += 1\n    distinct += 1\n    divisors *= 2\n    largest = x\n    if x >= 7\n        qualified += 1\nsay all_count\nsay distinct\nsay divisors\nsay largest\nsay qualified\nsay squarefree",
    "cases": [
      {
        "input": "360",
        "output": "6\n3\n24\n5\n0\n0"
      },
      {
        "input": "1",
        "output": "0\n0\n1\n0\n0\n1"
      },
      {
        "input": "2",
        "output": "1\n1\n2\n2\n0\n1"
      },
      {
        "input": "9973",
        "output": "1\n1\n2\n9973\n1\n1"
      },
      {
        "input": "999983",
        "output": "1\n1\n2\n999983\n1\n1"
      },
      {
        "input": "1000000",
        "output": "12\n2\n49\n5\n0\n0"
      },
      {
        "input": "65536",
        "output": "16\n1\n17\n2\n0\n0"
      },
      {
        "input": "2310",
        "output": "5\n5\n32\n11\n2\n1"
      },
      {
        "input": "652928",
        "output": "8\n2\n16\n5101\n1\n0"
      },
      {
        "input": "327950",
        "output": "5\n4\n24\n937\n2\n0"
      },
      {
        "input": "533783",
        "output": "3\n2\n6\n1847\n3\n0"
      },
      {
        "input": "36935",
        "output": "3\n3\n8\n89\n2\n1"
      },
      {
        "input": "683860",
        "output": "5\n4\n24\n1103\n2\n0"
      },
      {
        "input": "170642",
        "output": "3\n3\n8\n2081\n2\n1"
      },
      {
        "input": "498461",
        "output": "1\n1\n2\n498461\n1\n1"
      },
      {
        "input": "484105",
        "output": "2\n2\n4\n96821\n1\n1"
      },
      {
        "input": "817416",
        "output": "6\n3\n24\n11353\n1\n0"
      },
      {
        "input": "213932",
        "output": "4\n3\n12\n677\n2\n0"
      },
      {
        "input": "252868",
        "output": "5\n4\n24\n821\n3\n0"
      },
      {
        "input": "293820",
        "output": "6\n5\n48\n83\n2\n0"
      },
      {
        "input": "212271",
        "output": "3\n3\n8\n409\n2\n1"
      },
      {
        "input": "716576",
        "output": "8\n3\n36\n457\n3\n0"
      },
      {
        "input": "798272",
        "output": "7\n2\n14\n12473\n1\n0"
      },
      {
        "input": "290050",
        "output": "4\n3\n12\n5801\n1\n0"
      },
      {
        "input": "849438",
        "output": "5\n4\n24\n1151\n2\n0"
      },
      {
        "input": "220466",
        "output": "2\n2\n4\n110233\n1\n1"
      },
      {
        "input": "383173",
        "output": "4\n4\n16\n67\n4\n1"
      },
      {
        "input": "677313",
        "output": "5\n4\n24\n827\n3\n0"
      },
      {
        "input": "199015",
        "output": "3\n3\n8\n751\n2\n1"
      },
      {
        "input": "714343",
        "output": "4\n4\n16\n131\n4\n1"
      },
      {
        "input": "593032",
        "output": "6\n4\n32\n293\n3\n0"
      },
      {
        "input": "389788",
        "output": "4\n3\n12\n13921\n2\n0"
      },
      {
        "input": "244832",
        "output": "7\n3\n24\n1093\n2\n0"
      },
      {
        "input": "605761",
        "output": "3\n3\n8\n2741\n3\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-prime-factor-report-5",
    "topic": "prime-factor-report",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "電子元件批次分解",
      "en": "Component batch factors"
    },
    "description": {
      "zh": "工程師需要分析元件數量 n 的整數結構，將它寫成質數的乘積。質數是大於1、只有1和自身兩個正因數的整數。任何大於1的正整數都能唯一分解為質數冪的乘積（不計乘法順序），這份報表利用分解結果整理可能的分組數。\n\n請統計所有質因數含重複的總數、不同質因數數量、正因數個數、最大質因數、至少為11的質因數數量（含重複），以及是否不含任何質數平方因數。最後的旗標為1代表每個質因數的指數都至多1，也就是不存在質數 p 使 p² 整除 n。正因數數量包含1與n，但質因數本身不含1。\n\nn=1 的分解為空乘積，因此質因數總數、種類、最大質因數及門檻計數皆0；正因數只有1，平方自由旗標為1。重複質因數如 2³ 要計三次但只算一種類。完全平方數的平方根不可在因數計數中重複。若 n 本身為質數，正因數數量必為2。",
      "en": "Analyze the integer n via unique prime factorization. A prime is >1 with exactly two positive divisors.\n\nReport factor multiplicity, distinct primes, divisor count, largest prime, multiplicity of primes >=11, and square-free flag. Divisors include 1 and n.\n\nn=1 has empty factors, divisor count1, square-free1. Exponents count multiplicity; distinct counts once. A prime has exactly two divisors."
    },
    "variables": {
      "zh": "n為輸入；p_i為各相異質因數，e_i為正指數；A含重複總數、B種類數、D正因數數、M最大質因數、K門檻數、S平方自由旗標。",
      "en": "n; p_i primes,e_i exponents; A,B,D,M,K,S results."
    },
    "definition": {
      "zh": "n=∏p_i^e_i；A=Σe_i，B=質因數種類數，D=∏(e_i+1)，M=max(p_i)（空為0），K=Σ_{p_i≥11}e_i，S=1 當全部 e_i≤1。",
      "en": "n=product(p_i^e_i); A=sum(e_i), B distinct, D=product(e_i+1), M=max prime or0, K=sum exponents for p_i>=11, S=[all e_i<=1]."
    },
    "input": {
      "zh": "一個整數 n，1≤n≤1000000。",
      "en": "One integer n 1..1000000."
    },
    "output": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "outputFields": {
      "zh": "六行 A、B、D、M、K、S，最後為0或1。",
      "en": "Six lines A,B,D,M,K,S."
    },
    "sampleExplanation": {
      "zh": "範例一：n=360含6個質因數（重複計），3種類，正因數共有24個。",
      "en": "Example 1: n=360 has 6 prime factors with multiplicity and 24 divisors."
    },
    "hint": {
      "zh": "用試除法記錄每個質因數的指數，最後剩餘大於1時亦是質因數。",
      "en": "Trial division by d while d*d<=remaining."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nall_count = 0\ndistinct = 0\ndivisors = 1\nlargest = 0\nqualified = 0\nsquarefree = 1\nd = 2\nwhile d * d <= x\n    power = 0\n    while x % d == 0\n        x /= d\n        power += 1\n    if power > 0\n        distinct += 1\n        all_count += power\n        divisors *= power + 1\n        largest = d\n        if d >= 11\n            qualified += power\n        if power > 1\n            squarefree = 0\n    d += 1\nif x > 1\n    all_count += 1\n    distinct += 1\n    divisors *= 2\n    largest = x\n    if x >= 11\n        qualified += 1\nsay all_count\nsay distinct\nsay divisors\nsay largest\nsay qualified\nsay squarefree",
    "cases": [
      {
        "input": "360",
        "output": "6\n3\n24\n5\n0\n0"
      },
      {
        "input": "1",
        "output": "0\n0\n1\n0\n0\n1"
      },
      {
        "input": "2",
        "output": "1\n1\n2\n2\n0\n1"
      },
      {
        "input": "9973",
        "output": "1\n1\n2\n9973\n1\n1"
      },
      {
        "input": "999983",
        "output": "1\n1\n2\n999983\n1\n1"
      },
      {
        "input": "1000000",
        "output": "12\n2\n49\n5\n0\n0"
      },
      {
        "input": "65536",
        "output": "16\n1\n17\n2\n0\n0"
      },
      {
        "input": "2310",
        "output": "5\n5\n32\n11\n1\n1"
      },
      {
        "input": "791612",
        "output": "4\n3\n12\n2711\n2\n0"
      },
      {
        "input": "488696",
        "output": "6\n4\n32\n127\n3\n0"
      },
      {
        "input": "97308",
        "output": "7\n4\n48\n53\n2\n0"
      },
      {
        "input": "460294",
        "output": "3\n3\n8\n12113\n2\n1"
      },
      {
        "input": "13589",
        "output": "2\n2\n4\n127\n2\n1"
      },
      {
        "input": "591927",
        "output": "4\n4\n16\n397\n2\n1"
      },
      {
        "input": "717935",
        "output": "3\n3\n8\n1033\n2\n1"
      },
      {
        "input": "878970",
        "output": "5\n5\n32\n353\n2\n1"
      },
      {
        "input": "379592",
        "output": "5\n3\n16\n2063\n2\n0"
      },
      {
        "input": "430655",
        "output": "2\n2\n4\n86131\n1\n1"
      },
      {
        "input": "716078",
        "output": "5\n3\n16\n269\n4\n0"
      },
      {
        "input": "79263",
        "output": "3\n2\n6\n8807\n1\n0"
      },
      {
        "input": "759879",
        "output": "3\n2\n6\n84431\n1\n0"
      },
      {
        "input": "796659",
        "output": "3\n3\n8\n9157\n2\n1"
      },
      {
        "input": "352876",
        "output": "4\n3\n12\n1877\n2\n0"
      },
      {
        "input": "394939",
        "output": "2\n2\n4\n853\n2\n1"
      },
      {
        "input": "462920",
        "output": "6\n4\n32\n163\n2\n0"
      },
      {
        "input": "27000",
        "output": "9\n3\n64\n5\n0\n0"
      },
      {
        "input": "542077",
        "output": "2\n2\n4\n991\n2\n1"
      },
      {
        "input": "861329",
        "output": "3\n3\n8\n4243\n2\n1"
      },
      {
        "input": "964926",
        "output": "6\n4\n32\n167\n2\n0"
      },
      {
        "input": "242928",
        "output": "8\n4\n60\n241\n1\n0"
      },
      {
        "input": "935733",
        "output": "3\n3\n8\n2381\n2\n1"
      },
      {
        "input": "49445",
        "output": "4\n4\n16\n31\n3\n1"
      },
      {
        "input": "954078",
        "output": "3\n3\n8\n159013\n1\n1"
      },
      {
        "input": "977025",
        "output": "5\n4\n24\n1861\n1\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-modular-sequence-1",
    "topic": "modular-sequence",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "遊戲每日種子序列",
      "en": "Game seed recurrence"
    },
    "description": {
      "zh": "測試程式以確定性的遞推規則產生遊戲種子。前兩項 x_0 與 x_1 由輸入給定，從第2項開始，每一項依前兩項與兩個固定權重計算，再對固定模數取餘。這種序列可以重複出現相同值；它不是隨機數，也不保證週期長度。\n\n觀察索引0到n（含n），求末項、所有觀察項總和的模97餘數、與指定目標 k 相同的項數及第一次出現索引、最大值，以及相鄰兩項相同的配對數。每次只需保留前兩項來產生下一項，但統計須涵蓋初始兩項，不能只從第2項開始。每次遞推均須取餘，不可以最後一次性取餘後才計算最大值。\n\nn=0 時只觀察 x_0，輸入的 x_1 不列入任何統計；n=1 時只觀察兩個起始值，不做遞推。未找到 k 時首次索引−1；相鄰配對從(0,1)開始，三個連續相同值算兩對。所有初始值及目標都在合法餘數範圍內。",
      "en": "Generate deterministic states x_0=s,x_1=t, x_i=(3x_(i-1)+5x_(i-2)) mod 97.\n\nObserve indices 0..n inclusive. Report last, sum mod 97, occurrences of k, first index, max and equal adjacent pairs. Reduce every state before statistics.\n\nn=0 observes only x_0, n=1 only initial terms. Missing k => -1. Three equal consecutive states form two adjacent pairs."
    },
    "variables": {
      "zh": "n最大索引，s,t為兩初始值，k目標；x_i第i項，S總和餘數、C命中次數、F首次索引、M最大值、E相鄰相同數。",
      "en": "n last index,s,t initial,k target; x_i state; S,C,F,M,E stats."
    },
    "definition": {
      "zh": "x_0=s，x_1=t；i≥2 時 x_i=(3x_(i−1)+5x_(i−2)) mod 97。S=(Σ_{i=0..n}x_i) mod 97；C=Σ[x_i=k]；E=Σ_{i=1..n}[x_i=x_(i−1)]。",
      "en": "Recurrence as stated; S=sum(x_i) mod 97, C=count equal k,E=count equal neighboring pairs."
    },
    "input": {
      "zh": "n s t k 四整數；0≤n≤10000，0≤s,t,k≤96。",
      "en": "n s t k; n0..10000, s,t,k0..96."
    },
    "output": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "outputFields": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "sampleExplanation": {
      "zh": "範例一：觀察9項，末項48、命中1次、首次索引0。",
      "en": "Example 1: Observe 9 states; final 48, target hits 1."
    },
    "hint": {
      "zh": "從索引0統計，分別處理初始兩項。",
      "en": "Handle initial terms explicitly."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nread t:Int\nread k:Int\nprevious = s\nbefore = s\ncurrent = s\ntotal = 0\ncount = 0\nfirst = -1\nhighest = 0\nequal = 0\nfor i in 0..n\n    if i == 0\n        current = s\n    else if i == 1\n        current = t\n    else\n        current = (3 * previous + 5 * before) % 97\n    total = (total + current) % 97\n    if current == k\n        count += 1\n        if first == -1\n            first = i\n    if current > highest\n        highest = current\n    if i > 0 and current == previous\n        equal += 1\n    before = previous\n    previous = current\nsay current\nsay total\nsay count\nsay first\nsay highest\nsay equal",
    "cases": [
      {
        "input": "8 1 2 1",
        "output": "48\n24\n1\n0\n88\n0"
      },
      {
        "input": "0 0 96 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "1 96 96 96",
        "output": "96\n95\n2\n0\n96\n1"
      },
      {
        "input": "10000 0 0 0",
        "output": "0\n0\n10001\n0\n0\n10000"
      },
      {
        "input": "0 0 0 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "10000 96 96 96",
        "output": "51\n31\n103\n0\n96\n103"
      },
      {
        "input": "6352 91 34 96",
        "output": "12\n71\n71\n21\n96\n64"
      },
      {
        "input": "4298 72 84 7",
        "output": "76\n46\n48\n11\n96\n43"
      },
      {
        "input": "930 45 50 51",
        "output": "41\n59\n7\n133\n96\n10"
      },
      {
        "input": "3512 28 69 62",
        "output": "90\n3\n33\n8\n96\n36"
      },
      {
        "input": "8867 41 81 48",
        "output": "5\n13\n91\n81\n96\n90"
      },
      {
        "input": "3441 48 59 48",
        "output": "59\n55\n35\n0\n96\n35"
      },
      {
        "input": "2868 73 30 54",
        "output": "11\n89\n37\n171\n96\n30"
      },
      {
        "input": "5120 55 42 78",
        "output": "25\n50\n52\n146\n96\n53"
      },
      {
        "input": "5924 3 72 49",
        "output": "2\n56\n67\n317\n96\n60"
      },
      {
        "input": "3993 54 3 42",
        "output": "91\n1\n42\n41\n96\n41"
      },
      {
        "input": "9254 94 82 8",
        "output": "23\n91\n92\n60\n96\n95"
      },
      {
        "input": "1276 33 18 39",
        "output": "51\n11\n17\n7\n96\n13"
      },
      {
        "input": "8220 53 67 74",
        "output": "64\n56\n88\n342\n96\n84"
      },
      {
        "input": "2044 39 3 57",
        "output": "20\n1\n26\n52\n96\n21"
      },
      {
        "input": "1604 72 48 65",
        "output": "14\n56\n12\n225\n96\n16"
      },
      {
        "input": "8073 92 71 29",
        "output": "47\n19\n86\n28\n96\n83"
      },
      {
        "input": "6699 64 62 45",
        "output": "53\n41\n74\n172\n96\n68"
      },
      {
        "input": "1719 65 36 1",
        "output": "58\n53\n13\n15\n96\n18"
      },
      {
        "input": "5596 37 12 37",
        "output": "5\n6\n58\n0\n96\n58"
      },
      {
        "input": "6853 12 33 22",
        "output": "73\n66\n61\n186\n96\n70"
      },
      {
        "input": "7146 35 22 28",
        "output": "54\n73\n76\n139\n96\n73"
      },
      {
        "input": "839 58 88 16",
        "output": "49\n4\n18\n73\n96\n9"
      },
      {
        "input": "7960 31 49 78",
        "output": "95\n1\n84\n28\n96\n81"
      },
      {
        "input": "8948 54 10 83",
        "output": "60\n59\n92\n10\n96\n91"
      },
      {
        "input": "2462 68 13 47",
        "output": "19\n83\n22\n127\n96\n25"
      },
      {
        "input": "7816 67 95 91",
        "output": "11\n70\n85\n252\n96\n80"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "8 1 2",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-modular-sequence-2",
    "topic": "modular-sequence",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "感測器測試序列",
      "en": "Sensor test sequence"
    },
    "description": {
      "zh": "測試程式以確定性的遞推規則產生測試訊號。前兩項 x_0 與 x_1 由輸入給定，從第2項開始，每一項依前兩項與兩個固定權重計算，再對固定模數取餘。這種序列可以重複出現相同值；它不是隨機數，也不保證週期長度。\n\n觀察索引0到n（含n），求末項、所有觀察項總和的模101餘數、與指定目標 k 相同的項數及第一次出現索引、最大值，以及相鄰兩項相同的配對數。每次只需保留前兩項來產生下一項，但統計須涵蓋初始兩項，不能只從第2項開始。每次遞推均須取餘，不可以最後一次性取餘後才計算最大值。\n\nn=0 時只觀察 x_0，輸入的 x_1 不列入任何統計；n=1 時只觀察兩個起始值，不做遞推。未找到 k 時首次索引−1；相鄰配對從(0,1)開始，三個連續相同值算兩對。所有初始值及目標都在合法餘數範圍內。",
      "en": "Generate deterministic states x_0=s,x_1=t, x_i=(7x_(i-1)+2x_(i-2)) mod 101.\n\nObserve indices 0..n inclusive. Report last, sum mod 101, occurrences of k, first index, max and equal adjacent pairs. Reduce every state before statistics.\n\nn=0 observes only x_0, n=1 only initial terms. Missing k => -1. Three equal consecutive states form two adjacent pairs."
    },
    "variables": {
      "zh": "n最大索引，s,t為兩初始值，k目標；x_i第i項，S總和餘數、C命中次數、F首次索引、M最大值、E相鄰相同數。",
      "en": "n last index,s,t initial,k target; x_i state; S,C,F,M,E stats."
    },
    "definition": {
      "zh": "x_0=s，x_1=t；i≥2 時 x_i=(7x_(i−1)+2x_(i−2)) mod 101。S=(Σ_{i=0..n}x_i) mod 101；C=Σ[x_i=k]；E=Σ_{i=1..n}[x_i=x_(i−1)]。",
      "en": "Recurrence as stated; S=sum(x_i) mod 101, C=count equal k,E=count equal neighboring pairs."
    },
    "input": {
      "zh": "n s t k 四整數；0≤n≤10000，0≤s,t,k≤100。",
      "en": "n s t k; n0..10000, s,t,k0..100."
    },
    "output": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "outputFields": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "sampleExplanation": {
      "zh": "範例一：觀察9項，末項22、命中1次、首次索引0。",
      "en": "Example 1: Observe 9 states; final 22, target hits 1."
    },
    "hint": {
      "zh": "從索引0統計，分別處理初始兩項。",
      "en": "Handle initial terms explicitly."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nread t:Int\nread k:Int\nprevious = s\nbefore = s\ncurrent = s\ntotal = 0\ncount = 0\nfirst = -1\nhighest = 0\nequal = 0\nfor i in 0..n\n    if i == 0\n        current = s\n    else if i == 1\n        current = t\n    else\n        current = (7 * previous + 2 * before) % 101\n    total = (total + current) % 101\n    if current == k\n        count += 1\n        if first == -1\n            first = i\n    if current > highest\n        highest = current\n    if i > 0 and current == previous\n        equal += 1\n    before = previous\n    previous = current\nsay current\nsay total\nsay count\nsay first\nsay highest\nsay equal",
    "cases": [
      {
        "input": "8 1 2 1",
        "output": "22\n35\n1\n0\n80\n0"
      },
      {
        "input": "0 0 100 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "1 100 100 100",
        "output": "100\n99\n2\n0\n100\n1"
      },
      {
        "input": "10000 0 0 0",
        "output": "0\n0\n10001\n0\n0\n10000"
      },
      {
        "input": "0 0 0 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "10000 100 100 100",
        "output": "8\n99\n97\n0\n100\n99"
      },
      {
        "input": "914 27 66 92",
        "output": "47\n30\n4\n145\n100\n9"
      },
      {
        "input": "4573 4 49 16",
        "output": "93\n27\n42\n18\n100\n45"
      },
      {
        "input": "4022 32 1 96",
        "output": "2\n23\n32\n45\n100\n39"
      },
      {
        "input": "3932 33 65 75",
        "output": "9\n79\n44\n31\n100\n38"
      },
      {
        "input": "6906 45 23 38",
        "output": "10\n50\n75\n112\n100\n68"
      },
      {
        "input": "4185 80 60 82",
        "output": "20\n38\n40\n46\n100\n41"
      },
      {
        "input": "3954 18 28 27",
        "output": "6\n0\n41\n167\n100\n39"
      },
      {
        "input": "6849 22 42 100",
        "output": "96\n66\n73\n422\n100\n67"
      },
      {
        "input": "1966 54 27 45",
        "output": "1\n30\n14\n511\n100\n19"
      },
      {
        "input": "758 4 93 31",
        "output": "91\n0\n8\n155\n100\n7"
      },
      {
        "input": "3107 94 41 35",
        "output": "8\n61\n35\n22\n100\n30"
      },
      {
        "input": "9655 37 69 5",
        "output": "56\n27\n95\n53\n100\n94"
      },
      {
        "input": "7065 60 73 59",
        "output": "39\n17\n69\n299\n100\n69"
      },
      {
        "input": "7757 38 32 57",
        "output": "6\n46\n73\n168\n100\n76"
      },
      {
        "input": "7795 10 65 46",
        "output": "100\n62\n81\n227\n100\n76"
      },
      {
        "input": "7606 68 38 100",
        "output": "80\n26\n74\n80\n100\n74"
      },
      {
        "input": "7005 93 78 49",
        "output": "59\n40\n75\n51\n100\n69"
      },
      {
        "input": "4800 81 9 19",
        "output": "22\n42\n54\n64\n100\n47"
      },
      {
        "input": "6688 61 22 97",
        "output": "65\n46\n59\n293\n100\n65"
      },
      {
        "input": "559 85 91 17",
        "output": "90\n46\n11\n47\n100\n6"
      },
      {
        "input": "6241 40 49 11",
        "output": "3\n94\n60\n48\n100\n61"
      },
      {
        "input": "6707 17 38 76",
        "output": "54\n29\n73\n4\n100\n66"
      },
      {
        "input": "7556 10 15 57",
        "output": "66\n64\n84\n120\n100\n74"
      },
      {
        "input": "9713 27 15 23",
        "output": "40\n81\n99\n7\n100\n95"
      },
      {
        "input": "4541 79 44 53",
        "output": "18\n69\n53\n8\n100\n44"
      },
      {
        "input": "8085 52 2 60",
        "output": "13\n82\n82\n14\n100\n79"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "8 1 2",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-modular-sequence-3",
    "topic": "modular-sequence",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "像素動畫控制序列",
      "en": "Pixel animation sequence"
    },
    "description": {
      "zh": "測試程式以確定性的遞推規則產生像素強度。前兩項 x_0 與 x_1 由輸入給定，從第2項開始，每一項依前兩項與兩個固定權重計算，再對固定模數取餘。這種序列可以重複出現相同值；它不是隨機數，也不保證週期長度。\n\n觀察索引0到n（含n），求末項、所有觀察項總和的模64餘數、與指定目標 k 相同的項數及第一次出現索引、最大值，以及相鄰兩項相同的配對數。每次只需保留前兩項來產生下一項，但統計須涵蓋初始兩項，不能只從第2項開始。每次遞推均須取餘，不可以最後一次性取餘後才計算最大值。\n\nn=0 時只觀察 x_0，輸入的 x_1 不列入任何統計；n=1 時只觀察兩個起始值，不做遞推。未找到 k 時首次索引−1；相鄰配對從(0,1)開始，三個連續相同值算兩對。所有初始值及目標都在合法餘數範圍內。",
      "en": "Generate deterministic states x_0=s,x_1=t, x_i=(2x_(i-1)+3x_(i-2)) mod 64.\n\nObserve indices 0..n inclusive. Report last, sum mod 64, occurrences of k, first index, max and equal adjacent pairs. Reduce every state before statistics.\n\nn=0 observes only x_0, n=1 only initial terms. Missing k => -1. Three equal consecutive states form two adjacent pairs."
    },
    "variables": {
      "zh": "n最大索引，s,t為兩初始值，k目標；x_i第i項，S總和餘數、C命中次數、F首次索引、M最大值、E相鄰相同數。",
      "en": "n last index,s,t initial,k target; x_i state; S,C,F,M,E stats."
    },
    "definition": {
      "zh": "x_0=s，x_1=t；i≥2 時 x_i=(2x_(i−1)+3x_(i−2)) mod 64。S=(Σ_{i=0..n}x_i) mod 64；C=Σ[x_i=k]；E=Σ_{i=1..n}[x_i=x_(i−1)]。",
      "en": "Recurrence as stated; S=sum(x_i) mod 64, C=count equal k,E=count equal neighboring pairs."
    },
    "input": {
      "zh": "n s t k 四整數；0≤n≤10000，0≤s,t,k≤63。",
      "en": "n s t k; n0..10000, s,t,k0..63."
    },
    "output": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "outputFields": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "sampleExplanation": {
      "zh": "範例一：觀察9項，末項57、命中1次、首次索引0。",
      "en": "Example 1: Observe 9 states; final 57, target hits 1."
    },
    "hint": {
      "zh": "從索引0統計，分別處理初始兩項。",
      "en": "Handle initial terms explicitly."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nread t:Int\nread k:Int\nprevious = s\nbefore = s\ncurrent = s\ntotal = 0\ncount = 0\nfirst = -1\nhighest = 0\nequal = 0\nfor i in 0..n\n    if i == 0\n        current = s\n    else if i == 1\n        current = t\n    else\n        current = (2 * previous + 3 * before) % 64\n    total = (total + current) % 64\n    if current == k\n        count += 1\n        if first == -1\n            first = i\n    if current > highest\n        highest = current\n    if i > 0 and current == previous\n        equal += 1\n    before = previous\n    previous = current\nsay current\nsay total\nsay count\nsay first\nsay highest\nsay equal",
    "cases": [
      {
        "input": "8 1 2 1",
        "output": "57\n21\n1\n0\n61\n0"
      },
      {
        "input": "0 0 63 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "1 63 63 63",
        "output": "63\n62\n2\n0\n63\n1"
      },
      {
        "input": "10000 0 0 0",
        "output": "0\n0\n10001\n0\n0\n10000"
      },
      {
        "input": "0 0 0 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "10000 63 63 63",
        "output": "31\n15\n626\n0\n63\n625"
      },
      {
        "input": "1851 58 49 25",
        "output": "11\n18\n29\n9\n63\n0"
      },
      {
        "input": "38 36 40 28",
        "output": "44\n48\n2\n10\n60\n0"
      },
      {
        "input": "9270 40 52 50",
        "output": "16\n36\n0\n-1\n60\n0"
      },
      {
        "input": "8993 10 9 1",
        "output": "41\n3\n141\n25\n63\n0"
      },
      {
        "input": "7148 15 28 44",
        "output": "3\n61\n112\n17\n63\n0"
      },
      {
        "input": "7022 57 32 24",
        "output": "7\n14\n110\n9\n63\n0"
      },
      {
        "input": "6737 14 9 39",
        "output": "25\n15\n105\n23\n63\n0"
      },
      {
        "input": "3988 18 12 63",
        "output": "10\n38\n0\n-1\n62\n0"
      },
      {
        "input": "6027 7 27 3",
        "output": "23\n60\n376\n13\n63\n376"
      },
      {
        "input": "5710 51 44 24",
        "output": "21\n38\n89\n45\n63\n0"
      },
      {
        "input": "2328 25 50 32",
        "output": "1\n53\n36\n31\n63\n0"
      },
      {
        "input": "6718 61 34 1",
        "output": "47\n40\n105\n12\n63\n0"
      },
      {
        "input": "1900 36 47 30",
        "output": "56\n34\n30\n14\n63\n0"
      },
      {
        "input": "4222 16 13 28",
        "output": "38\n49\n66\n12\n63\n0"
      },
      {
        "input": "7244 7 48 30",
        "output": "43\n29\n113\n39\n63\n0"
      },
      {
        "input": "4498 13 12 7",
        "output": "15\n16\n70\n42\n63\n0"
      },
      {
        "input": "210 36 22 62",
        "output": "56\n2\n6\n29\n62\n0"
      },
      {
        "input": "488 18 1 36",
        "output": "42\n22\n7\n54\n63\n0"
      },
      {
        "input": "7546 26 1 31",
        "output": "24\n23\n118\n47\n63\n0"
      },
      {
        "input": "8444 0 10 17",
        "output": "56\n20\n0\n-1\n62\n0"
      },
      {
        "input": "3016 9 17 33",
        "output": "25\n33\n188\n12\n61\n189"
      },
      {
        "input": "225 56 9 48",
        "output": "41\n49\n4\n24\n63\n0"
      },
      {
        "input": "6591 17 38 36",
        "output": "44\n32\n103\n55\n63\n0"
      },
      {
        "input": "8054 24 29 32",
        "output": "54\n5\n126\n8\n63\n0"
      },
      {
        "input": "9122 17 32 8",
        "output": "19\n20\n143\n25\n63\n0"
      },
      {
        "input": "7055 1 37 0",
        "output": "1\n48\n0\n-1\n61\n441"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "8 1 2",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-modular-sequence-4",
    "topic": "modular-sequence",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "數位時鐘狀態序列",
      "en": "Digital clock state"
    },
    "description": {
      "zh": "測試程式以確定性的遞推規則產生狀態編號。前兩項 x_0 與 x_1 由輸入給定，從第2項開始，每一項依前兩項與兩個固定權重計算，再對固定模數取餘。這種序列可以重複出現相同值；它不是隨機數，也不保證週期長度。\n\n觀察索引0到n（含n），求末項、所有觀察項總和的模60餘數、與指定目標 k 相同的項數及第一次出現索引、最大值，以及相鄰兩項相同的配對數。每次只需保留前兩項來產生下一項，但統計須涵蓋初始兩項，不能只從第2項開始。每次遞推均須取餘，不可以最後一次性取餘後才計算最大值。\n\nn=0 時只觀察 x_0，輸入的 x_1 不列入任何統計；n=1 時只觀察兩個起始值，不做遞推。未找到 k 時首次索引−1；相鄰配對從(0,1)開始，三個連續相同值算兩對。所有初始值及目標都在合法餘數範圍內。",
      "en": "Generate deterministic states x_0=s,x_1=t, x_i=(5x_(i-1)+1x_(i-2)) mod 60.\n\nObserve indices 0..n inclusive. Report last, sum mod 60, occurrences of k, first index, max and equal adjacent pairs. Reduce every state before statistics.\n\nn=0 observes only x_0, n=1 only initial terms. Missing k => -1. Three equal consecutive states form two adjacent pairs."
    },
    "variables": {
      "zh": "n最大索引，s,t為兩初始值，k目標；x_i第i項，S總和餘數、C命中次數、F首次索引、M最大值、E相鄰相同數。",
      "en": "n last index,s,t initial,k target; x_i state; S,C,F,M,E stats."
    },
    "definition": {
      "zh": "x_0=s，x_1=t；i≥2 時 x_i=(5x_(i−1)+1x_(i−2)) mod 60。S=(Σ_{i=0..n}x_i) mod 60；C=Σ[x_i=k]；E=Σ_{i=1..n}[x_i=x_(i−1)]。",
      "en": "Recurrence as stated; S=sum(x_i) mod 60, C=count equal k,E=count equal neighboring pairs."
    },
    "input": {
      "zh": "n s t k 四整數；0≤n≤10000，0≤s,t,k≤59。",
      "en": "n s t k; n0..10000, s,t,k0..59."
    },
    "output": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "outputFields": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "sampleExplanation": {
      "zh": "範例一：觀察9項，末項31、命中2次、首次索引0。",
      "en": "Example 1: Observe 9 states; final 31, target hits 2."
    },
    "hint": {
      "zh": "從索引0統計，分別處理初始兩項。",
      "en": "Handle initial terms explicitly."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nread t:Int\nread k:Int\nprevious = s\nbefore = s\ncurrent = s\ntotal = 0\ncount = 0\nfirst = -1\nhighest = 0\nequal = 0\nfor i in 0..n\n    if i == 0\n        current = s\n    else if i == 1\n        current = t\n    else\n        current = (5 * previous + 1 * before) % 60\n    total = (total + current) % 60\n    if current == k\n        count += 1\n        if first == -1\n            first = i\n    if current > highest\n        highest = current\n    if i > 0 and current == previous\n        equal += 1\n    before = previous\n    previous = current\nsay current\nsay total\nsay count\nsay first\nsay highest\nsay equal",
    "cases": [
      {
        "input": "8 1 2 1",
        "output": "31\n58\n2\n0\n57\n0"
      },
      {
        "input": "0 0 59 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "1 59 59 59",
        "output": "59\n58\n2\n0\n59\n1"
      },
      {
        "input": "10000 0 0 0",
        "output": "0\n0\n10001\n0\n0\n10000"
      },
      {
        "input": "0 0 0 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "10000 59 59 59",
        "output": "59\n44\n1667\n0\n59\n834"
      },
      {
        "input": "2851 43 0 53",
        "output": "20\n43\n0\n-1\n58\n0"
      },
      {
        "input": "258 31 11 6",
        "output": "11\n59\n0\n-1\n56\n0"
      },
      {
        "input": "3118 26 16 39",
        "output": "56\n54\n0\n-1\n56\n260"
      },
      {
        "input": "8171 19 6 12",
        "output": "11\n40\n0\n-1\n59\n0"
      },
      {
        "input": "6803 50 49 2",
        "output": "39\n28\n0\n-1\n59\n0"
      },
      {
        "input": "625 23 29 56",
        "output": "29\n16\n0\n-1\n53\n0"
      },
      {
        "input": "5514 46 47 26",
        "output": "26\n2\n460\n12\n57\n0"
      },
      {
        "input": "3387 36 50 12",
        "output": "40\n4\n0\n-1\n56\n0"
      },
      {
        "input": "3208 0 50 23",
        "output": "30\n30\n0\n-1\n50\n267"
      },
      {
        "input": "5786 46 52 2",
        "output": "6\n20\n964\n5\n56\n0"
      },
      {
        "input": "1780 15 22 25",
        "output": "0\n5\n74\n14\n55\n0"
      },
      {
        "input": "3108 42 6 48",
        "output": "42\n54\n0\n-1\n42\n0"
      },
      {
        "input": "9087 31 48 44",
        "output": "43\n21\n0\n-1\n53\n0"
      },
      {
        "input": "5718 10 34 20",
        "output": "30\n46\n238\n20\n50\n0"
      },
      {
        "input": "2476 24 14 12",
        "output": "54\n58\n0\n-1\n54\n206"
      },
      {
        "input": "1687 27 43 24",
        "output": "43\n30\n0\n-1\n53\n0"
      },
      {
        "input": "3838 41 25 25",
        "output": "41\n0\n160\n1\n55\n0"
      },
      {
        "input": "6178 46 48 30",
        "output": "16\n2\n0\n-1\n58\n0"
      },
      {
        "input": "3377 4 17 59",
        "output": "17\n24\n282\n4\n59\n0"
      },
      {
        "input": "8778 41 15 28",
        "output": "41\n25\n0\n-1\n56\n0"
      },
      {
        "input": "3834 36 6 2",
        "output": "36\n0\n0\n-1\n36\n1278"
      },
      {
        "input": "9903 33 39 20",
        "output": "39\n39\n0\n-1\n54\n0"
      },
      {
        "input": "8979 29 4 22",
        "output": "9\n55\n0\n-1\n59\n0"
      },
      {
        "input": "4999 38 27 16",
        "output": "47\n45\n0\n-1\n58\n0"
      },
      {
        "input": "2536 38 0 27",
        "output": "8\n2\n0\n-1\n58\n0"
      },
      {
        "input": "117 17 17 10",
        "output": "7\n11\n0\n-1\n57\n10"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "8 1 2",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-modular-sequence-5",
    "topic": "modular-sequence",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "模擬網路封包序列",
      "en": "Packet ID recurrence"
    },
    "description": {
      "zh": "測試程式以確定性的遞推規則產生封包識別碼。前兩項 x_0 與 x_1 由輸入給定，從第2項開始，每一項依前兩項與兩個固定權重計算，再對固定模數取餘。這種序列可以重複出現相同值；它不是隨機數，也不保證週期長度。\n\n觀察索引0到n（含n），求末項、所有觀察項總和的模127餘數、與指定目標 k 相同的項數及第一次出現索引、最大值，以及相鄰兩項相同的配對數。每次只需保留前兩項來產生下一項，但統計須涵蓋初始兩項，不能只從第2項開始。每次遞推均須取餘，不可以最後一次性取餘後才計算最大值。\n\nn=0 時只觀察 x_0，輸入的 x_1 不列入任何統計；n=1 時只觀察兩個起始值，不做遞推。未找到 k 時首次索引−1；相鄰配對從(0,1)開始，三個連續相同值算兩對。所有初始值及目標都在合法餘數範圍內。",
      "en": "Generate deterministic states x_0=s,x_1=t, x_i=(11x_(i-1)+7x_(i-2)) mod 127.\n\nObserve indices 0..n inclusive. Report last, sum mod 127, occurrences of k, first index, max and equal adjacent pairs. Reduce every state before statistics.\n\nn=0 observes only x_0, n=1 only initial terms. Missing k => -1. Three equal consecutive states form two adjacent pairs."
    },
    "variables": {
      "zh": "n最大索引，s,t為兩初始值，k目標；x_i第i項，S總和餘數、C命中次數、F首次索引、M最大值、E相鄰相同數。",
      "en": "n last index,s,t initial,k target; x_i state; S,C,F,M,E stats."
    },
    "definition": {
      "zh": "x_0=s，x_1=t；i≥2 時 x_i=(11x_(i−1)+7x_(i−2)) mod 127。S=(Σ_{i=0..n}x_i) mod 127；C=Σ[x_i=k]；E=Σ_{i=1..n}[x_i=x_(i−1)]。",
      "en": "Recurrence as stated; S=sum(x_i) mod 127, C=count equal k,E=count equal neighboring pairs."
    },
    "input": {
      "zh": "n s t k 四整數；0≤n≤10000，0≤s,t,k≤126。",
      "en": "n s t k; n0..10000, s,t,k0..126."
    },
    "output": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "outputFields": {
      "zh": "六行 x_n、S、C、F、M、E。",
      "en": "Six lines x_n,S,C,F,M,E."
    },
    "sampleExplanation": {
      "zh": "範例一：觀察9項，末項13、命中1次、首次索引0。",
      "en": "Example 1: Observe 9 states; final 13, target hits 1."
    },
    "hint": {
      "zh": "從索引0統計，分別處理初始兩項。",
      "en": "Handle initial terms explicitly."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nread t:Int\nread k:Int\nprevious = s\nbefore = s\ncurrent = s\ntotal = 0\ncount = 0\nfirst = -1\nhighest = 0\nequal = 0\nfor i in 0..n\n    if i == 0\n        current = s\n    else if i == 1\n        current = t\n    else\n        current = (11 * previous + 7 * before) % 127\n    total = (total + current) % 127\n    if current == k\n        count += 1\n        if first == -1\n            first = i\n    if current > highest\n        highest = current\n    if i > 0 and current == previous\n        equal += 1\n    before = previous\n    previous = current\nsay current\nsay total\nsay count\nsay first\nsay highest\nsay equal",
    "cases": [
      {
        "input": "8 1 2 1",
        "output": "13\n15\n1\n0\n79\n0"
      },
      {
        "input": "0 0 126 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "1 126 126 126",
        "output": "126\n125\n2\n0\n126\n1"
      },
      {
        "input": "10000 0 0 0",
        "output": "0\n0\n10001\n0\n0\n10000"
      },
      {
        "input": "0 0 0 0",
        "output": "0\n0\n1\n0\n0\n0"
      },
      {
        "input": "10000 126 126 126",
        "output": "100\n33\n397\n0\n126\n477"
      },
      {
        "input": "3702 113 56 26",
        "output": "61\n121\n29\n84\n125\n0"
      },
      {
        "input": "3139 44 27 103",
        "output": "122\n121\n75\n55\n126\n0"
      },
      {
        "input": "9549 55 124 91",
        "output": "19\n92\n0\n-1\n126\n0"
      },
      {
        "input": "6205 40 115 47",
        "output": "124\n6\n49\n112\n126\n296"
      },
      {
        "input": "5404 84 51 68",
        "output": "86\n6\n0\n-1\n126\n258"
      },
      {
        "input": "586 11 15 126",
        "output": "81\n13\n0\n-1\n125\n0"
      },
      {
        "input": "741 76 94 49",
        "output": "104\n32\n12\n47\n126\n0"
      },
      {
        "input": "2745 69 93 120",
        "output": "93\n3\n21\n111\n124\n0"
      },
      {
        "input": "1038 36 110 30",
        "output": "34\n101\n9\n23\n126\n0"
      },
      {
        "input": "4992 122 74 70",
        "output": "54\n21\n119\n3\n124\n0"
      },
      {
        "input": "2837 60 13 18",
        "output": "72\n83\n0\n-1\n125\n0"
      },
      {
        "input": "5185 15 17 19",
        "output": "119\n1\n0\n-1\n125\n0"
      },
      {
        "input": "9090 30 60 98",
        "output": "1\n120\n216\n67\n126\n433"
      },
      {
        "input": "5476 94 101 6",
        "output": "76\n2\n0\n-1\n126\n261"
      },
      {
        "input": "9078 85 110 65",
        "output": "105\n83\n0\n-1\n126\n0"
      },
      {
        "input": "7807 126 2 45",
        "output": "61\n12\n124\n35\n126\n0"
      },
      {
        "input": "2931 60 71 119",
        "output": "108\n18\n47\n3\n126\n0"
      },
      {
        "input": "8439 90 34 41",
        "output": "7\n5\n0\n-1\n124\n402"
      },
      {
        "input": "573 80 85 77",
        "output": "45\n14\n5\n59\n123\n0"
      },
      {
        "input": "468 115 14 24",
        "output": "109\n21\n0\n-1\n124\n22"
      },
      {
        "input": "7715 124 125 22",
        "output": "17\n35\n0\n-1\n125\n0"
      },
      {
        "input": "1997 25 59 26",
        "output": "92\n43\n0\n-1\n126\n0"
      },
      {
        "input": "6280 123 118 71",
        "output": "44\n91\n0\n-1\n126\n0"
      },
      {
        "input": "1040 1 44 78",
        "output": "6\n123\n8\n120\n126\n0"
      },
      {
        "input": "4960 17 31 33",
        "output": "118\n113\n39\n53\n125\n0"
      },
      {
        "input": "1802 23 30 112",
        "output": "11\n60\n28\n70\n126\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "8 1 2",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop"
    ],
    "batch": 20261209
  },
  {
    "id": "case-radix-report-1",
    "topic": "radix-report",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "微控制器二進位狀態",
      "en": "Microcontroller binary status"
    },
    "description": {
      "zh": "設備以十進位整數 n 傳入數位狀態，但內部以 2 進位儲存。你需要將數值轉為這種進位制的數位序列，並產生統計報表。每個數位以十進位整數輸出，因此若進位數大於10，數位10至15仍分別輸出整數10至15，不使用英文字母。\n\n在 2 進位下，每個數位範圍0至1，由最右端第0位起，權重依序為1、2、2²等。轉換後須先報告位數、各位數字總和、值為0的數位個數、最大數位，接著從最高位到最低位逐行輸出全部數位。輸出順序必須與一般閱讀整數的方向一致，而非取餘數時產生的順序。\n\nn=0 的表示恰有一個數位0，位數1、數位和0、零個數1、最大值0。其他 n 不允許添加前導0。因為輸出每個數位獨占一行，不能將它們直接拼接成十進位數字；進位轉換應保留數位本身的數值。零位數包括中間及末尾的0，但不包含任何額外填補。",
      "en": "Represent n in base 2. Print each digit as a decimal integer, not alphabetic hex symbols.\n\nDigits are 0..1; report length, sum, zero count, max digit, followed by most-significant to least-significant digits.\n\nZero has one digit0. No leading zero otherwise; print individual digit values, not concatenated decimal digits."
    },
    "variables": {
      "zh": "n十進位數值，b=2，d_i從右第i位，K為位數、S數位和、Z零數位數、M最大數位。",
      "en": "n decimal value,b=2; d_i right-indexed digit; K,S,Z,M."
    },
    "definition": {
      "zh": "n=Σ_{i=0..K−1}d_i×2^i；0≤d_i<2。d_i=⌊n/2^i⌋ mod2。S=Σd_i，Z=Σ[d_i=0]，M=max(d_i)。",
      "en": "n=sum(d_i*2^i), d_i=floor(n/2^i) mod2; S=sum digits,Z=zeros,M=max."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤1000000000。",
      "en": "One integer n 0..1000000000."
    },
    "output": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "outputFields": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "sampleExplanation": {
      "zh": "範例一：n=7 在2進位共有3位，依序為1、1、1，數位和3。",
      "en": "Example 1: Base 2 digits 1 1 1, length 3."
    },
    "hint": {
      "zh": "用陣列暫存取餘得到的數位，再反向輸出。",
      "en": "Store remainder digits and print in reverse."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\ndigits[32]:Int = []\ncount = 0\ns = 0\nzeros = 0\nlargest = 0\nx = n\nwhile true\n    d = x % 2\n    digits[count] = d\n    count += 1\n    s += d\n    if d == 0\n        zeros += 1\n    if d > largest\n        largest = d\n    x = (x - d) / 2\n    if x == 0\n        break\nsay count\nsay s\nsay zeros\nsay largest\ni = count - 1\nwhile i >= 0\n    say digits[i]\n    i -= 1",
    "cases": [
      {
        "input": "7",
        "output": "3\n3\n0\n1\n1\n1\n1"
      },
      {
        "input": "0",
        "output": "1\n0\n1\n0\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n0\n1\n1"
      },
      {
        "input": "2",
        "output": "2\n1\n1\n1\n1\n0"
      },
      {
        "input": "3",
        "output": "2\n2\n0\n1\n1\n1"
      },
      {
        "input": "4",
        "output": "3\n1\n2\n1\n1\n0\n0"
      },
      {
        "input": "1000000000",
        "output": "30\n13\n17\n1\n1\n1\n1\n0\n1\n1\n1\n0\n0\n1\n1\n0\n1\n0\n1\n1\n0\n0\n1\n0\n1\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "1822379",
        "output": "21\n14\n7\n1\n1\n1\n0\n1\n1\n1\n1\n0\n0\n1\n1\n1\n0\n1\n0\n1\n0\n1\n0\n1\n1"
      },
      {
        "input": "11928976",
        "output": "24\n9\n15\n1\n1\n0\n1\n1\n0\n1\n1\n0\n0\n0\n0\n0\n0\n1\n0\n1\n1\n0\n0\n1\n0\n0\n0\n0"
      },
      {
        "input": "14234917",
        "output": "24\n12\n12\n1\n1\n1\n0\n1\n1\n0\n0\n1\n0\n0\n1\n1\n0\n1\n0\n1\n0\n0\n1\n0\n0\n1\n0\n1"
      },
      {
        "input": "1247375",
        "output": "21\n9\n12\n1\n1\n0\n0\n1\n1\n0\n0\n0\n0\n1\n0\n0\n0\n1\n0\n0\n0\n1\n1\n1\n1"
      },
      {
        "input": "9708648",
        "output": "24\n8\n16\n1\n1\n0\n0\n1\n0\n1\n0\n0\n0\n0\n1\n0\n0\n1\n0\n0\n0\n1\n1\n0\n1\n0\n0\n0"
      },
      {
        "input": "7930790",
        "output": "23\n11\n12\n1\n1\n1\n1\n1\n0\n0\n1\n0\n0\n0\n0\n0\n0\n1\n1\n1\n0\n1\n0\n0\n1\n1\n0"
      },
      {
        "input": "1063249",
        "output": "21\n8\n13\n1\n1\n0\n0\n0\n0\n0\n0\n1\n1\n1\n0\n0\n1\n0\n1\n0\n1\n0\n0\n0\n1"
      },
      {
        "input": "14633224",
        "output": "24\n11\n13\n1\n1\n1\n0\n1\n1\n1\n1\n1\n0\n1\n0\n0\n1\n0\n0\n1\n0\n0\n0\n0\n1\n0\n0\n0"
      },
      {
        "input": "9125745",
        "output": "24\n14\n10\n1\n1\n0\n0\n0\n1\n0\n1\n1\n0\n0\n1\n1\n1\n1\n1\n1\n0\n1\n1\n1\n0\n0\n0\n1"
      },
      {
        "input": "10568205",
        "output": "24\n8\n16\n1\n1\n0\n1\n0\n0\n0\n0\n1\n0\n1\n0\n0\n0\n0\n1\n0\n0\n0\n0\n0\n1\n1\n0\n1"
      },
      {
        "input": "1345323",
        "output": "21\n10\n11\n1\n1\n0\n1\n0\n0\n1\n0\n0\n0\n0\n1\n1\n1\n0\n0\n1\n0\n1\n0\n1\n1"
      },
      {
        "input": "6196943",
        "output": "23\n15\n8\n1\n1\n0\n1\n1\n1\n1\n0\n1\n0\n0\n0\n1\n1\n1\n0\n1\n1\n0\n0\n1\n1\n1\n1"
      },
      {
        "input": "2638040",
        "output": "22\n7\n15\n1\n1\n0\n1\n0\n0\n0\n0\n1\n0\n0\n0\n0\n0\n0\n1\n1\n0\n1\n1\n0\n0\n0"
      },
      {
        "input": "5072587",
        "output": "23\n13\n10\n1\n1\n0\n0\n1\n1\n0\n1\n0\n1\n1\n0\n0\n1\n1\n0\n1\n1\n0\n0\n1\n0\n1\n1"
      },
      {
        "input": "16655590",
        "output": "24\n14\n10\n1\n1\n1\n1\n1\n1\n1\n1\n0\n0\n0\n1\n0\n0\n1\n0\n0\n1\n1\n1\n0\n0\n1\n1\n0"
      },
      {
        "input": "5628549",
        "output": "23\n11\n12\n1\n1\n0\n1\n0\n1\n0\n1\n1\n1\n1\n0\n0\n0\n1\n0\n1\n0\n0\n0\n0\n1\n0\n1"
      },
      {
        "input": "14807284",
        "output": "24\n13\n11\n1\n1\n1\n1\n0\n0\n0\n0\n1\n1\n1\n1\n1\n0\n0\n0\n0\n1\n1\n1\n1\n0\n1\n0\n0"
      },
      {
        "input": "9115171",
        "output": "24\n10\n14\n1\n1\n0\n0\n0\n1\n0\n1\n1\n0\n0\n0\n1\n0\n1\n1\n0\n0\n0\n1\n0\n0\n0\n1\n1"
      },
      {
        "input": "9798134",
        "output": "24\n12\n12\n1\n1\n0\n0\n1\n0\n1\n0\n1\n1\n0\n0\n0\n0\n0\n0\n1\n1\n1\n1\n1\n0\n1\n1\n0"
      },
      {
        "input": "11478288",
        "output": "24\n10\n14\n1\n1\n0\n1\n0\n1\n1\n1\n1\n0\n0\n1\n0\n0\n1\n0\n1\n0\n0\n0\n1\n0\n0\n0\n0"
      },
      {
        "input": "7836502",
        "output": "23\n14\n9\n1\n1\n1\n1\n0\n1\n1\n1\n1\n0\n0\n1\n0\n0\n1\n1\n0\n1\n0\n1\n0\n1\n1\n0"
      },
      {
        "input": "7452313",
        "output": "23\n13\n10\n1\n1\n1\n1\n0\n0\n0\n1\n1\n0\n1\n1\n0\n1\n1\n0\n1\n0\n0\n1\n1\n0\n0\n1"
      },
      {
        "input": "13069071",
        "output": "24\n14\n10\n1\n1\n1\n0\n0\n0\n1\n1\n1\n0\n1\n1\n0\n1\n0\n1\n1\n0\n0\n0\n0\n1\n1\n1\n1"
      },
      {
        "input": "9728914",
        "output": "24\n11\n13\n1\n1\n0\n0\n1\n0\n1\n0\n0\n0\n1\n1\n1\n0\n0\n1\n1\n1\n0\n0\n1\n0\n0\n1\n0"
      },
      {
        "input": "2947795",
        "output": "22\n14\n8\n1\n1\n0\n1\n1\n0\n0\n1\n1\n1\n1\n1\n0\n1\n0\n1\n1\n0\n1\n0\n0\n1\n1"
      },
      {
        "input": "2585842",
        "output": "22\n13\n9\n1\n1\n0\n0\n1\n1\n1\n0\n1\n1\n1\n0\n1\n0\n0\n1\n1\n1\n1\n0\n0\n1\n0"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "array"
    ],
    "batch": 20261209
  },
  {
    "id": "case-radix-report-2",
    "topic": "radix-report",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "三態邏輯資料記錄",
      "en": "Ternary logic record"
    },
    "description": {
      "zh": "設備以十進位整數 n 傳入三態訊號，但內部以 3 進位儲存。你需要將數值轉為這種進位制的數位序列，並產生統計報表。每個數位以十進位整數輸出，因此若進位數大於10，數位10至15仍分別輸出整數10至15，不使用英文字母。\n\n在 3 進位下，每個數位範圍0至2，由最右端第0位起，權重依序為1、3、3²等。轉換後須先報告位數、各位數字總和、值為0的數位個數、最大數位，接著從最高位到最低位逐行輸出全部數位。輸出順序必須與一般閱讀整數的方向一致，而非取餘數時產生的順序。\n\nn=0 的表示恰有一個數位0，位數1、數位和0、零個數1、最大值0。其他 n 不允許添加前導0。因為輸出每個數位獨占一行，不能將它們直接拼接成十進位數字；進位轉換應保留數位本身的數值。零位數包括中間及末尾的0，但不包含任何額外填補。",
      "en": "Represent n in base 3. Print each digit as a decimal integer, not alphabetic hex symbols.\n\nDigits are 0..2; report length, sum, zero count, max digit, followed by most-significant to least-significant digits.\n\nZero has one digit0. No leading zero otherwise; print individual digit values, not concatenated decimal digits."
    },
    "variables": {
      "zh": "n十進位數值，b=3，d_i從右第i位，K為位數、S數位和、Z零數位數、M最大數位。",
      "en": "n decimal value,b=3; d_i right-indexed digit; K,S,Z,M."
    },
    "definition": {
      "zh": "n=Σ_{i=0..K−1}d_i×3^i；0≤d_i<3。d_i=⌊n/3^i⌋ mod3。S=Σd_i，Z=Σ[d_i=0]，M=max(d_i)。",
      "en": "n=sum(d_i*3^i), d_i=floor(n/3^i) mod3; S=sum digits,Z=zeros,M=max."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤1000000000。",
      "en": "One integer n 0..1000000000."
    },
    "output": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "outputFields": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "sampleExplanation": {
      "zh": "範例一：n=13 在3進位共有3位，依序為1、1、1，數位和3。",
      "en": "Example 1: Base 3 digits 1 1 1, length 3."
    },
    "hint": {
      "zh": "用陣列暫存取餘得到的數位，再反向輸出。",
      "en": "Store remainder digits and print in reverse."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\ndigits[32]:Int = []\ncount = 0\ns = 0\nzeros = 0\nlargest = 0\nx = n\nwhile true\n    d = x % 3\n    digits[count] = d\n    count += 1\n    s += d\n    if d == 0\n        zeros += 1\n    if d > largest\n        largest = d\n    x = (x - d) / 3\n    if x == 0\n        break\nsay count\nsay s\nsay zeros\nsay largest\ni = count - 1\nwhile i >= 0\n    say digits[i]\n    i -= 1",
    "cases": [
      {
        "input": "13",
        "output": "3\n3\n0\n1\n1\n1\n1"
      },
      {
        "input": "0",
        "output": "1\n0\n1\n0\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n0\n1\n1"
      },
      {
        "input": "2",
        "output": "1\n2\n0\n2\n2"
      },
      {
        "input": "3",
        "output": "2\n1\n1\n1\n1\n0"
      },
      {
        "input": "4",
        "output": "2\n2\n0\n1\n1\n1"
      },
      {
        "input": "9",
        "output": "3\n1\n2\n1\n1\n0\n0"
      },
      {
        "input": "1000000000",
        "output": "19\n14\n10\n2\n2\n1\n2\n0\n2\n0\n0\n2\n0\n0\n0\n2\n1\n0\n1\n0\n0\n0\n1"
      },
      {
        "input": "8273446",
        "output": "15\n12\n7\n2\n1\n2\n0\n1\n2\n0\n1\n0\n0\n0\n0\n0\n2\n2\n1"
      },
      {
        "input": "3132274",
        "output": "14\n12\n6\n2\n1\n2\n2\n2\n0\n0\n1\n0\n2\n0\n0\n0\n1\n1"
      },
      {
        "input": "14540160",
        "output": "16\n8\n9\n2\n1\n0\n0\n0\n1\n0\n0\n2\n0\n1\n1\n0\n0\n1\n1\n0"
      },
      {
        "input": "5539889",
        "output": "15\n13\n6\n2\n1\n0\n1\n1\n0\n2\n1\n1\n0\n0\n2\n2\n0\n0\n2"
      },
      {
        "input": "9723502",
        "output": "15\n10\n9\n2\n2\n0\n0\n0\n2\n2\n0\n0\n0\n0\n1\n0\n2\n0\n1"
      },
      {
        "input": "3337809",
        "output": "14\n15\n4\n2\n2\n0\n0\n2\n1\n1\n2\n0\n1\n2\n1\n1\n2\n0"
      },
      {
        "input": "12347568",
        "output": "15\n14\n7\n2\n2\n1\n2\n0\n2\n0\n0\n2\n2\n2\n0\n0\n1\n0\n0"
      },
      {
        "input": "13153690",
        "output": "15\n16\n5\n2\n2\n2\n0\n2\n0\n2\n0\n2\n1\n1\n1\n0\n2\n0\n1"
      },
      {
        "input": "13887579",
        "output": "15\n15\n5\n2\n2\n2\n2\n0\n1\n0\n1\n2\n0\n0\n1\n1\n2\n1\n0"
      },
      {
        "input": "9143829",
        "output": "15\n19\n3\n2\n1\n2\n2\n0\n1\n2\n1\n1\n2\n2\n2\n2\n1\n0\n0"
      },
      {
        "input": "13571320",
        "output": "15\n16\n2\n2\n2\n2\n1\n1\n1\n2\n1\n1\n1\n1\n0\n0\n1\n1\n1"
      },
      {
        "input": "5706929",
        "output": "15\n17\n4\n2\n1\n0\n1\n2\n0\n1\n2\n2\n1\n1\n0\n2\n2\n0\n2"
      },
      {
        "input": "3646882",
        "output": "14\n16\n4\n2\n2\n0\n2\n1\n2\n0\n2\n1\n1\n2\n0\n2\n0\n1"
      },
      {
        "input": "15173857",
        "output": "16\n17\n4\n2\n1\n0\n0\n1\n1\n1\n2\n2\n2\n0\n1\n2\n1\n2\n0\n1"
      },
      {
        "input": "8501802",
        "output": "15\n20\n3\n2\n1\n2\n0\n2\n2\n2\n2\n2\n1\n0\n2\n1\n1\n2\n0"
      },
      {
        "input": "2888506",
        "output": "14\n16\n4\n2\n1\n2\n1\n0\n2\n2\n0\n2\n0\n2\n1\n2\n0\n1"
      },
      {
        "input": "14762293",
        "output": "16\n9\n9\n2\n1\n0\n0\n0\n2\n1\n0\n0\n0\n0\n0\n0\n1\n1\n2\n1"
      },
      {
        "input": "15588633",
        "output": "16\n19\n5\n2\n1\n0\n0\n2\n0\n2\n2\n2\n2\n2\n1\n2\n0\n2\n1\n0"
      },
      {
        "input": "14541660",
        "output": "16\n8\n10\n2\n1\n0\n0\n0\n1\n0\n0\n2\n1\n0\n1\n0\n2\n0\n0\n0"
      },
      {
        "input": "2210106",
        "output": "14\n12\n5\n2\n1\n1\n0\n1\n1\n0\n2\n1\n2\n0\n0\n2\n1\n0"
      },
      {
        "input": "7912266",
        "output": "15\n22\n2\n2\n1\n1\n2\n2\n1\n2\n2\n2\n2\n1\n2\n0\n2\n2\n0"
      },
      {
        "input": "5193057",
        "output": "15\n15\n4\n2\n1\n0\n0\n2\n0\n2\n2\n1\n1\n1\n1\n2\n1\n1\n0"
      },
      {
        "input": "4088545",
        "output": "14\n15\n4\n2\n2\n1\n2\n0\n0\n2\n0\n1\n1\n0\n2\n1\n2\n1"
      },
      {
        "input": "14036212",
        "output": "15\n14\n6\n2\n2\n2\n2\n1\n0\n2\n0\n1\n0\n0\n0\n1\n2\n0\n1"
      },
      {
        "input": "15277397",
        "output": "16\n17\n4\n2\n1\n0\n0\n1\n2\n0\n2\n0\n1\n1\n1\n2\n2\n1\n1\n2"
      },
      {
        "input": "1268894",
        "output": "13\n12\n4\n2\n2\n1\n0\n1\n1\n1\n0\n1\n2\n1\n0\n0\n2"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "array"
    ],
    "batch": 20261209
  },
  {
    "id": "case-radix-report-3",
    "topic": "radix-report",
    "category": "numbers",
    "level": 3,
    "title": {
      "zh": "四種材質色碼",
      "en": "Quaternary palette code"
    },
    "description": {
      "zh": "設備以十進位整數 n 傳入色碼，但內部以 4 進位儲存。你需要將數值轉為這種進位制的數位序列，並產生統計報表。每個數位以十進位整數輸出，因此若進位數大於10，數位10至15仍分別輸出整數10至15，不使用英文字母。\n\n在 4 進位下，每個數位範圍0至3，由最右端第0位起，權重依序為1、4、4²等。轉換後須先報告位數、各位數字總和、值為0的數位個數、最大數位，接著從最高位到最低位逐行輸出全部數位。輸出順序必須與一般閱讀整數的方向一致，而非取餘數時產生的順序。\n\nn=0 的表示恰有一個數位0，位數1、數位和0、零個數1、最大值0。其他 n 不允許添加前導0。因為輸出每個數位獨占一行，不能將它們直接拼接成十進位數字；進位轉換應保留數位本身的數值。零位數包括中間及末尾的0，但不包含任何額外填補。",
      "en": "Represent n in base 4. Print each digit as a decimal integer, not alphabetic hex symbols.\n\nDigits are 0..3; report length, sum, zero count, max digit, followed by most-significant to least-significant digits.\n\nZero has one digit0. No leading zero otherwise; print individual digit values, not concatenated decimal digits."
    },
    "variables": {
      "zh": "n十進位數值，b=4，d_i從右第i位，K為位數、S數位和、Z零數位數、M最大數位。",
      "en": "n decimal value,b=4; d_i right-indexed digit; K,S,Z,M."
    },
    "definition": {
      "zh": "n=Σ_{i=0..K−1}d_i×4^i；0≤d_i<4。d_i=⌊n/4^i⌋ mod4。S=Σd_i，Z=Σ[d_i=0]，M=max(d_i)。",
      "en": "n=sum(d_i*4^i), d_i=floor(n/4^i) mod4; S=sum digits,Z=zeros,M=max."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤1000000000。",
      "en": "One integer n 0..1000000000."
    },
    "output": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "outputFields": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "sampleExplanation": {
      "zh": "範例一：n=21 在4進位共有3位，依序為1、1、1，數位和3。",
      "en": "Example 1: Base 4 digits 1 1 1, length 3."
    },
    "hint": {
      "zh": "用陣列暫存取餘得到的數位，再反向輸出。",
      "en": "Store remainder digits and print in reverse."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\ndigits[32]:Int = []\ncount = 0\ns = 0\nzeros = 0\nlargest = 0\nx = n\nwhile true\n    d = x % 4\n    digits[count] = d\n    count += 1\n    s += d\n    if d == 0\n        zeros += 1\n    if d > largest\n        largest = d\n    x = (x - d) / 4\n    if x == 0\n        break\nsay count\nsay s\nsay zeros\nsay largest\ni = count - 1\nwhile i >= 0\n    say digits[i]\n    i -= 1",
    "cases": [
      {
        "input": "21",
        "output": "3\n3\n0\n1\n1\n1\n1"
      },
      {
        "input": "0",
        "output": "1\n0\n1\n0\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n0\n1\n1"
      },
      {
        "input": "3",
        "output": "1\n3\n0\n3\n3"
      },
      {
        "input": "4",
        "output": "2\n1\n1\n1\n1\n0"
      },
      {
        "input": "5",
        "output": "2\n2\n0\n1\n1\n1"
      },
      {
        "input": "16",
        "output": "3\n1\n2\n1\n1\n0\n0"
      },
      {
        "input": "1000000000",
        "output": "15\n22\n5\n3\n3\n2\n3\n2\n1\n2\n2\n3\n0\n2\n2\n0\n0\n0\n0"
      },
      {
        "input": "9578061",
        "output": "12\n15\n3\n3\n2\n1\n0\n2\n0\n2\n1\n2\n1\n0\n3\n1"
      },
      {
        "input": "8943340",
        "output": "12\n19\n3\n3\n2\n0\n2\n0\n1\n3\n1\n2\n3\n2\n3\n0"
      },
      {
        "input": "11431432",
        "output": "12\n19\n3\n3\n2\n2\n3\n2\n1\n2\n3\n2\n0\n0\n2\n0"
      },
      {
        "input": "12995059",
        "output": "12\n19\n3\n3\n3\n0\n1\n2\n1\n0\n2\n1\n3\n3\n0\n3"
      },
      {
        "input": "8538741",
        "output": "12\n15\n3\n3\n2\n0\n0\n2\n1\n0\n2\n2\n1\n3\n1\n1"
      },
      {
        "input": "16745959",
        "output": "12\n25\n1\n3\n3\n3\n3\n3\n2\n0\n1\n1\n3\n2\n1\n3"
      },
      {
        "input": "2680153",
        "output": "11\n16\n1\n3\n2\n2\n0\n3\n2\n1\n1\n1\n1\n2\n1"
      },
      {
        "input": "6952132",
        "output": "12\n13\n4\n3\n1\n2\n2\n2\n0\n1\n1\n0\n3\n0\n1\n0"
      },
      {
        "input": "1011564",
        "output": "10\n21\n1\n3\n3\n3\n1\n2\n3\n3\n1\n2\n3\n0"
      },
      {
        "input": "16741096",
        "output": "12\n25\n2\n3\n3\n3\n3\n3\n1\n3\n0\n2\n3\n2\n2\n0"
      },
      {
        "input": "11100283",
        "output": "12\n19\n2\n3\n2\n2\n2\n1\n1\n2\n0\n0\n1\n3\n2\n3"
      },
      {
        "input": "5288117",
        "output": "12\n14\n4\n3\n1\n1\n0\n0\n2\n3\n0\n0\n2\n3\n1\n1"
      },
      {
        "input": "8014982",
        "output": "12\n17\n3\n3\n1\n3\n2\n2\n1\n0\n3\n0\n2\n0\n1\n2"
      },
      {
        "input": "1115443",
        "output": "11\n10\n5\n3\n1\n0\n1\n0\n0\n1\n1\n0\n3\n0\n3"
      },
      {
        "input": "2823650",
        "output": "11\n17\n2\n3\n2\n2\n3\n0\n1\n1\n1\n3\n2\n0\n2"
      },
      {
        "input": "4331947",
        "output": "12\n16\n3\n3\n1\n0\n0\n2\n0\n1\n2\n1\n2\n2\n2\n3"
      },
      {
        "input": "9143383",
        "output": "12\n16\n3\n3\n2\n0\n2\n3\n2\n0\n1\n0\n1\n1\n1\n3"
      },
      {
        "input": "10450508",
        "output": "12\n20\n2\n3\n2\n1\n3\n3\n1\n3\n1\n2\n1\n0\n3\n0"
      },
      {
        "input": "15632706",
        "output": "12\n18\n3\n3\n3\n2\n3\n2\n2\n0\n2\n1\n1\n0\n0\n2"
      },
      {
        "input": "9615305",
        "output": "12\n20\n2\n3\n2\n1\n0\n2\n2\n3\n1\n3\n3\n0\n2\n1"
      },
      {
        "input": "9353396",
        "output": "12\n20\n3\n3\n2\n0\n3\n2\n2\n3\n2\n0\n2\n3\n1\n0"
      },
      {
        "input": "11564535",
        "output": "12\n21\n2\n3\n2\n3\n0\n0\n1\n3\n1\n1\n3\n3\n1\n3"
      },
      {
        "input": "6930320",
        "output": "12\n20\n2\n3\n1\n2\n2\n1\n2\n3\n3\n3\n2\n1\n0\n0"
      },
      {
        "input": "918387",
        "output": "10\n15\n4\n3\n3\n2\n0\n0\n0\n3\n1\n3\n0\n3"
      },
      {
        "input": "9756336",
        "output": "12\n18\n3\n3\n2\n1\n1\n0\n3\n1\n3\n2\n2\n3\n0\n0"
      },
      {
        "input": "12217913",
        "output": "12\n23\n1\n3\n2\n3\n2\n2\n1\n2\n3\n2\n0\n3\n2\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "array"
    ],
    "batch": 20261209
  },
  {
    "id": "case-radix-report-4",
    "topic": "radix-report",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "八進位設備識別",
      "en": "Octal device identifier"
    },
    "description": {
      "zh": "設備以十進位整數 n 傳入設備識別碼，但內部以 8 進位儲存。你需要將數值轉為這種進位制的數位序列，並產生統計報表。每個數位以十進位整數輸出，因此若進位數大於10，數位10至15仍分別輸出整數10至15，不使用英文字母。\n\n在 8 進位下，每個數位範圍0至7，由最右端第0位起，權重依序為1、8、8²等。轉換後須先報告位數、各位數字總和、值為0的數位個數、最大數位，接著從最高位到最低位逐行輸出全部數位。輸出順序必須與一般閱讀整數的方向一致，而非取餘數時產生的順序。\n\nn=0 的表示恰有一個數位0，位數1、數位和0、零個數1、最大值0。其他 n 不允許添加前導0。因為輸出每個數位獨占一行，不能將它們直接拼接成十進位數字；進位轉換應保留數位本身的數值。零位數包括中間及末尾的0，但不包含任何額外填補。",
      "en": "Represent n in base 8. Print each digit as a decimal integer, not alphabetic hex symbols.\n\nDigits are 0..7; report length, sum, zero count, max digit, followed by most-significant to least-significant digits.\n\nZero has one digit0. No leading zero otherwise; print individual digit values, not concatenated decimal digits."
    },
    "variables": {
      "zh": "n十進位數值，b=8，d_i從右第i位，K為位數、S數位和、Z零數位數、M最大數位。",
      "en": "n decimal value,b=8; d_i right-indexed digit; K,S,Z,M."
    },
    "definition": {
      "zh": "n=Σ_{i=0..K−1}d_i×8^i；0≤d_i<8。d_i=⌊n/8^i⌋ mod8。S=Σd_i，Z=Σ[d_i=0]，M=max(d_i)。",
      "en": "n=sum(d_i*8^i), d_i=floor(n/8^i) mod8; S=sum digits,Z=zeros,M=max."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤1000000000。",
      "en": "One integer n 0..1000000000."
    },
    "output": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "outputFields": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "sampleExplanation": {
      "zh": "範例一：n=73 在8進位共有3位，依序為1、1、1，數位和3。",
      "en": "Example 1: Base 8 digits 1 1 1, length 3."
    },
    "hint": {
      "zh": "用陣列暫存取餘得到的數位，再反向輸出。",
      "en": "Store remainder digits and print in reverse."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\ndigits[32]:Int = []\ncount = 0\ns = 0\nzeros = 0\nlargest = 0\nx = n\nwhile true\n    d = x % 8\n    digits[count] = d\n    count += 1\n    s += d\n    if d == 0\n        zeros += 1\n    if d > largest\n        largest = d\n    x = (x - d) / 8\n    if x == 0\n        break\nsay count\nsay s\nsay zeros\nsay largest\ni = count - 1\nwhile i >= 0\n    say digits[i]\n    i -= 1",
    "cases": [
      {
        "input": "73",
        "output": "3\n3\n0\n1\n1\n1\n1"
      },
      {
        "input": "0",
        "output": "1\n0\n1\n0\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n0\n1\n1"
      },
      {
        "input": "7",
        "output": "1\n7\n0\n7\n7"
      },
      {
        "input": "8",
        "output": "2\n1\n1\n1\n1\n0"
      },
      {
        "input": "9",
        "output": "2\n2\n0\n1\n1\n1"
      },
      {
        "input": "64",
        "output": "3\n1\n2\n1\n1\n0\n0"
      },
      {
        "input": "1000000000",
        "output": "10\n34\n3\n7\n7\n3\n4\n6\n5\n4\n5\n0\n0\n0"
      },
      {
        "input": "4305663",
        "output": "8\n26\n1\n7\n2\n0\n3\n3\n1\n3\n7\n7"
      },
      {
        "input": "14248269",
        "output": "8\n35\n0\n6\n6\n6\n2\n6\n4\n5\n1\n5"
      },
      {
        "input": "13750943",
        "output": "8\n31\n0\n7\n6\n4\n3\n5\n1\n2\n3\n7"
      },
      {
        "input": "6096725",
        "output": "8\n26\n1\n7\n2\n7\n2\n0\n3\n5\n2\n5"
      },
      {
        "input": "4261635",
        "output": "8\n14\n3\n4\n2\n0\n2\n0\n3\n4\n0\n3"
      },
      {
        "input": "11759164",
        "output": "8\n39\n1\n7\n5\n4\n6\n6\n7\n0\n7\n4"
      },
      {
        "input": "2698261",
        "output": "8\n20\n1\n6\n1\n2\n2\n2\n6\n0\n2\n5"
      },
      {
        "input": "16772047",
        "output": "8\n47\n0\n7\n7\n7\n7\n6\n5\n7\n1\n7"
      },
      {
        "input": "8387665",
        "output": "8\n34\n0\n7\n3\n7\n7\n7\n6\n1\n2\n1"
      },
      {
        "input": "3347299",
        "output": "8\n25\n0\n6\n1\n4\n6\n1\n1\n5\n4\n3"
      },
      {
        "input": "4084199",
        "output": "8\n35\n1\n7\n1\n7\n4\n5\n0\n7\n4\n7"
      },
      {
        "input": "10210412",
        "output": "8\n37\n0\n7\n4\n6\n7\n4\n6\n1\n5\n4"
      },
      {
        "input": "3253467",
        "output": "8\n21\n0\n4\n1\n4\n3\n2\n2\n3\n3\n3"
      },
      {
        "input": "15432230",
        "output": "8\n37\n1\n7\n7\n2\n6\n7\n5\n0\n4\n6"
      },
      {
        "input": "10210855",
        "output": "8\n39\n1\n7\n4\n6\n7\n4\n7\n0\n4\n7"
      },
      {
        "input": "3253295",
        "output": "8\n24\n1\n7\n1\n4\n3\n2\n2\n0\n5\n7"
      },
      {
        "input": "13260759",
        "output": "8\n36\n0\n7\n6\n2\n4\n5\n3\n7\n2\n7"
      },
      {
        "input": "9947177",
        "output": "8\n30\n1\n7\n4\n5\n7\n4\n4\n0\n5\n1"
      },
      {
        "input": "12968492",
        "output": "8\n26\n1\n6\n6\n1\n3\n6\n1\n0\n5\n4"
      },
      {
        "input": "11811932",
        "output": "8\n27\n1\n6\n5\n5\n0\n3\n6\n1\n3\n4"
      },
      {
        "input": "7562681",
        "output": "8\n35\n0\n7\n3\n4\n6\n6\n2\n6\n7\n1"
      },
      {
        "input": "11750225",
        "output": "8\n32\n0\n6\n5\n4\n6\n4\n5\n5\n2\n1"
      },
      {
        "input": "5003911",
        "output": "8\n24\n2\n7\n2\n3\n0\n5\n5\n2\n0\n7"
      },
      {
        "input": "6811767",
        "output": "8\n32\n1\n7\n3\n1\n7\n7\n0\n1\n6\n7"
      },
      {
        "input": "3123",
        "output": "4\n15\n1\n6\n6\n0\n6\n3"
      },
      {
        "input": "2219457",
        "output": "8\n23\n2\n7\n1\n0\n3\n5\n6\n7\n0\n1"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "array"
    ],
    "batch": 20261209
  },
  {
    "id": "case-radix-report-5",
    "topic": "radix-report",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "十六進位記憶體位址",
      "en": "Hexadecimal address digits"
    },
    "description": {
      "zh": "設備以十進位整數 n 傳入記憶體位址，但內部以 16 進位儲存。你需要將數值轉為這種進位制的數位序列，並產生統計報表。每個數位以十進位整數輸出，因此若進位數大於10，數位10至15仍分別輸出整數10至15，不使用英文字母。\n\n在 16 進位下，每個數位範圍0至15，由最右端第0位起，權重依序為1、16、16²等。轉換後須先報告位數、各位數字總和、值為0的數位個數、最大數位，接著從最高位到最低位逐行輸出全部數位。輸出順序必須與一般閱讀整數的方向一致，而非取餘數時產生的順序。\n\nn=0 的表示恰有一個數位0，位數1、數位和0、零個數1、最大值0。其他 n 不允許添加前導0。因為輸出每個數位獨占一行，不能將它們直接拼接成十進位數字；進位轉換應保留數位本身的數值。零位數包括中間及末尾的0，但不包含任何額外填補。",
      "en": "Represent n in base 16. Print each digit as a decimal integer, not alphabetic hex symbols.\n\nDigits are 0..15; report length, sum, zero count, max digit, followed by most-significant to least-significant digits.\n\nZero has one digit0. No leading zero otherwise; print individual digit values, not concatenated decimal digits."
    },
    "variables": {
      "zh": "n十進位數值，b=16，d_i從右第i位，K為位數、S數位和、Z零數位數、M最大數位。",
      "en": "n decimal value,b=16; d_i right-indexed digit; K,S,Z,M."
    },
    "definition": {
      "zh": "n=Σ_{i=0..K−1}d_i×16^i；0≤d_i<16。d_i=⌊n/16^i⌋ mod16。S=Σd_i，Z=Σ[d_i=0]，M=max(d_i)。",
      "en": "n=sum(d_i*16^i), d_i=floor(n/16^i) mod16; S=sum digits,Z=zeros,M=max."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤1000000000。",
      "en": "One integer n 0..1000000000."
    },
    "output": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "outputFields": {
      "zh": "前四行 K、S、Z、M，接著 K 行，依最高位至最低位輸出 d_(K−1) 到 d_0。",
      "en": "First K,S,Z,M; then K lines of digits from high to low."
    },
    "sampleExplanation": {
      "zh": "範例一：n=273 在16進位共有3位，依序為1、1、1，數位和3。",
      "en": "Example 1: Base 16 digits 1 1 1, length 3."
    },
    "hint": {
      "zh": "用陣列暫存取餘得到的數位，再反向輸出。",
      "en": "Store remainder digits and print in reverse."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\ndigits[32]:Int = []\ncount = 0\ns = 0\nzeros = 0\nlargest = 0\nx = n\nwhile true\n    d = x % 16\n    digits[count] = d\n    count += 1\n    s += d\n    if d == 0\n        zeros += 1\n    if d > largest\n        largest = d\n    x = (x - d) / 16\n    if x == 0\n        break\nsay count\nsay s\nsay zeros\nsay largest\ni = count - 1\nwhile i >= 0\n    say digits[i]\n    i -= 1",
    "cases": [
      {
        "input": "273",
        "output": "3\n3\n0\n1\n1\n1\n1"
      },
      {
        "input": "0",
        "output": "1\n0\n1\n0\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n0\n1\n1"
      },
      {
        "input": "15",
        "output": "1\n15\n0\n15\n15"
      },
      {
        "input": "16",
        "output": "2\n1\n1\n1\n1\n0"
      },
      {
        "input": "17",
        "output": "2\n2\n0\n1\n1\n1"
      },
      {
        "input": "256",
        "output": "3\n1\n2\n1\n1\n0\n0"
      },
      {
        "input": "1000000000",
        "output": "8\n55\n2\n12\n3\n11\n9\n10\n12\n10\n0\n0"
      },
      {
        "input": "3121933",
        "output": "6\n43\n1\n15\n2\n15\n10\n3\n0\n13"
      },
      {
        "input": "16560709",
        "output": "6\n49\n0\n15\n15\n12\n11\n2\n4\n5"
      },
      {
        "input": "14133819",
        "output": "6\n54\n0\n13\n13\n7\n10\n10\n3\n11"
      },
      {
        "input": "13404637",
        "output": "6\n67\n0\n13\n12\n12\n8\n9\n13\n13"
      },
      {
        "input": "2955987",
        "output": "6\n42\n0\n13\n2\n13\n1\n10\n13\n3"
      },
      {
        "input": "15093192",
        "output": "6\n57\n0\n14\n14\n6\n4\n13\n12\n8"
      },
      {
        "input": "8991748",
        "output": "6\n28\n1\n9\n8\n9\n3\n4\n0\n4"
      },
      {
        "input": "5664329",
        "output": "6\n44\n0\n14\n5\n6\n6\n14\n4\n9"
      },
      {
        "input": "13019180",
        "output": "6\n50\n0\n12\n12\n6\n10\n8\n2\n12"
      },
      {
        "input": "11988294",
        "output": "6\n54\n0\n14\n11\n6\n14\n13\n4\n6"
      },
      {
        "input": "16508674",
        "output": "6\n49\n1\n15\n15\n11\n14\n7\n0\n2"
      },
      {
        "input": "5104106",
        "output": "6\n56\n0\n14\n4\n13\n14\n1\n14\n10"
      },
      {
        "input": "1674413",
        "output": "6\n53\n0\n13\n1\n9\n8\n12\n10\n13"
      },
      {
        "input": "8379715",
        "output": "6\n55\n0\n15\n7\n15\n13\n13\n4\n3"
      },
      {
        "input": "7421417",
        "output": "6\n47\n0\n14\n7\n1\n3\n13\n14\n9"
      },
      {
        "input": "8247267",
        "output": "6\n57\n0\n14\n7\n13\n13\n7\n14\n3"
      },
      {
        "input": "14186792",
        "output": "6\n47\n0\n13\n13\n8\n7\n9\n2\n8"
      },
      {
        "input": "8163457",
        "output": "6\n37\n1\n12\n7\n12\n9\n0\n8\n1"
      },
      {
        "input": "13378734",
        "output": "6\n54\n0\n14\n12\n12\n2\n4\n10\n14"
      },
      {
        "input": "4424600",
        "output": "6\n35\n0\n9\n4\n3\n8\n3\n9\n8"
      },
      {
        "input": "16572851",
        "output": "6\n56\n0\n15\n15\n12\n14\n1\n11\n3"
      },
      {
        "input": "9167878",
        "output": "6\n43\n1\n14\n8\n11\n14\n4\n0\n6"
      },
      {
        "input": "13724804",
        "output": "6\n44\n0\n13\n13\n1\n6\n12\n8\n4"
      },
      {
        "input": "801965",
        "output": "5\n50\n0\n13\n12\n3\n12\n10\n13"
      },
      {
        "input": "233889",
        "output": "5\n24\n0\n10\n3\n9\n1\n10\n1"
      },
      {
        "input": "3908373",
        "output": "6\n33\n0\n11\n3\n11\n10\n3\n1\n5"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "array"
    ],
    "batch": 20261209
  },
  {
    "id": "case-bitset-compare-1",
    "topic": "bitset-compare",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "LED 燈號狀態差異",
      "en": "LED state differences"
    },
    "description": {
      "zh": "控制系統有 8 個LED燈號，每一項只有開啟或關閉兩個狀態。為了節省儲存空間，將全部狀態編成一個整數遮罩：第 i 項開啟時二進位第 i 位為1，關閉為0，編號從0開始。兩筆遮罩 A、B 表示兩次獨立快照，請比較其集合差異。\n\n求A與B各自開啟數、交集遮罩（兩次都開啟）、聯集遮罩（至少一次開啟）、互斥遮罩（恰好一次開啟）、改變狀態的項目數，以及由開變關、由關變開的項目數。遮罩本身輸出十進位整數，數量輸出普通整數。可以使用二進位運算或逐位取餘數；不指定語言的位元運算符號。\n\nA=B 時互斥遮罩及兩種切換數皆0；全部關閉時遮罩0；全部開啟時遮罩 255。只比較固定 8 位，不考慮更高位。改變數必須等於兩種切換數相加，聯集與交集不是單純的 A+B 或 A×B。此題不將遮罩值大小視為開啟項目數量大小。",
      "en": "There are 8 binary items, indexed 0..7, bit i encodes item i. Compare snapshots A and B.\n\nReport popcounts A/B, intersection, union, xor masks, number of changed bits, on-to-off count and off-to-on count. Masks printed decimal.\n\nEqual masks give zero differences. Valid masks 0..255. Change count equals on-to-off plus off-to-on. Mask magnitude is not a population count."
    },
    "variables": {
      "zh": "A,B兩遮罩；a_i,b_i∈{0,1}為對應位；I交集、U聯集、X互斥；C改變數、F關閉數、T開啟數。",
      "en": "A,B masks;a_i,b_i bits; I,U,X masks; C,F,T transition counts."
    },
    "definition": {
      "zh": "a_i=⌊A/2^i⌋ mod2，b_i同理。I=Σ2^i[a_i=b_i=1]；U=Σ2^i[a_i+b_i≥1]；X=Σ2^i[a_i≠b_i]；C=Σ[a_i≠b_i]，F=Σ[a_i=1,b_i=0]，T=Σ[a_i=0,b_i=1]。",
      "en": "I=sum(2^i*[both]),U=sum(2^i*[either]),X=sum(2^i*[different]); C,F,T are respective counts."
    },
    "input": {
      "zh": "兩個整數 A B，0≤A,B≤255。",
      "en": "A B integers 0..255."
    },
    "output": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "outputFields": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "sampleExplanation": {
      "zh": "範例一：遮罩5與6的交集4、聯集7、互斥3，共2項改變。",
      "en": "Example 1: Intersection 4, union 7, changed 2."
    },
    "hint": {
      "zh": "每一位分別判斷，用2的次方重建遮罩。",
      "en": "Test each bit independently and rebuild masks."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nca = 0\ncb = 0\nintersection = 0\nunion_value = 0\ndifference = 0\nchanges = 0\noff_count = 0\non_count = 0\nweight = 1\nrepeat 8\n    x = a % 2\n    y = b % 2\n    ca += x\n    cb += y\n    if x == 1 and y == 1\n        intersection += weight\n    if x + y >= 1\n        union_value += weight\n    if x != y\n        difference += weight\n        changes += 1\n        if x == 1\n            off_count += 1\n        else\n            on_count += 1\n    a = (a - x) / 2\n    b = (b - y) / 2\n    weight *= 2\nsay ca\nsay cb\nsay intersection\nsay union_value\nsay difference\nsay changes\nsay off_count\nsay on_count",
    "cases": [
      {
        "input": "5 6",
        "output": "2\n2\n4\n7\n3\n2\n1\n1"
      },
      {
        "input": "0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "255 0",
        "output": "8\n0\n0\n255\n255\n8\n8\n0"
      },
      {
        "input": "0 255",
        "output": "0\n8\n0\n255\n255\n8\n0\n8"
      },
      {
        "input": "255 255",
        "output": "8\n8\n255\n255\n0\n0\n0\n0"
      },
      {
        "input": "1 2",
        "output": "1\n1\n0\n3\n3\n2\n1\n1"
      },
      {
        "input": "223 7",
        "output": "7\n3\n7\n223\n216\n4\n4\n0"
      },
      {
        "input": "135 50",
        "output": "4\n3\n2\n183\n181\n5\n3\n2"
      },
      {
        "input": "116 201",
        "output": "4\n4\n64\n253\n189\n6\n3\n3"
      },
      {
        "input": "55 34",
        "output": "5\n2\n34\n55\n21\n3\n3\n0"
      },
      {
        "input": "53 87",
        "output": "4\n5\n21\n119\n98\n3\n1\n2"
      },
      {
        "input": "199 231",
        "output": "5\n6\n199\n231\n32\n1\n0\n1"
      },
      {
        "input": "88 85",
        "output": "3\n4\n80\n93\n13\n3\n1\n2"
      },
      {
        "input": "138 199",
        "output": "3\n5\n130\n207\n77\n4\n1\n3"
      },
      {
        "input": "81 168",
        "output": "3\n3\n0\n249\n249\n6\n3\n3"
      },
      {
        "input": "20 70",
        "output": "2\n3\n4\n86\n82\n3\n1\n2"
      },
      {
        "input": "210 115",
        "output": "4\n5\n82\n243\n161\n3\n1\n2"
      },
      {
        "input": "58 38",
        "output": "4\n3\n34\n62\n28\n3\n2\n1"
      },
      {
        "input": "209 26",
        "output": "4\n3\n16\n219\n203\n5\n3\n2"
      },
      {
        "input": "15 109",
        "output": "4\n5\n13\n111\n98\n3\n1\n2"
      },
      {
        "input": "129 65",
        "output": "2\n2\n1\n193\n192\n2\n1\n1"
      },
      {
        "input": "231 94",
        "output": "6\n5\n70\n255\n185\n5\n3\n2"
      },
      {
        "input": "86 205",
        "output": "4\n5\n68\n223\n155\n5\n2\n3"
      },
      {
        "input": "86 125",
        "output": "4\n6\n84\n127\n43\n4\n1\n3"
      },
      {
        "input": "4 225",
        "output": "1\n4\n0\n229\n229\n5\n1\n4"
      },
      {
        "input": "49 143",
        "output": "3\n5\n1\n191\n190\n6\n2\n4"
      },
      {
        "input": "128 225",
        "output": "1\n4\n128\n225\n97\n3\n0\n3"
      },
      {
        "input": "139 151",
        "output": "4\n5\n131\n159\n28\n3\n1\n2"
      },
      {
        "input": "253 114",
        "output": "7\n4\n112\n255\n143\n5\n4\n1"
      },
      {
        "input": "184 217",
        "output": "4\n5\n152\n249\n97\n3\n1\n2"
      },
      {
        "input": "239 118",
        "output": "7\n5\n102\n255\n153\n4\n3\n1"
      },
      {
        "input": "76 217",
        "output": "3\n5\n72\n221\n149\n4\n1\n3"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "5",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-bitset-compare-2",
    "topic": "bitset-compare",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "機器人感測器啟用集合",
      "en": "Robot sensor mask"
    },
    "description": {
      "zh": "控制系統有 10 個感測器，每一項只有開啟或關閉兩個狀態。為了節省儲存空間，將全部狀態編成一個整數遮罩：第 i 項開啟時二進位第 i 位為1，關閉為0，編號從0開始。兩筆遮罩 A、B 表示兩次獨立快照，請比較其集合差異。\n\n求A與B各自開啟數、交集遮罩（兩次都開啟）、聯集遮罩（至少一次開啟）、互斥遮罩（恰好一次開啟）、改變狀態的項目數，以及由開變關、由關變開的項目數。遮罩本身輸出十進位整數，數量輸出普通整數。可以使用二進位運算或逐位取餘數；不指定語言的位元運算符號。\n\nA=B 時互斥遮罩及兩種切換數皆0；全部關閉時遮罩0；全部開啟時遮罩 1023。只比較固定 10 位，不考慮更高位。改變數必須等於兩種切換數相加，聯集與交集不是單純的 A+B 或 A×B。此題不將遮罩值大小視為開啟項目數量大小。",
      "en": "There are 10 binary items, indexed 0..9, bit i encodes item i. Compare snapshots A and B.\n\nReport popcounts A/B, intersection, union, xor masks, number of changed bits, on-to-off count and off-to-on count. Masks printed decimal.\n\nEqual masks give zero differences. Valid masks 0..1023. Change count equals on-to-off plus off-to-on. Mask magnitude is not a population count."
    },
    "variables": {
      "zh": "A,B兩遮罩；a_i,b_i∈{0,1}為對應位；I交集、U聯集、X互斥；C改變數、F關閉數、T開啟數。",
      "en": "A,B masks;a_i,b_i bits; I,U,X masks; C,F,T transition counts."
    },
    "definition": {
      "zh": "a_i=⌊A/2^i⌋ mod2，b_i同理。I=Σ2^i[a_i=b_i=1]；U=Σ2^i[a_i+b_i≥1]；X=Σ2^i[a_i≠b_i]；C=Σ[a_i≠b_i]，F=Σ[a_i=1,b_i=0]，T=Σ[a_i=0,b_i=1]。",
      "en": "I=sum(2^i*[both]),U=sum(2^i*[either]),X=sum(2^i*[different]); C,F,T are respective counts."
    },
    "input": {
      "zh": "兩個整數 A B，0≤A,B≤1023。",
      "en": "A B integers 0..1023."
    },
    "output": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "outputFields": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "sampleExplanation": {
      "zh": "範例一：遮罩5與6的交集4、聯集7、互斥3，共2項改變。",
      "en": "Example 1: Intersection 4, union 7, changed 2."
    },
    "hint": {
      "zh": "每一位分別判斷，用2的次方重建遮罩。",
      "en": "Test each bit independently and rebuild masks."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nca = 0\ncb = 0\nintersection = 0\nunion_value = 0\ndifference = 0\nchanges = 0\noff_count = 0\non_count = 0\nweight = 1\nrepeat 10\n    x = a % 2\n    y = b % 2\n    ca += x\n    cb += y\n    if x == 1 and y == 1\n        intersection += weight\n    if x + y >= 1\n        union_value += weight\n    if x != y\n        difference += weight\n        changes += 1\n        if x == 1\n            off_count += 1\n        else\n            on_count += 1\n    a = (a - x) / 2\n    b = (b - y) / 2\n    weight *= 2\nsay ca\nsay cb\nsay intersection\nsay union_value\nsay difference\nsay changes\nsay off_count\nsay on_count",
    "cases": [
      {
        "input": "5 6",
        "output": "2\n2\n4\n7\n3\n2\n1\n1"
      },
      {
        "input": "0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "1023 0",
        "output": "10\n0\n0\n1023\n1023\n10\n10\n0"
      },
      {
        "input": "0 1023",
        "output": "0\n10\n0\n1023\n1023\n10\n0\n10"
      },
      {
        "input": "1023 1023",
        "output": "10\n10\n1023\n1023\n0\n0\n0\n0"
      },
      {
        "input": "1 2",
        "output": "1\n1\n0\n3\n3\n2\n1\n1"
      },
      {
        "input": "779 531",
        "output": "5\n4\n515\n795\n280\n3\n2\n1"
      },
      {
        "input": "796 347",
        "output": "5\n6\n280\n863\n583\n5\n2\n3"
      },
      {
        "input": "323 684",
        "output": "4\n5\n0\n1007\n1007\n9\n4\n5"
      },
      {
        "input": "826 868",
        "output": "6\n5\n800\n894\n94\n5\n3\n2"
      },
      {
        "input": "461 230",
        "output": "6\n5\n196\n495\n299\n5\n3\n2"
      },
      {
        "input": "508 823",
        "output": "7\n7\n308\n1023\n715\n6\n3\n3"
      },
      {
        "input": "796 163",
        "output": "5\n4\n0\n959\n959\n9\n5\n4"
      },
      {
        "input": "502 600",
        "output": "7\n4\n80\n1022\n942\n7\n5\n2"
      },
      {
        "input": "229 521",
        "output": "5\n3\n1\n749\n748\n6\n4\n2"
      },
      {
        "input": "250 140",
        "output": "6\n3\n136\n254\n118\n5\n4\n1"
      },
      {
        "input": "27 379",
        "output": "4\n7\n27\n379\n352\n3\n0\n3"
      },
      {
        "input": "30 982",
        "output": "4\n7\n22\n990\n968\n5\n1\n4"
      },
      {
        "input": "754 926",
        "output": "6\n7\n658\n1022\n364\n5\n2\n3"
      },
      {
        "input": "949 122",
        "output": "7\n5\n48\n1023\n975\n8\n5\n3"
      },
      {
        "input": "222 340",
        "output": "6\n4\n84\n478\n394\n4\n3\n1"
      },
      {
        "input": "852 252",
        "output": "5\n6\n84\n1020\n936\n5\n2\n3"
      },
      {
        "input": "659 963",
        "output": "5\n6\n643\n979\n336\n3\n1\n2"
      },
      {
        "input": "461 545",
        "output": "6\n3\n1\n1005\n1004\n7\n5\n2"
      },
      {
        "input": "518 78",
        "output": "3\n4\n6\n590\n584\n3\n1\n2"
      },
      {
        "input": "310 747",
        "output": "5\n7\n34\n1023\n989\n8\n3\n5"
      },
      {
        "input": "618 154",
        "output": "5\n4\n10\n762\n752\n5\n3\n2"
      },
      {
        "input": "738 160",
        "output": "5\n2\n160\n738\n578\n3\n3\n0"
      },
      {
        "input": "51 649",
        "output": "4\n4\n1\n699\n698\n6\n3\n3"
      },
      {
        "input": "869 708",
        "output": "6\n4\n580\n997\n417\n4\n3\n1"
      },
      {
        "input": "278 65",
        "output": "4\n2\n0\n343\n343\n6\n4\n2"
      },
      {
        "input": "660 793",
        "output": "4\n5\n528\n925\n397\n5\n2\n3"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "5",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-bitset-compare-3",
    "topic": "bitset-compare",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "機房伺服器健康旗標",
      "en": "Server health flags"
    },
    "description": {
      "zh": "控制系統有 12 個伺服器，每一項只有開啟或關閉兩個狀態。為了節省儲存空間，將全部狀態編成一個整數遮罩：第 i 項開啟時二進位第 i 位為1，關閉為0，編號從0開始。兩筆遮罩 A、B 表示兩次獨立快照，請比較其集合差異。\n\n求A與B各自開啟數、交集遮罩（兩次都開啟）、聯集遮罩（至少一次開啟）、互斥遮罩（恰好一次開啟）、改變狀態的項目數，以及由開變關、由關變開的項目數。遮罩本身輸出十進位整數，數量輸出普通整數。可以使用二進位運算或逐位取餘數；不指定語言的位元運算符號。\n\nA=B 時互斥遮罩及兩種切換數皆0；全部關閉時遮罩0；全部開啟時遮罩 4095。只比較固定 12 位，不考慮更高位。改變數必須等於兩種切換數相加，聯集與交集不是單純的 A+B 或 A×B。此題不將遮罩值大小視為開啟項目數量大小。",
      "en": "There are 12 binary items, indexed 0..11, bit i encodes item i. Compare snapshots A and B.\n\nReport popcounts A/B, intersection, union, xor masks, number of changed bits, on-to-off count and off-to-on count. Masks printed decimal.\n\nEqual masks give zero differences. Valid masks 0..4095. Change count equals on-to-off plus off-to-on. Mask magnitude is not a population count."
    },
    "variables": {
      "zh": "A,B兩遮罩；a_i,b_i∈{0,1}為對應位；I交集、U聯集、X互斥；C改變數、F關閉數、T開啟數。",
      "en": "A,B masks;a_i,b_i bits; I,U,X masks; C,F,T transition counts."
    },
    "definition": {
      "zh": "a_i=⌊A/2^i⌋ mod2，b_i同理。I=Σ2^i[a_i=b_i=1]；U=Σ2^i[a_i+b_i≥1]；X=Σ2^i[a_i≠b_i]；C=Σ[a_i≠b_i]，F=Σ[a_i=1,b_i=0]，T=Σ[a_i=0,b_i=1]。",
      "en": "I=sum(2^i*[both]),U=sum(2^i*[either]),X=sum(2^i*[different]); C,F,T are respective counts."
    },
    "input": {
      "zh": "兩個整數 A B，0≤A,B≤4095。",
      "en": "A B integers 0..4095."
    },
    "output": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "outputFields": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "sampleExplanation": {
      "zh": "範例一：遮罩5與6的交集4、聯集7、互斥3，共2項改變。",
      "en": "Example 1: Intersection 4, union 7, changed 2."
    },
    "hint": {
      "zh": "每一位分別判斷，用2的次方重建遮罩。",
      "en": "Test each bit independently and rebuild masks."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nca = 0\ncb = 0\nintersection = 0\nunion_value = 0\ndifference = 0\nchanges = 0\noff_count = 0\non_count = 0\nweight = 1\nrepeat 12\n    x = a % 2\n    y = b % 2\n    ca += x\n    cb += y\n    if x == 1 and y == 1\n        intersection += weight\n    if x + y >= 1\n        union_value += weight\n    if x != y\n        difference += weight\n        changes += 1\n        if x == 1\n            off_count += 1\n        else\n            on_count += 1\n    a = (a - x) / 2\n    b = (b - y) / 2\n    weight *= 2\nsay ca\nsay cb\nsay intersection\nsay union_value\nsay difference\nsay changes\nsay off_count\nsay on_count",
    "cases": [
      {
        "input": "5 6",
        "output": "2\n2\n4\n7\n3\n2\n1\n1"
      },
      {
        "input": "0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "4095 0",
        "output": "12\n0\n0\n4095\n4095\n12\n12\n0"
      },
      {
        "input": "0 4095",
        "output": "0\n12\n0\n4095\n4095\n12\n0\n12"
      },
      {
        "input": "4095 4095",
        "output": "12\n12\n4095\n4095\n0\n0\n0\n0"
      },
      {
        "input": "1 2",
        "output": "1\n1\n0\n3\n3\n2\n1\n1"
      },
      {
        "input": "5 1061",
        "output": "2\n4\n5\n1061\n1056\n2\n0\n2"
      },
      {
        "input": "898 1445",
        "output": "4\n6\n384\n1959\n1575\n6\n2\n4"
      },
      {
        "input": "1334 3290",
        "output": "6\n7\n1042\n3582\n2540\n7\n3\n4"
      },
      {
        "input": "2179 2219",
        "output": "4\n6\n2179\n2219\n40\n2\n0\n2"
      },
      {
        "input": "1564 1346",
        "output": "5\n4\n1024\n1886\n862\n7\n4\n3"
      },
      {
        "input": "2859 175",
        "output": "7\n6\n43\n2991\n2948\n5\n3\n2"
      },
      {
        "input": "1388 2179",
        "output": "6\n4\n0\n3567\n3567\n10\n6\n4"
      },
      {
        "input": "1103 2166",
        "output": "6\n6\n70\n3199\n3129\n6\n3\n3"
      },
      {
        "input": "1817 512",
        "output": "6\n1\n512\n1817\n1305\n5\n5\n0"
      },
      {
        "input": "2 1282",
        "output": "1\n3\n2\n1282\n1280\n2\n0\n2"
      },
      {
        "input": "1111 350",
        "output": "6\n6\n86\n1375\n1289\n4\n2\n2"
      },
      {
        "input": "408 2457",
        "output": "4\n6\n408\n2457\n2049\n2\n0\n2"
      },
      {
        "input": "3994 3712",
        "output": "8\n4\n3712\n3994\n282\n4\n4\n0"
      },
      {
        "input": "1957 3007",
        "output": "7\n10\n933\n4031\n3098\n5\n1\n4"
      },
      {
        "input": "2198 3465",
        "output": "5\n6\n2176\n3487\n1311\n7\n3\n4"
      },
      {
        "input": "4094 1846",
        "output": "11\n7\n1846\n4094\n2248\n4\n4\n0"
      },
      {
        "input": "64 736",
        "output": "1\n4\n64\n736\n672\n3\n0\n3"
      },
      {
        "input": "2997 516",
        "output": "8\n2\n516\n2997\n2481\n6\n6\n0"
      },
      {
        "input": "3275 1830",
        "output": "7\n6\n1026\n4079\n3053\n9\n5\n4"
      },
      {
        "input": "801 108",
        "output": "4\n4\n32\n877\n845\n6\n3\n3"
      },
      {
        "input": "3499 2881",
        "output": "8\n5\n2305\n4075\n1770\n7\n5\n2"
      },
      {
        "input": "2515 2290",
        "output": "7\n6\n2258\n2547\n289\n3\n2\n1"
      },
      {
        "input": "3988 3155",
        "output": "7\n6\n3088\n4055\n967\n7\n4\n3"
      },
      {
        "input": "672 2139",
        "output": "3\n6\n0\n2811\n2811\n9\n3\n6"
      },
      {
        "input": "123 1987",
        "output": "6\n7\n67\n2043\n1976\n7\n3\n4"
      },
      {
        "input": "925 1450",
        "output": "7\n6\n392\n1983\n1591\n7\n4\n3"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "5",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-bitset-compare-4",
    "topic": "bitset-compare",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "展覽區門禁權限比較",
      "en": "Access mask comparison"
    },
    "description": {
      "zh": "控制系統有 16 個門禁區域，每一項只有開啟或關閉兩個狀態。為了節省儲存空間，將全部狀態編成一個整數遮罩：第 i 項開啟時二進位第 i 位為1，關閉為0，編號從0開始。兩筆遮罩 A、B 表示兩次獨立快照，請比較其集合差異。\n\n求A與B各自開啟數、交集遮罩（兩次都開啟）、聯集遮罩（至少一次開啟）、互斥遮罩（恰好一次開啟）、改變狀態的項目數，以及由開變關、由關變開的項目數。遮罩本身輸出十進位整數，數量輸出普通整數。可以使用二進位運算或逐位取餘數；不指定語言的位元運算符號。\n\nA=B 時互斥遮罩及兩種切換數皆0；全部關閉時遮罩0；全部開啟時遮罩 65535。只比較固定 16 位，不考慮更高位。改變數必須等於兩種切換數相加，聯集與交集不是單純的 A+B 或 A×B。此題不將遮罩值大小視為開啟項目數量大小。",
      "en": "There are 16 binary items, indexed 0..15, bit i encodes item i. Compare snapshots A and B.\n\nReport popcounts A/B, intersection, union, xor masks, number of changed bits, on-to-off count and off-to-on count. Masks printed decimal.\n\nEqual masks give zero differences. Valid masks 0..65535. Change count equals on-to-off plus off-to-on. Mask magnitude is not a population count."
    },
    "variables": {
      "zh": "A,B兩遮罩；a_i,b_i∈{0,1}為對應位；I交集、U聯集、X互斥；C改變數、F關閉數、T開啟數。",
      "en": "A,B masks;a_i,b_i bits; I,U,X masks; C,F,T transition counts."
    },
    "definition": {
      "zh": "a_i=⌊A/2^i⌋ mod2，b_i同理。I=Σ2^i[a_i=b_i=1]；U=Σ2^i[a_i+b_i≥1]；X=Σ2^i[a_i≠b_i]；C=Σ[a_i≠b_i]，F=Σ[a_i=1,b_i=0]，T=Σ[a_i=0,b_i=1]。",
      "en": "I=sum(2^i*[both]),U=sum(2^i*[either]),X=sum(2^i*[different]); C,F,T are respective counts."
    },
    "input": {
      "zh": "兩個整數 A B，0≤A,B≤65535。",
      "en": "A B integers 0..65535."
    },
    "output": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "outputFields": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "sampleExplanation": {
      "zh": "範例一：遮罩5與6的交集4、聯集7、互斥3，共2項改變。",
      "en": "Example 1: Intersection 4, union 7, changed 2."
    },
    "hint": {
      "zh": "每一位分別判斷，用2的次方重建遮罩。",
      "en": "Test each bit independently and rebuild masks."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nca = 0\ncb = 0\nintersection = 0\nunion_value = 0\ndifference = 0\nchanges = 0\noff_count = 0\non_count = 0\nweight = 1\nrepeat 16\n    x = a % 2\n    y = b % 2\n    ca += x\n    cb += y\n    if x == 1 and y == 1\n        intersection += weight\n    if x + y >= 1\n        union_value += weight\n    if x != y\n        difference += weight\n        changes += 1\n        if x == 1\n            off_count += 1\n        else\n            on_count += 1\n    a = (a - x) / 2\n    b = (b - y) / 2\n    weight *= 2\nsay ca\nsay cb\nsay intersection\nsay union_value\nsay difference\nsay changes\nsay off_count\nsay on_count",
    "cases": [
      {
        "input": "5 6",
        "output": "2\n2\n4\n7\n3\n2\n1\n1"
      },
      {
        "input": "0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "65535 0",
        "output": "16\n0\n0\n65535\n65535\n16\n16\n0"
      },
      {
        "input": "0 65535",
        "output": "0\n16\n0\n65535\n65535\n16\n0\n16"
      },
      {
        "input": "65535 65535",
        "output": "16\n16\n65535\n65535\n0\n0\n0\n0"
      },
      {
        "input": "1 2",
        "output": "1\n1\n0\n3\n3\n2\n1\n1"
      },
      {
        "input": "915 3890",
        "output": "6\n7\n786\n4019\n3233\n5\n2\n3"
      },
      {
        "input": "47645 17955",
        "output": "9\n6\n513\n65087\n64574\n11\n7\n4"
      },
      {
        "input": "54608 11398",
        "output": "7\n6\n1024\n64982\n63958\n11\n6\n5"
      },
      {
        "input": "36533 37194",
        "output": "9\n6\n32768\n40959\n8191\n13\n8\n5"
      },
      {
        "input": "61287 50658",
        "output": "12\n8\n50530\n61415\n10885\n6\n5\n1"
      },
      {
        "input": "14647 46307",
        "output": "9\n9\n12323\n48631\n36308\n8\n4\n4"
      },
      {
        "input": "52426 20906",
        "output": "8\n7\n16522\n56810\n40288\n7\n4\n3"
      },
      {
        "input": "38073 51443",
        "output": "8\n9\n32945\n56571\n23626\n7\n3\n4"
      },
      {
        "input": "15791 6786",
        "output": "11\n5\n6274\n16303\n10029\n8\n7\n1"
      },
      {
        "input": "50062 957",
        "output": "8\n8\n908\n50111\n49203\n6\n3\n3"
      },
      {
        "input": "7050 25423",
        "output": "7\n9\n778\n31695\n30917\n8\n3\n5"
      },
      {
        "input": "842 32197",
        "output": "5\n10\n320\n32719\n32399\n11\n3\n8"
      },
      {
        "input": "15629 52020",
        "output": "8\n8\n2308\n65341\n63033\n10\n5\n5"
      },
      {
        "input": "49346 13776",
        "output": "5\n7\n192\n62930\n62738\n8\n3\n5"
      },
      {
        "input": "43566 61845",
        "output": "8\n9\n40964\n64447\n23483\n11\n5\n6"
      },
      {
        "input": "60425 21729",
        "output": "7\n7\n17409\n64745\n47336\n8\n4\n4"
      },
      {
        "input": "4128 23062",
        "output": "2\n7\n4096\n23094\n18998\n7\n1\n6"
      },
      {
        "input": "35955 45628",
        "output": "8\n8\n32816\n48767\n15951\n10\n5\n5"
      },
      {
        "input": "30039 37020",
        "output": "10\n6\n4116\n62943\n58827\n10\n7\n3"
      },
      {
        "input": "38036 38757",
        "output": "6\n9\n37892\n38901\n1009\n7\n2\n5"
      },
      {
        "input": "11655 36170",
        "output": "8\n7\n3330\n44495\n41165\n7\n4\n3"
      },
      {
        "input": "63041 50208",
        "output": "8\n4\n50176\n63073\n12897\n6\n5\n1"
      },
      {
        "input": "3493 22660",
        "output": "7\n5\n2180\n23973\n21793\n6\n4\n2"
      },
      {
        "input": "63117 45682",
        "output": "10\n8\n45568\n63231\n17663\n10\n6\n4"
      },
      {
        "input": "57316 61166",
        "output": "11\n12\n52964\n65518\n12554\n5\n2\n3"
      },
      {
        "input": "49612 6814",
        "output": "7\n8\n140\n56286\n56146\n9\n4\n5"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "5",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-bitset-compare-5",
    "topic": "bitset-compare",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "數位輸出腳位同步",
      "en": "Digital output synchronization"
    },
    "description": {
      "zh": "控制系統有 20 個輸出腳位，每一項只有開啟或關閉兩個狀態。為了節省儲存空間，將全部狀態編成一個整數遮罩：第 i 項開啟時二進位第 i 位為1，關閉為0，編號從0開始。兩筆遮罩 A、B 表示兩次獨立快照，請比較其集合差異。\n\n求A與B各自開啟數、交集遮罩（兩次都開啟）、聯集遮罩（至少一次開啟）、互斥遮罩（恰好一次開啟）、改變狀態的項目數，以及由開變關、由關變開的項目數。遮罩本身輸出十進位整數，數量輸出普通整數。可以使用二進位運算或逐位取餘數；不指定語言的位元運算符號。\n\nA=B 時互斥遮罩及兩種切換數皆0；全部關閉時遮罩0；全部開啟時遮罩 1048575。只比較固定 20 位，不考慮更高位。改變數必須等於兩種切換數相加，聯集與交集不是單純的 A+B 或 A×B。此題不將遮罩值大小視為開啟項目數量大小。",
      "en": "There are 20 binary items, indexed 0..19, bit i encodes item i. Compare snapshots A and B.\n\nReport popcounts A/B, intersection, union, xor masks, number of changed bits, on-to-off count and off-to-on count. Masks printed decimal.\n\nEqual masks give zero differences. Valid masks 0..1048575. Change count equals on-to-off plus off-to-on. Mask magnitude is not a population count."
    },
    "variables": {
      "zh": "A,B兩遮罩；a_i,b_i∈{0,1}為對應位；I交集、U聯集、X互斥；C改變數、F關閉數、T開啟數。",
      "en": "A,B masks;a_i,b_i bits; I,U,X masks; C,F,T transition counts."
    },
    "definition": {
      "zh": "a_i=⌊A/2^i⌋ mod2，b_i同理。I=Σ2^i[a_i=b_i=1]；U=Σ2^i[a_i+b_i≥1]；X=Σ2^i[a_i≠b_i]；C=Σ[a_i≠b_i]，F=Σ[a_i=1,b_i=0]，T=Σ[a_i=0,b_i=1]。",
      "en": "I=sum(2^i*[both]),U=sum(2^i*[either]),X=sum(2^i*[different]); C,F,T are respective counts."
    },
    "input": {
      "zh": "兩個整數 A B，0≤A,B≤1048575。",
      "en": "A B integers 0..1048575."
    },
    "output": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "outputFields": {
      "zh": "八行：A開啟數、B開啟數、I、U、X、C、F、T。",
      "en": "Eight lines: A count,B count,I,U,X,C,F,T."
    },
    "sampleExplanation": {
      "zh": "範例一：遮罩5與6的交集4、聯集7、互斥3，共2項改變。",
      "en": "Example 1: Intersection 4, union 7, changed 2."
    },
    "hint": {
      "zh": "每一位分別判斷，用2的次方重建遮罩。",
      "en": "Test each bit independently and rebuild masks."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nca = 0\ncb = 0\nintersection = 0\nunion_value = 0\ndifference = 0\nchanges = 0\noff_count = 0\non_count = 0\nweight = 1\nrepeat 20\n    x = a % 2\n    y = b % 2\n    ca += x\n    cb += y\n    if x == 1 and y == 1\n        intersection += weight\n    if x + y >= 1\n        union_value += weight\n    if x != y\n        difference += weight\n        changes += 1\n        if x == 1\n            off_count += 1\n        else\n            on_count += 1\n    a = (a - x) / 2\n    b = (b - y) / 2\n    weight *= 2\nsay ca\nsay cb\nsay intersection\nsay union_value\nsay difference\nsay changes\nsay off_count\nsay on_count",
    "cases": [
      {
        "input": "5 6",
        "output": "2\n2\n4\n7\n3\n2\n1\n1"
      },
      {
        "input": "0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "1048575 0",
        "output": "20\n0\n0\n1048575\n1048575\n20\n20\n0"
      },
      {
        "input": "0 1048575",
        "output": "0\n20\n0\n1048575\n1048575\n20\n0\n20"
      },
      {
        "input": "1048575 1048575",
        "output": "20\n20\n1048575\n1048575\n0\n0\n0\n0"
      },
      {
        "input": "1 2",
        "output": "1\n1\n0\n3\n3\n2\n1\n1"
      },
      {
        "input": "137144 419181",
        "output": "9\n11\n132392\n423933\n291541\n10\n4\n6"
      },
      {
        "input": "409490 177960",
        "output": "11\n9\n145152\n442298\n297146\n8\n5\n3"
      },
      {
        "input": "706006 478500",
        "output": "11\n9\n148740\n1035766\n887026\n10\n6\n4"
      },
      {
        "input": "75444 1001685",
        "output": "8\n11\n65684\n1011445\n945761\n11\n4\n7"
      },
      {
        "input": "117808 415607",
        "output": "7\n13\n17456\n515959\n498503\n12\n3\n9"
      },
      {
        "input": "20804 973480",
        "output": "5\n11\n20480\n973804\n953324\n12\n3\n9"
      },
      {
        "input": "741884 801290",
        "output": "12\n8\n528392\n1014782\n486390\n14\n9\n5"
      },
      {
        "input": "544921 542181",
        "output": "7\n9\n540801\n546301\n5500\n8\n3\n5"
      },
      {
        "input": "358318 185026",
        "output": "13\n8\n21122\n522222\n501100\n11\n8\n3"
      },
      {
        "input": "409924 849424",
        "output": "6\n9\n278528\n980820\n702292\n11\n4\n7"
      },
      {
        "input": "871160 887746",
        "output": "11\n10\n854720\n904186\n49466\n7\n4\n3"
      },
      {
        "input": "319258 191726",
        "output": "11\n12\n52234\n458750\n406516\n11\n5\n6"
      },
      {
        "input": "588496 393070",
        "output": "10\n15\n64064\n917502\n853438\n11\n3\n8"
      },
      {
        "input": "579888 853633",
        "output": "8\n7\n524288\n909233\n384945\n13\n7\n6"
      },
      {
        "input": "740201 56426",
        "output": "11\n9\n18536\n778091\n759555\n10\n6\n4"
      },
      {
        "input": "550361 359695",
        "output": "10\n12\n25865\n884191\n858326\n10\n4\n6"
      },
      {
        "input": "281143 985499",
        "output": "9\n11\n264211\n1002431\n738220\n10\n4\n6"
      },
      {
        "input": "136874 961820",
        "output": "8\n11\n132104\n966590\n834486\n13\n5\n8"
      },
      {
        "input": "213486 985636",
        "output": "10\n8\n196644\n1002478\n805834\n10\n6\n4"
      },
      {
        "input": "453749 924010",
        "output": "12\n10\n395360\n982399\n587039\n12\n7\n5"
      },
      {
        "input": "913027 172393",
        "output": "12\n8\n40961\n1044459\n1003498\n14\n9\n5"
      },
      {
        "input": "764752 372479",
        "output": "10\n15\n109136\n1028095\n918959\n11\n3\n8"
      },
      {
        "input": "61737 833294",
        "output": "8\n11\n45320\n849711\n804391\n9\n3\n6"
      },
      {
        "input": "355982 1001758",
        "output": "11\n11\n346126\n1011614\n665488\n8\n4\n4"
      },
      {
        "input": "885844 752376",
        "output": "8\n13\n589904\n1048316\n458412\n13\n4\n9"
      },
      {
        "input": "359620 947531",
        "output": "10\n12\n291904\n1015247\n723343\n10\n4\n6"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部資料。",
          "en": "Missing all input."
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
        "input": "5",
        "reason": {
          "zh": "缺少必要輸入欄位。",
          "en": "A required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  }
];
export const expandedTopicsB=[
  {
    "id": "periodic-production",
    "category": "loops",
    "zh": "週期排程與累計",
    "en": "Periodic scheduling"
  },
  {
    "id": "digit-audit",
    "category": "numbers",
    "zh": "數字拆解與校驗",
    "en": "Digit analysis and checksum"
  },
  {
    "id": "fraction-balance",
    "category": "numbers",
    "zh": "最大公因數與分數化簡",
    "en": "GCD and rational arithmetic"
  },
  {
    "id": "prime-factor-report",
    "category": "numbers",
    "zh": "質因數分解與因數函數",
    "en": "Prime factorization"
  },
  {
    "id": "modular-sequence",
    "category": "numbers",
    "zh": "遞推數列與模運算",
    "en": "Modular recurrence"
  },
  {
    "id": "radix-report",
    "category": "numbers",
    "zh": "進位制與數位權重",
    "en": "Radix representation"
  },
  {
    "id": "bitset-compare",
    "category": "numbers",
    "zh": "二進位集合與差異比較",
    "en": "Binary sets and comparison"
  }
];
