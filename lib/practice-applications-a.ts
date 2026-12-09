export const applicationsA = [
  {
    "id": "app-school-fair",
    "after": "square",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "校慶攤位結算",
      "en": "School fair settlement"
    },
    "description": {
      "zh": "三種餐點單價固定為 35、50、80 元，成本為 20、30、45 元。計算銷售份數、收入、食材成本及扣除固定攤位費後的淨利。可以虧損。",
      "en": "Three foods sell for 35, 50, 80; unit costs are 20, 30, 45. Calculate units, revenue, ingredients and net profit after a fixed booth fee; profit may be negative."
    },
    "input": {
      "zh": "四個整數 a b c f；份數 0–1000，費用 0–10000。",
      "en": "Four integers a b c f; quantities 0–1000, fee 0–10000."
    },
    "output": {
      "zh": "四行：份數、收入、成本、淨利。",
      "en": "Four lines: units, revenue, cost, net profit."
    },
    "hint": {
      "zh": "先分別計算三種餐點的收入與成本，再合併。",
      "en": "Compute revenue and cost of each food before combining."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread f:Int\nunits = a + b + c\nra = a * 35\nrb = b * 50\nrc = c * 80\nrevenue = ra + rb + rc\nca = a * 20\ncb = b * 30\ncc = c * 45\ncost = ca + cb + cc\nprofit = revenue - cost - f\nsay units\nsay revenue\nsay cost\nsay profit",
    "cases": [
      {
        "input": "0 0 0 0",
        "output": "0\n0\n0\n0"
      },
      {
        "input": "1000 1000 1000 10000",
        "output": "3000\n165000\n95000\n60000"
      },
      {
        "input": "0 0 0 100",
        "output": "0\n0\n0\n-100"
      },
      {
        "input": "1 2 3 30",
        "output": "6\n375\n215\n130"
      },
      {
        "input": "327 466 869 9496",
        "output": "1662\n104265\n59625\n35144"
      },
      {
        "input": "358 655 77 4863",
        "output": "1090\n51440\n30275\n16302"
      },
      {
        "input": "836 383 989 2497",
        "output": "2208\n127530\n72715\n52318"
      },
      {
        "input": "673 596 95 750",
        "output": "1364\n60955\n35615\n24590"
      },
      {
        "input": "550 552 334 1725",
        "output": "1436\n73570\n42590\n29255"
      },
      {
        "input": "392 507 174 5259",
        "output": "1073\n52990\n30880\n16851"
      },
      {
        "input": "349 742 312 7518",
        "output": "1403\n74275\n43280\n23477"
      },
      {
        "input": "96 656 452 5053",
        "output": "1204\n72320\n41940\n25327"
      },
      {
        "input": "169 11 428 4104",
        "output": "608\n40705\n22970\n13631"
      },
      {
        "input": "27 514 739 7657",
        "output": "1280\n85765\n49215\n28893"
      },
      {
        "input": "452 967 825 333",
        "output": "2244\n130170\n75175\n54662"
      },
      {
        "input": "507 122 897 5701",
        "output": "1526\n95605\n54165\n35739"
      },
      {
        "input": "798 162 716 9099",
        "output": "1676\n93310\n53040\n31171"
      },
      {
        "input": "896 223 876 7917",
        "output": "1995\n112590\n64030\n40643"
      },
      {
        "input": "159 797 50 8821",
        "output": "1006\n49415\n29340\n11254"
      },
      {
        "input": "234 726 458 5508",
        "output": "1418\n81130\n47070\n28552"
      },
      {
        "input": "906 71 595 7366",
        "output": "1572\n82860\n47025\n28469"
      },
      {
        "input": "232 654 84 3322",
        "output": "970\n47540\n28040\n16178"
      },
      {
        "input": "43 462 484 7814",
        "output": "989\n63325\n36500\n19011"
      },
      {
        "input": "79 525 104 7769",
        "output": "708\n37335\n22010\n7556"
      },
      {
        "input": "646 799 190 9605",
        "output": "1635\n77760\n45440\n22715"
      },
      {
        "input": "37 443 251 2273",
        "output": "731\n43525\n25325\n15927"
      },
      {
        "input": "723 352 724 4484",
        "output": "1799\n100825\n57600\n38741"
      },
      {
        "input": "662 151 399 3215",
        "output": "1212\n62640\n35725\n23700"
      },
      {
        "input": "297 970 107 4092",
        "output": "1374\n67455\n39855\n23508"
      },
      {
        "input": "280 800 925 3981",
        "output": "2005\n123800\n71225\n48594"
      },
      {
        "input": "402 163 606 8823",
        "output": "1171\n70700\n40200\n21677"
      },
      {
        "input": "721 239 254 4606",
        "output": "1214\n57505\n33020\n19879"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "0 0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-film-set",
    "after": "minutes",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "房間裝修材料估算",
      "en": "Room renovation material estimate"
    },
    "description": {
      "zh": "兩面長牆與兩面短牆，高度相同。門洞只在其中一面牆，扣除門洞後，牆面刷兩層漆，每平方米每層 120 元；地面每平方米 300 元。另計四面牆底部踢腳板（扣除門寬），每公尺 40 元。",
      "en": "A rectangular room has four walls of equal height and one doorway. Paint the net wall area twice at 120 per square metre per coat; floor costs 300 per square metre. Skirting costs 40 per metre excluding door width."
    },
    "input": {
      "zh": "L W H D E 五個整數，L,W,H 為 2–50，門寬 D、門高 E 為 1–2。",
      "en": "L W H D E, integers L,W,H 2–50, doorway width D and height E 1–2."
    },
    "output": {
      "zh": "五行：地板面積、淨牆面積、漆費、踢腳板費、總費用。",
      "en": "Five lines: floor area, net wall area, paint cost, skirting cost, total cost."
    },
    "hint": {
      "zh": "先算周長，再乘高度；不要把門洞扣兩次。",
      "en": "Compute perimeter times height; subtract the door once."
    },
    "starter": "# Your code\n",
    "solution": "read l:Int\nread w:Int\nread h:Int\nread d:Int\nread e:Int\nfloor_area = l * w\nperimeter = (l + w) * 2\nwall = perimeter * h\ndoor = d * e\nnet_wall = wall - door\npaint = net_wall * 2 * 120\nskirting = (perimeter - d) * 40\nfloor_cost = floor_area * 300\ntotal = paint + skirting + floor_cost\nsay floor_area\nsay net_wall\nsay paint\nsay skirting\nsay total",
    "cases": [
      {
        "input": "2 2 2 1 1",
        "output": "4\n15\n3600\n280\n5080"
      },
      {
        "input": "50 50 50 2 2",
        "output": "2500\n9996\n2399040\n7920\n3156960"
      },
      {
        "input": "32 42 29 2 1",
        "output": "1344\n4290\n1029600\n5840\n1438640"
      },
      {
        "input": "19 7 20 1 2",
        "output": "133\n1038\n249120\n2040\n291060"
      },
      {
        "input": "2 39 23 2 1",
        "output": "78\n1884\n452160\n3200\n478760"
      },
      {
        "input": "48 2 41 1 2",
        "output": "96\n4098\n983520\n3960\n1016280"
      },
      {
        "input": "46 42 35 2 1",
        "output": "1932\n6158\n1477920\n6960\n2064480"
      },
      {
        "input": "36 18 27 1 2",
        "output": "648\n2914\n699360\n4280\n898040"
      },
      {
        "input": "12 49 15 2 1",
        "output": "588\n1828\n438720\n4800\n619920"
      },
      {
        "input": "29 40 33 1 2",
        "output": "1160\n4552\n1092480\n5480\n1445960"
      },
      {
        "input": "11 18 31 2 1",
        "output": "198\n1796\n431040\n2240\n492680"
      },
      {
        "input": "47 9 17 1 2",
        "output": "423\n1902\n456480\n4440\n587820"
      },
      {
        "input": "13 20 41 2 1",
        "output": "260\n2704\n648960\n2560\n729520"
      },
      {
        "input": "15 17 19 1 2",
        "output": "255\n1214\n291360\n2520\n370380"
      },
      {
        "input": "29 14 32 2 1",
        "output": "406\n2750\n660000\n3360\n785160"
      },
      {
        "input": "28 4 39 1 2",
        "output": "112\n2494\n598560\n2520\n634680"
      },
      {
        "input": "10 25 40 2 1",
        "output": "250\n2798\n671520\n2720\n749240"
      },
      {
        "input": "34 36 32 1 2",
        "output": "1224\n4478\n1074720\n5560\n1447480"
      },
      {
        "input": "35 7 42 2 1",
        "output": "245\n3526\n846240\n3280\n923020"
      },
      {
        "input": "43 32 19 1 2",
        "output": "1376\n2848\n683520\n5960\n1102280"
      },
      {
        "input": "40 5 28 2 1",
        "output": "200\n2518\n604320\n3520\n667840"
      },
      {
        "input": "18 38 32 1 2",
        "output": "684\n3582\n859680\n4440\n1069320"
      },
      {
        "input": "42 28 8 2 1",
        "output": "1176\n1118\n268320\n5520\n626640"
      },
      {
        "input": "29 13 8 1 2",
        "output": "377\n670\n160800\n3320\n277220"
      },
      {
        "input": "5 7 49 2 1",
        "output": "35\n1174\n281760\n880\n293140"
      },
      {
        "input": "46 5 20 1 2",
        "output": "230\n2038\n489120\n4040\n562160"
      },
      {
        "input": "26 22 25 2 1",
        "output": "572\n2398\n575520\n3760\n750880"
      },
      {
        "input": "22 47 5 1 2",
        "output": "1034\n688\n165120\n5480\n480800"
      },
      {
        "input": "24 36 48 2 1",
        "output": "864\n5758\n1381920\n4720\n1645840"
      },
      {
        "input": "11 10 46 1 2",
        "output": "110\n1930\n463200\n1640\n497840"
      },
      {
        "input": "6 38 47 2 1",
        "output": "228\n4134\n992160\n3440\n1064000"
      },
      {
        "input": "5 32 41 1 2",
        "output": "160\n3032\n727680\n2920\n778600"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "2 2 2 1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-movie-timeline",
    "after": "quotient",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "社群短影片剪輯與影格數",
      "en": "Social media video editing"
    },
    "description": {
      "zh": "三段影片分別長 a、b、c 秒，兩段轉場各重疊 t 秒。成片每秒 24 幀；輸出成片時間、總幀數及分鐘、剩餘秒。",
      "en": "Three clips last a,b,c seconds. Each of two transitions overlaps t seconds. The edited social media video has 24 frames per second. Compute duration, frames, minutes and remaining seconds."
    },
    "input": {
      "zh": "a b c t；各段 10–3600 秒，t 為 0–5 秒。",
      "en": "a b c t; clip durations 10–3600, overlap 0–5."
    },
    "output": {
      "zh": "四行：總秒數、幀數、整分鐘、剩餘秒。",
      "en": "Four lines: total seconds, frames, whole minutes, remaining seconds."
    },
    "hint": {
      "zh": "先扣兩次重疊秒數，用餘數求秒，再做整除。",
      "en": "Subtract both overlaps; use remainder and exact division."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread t:Int\nraw = a + b + c\noverlap = t * 2\nduration = raw - overlap\nframes = duration * 24\nseconds = duration % 60\nminutes = (duration - seconds) / 60\nsay duration\nsay frames\nsay minutes\nsay seconds",
    "cases": [
      {
        "input": "10 10 10 0",
        "output": "30\n720\n0\n30"
      },
      {
        "input": "3600 3600 3600 5",
        "output": "10790\n258960\n179\n50"
      },
      {
        "input": "20 20 20 0",
        "output": "60\n1440\n1\n0"
      },
      {
        "input": "20 20 20 1",
        "output": "58\n1392\n0\n58"
      },
      {
        "input": "725 259 3483 3",
        "output": "4461\n107064\n74\n21"
      },
      {
        "input": "2448 3586 2855 1",
        "output": "8887\n213288\n148\n7"
      },
      {
        "input": "2551 82 2106 3",
        "output": "4733\n113592\n78\n53"
      },
      {
        "input": "1162 3078 1307 1",
        "output": "5545\n133080\n92\n25"
      },
      {
        "input": "2809 1902 549 5",
        "output": "5250\n126000\n87\n30"
      },
      {
        "input": "2698 3487 3061 1",
        "output": "9244\n221856\n154\n4"
      },
      {
        "input": "3266 844 1571 3",
        "output": "5675\n136200\n94\n35"
      },
      {
        "input": "1692 626 1962 5",
        "output": "4270\n102480\n71\n10"
      },
      {
        "input": "1322 344 3218 5",
        "output": "4874\n116976\n81\n14"
      },
      {
        "input": "1044 3359 3085 3",
        "output": "7482\n179568\n124\n42"
      },
      {
        "input": "1094 30 1522 3",
        "output": "2640\n63360\n44\n0"
      },
      {
        "input": "1435 1682 1230 1",
        "output": "4345\n104280\n72\n25"
      },
      {
        "input": "1004 2021 2584 5",
        "output": "5599\n134376\n93\n19"
      },
      {
        "input": "789 1252 1120 1",
        "output": "3159\n75816\n52\n39"
      },
      {
        "input": "3432 3324 2521 1",
        "output": "9275\n222600\n154\n35"
      },
      {
        "input": "1885 2718 2769 5",
        "output": "7362\n176688\n122\n42"
      },
      {
        "input": "1322 366 138 3",
        "output": "1820\n43680\n30\n20"
      },
      {
        "input": "3431 3061 2968 1",
        "output": "9458\n226992\n157\n38"
      },
      {
        "input": "95 2965 1030 3",
        "output": "4084\n98016\n68\n4"
      },
      {
        "input": "2654 3457 319 5",
        "output": "6420\n154080\n107\n0"
      },
      {
        "input": "3273 511 993 3",
        "output": "4771\n114504\n79\n31"
      },
      {
        "input": "1327 3014 2921 3",
        "output": "7256\n174144\n120\n56"
      },
      {
        "input": "1989 878 2386 3",
        "output": "5247\n125928\n87\n27"
      },
      {
        "input": "1542 603 2348 3",
        "output": "4487\n107688\n74\n47"
      },
      {
        "input": "1150 1346 2171 3",
        "output": "4661\n111864\n77\n41"
      },
      {
        "input": "3573 1192 1674 3",
        "output": "6433\n154392\n107\n13"
      },
      {
        "input": "1905 833 1682 3",
        "output": "4414\n105936\n73\n34"
      },
      {
        "input": "667 1321 140 3",
        "output": "2122\n50928\n35\n22"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "10 10 10",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-cashier",
    "after": "change",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "便利商店找零報表",
      "en": "Convenience store change"
    },
    "description": {
      "zh": "顧客購買三種商品，總價為 25a+40b+65c，付款為 200000 元（足夠）。用 1000、500、100、50、10、5、1 元面額依序找零，求各面額數量與總張枚數。",
      "en": "Three items cost 25a+40b+65c; payment is 200000 (always sufficient). Give change greedily using 1000,500,100,50,10,5,1 denominations; report each count and total count."
    },
    "input": {
      "zh": "a b c，0–1000。",
      "en": "a b c, each 0–1000."
    },
    "output": {
      "zh": "九行：總價、七種面額數量（由大至小）、找零張枚數。",
      "en": "Nine lines: price, seven denomination counts in descending order, total pieces."
    },
    "hint": {
      "zh": "每次以餘數更新剩餘金額。",
      "en": "Update remaining money using the remainder at each step."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nprice = 25 * a + 40 * b + 65 * c\nleft = 200000 - price\nr = left % 1000\nn1000 = (left - r) / 1000\nleft = r\nr = left % 500\nn500 = (left - r) / 500\nleft = r\nr = left % 100\nn100 = (left - r) / 100\nleft = r\nr = left % 50\nn50 = (left - r) / 50\nleft = r\nr = left % 10\nn10 = (left - r) / 10\nleft = r\nr = left % 5\nn5 = (left - r) / 5\nn1 = r\ntotal = n1000 + n500 + n100 + n50 + n10 + n5 + n1\nsay price\nsay n1000\nsay n500\nsay n100\nsay n50\nsay n10\nsay n5\nsay n1\nsay total",
    "cases": [
      {
        "input": "0 0 0",
        "output": "0\n200\n0\n0\n0\n0\n0\n0\n200"
      },
      {
        "input": "1000 1000 1000",
        "output": "130000\n70\n0\n0\n0\n0\n0\n0\n70"
      },
      {
        "input": "884 141 727",
        "output": "74995\n125\n0\n0\n0\n0\n1\n0\n126"
      },
      {
        "input": "981 109 1",
        "output": "28950\n171\n0\n0\n1\n0\n0\n0\n172"
      },
      {
        "input": "847 222 645",
        "output": "71980\n128\n0\n0\n0\n2\n0\n0\n130"
      },
      {
        "input": "488 208 112",
        "output": "27800\n172\n0\n2\n0\n0\n0\n0\n174"
      },
      {
        "input": "808 58 766",
        "output": "72310\n127\n1\n1\n1\n4\n0\n0\n134"
      },
      {
        "input": "563 688 214",
        "output": "55505\n144\n0\n4\n1\n4\n1\n0\n154"
      },
      {
        "input": "796 184 412",
        "output": "54040\n145\n1\n4\n1\n1\n0\n0\n152"
      },
      {
        "input": "636 144 322",
        "output": "42590\n157\n0\n4\n0\n1\n0\n0\n162"
      },
      {
        "input": "247 169 336",
        "output": "34775\n165\n0\n2\n0\n2\n1\n0\n170"
      },
      {
        "input": "310 832 973",
        "output": "104275\n95\n1\n2\n0\n2\n1\n0\n101"
      },
      {
        "input": "368 125 241",
        "output": "29865\n170\n0\n1\n0\n3\n1\n0\n175"
      },
      {
        "input": "73 465 930",
        "output": "80875\n119\n0\n1\n0\n2\n1\n0\n123"
      },
      {
        "input": "109 144 697",
        "output": "53790\n146\n0\n2\n0\n1\n0\n0\n149"
      },
      {
        "input": "180 2 921",
        "output": "64445\n135\n1\n0\n1\n0\n1\n0\n138"
      },
      {
        "input": "850 298 349",
        "output": "55855\n144\n0\n1\n0\n4\n1\n0\n150"
      },
      {
        "input": "227 0 212",
        "output": "19455\n180\n1\n0\n0\n4\n1\n0\n186"
      },
      {
        "input": "188 69 18",
        "output": "8630\n191\n0\n3\n1\n2\n0\n0\n197"
      },
      {
        "input": "177 493 820",
        "output": "77445\n122\n1\n0\n1\n0\n1\n0\n125"
      },
      {
        "input": "372 688 877",
        "output": "93825\n106\n0\n1\n1\n2\n1\n0\n111"
      },
      {
        "input": "268 253 43",
        "output": "19615\n180\n0\n3\n1\n3\n1\n0\n188"
      },
      {
        "input": "374 260 990",
        "output": "84100\n115\n1\n4\n0\n0\n0\n0\n120"
      },
      {
        "input": "992 124 136",
        "output": "38600\n161\n0\n4\n0\n0\n0\n0\n165"
      },
      {
        "input": "686 258 381",
        "output": "52235\n147\n1\n2\n1\n1\n1\n0\n153"
      },
      {
        "input": "347 757 944",
        "output": "100315\n99\n1\n1\n1\n3\n1\n0\n106"
      },
      {
        "input": "92 812 839",
        "output": "89315\n110\n1\n1\n1\n3\n1\n0\n117"
      },
      {
        "input": "811 921 417",
        "output": "84220\n115\n1\n2\n1\n3\n0\n0\n122"
      },
      {
        "input": "53 173 969",
        "output": "71230\n128\n1\n2\n1\n2\n0\n0\n134"
      },
      {
        "input": "248 848 587",
        "output": "78275\n121\n1\n2\n0\n2\n1\n0\n127"
      },
      {
        "input": "730 500 883",
        "output": "95645\n104\n0\n3\n1\n0\n1\n0\n109"
      },
      {
        "input": "640 263 441",
        "output": "55185\n144\n1\n3\n0\n1\n1\n0\n150"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-arcade-score",
    "after": "swap",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "電玩雙人計分板",
      "en": "Arcade score board"
    },
    "description": {
      "zh": "玩家 A、B 各完成三關，分數權重為 1、2、3。雙方各有一次扣分，交換獎勵分數 aBonus、bBonus（A 得 B 的、B 得 A 的）。求雙方總分、合計及 A 減 B 的分差。",
      "en": "Players A and B complete three stages weighted 1,2,3. Each has a penalty. Exchange bonus points: A receives B's bonus and vice versa. Report scores, total and A minus B."
    },
    "input": {
      "zh": "a1 a2 a3 b1 b2 b3 pa pb ba bb，各 0–1000。",
      "en": "Ten integers a1 a2 a3 b1 b2 b3 pa pb ba bb, each 0–1000."
    },
    "output": {
      "zh": "四行：A、B、合計、分差。",
      "en": "Four lines: A, B, total, difference."
    },
    "hint": {
      "zh": "把三關加權和、扣分及交換獎勵分開。",
      "en": "Separate weighted scores, penalties and exchanged bonuses."
    },
    "starter": "# Your code\n",
    "solution": "read a1:Int\nread a2:Int\nread a3:Int\nread b1:Int\nread b2:Int\nread b3:Int\nread pa:Int\nread pb:Int\nread ba:Int\nread bb:Int\na = a1 + a2 * 2 + a3 * 3\nb = b1 + b2 * 2 + b3 * 3\na = a - pa + bb\nb = b - pb + ba\ntotal = a + b\ndiff = a - b\nsay a\nsay b\nsay total\nsay diff",
    "cases": [
      {
        "input": "0 0 0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0"
      },
      {
        "input": "1000 1000 1000 1000 1000 1000 1000 1000 1000 1000",
        "output": "6000\n6000\n12000\n0"
      },
      {
        "input": "270 309 943 834 126 777 478 921 337 525",
        "output": "3764\n2833\n6597\n931"
      },
      {
        "input": "431 499 626 254 669 316 267 982 281 751",
        "output": "3791\n1839\n5630\n1952"
      },
      {
        "input": "421 560 1 428 787 573 402 230 337 958",
        "output": "2100\n3828\n5928\n-1728"
      },
      {
        "input": "725 846 570 53 986 635 634 167 232 261",
        "output": "3754\n3995\n7749\n-241"
      },
      {
        "input": "168 39 144 366 860 141 781 524 99 442",
        "output": "339\n2084\n2423\n-1745"
      },
      {
        "input": "20 538 627 321 723 150 140 427 310 202",
        "output": "3039\n2100\n5139\n939"
      },
      {
        "input": "495 229 971 814 65 44 162 935 633 207",
        "output": "3911\n774\n4685\n3137"
      },
      {
        "input": "638 858 349 4 785 637 208 62 249 460",
        "output": "3653\n3672\n7325\n-19"
      },
      {
        "input": "268 407 894 701 79 525 650 963 634 954",
        "output": "4068\n2105\n6173\n1963"
      },
      {
        "input": "872 769 310 711 4 373 542 253 918 474",
        "output": "3272\n2503\n5775\n769"
      },
      {
        "input": "891 156 311 654 851 897 614 638 520 0",
        "output": "1522\n4929\n6451\n-3407"
      },
      {
        "input": "190 323 960 914 247 490 834 455 427 896",
        "output": "3778\n2850\n6628\n928"
      },
      {
        "input": "555 708 502 682 312 564 984 584 515 473",
        "output": "2966\n2929\n5895\n37"
      },
      {
        "input": "526 323 59 774 331 219 445 802 272 95",
        "output": "999\n1563\n2562\n-564"
      },
      {
        "input": "838 367 873 247 709 821 355 485 830 133",
        "output": "3969\n4473\n8442\n-504"
      },
      {
        "input": "639 987 89 519 757 952 748 999 217 964",
        "output": "3096\n4107\n7203\n-1011"
      },
      {
        "input": "611 939 331 22 819 273 620 607 706 79",
        "output": "2941\n2578\n5519\n363"
      },
      {
        "input": "159 897 780 480 718 921 924 810 799 116",
        "output": "3485\n4668\n8153\n-1183"
      },
      {
        "input": "796 798 855 136 747 587 809 891 58 892",
        "output": "5040\n2558\n7598\n2482"
      },
      {
        "input": "691 442 567 87 985 822 352 988 704 876",
        "output": "3800\n4239\n8039\n-439"
      },
      {
        "input": "866 221 912 567 301 324 61 967 361 3",
        "output": "3986\n1535\n5521\n2451"
      },
      {
        "input": "990 524 823 185 487 730 76 385 829 69",
        "output": "4500\n3793\n8293\n707"
      },
      {
        "input": "642 646 400 646 231 799 826 60 251 226",
        "output": "2534\n3696\n6230\n-1162"
      },
      {
        "input": "572 187 720 612 686 793 694 933 773 563",
        "output": "2975\n4203\n7178\n-1228"
      },
      {
        "input": "270 108 266 557 551 488 172 538 668 758",
        "output": "1870\n3253\n5123\n-1383"
      },
      {
        "input": "508 839 613 854 397 614 944 154 883 168",
        "output": "3249\n4219\n7468\n-970"
      },
      {
        "input": "612 276 818 471 865 387 495 899 683 625",
        "output": "3748\n3146\n6894\n602"
      },
      {
        "input": "254 823 391 272 656 535 984 16 390 435",
        "output": "2524\n3563\n6087\n-1039"
      },
      {
        "input": "673 442 13 949 520 633 745 462 774 439",
        "output": "1290\n4200\n5490\n-2910"
      },
      {
        "input": "252 904 938 401 116 378 937 434 492 370",
        "output": "4307\n1825\n6132\n2482"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "0 0 0 0 0 0 0 0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-robot-battery",
    "after": "min-two",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "機器人雙電池管理",
      "en": "Robot dual battery"
    },
    "description": {
      "zh": "兩顆電池容量 A、B，安全保留各 10 單位，先用較大電池（同容量先 A），不足才用另一顆。需求 d 若不足則不啟動、兩顆不消耗。輸出是否啟動及各剩餘容量。",
      "en": "Two batteries A,B reserve 10 units each. Use the larger first (A on tie), then the other. If combined usable energy cannot meet d, do not start or consume energy."
    },
    "input": {
      "zh": "A B d；容量 10–1000，需求 0–2000。",
      "en": "A B d; capacities 10–1000, demand 0–2000."
    },
    "output": {
      "zh": "三行：1 啟動／0 拒絕、A 剩餘、B 剩餘。",
      "en": "Three lines: 1 start/0 reject, remaining A, remaining B."
    },
    "hint": {
      "zh": "先判斷總可用容量，再分配消耗量。",
      "en": "Check combined usable capacity before distributing demand."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread d:Int\nua = a - 10\nub = b - 10\nok = 0\nif d <= ua + ub\n    ok = 1\n    if a >= b\n        if d <= ua\n            a -= d\n        else\n            a = 10\n            b -= d - ua\n    else\n        if d <= ub\n            b -= d\n        else\n            b = 10\n            a -= d - ub\nsay ok\nsay a\nsay b",
    "cases": [
      {
        "input": "10 10 0",
        "output": "1\n10\n10"
      },
      {
        "input": "1000 1000 2000",
        "output": "0\n1000\n1000"
      },
      {
        "input": "10 10 1",
        "output": "0\n10\n10"
      },
      {
        "input": "20 20 11",
        "output": "1\n10\n19"
      },
      {
        "input": "20 30 30",
        "output": "1\n10\n10"
      },
      {
        "input": "883 538 1198",
        "output": "1\n10\n213"
      },
      {
        "input": "493 416 1371",
        "output": "0\n493\n416"
      },
      {
        "input": "920 749 1255",
        "output": "1\n10\n404"
      },
      {
        "input": "493 562 1968",
        "output": "0\n493\n562"
      },
      {
        "input": "34 192 1112",
        "output": "0\n34\n192"
      },
      {
        "input": "972 766 460",
        "output": "1\n512\n766"
      },
      {
        "input": "567 531 938",
        "output": "1\n10\n150"
      },
      {
        "input": "195 464 1738",
        "output": "0\n195\n464"
      },
      {
        "input": "373 208 1562",
        "output": "0\n373\n208"
      },
      {
        "input": "65 723 683",
        "output": "1\n65\n40"
      },
      {
        "input": "863 173 793",
        "output": "1\n70\n173"
      },
      {
        "input": "870 629 1026",
        "output": "1\n10\n463"
      },
      {
        "input": "952 412 1088",
        "output": "1\n10\n266"
      },
      {
        "input": "594 48 760",
        "output": "0\n594\n48"
      },
      {
        "input": "643 459 601",
        "output": "1\n42\n459"
      },
      {
        "input": "113 448 1282",
        "output": "0\n113\n448"
      },
      {
        "input": "689 219 1488",
        "output": "0\n689\n219"
      },
      {
        "input": "22 724 87",
        "output": "1\n22\n637"
      },
      {
        "input": "622 639 241",
        "output": "1\n622\n398"
      },
      {
        "input": "728 138 209",
        "output": "1\n519\n138"
      },
      {
        "input": "626 356 444",
        "output": "1\n182\n356"
      },
      {
        "input": "751 984 1736",
        "output": "0\n751\n984"
      },
      {
        "input": "444 13 1097",
        "output": "0\n444\n13"
      },
      {
        "input": "342 426 101",
        "output": "1\n342\n325"
      },
      {
        "input": "855 901 1635",
        "output": "1\n111\n10"
      },
      {
        "input": "83 294 693",
        "output": "0\n83\n294"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "10 10",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-contest-eligibility",
    "after": "multiple",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "校園才藝競賽資格審核",
      "en": "School talent contest qualification"
    },
    "description": {
      "zh": "三個評分為初演、技巧、舞台表現，各 0–100。任何低於 60 不合格；缺件數不為 0 也不合格；平均至少 80 且合格者晉級，總分至少 270 者另獲優秀。輸出加權以外的原始總分、最低分及資格代碼。",
      "en": "Three scores are preliminary performance, technique, stage presence. Any below 60 or any missing document disqualifies. Eligible total at least 240 advances; at least 270 earns distinction."
    },
    "input": {
      "zh": "r p o m；分數 0–100，缺件數 0–3。",
      "en": "r p o m; scores 0–100, missing documents 0–3."
    },
    "output": {
      "zh": "三行：總分、最低分、代碼（0 不合格、1 合格未晉級、2 晉級、3 優秀）。",
      "en": "Three lines: total, minimum, code (0 disqualified,1 eligible,2 advances,3 distinction)."
    },
    "hint": {
      "zh": "先處理否決條件，再判總分門檻。",
      "en": "Apply disqualifiers before score thresholds."
    },
    "starter": "# Your code\n",
    "solution": "read r:Int\nread p:Int\nread o:Int\nread m:Int\ntotal = r + p + o\nlow = r\nif p < low\n    low = p\nif o < low\n    low = o\ncode = 0\nif low >= 60 and m == 0\n    code = 1\n    if total >= 270\n        code = 3\n    else if total >= 240\n        code = 2\nsay total\nsay low\nsay code",
    "cases": [
      {
        "input": "0 0 0 0",
        "output": "0\n0\n0"
      },
      {
        "input": "100 100 100 3",
        "output": "300\n100\n0"
      },
      {
        "input": "60 90 90 0",
        "output": "240\n60\n2"
      },
      {
        "input": "90 90 90 0",
        "output": "270\n90\n3"
      },
      {
        "input": "59 100 100 0",
        "output": "259\n59\n0"
      },
      {
        "input": "100 100 100 1",
        "output": "300\n100\n0"
      },
      {
        "input": "80 80 79 0",
        "output": "239\n79\n1"
      },
      {
        "input": "49 52 1 3",
        "output": "102\n1\n0"
      },
      {
        "input": "71 0 78 3",
        "output": "149\n0\n0"
      },
      {
        "input": "46 80 91 3",
        "output": "217\n46\n0"
      },
      {
        "input": "18 22 65 3",
        "output": "105\n18\n0"
      },
      {
        "input": "80 92 97 3",
        "output": "269\n80\n0"
      },
      {
        "input": "4 86 58 3",
        "output": "148\n4\n0"
      },
      {
        "input": "79 61 97 3",
        "output": "237\n61\n0"
      },
      {
        "input": "82 14 35 3",
        "output": "131\n14\n0"
      },
      {
        "input": "13 14 29 3",
        "output": "56\n13\n0"
      },
      {
        "input": "91 75 24 3",
        "output": "190\n24\n0"
      },
      {
        "input": "32 4 1 3",
        "output": "37\n1\n0"
      },
      {
        "input": "64 88 55 3",
        "output": "207\n55\n0"
      },
      {
        "input": "61 62 22 3",
        "output": "145\n22\n0"
      },
      {
        "input": "21 86 77 3",
        "output": "184\n21\n0"
      },
      {
        "input": "29 90 36 3",
        "output": "155\n29\n0"
      },
      {
        "input": "62 14 36 3",
        "output": "112\n14\n0"
      },
      {
        "input": "64 43 14 3",
        "output": "121\n14\n0"
      },
      {
        "input": "53 19 21 3",
        "output": "93\n19\n0"
      },
      {
        "input": "38 83 46 3",
        "output": "167\n38\n0"
      },
      {
        "input": "82 5 29 3",
        "output": "116\n5\n0"
      },
      {
        "input": "57 10 89 3",
        "output": "156\n10\n0"
      },
      {
        "input": "100 77 0 3",
        "output": "177\n0\n0"
      },
      {
        "input": "33 50 18 3",
        "output": "101\n18\n0"
      },
      {
        "input": "2 27 83 3",
        "output": "112\n2\n0"
      },
      {
        "input": "30 40 36 3",
        "output": "106\n30\n0"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "0 0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-calendar",
    "after": "right-triangle",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "校園活動日期計算",
      "en": "Campus event date"
    },
    "description": {
      "zh": "給西元日期，依公曆判斷閏年、該月天數及隔天日期。若日數超出該月範圍，輸出 INVALID。月份與年份輸入均有效。",
      "en": "Given a Gregorian date, determine leap year, days in month and tomorrow. Invalid day numbers output INVALID. Year and month are valid."
    },
    "input": {
      "zh": "y m d；1900≤y≤2099，1≤m≤12，0≤d≤32。",
      "en": "y m d; 1900–2099, month 1–12, day 0–32."
    },
    "output": {
      "zh": "若無效只輸出 INVALID；否則五行：閏年 1/0、該月天數、隔天年、月、日。",
      "en": "If invalid print INVALID only; otherwise five lines: leap 1/0, days in month, tomorrow year, month, day."
    },
    "hint": {
      "zh": "先計算月長，再處理跨月與跨年。",
      "en": "Calculate month length before handling month and year rollover."
    },
    "starter": "# Your code\n",
    "solution": "read y:Int\nread m:Int\nread d:Int\nleap = 0\nif y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)\n    leap = 1\ndays = 31\nif m == 2\n    days = 28 + leap\nelse if m == 4 or m == 6 or m == 9 or m == 11\n    days = 30\nif d < 1 or d > days\n    say \"INVALID\"\nelse\n    d += 1\n    if d > days\n        d = 1\n        m += 1\n        if m > 12\n            m = 1\n            y += 1\n    say leap\n    say days\n    say y\n    say m\n    say d",
    "cases": [
      {
        "input": "1900 1 0",
        "output": "INVALID"
      },
      {
        "input": "2099 12 32",
        "output": "INVALID"
      },
      {
        "input": "1900 2 29",
        "output": "INVALID"
      },
      {
        "input": "2000 2 29",
        "output": "1\n29\n2000\n3\n1"
      },
      {
        "input": "2024 2 28",
        "output": "1\n29\n2024\n2\n29"
      },
      {
        "input": "2023 2 28",
        "output": "0\n28\n2023\n3\n1"
      },
      {
        "input": "2099 12 31",
        "output": "0\n31\n2100\n1\n1"
      },
      {
        "input": "2024 4 30",
        "output": "1\n30\n2024\n5\n1"
      },
      {
        "input": "2024 4 31",
        "output": "INVALID"
      },
      {
        "input": "1974 6 10",
        "output": "0\n30\n1974\n6\n11"
      },
      {
        "input": "1975 11 30",
        "output": "0\n30\n1975\n12\n1"
      },
      {
        "input": "1956 8 13",
        "output": "1\n31\n1956\n8\n14"
      },
      {
        "input": "1941 5 19",
        "output": "0\n31\n1941\n5\n20"
      },
      {
        "input": "1938 6 16",
        "output": "0\n30\n1938\n6\n17"
      },
      {
        "input": "2083 7 23",
        "output": "0\n31\n2083\n7\n24"
      },
      {
        "input": "2000 4 20",
        "output": "1\n30\n2000\n4\n21"
      },
      {
        "input": "1945 1 20",
        "output": "0\n31\n1945\n1\n21"
      },
      {
        "input": "1950 2 17",
        "output": "0\n28\n1950\n2\n18"
      },
      {
        "input": "1959 7 1",
        "output": "0\n31\n1959\n7\n2"
      },
      {
        "input": "2092 12 2",
        "output": "1\n31\n2092\n12\n3"
      },
      {
        "input": "2029 9 7",
        "output": "0\n30\n2029\n9\n8"
      },
      {
        "input": "2010 6 31",
        "output": "INVALID"
      },
      {
        "input": "2091 11 3",
        "output": "0\n30\n2091\n11\n4"
      },
      {
        "input": "2000 4 18",
        "output": "1\n30\n2000\n4\n19"
      },
      {
        "input": "1913 1 18",
        "output": "0\n31\n1913\n1\n19"
      },
      {
        "input": "1966 2 9",
        "output": "0\n28\n1966\n2\n10"
      },
      {
        "input": "1975 11 16",
        "output": "0\n30\n1975\n11\n17"
      },
      {
        "input": "1924 12 5",
        "output": "1\n31\n1924\n12\n6"
      },
      {
        "input": "1949 5 14",
        "output": "0\n31\n1949\n5\n15"
      },
      {
        "input": "1930 6 30",
        "output": "0\n30\n1930\n7\n1"
      },
      {
        "input": "1979 3 23",
        "output": "0\n31\n1979\n3\n24"
      },
      {
        "input": "1968 8 0",
        "output": "INVALID"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1900 1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-online-shop",
    "after": "password",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "網購折扣與運費最佳化",
      "en": "Online shopping checkout"
    },
    "description": {
      "zh": "商品原價 p、數量 n。會員 m=1 且原價總額至少 1000 折 100；優惠券 c=1 且原價總額至少 600 折 60。兩優惠擇較大，不疊加。折後金額達 500 免運，否則加 60；急件 e=1 一律另加 80。",
      "en": "Unit price p and quantity n. Member m=1 gets 100 off if subtotal ≥1000; coupon c=1 gets 60 off if subtotal ≥600. Use the larger discount only. Post-discount subtotal ≥500 ships free, otherwise 60; express e=1 adds 80."
    },
    "input": {
      "zh": "p n m c e；p 0–1000，n 1–10，其餘 0 或 1。",
      "en": "p n m c e; p 0–1000, n 1–10; flags 0 or 1."
    },
    "output": {
      "zh": "四行：原價、折扣、運費、實付。",
      "en": "Four lines: subtotal, discount, shipping, final payment."
    },
    "hint": {
      "zh": "用折後金額而非原價決定免運。",
      "en": "Free shipping depends on the discounted subtotal."
    },
    "starter": "# Your code\n",
    "solution": "read p:Int\nread n:Int\nread m:Int\nread c:Int\nread e:Int\nsubtotal = p * n\ndiscount = 0\nif c == 1 and subtotal >= 600\n    discount = 60\nif m == 1 and subtotal >= 1000\n    discount = 100\nafter = subtotal - discount\nshipping = 0\nif after < 500\n    shipping = 60\nif e == 1\n    shipping += 80\ntotal = after + shipping\nsay subtotal\nsay discount\nsay shipping\nsay total",
    "cases": [
      {
        "input": "0 1 0 0 0",
        "output": "0\n0\n60\n60"
      },
      {
        "input": "1000 10 1 1 1",
        "output": "10000\n100\n80\n9980"
      },
      {
        "input": "499 1 0 0 0",
        "output": "499\n0\n60\n559"
      },
      {
        "input": "500 1 1 1 1",
        "output": "500\n0\n80\n580"
      },
      {
        "input": "600 1 0 1 0",
        "output": "600\n60\n0\n540"
      },
      {
        "input": "1000 1 1 1 0",
        "output": "1000\n100\n0\n900"
      },
      {
        "input": "158 3 1 0 1",
        "output": "474\n0\n140\n614"
      },
      {
        "input": "771 6 0 1 0",
        "output": "4626\n60\n0\n4566"
      },
      {
        "input": "938 7 1 0 1",
        "output": "6566\n100\n80\n6546"
      },
      {
        "input": "929 10 0 1 0",
        "output": "9290\n60\n0\n9230"
      },
      {
        "input": "11 9 1 0 1",
        "output": "99\n0\n140\n239"
      },
      {
        "input": "438 4 0 1 0",
        "output": "1752\n60\n0\n1692"
      },
      {
        "input": "954 5 1 0 1",
        "output": "4770\n100\n80\n4750"
      },
      {
        "input": "49 8 0 1 0",
        "output": "392\n0\n60\n452"
      },
      {
        "input": "755 9 1 0 1",
        "output": "6795\n100\n80\n6775"
      },
      {
        "input": "634 6 0 1 0",
        "output": "3804\n60\n0\n3744"
      },
      {
        "input": "8 9 1 0 1",
        "output": "72\n0\n140\n212"
      },
      {
        "input": "121 4 0 1 0",
        "output": "484\n0\n60\n544"
      },
      {
        "input": "779 1 1 0 1",
        "output": "779\n0\n80\n859"
      },
      {
        "input": "51 8 0 1 0",
        "output": "408\n0\n60\n468"
      },
      {
        "input": "123 1 1 0 1",
        "output": "123\n0\n140\n263"
      },
      {
        "input": "585 4 0 1 0",
        "output": "2340\n60\n0\n2280"
      },
      {
        "input": "513 7 1 0 1",
        "output": "3591\n100\n80\n3571"
      },
      {
        "input": "504 10 0 1 0",
        "output": "5040\n60\n0\n4980"
      },
      {
        "input": "744 7 1 0 1",
        "output": "5208\n100\n80\n5188"
      },
      {
        "input": "666 4 0 1 0",
        "output": "2664\n60\n0\n2604"
      },
      {
        "input": "801 5 1 0 1",
        "output": "4005\n100\n80\n3985"
      },
      {
        "input": "379 4 0 1 0",
        "output": "1516\n60\n0\n1456"
      },
      {
        "input": "44 1 1 0 1",
        "output": "44\n0\n140\n184"
      },
      {
        "input": "743 6 0 1 0",
        "output": "4458\n60\n0\n4398"
      },
      {
        "input": "321 7 1 0 1",
        "output": "2247\n100\n80\n2227"
      },
      {
        "input": "942 10 0 1 0",
        "output": "9420\n60\n0\n9360"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "0 1 0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-rescue-dispatch",
    "after": "max-three",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "救援站資源分配",
      "en": "Rescue dispatch"
    },
    "description": {
      "zh": "三站救援人員 A B C，各有相同任務需求 d。只從人數最多的可用站派遣 d 人，平手優先 A 再 B 再 C；若沒有足夠人員則不派遣。另輸出派遣後最大與最小人數的差。",
      "en": "Choose the largest of three staffing pools A,B,C that can supply d, ties A then B then C. If none can supply d, dispatch nobody. Report spread after dispatch."
    },
    "input": {
      "zh": "A B C d，0–1000，d≥1。",
      "en": "A B C d, 0–1000, d≥1."
    },
    "output": {
      "zh": "五行：站號 0/1/2/3，A B C 剩餘各一行，極差。",
      "en": "Five lines: station 0/1/2/3, remaining A,B,C, spread."
    },
    "hint": {
      "zh": "先找最大值與站號，派遣後重新計算最大最小。",
      "en": "Find the largest with tie-breaking, then recompute extrema after dispatch."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nbest = a\nstation = 1\nif b > best\n    best = b\n    station = 2\nif c > best\n    best = c\n    station = 3\nif best < d\n    station = 0\nelse if station == 1\n    a -= d\nelse if station == 2\n    b -= d\nelse\n    c -= d\nhigh = a\nlow = a\nif b > high\n    high = b\nif c > high\n    high = c\nif b < low\n    low = b\nif c < low\n    low = c\nsay station\nsay a\nsay b\nsay c\nsay high - low",
    "cases": [
      {
        "input": "0 0 0 1",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "1000 1000 1000 1000",
        "output": "1\n0\n1000\n1000\n1000"
      },
      {
        "input": "10 10 10 10",
        "output": "1\n0\n10\n10\n10"
      },
      {
        "input": "1 1 1 2",
        "output": "0\n1\n1\n1\n0"
      },
      {
        "input": "0 10 10 1",
        "output": "2\n0\n9\n10\n10"
      },
      {
        "input": "763 630 721 957",
        "output": "0\n763\n630\n721\n133"
      },
      {
        "input": "103 302 79 417",
        "output": "0\n103\n302\n79\n223"
      },
      {
        "input": "401 929 206 69",
        "output": "2\n401\n860\n206\n654"
      },
      {
        "input": "714 849 105 713",
        "output": "2\n714\n136\n105\n609"
      },
      {
        "input": "586 421 195 629",
        "output": "0\n586\n421\n195\n391"
      },
      {
        "input": "832 193 691 25",
        "output": "1\n807\n193\n691\n614"
      },
      {
        "input": "606 761 553 677",
        "output": "2\n606\n84\n553\n522"
      },
      {
        "input": "116 187 404 481",
        "output": "0\n116\n187\n404\n288"
      },
      {
        "input": "552 925 191 117",
        "output": "2\n552\n808\n191\n617"
      },
      {
        "input": "942 120 207 409",
        "output": "1\n533\n120\n207\n413"
      },
      {
        "input": "822 467 614 237",
        "output": "1\n585\n467\n614\n147"
      },
      {
        "input": "460 222 238 561",
        "output": "0\n460\n222\n238\n238"
      },
      {
        "input": "958 146 484 397",
        "output": "1\n561\n146\n484\n415"
      },
      {
        "input": "861 201 572 729",
        "output": "1\n132\n201\n572\n440"
      },
      {
        "input": "251 304 30 293",
        "output": "2\n251\n11\n30\n240"
      },
      {
        "input": "249 581 483 121",
        "output": "2\n249\n460\n483\n234"
      },
      {
        "input": "734 521 671 429",
        "output": "1\n305\n521\n671\n366"
      },
      {
        "input": "767 319 359 537",
        "output": "1\n230\n319\n359\n129"
      },
      {
        "input": "163 24 756 421",
        "output": "3\n163\n24\n335\n311"
      },
      {
        "input": "525 174 444 417",
        "output": "1\n108\n174\n444\n336"
      },
      {
        "input": "832 329 150 845",
        "output": "0\n832\n329\n150\n682"
      },
      {
        "input": "780 876 851 465",
        "output": "2\n780\n411\n851\n440"
      },
      {
        "input": "84 913 414 101",
        "output": "2\n84\n812\n414\n728"
      },
      {
        "input": "11 951 75 369",
        "output": "2\n11\n582\n75\n571"
      },
      {
        "input": "892 787 482 821",
        "output": "1\n71\n787\n482\n716"
      },
      {
        "input": "870 447 776 689",
        "output": "1\n181\n447\n776\n595"
      },
      {
        "input": "42 778 900 405",
        "output": "3\n42\n778\n495\n736"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "0 0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-savings",
    "after": "sum-squares",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "存錢挑戰與獎勵",
      "en": "Savings challenge"
    },
    "description": {
      "zh": "第 i 天存 b+i×s 元；每 7 天額外存 100，每天存款大於等於 200 再加 20。這兩種獎勵可疊加（門檻以基本存款計）。求總額、首次達目標 g 的天數（未達為 -1）、獎勵總額。",
      "en": "Day i deposit b+i*s, plus 100 each 7th day and 20 if the base deposit is at least 200. Bonuses stack. Report savings, first day reaching g (or -1), and total bonuses."
    },
    "input": {
      "zh": "n b s g；1≤n≤365，0≤b,s≤100，1≤g≤10000000。",
      "en": "n b s g; n 1–365, b,s 0–100, g 1–10000000."
    },
    "output": {
      "zh": "三行：總額、首次達標日、獎勵總額。",
      "en": "Three lines: total, first target day, bonuses."
    },
    "hint": {
      "zh": "累積金額與首次達標日要分開更新。",
      "en": "Track total and first threshold crossing separately."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread b:Int\nread s:Int\nread g:Int\ntotal = 0\nbonus_total = 0\nfirst = -1\nfor i in 1..n\n    daily = b + i * s\n    bonus = 0\n    if i % 7 == 0\n        bonus += 100\n    if daily >= 200\n        bonus += 20\n    total += daily + bonus\n    bonus_total += bonus\n    if first == -1 and total >= g\n        first = i\nsay total\nsay first\nsay bonus_total",
    "cases": [
      {
        "input": "1 0 0 1",
        "output": "0\n-1\n0"
      },
      {
        "input": "365 100 100 10000000",
        "output": "6728500\n-1\n12500"
      },
      {
        "input": "7 0 0 100",
        "output": "100\n7\n100"
      },
      {
        "input": "1 100 100 220",
        "output": "220\n1\n20"
      },
      {
        "input": "6 0 0 1",
        "output": "0\n-1\n0"
      },
      {
        "input": "205 87 64 5026841",
        "output": "1376175\n-1\n6980"
      },
      {
        "input": "31 40 93 4667469",
        "output": "48368\n-1\n1000"
      },
      {
        "input": "278 89 16 3283137",
        "output": "654578\n-1\n9340"
      },
      {
        "input": "277 4 88 4138869",
        "output": "3398772\n-1\n9400"
      },
      {
        "input": "260 83 56 6381033",
        "output": "1930520\n-1\n8860"
      },
      {
        "input": "153 80 41 3823005",
        "output": "500381\n-1\n5120"
      },
      {
        "input": "279 75 92 6534545",
        "output": "3623905\n-1\n9460"
      },
      {
        "input": "44 46 41 8875589",
        "output": "44034\n-1\n1420"
      },
      {
        "input": "184 86 77 6062649",
        "output": "1332624\n-1\n6260"
      },
      {
        "input": "253 7 60 5882733",
        "output": "1938231\n-1\n8600"
      },
      {
        "input": "114 77 84 355553",
        "output": "563258\n91\n3860"
      },
      {
        "input": "340 46 2 657685",
        "output": "141660\n-1\n10080"
      },
      {
        "input": "261 100 93 3279881",
        "output": "3214763\n-1\n8900"
      },
      {
        "input": "119 8 70 8214845",
        "output": "504792\n-1\n4040"
      },
      {
        "input": "238 48 96 9335985",
        "output": "2749900\n-1\n8140"
      },
      {
        "input": "306 48 31 215397",
        "output": "1481129\n115\n10340"
      },
      {
        "input": "174 35 5 8450393",
        "output": "87455\n-1\n5240"
      },
      {
        "input": "34 5 46 4197773",
        "output": "28540\n-1\n1000"
      },
      {
        "input": "45 66 20 7782017",
        "output": "25050\n-1\n1380"
      },
      {
        "input": "42 47 29 5443253",
        "output": "29501\n-1\n1340"
      },
      {
        "input": "321 75 95 476713",
        "output": "4944670\n99\n10900"
      },
      {
        "input": "267 27 97 5593693",
        "output": "3486795\n-1\n9120"
      },
      {
        "input": "302 24 89 7056977",
        "output": "4089585\n-1\n10320"
      },
      {
        "input": "258 91 21 3708165",
        "output": "733769\n-1\n8660"
      },
      {
        "input": "302 100 0 3694585",
        "output": "34500\n-1\n4300"
      },
      {
        "input": "313 30 7 4594989",
        "output": "363557\n-1\n10180"
      },
      {
        "input": "62 99 78 7693217",
        "output": "160492\n-1\n2020"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1 0 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-bus-frequency",
    "after": "first-multiple",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "公車轉乘班次",
      "en": "Bus transfer schedule"
    },
    "description": {
      "zh": "A、B 公車在第 0 分鐘同時發車，之後每 a、b 分鐘發車。觀察第 1 至 T 分鐘，計算只有 A、只有 B、同時發車的分鐘數，以及首次同時發車時間（無則 -1）。",
      "en": "Buses A,B depart together at time zero, then every a,b minutes. For minutes 1..T count A-only, B-only, simultaneous and first simultaneous time or -1."
    },
    "input": {
      "zh": "a b T；1≤a,b≤100，1≤T≤10000。",
      "en": "a b T; a,b 1–100, T 1–10000."
    },
    "output": {
      "zh": "四行：A only、B only、both、first。",
      "en": "Four lines: A only, B only, both, first."
    },
    "hint": {
      "zh": "逐分鐘檢查兩種整除條件；同時發車不要算進單獨類別。",
      "en": "Check both divisibility conditions for each minute; don't double-count."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread t:Int\nonly_a = 0\nonly_b = 0\nboth = 0\nfirst = -1\nfor i in 1..t\n    if i % a == 0 and i % b == 0\n        both += 1\n        if first == -1\n            first = i\n    else if i % a == 0\n        only_a += 1\n    else if i % b == 0\n        only_b += 1\nsay only_a\nsay only_b\nsay both\nsay first",
    "cases": [
      {
        "input": "1 1 1",
        "output": "0\n0\n1\n1"
      },
      {
        "input": "100 100 10000",
        "output": "0\n0\n100\n100"
      },
      {
        "input": "2 3 5",
        "output": "2\n1\n0\n-1"
      },
      {
        "input": "2 3 6",
        "output": "2\n1\n1\n6"
      },
      {
        "input": "7 7 50",
        "output": "0\n0\n7\n7"
      },
      {
        "input": "32 39 3866",
        "output": "117\n96\n3\n1248"
      },
      {
        "input": "1 60 9111",
        "output": "8960\n0\n151\n60"
      },
      {
        "input": "78 81 2856",
        "output": "35\n34\n1\n2106"
      },
      {
        "input": "31 86 7757",
        "output": "248\n88\n2\n2666"
      },
      {
        "input": "64 19 5366",
        "output": "79\n278\n4\n1216"
      },
      {
        "input": "93 84 8739",
        "output": "90\n101\n3\n2604"
      },
      {
        "input": "74 65 5172",
        "output": "68\n78\n1\n4810"
      },
      {
        "input": "43 98 5065",
        "output": "116\n50\n1\n4214"
      },
      {
        "input": "32 95 5890",
        "output": "183\n61\n1\n3040"
      },
      {
        "input": "57 68 79",
        "output": "1\n1\n0\n-1"
      },
      {
        "input": "54 49 2624",
        "output": "48\n53\n0\n-1"
      },
      {
        "input": "7 54 4581",
        "output": "642\n72\n12\n378"
      },
      {
        "input": "76 71 3326",
        "output": "43\n46\n0\n-1"
      },
      {
        "input": "81 68 459",
        "output": "5\n6\n0\n-1"
      },
      {
        "input": "22 21 604",
        "output": "26\n27\n1\n462"
      },
      {
        "input": "15 86 2193",
        "output": "145\n24\n1\n1290"
      },
      {
        "input": "96 19 7802",
        "output": "77\n406\n4\n1824"
      },
      {
        "input": "77 4 8343",
        "output": "81\n2058\n27\n308"
      },
      {
        "input": "78 29 2152",
        "output": "27\n74\n0\n-1"
      },
      {
        "input": "7 66 7021",
        "output": "988\n91\n15\n462"
      },
      {
        "input": "48 95 102",
        "output": "2\n1\n0\n-1"
      },
      {
        "input": "93 52 851",
        "output": "9\n16\n0\n-1"
      },
      {
        "input": "62 57 8500",
        "output": "135\n147\n2\n3534"
      },
      {
        "input": "55 14 9353",
        "output": "158\n656\n12\n770"
      },
      {
        "input": "60 39 5954",
        "output": "92\n145\n7\n780"
      },
      {
        "input": "45 8 2095",
        "output": "41\n256\n5\n360"
      },
      {
        "input": "38 41 6288",
        "output": "161\n149\n4\n1558"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1 1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-factory",
    "after": "fibonacci",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "工廠生產與停機模擬",
      "en": "Factory production simulation"
    },
    "description": {
      "zh": "機器第一天產量 p，每天增加 s，最多 cap；每第 k 天維修，該天產量 0，但下一天的計畫產量仍按日增加。求總產量、維修日數、最高實際單日產量、首次累計達 g 的日數（未達 -1）。",
      "en": "Machine output begins p and rises by s per day, capped at cap. Every kth day is maintenance (zero), without changing the planned progression. Report total, maintenance days, peak actual output and first cumulative target day or -1."
    },
    "input": {
      "zh": "n p s cap k g；n 1–365，p,s 0–100，cap 1–1000，k 1–50，g 1–400000。",
      "en": "n p s cap k g; n 1–365, p,s 0–100, cap 1–1000, k 1–50, g 1–400000."
    },
    "output": {
      "zh": "四行：總量、維修日數、最高產量、首次達標日。",
      "en": "Four lines: total, maintenance days, peak, first target day."
    },
    "hint": {
      "zh": "計畫量與實際量分開，維修日不能更新最高產量。",
      "en": "Separate planned and actual output."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread p:Int\nread s:Int\nread cap:Int\nread k:Int\nread g:Int\ntotal = 0\nmaintenance = 0\npeak = 0\nfirst = -1\nfor day in 1..n\n    amount = p + (day - 1) * s\n    if amount > cap\n        amount = cap\n    if day % k == 0\n        amount = 0\n        maintenance += 1\n    total += amount\n    if amount > peak\n        peak = amount\n    if first == -1 and total >= g\n        first = day\nsay total\nsay maintenance\nsay peak\nsay first",
    "cases": [
      {
        "input": "1 0 0 1 1 1",
        "output": "0\n1\n0\n-1"
      },
      {
        "input": "365 100 100 1000 50 400000",
        "output": "353500\n7\n1000\n-1"
      },
      {
        "input": "10 100 10 50 1 1",
        "output": "0\n10\n0\n-1"
      },
      {
        "input": "3 2 3 10 2 10",
        "output": "10\n1\n8\n3"
      },
      {
        "input": "41 74 93 684 25 298654",
        "output": "25043\n1\n684\n-1"
      },
      {
        "input": "152 93 87 698 43 32508",
        "output": "101594\n3\n698\n52"
      },
      {
        "input": "19 37 29 216 21 204522",
        "output": "3460\n0\n216\n-1"
      },
      {
        "input": "281 21 75 958 35 197608",
        "output": "255203\n8\n958\n219"
      },
      {
        "input": "339 60 95 236 23 317046",
        "output": "76443\n14\n236\n-1"
      },
      {
        "input": "74 18 11 754 15 374164",
        "output": "29127\n4\n754\n-1"
      },
      {
        "input": "254 39 47 856 31 214338",
        "output": "203061\n8\n856\n-1"
      },
      {
        "input": "105 93 72 38 11 245760",
        "output": "3648\n9\n38\n-1"
      },
      {
        "input": "77 93 9 708 7 353998",
        "output": "28188\n11\n708\n-1"
      },
      {
        "input": "49 99 49 426 33 311980",
        "output": "19188\n1\n426\n-1"
      },
      {
        "input": "182 5 65 544 39 380698",
        "output": "94321\n4\n544\n-1"
      },
      {
        "input": "144 6 17 318 41 260504",
        "output": "41817\n3\n318\n-1"
      },
      {
        "input": "329 14 88 92 41 264486",
        "output": "29454\n8\n92\n-1"
      },
      {
        "input": "240 81 41 50 11 116676",
        "output": "10950\n21\n50\n-1"
      },
      {
        "input": "237 82 23 672 45 125810",
        "output": "148039\n5\n672\n203"
      },
      {
        "input": "241 86 62 518 23 96816",
        "output": "117936\n10\n518\n199"
      },
      {
        "input": "222 55 50 244 11 395390",
        "output": "48832\n20\n244\n-1"
      },
      {
        "input": "60 6 31 458 35 84956",
        "output": "23497\n1\n458\n-1"
      },
      {
        "input": "235 100 27 448 39 346698",
        "output": "100174\n6\n448\n-1"
      },
      {
        "input": "6 98 39 846 35 383176",
        "output": "1173\n0\n293\n-1"
      },
      {
        "input": "7 74 2 508 5 300118",
        "output": "478\n1\n86\n-1"
      },
      {
        "input": "78 10 56 954 25 189172",
        "output": "63118\n3\n954\n-1"
      },
      {
        "input": "243 32 90 360 7 154786",
        "output": "74468\n34\n360\n-1"
      },
      {
        "input": "122 94 65 838 15 4064",
        "output": "90894\n8\n838\n11"
      },
      {
        "input": "148 47 7 484 31 157870",
        "output": "56073\n4\n484\n-1"
      },
      {
        "input": "45 98 94 298 3 90124",
        "output": "8634\n15\n298\n-1"
      },
      {
        "input": "66 82 70 376 39 123898",
        "output": "23670\n1\n376\n-1"
      },
      {
        "input": "365 95 73 766 33 184568",
        "output": "267739\n11\n766\n253"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1 0 0 1 1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-festival-combos",
    "after": "strict-pairs",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "夜市餐券配餐",
      "en": "Night market meal combinations"
    },
    "description": {
      "zh": "主餐編號 1..a，價錢 30+10i；飲料編號 1..b，價錢 10+5j。選各一項，若 i+j 是偶數折 5 元。計算不超過預算 m 的組合數、總價正好 m 的組合數、可行最高價及達該最高價的組合數。無可行組合最高價 -1、數量 0。",
      "en": "Choose one main i (30+10i) and one drink j (10+5j). Even i+j earns 5 off. Count affordable combinations, exact-budget combinations, highest affordable price and its multiplicity; no feasible gives -1,0."
    },
    "input": {
      "zh": "a b m；1≤a,b≤50，0≤m≤1000。",
      "en": "a b m; a,b 1–50, m 0–1000."
    },
    "output": {
      "zh": "四行：可行數、剛好預算數、最高價、最高價數量。",
      "en": "Four lines: affordable count, exact count, maximum price, maximum count."
    },
    "hint": {
      "zh": "雙重迴圈枚舉，遇到更好的最高價時把計數重設。",
      "en": "Enumerate pairs; reset the multiplicity when a new best appears."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread m:Int\ncount = 0\nexact = 0\nbest = -1\nways = 0\nfor i in 1..a\n    for j in 1..b\n        cost = 30 + i * 10 + 10 + j * 5\n        if (i + j) % 2 == 0\n            cost -= 5\n        if cost <= m\n            count += 1\n            if cost == m\n                exact += 1\n            if cost > best\n                best = cost\n                ways = 1\n            else if cost == best\n                ways += 1\nsay count\nsay exact\nsay best\nsay ways",
    "cases": [
      {
        "input": "1 1 0",
        "output": "0\n0\n-1\n0"
      },
      {
        "input": "50 50 1000",
        "output": "2500\n0\n785\n2"
      },
      {
        "input": "1 1 49",
        "output": "0\n0\n-1\n0"
      },
      {
        "input": "1 1 50",
        "output": "1\n1\n50\n1"
      },
      {
        "input": "5 5 70",
        "output": "8\n3\n70\n3"
      },
      {
        "input": "27 10 342",
        "output": "265\n0\n340\n3"
      },
      {
        "input": "46 49 413",
        "output": "1201\n0\n410\n25"
      },
      {
        "input": "3 16 891",
        "output": "48\n0\n150\n1"
      },
      {
        "input": "28 7 628",
        "output": "196\n0\n355\n1"
      },
      {
        "input": "33 10 576",
        "output": "330\n0\n420\n1"
      },
      {
        "input": "36 49 37",
        "output": "0\n0\n-1\n0"
      },
      {
        "input": "5 20 159",
        "output": "86\n0\n155\n4"
      },
      {
        "input": "6 27 927",
        "output": "162\n0\n235\n1"
      },
      {
        "input": "43 50 353",
        "output": "913\n0\n350\n25"
      },
      {
        "input": "6 49 959",
        "output": "294\n0\n345\n1"
      },
      {
        "input": "13 48 927",
        "output": "624\n0\n410\n1"
      },
      {
        "input": "26 3 236",
        "output": "55\n0\n235\n1"
      },
      {
        "input": "45 4 470",
        "output": "167\n2\n470\n2"
      },
      {
        "input": "40 9 302",
        "output": "211\n0\n300\n4"
      },
      {
        "input": "37 24 785",
        "output": "888\n0\n530\n1"
      },
      {
        "input": "38 35 526",
        "output": "1278\n0\n525\n8"
      },
      {
        "input": "17 42 260",
        "output": "450\n17\n260\n17"
      },
      {
        "input": "2 1 377",
        "output": "2\n0\n65\n1"
      },
      {
        "input": "39 14 865",
        "output": "546\n0\n500\n1"
      },
      {
        "input": "24 37 635",
        "output": "888\n0\n465\n1"
      },
      {
        "input": "23 24 174",
        "output": "162\n0\n170\n12"
      },
      {
        "input": "14 9 799",
        "output": "126\n0\n225\n1"
      },
      {
        "input": "25 24 291",
        "output": "450\n0\n290\n12"
      },
      {
        "input": "12 49 440",
        "output": "588\n0\n405\n1"
      },
      {
        "input": "23 20 181",
        "output": "175\n0\n180\n10"
      },
      {
        "input": "20 39 10",
        "output": "0\n0\n-1\n0"
      },
      {
        "input": "15 12 671",
        "output": "180\n0\n250\n1"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1 1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-warehouse",
    "after": "range-product",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "倉庫進出貨模擬",
      "en": "Warehouse inventory simulation"
    },
    "description": {
      "zh": "初始庫存 s、容量 cap。每天到貨 a+i%3，超容量的部分退回；再依需求 b+i%5 出貨，不足則全部出貨並記缺貨量。統計總出貨、退貨、缺貨、最後庫存及首次缺貨日（無 -1）。",
      "en": "Initial stock s, capacity cap. Daily arrivals a+i%3 overflow and are returned; then demand b+i%5 is shipped up to stock, recording unmet demand. Report shipments, returns, shortage, final stock, first shortage day or -1."
    },
    "input": {
      "zh": "n s cap a b；n 1–365，s 0–100，cap 100–200，a,b 0–100。",
      "en": "n s cap a b; n 1–365, s 0–100, cap 100–200, a,b 0–100."
    },
    "output": {
      "zh": "五行：出貨、退貨、缺貨、最終庫存、首次缺貨日。",
      "en": "Five lines: shipped, returned, shortage, final stock, first shortage day."
    },
    "hint": {
      "zh": "嚴格按先到貨再出貨的順序模擬。",
      "en": "Simulate arrivals before shipments."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread stock:Int\nread cap:Int\nread a:Int\nread b:Int\nshipped = 0\nreturned = 0\nshortage = 0\nfirst = -1\nfor i in 1..n\n    arrivals = a + i % 3\n    stock += arrivals\n    if stock > cap\n        returned += stock - cap\n        stock = cap\n    demand = b + i % 5\n    sent = demand\n    if stock < demand\n        sent = stock\n        shortage += demand - stock\n        if first == -1\n            first = i\n    stock -= sent\n    shipped += sent\nsay shipped\nsay returned\nsay shortage\nsay stock\nsay first",
    "cases": [
      {
        "input": "1 0 100 0 0",
        "output": "1\n0\n0\n0\n-1"
      },
      {
        "input": "365 100 200 100 100",
        "output": "36962\n2\n268\n2\n99"
      },
      {
        "input": "3 0 100 0 100",
        "output": "3\n0\n303\n0\n1"
      },
      {
        "input": "3 100 100 100 0",
        "output": "6\n300\n0\n97\n-1"
      },
      {
        "input": "85 29 105 92 68",
        "output": "5950\n1947\n0\n37\n-1"
      },
      {
        "input": "238 9 125 62 48",
        "output": "11900\n3029\n0\n74\n-1"
      },
      {
        "input": "312 45 189 82 39",
        "output": "12791\n13002\n0\n148\n-1"
      },
      {
        "input": "189 21 159 94 14",
        "output": "3026\n14809\n0\n141\n-1"
      },
      {
        "input": "360 66 187 94 80",
        "output": "29520\n4639\n0\n107\n-1"
      },
      {
        "input": "147 63 188 70 18",
        "output": "2939\n7393\n0\n168\n-1"
      },
      {
        "input": "172 26 156 1 43",
        "output": "370\n0\n7369\n0\n1"
      },
      {
        "input": "64 69 199 69 9",
        "output": "706\n3657\n0\n186\n-1"
      },
      {
        "input": "56 33 187 52 36",
        "output": "2127\n725\n0\n150\n-1"
      },
      {
        "input": "55 3 191 17 56",
        "output": "993\n0\n2197\n0\n1"
      },
      {
        "input": "365 18 184 70 43",
        "output": "16425\n9368\n0\n141\n-1"
      },
      {
        "input": "169 37 108 8 16",
        "output": "1558\n0\n1486\n0\n4"
      },
      {
        "input": "200 17 156 47 58",
        "output": "9618\n0\n2382\n0\n2"
      },
      {
        "input": "257 19 165 7 80",
        "output": "2076\n0\n18997\n0\n1"
      },
      {
        "input": "149 47 162 96 78",
        "output": "11922\n2499\n0\n80\n-1"
      },
      {
        "input": "216 89 113 84 83",
        "output": "18359\n63\n0\n27\n-1"
      },
      {
        "input": "338 4 182 74 70",
        "output": "24336\n910\n0\n109\n-1"
      },
      {
        "input": "193 19 200 67 14",
        "output": "3088\n9872\n0\n183\n-1"
      },
      {
        "input": "31 46 164 24 84",
        "output": "821\n0\n1844\n0\n1"
      },
      {
        "input": "291 24 154 33 24",
        "output": "7565\n2224\n0\n129\n-1"
      },
      {
        "input": "176 70 169 88 84",
        "output": "15135\n516\n0\n84\n-1"
      },
      {
        "input": "331 77 174 26 87",
        "output": "9014\n0\n20444\n0\n2"
      },
      {
        "input": "129 63 160 18 1",
        "output": "389\n1970\n0\n155\n-1"
      },
      {
        "input": "100 42 154 99 76",
        "output": "7800\n2164\n0\n78\n-1"
      },
      {
        "input": "263 71 200 20 31",
        "output": "5595\n0\n3084\n0\n7"
      },
      {
        "input": "218 17 161 53 59",
        "output": "11790\n0\n1508\n0\n3"
      },
      {
        "input": "152 8 192 11 11",
        "output": "1833\n0\n142\n0\n9"
      },
      {
        "input": "98 87 117 45 11",
        "output": "1274\n3219\n0\n103\n-1"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1 0 100 0",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-ticket-code",
    "after": "palindrome",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "活動票券編號檢查",
      "en": "Event ticket checksum"
    },
    "description": {
      "zh": "票號為非負整數 n（不含前導零）。由右往左各位乘 1、3、1、3…；加權和能被 10 整除且票號為迴文才有效。0 視為一位數。輸出位數、反轉值、加權和、是否有效。",
      "en": "A nonnegative ticket number has no leading zeros. Weight digits from right 1,3,1,3…; valid if checksum divisible by 10 and palindrome. Zero has one digit. Report digit count, reverse, checksum, validity."
    },
    "input": {
      "zh": "n，0–999999999。",
      "en": "n, 0–999999999."
    },
    "output": {
      "zh": "四行：位數、反轉值、加權和、1/0。",
      "en": "Four lines: digits, reverse, checksum, valid 1/0."
    },
    "hint": {
      "zh": "每次取末位後更新權重與反轉數。",
      "en": "Extract each digit, update alternating weight and reverse."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\ndigits = 0\nrev = 0\nchecksum = 0\nweight = 1\nif n == 0\n    digits = 1\nwhile x > 0\n    d = x % 10\n    rev = rev * 10 + d\n    checksum += d * weight\n    digits += 1\n    weight = 4 - weight\n    x = (x - d) / 10\nvalid = 0\nif rev == n and checksum % 10 == 0\n    valid = 1\nsay digits\nsay rev\nsay checksum\nsay valid",
    "cases": [
      {
        "input": "0",
        "output": "1\n0\n0\n1"
      },
      {
        "input": "999999999",
        "output": "9\n999999999\n153\n0"
      },
      {
        "input": "1",
        "output": "1\n1\n1\n0"
      },
      {
        "input": "55",
        "output": "2\n55\n20\n1"
      },
      {
        "input": "1001",
        "output": "4\n1001\n4\n0"
      },
      {
        "input": "12321",
        "output": "5\n12321\n17\n0"
      },
      {
        "input": "100000000",
        "output": "9\n1\n1\n0"
      },
      {
        "input": "601928861",
        "output": "9\n168829106\n87\n0"
      },
      {
        "input": "975416664",
        "output": "9\n466614579\n94\n0"
      },
      {
        "input": "424478423",
        "output": "9\n324874424\n70\n0"
      },
      {
        "input": "315518538",
        "output": "9\n835815513\n73\n0"
      },
      {
        "input": "741914401",
        "output": "9\n104419147\n65\n0"
      },
      {
        "input": "509643788",
        "output": "9\n887346905\n84\n0"
      },
      {
        "input": "878157307",
        "output": "9\n703751878\n76\n0"
      },
      {
        "input": "995556126",
        "output": "9\n621655599\n92\n0"
      },
      {
        "input": "842718693",
        "output": "9\n396817248\n104\n0"
      },
      {
        "input": "451931648",
        "output": "9\n846139154\n79\n0"
      },
      {
        "input": "737799519",
        "output": "9\n915997737\n97\n0"
      },
      {
        "input": "198053170",
        "output": "9\n71350891\n72\n0"
      },
      {
        "input": "330960617",
        "output": "9\n716069033\n61\n0"
      },
      {
        "input": "549662004",
        "output": "9\n400266945\n60\n0"
      },
      {
        "input": "551351043",
        "output": "9\n340153155\n53\n0"
      },
      {
        "input": "421379718",
        "output": "9\n817973124\n72\n0"
      },
      {
        "input": "159767597",
        "output": "9\n795767951\n112\n0"
      },
      {
        "input": "136334760",
        "output": "9\n67433631\n65\n0"
      },
      {
        "input": "277775079",
        "output": "9\n970577772\n103\n0"
      },
      {
        "input": "131961626",
        "output": "9\n626169131\n65\n0"
      },
      {
        "input": "596003761",
        "output": "9\n167300695\n73\n0"
      },
      {
        "input": "38218076",
        "output": "8\n67081283\n75\n0"
      },
      {
        "input": "944304907",
        "output": "9\n709403449\n62\n0"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-digit-lottery",
    "after": "divisors",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "數字尋寶挑戰",
      "en": "Digit treasure hunt"
    },
    "description": {
      "zh": "從 1 到 n 找出數字各位和等於 k 且能被其各位和整除的數（k≥1）。輸出數量、總和、最小、最大；若無則最小最大皆 -1。",
      "en": "For 1..n find numbers whose digit sum is k and which are divisible by that sum (k≥1). Report count, sum, min and max; none gives -1 for both extrema."
    },
    "input": {
      "zh": "n k；1≤n≤10000，1≤k≤36。",
      "en": "n k; n 1–10000, k 1–36."
    },
    "output": {
      "zh": "四行：數量、總和、最小、最大。",
      "en": "Four lines: count, sum, minimum, maximum."
    },
    "hint": {
      "zh": "外層枚舉，內層用餘數拆數字。",
      "en": "Outer enumeration, inner digit extraction."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread k:Int\ncount = 0\ntotal = 0\nsmall = -1\nlarge = -1\nfor i in 1..n\n    x = i\n    digit_sum = 0\n    while x > 0\n        d = x % 10\n        digit_sum += d\n        x = (x - d) / 10\n    if digit_sum == k and i % k == 0\n        count += 1\n        total += i\n        if small == -1\n            small = i\n        large = i\nsay count\nsay total\nsay small\nsay large",
    "cases": [
      {
        "input": "1 1",
        "output": "1\n1\n1\n1"
      },
      {
        "input": "10000 36",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "1 36",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "100 9",
        "output": "10\n495\n9\n90"
      },
      {
        "input": "6479 22",
        "output": "17\n73238\n2398\n6358"
      },
      {
        "input": "1873 12",
        "output": "36\n32472\n48\n1812"
      },
      {
        "input": "7075 14",
        "output": "36\n120078\n266\n7070"
      },
      {
        "input": "6197 12",
        "output": "94\n249852\n48\n6132"
      },
      {
        "input": "3591 30",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "8105 4",
        "output": "12\n15528\n4\n4000"
      },
      {
        "input": "1883 2",
        "output": "6\n2442\n2\n1100"
      },
      {
        "input": "845 28",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "6463 2",
        "output": "7\n4442\n2\n2000"
      },
      {
        "input": "5041 24",
        "output": "12\n40968\n888\n4992"
      },
      {
        "input": "8195 10",
        "output": "60\n206790\n190\n8110"
      },
      {
        "input": "6101 36",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "8887 22",
        "output": "27\n149688\n2398\n8734"
      },
      {
        "input": "6857 8",
        "output": "24\n50952\n8\n6200"
      },
      {
        "input": "7547 30",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "6013 32",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "8463 14",
        "output": "40\n151634\n266\n8330"
      },
      {
        "input": "2097 32",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "4115 2",
        "output": "7\n4442\n2\n2000"
      },
      {
        "input": "5765 4",
        "output": "12\n15528\n4\n4000"
      },
      {
        "input": "8615 18",
        "output": "298\n1380114\n198\n8604"
      },
      {
        "input": "9769 20",
        "output": "15\n112080\n3980\n9740"
      },
      {
        "input": "779 18",
        "output": "15\n8208\n198\n774"
      },
      {
        "input": "1197 28",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "1279 22",
        "output": "0\n0\n-1\n-1"
      },
      {
        "input": "2977 8",
        "output": "16\n17624\n8\n2600"
      },
      {
        "input": "451 2",
        "output": "4\n332\n2\n200"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-prime-radio",
    "after": "square-test",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "無線電質數頻道",
      "en": "Prime radio channels"
    },
    "description": {
      "zh": "頻道編號 L..R。找所有質數，統計數量、總和、相鄰質數最大差距及最大差距第一次出現的左端頻道；少於兩個質數則差距 0、左端 -1。",
      "en": "Find primes in L..R. Report count, sum, largest gap between adjacent primes and its first left endpoint. Fewer than two primes gives gap 0 and endpoint -1."
    },
    "input": {
      "zh": "L R；1≤L≤R≤5000，R-L≤1000。",
      "en": "L R; 1≤L≤R≤5000, width ≤1000."
    },
    "output": {
      "zh": "四行：數量、總和、最大差距、左端。",
      "en": "Four lines: count, sum, maximum gap, left endpoint."
    },
    "hint": {
      "zh": "用試除判斷質數，記住上一個質數。",
      "en": "Use trial division and track the preceding prime."
    },
    "starter": "# Your code\n",
    "solution": "read l:Int\nread r:Int\ncount = 0\ntotal = 0\nprev = -1\ngap = 0\nleft = -1\nfor x in l..r\n    prime = x >= 2\n    d = 2\n    while d * d <= x\n        if x % d == 0\n            prime = false\n            break\n        d += 1\n    if prime\n        count += 1\n        total += x\n        if prev != -1\n            delta = x - prev\n            if delta > gap\n                gap = delta\n                left = prev\n        prev = x\nsay count\nsay total\nsay gap\nsay left",
    "cases": [
      {
        "input": "1 1",
        "output": "0\n0\n0\n-1"
      },
      {
        "input": "2 2",
        "output": "1\n2\n0\n-1"
      },
      {
        "input": "1 1001",
        "output": "168\n76127\n20\n887"
      },
      {
        "input": "4000 5000",
        "output": "119\n534629\n30\n4297"
      },
      {
        "input": "53 797",
        "output": "124\n49750\n18\n523"
      },
      {
        "input": "1479 2154",
        "output": "92\n166750\n24\n1669"
      },
      {
        "input": "2281 2453",
        "output": "25\n59115\n22\n2311"
      },
      {
        "input": "3995 4103",
        "output": "15\n60683\n22\n4027"
      },
      {
        "input": "765 1039",
        "output": "40\n36340\n20\n887"
      },
      {
        "input": "1871 2466",
        "output": "79\n171147\n24\n2179"
      },
      {
        "input": "3185 3977",
        "output": "99\n353969\n28\n3271"
      },
      {
        "input": "3299 3506",
        "output": "27\n91465\n22\n3469"
      },
      {
        "input": "37 831",
        "output": "134\n54838\n18\n523"
      },
      {
        "input": "3991 4784",
        "output": "92\n402430\n30\n4297"
      },
      {
        "input": "3577 3711",
        "output": "18\n65606\n16\n3643"
      },
      {
        "input": "2091 2933",
        "output": "107\n269371\n26\n2477"
      },
      {
        "input": "525 1131",
        "output": "90\n74942\n20\n887"
      },
      {
        "input": "63 321",
        "output": "48\n9022\n14\n113"
      },
      {
        "input": "3073 3161",
        "output": "7\n21737\n20\n3089"
      },
      {
        "input": "51 705",
        "output": "111\n39985\n18\n523"
      },
      {
        "input": "1461 1518",
        "output": "8\n11914\n12\n1499"
      },
      {
        "input": "1511 2401",
        "output": "118\n231320\n24\n1669"
      },
      {
        "input": "3497 3565",
        "output": "11\n38859\n12\n3499"
      },
      {
        "input": "187 554",
        "output": "59\n21233\n18\n523"
      },
      {
        "input": "3709 4023",
        "output": "39\n150981\n22\n3739"
      },
      {
        "input": "1807 2581",
        "output": "97\n212477\n26\n2477"
      },
      {
        "input": "3121 3925",
        "output": "100\n353190\n28\n3271"
      },
      {
        "input": "1027 1641",
        "output": "87\n116451\n34\n1327"
      },
      {
        "input": "1541 2109",
        "output": "75\n136195\n24\n1669"
      },
      {
        "input": "471 581",
        "output": "15\n7937\n18\n523"
      },
      {
        "input": "1593 2247",
        "output": "84\n160652\n24\n1669"
      },
      {
        "input": "3147 3890",
        "output": "93\n327355\n28\n3271"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-collatz-race",
    "after": "collatz",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "兩人數字縮減競賽",
      "en": "Collatz race"
    },
    "description": {
      "zh": "兩名玩家分別從 a、b 開始，偶數除 2、奇數乘 3 加 1，直到 1。各計步數及曾達最高值；若 1000 步仍未到 1，該玩家步數輸出 -1。以較少有效步數獲勝（-1 視為輸），同分輸出 0。",
      "en": "Two players start at a,b. Even halves, odd triples plus one until 1. Track steps and peak. If not at 1 after 1000 steps, steps=-1. Fewer valid steps wins; -1 loses, ties 0."
    },
    "input": {
      "zh": "a b，1–10000。",
      "en": "a b, 1–10000."
    },
    "output": {
      "zh": "五行：A 步數、A 最高、B 步數、B 最高、勝方 0/1/2。",
      "en": "Five lines: A steps, A peak, B steps, B peak, winner 0/1/2."
    },
    "hint": {
      "zh": "兩段模擬都必須有終止上限。",
      "en": "Both simulations need a step cap."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nsa = 0\npa = a\nwhile a != 1 and sa < 1000\n    if a % 2 == 0\n        a = a / 2\n    else\n        a = a * 3 + 1\n    sa += 1\n    if a > pa\n        pa = a\nif a != 1\n    sa = -1\nsb = 0\npb = b\nwhile b != 1 and sb < 1000\n    if b % 2 == 0\n        b = b / 2\n    else\n        b = b * 3 + 1\n    sb += 1\n    if b > pb\n        pb = b\nif b != 1\n    sb = -1\nwinner = 0\nif sa != sb\n    if sa == -1 or (sb != -1 and sb < sa)\n        winner = 2\n    else\n        winner = 1\nsay sa\nsay pa\nsay sb\nsay pb\nsay winner",
    "cases": [
      {
        "input": "1 1",
        "output": "0\n1\n0\n1\n0"
      },
      {
        "input": "10000 10000",
        "output": "29\n10000\n29\n10000\n0"
      },
      {
        "input": "1 2",
        "output": "0\n1\n1\n2\n1"
      },
      {
        "input": "27 27",
        "output": "111\n9232\n111\n9232\n0"
      },
      {
        "input": "27 3",
        "output": "111\n9232\n7\n16\n2"
      },
      {
        "input": "957 8684",
        "output": "54\n9232\n52\n10996\n2"
      },
      {
        "input": "8479 9542",
        "output": "83\n128788\n104\n39364\n1"
      },
      {
        "input": "9329 2992",
        "output": "122\n27988\n48\n2992\n2"
      },
      {
        "input": "1219 1658",
        "output": "132\n9232\n91\n9232\n2"
      },
      {
        "input": "837 5332",
        "output": "41\n2512\n116\n9232\n1"
      },
      {
        "input": "7415 3774",
        "output": "132\n50056\n38\n28672\n2"
      },
      {
        "input": "2521 1800",
        "output": "40\n8512\n55\n4372\n1"
      },
      {
        "input": "6507 9474",
        "output": "49\n29284\n60\n20248\n1"
      },
      {
        "input": "7597 9548",
        "output": "70\n22792\n104\n39364\n1"
      },
      {
        "input": "4847 8758",
        "output": "165\n209680\n215\n250504\n1"
      },
      {
        "input": "2385 5840",
        "output": "102\n39364\n98\n9232\n2"
      },
      {
        "input": "7699 7386",
        "output": "132\n34648\n70\n11080\n2"
      },
      {
        "input": "5829 884",
        "output": "36\n17488\n116\n9232\n1"
      },
      {
        "input": "4631 4478",
        "output": "108\n31264\n139\n51028\n1"
      },
      {
        "input": "6025 4904",
        "output": "93\n34324\n41\n4904\n2"
      },
      {
        "input": "3627 6610",
        "output": "56\n16324\n49\n25108\n2"
      },
      {
        "input": "813 7404",
        "output": "41\n2440\n132\n9376\n1"
      },
      {
        "input": "1071 3622",
        "output": "168\n10852\n69\n8152\n2"
      },
      {
        "input": "8353 6768",
        "output": "88\n67768\n36\n6768\n2"
      },
      {
        "input": "1475 6954",
        "output": "140\n9232\n31\n10432\n2"
      },
      {
        "input": "7013 6132",
        "output": "57\n21040\n49\n13120\n2"
      },
      {
        "input": "3671 6158",
        "output": "131\n24784\n155\n20788\n1"
      },
      {
        "input": "2809 6248",
        "output": "159\n21688\n124\n9232\n2"
      },
      {
        "input": "3691 5858",
        "output": "69\n16612\n98\n9232\n1"
      },
      {
        "input": "1149 4364",
        "output": "44\n4372\n46\n4912\n1"
      },
      {
        "input": "9855 5974",
        "output": "96\n959092\n49\n13444\n2"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  },
  {
    "id": "app-motor-sync",
    "after": "lcm",
    "category": "numbers",
    "level": 4,
    "title": {
      "zh": "三軸馬達同步週期",
      "en": "Three-axis motor synchronization"
    },
    "description": {
      "zh": "三顆步進馬達完成一次工作分別需 a,b,c 毫秒，皆從 0 開始。用最大公因數與最小公倍數求第一次三軸同時完成的時刻、各自完成次數，以及觀察 T 毫秒內三軸同步次數。",
      "en": "Three stepper motors cycle in a,b,c milliseconds, starting at 0. Find first common completion, each cycle count at that time, and number of common completions by T."
    },
    "input": {
      "zh": "a b c T；1≤a,b,c≤100，0≤T≤1000000。",
      "en": "a b c T; a,b,c 1–100, T 0–1000000."
    },
    "output": {
      "zh": "五行：同步時刻、A/B/C 次數各一行、T 內同步次數。",
      "en": "Five lines: common time, A/B/C counts, common completions by T."
    },
    "hint": {
      "zh": "先算 A、B 的 LCM，再與 C 合併；除法保持整數。",
      "en": "Compute LCM(A,B), then combine with C."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread t:Int\nx = a\ny = b\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\nab = a * b / x\nx = ab\ny = c\nwhile y != 0\n    r = x % y\n    x = y\n    y = r\nperiod = ab * c / x\nca = period / a\ncb = period / b\ncc = period / c\nrem = t % period\ntimes = (t - rem) / period\nsay period\nsay ca\nsay cb\nsay cc\nsay times",
    "cases": [
      {
        "input": "1 1 1 0",
        "output": "1\n1\n1\n1\n0"
      },
      {
        "input": "100 100 100 1000000",
        "output": "100\n1\n1\n1\n10000"
      },
      {
        "input": "2 3 5 29",
        "output": "30\n15\n10\n6\n0"
      },
      {
        "input": "2 3 5 30",
        "output": "30\n15\n10\n6\n1"
      },
      {
        "input": "97 89 83 1000000",
        "output": "716539\n7387\n8051\n8633\n1"
      },
      {
        "input": "49 24 15 553155",
        "output": "5880\n120\n245\n392\n94"
      },
      {
        "input": "65 16 95 274353",
        "output": "19760\n304\n1235\n208\n13"
      },
      {
        "input": "25 92 71 138339",
        "output": "163300\n6532\n1775\n2300\n0"
      },
      {
        "input": "69 64 71 651243",
        "output": "313536\n4544\n4899\n4416\n2"
      },
      {
        "input": "37 96 63 373808",
        "output": "74592\n2016\n777\n1184\n5"
      },
      {
        "input": "45 16 87 282444",
        "output": "20880\n464\n1305\n240\n13"
      },
      {
        "input": "61 8 31 345731",
        "output": "15128\n248\n1891\n488\n22"
      },
      {
        "input": "57 40 87 352724",
        "output": "66120\n1160\n1653\n760\n5"
      },
      {
        "input": "85 56 95 545069",
        "output": "90440\n1064\n1615\n952\n6"
      },
      {
        "input": "45 52 7 680739",
        "output": "16380\n364\n315\n2340\n41"
      },
      {
        "input": "97 32 79 304942",
        "output": "245216\n2528\n7663\n3104\n1"
      },
      {
        "input": "77 68 95 114490",
        "output": "497420\n6460\n7315\n5236\n0"
      },
      {
        "input": "73 24 27 450681",
        "output": "15768\n216\n657\n584\n28"
      },
      {
        "input": "5 100 3 547480",
        "output": "300\n60\n3\n100\n1824"
      },
      {
        "input": "25 32 79 718567",
        "output": "63200\n2528\n1975\n800\n11"
      },
      {
        "input": "77 20 59 443532",
        "output": "90860\n1180\n4543\n1540\n4"
      },
      {
        "input": "57 24 63 128260",
        "output": "9576\n168\n399\n152\n13"
      },
      {
        "input": "73 68 51 612326",
        "output": "14892\n204\n219\n292\n41"
      },
      {
        "input": "85 52 3 419915",
        "output": "13260\n156\n255\n4420\n31"
      },
      {
        "input": "57 28 35 493598",
        "output": "7980\n140\n285\n228\n61"
      },
      {
        "input": "53 36 15 296980",
        "output": "9540\n180\n265\n636\n31"
      },
      {
        "input": "89 56 91 62041",
        "output": "64792\n728\n1157\n712\n0"
      },
      {
        "input": "93 76 47 511695",
        "output": "332196\n3572\n4371\n7068\n1"
      },
      {
        "input": "49 44 95 833888",
        "output": "204820\n4180\n4655\n2156\n4"
      },
      {
        "input": "21 56 43 274259",
        "output": "7224\n344\n129\n168\n37"
      },
      {
        "input": "77 96 43 642181",
        "output": "317856\n4128\n3311\n7392\n2"
      },
      {
        "input": "81 76 67 97705",
        "output": "412452\n5092\n5427\n6156\n0"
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
        "input": "not_a_number",
        "reason": {
          "zh": "整數格式錯誤",
          "en": "Malformed integer"
        }
      },
      {
        "input": "1 1 1",
        "reason": {
          "zh": "缺少最後一個欄位",
          "en": "Missing final field"
        }
      }
    ],
    "mode": "native",
    "modules": []
  }
];
