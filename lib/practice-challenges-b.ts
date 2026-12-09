export const challengesB = [
  {
    "id": "challenge-savings-withdrawals",
    "after": "app-savings",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "年度儲蓄與突發支出",
      "en": "Savings with emergencies"
    },
    "description": {
      "zh": "一名學生有初始存款 s，計畫連續 n 天存錢。第 i 天（由1起）固定存入 b+i×r 元，每逢第7天再存100元。每逢第 k 天有突發支出 w 元，必須在當日存款後嘗試支付；若餘額不足則不扣錢並記一次失敗，不能借款。每日所有操作完畢才記錄餘額。求最終餘額、實際支出、失敗次數、首次達到目標 g 的日期（只觀察日末，未達 -1）、最高與最低日末餘額。初始餘額不計入最高最低或達標日期。",
      "en": "Start with s. Deposit b+i*r daily and 100 extra every seventh day. Every kth day try to pay w after deposits; if insufficient, skip and count failure. Record end-of-day balances only. Report final, paid, failures, first day at least g, max/min end-of-day."
    },
    "input": {
      "zh": "n s b r k w g；n 1–365，s,b,r,w 0–1000，k 1–365，g 0–1000000。",
      "en": "n s b r k w g; n,k 1–365, s,b,r,w 0–1000, g 0–1000000."
    },
    "output": {
      "zh": "六行：最終餘額、實際支出、失敗數、首次達標日（-1 若無）、最高、最低日末餘額。",
      "en": "Six lines: final, paid, failures, first day or -1, max, min."
    },
    "hint": {
      "zh": "日末才更新極值與首次達標。",
      "en": "Update extrema at end of day."
    },
    "solution": "read n:Int\nread balance:Int\nread b:Int\nread r:Int\nread k:Int\nread w:Int\nread g:Int\npaid = 0\nfailures = 0\nfirst = -1\nhigh = -1\nlow = 1000000000\nfor i in 1..n\n    balance += b + i * r\n    if i % 7 == 0\n        balance += 100\n    if i % k == 0\n        if balance >= w\n            balance -= w\n            paid += w\n        else\n            failures += 1\n    if first == -1 and balance >= g\n        first = i\n    if balance > high\n        high = balance\n    if balance < low\n        low = balance\nsay balance\nsay paid\nsay failures\nsay first\nsay high\nsay low",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 0 0 0 1 0 0",
        "output": "0\n0\n0\n1\n0\n0"
      },
      {
        "input": "365 1000 1000 1000 365 1000 1000000",
        "output": "67165200\n1000\n0\n44\n67165200\n3000"
      },
      {
        "input": "1 0 0 0 1 1 0",
        "output": "0\n0\n1\n1\n0\n0"
      },
      {
        "input": "7 0 0 0 7 100 100",
        "output": "0\n100\n0\n-1\n0\n0"
      },
      {
        "input": "120 701 309 349 183 914 293765",
        "output": "2573221\n0\n0\n40\n2573221\n1359"
      },
      {
        "input": "77 112 208 383 34 707 456387",
        "output": "1165963\n1414\n0\n48\n1165963\n703"
      },
      {
        "input": "259 598 297 246 304 846 931330",
        "output": "8364041\n0\n0\n86\n8364041\n1141"
      },
      {
        "input": "76 766 544 2 89 359 412046",
        "output": "48962\n0\n0\n-1\n48962\n1312"
      },
      {
        "input": "12 545 574 397 141 925 103661",
        "output": "38499\n0\n0\n-1\n38499\n1516"
      },
      {
        "input": "357 320 430 349 337 778 103575",
        "output": "22460299\n778\n0\n23\n22460299\n1099"
      },
      {
        "input": "165 122 26 321 348 831 227511",
        "output": "4402807\n0\n0\n38\n4402807\n469"
      },
      {
        "input": "314 35 659 0 44 70 71980",
        "output": "210871\n490\n0\n108\n210871\n694"
      },
      {
        "input": "344 732 717 202 39 909 731883",
        "output": "12231688\n7272\n0\n82\n12231688\n1651"
      },
      {
        "input": "247 770 517 923 243 421 849724",
        "output": "28401192\n421\n0\n42\n28401192\n2210"
      },
      {
        "input": "204 825 10 308 127 894 566840",
        "output": "6445151\n894\n0\n61\n6445151\n1143"
      },
      {
        "input": "333 920 757 990 316 258 880120",
        "output": "55312333\n258\n0\n41\n55312333\n2667"
      },
      {
        "input": "266 562 931 620 316 211 809873",
        "output": "22268828\n0\n0\n50\n22268828\n2113"
      },
      {
        "input": "154 68 801 782 273 579 667933",
        "output": "9458792\n0\n0\n40\n9458792\n1651"
      },
      {
        "input": "2 136 720 924 267 944 713797",
        "output": "4348\n0\n0\n-1\n4348\n1780"
      },
      {
        "input": "195 206 773 194 125 599 552361",
        "output": "3860382\n599\n0\n72\n3860382\n1173"
      },
      {
        "input": "269 691 842 584 4 812 929375",
        "output": "21384545\n54404\n0\n55\n21384545\n2117"
      },
      {
        "input": "58 838 719 462 201 422 479852",
        "output": "833822\n0\n0\n44\n833822\n2019"
      },
      {
        "input": "231 483 696 556 245 435 194312",
        "output": "15063135\n0\n0\n25\n15063135\n1735"
      },
      {
        "input": "340 957 501 137 343 629 337403",
        "output": "8117987\n0\n0\n66\n8117987\n1595"
      },
      {
        "input": "26 966 745 627 333 81 171073",
        "output": "240713\n0\n0\n22\n240713\n2338"
      },
      {
        "input": "103 642 386 223 247 949 353918",
        "output": "1236188\n0\n0\n55\n1236188\n1251"
      },
      {
        "input": "263 850 874 405 198 412 969898",
        "output": "14293980\n412\n0\n67\n14293980\n2129"
      },
      {
        "input": "106 503 291 712 69 72 836440",
        "output": "4070529\n72\n0\n48\n4070529\n1506"
      },
      {
        "input": "291 624 271 102 2 299 676819",
        "output": "4373802\n43355\n0\n114\n4373802\n997"
      },
      {
        "input": "100 590 876 681 272 375 257526",
        "output": "3528640\n0\n0\n26\n3528640\n2147"
      },
      {
        "input": "365 530 100 967 83 661 669394",
        "output": "64630351\n2644\n0\n37\n64630351\n1597"
      },
      {
        "input": "230 326 334 144 57 624 887201",
        "output": "3903210\n2496\n0\n109\n3903210\n804"
      },
      {
        "input": "338 987 755 12 271 574 318810",
        "output": "947895\n574\n0\n175\n947895\n1754"
      },
      {
        "input": "30 219 500 718 176 421 499994",
        "output": "349489\n0\n0\n-1\n349489\n1437"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1 0 0 0 1 0",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-three-buses",
    "after": "app-bus-frequency",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "三線公車轉乘分析",
      "en": "Three-route bus connections"
    },
    "description": {
      "zh": "三條公車 A、B、C 皆在時間0發車，之後每 a、b、c 分鐘發車一次。轉乘中心在第1至T分鐘記錄所有發車事件；某分鐘可能無車或同時有1、2、3條線發車。同一條線同分鐘最多一班。統計四類分鐘數、最早有三條線同時發車的分鐘、最長連續沒有任何公車的區段長度（僅觀察1..T，包含前後端，若每分鐘都有車則0）。另統計三線班次總數（同時發車算三班）。",
      "en": "Three routes depart every a,b,c minutes from 0. Observe minutes 1..T. Count minutes with 0,1,2,3 departures, first triple, longest no-bus streak including edges, and total departures."
    },
    "input": {
      "zh": "a b c T；1≤a,b,c≤100，1≤T≤10000。",
      "en": "a b c T; a,b,c 1–100, T 1–10000."
    },
    "output": {
      "zh": "七行：0班分鐘數、1班、2班、3班、最早3班（無-1）、最長無車區段、班次總數。",
      "en": "Seven lines: minute counts 0..3, first triple or -1, longest idle streak, total departures."
    },
    "hint": {
      "zh": "每分鐘計算發車線數，再更新連續區段。",
      "en": "Compute departure count per minute and track idle streak."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread t:Int\nzero = 0\none = 0\ntwo = 0\nthree = 0\nfirst = -1\ncurrent = 0\nlongest = 0\ntotal = 0\nfor i in 1..t\n    k = 0\n    if i % a == 0\n        k += 1\n    if i % b == 0\n        k += 1\n    if i % c == 0\n        k += 1\n    total += k\n    if k == 0\n        zero += 1\n        current += 1\n        if current > longest\n            longest = current\n    else\n        current = 0\n        if k == 1\n            one += 1\n        else if k == 2\n            two += 1\n        else\n            three += 1\n            if first == -1\n                first = i\nsay zero\nsay one\nsay two\nsay three\nsay first\nsay longest\nsay total",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 1 1 1",
        "output": "0\n0\n0\n1\n1\n0\n3"
      },
      {
        "input": "100 100 100 10000",
        "output": "9900\n0\n0\n100\n100\n99\n300"
      },
      {
        "input": "2 3 5 29",
        "output": "8\n14\n7\n0\n-1\n1\n28"
      },
      {
        "input": "2 3 5 30",
        "output": "8\n14\n7\n1\n30\n1\n31"
      },
      {
        "input": "100 100 100 99",
        "output": "99\n0\n0\n0\n-1\n99\n0"
      },
      {
        "input": "1 13 74 7250",
        "output": "0\n6603\n640\n7\n962\n0\n7904"
      },
      {
        "input": "66 95 58 2414",
        "output": "2313\n100\n1\n0\n-1\n57\n102"
      },
      {
        "input": "86 20 19 7629",
        "output": "6791\n806\n32\n0\n-1\n18\n870"
      },
      {
        "input": "9 8 46 3237",
        "output": "2471\n700\n65\n1\n1656\n7\n833"
      },
      {
        "input": "36 81 97 6057",
        "output": "5772\n266\n19\n0\n-1\n35\n304"
      },
      {
        "input": "38 29 86 7166",
        "output": "6660\n494\n12\n0\n-1\n28\n518"
      },
      {
        "input": "91 75 52 9478",
        "output": "9095\n354\n29\n0\n-1\n51\n412"
      },
      {
        "input": "95 47 60 3047",
        "output": "2904\n140\n3\n0\n-1\n46\n146"
      },
      {
        "input": "71 62 81 6356",
        "output": "6090\n263\n3\n0\n-1\n61\n269"
      },
      {
        "input": "30 90 71 3538",
        "output": "3373\n125\n40\n0\n-1\n29\n205"
      },
      {
        "input": "32 53 42 9348",
        "output": "8680\n646\n22\n0\n-1\n31\n690"
      },
      {
        "input": "53 11 22 3837",
        "output": "3423\n237\n174\n3\n1166\n10\n594"
      },
      {
        "input": "66 90 84 980",
        "output": "946\n33\n1\n0\n-1\n65\n35"
      },
      {
        "input": "85 76 15 1274",
        "output": "1165\n104\n5\n0\n-1\n14\n114"
      },
      {
        "input": "21 100 35 693",
        "output": "641\n46\n6\n0\n-1\n20\n58"
      },
      {
        "input": "43 38 88 8407",
        "output": "7908\n487\n12\n0\n-1\n37\n511"
      },
      {
        "input": "40 91 3 455",
        "output": "292\n159\n4\n0\n-1\n2\n167"
      },
      {
        "input": "25 94 91 4198",
        "output": "3943\n253\n2\n0\n-1\n24\n257"
      },
      {
        "input": "49 47 76 602",
        "output": "571\n31\n0\n0\n-1\n46\n31"
      },
      {
        "input": "97 6 35 8182",
        "output": "6556\n1572\n54\n0\n-1\n5\n1680"
      },
      {
        "input": "31 75 34 4878",
        "output": "4520\n351\n7\n0\n-1\n30\n365"
      },
      {
        "input": "1 63 23 7654",
        "output": "0\n7206\n443\n5\n1449\n0\n8107"
      },
      {
        "input": "10 17 30 3939",
        "output": "3338\n454\n140\n7\n510\n9\n755"
      },
      {
        "input": "86 25 53 4568",
        "output": "4253\n309\n6\n0\n-1\n24\n321"
      },
      {
        "input": "42 64 38 7545",
        "output": "7071\n454\n20\n0\n-1\n37\n494"
      },
      {
        "input": "33 17 68 9866",
        "output": "9005\n703\n154\n4\n2244\n16\n1023"
      },
      {
        "input": "19 40 31 1920",
        "output": "1716\n198\n6\n0\n-1\n18\n210"
      },
      {
        "input": "16 85 99 7534",
        "output": "6909\n616\n9\n0\n-1\n15\n634"
      },
      {
        "input": "89 100 97 6824",
        "output": "6610\n214\n0\n0\n-1\n88\n214"
      },
      {
        "input": "17 18 56 8866",
        "output": "7748\n1066\n51\n1\n8568\n16\n1171"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1 1 1",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-assembly-orders",
    "after": "app-factory",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "雙產線與訂單積壓",
      "en": "Dual assembly lines"
    },
    "description": {
      "zh": "兩條產線每天共同處理訂單，第一天 A 產能 a、B 產能 b；第 i 天 A 計畫產能 a+(i−1)r，B 為 b+(i−1)s。A 在每第 k 天停機，B 在每第 m 天停機，停機時產能為0。每天先新增 d+i mod 5 筆訂單，再優先讓A處理，剩餘由B處理；未完成保留到隔天。空閒產能不累積。求兩線完成數、最終積壓、最大日末積壓、首次清空日（當天操作完後積壓為0，無則-1）、總空閒產能。",
      "en": "Two production lines with capacities a+(i-1)r and b+(i-1)s, maintenance every k,m days. Add d+i mod 5 orders daily, serve A then B; carry backlog, not capacity. Report completed per line, final/max backlog, first empty day, unused capacity."
    },
    "input": {
      "zh": "n a b r s k m d；n,k,m 1–100，a,b,r,s,d 0–100。",
      "en": "n,k,m 1–100; a,b,r,s,d 0–100."
    },
    "output": {
      "zh": "六行：A完成、B完成、最後積壓、最大積壓、首次清空日（無-1）、空閒總產能。",
      "en": "Six lines: A served, B served, final backlog, peak backlog, first empty day or -1, unused capacity."
    },
    "hint": {
      "zh": "每天依到單、A處理、B處理順序更新。",
      "en": "Process arrivals, then A, then B."
    },
    "solution": "read n:Int\nread a:Int\nread b:Int\nread r:Int\nread s:Int\nread k:Int\nread m:Int\nread d:Int\nbacklog = 0\nsa = 0\nsb = 0\npeak = 0\nfirst = -1\nunused = 0\nfor i in 1..n\n    backlog += d + i % 5\n    ca = a + (i - 1) * r\n    cb = b + (i - 1) * s\n    if i % k == 0\n        ca = 0\n    if i % m == 0\n        cb = 0\n    x = ca\n    if x > backlog\n        x = backlog\n    backlog -= x\n    sa += x\n    y = cb\n    if y > backlog\n        y = backlog\n    backlog -= y\n    sb += y\n    unused += ca + cb - x - y\n    if backlog > peak\n        peak = backlog\n    if backlog == 0 and first == -1\n        first = i\nsay sa\nsay sb\nsay backlog\nsay peak\nsay first\nsay unused",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 0 0 0 0 1 1 0",
        "output": "0\n0\n1\n1\n-1\n0"
      },
      {
        "input": "100 100 100 100 100 100 100 100",
        "output": "10099\n1\n100\n100\n1\n979900"
      },
      {
        "input": "4 0 0 0 0 1 1 10",
        "output": "0\n0\n50\n50\n-1\n0"
      },
      {
        "input": "5 5 5 0 0 2 3 8",
        "output": "15\n19\n16\n18\n1\n1"
      },
      {
        "input": "20 9 53 42 57 8 54 0",
        "output": "36\n4\n0\n0\n1\n19068"
      },
      {
        "input": "16 6 0 2 39 48 64 30",
        "output": "327\n184\n0\n25\n3\n4505"
      },
      {
        "input": "73 2 83 96 55 96 56 12",
        "output": "1011\n11\n0\n0\n1\n398903"
      },
      {
        "input": "54 93 52 16 87 33 89 23",
        "output": "1326\n26\n0\n0\n1\n153266"
      },
      {
        "input": "93 69 74 76 78 24 30 40",
        "output": "3777\n129\n0\n0\n1\n643254"
      },
      {
        "input": "61 73 93 40 75 39 61 28",
        "output": "1797\n32\n0\n0\n1\n212561"
      },
      {
        "input": "42 70 69 39 93 59 53 63",
        "output": "2729\n0\n0\n0\n1\n116761"
      },
      {
        "input": "4 19 100 3 31 12 13 95",
        "output": "94\n296\n0\n0\n1\n290"
      },
      {
        "input": "11 26 66 61 56 31 63 59",
        "output": "636\n34\n0\n0\n1\n6777"
      },
      {
        "input": "71 100 0 67 50 22 22 20",
        "output": "1561\n0\n0\n24\n1\n280891"
      },
      {
        "input": "96 88 86 64 45 46 45 85",
        "output": "8178\n173\n0\n0\n1\n490356"
      },
      {
        "input": "6 20 26 20 95 40 6 27",
        "output": "165\n8\n0\n0\n1\n1327"
      },
      {
        "input": "53 52 33 78 65 42 24 84",
        "output": "4439\n119\n0\n0\n1\n189135"
      },
      {
        "input": "49 67 87 63 24 41 74 76",
        "output": "3737\n87\n0\n0\n1\n103447"
      },
      {
        "input": "1 20 79 43 75 85 62 81",
        "output": "20\n62\n0\n0\n1\n17"
      },
      {
        "input": "71 37 28 16 1 11 23 50",
        "output": "3382\n309\n0\n13\n1\n39128"
      },
      {
        "input": "66 31 20 30 10 25 8 61",
        "output": "4002\n155\n0\n11\n2\n79797"
      },
      {
        "input": "38 1 6 100 28 4 47 43",
        "output": "1297\n413\n0\n37\n2\n71431"
      },
      {
        "input": "95 25 45 94 86 9 75 89",
        "output": "7690\n955\n0\n20\n2\n749456"
      },
      {
        "input": "89 42 62 37 48 86 71 72",
        "output": "6484\n104\n0\n0\n1\n328919"
      },
      {
        "input": "68 60 15 96 29 68 53 67",
        "output": "4614\n78\n0\n0\n1\n277143"
      },
      {
        "input": "80 98 93 49 78 79 100 41",
        "output": "3395\n45\n0\n0\n1\n409240"
      },
      {
        "input": "49 83 26 77 1 20 43 61",
        "output": "2983\n106\n0\n16\n1\n89280"
      },
      {
        "input": "23 98 1 30 9 53 24 73",
        "output": "1725\n0\n0\n0\n1\n10419"
      },
      {
        "input": "10 51 58 81 97 31 1 88",
        "output": "900\n0\n0\n38\n2\n3255"
      },
      {
        "input": "21 12 88 76 57 51 92 65",
        "output": "1352\n54\n0\n0\n1\n28624"
      },
      {
        "input": "34 82 87 9 79 59 4 86",
        "output": "2989\n5\n0\n0\n1\n40680"
      },
      {
        "input": "12 1 2 41 48 80 52 10",
        "output": "141\n2\n0\n8\n2\n5767"
      },
      {
        "input": "59 15 12 53 95 94 74 40",
        "output": "2468\n12\n0\n14\n2\n252341"
      },
      {
        "input": "3 58 22 57 51 46 1 77",
        "output": "237\n0\n0\n20\n2\n108"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1 0 0 0 0 1 1",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-menu-triples",
    "after": "app-festival-combos",
    "category": "loops",
    "level": 5,
    "title": {
      "zh": "餐車三品項最佳搭配",
      "en": "Food truck triple combos"
    },
    "description": {
      "zh": "餐車推出主餐 i、飲品 j、點心 k 三類，每種必選一份。主餐價格30+10i，飲品10+5j，點心5+5k；若 i+j+k 能被3整除則全單折10元，否則不折扣。顧客預算 M，不可超過；求所有合法組合數、剛好用完預算組合數、最高合法價格及其組合數，並輸出在最高價方案中按 (i,j,k) 字典序最小的組合（先 i 再 j 再 k）。沒有合法組合時最高價 -1，其餘計數為0，三個編號皆0。",
      "en": "Choose one each i,j,k from mains, drinks, desserts with prices 30+10i,10+5j,5+5k. Discount 10 when i+j+k divisible by3. Under budget M report count, exact count, max price, multiplicity and lexicographically first max-price triple. None: -1 and IDs 0."
    },
    "input": {
      "zh": "a b c M；1≤a,b,c≤20，0≤M≤1000。",
      "en": "a b c M; counts 1–20, budget 0–1000."
    },
    "output": {
      "zh": "七行：合法數、剛好數、最高價、最高價數量、最佳 i、j、k。",
      "en": "Seven lines: count, exact, max price, multiplicity, i,j,k."
    },
    "hint": {
      "zh": "三層迴圈按字典序走訪，平手只增加數量。",
      "en": "Enumerate lexicographically; ties only increment count."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread m:Int\ncount = 0\nexact = 0\nbest = -1\nways = 0\nbi = 0\nbj = 0\nbk = 0\nfor i in 1..a\n    for j in 1..b\n        for k in 1..c\n            price = 45 + 10 * i + 5 * j + 5 * k\n            if (i + j + k) % 3 == 0\n                price -= 10\n            if price <= m\n                count += 1\n                if price == m\n                    exact += 1\n                if price > best\n                    best = price\n                    ways = 1\n                    bi = i\n                    bj = j\n                    bk = k\n                else if price == best\n                    ways += 1\nsay count\nsay exact\nsay best\nsay ways\nsay bi\nsay bj\nsay bk",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 1 1 0",
        "output": "0\n0\n-1\n0\n0\n0\n0"
      },
      {
        "input": "20 20 20 1000",
        "output": "8000\n0\n440\n2\n20\n19\n20"
      },
      {
        "input": "1 1 1 54",
        "output": "0\n0\n-1\n0\n0\n0\n0"
      },
      {
        "input": "1 1 1 55",
        "output": "1\n1\n55\n1\n1\n1\n1"
      },
      {
        "input": "20 20 20 250",
        "output": "4032\n200\n250\n200\n1\n19\n20"
      },
      {
        "input": "16 13 4 704",
        "output": "832\n0\n285\n2\n16\n12\n4"
      },
      {
        "input": "17 18 16 131",
        "output": "354\n0\n130\n68\n1\n1\n14"
      },
      {
        "input": "2 13 18 739",
        "output": "468\n0\n215\n2\n2\n12\n18"
      },
      {
        "input": "10 15 1 686",
        "output": "150\n0\n225\n1\n10\n15\n1"
      },
      {
        "input": "5 7 9 36",
        "output": "0\n0\n-1\n0\n0\n0\n0"
      },
      {
        "input": "7 13 19 844",
        "output": "1729\n0\n270\n2\n7\n12\n19"
      },
      {
        "input": "13 2 13 155",
        "output": "177\n12\n155\n12\n5\n1\n11"
      },
      {
        "input": "13 17 9 248",
        "output": "1815\n0\n245\n38\n8\n15\n9"
      },
      {
        "input": "6 18 15 493",
        "output": "1620\n0\n265\n2\n6\n17\n15"
      },
      {
        "input": "13 1 5 756",
        "output": "65\n0\n205\n1\n13\n1\n5"
      },
      {
        "input": "11 3 13 160",
        "output": "275\n19\n160\n19\n4\n2\n13"
      },
      {
        "input": "5 2 10 685",
        "output": "100\n0\n155\n1\n5\n2\n10"
      },
      {
        "input": "6 4 16 751",
        "output": "384\n0\n205\n1\n6\n4\n16"
      },
      {
        "input": "15 1 19 867",
        "output": "285\n0\n295\n1\n15\n1\n19"
      },
      {
        "input": "14 11 12 349",
        "output": "1848\n0\n300\n1\n14\n11\n12"
      },
      {
        "input": "13 4 2 40",
        "output": "0\n0\n-1\n0\n0\n0\n0"
      },
      {
        "input": "15 15 5 636",
        "output": "1125\n0\n295\n1\n15\n15\n5"
      },
      {
        "input": "1 8 14 783",
        "output": "112\n0\n165\n1\n1\n8\n14"
      },
      {
        "input": "13 8 3 864",
        "output": "312\n0\n225\n2\n13\n7\n3"
      },
      {
        "input": "5 13 18 137",
        "output": "392\n0\n135\n64\n1\n1\n15"
      },
      {
        "input": "12 9 7 830",
        "output": "756\n0\n245\n1\n12\n9\n7"
      },
      {
        "input": "2 4 20 335",
        "output": "160\n0\n185\n1\n2\n4\n20"
      },
      {
        "input": "8 4 11 465",
        "output": "352\n0\n200\n1\n8\n4\n11"
      },
      {
        "input": "5 11 3 748",
        "output": "165\n0\n165\n1\n5\n11\n3"
      },
      {
        "input": "13 16 8 308",
        "output": "1664\n0\n295\n1\n13\n16\n8"
      },
      {
        "input": "12 15 2 297",
        "output": "360\n0\n250\n1\n12\n15\n2"
      },
      {
        "input": "3 5 18 429",
        "output": "270\n0\n190\n1\n3\n5\n18"
      },
      {
        "input": "5 9 19 23",
        "output": "0\n0\n-1\n0\n0\n0\n0"
      },
      {
        "input": "14 3 9 960",
        "output": "378\n0\n245\n1\n14\n3\n9"
      },
      {
        "input": "18 11 17 813",
        "output": "3366\n0\n365\n1\n18\n11\n17"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1 1 1",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-warehouse-transfer",
    "after": "app-warehouse",
    "category": "loops",
    "level": 5,
    "title": {
      "zh": "雙倉補貨與調撥",
      "en": "Dual warehouse transfer"
    },
    "description": {
      "zh": "兩個倉庫各有容量 cap，初始庫存 A、B。第 i 天先各到貨 a+i mod 3、b+i mod 4，超容量退貨。接著各需出貨 x+i mod 5、y+i mod 6。若A庫存不足而B有滿足自身需求後的多餘庫存，從B移轉至A，最多移轉不足量；若B不足而A有多餘則反向處理。移轉不增加總庫存，之後才各自出貨，未滿足需求當天記缺貨，不保留。求兩倉最後庫存、總出貨、退貨、缺貨、調撥量、首次缺貨日。",
      "en": "Two warehouses capacity cap each, initial A,B. Receive a+i mod3 and b+i mod4, return overflow. Demands x+i mod5 and y+i mod6. Transfer only surplus after own demand to deficient other warehouse, up to shortage. Then ship, unmet demand lost. Report final stocks and totals."
    },
    "input": {
      "zh": "n cap A B a b x y；n 1–200，cap 100–200，A,B 0–100，a,b,x,y 0–100。",
      "en": "n cap A B a b x y; n 1–200, cap 100–200, others 0–100."
    },
    "output": {
      "zh": "七行：最後A、B、總出貨、總退貨、總缺貨、總調撥、首次缺貨日（-1若無）。",
      "en": "Seven lines: final A,B, shipped, returned, unmet, transferred, first shortage day or -1."
    },
    "hint": {
      "zh": "只有滿足本倉需求後的剩餘才能調撥。",
      "en": "Transfer only stock beyond own demand."
    },
    "solution": "read n:Int\nread cap:Int\nread a:Int\nread b:Int\nread ra:Int\nread rb:Int\nread x:Int\nread y:Int\nship = 0\nret = 0\nmiss = 0\ntransfer = 0\nfirst = -1\nfor i in 1..n\n    a += ra + i % 3\n    b += rb + i % 4\n    if a > cap\n        ret += a - cap\n        a = cap\n    if b > cap\n        ret += b - cap\n        b = cap\n    da = x + i % 5\n    db = y + i % 6\n    if a < da and b > db\n        t = da - a\n        if t > b - db\n            t = b - db\n        a += t\n        b -= t\n        transfer += t\n    else if b < db and a > da\n        t = db - b\n        if t > a - da\n            t = a - da\n        b += t\n        a -= t\n        transfer += t\n    sa = da\n    sb = db\n    if sa > a\n        sa = a\n    if sb > b\n        sb = b\n    a -= sa\n    b -= sb\n    ship += sa + sb\n    missing = da + db - sa - sb\n    miss += missing\n    if missing > 0 and first == -1\n        first = i\nsay a\nsay b\nsay ship\nsay ret\nsay miss\nsay transfer\nsay first",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 100 0 0 0 0 0 0",
        "output": "0\n0\n2\n0\n0\n0\n-1"
      },
      {
        "input": "200 200 100 100 100 100 100 100",
        "output": "0\n0\n40696\n5\n202\n43\n99"
      },
      {
        "input": "1 100 0 100 0 0 50 0",
        "output": "0\n49\n52\n1\n0\n50\n-1"
      },
      {
        "input": "1 100 0 0 0 0 100 100",
        "output": "0\n0\n2\n0\n200\n0\n1"
      },
      {
        "input": "14 193 98 99 42 57 89 52",
        "output": "0\n0\n1619\n0\n418\n157\n5"
      },
      {
        "input": "54 147 57 42 13 49 27 83",
        "output": "0\n0\n3582\n0\n2603\n26\n3"
      },
      {
        "input": "148 148 58 84 52 79 77 13",
        "output": "0\n104\n13986\n5810\n0\n3790\n-1"
      },
      {
        "input": "55 107 60 66 3 59 97 85",
        "output": "0\n0\n3656\n19\n6600\n21\n1"
      },
      {
        "input": "119 154 54 2 47 57 38 94",
        "output": "0\n0\n12732\n0\n3516\n1005\n3"
      },
      {
        "input": "60 161 28 56 99 15 37 99",
        "output": "0\n0\n7072\n2\n1358\n3686\n4"
      },
      {
        "input": "150 196 74 33 6 99 20 34",
        "output": "0\n148\n8775\n7309\n0\n2176\n-1"
      },
      {
        "input": "109 135 14 76 10 45 52 19",
        "output": "0\n0\n6357\n0\n1873\n2802\n5"
      },
      {
        "input": "65 119 53 39 73 47 83 70",
        "output": "0\n0\n8047\n8\n2193\n12\n3"
      },
      {
        "input": "42 138 8 67 73 1 92 85",
        "output": "0\n0\n3288\n0\n4334\n0\n1"
      },
      {
        "input": "144 168 32 69 74 98 39 37",
        "output": "125\n131\n11594\n13379\n0\n0\n-1"
      },
      {
        "input": "91 178 86 64 58 55 5 69",
        "output": "160\n0\n7141\n3361\n0\n1298\n-1"
      },
      {
        "input": "42 129 63 61 44 81 64 59",
        "output": "0\n42\n5354\n83\n0\n818\n-1"
      },
      {
        "input": "15 151 12 80 23 87 14 2",
        "output": "132\n146\n306\n1197\n0\n0\n-1"
      },
      {
        "input": "81 171 24 19 42 63 38 58",
        "output": "132\n110\n8138\n370\n0\n0\n-1"
      },
      {
        "input": "128 144 79 86 84 88 92 33",
        "output": "0\n100\n16574\n5828\n0\n1092\n-1"
      },
      {
        "input": "36 184 45 23 67 40 12 21",
        "output": "171\n163\n1349\n2327\n0\n0\n-1"
      },
      {
        "input": "181 197 96 36 73 33 24 45",
        "output": "160\n0\n13301\n6309\n0\n2316\n-1"
      },
      {
        "input": "107 151 35 12 85 23 98 14",
        "output": "0\n0\n11873\n0\n594\n867\n9"
      },
      {
        "input": "70 141 46 33 45 11 81 44",
        "output": "0\n0\n4174\n0\n4891\n0\n2"
      },
      {
        "input": "158 153 67 86 36 42 6 80",
        "output": "0\n0\n12863\n10\n1434\n4640\n15"
      },
      {
        "input": "59 163 63 40 88 88 73 33",
        "output": "86\n125\n6524\n3902\n0\n0\n-1"
      },
      {
        "input": "156 136 47 81 63 44 61 1",
        "output": "74\n135\n10373\n6628\n0\n0\n-1"
      },
      {
        "input": "131 108 91 61 42 4 47 46",
        "output": "0\n0\n6482\n26\n6292\n47\n3"
      },
      {
        "input": "111 153 75 93 24 49 9 34",
        "output": "143\n116\n5270\n3021\n0\n0\n-1"
      },
      {
        "input": "184 165 52 39 37 81 27 1",
        "output": "134\n160\n5982\n15987\n0\n0\n-1"
      },
      {
        "input": "110 101 27 53 9 12 38 72",
        "output": "0\n0\n2666\n0\n9927\n0\n1"
      },
      {
        "input": "145 179 40 57 91 11 97 22",
        "output": "0\n0\n15249\n0\n2657\n6\n6"
      },
      {
        "input": "177 175 7 4 69 50 33 62",
        "output": "126\n0\n17609\n3781\n0\n2296\n-1"
      },
      {
        "input": "46 115 51 24 36 37 64 9",
        "output": "0\n0\n3548\n0\n16\n1266\n39"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1 100 0 0 0 0 0",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-ticket-repair",
    "after": "app-ticket-code",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "票券校驗碼修復",
      "en": "Ticket checksum repair"
    },
    "description": {
      "zh": "票券為固定六位十進位編號（不足六位左補0）。從右往左權重依序1,3,1,3,1,3，總和能被10整除為合法。保留前五位、只修改最後一位，求唯一合法的修復編號（以整數輸出，不補零）。另找原編號恰好修改一個數字後可以形成合法票號的方案數；每個位置可改0..9但不能保留原數字，首位可為0，所有位置分別計。輸出原加權和、合法旗標、修復編號、單位置修復數。",
      "en": "Six digits with leading zeroes. Weights right-to-left 1,3,1,3,1,3; valid if sum divisible by10. Repair only final digit. Also count valid outcomes changing exactly one digit to a different value. Report original checksum, validity, repaired integer, count."
    },
    "input": {
      "zh": "n；0≤n≤999999，視為六位。",
      "en": "n 0–999999, treated as six digits."
    },
    "output": {
      "zh": "四行：原加權和、合法1/0、修復整數、單數字修復數。",
      "en": "Four lines: checksum, flag, repaired integer, one-digit repair count."
    },
    "hint": {
      "zh": "先算原加權和，再用權重與數字差調整；保留前導零語意。",
      "en": "Update checksum by weight times digit difference."
    },
    "solution": "read n:Int\nx = n\nweight = 1\nchecksum = 0\nrepeat 6\n    digit = x % 10\n    checksum += digit * weight\n    x = (x - digit) / 10\n    weight = 4 - weight\nvalid = 0\nif checksum % 10 == 0\n    valid = 1\nlast = n % 10\nfixed = n - last\nd = 0\nwhile d <= 9\n    if (checksum - last + d) % 10 == 0\n        fixed += d\n        break\n    d += 1\nways = 0\nx = n\nweight = 1\nrepeat 6\n    digit = x % 10\n    for replacement in 0..9\n        if replacement != digit\n            trial = checksum + (replacement - digit) * weight\n            if trial % 10 == 0\n                ways += 1\n    x = (x - digit) / 10\n    weight = 4 - weight\nsay checksum\nsay valid\nsay fixed\nsay ways",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "0",
        "output": "0\n1\n0\n0"
      },
      {
        "input": "999999",
        "output": "108\n0\n999991\n6"
      },
      {
        "input": "1",
        "output": "1\n0\n0\n6"
      },
      {
        "input": "100000",
        "output": "3\n0\n100007\n6"
      },
      {
        "input": "123456",
        "output": "39\n0\n123457\n6"
      },
      {
        "input": "387807",
        "output": "53\n0\n387804\n6"
      },
      {
        "input": "632357",
        "output": "52\n0\n632355\n6"
      },
      {
        "input": "627550",
        "output": "61\n0\n627559\n6"
      },
      {
        "input": "476967",
        "output": "71\n0\n476966\n6"
      },
      {
        "input": "221529",
        "output": "31\n0\n221528\n6"
      },
      {
        "input": "678605",
        "output": "60\n1\n678605\n0"
      },
      {
        "input": "752379",
        "output": "65\n0\n752374\n6"
      },
      {
        "input": "220056",
        "output": "29\n0\n220057\n6"
      },
      {
        "input": "743078",
        "output": "63\n0\n743075\n6"
      },
      {
        "input": "267247",
        "output": "54\n0\n267243\n6"
      },
      {
        "input": "760525",
        "output": "43\n0\n760522\n6"
      },
      {
        "input": "509820",
        "output": "56\n0\n509824\n6"
      },
      {
        "input": "687962",
        "output": "76\n0\n687966\n6"
      },
      {
        "input": "657295",
        "output": "78\n0\n657297\n6"
      },
      {
        "input": "17929",
        "output": "46\n0\n17923\n6"
      },
      {
        "input": "368121",
        "output": "47\n0\n368124\n6"
      },
      {
        "input": "939978",
        "output": "95\n0\n939973\n6"
      },
      {
        "input": "447601",
        "output": "44\n0\n447607\n6"
      },
      {
        "input": "450977",
        "output": "54\n0\n450973\n6"
      },
      {
        "input": "314482",
        "output": "52\n0\n314480\n6"
      },
      {
        "input": "480072",
        "output": "43\n0\n480079\n6"
      },
      {
        "input": "741018",
        "output": "39\n0\n741019\n6"
      },
      {
        "input": "526795",
        "output": "74\n0\n526791\n6"
      },
      {
        "input": "764684",
        "output": "73\n0\n764681\n6"
      },
      {
        "input": "541482",
        "output": "52\n0\n541480\n6"
      },
      {
        "input": "983693",
        "output": "80\n1\n983693\n0"
      },
      {
        "input": "976250",
        "output": "69\n0\n976251\n6"
      },
      {
        "input": "488489",
        "output": "81\n0\n488488\n6"
      },
      {
        "input": "618564",
        "output": "70\n1\n618564\n0"
      },
      {
        "input": "63182",
        "output": "42\n0\n63180\n6"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-divisor-friends",
    "after": "app-digit-lottery",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "友好數與因數調查",
      "en": "Amicable number survey"
    },
    "description": {
      "zh": "在閉區間 [L,R] 中，定義 S(x) 為 x 所有正真因數之和（不含 x，S(1)=0）。若 S(x)=x 為完全數。若 S(x)=y、y≠x 且 L≤y≤R 且 S(y)=x，稱 x,y 為友好數對，每對只計 x<y 一次。請計算完全數數量、友好數對數量、第一組友好數的較小與較大數（依較小數排序，無則-1,-1）、以及區間中 S(x) 最大的 x（平手最小 x）及 S(x)。",
      "en": "For x in [L,R], S(x) sums proper positive divisors (S(1)=0). Perfect if S(x)=x. Amicable pair x<y in range if S(x)=y,S(y)=x. Report perfect and pair counts, first pair or -1,-1, smallest x maximizing S(x), and that sum."
    },
    "input": {
      "zh": "L R；1≤L≤R≤1000，R−L≤500。",
      "en": "L R; 1–1000, R-L≤500."
    },
    "output": {
      "zh": "六行：完全數數、友好對數、首對x、y、最大真因數和的x、該和。",
      "en": "Six lines: perfect count, pair count, first x,y, best x,sum."
    },
    "hint": {
      "zh": "用因數成對方式計算 S(x)，平方根不可重複。",
      "en": "Sum divisor pairs without double-counting square roots."
    },
    "solution": "read l:Int\nread r:Int\nperfect = 0\npairs = 0\nfx = -1\nfy = -1\nbest = -1\nbest_x = l\nfor x in l..r\n    s = 0\n    d = 1\n    while d * d <= x\n        if x % d == 0\n            q = x / d\n            if d != x\n                s += d\n            if q != d and q != x\n                s += q\n        d += 1\n    if s == x\n        perfect += 1\n    if s > best\n        best = s\n        best_x = x\n    if s > x and s <= r\n        y = s\n        sy = 0\n        d = 1\n        while d * d <= y\n            if y % d == 0\n                q = y / d\n                if d != y\n                    sy += d\n                if q != d and q != y\n                    sy += q\n            d += 1\n        if sy == x\n            pairs += 1\n            if fx == -1\n                fx = x\n                fy = y\nsay perfect\nsay pairs\nsay fx\nsay fy\nsay best_x\nsay best",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 1",
        "output": "0\n0\n-1\n-1\n1\n0"
      },
      {
        "input": "1 500",
        "output": "3\n1\n220\n284\n480\n1032"
      },
      {
        "input": "220 284",
        "output": "0\n1\n220\n284\n240\n504"
      },
      {
        "input": "221 284",
        "output": "0\n0\n-1\n-1\n240\n504"
      },
      {
        "input": "1 28",
        "output": "2\n0\n-1\n-1\n24\n36"
      },
      {
        "input": "500 1000",
        "output": "0\n0\n-1\n-1\n960\n2088"
      },
      {
        "input": "988 999",
        "output": "0\n0\n-1\n-1\n990\n1818"
      },
      {
        "input": "481 851",
        "output": "1\n0\n-1\n-1\n840\n2040"
      },
      {
        "input": "714 869",
        "output": "0\n0\n-1\n-1\n840\n2040"
      },
      {
        "input": "589 957",
        "output": "0\n0\n-1\n-1\n840\n2040"
      },
      {
        "input": "953 957",
        "output": "0\n0\n-1\n-1\n954\n1152"
      },
      {
        "input": "852 991",
        "output": "0\n0\n-1\n-1\n960\n2088"
      },
      {
        "input": "101 340",
        "output": "0\n1\n220\n284\n336\n656"
      },
      {
        "input": "659 815",
        "output": "0\n0\n-1\n-1\n720\n1698"
      },
      {
        "input": "250 626",
        "output": "1\n0\n-1\n-1\n600\n1260"
      },
      {
        "input": "332 810",
        "output": "1\n0\n-1\n-1\n720\n1698"
      },
      {
        "input": "149 153",
        "output": "0\n0\n-1\n-1\n150\n222"
      },
      {
        "input": "125 275",
        "output": "0\n0\n-1\n-1\n240\n504"
      },
      {
        "input": "993 993",
        "output": "0\n0\n-1\n-1\n993\n335"
      },
      {
        "input": "137 591",
        "output": "1\n1\n220\n284\n540\n1140"
      },
      {
        "input": "562 586",
        "output": "0\n0\n-1\n-1\n576\n1075"
      },
      {
        "input": "68 277",
        "output": "0\n0\n-1\n-1\n240\n504"
      },
      {
        "input": "845 940",
        "output": "0\n0\n-1\n-1\n900\n1921"
      },
      {
        "input": "723 872",
        "output": "0\n0\n-1\n-1\n840\n2040"
      },
      {
        "input": "540 882",
        "output": "0\n0\n-1\n-1\n840\n2040"
      },
      {
        "input": "105 370",
        "output": "0\n1\n220\n284\n360\n810"
      },
      {
        "input": "357 740",
        "output": "1\n0\n-1\n-1\n720\n1698"
      },
      {
        "input": "386 523",
        "output": "1\n0\n-1\n-1\n504\n1056"
      },
      {
        "input": "291 663",
        "output": "1\n0\n-1\n-1\n660\n1356"
      },
      {
        "input": "170 539",
        "output": "1\n1\n220\n284\n504\n1056"
      },
      {
        "input": "595 884",
        "output": "0\n0\n-1\n-1\n840\n2040"
      },
      {
        "input": "214 655",
        "output": "1\n1\n220\n284\n600\n1260"
      },
      {
        "input": "968 977",
        "output": "0\n0\n-1\n-1\n972\n1576"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-prime-pairs",
    "after": "app-prime-radio",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "質數頻道配對分析",
      "en": "Prime frequency pairs"
    },
    "description": {
      "zh": "電台需要找頻率總和正好為偶數 N 的兩個質數 p,q，限定 p≤q，允許相同質數。每一組只算一次。求合法配對數、差距 q−p 最小的配對，以及差距最大的配對；若沒有配對，四個端點均 -1。另外統計區間2..N的質數數量（包括未參與配對者）。質數必須至少為2且只有1與自身兩個正因數。不能假定每個偶數都有配對，必須由程式判斷。",
      "en": "Find prime pairs p≤q with p+q=N, including equal primes. Count, closest and widest pairs or -1 endpoints, and total primes 2..N. Do not assume existence."
    },
    "input": {
      "zh": "N；2≤N≤2000，N為偶數。",
      "en": "Even N 2–2000."
    },
    "output": {
      "zh": "六行：配對數、最近p、q、最遠p、q、質數總數。",
      "en": "Six lines: count, closest p,q, widest p,q, total primes."
    },
    "hint": {
      "zh": "只枚舉 p≤q；對兩個數各自試除。",
      "en": "Enumerate p≤q and test both for primality."
    },
    "solution": "read n:Int\ntotal = 0\ncount = 0\nnear_p = -1\nnear_q = -1\nfar_p = -1\nfar_q = -1\nfor p in 2..n\n    prime = true\n    d = 2\n    while d * d <= p\n        if p % d == 0\n            prime = false\n            break\n        d += 1\n    if prime\n        total += 1\n        q = n - p\n        if q >= p\n            ok = true\n            d = 2\n            while d * d <= q\n                if q % d == 0\n                    ok = false\n                    break\n                d += 1\n            if ok\n                count += 1\n                if far_p == -1\n                    far_p = p\n                    far_q = q\n                near_p = p\n                near_q = q\nsay count\nsay near_p\nsay near_q\nsay far_p\nsay far_q\nsay total",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "2",
        "output": "0\n-1\n-1\n-1\n-1\n1"
      },
      {
        "input": "4",
        "output": "1\n2\n2\n2\n2\n2"
      },
      {
        "input": "6",
        "output": "1\n3\n3\n3\n3\n3"
      },
      {
        "input": "2000",
        "output": "37\n991\n1009\n3\n1997\n303"
      },
      {
        "input": "1906",
        "output": "30\n953\n953\n5\n1901\n291"
      },
      {
        "input": "1058",
        "output": "19\n487\n571\n7\n1051\n177"
      },
      {
        "input": "1596",
        "output": "64\n787\n809\n13\n1583\n250"
      },
      {
        "input": "778",
        "output": "15\n389\n389\n5\n773\n137"
      },
      {
        "input": "1166",
        "output": "24\n547\n619\n3\n1163\n192"
      },
      {
        "input": "848",
        "output": "15\n409\n439\n19\n829\n146"
      },
      {
        "input": "1986",
        "output": "58\n977\n1009\n7\n1979\n299"
      },
      {
        "input": "910",
        "output": "31\n449\n461\n3\n907\n155"
      },
      {
        "input": "872",
        "output": "18\n433\n439\n13\n859\n150"
      },
      {
        "input": "1340",
        "output": "27\n631\n709\n13\n1327\n217"
      },
      {
        "input": "1098",
        "output": "40\n541\n557\n5\n1093\n184"
      },
      {
        "input": "960",
        "output": "45\n461\n499\n7\n953\n162"
      },
      {
        "input": "170",
        "output": "9\n73\n97\n3\n167\n39"
      },
      {
        "input": "1466",
        "output": "25\n733\n733\n7\n1459\n232"
      },
      {
        "input": "1838",
        "output": "28\n919\n919\n7\n1831\n282"
      },
      {
        "input": "558",
        "output": "23\n277\n281\n11\n547\n102"
      },
      {
        "input": "456",
        "output": "24\n227\n229\n7\n449\n87"
      },
      {
        "input": "1542",
        "output": "46\n769\n773\n11\n1531\n242"
      },
      {
        "input": "1108",
        "output": "25\n521\n587\n5\n1103\n185"
      },
      {
        "input": "1930",
        "output": "39\n953\n977\n17\n1913\n293"
      },
      {
        "input": "704",
        "output": "18\n337\n367\n3\n701\n126"
      },
      {
        "input": "1414",
        "output": "30\n653\n761\n5\n1409\n223"
      },
      {
        "input": "436",
        "output": "11\n197\n239\n3\n433\n84"
      },
      {
        "input": "1456",
        "output": "34\n683\n773\n3\n1453\n231"
      },
      {
        "input": "1300",
        "output": "33\n647\n653\n3\n1297\n211"
      },
      {
        "input": "866",
        "output": "17\n433\n433\n3\n863\n150"
      },
      {
        "input": "1990",
        "output": "42\n977\n1013\n3\n1987\n300"
      },
      {
        "input": "212",
        "output": "6\n103\n109\n13\n199\n47"
      },
      {
        "input": "1918",
        "output": "35\n947\n971\n5\n1913\n293"
      },
      {
        "input": "980",
        "output": "26\n457\n523\n3\n977\n165"
      },
      {
        "input": "500",
        "output": "13\n229\n271\n13\n487\n95"
      },
      {
        "input": "420",
        "output": "30\n197\n223\n11\n409\n81"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-collatz-range",
    "after": "app-collatz-race",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "數字競賽排行榜",
      "en": "Collatz tournament"
    },
    "description": {
      "zh": "選手編號為 L..R，各自從編號 x 出發，偶數除2、奇數乘3加1，直到1或1000步上限。有效選手依完成步數越少越好，平手編號小者優先。輸出完成者數量、所有完成者步數總和、冠軍編號及步數、最慢完成者編號及步數（同樣平手取小）、所有選手曾達最大數值（包括初始與最後一步）。若無完成者，冠軍與最慢的編號與步數皆-1。",
      "en": "For each x in L..R run Collatz up to 1000 steps. Rank completed by steps, ties smaller ID. Report completed count, sum of their steps, fastest ID/steps, slowest ID/steps (ties small), overall peak including initial values."
    },
    "input": {
      "zh": "L R；1≤L≤R≤1000，R−L≤100。",
      "en": "L R; 1–1000, width≤100."
    },
    "output": {
      "zh": "七行：完成數、步數和、最快ID/步數、最慢ID/步數、最高值。",
      "en": "Seven lines: completed count, sum, fastest ID/steps, slowest ID/steps, peak."
    },
    "hint": {
      "zh": "每個選手都要重新初始化步數與當前數值。",
      "en": "Reset state per competitor."
    },
    "solution": "read l:Int\nread r:Int\ncount = 0\ntotal = 0\nfast = -1\nfast_id = -1\nslow = -1\nslow_id = -1\npeak = 0\nfor i in l..r\n    x = i\n    steps = 0\n    if x > peak\n        peak = x\n    while x != 1 and steps < 1000\n        if x % 2 == 0\n            x /= 2\n        else\n            x = x * 3 + 1\n        steps += 1\n        if x > peak\n            peak = x\n    if x == 1\n        count += 1\n        total += steps\n        if fast == -1 or steps < fast\n            fast = steps\n            fast_id = i\n        if steps > slow\n            slow = steps\n            slow_id = i\nsay count\nsay total\nsay fast_id\nsay fast\nsay slow_id\nsay slow\nsay peak",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 1",
        "output": "1\n0\n1\n0\n1\n0\n1"
      },
      {
        "input": "1 100",
        "output": "100\n3142\n1\n0\n97\n118\n9232"
      },
      {
        "input": "27 27",
        "output": "1\n111\n27\n111\n27\n111\n9232"
      },
      {
        "input": "900 1000",
        "output": "101\n6790\n904\n15\n937\n173\n250504"
      },
      {
        "input": "252 317",
        "output": "66\n3716\n256\n8\n313\n130\n13120"
      },
      {
        "input": "290 351",
        "output": "62\n3889\n320\n11\n327\n143\n9232"
      },
      {
        "input": "796 816",
        "output": "21\n1215\n802\n20\n811\n134\n39364"
      },
      {
        "input": "895 921",
        "output": "27\n1879\n904\n15\n913\n129\n39364"
      },
      {
        "input": "452 511",
        "output": "60\n3688\n452\n14\n487\n141\n39364"
      },
      {
        "input": "558 580",
        "output": "23\n1257\n560\n17\n580\n118\n13120"
      },
      {
        "input": "510 540",
        "output": "31\n1936\n512\n9\n514\n123\n39364"
      },
      {
        "input": "417 469",
        "output": "53\n3248\n424\n14\n417\n133\n39364"
      },
      {
        "input": "592 659",
        "output": "68\n4192\n640\n12\n649\n144\n41524"
      },
      {
        "input": "918 963",
        "output": "46\n3225\n928\n23\n937\n173\n250504"
      },
      {
        "input": "205 214",
        "output": "10\n459\n208\n13\n214\n101\n9232"
      },
      {
        "input": "425 470",
        "output": "46\n2997\n426\n14\n457\n128\n39364"
      },
      {
        "input": "121 207",
        "output": "87\n4656\n128\n7\n171\n124\n9232"
      },
      {
        "input": "508 529",
        "output": "22\n1509\n512\n9\n514\n123\n39364"
      },
      {
        "input": "297 326",
        "output": "30\n1389\n320\n11\n313\n130\n9232"
      },
      {
        "input": "357 435",
        "output": "79\n4617\n384\n14\n411\n133\n13120"
      },
      {
        "input": "768 828",
        "output": "61\n4267\n768\n15\n775\n152\n39364"
      },
      {
        "input": "751 789",
        "output": "39\n3097\n768\n15\n763\n152\n39364"
      },
      {
        "input": "106 117",
        "output": "12\n658\n106\n12\n108\n113\n9232"
      },
      {
        "input": "126 192",
        "output": "67\n3388\n128\n7\n171\n124\n9232"
      },
      {
        "input": "555 569",
        "output": "15\n709\n560\n17\n568\n105\n9232"
      },
      {
        "input": "350 441",
        "output": "92\n5497\n384\n14\n411\n133\n13120"
      },
      {
        "input": "472 553",
        "output": "82\n5070\n512\n9\n487\n141\n39364"
      },
      {
        "input": "364 372",
        "output": "9\n474\n368\n19\n364\n94\n9232"
      },
      {
        "input": "876 930",
        "output": "55\n4189\n904\n15\n879\n147\n39364"
      },
      {
        "input": "243 291",
        "output": "49\n2874\n256\n8\n257\n122\n13120"
      },
      {
        "input": "755 784",
        "output": "30\n2471\n768\n15\n763\n152\n39364"
      },
      {
        "input": "471 558",
        "output": "88\n5374\n512\n9\n487\n141\n39364"
      },
      {
        "input": "833 903",
        "output": "71\n5017\n848\n15\n871\n178\n190996"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  },
  {
    "id": "challenge-motor-service",
    "after": "app-motor-sync",
    "category": "numbers",
    "level": 5,
    "title": {
      "zh": "三馬達共同維護排程",
      "en": "Motor maintenance schedule"
    },
    "description": {
      "zh": "三顆馬達各以 a,b,c 分鐘為一周期，時間0同時啟動。第1至T分鐘中，完成周期的馬達需要維護。兩軸或三軸同時完成時合併為一次維護事件，分別統計恰好一軸、恰好兩軸、三軸同時完成的事件數，並求總事件數與未合併的維護次數。T 可很大，不建議逐分鐘模擬。使用最大公因數與最小公倍數計算兩兩及三者共同周期；每個周期 p 在時間T內有 floor(T/p)次完成。",
      "en": "Three motors complete every a,b,c minutes. Over 1..T count events with exactly one/two/three axes, union events, raw individual completions. Use gcd/lcm and inclusion-exclusion rather than iterating time."
    },
    "input": {
      "zh": "a b c T；1≤a,b,c≤100，1≤T≤1000000000。",
      "en": "a,b,c 1–100, T 1–1e9."
    },
    "output": {
      "zh": "五行：恰一、恰二、恰三、事件總數、原始完成總數。",
      "en": "Five lines: exactly one,two,three,union,raw count."
    },
    "hint": {
      "zh": "令 P 為三個兩兩交集數之和、Q 為三者交集數；恰二=P−3Q，恰一=原始總數−2×恰二−3Q。",
      "en": "Use pairwise and triple intersection counts."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread t:Int\nx = a\ny = b\nwhile y != 0\n    z = x % y\n    x = y\n    y = z\nab = a * b / x\nx = a\ny = c\nwhile y != 0\n    z = x % y\n    x = y\n    y = z\nac = a * c / x\nx = b\ny = c\nwhile y != 0\n    z = x % y\n    x = y\n    y = z\nbc = b * c / x\nx = ab\ny = c\nwhile y != 0\n    z = x % y\n    x = y\n    y = z\nabc = ab * c / x\nna = (t - t % a) / a\nnb = (t - t % b) / b\nnc = (t - t % c) / c\np = (t - t % ab) / ab\nq = (t - t % ac) / ac\nr = (t - t % bc) / bc\nthree = (t - t % abc) / abc\ntwo = p + q + r - 3 * three\nraw = na + nb + nc\none = raw - 2 * two - 3 * three\nsay one\nsay two\nsay three\nsay one + two + three\nsay raw",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 1 1 1",
        "output": "0\n0\n1\n1\n3"
      },
      {
        "input": "100 100 100 1000000000",
        "output": "0\n0\n10000000\n10000000\n30000000"
      },
      {
        "input": "2 3 5 30",
        "output": "14\n7\n1\n22\n31"
      },
      {
        "input": "2 2 2 5",
        "output": "0\n0\n2\n2\n6"
      },
      {
        "input": "97 89 83 1000000000",
        "output": "32846782\n371229\n1395\n33219406\n33593425"
      },
      {
        "input": "97 67 83 7817580",
        "output": "284346\n3536\n14\n287896\n291460"
      },
      {
        "input": "59 50 23 13928863",
        "output": "1066682\n26482\n205\n1093369\n1120261"
      },
      {
        "input": "75 73 8 7756092",
        "output": "1124459\n27091\n177\n1151727\n1179172"
      },
      {
        "input": "61 93 59 13534151",
        "output": "579689\n8491\n40\n588220\n596791"
      },
      {
        "input": "99 13 65 5860101",
        "output": "411618\n92888\n910\n505416\n600124"
      },
      {
        "input": "99 97 39 6703864",
        "output": "293523\n7519\n53\n301095\n308720"
      },
      {
        "input": "68 89 92 14794214",
        "output": "517494\n13391\n106\n530991\n544594"
      },
      {
        "input": "90 18 69 2523219",
        "output": "137741\n31693\n1218\n170652\n204781"
      },
      {
        "input": "81 3 96 1602817",
        "output": "498407\n35247\n618\n534272\n570755"
      },
      {
        "input": "58 40 7 911606",
        "output": "156502\n5949\n112\n162563\n168736"
      },
      {
        "input": "8 9 65 4921205",
        "output": "1068363\n83072\n1051\n1152486\n1237660"
      },
      {
        "input": "95 79 31 1306114",
        "output": "70128\n1135\n5\n71268\n72413"
      },
      {
        "input": "100 77 15 9965666",
        "output": "808470\n41847\n431\n850748\n893457"
      },
      {
        "input": "57 15 91 4005015",
        "output": "346221\n17296\n154\n363671\n381275"
      },
      {
        "input": "100 81 46 732903",
        "output": "31110\n595\n3\n31708\n32309"
      },
      {
        "input": "1 64 20 4171222",
        "output": "3910521\n247666\n13035\n4171222\n4444958"
      },
      {
        "input": "58 83 46 4859430",
        "output": "236252\n5794\n43\n242089\n247969"
      },
      {
        "input": "65 78 71 12050141",
        "output": "439533\n34378\n435\n474346\n509594"
      },
      {
        "input": "77 21 27 13700414",
        "output": "1080744\n118619\n6589\n1205952\n1337749"
      },
      {
        "input": "30 53 42 15515853",
        "output": "1002327\n86431\n1394\n1090152\n1179371"
      },
      {
        "input": "88 33 21 12509007",
        "output": "920576\n87997\n6768\n1015341\n1116874"
      },
      {
        "input": "4 81 51 2386119",
        "output": "632488\n19493\n433\n652414\n672773"
      },
      {
        "input": "97 10 76 3275641",
        "output": "379817\n12176\n88\n392081\n404433"
      },
      {
        "input": "23 94 84 8951785",
        "output": "569221\n10746\n98\n580065\n591007"
      },
      {
        "input": "63 67 100 3450075",
        "output": "137024\n1854\n8\n138886\n140756"
      },
      {
        "input": "87 32 62 10171220",
        "output": "567580\n15440\n117\n583137\n598811"
      },
      {
        "input": "41 30 92 3768983",
        "output": "245135\n6596\n66\n251797\n258525"
      },
      {
        "input": "32 43 22 3851304",
        "output": "350119\n17048\n254\n367421\n384977"
      },
      {
        "input": "9 93 42 2629580",
        "output": "320452\n30294\n673\n351419\n383059"
      },
      {
        "input": "47 35 70 3602310",
        "output": "124822\n51462\n1094\n177378\n231028"
      }
    ],
    "invalidCases": [
      {
        "input": "",
        "reason": {
          "zh": "缺少全部輸入",
          "en": "Missing input"
        }
      },
      {
        "input": "bad",
        "reason": {
          "zh": "第一個整數無效",
          "en": "Invalid first integer"
        }
      },
      {
        "input": "1 1 1",
        "reason": {
          "zh": "缺少最後一欄",
          "en": "Missing last field"
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": []
  }
];
