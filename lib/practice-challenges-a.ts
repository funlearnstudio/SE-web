export const challengesA = [
  {
    "id": "challenge-market-budget",
    "after": "app-school-fair",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "校慶聯合採購預算",
      "en": "Fair joint purchasing"
    },
    "description": {
      "zh": "四個班級共同採購。每班訂購 x 份餐點、y 瓶飲料、z 份點心，另有全校公共運輸費 f。餐點每份 45 元、飲料 18 元、點心 27 元；四班各提供同樣的預算 b。供應商按每班訂單計價，運輸費只收一次。請製作一份財務報表，先列各類物資的總數與費用，再計算全校總預算、支出與結餘。結餘可為負，表示需要追加經費，不應截成零。最後計算每班平均分攤金額的整數部分及剩餘待分配的元數。所有金額均為整數，沒有稅金、折扣或額外費用。",
      "en": "Four classes order x meals, y drinks and z snacks each, at 45,18,27 per unit. One shared freight fee f. Each class supplies budget b. Report quantities, costs, total budget, spending, signed balance and quotient/remainder of equal four-way split."
    },
    "input": {
      "zh": "x y z f b，依序代表每班三種數量、全校運費、每班預算。x,y,z∈[0,1000]，f,b∈[0,100000]。",
      "en": "x y z f b, per-class quantities, shared freight, per-class budget. Quantities 0–1000; f,b 0–100000."
    },
    "output": {
      "zh": "十一行：餐數 X=4x、飲料 Y=4y、點心 Z=4z、餐費 45X、飲費18Y、點心費27Z、總預算 B=4b、總支出 T=45X+18Y+27Z+f、結餘 B−T、⌊T/4⌋、T mod 4。",
      "en": "11 lines: X,Y,Z,45X,18Y,27Z,B=4b,T=45X+18Y+27Z+f,B-T,floor(T/4),T mod 4."
    },
    "hint": {
      "zh": "把每種數量與費用分開計算，最後才做除法。",
      "en": "Separate quantities, costs and allocation."
    },
    "solution": "read x:Int\nread y:Int\nread z:Int\nread f:Int\nread b:Int\nmeals = 4 * x\ndrinks = 4 * y\nsnacks = 4 * z\nmeal_cost = meals * 45\ndrink_cost = drinks * 18\nsnack_cost = snacks * 27\nbudget = b * 4\ngoods = meal_cost + drink_cost + snack_cost\ntotal = goods + f\nbalance = budget - total\nr = total % 4\nshare = (total - r) / 4\nsay meals\nsay drinks\nsay snacks\nsay meal_cost\nsay drink_cost\nsay snack_cost\nsay budget\nsay total\nsay balance\nsay share\nsay r",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "1000 1000 1000 100000 100000",
        "output": "4000\n4000\n4000\n180000\n72000\n108000\n400000\n460000\n-60000\n115000\n0"
      },
      {
        "input": "0 0 0 3 0",
        "output": "0\n0\n0\n0\n0\n0\n0\n3\n-3\n0\n3"
      },
      {
        "input": "1 1 1 1 1",
        "output": "4\n4\n4\n180\n72\n108\n4\n361\n-357\n90\n1"
      },
      {
        "input": "488 589 148 36575 84905",
        "output": "1952\n2356\n592\n87840\n42408\n15984\n339620\n182807\n156813\n45701\n3"
      },
      {
        "input": "934 925 303 80752 71800",
        "output": "3736\n3700\n1212\n168120\n66600\n32724\n287200\n348196\n-60996\n87049\n0"
      },
      {
        "input": "456 506 885 18957 89459",
        "output": "1824\n2024\n3540\n82080\n36432\n95580\n357836\n233049\n124787\n58262\n1"
      },
      {
        "input": "430 996 626 28347 71453",
        "output": "1720\n3984\n2504\n77400\n71712\n67608\n285812\n245067\n40745\n61266\n3"
      },
      {
        "input": "155 34 958 24195 41886",
        "output": "620\n136\n3832\n27900\n2448\n103464\n167544\n158007\n9537\n39501\n3"
      },
      {
        "input": "183 56 827 28509 46865",
        "output": "732\n224\n3308\n32940\n4032\n89316\n187460\n154797\n32663\n38699\n1"
      },
      {
        "input": "646 679 773 20403 20643",
        "output": "2584\n2716\n3092\n116280\n48888\n83484\n82572\n269055\n-186483\n67263\n3"
      },
      {
        "input": "466 634 241 38867 78020",
        "output": "1864\n2536\n964\n83880\n45648\n26028\n312080\n194423\n117657\n48605\n3"
      },
      {
        "input": "263 923 837 41543 46191",
        "output": "1052\n3692\n3348\n47340\n66456\n90396\n184764\n245735\n-60971\n61433\n3"
      },
      {
        "input": "922 832 11 19189 57519",
        "output": "3688\n3328\n44\n165960\n59904\n1188\n230076\n246241\n-16165\n61560\n1"
      },
      {
        "input": "114 608 11 37669 57481",
        "output": "456\n2432\n44\n20520\n43776\n1188\n229924\n103153\n126771\n25788\n1"
      },
      {
        "input": "290 243 121 20932 91564",
        "output": "1160\n972\n484\n52200\n17496\n13068\n366256\n103696\n262560\n25924\n0"
      },
      {
        "input": "536 996 924 76129 39860",
        "output": "2144\n3984\n3696\n96480\n71712\n99792\n159440\n344113\n-184673\n86028\n1"
      },
      {
        "input": "767 716 455 84081 3742",
        "output": "3068\n2864\n1820\n138060\n51552\n49140\n14968\n322833\n-307865\n80708\n1"
      },
      {
        "input": "172 447 41 69623 22085",
        "output": "688\n1788\n164\n30960\n32184\n4428\n88340\n137195\n-48855\n34298\n3"
      },
      {
        "input": "274 658 386 56722 34479",
        "output": "1096\n2632\n1544\n49320\n47376\n41688\n137916\n195106\n-57190\n48776\n2"
      },
      {
        "input": "954 398 212 47737 71051",
        "output": "3816\n1592\n848\n171720\n28656\n22896\n284204\n271009\n13195\n67752\n1"
      },
      {
        "input": "202 425 815 76468 94731",
        "output": "808\n1700\n3260\n36360\n30600\n88020\n378924\n231448\n147476\n57862\n0"
      },
      {
        "input": "307 245 420 1268 17933",
        "output": "1228\n980\n1680\n55260\n17640\n45360\n71732\n119528\n-47796\n29882\n0"
      },
      {
        "input": "767 577 597 97331 97243",
        "output": "3068\n2308\n2388\n138060\n41544\n64476\n388972\n341411\n47561\n85352\n3"
      },
      {
        "input": "598 722 654 99752 93023",
        "output": "2392\n2888\n2616\n107640\n51984\n70632\n372092\n330008\n42084\n82502\n0"
      },
      {
        "input": "333 455 541 99523 74520",
        "output": "1332\n1820\n2164\n59940\n32760\n58428\n298080\n250651\n47429\n62662\n3"
      },
      {
        "input": "627 192 359 27803 45258",
        "output": "2508\n768\n1436\n112860\n13824\n38772\n181032\n193259\n-12227\n48314\n3"
      },
      {
        "input": "975 953 642 83213 94305",
        "output": "3900\n3812\n2568\n175500\n68616\n69336\n377220\n396665\n-19445\n99166\n1"
      },
      {
        "input": "951 522 470 19252 2855",
        "output": "3804\n2088\n1880\n171180\n37584\n50760\n11420\n278776\n-267356\n69694\n0"
      },
      {
        "input": "311 829 548 7588 83660",
        "output": "1244\n3316\n2192\n55980\n59688\n59184\n334640\n182440\n152200\n45610\n0"
      },
      {
        "input": "253 522 831 3882 27904",
        "output": "1012\n2088\n3324\n45540\n37584\n89748\n111616\n176754\n-65138\n44188\n2"
      },
      {
        "input": "126 504 206 70836 57975",
        "output": "504\n2016\n824\n22680\n36288\n22248\n231900\n152052\n79848\n38013\n0"
      },
      {
        "input": "980 250 168 86370 6218",
        "output": "3920\n1000\n672\n176400\n18000\n18144\n24872\n298914\n-274042\n74728\n2"
      },
      {
        "input": "278 196 352 69637 60232",
        "output": "1112\n784\n1408\n50040\n14112\n38016\n240928\n171805\n69123\n42951\n1"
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
        "input": "0 0 0 0",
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
    "id": "challenge-studio-panels",
    "after": "app-film-set",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "房間裝修板材與預算",
      "en": "Room renovation panel budgeting"
    },
    "description": {
      "zh": "房間以整數公分丈量。兩面牆尺寸為 w×h，另兩面為 d×h；板材標準尺寸固定 60×120 公分，施工規定每面獨立計算面積需求，允許切割但剩料不可跨牆使用，因此每面牆所需片數為牆面面積除以 7200 後向上取整。地板另使用 50×50 公分地磚，按總面積向上取整。每片牆板 280 元，每片地磚 90 元，另加固定施工費 f。請分別計算牆板、地磚的片數與剩餘面積，並輸出總成本。若恰好整除，不需要額外一片。此題只是面積模型，不考慮形狀切割、接縫與門窗。",
      "en": "A room has two w×h walls and two d×h walls in cm. Each wall independently needs ceil(area/7200) panels (60×120), floor needs ceil(wd/2500) tiles (50×50). No cross-wall reuse. Costs 280/panel,90/tile plus fee f. Report counts, surplus areas and total cost. This is an area model."
    },
    "input": {
      "zh": "w d h f，w,d,h 為 1–5000 公分，f 為 0–100000 元。",
      "en": "w d h f, dimensions 1–5000 cm and fee 0–100000."
    },
    "output": {
      "zh": "七行：長牆單面片數、短牆單面片數、總牆板片數、地磚片數、牆板多餘面積、地磚多餘面積、總成本。向上取整 ceil(x/k)=(x+k−1−((x+k−1) mod k))/k。",
      "en": "7 lines: panels per long wall, per short wall, total panels, floor tiles, surplus wall area, surplus floor area, total cost. Ceiling division as stated."
    },
    "hint": {
      "zh": "面積與材料片數分開；長短牆都乘二。",
      "en": "Round each wall separately."
    },
    "solution": "read w:Int\nread d:Int\nread h:Int\nread f:Int\na = w * h\nb = d * h\nfloor_area = w * d\nx = a + 7199\np = (x - x % 7200) / 7200\nx = b + 7199\nq = (x - x % 7200) / 7200\nx = floor_area + 2499\ntiles = (x - x % 2500) / 2500\npanels = 2 * (p + q)\nwall_area = 2 * (a + b)\nwaste_wall = panels * 7200 - wall_area\nwaste_floor = tiles * 2500 - floor_area\ntotal = panels * 280 + tiles * 90 + f\nsay p\nsay q\nsay panels\nsay tiles\nsay waste_wall\nsay waste_floor\nsay total",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 1 1 0",
        "output": "1\n1\n4\n1\n28796\n2499\n1210"
      },
      {
        "input": "5000 5000 5000 100000",
        "output": "3473\n3473\n13892\n10000\n22400\n0\n4889760"
      },
      {
        "input": "60 60 120 0",
        "output": "1\n1\n4\n2\n0\n1400\n1300"
      },
      {
        "input": "50 50 1 1",
        "output": "1\n1\n4\n1\n28600\n0\n1211"
      },
      {
        "input": "715 3740 2258 58325",
        "output": "225\n1173\n2796\n1070\n12420\n900\n937505"
      },
      {
        "input": "911 2964 3190 65596",
        "output": "404\n1314\n3436\n1081\n16700\n2296\n1124966"
      },
      {
        "input": "2895 374 2422 90462",
        "output": "974\n126\n2200\n434\n4964\n2270\n745522"
      },
      {
        "input": "2957 935 4736 29841",
        "output": "1946\n616\n5124\n1106\n27776\n205\n1564101"
      },
      {
        "input": "4463 3738 151 35199",
        "output": "94\n79\n346\n6674\n14498\n2306\n732739"
      },
      {
        "input": "673 1947 2656 79220",
        "output": "249\n719\n1936\n525\n21760\n2169\n668550"
      },
      {
        "input": "829 4143 1758 22495",
        "output": "203\n1012\n2430\n1374\n14448\n453\n826555"
      },
      {
        "input": "4753 2361 4365 90370",
        "output": "2882\n1432\n8628\n4489\n16380\n667\n2910220"
      },
      {
        "input": "3088 1205 1185 83931",
        "output": "509\n199\n1416\n1489\n20790\n1460\n614421"
      },
      {
        "input": "1599 2503 2166 81165",
        "output": "482\n753\n2470\n1601\n14136\n203\n916855"
      },
      {
        "input": "672 4116 369 91629",
        "output": "35\n211\n492\n1107\n8856\n1548\n329019"
      },
      {
        "input": "4929 3702 1317 79663",
        "output": "902\n678\n3160\n7299\n17946\n342\n1621373"
      },
      {
        "input": "3837 3531 1398 30981",
        "output": "746\n686\n2864\n5420\n19872\n1553\n1320701"
      },
      {
        "input": "1672 2503 3185 57989",
        "output": "740\n1108\n3696\n1675\n16450\n2484\n1243619"
      },
      {
        "input": "4343 588 2064 30134",
        "output": "1245\n169\n2828\n1022\n6432\n1316\n913954"
      },
      {
        "input": "3205 2632 721 29560",
        "output": "321\n264\n1170\n3375\n7046\n1940\n660910"
      },
      {
        "input": "918 2646 1567 13458",
        "output": "200\n576\n1552\n972\n4824\n972\n535498"
      },
      {
        "input": "350 802 1303 71907",
        "output": "64\n146\n420\n113\n21888\n1800\n199677"
      },
      {
        "input": "2346 2809 4612 82262",
        "output": "1503\n1800\n6606\n2636\n13480\n86\n2169182"
      },
      {
        "input": "949 1397 4098 6268",
        "output": "541\n796\n2674\n531\n24984\n1747\n802778"
      },
      {
        "input": "4827 2764 2301 73586",
        "output": "1543\n884\n4854\n5337\n15018\n672\n1913036"
      },
      {
        "input": "2264 2210 3041 32306",
        "output": "957\n934\n3782\n2002\n19532\n1560\n1271446"
      },
      {
        "input": "257 1729 1483 98708",
        "output": "53\n357\n820\n178\n13524\n647\n344328"
      },
      {
        "input": "448 4575 3374 35974",
        "output": "210\n2144\n4708\n820\n2396\n400\n1428014"
      },
      {
        "input": "2700 871 2486 61361",
        "output": "933\n301\n2468\n941\n14588\n800\n837091"
      },
      {
        "input": "1494 1317 2023 98411",
        "output": "420\n371\n1582\n788\n17094\n2402\n612291"
      },
      {
        "input": "4643 2190 2006 62225",
        "output": "1294\n611\n3810\n4068\n18004\n1830\n1495145"
      },
      {
        "input": "2536 2901 3766 84555",
        "output": "1327\n1518\n5690\n2943\n16516\n564\n1942625"
      },
      {
        "input": "2584 3958 4387 60175",
        "output": "1575\n2412\n7974\n4091\n13292\n28\n2661085"
      },
      {
        "input": "840 1389 2426 19652",
        "output": "284\n469\n1506\n467\n28092\n740\n483362"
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
    "id": "challenge-frame-storage",
    "after": "app-movie-timeline",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "動畫影格儲存分配",
      "en": "Animation frame storage"
    },
    "description": {
      "zh": "動畫有三段長度 a、b、c 秒，每秒 r 張影格。每張影格使用固定 s KB，影片合併時兩處轉場各重疊 t 秒；重疊部分只保留一份影格。每個儲存區塊大小 k KB，最後一塊未填滿仍必須配置完整區塊。請算原始三段各自的影格、合併後影格與省下的影格、實際資料大小、所需區塊數、分配大小及未用容量。使用十進位 KB 作為抽象單位，不需要換算成 bytes，亦不考慮壓縮。所有轉場都不會比原片段長。",
      "en": "Three clips a,b,c seconds at r frames/sec, s KB/frame, two t-second overlaps. Storage allocates k-KB blocks including partial last block. Report per-clip frames, merged and saved frames, size, blocks, allocated size and unused space."
    },
    "input": {
      "zh": "a b c r s t k；a,b,c 10–1000，r 1–60，s 1–100，t 0–5，k 1–1000。",
      "en": "a b c r s t k, durations 10–1000; r 1–60,s 1–100,t 0–5,k 1–1000."
    },
    "output": {
      "zh": "九行：三段各自影格 ar,br,cr；合併影格 F=(a+b+c−2t)r、省下 2tr、資料 D=Fs、區塊數 ⌈D/k⌉、配置量、未用量。",
      "en": "9 lines: ar,br,cr,F=(a+b+c-2t)r,2tr,D=Fs,ceil(D/k),allocated,unused."
    },
    "hint": {
      "zh": "先扣轉場重疊，再進行區塊向上取整。",
      "en": "Deduct overlap before block allocation."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread r:Int\nread s:Int\nread t:Int\nread k:Int\nfa = a * r\nfb = b * r\nfc = c * r\nsaved = 2 * t * r\nframes = fa + fb + fc - saved\ndata_size = frames * s\nx = data_size + k - 1\nblocks = (x - x % k) / k\nallocated = blocks * k\nunused = allocated - data_size\nsay fa\nsay fb\nsay fc\nsay frames\nsay saved\nsay data_size\nsay blocks\nsay allocated\nsay unused",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "10 10 10 1 1 0 1",
        "output": "10\n10\n10\n30\n0\n30\n30\n30\n0"
      },
      {
        "input": "1000 1000 1000 60 100 5 1000",
        "output": "60000\n60000\n60000\n179400\n600\n17940000\n17940\n17940000\n0"
      },
      {
        "input": "618 215 766 57 8 5 90",
        "output": "35226\n12255\n43662\n90573\n570\n724584\n8051\n724590\n6"
      },
      {
        "input": "429 136 798 25 42 0 624",
        "output": "10725\n3400\n19950\n34075\n0\n1431150\n2294\n1431456\n306"
      },
      {
        "input": "527 757 229 55 5 5 612",
        "output": "28985\n41635\n12595\n82665\n550\n413325\n676\n413712\n387"
      },
      {
        "input": "715 41 190 30 15 3 399",
        "output": "21450\n1230\n5700\n28200\n180\n423000\n1061\n423339\n339"
      },
      {
        "input": "433 867 328 33 8 0 336",
        "output": "14289\n28611\n10824\n53724\n0\n429792\n1280\n430080\n288"
      },
      {
        "input": "912 465 519 51 57 0 769",
        "output": "46512\n23715\n26469\n96696\n0\n5511672\n7168\n5512192\n520"
      },
      {
        "input": "736 273 414 47 29 2 119",
        "output": "34592\n12831\n19458\n66693\n188\n1934097\n16253\n1934107\n10"
      },
      {
        "input": "276 85 555 3 87 4 357",
        "output": "828\n255\n1665\n2724\n24\n236988\n664\n237048\n60"
      },
      {
        "input": "261 468 735 9 59 2 155",
        "output": "2349\n4212\n6615\n13140\n36\n775260\n5002\n775310\n50"
      },
      {
        "input": "37 137 419 3 53 2 476",
        "output": "111\n411\n1257\n1767\n12\n93651\n197\n93772\n121"
      },
      {
        "input": "326 546 474 54 62 3 229",
        "output": "17604\n29484\n25596\n72360\n324\n4486320\n19591\n4486339\n19"
      },
      {
        "input": "591 122 869 28 17 3 572",
        "output": "16548\n3416\n24332\n44128\n168\n750176\n1312\n750464\n288"
      },
      {
        "input": "454 930 459 53 17 2 343",
        "output": "24062\n49290\n24327\n97467\n212\n1656939\n4831\n1657033\n94"
      },
      {
        "input": "542 966 18 44 17 0 430",
        "output": "23848\n42504\n792\n67144\n0\n1141448\n2655\n1141650\n202"
      },
      {
        "input": "681 916 594 59 88 0 314",
        "output": "40179\n54044\n35046\n129269\n0\n11375672\n36229\n11375906\n234"
      },
      {
        "input": "515 754 243 48 46 5 895",
        "output": "24720\n36192\n11664\n72096\n480\n3316416\n3706\n3316870\n454"
      },
      {
        "input": "585 633 870 22 23 0 809",
        "output": "12870\n13926\n19140\n45936\n0\n1056528\n1306\n1056554\n26"
      },
      {
        "input": "241 303 178 18 69 5 465",
        "output": "4338\n5454\n3204\n12816\n180\n884304\n1902\n884430\n126"
      },
      {
        "input": "719 134 626 15 68 2 707",
        "output": "10785\n2010\n9390\n22125\n60\n1504500\n2129\n1505203\n703"
      },
      {
        "input": "254 355 351 28 73 2 162",
        "output": "7112\n9940\n9828\n26768\n112\n1954064\n12063\n1954206\n142"
      },
      {
        "input": "304 181 718 3 72 0 443",
        "output": "912\n543\n2154\n3609\n0\n259848\n587\n260041\n193"
      },
      {
        "input": "910 576 747 45 50 1 475",
        "output": "40950\n25920\n33615\n100395\n90\n5019750\n10568\n5019800\n50"
      },
      {
        "input": "474 463 745 4 61 2 778",
        "output": "1896\n1852\n2980\n6712\n16\n409432\n527\n410006\n574"
      },
      {
        "input": "176 938 186 46 30 5 562",
        "output": "8096\n43148\n8556\n59340\n460\n1780200\n3168\n1780416\n216"
      },
      {
        "input": "432 179 807 56 84 5 723",
        "output": "24192\n10024\n45192\n78848\n560\n6623232\n9161\n6623403\n171"
      },
      {
        "input": "632 243 208 50 50 1 375",
        "output": "31600\n12150\n10400\n54050\n100\n2702500\n7207\n2702625\n125"
      },
      {
        "input": "792 463 228 28 19 0 261",
        "output": "22176\n12964\n6384\n41524\n0\n788956\n3023\n789003\n47"
      },
      {
        "input": "933 904 581 20 1 0 49",
        "output": "18660\n18080\n11620\n48360\n0\n48360\n987\n48363\n3"
      },
      {
        "input": "583 909 389 18 23 0 716",
        "output": "10494\n16362\n7002\n33858\n0\n778734\n1088\n779008\n274"
      },
      {
        "input": "111 895 638 36 11 4 602",
        "output": "3996\n32220\n22968\n58896\n288\n647856\n1077\n648354\n498"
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
        "input": "10 10 10 1 1 0",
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
    "id": "challenge-cash-box",
    "after": "app-cashier",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "自助販賣機現金盤點",
      "en": "Vending machine cash reconciliation"
    },
    "description": {
      "zh": "販賣機販售三種票券，價格為 35、65、110 元。一天內各售 a、b、c 張。開始營業時現金箱有 p 元，結束時應有 p 加上全部營收。工作人員另實際盤點五種面額：1000、100、50、10、1 元，其數量分別為 u、v、w、x、y。計算應有及實有金額、差額（實有減應有，短少為負）、營收平均每張票的整數部分及餘額。為避免除以零，保證至少售出一張票；不要把現金箱原有金額算成營收。",
      "en": "Tickets cost 35,65,110; sales a,b,c, opening cash p. Actual closing cash counts u,v,w,x,y of 1000,100,50,10,1 denominations. Report revenue, expected and actual cash, signed discrepancy, ticket count, quotient and remainder of revenue per ticket."
    },
    "input": {
      "zh": "a b c p u v w x y，均為非負整數，a≥1，其餘不超過1000，p≤100000。",
      "en": "a b c p u v w x y; a 1–1000, others 0–1000 except p 0–100000."
    },
    "output": {
      "zh": "七行：營收 R=35a+65b+110c、應有 E=p+R、實有 A=1000u+100v+50w+10x+y、A−E、售票數 N=a+b+c、⌊R/N⌋、R mod N。",
      "en": "7 lines: R,E,A,A-E,N,floor(R/N),R mod N."
    },
    "hint": {
      "zh": "區分庫存現金與當日營收。",
      "en": "Separate stock cash and revenue."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread p:Int\nread u:Int\nread v:Int\nread w:Int\nread x:Int\nread y:Int\nsales = 35 * a + 65 * b + 110 * c\nexpected = p + sales\nactual = 1000 * u + 100 * v + 50 * w + 10 * x + y\ndelta = actual - expected\ncount = a + b + c\nr = sales % count\naverage = (sales - r) / count\nsay sales\nsay expected\nsay actual\nsay delta\nsay count\nsay average\nsay r",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 0 0 0 0 0 0 0 0",
        "output": "35\n35\n0\n-35\n1\n35\n0"
      },
      {
        "input": "1000 1000 1000 100000 1000 1000 1000 1000 1000",
        "output": "210000\n310000\n1161000\n851000\n3000\n70\n0"
      },
      {
        "input": "593 892 553 14484 461 109 159 153 84",
        "output": "139565\n154049\n481464\n327415\n2038\n68\n981"
      },
      {
        "input": "196 631 472 44766 226 621 925 951 378",
        "output": "99795\n144561\n344238\n199677\n1299\n76\n1071"
      },
      {
        "input": "5 468 381 2537 101 859 687 683 478",
        "output": "72505\n75042\n228558\n153516\n854\n84\n769"
      },
      {
        "input": "974 57 18 69798 958 570 470 199 76",
        "output": "39775\n109573\n1040566\n930993\n1049\n37\n962"
      },
      {
        "input": "355 928 145 5733 282 155 198 806 769",
        "output": "88695\n94428\n316229\n221801\n1428\n62\n159"
      },
      {
        "input": "710 976 629 29026 710 655 879 551 789",
        "output": "157480\n186506\n825749\n639243\n2315\n68\n60"
      },
      {
        "input": "670 916 467 22871 77 422 365 545 346",
        "output": "134360\n157231\n143246\n-13985\n2053\n65\n915"
      },
      {
        "input": "484 501 454 96701 169 303 940 121 800",
        "output": "99445\n196146\n248310\n52164\n1439\n69\n154"
      },
      {
        "input": "407 913 776 51559 382 121 144 566 470",
        "output": "158950\n210509\n407430\n196921\n2096\n75\n1750"
      },
      {
        "input": "528 634 320 24761 346 657 649 159 1000",
        "output": "94890\n119651\n446740\n327089\n1482\n64\n42"
      },
      {
        "input": "138 910 595 34843 299 574 711 29 93",
        "output": "129430\n164273\n392333\n228060\n1643\n78\n1276"
      },
      {
        "input": "444 348 533 854 928 887 676 183 711",
        "output": "96790\n97644\n1053041\n955397\n1325\n73\n65"
      },
      {
        "input": "416 248 400 8431 401 762 539 187 327",
        "output": "74680\n83111\n506347\n423236\n1064\n70\n200"
      },
      {
        "input": "46 188 205 40701 331 643 359 141 815",
        "output": "36380\n77081\n415475\n338394\n439\n82\n382"
      },
      {
        "input": "221 844 391 41642 179 951 904 864 758",
        "output": "105605\n147247\n328698\n181451\n1456\n72\n773"
      },
      {
        "input": "514 998 226 14186 53 839 450 968 880",
        "output": "107720\n121906\n169960\n48054\n1738\n61\n1702"
      },
      {
        "input": "754 933 645 62413 314 338 238 963 931",
        "output": "157985\n220398\n370261\n149863\n2332\n67\n1741"
      },
      {
        "input": "429 862 524 19920 128 563 101 458 877",
        "output": "128685\n148605\n194807\n46202\n1815\n70\n1635"
      },
      {
        "input": "940 990 843 57528 529 491 927 772 918",
        "output": "189980\n247508\n633088\n385580\n2773\n68\n1416"
      },
      {
        "input": "754 837 32 18812 505 852 806 7 751",
        "output": "84315\n103127\n631321\n528194\n1623\n51\n1542"
      },
      {
        "input": "650 394 100 74348 262 522 140 783 750",
        "output": "59360\n133708\n329780\n196072\n1144\n51\n1016"
      },
      {
        "input": "992 433 956 93669 245 476 745 246 747",
        "output": "168025\n261694\n333057\n71363\n2381\n70\n1355"
      },
      {
        "input": "729 471 824 63332 675 465 569 475 732",
        "output": "146770\n210102\n755432\n545330\n2024\n72\n1042"
      },
      {
        "input": "593 255 470 30830 931 850 334 511 589",
        "output": "89030\n119860\n1038399\n918539\n1318\n67\n724"
      },
      {
        "input": "539 244 591 74529 857 824 743 752 611",
        "output": "99735\n174264\n984681\n810417\n1374\n72\n807"
      },
      {
        "input": "859 331 328 78850 451 258 34 709 823",
        "output": "87660\n166510\n486413\n319903\n1518\n57\n1134"
      },
      {
        "input": "282 941 196 45506 4 101 733 124 940",
        "output": "92595\n138101\n52930\n-85171\n1419\n65\n360"
      },
      {
        "input": "194 14 618 5561 933 181 582 704 649",
        "output": "75680\n81241\n987889\n906648\n826\n91\n514"
      },
      {
        "input": "297 295 816 25188 268 161 241 702 341",
        "output": "119330\n144518\n303511\n158993\n1408\n84\n1058"
      },
      {
        "input": "3 994 586 7726 66 865 20 949 27",
        "output": "129175\n136901\n163017\n26116\n1583\n81\n952"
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
        "input": "1 0 0 0 0 0 0 0",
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
    "id": "challenge-score-reconcile",
    "after": "app-arcade-score",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "雙隊遊戲結算與積分換算",
      "en": "Two-team tournament accounting"
    },
    "description": {
      "zh": "A、B 兩隊各比三關，原始分數為 a,b,c 與 d,e,f。權重分別為 2、3、5；每隊有扣分 p,q，並各交出給對方的獎勵 x,y。最後分數允許為負。主辦方另外提供共同獎勵池 k，按兩隊原始加權分數之和分配，為避免除零，兩隊第一關分數皆至少 1。A 分得 floor(k×A原始加權/兩隊原始加權總和)，B 取得剩餘部分；這一獎勵與扣分、交換獎勵無關。輸出兩隊原始分數、各自分池所得、最後分數、合計與分差。",
      "en": "Two teams have 3 stages weighted 2,3,5, penalties p,q and exchanged bonuses x,y. A gets floor(k×rawA/(rawA+rawB)) from a pool k, B gets remainder. Final scores may be negative. Report raw scores, allocations, final scores, total and difference."
    },
    "input": {
      "zh": "a b c d e f p q x y k；a,d 1–1000，其餘 0–1000，k≤100000。",
      "en": "11 integers; a,d 1–1000, others 0–1000 except k 0–100000."
    },
    "output": {
      "zh": "八行：原始 A,B；池獎 A,B；最後 A,B；合計；A−B。",
      "en": "8 lines: raw A,B; pool A,B; final A,B; total; A-B."
    },
    "hint": {
      "zh": "分池時只使用原始加權分數。",
      "en": "Pool allocation uses raw scores only."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\nread e:Int\nread f:Int\nread p:Int\nread q:Int\nread x:Int\nread y:Int\nread k:Int\nra = a * 2 + b * 3 + c * 5\nrb = d * 2 + e * 3 + f * 5\nden = ra + rb\nnum = k * ra\npa = (num - num % den) / den\npb = k - pa\nfa = ra - p - x + y + pa\nfb = rb - q - y + x + pb\nsay ra\nsay rb\nsay pa\nsay pb\nsay fa\nsay fb\nsay fa + fb\nsay fa - fb",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "1 0 0 1 0 0 0 0 0 0 0",
        "output": "2\n2\n0\n0\n2\n2\n4\n0"
      },
      {
        "input": "1000 1000 1000 1000 1000 1000 1000 1000 1000 1000 100000",
        "output": "10000\n10000\n50000\n50000\n59000\n59000\n118000\n0"
      },
      {
        "input": "531 729 229 637 644 753 927 472 800 428 36704",
        "output": "4394\n6971\n14190\n22514\n17285\n29385\n46670\n-12100"
      },
      {
        "input": "510 529 23 745 447 553 214 452 10 354 91177",
        "output": "2722\n5596\n29836\n61341\n32688\n66141\n98829\n-33453"
      },
      {
        "input": "480 986 81 744 653 779 77 231 127 533 44393",
        "output": "4323\n7342\n16451\n27942\n21103\n34647\n55750\n-13544"
      },
      {
        "input": "872 146 293 718 58 863 347 285 173 553 54379",
        "output": "3647\n5925\n20718\n33661\n24398\n38921\n63319\n-14523"
      },
      {
        "input": "887 571 323 545 352 786 451 165 60 998 65522",
        "output": "5102\n6076\n29906\n35616\n35495\n40589\n76084\n-5094"
      },
      {
        "input": "963 524 259 564 34 392 632 466 598 119 50636",
        "output": "4793\n3190\n30401\n20235\n34083\n23438\n57521\n10645"
      },
      {
        "input": "898 298 256 231 945 6 451 497 853 523 82858",
        "output": "3970\n3327\n45079\n37779\n48268\n40939\n89207\n7329"
      },
      {
        "input": "309 83 929 801 473 555 869 442 627 988 31548",
        "output": "5512\n5796\n15377\n16171\n20381\n21164\n41545\n-783"
      },
      {
        "input": "422 632 382 919 825 170 404 227 38 473 46799",
        "output": "4650\n5163\n22176\n24623\n26857\n29124\n55981\n-2267"
      },
      {
        "input": "699 558 755 246 348 801 603 95 423 219 95019",
        "output": "6847\n5541\n52518\n42501\n58558\n48151\n106709\n10407"
      },
      {
        "input": "371 493 155 159 329 472 914 7 388 458 33437",
        "output": "2996\n3665\n15039\n18398\n17191\n21986\n39177\n-4795"
      },
      {
        "input": "651 742 338 785 328 725 332 227 944 552 21137",
        "output": "5218\n6179\n9677\n11460\n14171\n17804\n31975\n-3633"
      },
      {
        "input": "929 988 238 195 562 381 31 672 630 170 26970",
        "output": "6012\n3981\n16225\n10745\n21746\n14514\n36260\n7232"
      },
      {
        "input": "193 125 536 971 70 493 797 35 573 177 57902",
        "output": "3441\n4617\n24725\n33177\n26973\n38155\n65128\n-11182"
      },
      {
        "input": "464 489 967 963 914 909 952 206 560 599 71051",
        "output": "7230\n9213\n31241\n39810\n37558\n48778\n86336\n-11220"
      },
      {
        "input": "285 630 591 866 320 188 589 550 429 590 3583",
        "output": "5415\n3632\n2144\n1439\n7131\n4360\n11491\n2771"
      },
      {
        "input": "118 328 786 242 71 224 17 971 462 62 37759",
        "output": "5150\n1817\n27911\n9848\n32644\n11094\n43738\n21550"
      },
      {
        "input": "289 220 618 959 404 425 820 472 859 26 69385",
        "output": "4328\n5255\n31336\n38049\n34011\n43665\n77676\n-9654"
      },
      {
        "input": "380 217 709 544 596 287 287 655 409 369 87786",
        "output": "4956\n4311\n46948\n40838\n51577\n44534\n96111\n7043"
      },
      {
        "input": "991 421 548 216 826 88 77 39 162 895 22982",
        "output": "5985\n3350\n14734\n8248\n21375\n10826\n32201\n10549"
      },
      {
        "input": "7 359 291 695 79 345 243 366 434 365 52879",
        "output": "2546\n3352\n22826\n30053\n25060\n33108\n58168\n-8048"
      },
      {
        "input": "344 949 713 646 851 706 705 715 917 940 21657",
        "output": "7100\n7375\n10622\n11035\n17040\n17672\n34712\n-632"
      },
      {
        "input": "195 622 831 752 752 180 486 738 97 269 27478",
        "output": "6411\n4660\n15911\n11567\n22008\n15317\n37325\n6691"
      },
      {
        "input": "445 985 189 720 992 559 399 36 46 184 12658",
        "output": "4790\n7211\n5052\n7606\n9581\n14643\n24224\n-5062"
      },
      {
        "input": "91 952 413 247 685 603 986 390 626 766 14033",
        "output": "5103\n5564\n6713\n7320\n10970\n12354\n23324\n-1384"
      },
      {
        "input": "465 270 833 21 789 910 849 949 586 878 40615",
        "output": "5905\n6959\n18643\n21972\n23991\n27690\n51681\n-3699"
      },
      {
        "input": "833 444 96 545 739 609 592 457 592 64 49170",
        "output": "3478\n6352\n17397\n31773\n19755\n38196\n57951\n-18441"
      },
      {
        "input": "67 844 231 492 84 684 427 348 738 982 46508",
        "output": "3821\n4656\n20963\n25545\n24601\n29609\n54210\n-5008"
      },
      {
        "input": "203 181 712 516 52 149 529 338 448 749 89878",
        "output": "4509\n1933\n62909\n26969\n67190\n28263\n95453\n38927"
      },
      {
        "input": "200 771 597 775 493 462 166 797 450 976 12214",
        "output": "5698\n5339\n6305\n5909\n12363\n9925\n22288\n2438"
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
        "input": "1 0 0 1 0 0 0 0 0 0",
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
    "id": "challenge-battery-trips",
    "after": "app-robot-battery",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "雙電池三階段任務",
      "en": "Three-stage battery mission"
    },
    "description": {
      "zh": "機器人兩顆電池 A,B 的安全保留值各為 10。三段任務需求 x,y,z，依序執行，每段開始時選剩餘容量較高者先供電（平手 A），不足時才使用另一顆，但不得侵入保留值。若兩顆合計可用量不足當段需求，該段拒絕且不耗電，接著仍嘗試下一段。段需求可為 0，零需求視為成功。每段的選擇依當前電量重新判斷，不得直接按初始容量排列。輸出三段執行結果、成功次數、最後兩顆電量與累計耗用。",
      "en": "Two batteries reserve 10 each. Execute demands x,y,z in order; larger remaining battery first, ties A. Reject a demand without consumption if total usable is insufficient; still try subsequent demands. Zero demand succeeds. Report flags, count, final capacities and usage."
    },
    "input": {
      "zh": "A B x y z；容量 10–1000，需求 0–2000。",
      "en": "A B x y z; capacities 10–1000, demands 0–2000."
    },
    "output": {
      "zh": "七行：三段 1/0、成功數、最後 A、B、總耗量。",
      "en": "7 lines: three flags, success count, final A,B, total consumption."
    },
    "hint": {
      "zh": "每一段重新計算可用量和優先順序。",
      "en": "Recalculate available energy each stage."
    },
    "solution": "read a:Int\nread b:Int\nread x:Int\nread y:Int\nread z:Int\ncount = 0\nspent = 0\nok = 0\nua = a - 10\nub = b - 10\nif x <= ua + ub\n    ok = 1\n    count += 1\n    spent += x\n    if a >= b\n        if x <= ua\n            a -= x\n        else\n            a = 10\n            b -= x - ua\n    else\n        if x <= ub\n            b -= x\n        else\n            b = 10\n            a -= x - ub\nsay ok\nok = 0\nua = a - 10\nub = b - 10\nif y <= ua + ub\n    ok = 1\n    count += 1\n    spent += y\n    if a >= b\n        if y <= ua\n            a -= y\n        else\n            a = 10\n            b -= y - ua\n    else\n        if y <= ub\n            b -= y\n        else\n            b = 10\n            a -= y - ub\nsay ok\nok = 0\nua = a - 10\nub = b - 10\nif z <= ua + ub\n    ok = 1\n    count += 1\n    spent += z\n    if a >= b\n        if z <= ua\n            a -= z\n        else\n            a = 10\n            b -= z - ua\n    else\n        if z <= ub\n            b -= z\n        else\n            b = 10\n            a -= z - ub\nsay ok\nsay count\nsay a\nsay b\nsay spent",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "10 10 0 0 0",
        "output": "1\n1\n1\n3\n10\n10\n0"
      },
      {
        "input": "1000 1000 2000 2000 2000",
        "output": "0\n0\n0\n0\n1000\n1000\n0"
      },
      {
        "input": "20 20 15 10 5",
        "output": "1\n0\n1\n2\n10\n10\n20"
      },
      {
        "input": "10 10 0 1 0",
        "output": "1\n0\n1\n2\n10\n10\n0"
      },
      {
        "input": "960 569 1324 93 1589",
        "output": "1\n1\n0\n2\n10\n102\n1417"
      },
      {
        "input": "26 490 653 57 492",
        "output": "0\n1\n0\n1\n26\n433\n57"
      },
      {
        "input": "121 541 1341 277 382",
        "output": "0\n1\n0\n1\n121\n264\n277"
      },
      {
        "input": "276 210 1848 1802 960",
        "output": "0\n0\n0\n0\n276\n210\n0"
      },
      {
        "input": "916 845 668 1825 637",
        "output": "1\n0\n1\n2\n248\n208\n1305"
      },
      {
        "input": "737 911 543 1474 1494",
        "output": "1\n0\n0\n1\n737\n368\n543"
      },
      {
        "input": "274 709 1911 1650 328",
        "output": "0\n0\n1\n1\n274\n381\n328"
      },
      {
        "input": "445 821 1292 1756 937",
        "output": "0\n0\n1\n1\n319\n10\n937"
      },
      {
        "input": "806 157 1785 1395 233",
        "output": "0\n0\n1\n1\n573\n157\n233"
      },
      {
        "input": "778 745 1668 183 676",
        "output": "0\n1\n1\n2\n595\n69\n859"
      },
      {
        "input": "269 242 1759 1694 874",
        "output": "0\n0\n0\n0\n269\n242\n0"
      },
      {
        "input": "917 987 22 533 1618",
        "output": "1\n1\n0\n2\n917\n432\n555"
      },
      {
        "input": "746 86 1770 1737 763",
        "output": "0\n0\n1\n1\n10\n59\n763"
      },
      {
        "input": "40 420 749 1219 596",
        "output": "0\n0\n0\n0\n40\n420\n0"
      },
      {
        "input": "758 460 1952 402 941",
        "output": "0\n1\n0\n1\n356\n460\n402"
      },
      {
        "input": "186 527 1018 1579 1855",
        "output": "0\n0\n0\n0\n186\n527\n0"
      },
      {
        "input": "299 564 1010 1948 1725",
        "output": "0\n0\n0\n0\n299\n564\n0"
      },
      {
        "input": "895 856 1668 840 1334",
        "output": "1\n0\n0\n1\n10\n73\n1668"
      },
      {
        "input": "208 739 795 1796 1450",
        "output": "1\n0\n0\n1\n142\n10\n795"
      },
      {
        "input": "536 542 1722 1152 977",
        "output": "0\n0\n1\n1\n91\n10\n977"
      },
      {
        "input": "631 606 1798 1344 895",
        "output": "0\n0\n1\n1\n10\n332\n895"
      },
      {
        "input": "23 768 1363 820 1492",
        "output": "0\n0\n0\n0\n23\n768\n0"
      },
      {
        "input": "387 458 104 1598 117",
        "output": "1\n0\n1\n2\n270\n354\n221"
      },
      {
        "input": "311 994 1115 993 1144",
        "output": "1\n0\n0\n1\n180\n10\n1115"
      },
      {
        "input": "417 418 1158 674 2000",
        "output": "0\n1\n0\n1\n151\n10\n674"
      },
      {
        "input": "871 255 1137 892 1436",
        "output": "0\n1\n0\n1\n10\n224\n892"
      },
      {
        "input": "584 88 128 1628 1392",
        "output": "1\n0\n0\n1\n456\n88\n128"
      },
      {
        "input": "974 64 818 319 1393",
        "output": "1\n0\n0\n1\n156\n64\n818"
      },
      {
        "input": "980 759 1060 933 1522",
        "output": "1\n0\n0\n1\n10\n669\n1060"
      },
      {
        "input": "960 30 1344 680 843",
        "output": "0\n1\n0\n1\n280\n30\n680"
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
        "input": "10 10 0 0",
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
    "id": "challenge-fair-ranking",
    "after": "app-contest-eligibility",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "校園才藝競賽決選規則",
      "en": "School talent contest finals"
    },
    "description": {
      "zh": "兩隊各有初演、技巧、舞台表現三項分數及缺件數。任何一項低於60或缺件即不合格。合格隊伍的加權分數為 5r+3p+2o（不除以10）；只有加權分≥800 才可入選。若兩隊均入選，選加權分較高者；平手比較最低單項分，再平手比較舞台表現，仍同分則兩隊並列（代碼3）。未入選隊伍不得獲勝，即使分數更高。請列出兩隊最低分、加權分、入選旗標與獲選代碼。",
      "en": "Each team has preliminary performance, technique, stage presence and missing documents. Any score<60 or missing documents disqualifies. Eligible weighted score 5r+3p+2o≥800 advances. Compare advancing teams by weighted score, minimum score, stage presence; exact tie code 3."
    },
    "input": {
      "zh": "r p o m R P O M，分數 0–100，缺件 0–3。",
      "en": "8 integers, scores 0–100 and missing counts 0–3."
    },
    "output": {
      "zh": "七行：A最低、A加權、A入選1/0、B最低、B加權、B入選1/0、勝者0/1/2/3。",
      "en": "7 lines: A min,weighted,flag; B min,weighted,flag; winner 0/1/2/3."
    },
    "hint": {
      "zh": "先算資格，再按優先規則逐層比較。",
      "en": "Evaluate eligibility before ranking."
    },
    "solution": "read r:Int\nread p:Int\nread o:Int\nread m:Int\nread rr:Int\nread pp:Int\nread oo:Int\nread mm:Int\nlo = r\nif p < lo\n    lo = p\nif o < lo\n    lo = o\nhi = rr\nif pp < hi\n    hi = pp\nif oo < hi\n    hi = oo\na = r * 5 + p * 3 + o * 2\nb = rr * 5 + pp * 3 + oo * 2\nea = 0\neb = 0\nif lo >= 60 and m == 0 and a >= 800\n    ea = 1\nif hi >= 60 and mm == 0 and b >= 800\n    eb = 1\nwinner = 0\nif ea == 1 and eb == 0\n    winner = 1\nelse if eb == 1 and ea == 0\n    winner = 2\nelse if ea == 1 and eb == 1\n    if a > b or (a == b and lo > hi) or (a == b and lo == hi and o > oo)\n        winner = 1\n    else if b > a or (a == b and hi > lo) or (a == b and hi == lo and oo > o)\n        winner = 2\n    else\n        winner = 3\nsay lo\nsay a\nsay ea\nsay hi\nsay b\nsay eb\nsay winner",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "100 100 100 3 100 100 100 3",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "80 80 80 0 80 80 80 0",
        "output": "80\n800\n1\n80\n800\n1\n3"
      },
      {
        "input": "100 100 100 1 80 80 80 0",
        "output": "100\n1000\n0\n80\n800\n1\n2"
      },
      {
        "input": "100 60 90 0 90 90 90 0",
        "output": "60\n860\n1\n90\n900\n1\n2"
      },
      {
        "input": "23 24 58 3 20 59 87 0",
        "output": "23\n303\n0\n20\n451\n0\n0"
      },
      {
        "input": "50 95 16 0 64 37 91 1",
        "output": "16\n567\n0\n37\n613\n0\n0"
      },
      {
        "input": "94 95 17 2 63 22 68 0",
        "output": "17\n789\n0\n22\n517\n0\n0"
      },
      {
        "input": "61 55 6 2 69 59 5 3",
        "output": "6\n482\n0\n5\n532\n0\n0"
      },
      {
        "input": "0 54 27 2 65 25 2 0",
        "output": "0\n216\n0\n2\n404\n0\n0"
      },
      {
        "input": "83 95 8 3 61 67 68 1",
        "output": "8\n716\n0\n61\n642\n0\n0"
      },
      {
        "input": "97 8 72 1 6 68 74 0",
        "output": "8\n653\n0\n6\n382\n0\n0"
      },
      {
        "input": "50 56 74 0 66 69 65 0",
        "output": "50\n566\n0\n65\n667\n0\n0"
      },
      {
        "input": "12 28 78 0 62 20 72 0",
        "output": "12\n300\n0\n20\n514\n0\n0"
      },
      {
        "input": "60 96 93 1 87 98 41 2",
        "output": "60\n774\n0\n41\n811\n0\n0"
      },
      {
        "input": "44 27 11 3 71 43 76 0",
        "output": "11\n323\n0\n43\n636\n0\n0"
      },
      {
        "input": "84 13 66 2 40 65 40 0",
        "output": "13\n591\n0\n40\n475\n0\n0"
      },
      {
        "input": "75 82 20 2 25 56 10 0",
        "output": "20\n661\n0\n10\n313\n0\n0"
      },
      {
        "input": "8 7 72 3 49 0 6 2",
        "output": "7\n205\n0\n0\n257\n0\n0"
      },
      {
        "input": "11 100 34 1 87 63 7 0",
        "output": "11\n423\n0\n7\n638\n0\n0"
      },
      {
        "input": "34 18 23 0 84 87 18 0",
        "output": "18\n270\n0\n18\n717\n0\n0"
      },
      {
        "input": "92 35 83 0 37 91 2 0",
        "output": "35\n731\n0\n2\n462\n0\n0"
      },
      {
        "input": "5 48 70 1 69 27 84 2",
        "output": "5\n309\n0\n27\n594\n0\n0"
      },
      {
        "input": "0 44 27 3 57 63 58 0",
        "output": "0\n186\n0\n57\n590\n0\n0"
      },
      {
        "input": "33 54 24 2 16 58 98 0",
        "output": "24\n375\n0\n16\n450\n0\n0"
      },
      {
        "input": "83 42 68 2 76 9 89 0",
        "output": "42\n677\n0\n9\n585\n0\n0"
      },
      {
        "input": "97 43 65 3 17 15 9 2",
        "output": "43\n744\n0\n9\n148\n0\n0"
      },
      {
        "input": "94 25 70 1 70 25 85 0",
        "output": "25\n685\n0\n25\n595\n0\n0"
      },
      {
        "input": "75 41 88 0 89 77 100 0",
        "output": "41\n674\n0\n77\n876\n1\n2"
      },
      {
        "input": "72 39 82 0 95 25 99 1",
        "output": "39\n641\n0\n25\n748\n0\n0"
      },
      {
        "input": "64 27 78 1 75 90 36 2",
        "output": "27\n557\n0\n36\n717\n0\n0"
      },
      {
        "input": "92 83 31 3 92 69 11 1",
        "output": "31\n771\n0\n11\n689\n0\n0"
      },
      {
        "input": "99 89 81 2 80 40 58 0",
        "output": "81\n924\n0\n40\n636\n0\n0"
      },
      {
        "input": "75 7 7 2 20 4 10 1",
        "output": "7\n410\n0\n4\n132\n0\n0"
      },
      {
        "input": "59 50 65 3 69 68 30 2",
        "output": "50\n575\n0\n30\n609\n0\n0"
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
        "input": "0 0 0 0 0 0 0",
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
    "id": "challenge-booking-overlap",
    "after": "app-calendar",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "跨午夜教室時段衝突",
      "en": "Midnight room booking"
    },
    "description": {
      "zh": "兩組借用同一間教室，A 從時 h1 分 m1 開始使用 d1 分鐘，B 從時 h2 分 m2 開始使用 d2 分鐘。起始都在同一天，結束可跨午夜，最多延伸到次日。時間以當天 00:00 起算的連續分鐘表示，區間採左閉右開 [開始,結束)，前一組結束恰好等於另一組開始不算衝突。請求兩組開始及結束分鐘、重疊分鐘、合計佔用分鐘（重疊只算一次），以及第一組開始時間較早者（同時為0）。另輸出 B 是否完全包含於 A（含相同區間）。",
      "en": "Bookings start on the same day, may end next day. Convert to continuous minutes, half-open intervals. Report endpoints, overlap, union duration, earlier start and B contained in A."
    },
    "input": {
      "zh": "h1 m1 d1 h2 m2 d2；時0–23，分0–59，時長1–1440。",
      "en": "Hours 0–23, minutes 0–59, durations 1–1440."
    },
    "output": {
      "zh": "八行：A起、A終、B起、B終、重疊、聯集長度、早者1/2/0、B包含於A 1/0。重疊=max(0,min(E1,E2)−max(S1,S2))。",
      "en": "8 lines: S1,E1,S2,E2,overlap,union,earlier 1/2/0,containment 1/0."
    },
    "hint": {
      "zh": "跨午夜不取模，保留連續時間軸。",
      "en": "Do not wrap at midnight."
    },
    "solution": "read h1:Int\nread m1:Int\nread d1:Int\nread h2:Int\nread m2:Int\nread d2:Int\ns1 = h1 * 60 + m1\ns2 = h2 * 60 + m2\ne1 = s1 + d1\ne2 = s2 + d2\nleft = s1\nif s2 > left\n    left = s2\nright = e1\nif e2 < right\n    right = e2\noverlap = right - left\nif overlap < 0\n    overlap = 0\nearlier = 0\nif s1 < s2\n    earlier = 1\nelse if s2 < s1\n    earlier = 2\ncontained = 0\nif s2 >= s1 and e2 <= e1\n    contained = 1\nsay s1\nsay e1\nsay s2\nsay e2\nsay overlap\nsay d1 + d2 - overlap\nsay earlier\nsay contained",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "0 0 1 0 0 1",
        "output": "0\n1\n0\n1\n1\n1\n0\n1"
      },
      {
        "input": "23 59 1440 23 59 1440",
        "output": "1439\n2879\n1439\n2879\n1440\n1440\n0\n1"
      },
      {
        "input": "23 59 2 23 59 1",
        "output": "1439\n1441\n1439\n1440\n1\n2\n0\n1"
      },
      {
        "input": "0 0 60 1 0 30",
        "output": "0\n60\n60\n90\n0\n90\n1\n0"
      },
      {
        "input": "1 0 20 1 0 20",
        "output": "60\n80\n60\n80\n20\n20\n0\n1"
      },
      {
        "input": "0 28 602 5 29 891",
        "output": "28\n630\n329\n1220\n301\n1192\n1\n0"
      },
      {
        "input": "21 5 798 7 26 353",
        "output": "1265\n2063\n446\n799\n0\n1151\n2\n0"
      },
      {
        "input": "0 43 250 16 43 1433",
        "output": "43\n293\n1003\n2436\n0\n1683\n1\n0"
      },
      {
        "input": "0 4 1294 20 33 1122",
        "output": "4\n1298\n1233\n2355\n65\n2351\n1\n0"
      },
      {
        "input": "6 26 1072 9 10 479",
        "output": "386\n1458\n550\n1029\n479\n1072\n1\n1"
      },
      {
        "input": "15 42 1259 13 32 856",
        "output": "942\n2201\n812\n1668\n726\n1389\n2\n0"
      },
      {
        "input": "13 45 1179 13 15 1017",
        "output": "825\n2004\n795\n1812\n987\n1209\n2\n0"
      },
      {
        "input": "5 3 465 14 5 369",
        "output": "303\n768\n845\n1214\n0\n834\n1\n0"
      },
      {
        "input": "9 41 1428 23 4 468",
        "output": "581\n2009\n1384\n1852\n468\n1428\n1\n1"
      },
      {
        "input": "22 45 445 19 22 89",
        "output": "1365\n1810\n1162\n1251\n0\n534\n2\n0"
      },
      {
        "input": "22 25 152 18 55 59",
        "output": "1345\n1497\n1135\n1194\n0\n211\n2\n0"
      },
      {
        "input": "14 30 1385 17 58 986",
        "output": "870\n2255\n1078\n2064\n986\n1385\n1\n1"
      },
      {
        "input": "16 50 356 5 44 378",
        "output": "1010\n1366\n344\n722\n0\n734\n2\n0"
      },
      {
        "input": "10 21 211 18 21 514",
        "output": "621\n832\n1101\n1615\n0\n725\n1\n0"
      },
      {
        "input": "12 46 1043 9 57 1341",
        "output": "766\n1809\n597\n1938\n1043\n1341\n2\n0"
      },
      {
        "input": "5 2 1334 20 52 316",
        "output": "302\n1636\n1252\n1568\n316\n1334\n1\n1"
      },
      {
        "input": "21 27 418 4 32 177",
        "output": "1287\n1705\n272\n449\n0\n595\n2\n0"
      },
      {
        "input": "19 17 495 19 10 340",
        "output": "1157\n1652\n1150\n1490\n333\n502\n2\n0"
      },
      {
        "input": "15 0 427 1 24 96",
        "output": "900\n1327\n84\n180\n0\n523\n2\n0"
      },
      {
        "input": "0 39 1305 17 19 694",
        "output": "39\n1344\n1039\n1733\n305\n1694\n1\n0"
      },
      {
        "input": "7 21 140 12 37 152",
        "output": "441\n581\n757\n909\n0\n292\n1\n0"
      },
      {
        "input": "1 39 144 20 47 463",
        "output": "99\n243\n1247\n1710\n0\n607\n1\n0"
      },
      {
        "input": "7 23 64 9 24 1221",
        "output": "443\n507\n564\n1785\n0\n1285\n1\n0"
      },
      {
        "input": "17 41 1328 15 7 1130",
        "output": "1061\n2389\n907\n2037\n976\n1482\n2\n0"
      },
      {
        "input": "5 53 964 5 31 625",
        "output": "353\n1317\n331\n956\n603\n986\n2\n0"
      },
      {
        "input": "20 17 661 22 10 883",
        "output": "1217\n1878\n1330\n2213\n548\n996\n1\n0"
      },
      {
        "input": "13 11 178 3 36 170",
        "output": "791\n969\n216\n386\n0\n348\n2\n0"
      },
      {
        "input": "22 0 988 6 8 822",
        "output": "1320\n2308\n368\n1190\n0\n1810\n2\n0"
      },
      {
        "input": "17 1 584 23 55 571",
        "output": "1021\n1605\n1435\n2006\n170\n985\n1\n0"
      },
      {
        "input": "4 53 960 18 49 512",
        "output": "293\n1253\n1129\n1641\n124\n1348\n1\n0"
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
        "input": "0 0 1 0 0",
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
    "id": "challenge-shipping-split",
    "after": "app-online-shop",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "網購拆單成本決策",
      "en": "Split order decision"
    },
    "description": {
      "zh": "兩項商品的總價 A、B。每張訂單原價滿 1000 折100，折後滿500免運，否則運費60。比較合併一張訂單與拆成兩張訂單的總支出。每張訂單獨立折扣、獨立運費，原價可能為0，仍視為一張需計費的訂單。另有急件旗標 e，若為1，每張訂單額外加80，無論是否免運。請列出兩方案的折扣總額、運費總額、應付總額及最佳方案代碼（同價優先合併）。最後輸出兩方案差的絕對值。",
      "en": "Compare combined vs split orders A,B. Each order subtotal≥1000 gets 100 off; discounted amount≥500 ships free else 60; express flag e adds 80 per order. Zero subtotal still incurs shipping. Report both plans' discounts, fees, totals, preferred plan (tie combined), savings."
    },
    "input": {
      "zh": "A B e；A,B 0–3000，e∈{0,1}。",
      "en": "A B e; A,B 0–3000, e 0 or 1."
    },
    "output": {
      "zh": "八行：合併折扣、運費、總額；拆單折扣、運費、總額；最佳代碼1/2；價差。",
      "en": "8 lines: merged discount,shipping,total; split discount,shipping,total; best 1/2; absolute difference."
    },
    "hint": {
      "zh": "合併、拆單各自依規則計算，急件費按訂單數。",
      "en": "Evaluate each order independently."
    },
    "solution": "read a:Int\nread b:Int\nread e:Int\nm = a + b\nmd = 0\nif m >= 1000\n    md = 100\nmf = 80 * e\nif m - md < 500\n    mf += 60\nmt = m - md + mf\nad = 0\nbd = 0\nif a >= 1000\n    ad = 100\nif b >= 1000\n    bd = 100\naf = 80 * e\nbf = 80 * e\nif a - ad < 500\n    af += 60\nif b - bd < 500\n    bf += 60\nsd = ad + bd\nsf = af + bf\nst = m - sd + sf\nbest = 1\ndelta = st - mt\nif st < mt\n    best = 2\n    delta = -delta\nsay md\nsay mf\nsay mt\nsay sd\nsay sf\nsay st\nsay best\nsay delta",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "0 0 0",
        "output": "0\n60\n60\n0\n120\n120\n1\n60"
      },
      {
        "input": "3000 3000 1",
        "output": "100\n80\n5980\n200\n160\n5960\n2\n20"
      },
      {
        "input": "1000 1000 0",
        "output": "100\n0\n1900\n200\n0\n1800\n2\n100"
      },
      {
        "input": "499 1 0",
        "output": "0\n0\n500\n0\n120\n620\n1\n120"
      },
      {
        "input": "1000 1000 1",
        "output": "100\n80\n1980\n200\n160\n1960\n2\n20"
      },
      {
        "input": "1628 2836 0",
        "output": "100\n0\n4364\n200\n0\n4264\n2\n100"
      },
      {
        "input": "101 181 1",
        "output": "0\n140\n422\n0\n280\n562\n1\n140"
      },
      {
        "input": "445 398 0",
        "output": "0\n0\n843\n0\n120\n963\n1\n120"
      },
      {
        "input": "578 219 1",
        "output": "0\n80\n877\n0\n220\n1017\n1\n140"
      },
      {
        "input": "2773 386 1",
        "output": "100\n80\n3139\n100\n220\n3279\n1\n140"
      },
      {
        "input": "373 887 1",
        "output": "100\n80\n1240\n0\n220\n1480\n1\n240"
      },
      {
        "input": "688 1792 1",
        "output": "100\n80\n2460\n100\n160\n2540\n1\n80"
      },
      {
        "input": "1201 2666 1",
        "output": "100\n80\n3847\n200\n160\n3827\n2\n20"
      },
      {
        "input": "1467 1612 0",
        "output": "100\n0\n2979\n200\n0\n2879\n2\n100"
      },
      {
        "input": "1873 32 1",
        "output": "100\n80\n1885\n100\n220\n2025\n1\n140"
      },
      {
        "input": "962 2029 1",
        "output": "100\n80\n2971\n100\n160\n3051\n1\n80"
      },
      {
        "input": "723 2360 0",
        "output": "100\n0\n2983\n100\n0\n2983\n1\n0"
      },
      {
        "input": "1409 2040 1",
        "output": "100\n80\n3429\n200\n160\n3409\n2\n20"
      },
      {
        "input": "2235 712 1",
        "output": "100\n80\n2927\n100\n160\n3007\n1\n80"
      },
      {
        "input": "105 45 0",
        "output": "0\n60\n210\n0\n120\n270\n1\n60"
      },
      {
        "input": "1084 117 0",
        "output": "100\n0\n1101\n100\n60\n1161\n1\n60"
      },
      {
        "input": "1966 662 1",
        "output": "100\n80\n2608\n100\n160\n2688\n1\n80"
      },
      {
        "input": "1495 1624 1",
        "output": "100\n80\n3099\n200\n160\n3079\n2\n20"
      },
      {
        "input": "1502 2880 0",
        "output": "100\n0\n4282\n200\n0\n4182\n2\n100"
      },
      {
        "input": "2427 2644 1",
        "output": "100\n80\n5051\n200\n160\n5031\n2\n20"
      },
      {
        "input": "2664 1083 1",
        "output": "100\n80\n3727\n200\n160\n3707\n2\n20"
      },
      {
        "input": "1510 465 0",
        "output": "100\n0\n1875\n100\n60\n1935\n1\n60"
      },
      {
        "input": "2432 1844 1",
        "output": "100\n80\n4256\n200\n160\n4236\n2\n20"
      },
      {
        "input": "1536 2515 0",
        "output": "100\n0\n3951\n200\n0\n3851\n2\n100"
      },
      {
        "input": "2522 68 1",
        "output": "100\n80\n2570\n100\n220\n2710\n1\n140"
      },
      {
        "input": "2726 364 1",
        "output": "100\n80\n3070\n100\n220\n3210\n1\n140"
      },
      {
        "input": "940 2557 0",
        "output": "100\n0\n3397\n100\n0\n3397\n1\n0"
      },
      {
        "input": "2872 996 0",
        "output": "100\n0\n3768\n100\n0\n3768\n1\n0"
      },
      {
        "input": "2250 11 1",
        "output": "100\n80\n2241\n100\n220\n2381\n1\n140"
      },
      {
        "input": "2685 1564 0",
        "output": "100\n0\n4149\n200\n0\n4049\n2\n100"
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
        "input": "0 0",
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
    "id": "challenge-dispatch-double",
    "after": "app-rescue-dispatch",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "兩起救援事件調度",
      "en": "Two rescue dispatches"
    },
    "description": {
      "zh": "三個站 A,B,C 有可派人員 a,b,c。依序發生兩件事件，需求 x,y 人，每次只能由單一站全數供應，選剩餘人數最多且足夠者，平手優先 A、B、C。若最大站仍不足，該事件拒絕且不扣人，後續事件仍要處理。已派出的人員不返回。請輸出兩事件所選站號（拒絕0）、三站最終剩餘、最大與最小的差及總派遣人數。每次選擇均以派遣當下數量為準。",
      "en": "Two sequential rescue calls x,y. Choose the largest remaining station with sufficient staff, ties A/B/C; reject without changes if insufficient. Personnel never return. Report assignments, final staff, spread and total dispatched."
    },
    "input": {
      "zh": "a b c x y；人數 0–1000，需求1–1000。",
      "en": "a b c x y; capacities 0–1000, demands 1–1000."
    },
    "output": {
      "zh": "七行：事件1、事件2 站號0/1/2/3；A,B,C 剩餘；極差；總派出。",
      "en": "7 lines: stations for calls 1,2; final A,B,C; spread; total sent."
    },
    "hint": {
      "zh": "每次事件後要更新站內人數。",
      "en": "Update capacity after each call."
    },
    "solution": "read a:Int\nread b:Int\nread c:Int\nread x:Int\nread y:Int\nsent = 0\nbest = a\nstation = 1\nif b > best\n    best = b\n    station = 2\nif c > best\n    best = c\n    station = 3\nif best < x\n    station = 0\nelse\n    sent += x\n    if station == 1\n        a -= x\n    else if station == 2\n        b -= x\n    else\n        c -= x\nsay station\nbest = a\nstation = 1\nif b > best\n    best = b\n    station = 2\nif c > best\n    best = c\n    station = 3\nif best < y\n    station = 0\nelse\n    sent += y\n    if station == 1\n        a -= y\n    else if station == 2\n        b -= y\n    else\n        c -= y\nsay station\nlo = a\nhi = a\nif b < lo\n    lo = b\nif c < lo\n    lo = c\nif b > hi\n    hi = b\nif c > hi\n    hi = c\nsay a\nsay b\nsay c\nsay hi - lo\nsay sent",
    "starter": "# Your code\n",
    "cases": [
      {
        "input": "0 0 0 1 1",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "1000 1000 1000 1000 1000",
        "output": "1\n2\n0\n0\n1000\n1000\n2000"
      },
      {
        "input": "10 10 10 10 10",
        "output": "1\n2\n0\n0\n10\n10\n20"
      },
      {
        "input": "1 0 0 2 1",
        "output": "0\n1\n0\n0\n0\n0\n1"
      },
      {
        "input": "519 942 250 242 982",
        "output": "2\n0\n519\n700\n250\n450\n242"
      },
      {
        "input": "71 14 214 455 763",
        "output": "0\n0\n71\n14\n214\n200\n0"
      },
      {
        "input": "970 106 903 307 492",
        "output": "1\n3\n663\n106\n411\n557\n799"
      },
      {
        "input": "294 17 723 656 775",
        "output": "3\n0\n294\n17\n67\n277\n656"
      },
      {
        "input": "485 155 251 459 392",
        "output": "1\n0\n26\n155\n251\n225\n459"
      },
      {
        "input": "603 693 338 883 513",
        "output": "0\n2\n603\n180\n338\n423\n513"
      },
      {
        "input": "438 465 495 18 543",
        "output": "3\n0\n438\n465\n477\n39\n18"
      },
      {
        "input": "816 88 735 334 117",
        "output": "1\n3\n482\n88\n618\n530\n451"
      },
      {
        "input": "922 231 10 237 644",
        "output": "1\n1\n41\n231\n10\n221\n881"
      },
      {
        "input": "435 27 149 909 740",
        "output": "0\n0\n435\n27\n149\n408\n0"
      },
      {
        "input": "756 206 625 596 518",
        "output": "1\n3\n160\n206\n107\n99\n1114"
      },
      {
        "input": "109 658 955 406 452",
        "output": "3\n2\n109\n206\n549\n440\n858"
      },
      {
        "input": "632 584 317 419 1000",
        "output": "1\n0\n213\n584\n317\n371\n419"
      },
      {
        "input": "500 155 25 251 659",
        "output": "1\n0\n249\n155\n25\n224\n251"
      },
      {
        "input": "326 695 976 115 663",
        "output": "3\n3\n326\n695\n198\n497\n778"
      },
      {
        "input": "130 1 730 835 750",
        "output": "0\n0\n130\n1\n730\n729\n0"
      },
      {
        "input": "60 631 878 129 959",
        "output": "3\n0\n60\n631\n749\n689\n129"
      },
      {
        "input": "63 889 62 713 335",
        "output": "2\n0\n63\n176\n62\n114\n713"
      },
      {
        "input": "717 688 814 661 597",
        "output": "3\n1\n120\n688\n153\n568\n1258"
      },
      {
        "input": "279 233 939 730 697",
        "output": "3\n0\n279\n233\n209\n70\n730"
      },
      {
        "input": "93 516 904 115 309",
        "output": "3\n3\n93\n516\n480\n423\n424"
      },
      {
        "input": "209 988 739 609 198",
        "output": "2\n3\n209\n379\n541\n332\n807"
      },
      {
        "input": "248 456 312 29 413",
        "output": "2\n2\n248\n14\n312\n298\n442"
      },
      {
        "input": "514 365 575 797 953",
        "output": "0\n0\n514\n365\n575\n210\n0"
      },
      {
        "input": "966 727 390 238 663",
        "output": "1\n1\n65\n727\n390\n662\n901"
      },
      {
        "input": "517 105 92 721 675",
        "output": "0\n0\n517\n105\n92\n425\n0"
      },
      {
        "input": "144 3 792 791 737",
        "output": "3\n0\n144\n3\n1\n143\n791"
      },
      {
        "input": "282 792 523 618 896",
        "output": "2\n0\n282\n174\n523\n349\n618"
      },
      {
        "input": "340 572 263 29 815",
        "output": "2\n0\n340\n543\n263\n280\n29"
      },
      {
        "input": "351 848 766 380 378",
        "output": "2\n3\n351\n468\n388\n117\n758"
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
        "input": "0 0 0 1",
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
