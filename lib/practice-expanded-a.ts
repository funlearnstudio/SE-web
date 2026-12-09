export const expandedA=[
  {
    "id": "case-progressive-tariff-1",
    "topic": "progressive-tariff",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "自來水階梯收費",
      "en": "Tiered water bill"
    },
    "description": {
      "zh": "社區管理員需要建立用水量結算系統。每次結算只收到一筆實際用量 n，單位為立方公尺。為了讓低用量與高用量分別適用不同單價，管理規則將用量拆成三段，而不是依最終用量將全部數量乘上同一個單價。固定服務費為 40 元，無論是否有使用都要收取。\n\n第一段包含最前 10 立方公尺，每單位 8 元；第二段從超過 10 到累計 30 為止，每單位 13 元；第三段為超過 30 的部分，每單位 21 元。請先求各段實際數量，再算三段費用的合計及含服務費的應付總額。\n\nn 恰好等於分界時，不會進入下一段。n=0 時三段數量及用量費均為0，但仍須支付固定費。各段數量的總和必須等於 n，不能出現負數，也不使用任何小數或折扣。",
      "en": "Calculate a progressive bill for the measured usage n. Marginal rates apply separately to three bands, plus a fixed fee 40.\n\nFirst 10 units at 8, next 20 at 13, remaining at 21. Report quantities, subtotal and total.\n\nAt exact boundaries the next band is empty. Zero usage still incurs the fixed fee. Counts sum to n."
    },
    "variables": {
      "zh": "n：本次用量；x,y,z：三段用量；S：用量費；T：應付金額。",
      "en": "n usage; x,y,z band counts; S usage charge; T total."
    },
    "definition": {
      "zh": "x=min(n,10)；y=min(max(n−10,0),20)；z=max(n−30,0)。S=8x+13y+21z，T=S+40。",
      "en": "x=min(n,10), y=min(max(n-10,0),20), z=max(n-30,0); S=8x+13y+21z,T=S+40."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000；以立方公尺計。",
      "en": "One integer n, 0..100000."
    },
    "output": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "outputFields": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "sampleExplanation": {
      "zh": "範例一：用量33拆為10、20、3，用量費為403元，再加固定費40元得到443元。",
      "en": "Example 1: The bill for 33 is 443, with band counts 10, 20, 3."
    },
    "hint": {
      "zh": "每段只處理落在該區間的數量。",
      "en": "Compute each marginal band independently."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nif x > 10\n    x = 10\ny = n - x\nif y > 20\n    y = 20\nz = n - x - y\nsubtotal = x * 8 + y * 13 + z * 21\ntotal = subtotal + 40\nsay x\nsay y\nsay z\nsay subtotal\nsay total",
    "cases": [
      {
        "input": "33",
        "output": "10\n20\n3\n403\n443"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n40"
      },
      {
        "input": "9",
        "output": "9\n0\n0\n72\n112"
      },
      {
        "input": "10",
        "output": "10\n0\n0\n80\n120"
      },
      {
        "input": "11",
        "output": "10\n1\n0\n93\n133"
      },
      {
        "input": "29",
        "output": "10\n19\n0\n327\n367"
      },
      {
        "input": "30",
        "output": "10\n20\n0\n340\n380"
      },
      {
        "input": "31",
        "output": "10\n20\n1\n361\n401"
      },
      {
        "input": "100000",
        "output": "10\n20\n99970\n2099710\n2099750"
      },
      {
        "input": "62174",
        "output": "10\n20\n62144\n1305364\n1305404"
      },
      {
        "input": "38507",
        "output": "10\n20\n38477\n808357\n808397"
      },
      {
        "input": "97284",
        "output": "10\n20\n97254\n2042674\n2042714"
      },
      {
        "input": "82624",
        "output": "10\n20\n82594\n1734814\n1734854"
      },
      {
        "input": "40033",
        "output": "10\n20\n40003\n840403\n840443"
      },
      {
        "input": "75173",
        "output": "10\n20\n75143\n1578343\n1578383"
      },
      {
        "input": "40012",
        "output": "10\n20\n39982\n839962\n840002"
      },
      {
        "input": "67275",
        "output": "10\n20\n67245\n1412485\n1412525"
      },
      {
        "input": "89318",
        "output": "10\n20\n89288\n1875388\n1875428"
      },
      {
        "input": "84247",
        "output": "10\n20\n84217\n1768897\n1768937"
      },
      {
        "input": "61374",
        "output": "10\n20\n61344\n1288564\n1288604"
      },
      {
        "input": "98447",
        "output": "10\n20\n98417\n2067097\n2067137"
      },
      {
        "input": "39728",
        "output": "10\n20\n39698\n833998\n834038"
      },
      {
        "input": "30919",
        "output": "10\n20\n30889\n649009\n649049"
      },
      {
        "input": "2579",
        "output": "10\n20\n2549\n53869\n53909"
      },
      {
        "input": "70883",
        "output": "10\n20\n70853\n1488253\n1488293"
      },
      {
        "input": "49006",
        "output": "10\n20\n48976\n1028836\n1028876"
      },
      {
        "input": "14036",
        "output": "10\n20\n14006\n294466\n294506"
      },
      {
        "input": "47594",
        "output": "10\n20\n47564\n999184\n999224"
      },
      {
        "input": "89847",
        "output": "10\n20\n89817\n1886497\n1886537"
      },
      {
        "input": "78904",
        "output": "10\n20\n78874\n1656694\n1656734"
      },
      {
        "input": "45787",
        "output": "10\n20\n45757\n961237\n961277"
      },
      {
        "input": "25314",
        "output": "10\n20\n25284\n531304\n531344"
      },
      {
        "input": "59590",
        "output": "10\n20\n59560\n1251100\n1251140"
      },
      {
        "input": "89460",
        "output": "10\n20\n89430\n1878370\n1878410"
      },
      {
        "input": "84264",
        "output": "10\n20\n84234\n1769254\n1769294"
      },
      {
        "input": "73022",
        "output": "10\n20\n72992\n1533172\n1533212"
      },
      {
        "input": "27403",
        "output": "10\n20\n27373\n575173\n575213"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-progressive-tariff-2",
    "topic": "progressive-tariff",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "雲端主機用量帳單",
      "en": "Cloud hosting bill"
    },
    "description": {
      "zh": "網站維護員需要建立運算時數結算系統。每次結算只收到一筆實際用量 n，單位為小時。為了讓低用量與高用量分別適用不同單價，管理規則將用量拆成三段，而不是依最終用量將全部數量乘上同一個單價。固定服務費為 60 元，無論是否有使用都要收取。\n\n第一段包含最前 20 小時，每單位 3 元；第二段從超過 20 到累計 80 為止，每單位 7 元；第三段為超過 80 的部分，每單位 11 元。請先求各段實際數量，再算三段費用的合計及含服務費的應付總額。\n\nn 恰好等於分界時，不會進入下一段。n=0 時三段數量及用量費均為0，但仍須支付固定費。各段數量的總和必須等於 n，不能出現負數，也不使用任何小數或折扣。",
      "en": "Calculate a progressive bill for the measured usage n. Marginal rates apply separately to three bands, plus a fixed fee 60.\n\nFirst 20 units at 3, next 60 at 7, remaining at 11. Report quantities, subtotal and total.\n\nAt exact boundaries the next band is empty. Zero usage still incurs the fixed fee. Counts sum to n."
    },
    "variables": {
      "zh": "n：本次用量；x,y,z：三段用量；S：用量費；T：應付金額。",
      "en": "n usage; x,y,z band counts; S usage charge; T total."
    },
    "definition": {
      "zh": "x=min(n,20)；y=min(max(n−20,0),60)；z=max(n−80,0)。S=3x+7y+11z，T=S+60。",
      "en": "x=min(n,20), y=min(max(n-20,0),60), z=max(n-80,0); S=3x+7y+11z,T=S+60."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000；以小時計。",
      "en": "One integer n, 0..100000."
    },
    "output": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "outputFields": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "sampleExplanation": {
      "zh": "範例一：用量83拆為20、60、3，用量費為513元，再加固定費60元得到573元。",
      "en": "Example 1: The bill for 83 is 573, with band counts 20, 60, 3."
    },
    "hint": {
      "zh": "每段只處理落在該區間的數量。",
      "en": "Compute each marginal band independently."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nif x > 20\n    x = 20\ny = n - x\nif y > 60\n    y = 60\nz = n - x - y\nsubtotal = x * 3 + y * 7 + z * 11\ntotal = subtotal + 60\nsay x\nsay y\nsay z\nsay subtotal\nsay total",
    "cases": [
      {
        "input": "83",
        "output": "20\n60\n3\n513\n573"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n60"
      },
      {
        "input": "19",
        "output": "19\n0\n0\n57\n117"
      },
      {
        "input": "20",
        "output": "20\n0\n0\n60\n120"
      },
      {
        "input": "21",
        "output": "20\n1\n0\n67\n127"
      },
      {
        "input": "79",
        "output": "20\n59\n0\n473\n533"
      },
      {
        "input": "80",
        "output": "20\n60\n0\n480\n540"
      },
      {
        "input": "81",
        "output": "20\n60\n1\n491\n551"
      },
      {
        "input": "100000",
        "output": "20\n60\n99920\n1099600\n1099660"
      },
      {
        "input": "18058",
        "output": "20\n60\n17978\n198238\n198298"
      },
      {
        "input": "4018",
        "output": "20\n60\n3938\n43798\n43858"
      },
      {
        "input": "3372",
        "output": "20\n60\n3292\n36692\n36752"
      },
      {
        "input": "73652",
        "output": "20\n60\n73572\n809772\n809832"
      },
      {
        "input": "46563",
        "output": "20\n60\n46483\n511793\n511853"
      },
      {
        "input": "90489",
        "output": "20\n60\n90409\n994979\n995039"
      },
      {
        "input": "73749",
        "output": "20\n60\n73669\n810839\n810899"
      },
      {
        "input": "62001",
        "output": "20\n60\n61921\n681611\n681671"
      },
      {
        "input": "90205",
        "output": "20\n60\n90125\n991855\n991915"
      },
      {
        "input": "95877",
        "output": "20\n60\n95797\n1054247\n1054307"
      },
      {
        "input": "3514",
        "output": "20\n60\n3434\n38254\n38314"
      },
      {
        "input": "12380",
        "output": "20\n60\n12300\n135780\n135840"
      },
      {
        "input": "26306",
        "output": "20\n60\n26226\n288966\n289026"
      },
      {
        "input": "52212",
        "output": "20\n60\n52132\n573932\n573992"
      },
      {
        "input": "3560",
        "output": "20\n60\n3480\n38760\n38820"
      },
      {
        "input": "2672",
        "output": "20\n60\n2592\n28992\n29052"
      },
      {
        "input": "71917",
        "output": "20\n60\n71837\n790687\n790747"
      },
      {
        "input": "52923",
        "output": "20\n60\n52843\n581753\n581813"
      },
      {
        "input": "75181",
        "output": "20\n60\n75101\n826591\n826651"
      },
      {
        "input": "9228",
        "output": "20\n60\n9148\n101108\n101168"
      },
      {
        "input": "57916",
        "output": "20\n60\n57836\n636676\n636736"
      },
      {
        "input": "18341",
        "output": "20\n60\n18261\n201351\n201411"
      },
      {
        "input": "23",
        "output": "20\n3\n0\n81\n141"
      },
      {
        "input": "72526",
        "output": "20\n60\n72446\n797386\n797446"
      },
      {
        "input": "84118",
        "output": "20\n60\n84038\n924898\n924958"
      },
      {
        "input": "51536",
        "output": "20\n60\n51456\n566496\n566556"
      },
      {
        "input": "43733",
        "output": "20\n60\n43653\n480663\n480723"
      },
      {
        "input": "65275",
        "output": "20\n60\n65195\n717625\n717685"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-progressive-tariff-3",
    "topic": "progressive-tariff",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "電動車充電帳單",
      "en": "EV charging bill"
    },
    "description": {
      "zh": "充電站管理員需要建立充電度數結算系統。每次結算只收到一筆實際用量 n，單位為度。為了讓低用量與高用量分別適用不同單價，管理規則將用量拆成三段，而不是依最終用量將全部數量乘上同一個單價。固定服務費為 25 元，無論是否有使用都要收取。\n\n第一段包含最前 15 度，每單位 5 元；第二段從超過 15 到累計 50 為止，每單位 9 元；第三段為超過 50 的部分，每單位 14 元。請先求各段實際數量，再算三段費用的合計及含服務費的應付總額。\n\nn 恰好等於分界時，不會進入下一段。n=0 時三段數量及用量費均為0，但仍須支付固定費。各段數量的總和必須等於 n，不能出現負數，也不使用任何小數或折扣。",
      "en": "Calculate a progressive bill for the measured usage n. Marginal rates apply separately to three bands, plus a fixed fee 25.\n\nFirst 15 units at 5, next 35 at 9, remaining at 14. Report quantities, subtotal and total.\n\nAt exact boundaries the next band is empty. Zero usage still incurs the fixed fee. Counts sum to n."
    },
    "variables": {
      "zh": "n：本次用量；x,y,z：三段用量；S：用量費；T：應付金額。",
      "en": "n usage; x,y,z band counts; S usage charge; T total."
    },
    "definition": {
      "zh": "x=min(n,15)；y=min(max(n−15,0),35)；z=max(n−50,0)。S=5x+9y+14z，T=S+25。",
      "en": "x=min(n,15), y=min(max(n-15,0),35), z=max(n-50,0); S=5x+9y+14z,T=S+25."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000；以度計。",
      "en": "One integer n, 0..100000."
    },
    "output": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "outputFields": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "sampleExplanation": {
      "zh": "範例一：用量53拆為15、35、3，用量費為432元，再加固定費25元得到457元。",
      "en": "Example 1: The bill for 53 is 457, with band counts 15, 35, 3."
    },
    "hint": {
      "zh": "每段只處理落在該區間的數量。",
      "en": "Compute each marginal band independently."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nif x > 15\n    x = 15\ny = n - x\nif y > 35\n    y = 35\nz = n - x - y\nsubtotal = x * 5 + y * 9 + z * 14\ntotal = subtotal + 25\nsay x\nsay y\nsay z\nsay subtotal\nsay total",
    "cases": [
      {
        "input": "53",
        "output": "15\n35\n3\n432\n457"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n25"
      },
      {
        "input": "14",
        "output": "14\n0\n0\n70\n95"
      },
      {
        "input": "15",
        "output": "15\n0\n0\n75\n100"
      },
      {
        "input": "16",
        "output": "15\n1\n0\n84\n109"
      },
      {
        "input": "49",
        "output": "15\n34\n0\n381\n406"
      },
      {
        "input": "50",
        "output": "15\n35\n0\n390\n415"
      },
      {
        "input": "51",
        "output": "15\n35\n1\n404\n429"
      },
      {
        "input": "100000",
        "output": "15\n35\n99950\n1399690\n1399715"
      },
      {
        "input": "17676",
        "output": "15\n35\n17626\n247154\n247179"
      },
      {
        "input": "88428",
        "output": "15\n35\n88378\n1237682\n1237707"
      },
      {
        "input": "45865",
        "output": "15\n35\n45815\n641800\n641825"
      },
      {
        "input": "44380",
        "output": "15\n35\n44330\n621010\n621035"
      },
      {
        "input": "32400",
        "output": "15\n35\n32350\n453290\n453315"
      },
      {
        "input": "61705",
        "output": "15\n35\n61655\n863560\n863585"
      },
      {
        "input": "90791",
        "output": "15\n35\n90741\n1270764\n1270789"
      },
      {
        "input": "29633",
        "output": "15\n35\n29583\n414552\n414577"
      },
      {
        "input": "97234",
        "output": "15\n35\n97184\n1360966\n1360991"
      },
      {
        "input": "15258",
        "output": "15\n35\n15208\n213302\n213327"
      },
      {
        "input": "35479",
        "output": "15\n35\n35429\n496396\n496421"
      },
      {
        "input": "24968",
        "output": "15\n35\n24918\n349242\n349267"
      },
      {
        "input": "40990",
        "output": "15\n35\n40940\n573550\n573575"
      },
      {
        "input": "16538",
        "output": "15\n35\n16488\n231222\n231247"
      },
      {
        "input": "56078",
        "output": "15\n35\n56028\n784782\n784807"
      },
      {
        "input": "67779",
        "output": "15\n35\n67729\n948596\n948621"
      },
      {
        "input": "36023",
        "output": "15\n35\n35973\n504012\n504037"
      },
      {
        "input": "6839",
        "output": "15\n35\n6789\n95436\n95461"
      },
      {
        "input": "53106",
        "output": "15\n35\n53056\n743174\n743199"
      },
      {
        "input": "10656",
        "output": "15\n35\n10606\n148874\n148899"
      },
      {
        "input": "62347",
        "output": "15\n35\n62297\n872548\n872573"
      },
      {
        "input": "95902",
        "output": "15\n35\n95852\n1342318\n1342343"
      },
      {
        "input": "65715",
        "output": "15\n35\n65665\n919700\n919725"
      },
      {
        "input": "1378",
        "output": "15\n35\n1328\n18982\n19007"
      },
      {
        "input": "29326",
        "output": "15\n35\n29276\n410254\n410279"
      },
      {
        "input": "42510",
        "output": "15\n35\n42460\n594830\n594855"
      },
      {
        "input": "16795",
        "output": "15\n35\n16745\n234820\n234845"
      },
      {
        "input": "76970",
        "output": "15\n35\n76920\n1077270\n1077295"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-progressive-tariff-4",
    "topic": "progressive-tariff",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "運動場地租借費",
      "en": "Sports court rental"
    },
    "description": {
      "zh": "運動中心管理員需要建立租借時間結算系統。每次結算只收到一筆實際用量 n，單位為小時。為了讓低用量與高用量分別適用不同單價，管理規則將用量拆成三段，而不是依最終用量將全部數量乘上同一個單價。固定服務費為 200 元，無論是否有使用都要收取。\n\n第一段包含最前 4 小時，每單位 80 元；第二段從超過 4 到累計 12 為止，每單位 120 元；第三段為超過 12 的部分，每單位 180 元。請先求各段實際數量，再算三段費用的合計及含服務費的應付總額。\n\nn 恰好等於分界時，不會進入下一段。n=0 時三段數量及用量費均為0，但仍須支付固定費。各段數量的總和必須等於 n，不能出現負數，也不使用任何小數或折扣。",
      "en": "Calculate a progressive bill for the measured usage n. Marginal rates apply separately to three bands, plus a fixed fee 200.\n\nFirst 4 units at 80, next 8 at 120, remaining at 180. Report quantities, subtotal and total.\n\nAt exact boundaries the next band is empty. Zero usage still incurs the fixed fee. Counts sum to n."
    },
    "variables": {
      "zh": "n：本次用量；x,y,z：三段用量；S：用量費；T：應付金額。",
      "en": "n usage; x,y,z band counts; S usage charge; T total."
    },
    "definition": {
      "zh": "x=min(n,4)；y=min(max(n−4,0),8)；z=max(n−12,0)。S=80x+120y+180z，T=S+200。",
      "en": "x=min(n,4), y=min(max(n-4,0),8), z=max(n-12,0); S=80x+120y+180z,T=S+200."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000；以小時計。",
      "en": "One integer n, 0..100000."
    },
    "output": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "outputFields": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "sampleExplanation": {
      "zh": "範例一：用量15拆為4、8、3，用量費為1820元，再加固定費200元得到2020元。",
      "en": "Example 1: The bill for 15 is 2020, with band counts 4, 8, 3."
    },
    "hint": {
      "zh": "每段只處理落在該區間的數量。",
      "en": "Compute each marginal band independently."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nif x > 4\n    x = 4\ny = n - x\nif y > 8\n    y = 8\nz = n - x - y\nsubtotal = x * 80 + y * 120 + z * 180\ntotal = subtotal + 200\nsay x\nsay y\nsay z\nsay subtotal\nsay total",
    "cases": [
      {
        "input": "15",
        "output": "4\n8\n3\n1820\n2020"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n200"
      },
      {
        "input": "3",
        "output": "3\n0\n0\n240\n440"
      },
      {
        "input": "4",
        "output": "4\n0\n0\n320\n520"
      },
      {
        "input": "5",
        "output": "4\n1\n0\n440\n640"
      },
      {
        "input": "11",
        "output": "4\n7\n0\n1160\n1360"
      },
      {
        "input": "12",
        "output": "4\n8\n0\n1280\n1480"
      },
      {
        "input": "13",
        "output": "4\n8\n1\n1460\n1660"
      },
      {
        "input": "100000",
        "output": "4\n8\n99988\n17999120\n17999320"
      },
      {
        "input": "19728",
        "output": "4\n8\n19716\n3550160\n3550360"
      },
      {
        "input": "86481",
        "output": "4\n8\n86469\n15565700\n15565900"
      },
      {
        "input": "3324",
        "output": "4\n8\n3312\n597440\n597640"
      },
      {
        "input": "19647",
        "output": "4\n8\n19635\n3535580\n3535780"
      },
      {
        "input": "92256",
        "output": "4\n8\n92244\n16605200\n16605400"
      },
      {
        "input": "86810",
        "output": "4\n8\n86798\n15624920\n15625120"
      },
      {
        "input": "73390",
        "output": "4\n8\n73378\n13209320\n13209520"
      },
      {
        "input": "298",
        "output": "4\n8\n286\n52760\n52960"
      },
      {
        "input": "87688",
        "output": "4\n8\n87676\n15782960\n15783160"
      },
      {
        "input": "54367",
        "output": "4\n8\n54355\n9785180\n9785380"
      },
      {
        "input": "32171",
        "output": "4\n8\n32159\n5789900\n5790100"
      },
      {
        "input": "62223",
        "output": "4\n8\n62211\n11199260\n11199460"
      },
      {
        "input": "38707",
        "output": "4\n8\n38695\n6966380\n6966580"
      },
      {
        "input": "56825",
        "output": "4\n8\n56813\n10227620\n10227820"
      },
      {
        "input": "74046",
        "output": "4\n8\n74034\n13327400\n13327600"
      },
      {
        "input": "36362",
        "output": "4\n8\n36350\n6544280\n6544480"
      },
      {
        "input": "58009",
        "output": "4\n8\n57997\n10440740\n10440940"
      },
      {
        "input": "94059",
        "output": "4\n8\n94047\n16929740\n16929940"
      },
      {
        "input": "43740",
        "output": "4\n8\n43728\n7872320\n7872520"
      },
      {
        "input": "4691",
        "output": "4\n8\n4679\n843500\n843700"
      },
      {
        "input": "60523",
        "output": "4\n8\n60511\n10893260\n10893460"
      },
      {
        "input": "10231",
        "output": "4\n8\n10219\n1840700\n1840900"
      },
      {
        "input": "776",
        "output": "4\n8\n764\n138800\n139000"
      },
      {
        "input": "1335",
        "output": "4\n8\n1323\n239420\n239620"
      },
      {
        "input": "82898",
        "output": "4\n8\n82886\n14920760\n14920960"
      },
      {
        "input": "83413",
        "output": "4\n8\n83401\n15013460\n15013660"
      },
      {
        "input": "96666",
        "output": "4\n8\n96654\n17399000\n17399200"
      },
      {
        "input": "92695",
        "output": "4\n8\n92683\n16684220\n16684420"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-progressive-tariff-5",
    "topic": "progressive-tariff",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "印刷工坊分級成本",
      "en": "Print workshop pricing"
    },
    "description": {
      "zh": "印刷工坊需要建立印刷數量結算系統。每次結算只收到一筆實際用量 n，單位為張。為了讓低用量與高用量分別適用不同單價，管理規則將用量拆成三段，而不是依最終用量將全部數量乘上同一個單價。固定服務費為 50 元，無論是否有使用都要收取。\n\n第一段包含最前 100 張，每單位 2 元；第二段從超過 100 到累計 300 為止，每單位 4 元；第三段為超過 300 的部分，每單位 6 元。請先求各段實際數量，再算三段費用的合計及含服務費的應付總額。\n\nn 恰好等於分界時，不會進入下一段。n=0 時三段數量及用量費均為0，但仍須支付固定費。各段數量的總和必須等於 n，不能出現負數，也不使用任何小數或折扣。",
      "en": "Calculate a progressive bill for the measured usage n. Marginal rates apply separately to three bands, plus a fixed fee 50.\n\nFirst 100 units at 2, next 200 at 4, remaining at 6. Report quantities, subtotal and total.\n\nAt exact boundaries the next band is empty. Zero usage still incurs the fixed fee. Counts sum to n."
    },
    "variables": {
      "zh": "n：本次用量；x,y,z：三段用量；S：用量費；T：應付金額。",
      "en": "n usage; x,y,z band counts; S usage charge; T total."
    },
    "definition": {
      "zh": "x=min(n,100)；y=min(max(n−100,0),200)；z=max(n−300,0)。S=2x+4y+6z，T=S+50。",
      "en": "x=min(n,100), y=min(max(n-100,0),200), z=max(n-300,0); S=2x+4y+6z,T=S+50."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000；以張計。",
      "en": "One integer n, 0..100000."
    },
    "output": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "outputFields": {
      "zh": "五行，每行一個整數：x、y、z、S、T，依序表示三段用量、用量費及總應付金額（元）。",
      "en": "Five integer lines x,y,z,S,T."
    },
    "sampleExplanation": {
      "zh": "範例一：用量303拆為100、200、3，用量費為1018元，再加固定費50元得到1068元。",
      "en": "Example 1: The bill for 303 is 1068, with band counts 100, 200, 3."
    },
    "hint": {
      "zh": "每段只處理落在該區間的數量。",
      "en": "Compute each marginal band independently."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nx = n\nif x > 100\n    x = 100\ny = n - x\nif y > 200\n    y = 200\nz = n - x - y\nsubtotal = x * 2 + y * 4 + z * 6\ntotal = subtotal + 50\nsay x\nsay y\nsay z\nsay subtotal\nsay total",
    "cases": [
      {
        "input": "303",
        "output": "100\n200\n3\n1018\n1068"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n50"
      },
      {
        "input": "99",
        "output": "99\n0\n0\n198\n248"
      },
      {
        "input": "100",
        "output": "100\n0\n0\n200\n250"
      },
      {
        "input": "101",
        "output": "100\n1\n0\n204\n254"
      },
      {
        "input": "299",
        "output": "100\n199\n0\n996\n1046"
      },
      {
        "input": "300",
        "output": "100\n200\n0\n1000\n1050"
      },
      {
        "input": "301",
        "output": "100\n200\n1\n1006\n1056"
      },
      {
        "input": "100000",
        "output": "100\n200\n99700\n599200\n599250"
      },
      {
        "input": "23237",
        "output": "100\n200\n22937\n138622\n138672"
      },
      {
        "input": "24530",
        "output": "100\n200\n24230\n146380\n146430"
      },
      {
        "input": "27624",
        "output": "100\n200\n27324\n164944\n164994"
      },
      {
        "input": "16299",
        "output": "100\n200\n15999\n96994\n97044"
      },
      {
        "input": "3629",
        "output": "100\n200\n3329\n20974\n21024"
      },
      {
        "input": "29778",
        "output": "100\n200\n29478\n177868\n177918"
      },
      {
        "input": "96870",
        "output": "100\n200\n96570\n580420\n580470"
      },
      {
        "input": "62296",
        "output": "100\n200\n61996\n372976\n373026"
      },
      {
        "input": "62040",
        "output": "100\n200\n61740\n371440\n371490"
      },
      {
        "input": "98612",
        "output": "100\n200\n98312\n590872\n590922"
      },
      {
        "input": "55815",
        "output": "100\n200\n55515\n334090\n334140"
      },
      {
        "input": "39594",
        "output": "100\n200\n39294\n236764\n236814"
      },
      {
        "input": "71198",
        "output": "100\n200\n70898\n426388\n426438"
      },
      {
        "input": "13890",
        "output": "100\n200\n13590\n82540\n82590"
      },
      {
        "input": "13961",
        "output": "100\n200\n13661\n82966\n83016"
      },
      {
        "input": "10556",
        "output": "100\n200\n10256\n62536\n62586"
      },
      {
        "input": "9085",
        "output": "100\n200\n8785\n53710\n53760"
      },
      {
        "input": "35683",
        "output": "100\n200\n35383\n213298\n213348"
      },
      {
        "input": "68779",
        "output": "100\n200\n68479\n411874\n411924"
      },
      {
        "input": "208",
        "output": "100\n108\n0\n632\n682"
      },
      {
        "input": "68811",
        "output": "100\n200\n68511\n412066\n412116"
      },
      {
        "input": "87232",
        "output": "100\n200\n86932\n522592\n522642"
      },
      {
        "input": "86360",
        "output": "100\n200\n86060\n517360\n517410"
      },
      {
        "input": "4839",
        "output": "100\n200\n4539\n28234\n28284"
      },
      {
        "input": "89867",
        "output": "100\n200\n89567\n538402\n538452"
      },
      {
        "input": "27211",
        "output": "100\n200\n26911\n162466\n162516"
      },
      {
        "input": "13617",
        "output": "100\n200\n13317\n80902\n80952"
      },
      {
        "input": "27264",
        "output": "100\n200\n26964\n162784\n162834"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-batch-packaging-1",
    "topic": "batch-packaging",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "網購商品裝箱規劃",
      "en": "Online order packing"
    },
    "description": {
      "zh": "網購倉庫收到 n 件商品，需要分配到兩種標準容器中。大型箱容量 48 件、費用 120 元，小型箱容量 12 件、費用 35 元。管理規定必須優先裝滿大型容器，不能為了節省費用自行改用其他策略。大型容器裝滿後，剩餘物品才放入小型容器。\n\n大型容器不允許未裝滿；小型容器除最後一個之外也必須裝滿。若剩餘數量不能被小型容量整除，最後一個仍需收取完整容器費用。請計算兩種容器各使用幾個、總配置容量、未使用容量與整批容器成本。費用不包含物品本身，也沒有額外運費。\n\n當 n=0 時不配置任何容器，五項結果皆為0。當 n 是大型容量的整數倍，小型容器數必須為0；剛好整除小型容量時不可多算一個。不同容器的空位不能用來裝其他訂單，本次只計這一筆資料。",
      "en": "Pack n items using full large containers of capacity 48 first, then small containers of capacity 12. Costs are 120 and 35.\n\nOnly the last small container may be partial, and it costs the full price. Report container counts, capacity, unused slots and cost.\n\nZero items needs no containers. Exact divisions do not allocate an extra container."
    },
    "variables": {
      "zh": "n 為件數；B 為大容器數、S 為小容器數；R 為大型裝箱後剩餘件數，C 為容量，U 為空位，F 為費用。",
      "en": "n items; B,S counts; R remainder; C capacity; U unused; F cost."
    },
    "definition": {
      "zh": "B=⌊n/48⌋，R=n mod 48，S=⌈R/12⌉；C=48B+12S，U=C−n，F=120B+35S。⌈x⌉表示不小於x的最小整數。",
      "en": "B=floor(n/48), R=n mod 48, S=ceil(R/12); C=48B+12S,U=C-n,F=120B+35S."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000。",
      "en": "One integer n in 0..100000."
    },
    "output": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "outputFields": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "sampleExplanation": {
      "zh": "範例一：61件需要1大箱和2小箱，容量72，剩11空位，費用190元。",
      "en": "Example 1: 61 items require 1, 2, 72, 11, 190 in the stated output order."
    },
    "hint": {
      "zh": "整除後以餘數判定是否需要多一個小容器。",
      "en": "Use quotient and remainder."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nremaining = n % 48\nbig = (n - remaining) / 48\nadjusted = remaining + 11\nsmall = (adjusted - adjusted % 12) / 12\ncapacity = big * 48 + small * 12\nunused = capacity - n\ncost = big * 120 + small * 35\nsay big\nsay small\nsay capacity\nsay unused\nsay cost",
    "cases": [
      {
        "input": "61",
        "output": "1\n2\n72\n11\n190"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "11",
        "output": "0\n1\n12\n1\n35"
      },
      {
        "input": "12",
        "output": "0\n1\n12\n0\n35"
      },
      {
        "input": "47",
        "output": "0\n4\n48\n1\n140"
      },
      {
        "input": "48",
        "output": "1\n0\n48\n0\n120"
      },
      {
        "input": "49",
        "output": "1\n1\n60\n11\n155"
      },
      {
        "input": "60",
        "output": "1\n1\n60\n0\n155"
      },
      {
        "input": "100000",
        "output": "2083\n2\n100008\n8\n250030"
      },
      {
        "input": "55910",
        "output": "1164\n4\n55920\n10\n139820"
      },
      {
        "input": "44193",
        "output": "920\n3\n44196\n3\n110505"
      },
      {
        "input": "6961",
        "output": "145\n1\n6972\n11\n17435"
      },
      {
        "input": "73469",
        "output": "1530\n3\n73476\n7\n183705"
      },
      {
        "input": "67325",
        "output": "1402\n3\n67332\n7\n168345"
      },
      {
        "input": "10023",
        "output": "208\n4\n10032\n9\n25100"
      },
      {
        "input": "41783",
        "output": "870\n2\n41784\n1\n104470"
      },
      {
        "input": "96922",
        "output": "2019\n1\n96924\n2\n242315"
      },
      {
        "input": "84505",
        "output": "1760\n3\n84516\n11\n211305"
      },
      {
        "input": "77238",
        "output": "1609\n1\n77244\n6\n193115"
      },
      {
        "input": "13928",
        "output": "290\n1\n13932\n4\n34835"
      },
      {
        "input": "97406",
        "output": "2029\n2\n97416\n10\n243550"
      },
      {
        "input": "23878",
        "output": "497\n2\n23880\n2\n59710"
      },
      {
        "input": "8042",
        "output": "167\n3\n8052\n10\n20145"
      },
      {
        "input": "38491",
        "output": "801\n4\n38496\n5\n96260"
      },
      {
        "input": "11464",
        "output": "238\n4\n11472\n8\n28700"
      },
      {
        "input": "97712",
        "output": "2035\n3\n97716\n4\n244305"
      },
      {
        "input": "54385",
        "output": "1133\n1\n54396\n11\n135995"
      },
      {
        "input": "47243",
        "output": "984\n1\n47244\n1\n118115"
      },
      {
        "input": "4603",
        "output": "95\n4\n4608\n5\n11540"
      },
      {
        "input": "37091",
        "output": "772\n3\n37092\n1\n92745"
      },
      {
        "input": "57007",
        "output": "1187\n3\n57012\n5\n142545"
      },
      {
        "input": "78568",
        "output": "1636\n4\n78576\n8\n196460"
      },
      {
        "input": "28579",
        "output": "595\n2\n28584\n5\n71470"
      },
      {
        "input": "31739",
        "output": "661\n1\n31740\n1\n79355"
      },
      {
        "input": "25597",
        "output": "533\n2\n25608\n11\n64030"
      },
      {
        "input": "39909",
        "output": "831\n2\n39912\n3\n99790"
      },
      {
        "input": "75203",
        "output": "1566\n3\n75204\n1\n188025"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-batch-packaging-2",
    "topic": "batch-packaging",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "團購文具裝箱批次",
      "en": "Group stationery order packing"
    },
    "description": {
      "zh": "團購商家收到 n 件文具，需要分配到兩種標準容器中。大型箱容量 32 件、費用 260 元，小型箱容量 8 件、費用 80 元。管理規定必須優先裝滿大型容器，不能為了節省費用自行改用其他策略。大型容器裝滿後，剩餘物品才放入小型容器。\n\n大型容器不允許未裝滿；小型容器除最後一個之外也必須裝滿。若剩餘數量不能被小型容量整除，最後一個仍需收取完整容器費用。請計算兩種容器各使用幾個、總配置容量、未使用容量與整批容器成本。費用不包含物品本身，也沒有額外運費。\n\n當 n=0 時不配置任何容器，五項結果皆為0。當 n 是大型容量的整數倍，小型容器數必須為0；剛好整除小型容量時不可多算一個。不同容器的空位不能用來裝其他訂單，本次只計這一筆資料。",
      "en": "Pack n items using full large containers of capacity 32 first, then small containers of capacity 8. Costs are 260 and 80.\n\nOnly the last small container may be partial, and it costs the full price. Report container counts, capacity, unused slots and cost.\n\nZero items needs no containers. Exact divisions do not allocate an extra container."
    },
    "variables": {
      "zh": "n 為件數；B 為大容器數、S 為小容器數；R 為大型裝箱後剩餘件數，C 為容量，U 為空位，F 為費用。",
      "en": "n items; B,S counts; R remainder; C capacity; U unused; F cost."
    },
    "definition": {
      "zh": "B=⌊n/32⌋，R=n mod 32，S=⌈R/8⌉；C=32B+8S，U=C−n，F=260B+80S。⌈x⌉表示不小於x的最小整數。",
      "en": "B=floor(n/32), R=n mod 32, S=ceil(R/8); C=32B+8S,U=C-n,F=260B+80S."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000。",
      "en": "One integer n in 0..100000."
    },
    "output": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "outputFields": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "sampleExplanation": {
      "zh": "範例一：41件需要1大箱和2小箱，容量48，剩7空位，費用420元。",
      "en": "Example 1: 41 items require 1, 2, 48, 7, 420 in the stated output order."
    },
    "hint": {
      "zh": "整除後以餘數判定是否需要多一個小容器。",
      "en": "Use quotient and remainder."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nremaining = n % 32\nbig = (n - remaining) / 32\nadjusted = remaining + 7\nsmall = (adjusted - adjusted % 8) / 8\ncapacity = big * 32 + small * 8\nunused = capacity - n\ncost = big * 260 + small * 80\nsay big\nsay small\nsay capacity\nsay unused\nsay cost",
    "cases": [
      {
        "input": "41",
        "output": "1\n2\n48\n7\n420"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "7",
        "output": "0\n1\n8\n1\n80"
      },
      {
        "input": "8",
        "output": "0\n1\n8\n0\n80"
      },
      {
        "input": "31",
        "output": "0\n4\n32\n1\n320"
      },
      {
        "input": "32",
        "output": "1\n0\n32\n0\n260"
      },
      {
        "input": "33",
        "output": "1\n1\n40\n7\n340"
      },
      {
        "input": "40",
        "output": "1\n1\n40\n0\n340"
      },
      {
        "input": "100000",
        "output": "3125\n0\n100000\n0\n812500"
      },
      {
        "input": "93261",
        "output": "2914\n2\n93264\n3\n757800"
      },
      {
        "input": "49902",
        "output": "1559\n2\n49904\n2\n405500"
      },
      {
        "input": "3811",
        "output": "119\n1\n3816\n5\n31020"
      },
      {
        "input": "68712",
        "output": "2147\n1\n68712\n0\n558300"
      },
      {
        "input": "23034",
        "output": "719\n4\n23040\n6\n187260"
      },
      {
        "input": "66251",
        "output": "2070\n2\n66256\n5\n538360"
      },
      {
        "input": "60172",
        "output": "1880\n2\n60176\n4\n488960"
      },
      {
        "input": "55968",
        "output": "1749\n0\n55968\n0\n454740"
      },
      {
        "input": "2837",
        "output": "88\n3\n2840\n3\n23120"
      },
      {
        "input": "67000",
        "output": "2093\n3\n67000\n0\n544420"
      },
      {
        "input": "87449",
        "output": "2732\n4\n87456\n7\n710640"
      },
      {
        "input": "2144",
        "output": "67\n0\n2144\n0\n17420"
      },
      {
        "input": "18878",
        "output": "589\n4\n18880\n2\n153460"
      },
      {
        "input": "26561",
        "output": "830\n1\n26568\n7\n215880"
      },
      {
        "input": "34267",
        "output": "1070\n4\n34272\n5\n278520"
      },
      {
        "input": "77372",
        "output": "2417\n4\n77376\n4\n628740"
      },
      {
        "input": "76716",
        "output": "2397\n2\n76720\n4\n623380"
      },
      {
        "input": "18421",
        "output": "575\n3\n18424\n3\n149740"
      },
      {
        "input": "11903",
        "output": "371\n4\n11904\n1\n96780"
      },
      {
        "input": "61677",
        "output": "1927\n2\n61680\n3\n501180"
      },
      {
        "input": "24275",
        "output": "758\n3\n24280\n5\n197320"
      },
      {
        "input": "26282",
        "output": "821\n2\n26288\n6\n213620"
      },
      {
        "input": "28398",
        "output": "887\n2\n28400\n2\n230780"
      },
      {
        "input": "19260",
        "output": "601\n4\n19264\n4\n156580"
      },
      {
        "input": "10926",
        "output": "341\n2\n10928\n2\n88820"
      },
      {
        "input": "94265",
        "output": "2945\n4\n94272\n7\n766020"
      },
      {
        "input": "4153",
        "output": "129\n4\n4160\n7\n33860"
      },
      {
        "input": "26829",
        "output": "838\n2\n26832\n3\n218040"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-batch-packaging-3",
    "topic": "batch-packaging",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "感測器出貨包裝",
      "en": "Sensor shipment"
    },
    "description": {
      "zh": "電子零件商收到 n 件感測器，需要分配到兩種標準容器中。大型盒容量 24 件、費用 90 元，小型盒容量 6 件、費用 25 元。管理規定必須優先裝滿大型容器，不能為了節省費用自行改用其他策略。大型容器裝滿後，剩餘物品才放入小型容器。\n\n大型容器不允許未裝滿；小型容器除最後一個之外也必須裝滿。若剩餘數量不能被小型容量整除，最後一個仍需收取完整容器費用。請計算兩種容器各使用幾個、總配置容量、未使用容量與整批容器成本。費用不包含物品本身，也沒有額外運費。\n\n當 n=0 時不配置任何容器，五項結果皆為0。當 n 是大型容量的整數倍，小型容器數必須為0；剛好整除小型容量時不可多算一個。不同容器的空位不能用來裝其他訂單，本次只計這一筆資料。",
      "en": "Pack n items using full large containers of capacity 24 first, then small containers of capacity 6. Costs are 90 and 25.\n\nOnly the last small container may be partial, and it costs the full price. Report container counts, capacity, unused slots and cost.\n\nZero items needs no containers. Exact divisions do not allocate an extra container."
    },
    "variables": {
      "zh": "n 為件數；B 為大容器數、S 為小容器數；R 為大型裝箱後剩餘件數，C 為容量，U 為空位，F 為費用。",
      "en": "n items; B,S counts; R remainder; C capacity; U unused; F cost."
    },
    "definition": {
      "zh": "B=⌊n/24⌋，R=n mod 24，S=⌈R/6⌉；C=24B+6S，U=C−n，F=90B+25S。⌈x⌉表示不小於x的最小整數。",
      "en": "B=floor(n/24), R=n mod 24, S=ceil(R/6); C=24B+6S,U=C-n,F=90B+25S."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000。",
      "en": "One integer n in 0..100000."
    },
    "output": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "outputFields": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "sampleExplanation": {
      "zh": "範例一：31件需要1大盒和2小盒，容量36，剩5空位，費用140元。",
      "en": "Example 1: 31 items require 1, 2, 36, 5, 140 in the stated output order."
    },
    "hint": {
      "zh": "整除後以餘數判定是否需要多一個小容器。",
      "en": "Use quotient and remainder."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nremaining = n % 24\nbig = (n - remaining) / 24\nadjusted = remaining + 5\nsmall = (adjusted - adjusted % 6) / 6\ncapacity = big * 24 + small * 6\nunused = capacity - n\ncost = big * 90 + small * 25\nsay big\nsay small\nsay capacity\nsay unused\nsay cost",
    "cases": [
      {
        "input": "31",
        "output": "1\n2\n36\n5\n140"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "5",
        "output": "0\n1\n6\n1\n25"
      },
      {
        "input": "6",
        "output": "0\n1\n6\n0\n25"
      },
      {
        "input": "23",
        "output": "0\n4\n24\n1\n100"
      },
      {
        "input": "24",
        "output": "1\n0\n24\n0\n90"
      },
      {
        "input": "25",
        "output": "1\n1\n30\n5\n115"
      },
      {
        "input": "30",
        "output": "1\n1\n30\n0\n115"
      },
      {
        "input": "100000",
        "output": "4166\n3\n100002\n2\n375015"
      },
      {
        "input": "12972",
        "output": "540\n2\n12972\n0\n48650"
      },
      {
        "input": "9446",
        "output": "393\n3\n9450\n4\n35445"
      },
      {
        "input": "11236",
        "output": "468\n1\n11238\n2\n42145"
      },
      {
        "input": "33262",
        "output": "1385\n4\n33264\n2\n124750"
      },
      {
        "input": "87915",
        "output": "3663\n1\n87918\n3\n329695"
      },
      {
        "input": "27244",
        "output": "1135\n1\n27246\n2\n102175"
      },
      {
        "input": "59817",
        "output": "2492\n2\n59820\n3\n224330"
      },
      {
        "input": "79562",
        "output": "3315\n1\n79566\n4\n298375"
      },
      {
        "input": "68191",
        "output": "2841\n2\n68196\n5\n255740"
      },
      {
        "input": "96867",
        "output": "4036\n1\n96870\n3\n363265"
      },
      {
        "input": "51066",
        "output": "2127\n3\n51066\n0\n191505"
      },
      {
        "input": "66242",
        "output": "2760\n1\n66246\n4\n248425"
      },
      {
        "input": "61648",
        "output": "2568\n3\n61650\n2\n231195"
      },
      {
        "input": "17004",
        "output": "708\n2\n17004\n0\n63770"
      },
      {
        "input": "72357",
        "output": "3014\n4\n72360\n3\n271360"
      },
      {
        "input": "62656",
        "output": "2610\n3\n62658\n2\n234975"
      },
      {
        "input": "94061",
        "output": "3919\n1\n94062\n1\n352735"
      },
      {
        "input": "92103",
        "output": "3837\n3\n92106\n3\n345405"
      },
      {
        "input": "80336",
        "output": "3347\n2\n80340\n4\n301280"
      },
      {
        "input": "42139",
        "output": "1755\n4\n42144\n5\n158050"
      },
      {
        "input": "21601",
        "output": "900\n1\n21606\n5\n81025"
      },
      {
        "input": "43980",
        "output": "1832\n2\n43980\n0\n164930"
      },
      {
        "input": "73964",
        "output": "3081\n4\n73968\n4\n277390"
      },
      {
        "input": "63710",
        "output": "2654\n3\n63714\n4\n238935"
      },
      {
        "input": "73156",
        "output": "3048\n1\n73158\n2\n274345"
      },
      {
        "input": "62235",
        "output": "2593\n1\n62238\n3\n233395"
      },
      {
        "input": "70257",
        "output": "2927\n2\n70260\n3\n263480"
      },
      {
        "input": "74351",
        "output": "3097\n4\n74352\n1\n278830"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-batch-packaging-4",
    "topic": "batch-packaging",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "校園餐盒配送",
      "en": "Lunchbox delivery"
    },
    "description": {
      "zh": "合作社收到 n 件餐盒，需要分配到兩種標準容器中。大型籃容量 40 件、費用 150 元，小型籃容量 10 件、費用 45 元。管理規定必須優先裝滿大型容器，不能為了節省費用自行改用其他策略。大型容器裝滿後，剩餘物品才放入小型容器。\n\n大型容器不允許未裝滿；小型容器除最後一個之外也必須裝滿。若剩餘數量不能被小型容量整除，最後一個仍需收取完整容器費用。請計算兩種容器各使用幾個、總配置容量、未使用容量與整批容器成本。費用不包含物品本身，也沒有額外運費。\n\n當 n=0 時不配置任何容器，五項結果皆為0。當 n 是大型容量的整數倍，小型容器數必須為0；剛好整除小型容量時不可多算一個。不同容器的空位不能用來裝其他訂單，本次只計這一筆資料。",
      "en": "Pack n items using full large containers of capacity 40 first, then small containers of capacity 10. Costs are 150 and 45.\n\nOnly the last small container may be partial, and it costs the full price. Report container counts, capacity, unused slots and cost.\n\nZero items needs no containers. Exact divisions do not allocate an extra container."
    },
    "variables": {
      "zh": "n 為件數；B 為大容器數、S 為小容器數；R 為大型裝箱後剩餘件數，C 為容量，U 為空位，F 為費用。",
      "en": "n items; B,S counts; R remainder; C capacity; U unused; F cost."
    },
    "definition": {
      "zh": "B=⌊n/40⌋，R=n mod 40，S=⌈R/10⌉；C=40B+10S，U=C−n，F=150B+45S。⌈x⌉表示不小於x的最小整數。",
      "en": "B=floor(n/40), R=n mod 40, S=ceil(R/10); C=40B+10S,U=C-n,F=150B+45S."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000。",
      "en": "One integer n in 0..100000."
    },
    "output": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "outputFields": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "sampleExplanation": {
      "zh": "範例一：51件需要1大籃和2小籃，容量60，剩9空位，費用240元。",
      "en": "Example 1: 51 items require 1, 2, 60, 9, 240 in the stated output order."
    },
    "hint": {
      "zh": "整除後以餘數判定是否需要多一個小容器。",
      "en": "Use quotient and remainder."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nremaining = n % 40\nbig = (n - remaining) / 40\nadjusted = remaining + 9\nsmall = (adjusted - adjusted % 10) / 10\ncapacity = big * 40 + small * 10\nunused = capacity - n\ncost = big * 150 + small * 45\nsay big\nsay small\nsay capacity\nsay unused\nsay cost",
    "cases": [
      {
        "input": "51",
        "output": "1\n2\n60\n9\n240"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "9",
        "output": "0\n1\n10\n1\n45"
      },
      {
        "input": "10",
        "output": "0\n1\n10\n0\n45"
      },
      {
        "input": "39",
        "output": "0\n4\n40\n1\n180"
      },
      {
        "input": "40",
        "output": "1\n0\n40\n0\n150"
      },
      {
        "input": "41",
        "output": "1\n1\n50\n9\n195"
      },
      {
        "input": "50",
        "output": "1\n1\n50\n0\n195"
      },
      {
        "input": "100000",
        "output": "2500\n0\n100000\n0\n375000"
      },
      {
        "input": "40565",
        "output": "1014\n1\n40570\n5\n152145"
      },
      {
        "input": "28552",
        "output": "713\n4\n28560\n8\n107130"
      },
      {
        "input": "25842",
        "output": "646\n1\n25850\n8\n96945"
      },
      {
        "input": "54265",
        "output": "1356\n3\n54270\n5\n203535"
      },
      {
        "input": "9478",
        "output": "236\n4\n9480\n2\n35580"
      },
      {
        "input": "32769",
        "output": "819\n1\n32770\n1\n122895"
      },
      {
        "input": "58058",
        "output": "1451\n2\n58060\n2\n217740"
      },
      {
        "input": "21754",
        "output": "543\n4\n21760\n6\n81630"
      },
      {
        "input": "16093",
        "output": "402\n2\n16100\n7\n60390"
      },
      {
        "input": "4333",
        "output": "108\n2\n4340\n7\n16290"
      },
      {
        "input": "38182",
        "output": "954\n3\n38190\n8\n143235"
      },
      {
        "input": "33221",
        "output": "830\n3\n33230\n9\n124635"
      },
      {
        "input": "94611",
        "output": "2365\n2\n94620\n9\n354840"
      },
      {
        "input": "42593",
        "output": "1064\n4\n42600\n7\n159780"
      },
      {
        "input": "99055",
        "output": "2476\n2\n99060\n5\n371490"
      },
      {
        "input": "75268",
        "output": "1881\n3\n75270\n2\n282285"
      },
      {
        "input": "58063",
        "output": "1451\n3\n58070\n7\n217785"
      },
      {
        "input": "66261",
        "output": "1656\n3\n66270\n9\n248535"
      },
      {
        "input": "91999",
        "output": "2299\n4\n92000\n1\n345030"
      },
      {
        "input": "17191",
        "output": "429\n4\n17200\n9\n64530"
      },
      {
        "input": "82252",
        "output": "2056\n2\n82260\n8\n308490"
      },
      {
        "input": "90109",
        "output": "2252\n3\n90110\n1\n337935"
      },
      {
        "input": "10694",
        "output": "267\n2\n10700\n6\n40140"
      },
      {
        "input": "56908",
        "output": "1422\n3\n56910\n2\n213435"
      },
      {
        "input": "7584",
        "output": "189\n3\n7590\n6\n28485"
      },
      {
        "input": "18057",
        "output": "451\n2\n18060\n3\n67740"
      },
      {
        "input": "59522",
        "output": "1488\n1\n59530\n8\n223245"
      },
      {
        "input": "10565",
        "output": "264\n1\n10570\n5\n39645"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-batch-packaging-5",
    "topic": "batch-packaging",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "圖書館書籍搬運",
      "en": "Library book transfer"
    },
    "description": {
      "zh": "圖書館收到 n 件書籍，需要分配到兩種標準容器中。大型箱容量 60 件、費用 170 元，小型箱容量 15 件、費用 50 元。管理規定必須優先裝滿大型容器，不能為了節省費用自行改用其他策略。大型容器裝滿後，剩餘物品才放入小型容器。\n\n大型容器不允許未裝滿；小型容器除最後一個之外也必須裝滿。若剩餘數量不能被小型容量整除，最後一個仍需收取完整容器費用。請計算兩種容器各使用幾個、總配置容量、未使用容量與整批容器成本。費用不包含物品本身，也沒有額外運費。\n\n當 n=0 時不配置任何容器，五項結果皆為0。當 n 是大型容量的整數倍，小型容器數必須為0；剛好整除小型容量時不可多算一個。不同容器的空位不能用來裝其他訂單，本次只計這一筆資料。",
      "en": "Pack n items using full large containers of capacity 60 first, then small containers of capacity 15. Costs are 170 and 50.\n\nOnly the last small container may be partial, and it costs the full price. Report container counts, capacity, unused slots and cost.\n\nZero items needs no containers. Exact divisions do not allocate an extra container."
    },
    "variables": {
      "zh": "n 為件數；B 為大容器數、S 為小容器數；R 為大型裝箱後剩餘件數，C 為容量，U 為空位，F 為費用。",
      "en": "n items; B,S counts; R remainder; C capacity; U unused; F cost."
    },
    "definition": {
      "zh": "B=⌊n/60⌋，R=n mod 60，S=⌈R/15⌉；C=60B+15S，U=C−n，F=170B+50S。⌈x⌉表示不小於x的最小整數。",
      "en": "B=floor(n/60), R=n mod 60, S=ceil(R/15); C=60B+15S,U=C-n,F=170B+50S."
    },
    "input": {
      "zh": "一個整數 n，0≤n≤100000。",
      "en": "One integer n in 0..100000."
    },
    "output": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "outputFields": {
      "zh": "五行整數 B、S、C、U、F（費用單位元）。",
      "en": "Five integers, one per line: B,S,C,U,F."
    },
    "sampleExplanation": {
      "zh": "範例一：76件需要1大箱和2小箱，容量90，剩14空位，費用270元。",
      "en": "Example 1: 76 items require 1, 2, 90, 14, 270 in the stated output order."
    },
    "hint": {
      "zh": "整除後以餘數判定是否需要多一個小容器。",
      "en": "Use quotient and remainder."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nremaining = n % 60\nbig = (n - remaining) / 60\nadjusted = remaining + 14\nsmall = (adjusted - adjusted % 15) / 15\ncapacity = big * 60 + small * 15\nunused = capacity - n\ncost = big * 170 + small * 50\nsay big\nsay small\nsay capacity\nsay unused\nsay cost",
    "cases": [
      {
        "input": "76",
        "output": "1\n2\n90\n14\n270"
      },
      {
        "input": "0",
        "output": "0\n0\n0\n0\n0"
      },
      {
        "input": "14",
        "output": "0\n1\n15\n1\n50"
      },
      {
        "input": "15",
        "output": "0\n1\n15\n0\n50"
      },
      {
        "input": "59",
        "output": "0\n4\n60\n1\n200"
      },
      {
        "input": "60",
        "output": "1\n0\n60\n0\n170"
      },
      {
        "input": "61",
        "output": "1\n1\n75\n14\n220"
      },
      {
        "input": "75",
        "output": "1\n1\n75\n0\n220"
      },
      {
        "input": "100000",
        "output": "1666\n3\n100005\n5\n283370"
      },
      {
        "input": "71171",
        "output": "1186\n1\n71175\n4\n201670"
      },
      {
        "input": "54171",
        "output": "902\n4\n54180\n9\n153540"
      },
      {
        "input": "56186",
        "output": "936\n2\n56190\n4\n159220"
      },
      {
        "input": "80530",
        "output": "1342\n1\n80535\n5\n228190"
      },
      {
        "input": "41361",
        "output": "689\n2\n41370\n9\n117230"
      },
      {
        "input": "71552",
        "output": "1192\n3\n71565\n13\n202790"
      },
      {
        "input": "42837",
        "output": "713\n4\n42840\n3\n121410"
      },
      {
        "input": "40526",
        "output": "675\n2\n40530\n4\n114850"
      },
      {
        "input": "57211",
        "output": "953\n3\n57225\n14\n162160"
      },
      {
        "input": "14400",
        "output": "240\n0\n14400\n0\n40800"
      },
      {
        "input": "97160",
        "output": "1619\n2\n97170\n10\n275330"
      },
      {
        "input": "93919",
        "output": "1565\n2\n93930\n11\n266150"
      },
      {
        "input": "76254",
        "output": "1270\n4\n76260\n6\n216100"
      },
      {
        "input": "37180",
        "output": "619\n3\n37185\n5\n105380"
      },
      {
        "input": "25828",
        "output": "430\n2\n25830\n2\n73200"
      },
      {
        "input": "61955",
        "output": "1032\n3\n61965\n10\n175590"
      },
      {
        "input": "55983",
        "output": "933\n1\n55995\n12\n158660"
      },
      {
        "input": "69256",
        "output": "1154\n2\n69270\n14\n196280"
      },
      {
        "input": "39990",
        "output": "666\n2\n39990\n0\n113320"
      },
      {
        "input": "98951",
        "output": "1649\n1\n98955\n4\n280380"
      },
      {
        "input": "51106",
        "output": "851\n4\n51120\n14\n144870"
      },
      {
        "input": "12238",
        "output": "203\n4\n12240\n2\n34710"
      },
      {
        "input": "52575",
        "output": "876\n1\n52575\n0\n148970"
      },
      {
        "input": "12530",
        "output": "208\n4\n12540\n10\n35560"
      },
      {
        "input": "63487",
        "output": "1058\n1\n63495\n8\n179910"
      },
      {
        "input": "53479",
        "output": "891\n2\n53490\n11\n151570"
      },
      {
        "input": "11824",
        "output": "197\n1\n11835\n11\n33540"
      },
      {
        "input": "97382",
        "output": "1623\n1\n97395\n13\n275960"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-schedule-clock-1",
    "topic": "schedule-clock",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "跨日旅遊行程安排",
      "en": "Overnight travel schedule"
    },
    "description": {
      "zh": "旅行團安排一系列連續的觀光活動，從指定的時刻開始。正式工作之前需花 20 分鐘準備，接著完成 n 個等長工作段，每段 d 分鐘；相鄰工作段之間有固定 35 分鐘休息或設備重置。最後一段結束就停止，不再額外休息。\n\n請製作時程報表，包含實際工作分鐘、段間休息總分鐘、從開始準備至結束的總經過時間，以及最終落在開始日之後第幾天的幾點幾分。開始日編號為0；例如隔天凌晨的日期偏移為1。跨越多個午夜時必須完整保留天數，不能只用一天的鐘面時間表示。\n\nn=1 時沒有段間休息；d=0 表示該工作段耗時0，段間休息仍依 n−1 計算。若恰好在午夜結束，時和分皆為0，天數增加。分鐘欄位必須介於0到59，時欄位介於0到23，不輸出冒號或補零字串。",
      "en": "Start at h:m, prepare for 20 minutes, run n sessions of d minutes, with 35 minutes only between sessions.\n\nReport work, breaks, elapsed minutes, and day offset/hour/minute of the end. Day 0 is the starting date; preserve multiple midnight crossings.\n\nOne session has no breaks; zero-duration sessions still have intervening breaks. Midnight is day+1, hour/minute 0."
    },
    "variables": {
      "zh": "h,m 為開始時與分；n 為段數，d 為每段分鐘；W 為工作分鐘，B 為休息分鐘，E 為經過分鐘，Z 為從開始日午夜算起的結束分鐘。",
      "en": "h,m start; n sessions,d duration; W work,B breaks,E elapsed,Z absolute end minute."
    },
    "definition": {
      "zh": "W=nd；B=(n−1)×35；E=20+W+B；Z=60h+m+E。D=⌊Z/1440⌋；H=⌊(Z mod1440)/60⌋；M=Z mod60。",
      "en": "W=nd,B=(n-1)*35,E=20+W+B,Z=60h+m+E; D=floor(Z/1440),H=floor((Z mod1440)/60),M=Z mod60."
    },
    "input": {
      "zh": "依序 h m n d 四個整數；0≤h≤23，0≤m≤59，1≤n≤100，0≤d≤1440。",
      "en": "h m n d; h 0..23,m 0..59,n 1..100,d 0..1440."
    },
    "output": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "outputFields": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "sampleExplanation": {
      "zh": "範例一：實際工作60分鐘，休息70分鐘，加上準備後共150分鐘，於第1天2時20分結束。",
      "en": "Example 1: Elapsed 150 minutes; end day/hour/minute 1/2/20."
    },
    "hint": {
      "zh": "先換成連續分鐘再拆回日期與鐘面。",
      "en": "Convert to absolute minutes before splitting."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread m:Int\nread n:Int\nread d:Int\nwork = n * d\nrest = (n - 1) * 35\nelapsed = 20 + work + rest\nz = h * 60 + m + elapsed\nr = z % 1440\nday = (z - r) / 1440\nminute = r % 60\nhour = (r - minute) / 60\nsay work\nsay rest\nsay elapsed\nsay day\nsay hour\nsay minute",
    "cases": [
      {
        "input": "23 50 3 20",
        "output": "60\n70\n150\n1\n2\n20"
      },
      {
        "input": "0 0 1 0",
        "output": "0\n0\n20\n0\n0\n20"
      },
      {
        "input": "23 59 1 1440",
        "output": "1440\n0\n1460\n2\n0\n19"
      },
      {
        "input": "0 0 100 1440",
        "output": "144000\n3465\n147485\n102\n10\n5"
      },
      {
        "input": "23 59 100 1440",
        "output": "144000\n3465\n147485\n103\n10\n4"
      },
      {
        "input": "7 32 58 242",
        "output": "14036\n1995\n16051\n11\n11\n3"
      },
      {
        "input": "18 45 56 788",
        "output": "44128\n1925\n46073\n32\n18\n38"
      },
      {
        "input": "16 52 95 1116",
        "output": "106020\n3290\n109330\n76\n15\n2"
      },
      {
        "input": "22 9 76 327",
        "output": "24852\n2625\n27497\n20\n0\n26"
      },
      {
        "input": "6 5 77 1109",
        "output": "85393\n2660\n88073\n61\n9\n58"
      },
      {
        "input": "14 6 36 1066",
        "output": "38376\n1225\n39621\n28\n2\n27"
      },
      {
        "input": "9 54 61 260",
        "output": "15860\n2100\n17980\n12\n21\n34"
      },
      {
        "input": "3 57 38 1177",
        "output": "44726\n1295\n46041\n32\n3\n18"
      },
      {
        "input": "17 45 5 965",
        "output": "4825\n140\n4985\n4\n4\n50"
      },
      {
        "input": "14 16 73 569",
        "output": "41537\n2520\n44077\n31\n4\n53"
      },
      {
        "input": "14 1 30 816",
        "output": "24480\n1015\n25515\n18\n7\n16"
      },
      {
        "input": "21 0 64 163",
        "output": "10432\n2205\n12657\n9\n15\n57"
      },
      {
        "input": "8 26 40 925",
        "output": "37000\n1365\n38385\n27\n0\n11"
      },
      {
        "input": "18 30 33 1374",
        "output": "45342\n1120\n46482\n33\n1\n12"
      },
      {
        "input": "15 56 3 354",
        "output": "1062\n70\n1152\n1\n11\n8"
      },
      {
        "input": "11 40 55 1102",
        "output": "60610\n1890\n62520\n43\n21\n40"
      },
      {
        "input": "19 58 39 1307",
        "output": "50973\n1330\n52323\n37\n4\n1"
      },
      {
        "input": "1 47 41 420",
        "output": "17220\n1400\n18640\n13\n0\n27"
      },
      {
        "input": "11 42 24 828",
        "output": "19872\n805\n20697\n14\n20\n39"
      },
      {
        "input": "21 43 45 52",
        "output": "2340\n1540\n3900\n3\n14\n43"
      },
      {
        "input": "17 35 43 813",
        "output": "34959\n1470\n36449\n26\n1\n4"
      },
      {
        "input": "21 29 26 864",
        "output": "22464\n875\n23359\n17\n2\n48"
      },
      {
        "input": "20 49 14 552",
        "output": "7728\n455\n8203\n6\n13\n32"
      },
      {
        "input": "3 15 23 291",
        "output": "6693\n770\n7483\n5\n7\n58"
      },
      {
        "input": "20 28 6 380",
        "output": "2280\n175\n2475\n2\n13\n43"
      },
      {
        "input": "13 10 14 824",
        "output": "11536\n455\n12011\n8\n21\n21"
      },
      {
        "input": "9 15 11 533",
        "output": "5863\n350\n6233\n4\n17\n8"
      },
      {
        "input": "4 15 10 770",
        "output": "7700\n315\n8035\n5\n18\n10"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "23 50 3",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-schedule-clock-2",
    "topic": "schedule-clock",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "校園社團活動時程",
      "en": "School club schedule"
    },
    "description": {
      "zh": "社團安排一系列連續的團體活動，從指定的時刻開始。正式工作之前需花 15 分鐘準備，接著完成 n 個等長工作段，每段 d 分鐘；相鄰工作段之間有固定 10 分鐘休息或設備重置。最後一段結束就停止，不再額外休息。\n\n請製作時程報表，包含實際工作分鐘、段間休息總分鐘、從開始準備至結束的總經過時間，以及最終落在開始日之後第幾天的幾點幾分。開始日編號為0；例如隔天凌晨的日期偏移為1。跨越多個午夜時必須完整保留天數，不能只用一天的鐘面時間表示。\n\nn=1 時沒有段間休息；d=0 表示該工作段耗時0，段間休息仍依 n−1 計算。若恰好在午夜結束，時和分皆為0，天數增加。分鐘欄位必須介於0到59，時欄位介於0到23，不輸出冒號或補零字串。",
      "en": "Start at h:m, prepare for 15 minutes, run n sessions of d minutes, with 10 minutes only between sessions.\n\nReport work, breaks, elapsed minutes, and day offset/hour/minute of the end. Day 0 is the starting date; preserve multiple midnight crossings.\n\nOne session has no breaks; zero-duration sessions still have intervening breaks. Midnight is day+1, hour/minute 0."
    },
    "variables": {
      "zh": "h,m 為開始時與分；n 為段數，d 為每段分鐘；W 為工作分鐘，B 為休息分鐘，E 為經過分鐘，Z 為從開始日午夜算起的結束分鐘。",
      "en": "h,m start; n sessions,d duration; W work,B breaks,E elapsed,Z absolute end minute."
    },
    "definition": {
      "zh": "W=nd；B=(n−1)×10；E=15+W+B；Z=60h+m+E。D=⌊Z/1440⌋；H=⌊(Z mod1440)/60⌋；M=Z mod60。",
      "en": "W=nd,B=(n-1)*10,E=15+W+B,Z=60h+m+E; D=floor(Z/1440),H=floor((Z mod1440)/60),M=Z mod60."
    },
    "input": {
      "zh": "依序 h m n d 四個整數；0≤h≤23，0≤m≤59，1≤n≤100，0≤d≤1440。",
      "en": "h m n d; h 0..23,m 0..59,n 1..100,d 0..1440."
    },
    "output": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "outputFields": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "sampleExplanation": {
      "zh": "範例一：實際工作60分鐘，休息20分鐘，加上準備後共95分鐘，於第1天1時25分結束。",
      "en": "Example 1: Elapsed 95 minutes; end day/hour/minute 1/1/25."
    },
    "hint": {
      "zh": "先換成連續分鐘再拆回日期與鐘面。",
      "en": "Convert to absolute minutes before splitting."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread m:Int\nread n:Int\nread d:Int\nwork = n * d\nrest = (n - 1) * 10\nelapsed = 15 + work + rest\nz = h * 60 + m + elapsed\nr = z % 1440\nday = (z - r) / 1440\nminute = r % 60\nhour = (r - minute) / 60\nsay work\nsay rest\nsay elapsed\nsay day\nsay hour\nsay minute",
    "cases": [
      {
        "input": "23 50 3 20",
        "output": "60\n20\n95\n1\n1\n25"
      },
      {
        "input": "0 0 1 0",
        "output": "0\n0\n15\n0\n0\n15"
      },
      {
        "input": "23 59 1 1440",
        "output": "1440\n0\n1455\n2\n0\n14"
      },
      {
        "input": "0 0 100 1440",
        "output": "144000\n990\n145005\n100\n16\n45"
      },
      {
        "input": "23 59 100 1440",
        "output": "144000\n990\n145005\n101\n16\n44"
      },
      {
        "input": "11 40 97 1267",
        "output": "122899\n960\n123874\n86\n12\n14"
      },
      {
        "input": "17 20 62 1154",
        "output": "71548\n610\n72173\n50\n20\n13"
      },
      {
        "input": "10 30 44 76",
        "output": "3344\n430\n3789\n3\n1\n39"
      },
      {
        "input": "10 18 36 1299",
        "output": "46764\n350\n47129\n33\n3\n47"
      },
      {
        "input": "6 17 77 607",
        "output": "46739\n760\n47514\n33\n6\n11"
      },
      {
        "input": "17 25 23 8",
        "output": "184\n220\n419\n1\n0\n24"
      },
      {
        "input": "15 36 90 983",
        "output": "88470\n890\n89375\n62\n17\n11"
      },
      {
        "input": "4 42 26 1087",
        "output": "28262\n250\n28527\n20\n0\n9"
      },
      {
        "input": "13 49 44 329",
        "output": "14476\n430\n14921\n10\n22\n30"
      },
      {
        "input": "20 51 87 214",
        "output": "18618\n860\n19493\n14\n9\n44"
      },
      {
        "input": "16 51 3 219",
        "output": "657\n20\n692\n1\n4\n23"
      },
      {
        "input": "2 37 76 352",
        "output": "26752\n750\n27517\n19\n5\n14"
      },
      {
        "input": "23 18 35 518",
        "output": "18130\n340\n18485\n13\n19\n23"
      },
      {
        "input": "12 5 51 556",
        "output": "28356\n500\n28871\n20\n13\n16"
      },
      {
        "input": "12 54 32 974",
        "output": "31168\n310\n31493\n22\n9\n47"
      },
      {
        "input": "4 13 3 997",
        "output": "2991\n20\n3026\n2\n6\n39"
      },
      {
        "input": "6 42 2 790",
        "output": "1580\n10\n1605\n1\n9\n27"
      },
      {
        "input": "0 14 11 319",
        "output": "3509\n100\n3624\n2\n12\n38"
      },
      {
        "input": "5 8 50 1406",
        "output": "70300\n490\n70805\n49\n9\n13"
      },
      {
        "input": "1 0 37 1411",
        "output": "52207\n360\n52582\n36\n13\n22"
      },
      {
        "input": "1 51 78 857",
        "output": "66846\n770\n67631\n47\n1\n2"
      },
      {
        "input": "8 4 64 1005",
        "output": "64320\n630\n64965\n45\n10\n49"
      },
      {
        "input": "18 39 63 975",
        "output": "61425\n620\n62060\n43\n20\n59"
      },
      {
        "input": "3 36 23 326",
        "output": "7498\n220\n7733\n5\n12\n29"
      },
      {
        "input": "16 47 53 803",
        "output": "42559\n520\n43094\n30\n15\n1"
      },
      {
        "input": "4 1 80 97",
        "output": "7760\n790\n8565\n6\n2\n46"
      },
      {
        "input": "3 1 48 718",
        "output": "34464\n470\n34949\n24\n9\n30"
      },
      {
        "input": "9 43 50 1011",
        "output": "50550\n490\n51055\n35\n20\n38"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "23 50 3",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-schedule-clock-3",
    "topic": "schedule-clock",
    "category": "basics",
    "level": 2,
    "title": {
      "zh": "校園伺服器維護",
      "en": "Server maintenance"
    },
    "description": {
      "zh": "資訊組安排一系列連續的維護工作，從指定的時刻開始。正式工作之前需花 45 分鐘準備，接著完成 n 個等長工作段，每段 d 分鐘；相鄰工作段之間有固定 20 分鐘休息或設備重置。最後一段結束就停止，不再額外休息。\n\n請製作時程報表，包含實際工作分鐘、段間休息總分鐘、從開始準備至結束的總經過時間，以及最終落在開始日之後第幾天的幾點幾分。開始日編號為0；例如隔天凌晨的日期偏移為1。跨越多個午夜時必須完整保留天數，不能只用一天的鐘面時間表示。\n\nn=1 時沒有段間休息；d=0 表示該工作段耗時0，段間休息仍依 n−1 計算。若恰好在午夜結束，時和分皆為0，天數增加。分鐘欄位必須介於0到59，時欄位介於0到23，不輸出冒號或補零字串。",
      "en": "Start at h:m, prepare for 45 minutes, run n sessions of d minutes, with 20 minutes only between sessions.\n\nReport work, breaks, elapsed minutes, and day offset/hour/minute of the end. Day 0 is the starting date; preserve multiple midnight crossings.\n\nOne session has no breaks; zero-duration sessions still have intervening breaks. Midnight is day+1, hour/minute 0."
    },
    "variables": {
      "zh": "h,m 為開始時與分；n 為段數，d 為每段分鐘；W 為工作分鐘，B 為休息分鐘，E 為經過分鐘，Z 為從開始日午夜算起的結束分鐘。",
      "en": "h,m start; n sessions,d duration; W work,B breaks,E elapsed,Z absolute end minute."
    },
    "definition": {
      "zh": "W=nd；B=(n−1)×20；E=45+W+B；Z=60h+m+E。D=⌊Z/1440⌋；H=⌊(Z mod1440)/60⌋；M=Z mod60。",
      "en": "W=nd,B=(n-1)*20,E=45+W+B,Z=60h+m+E; D=floor(Z/1440),H=floor((Z mod1440)/60),M=Z mod60."
    },
    "input": {
      "zh": "依序 h m n d 四個整數；0≤h≤23，0≤m≤59，1≤n≤100，0≤d≤1440。",
      "en": "h m n d; h 0..23,m 0..59,n 1..100,d 0..1440."
    },
    "output": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "outputFields": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "sampleExplanation": {
      "zh": "範例一：實際工作60分鐘，休息40分鐘，加上準備後共145分鐘，於第1天2時15分結束。",
      "en": "Example 1: Elapsed 145 minutes; end day/hour/minute 1/2/15."
    },
    "hint": {
      "zh": "先換成連續分鐘再拆回日期與鐘面。",
      "en": "Convert to absolute minutes before splitting."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread m:Int\nread n:Int\nread d:Int\nwork = n * d\nrest = (n - 1) * 20\nelapsed = 45 + work + rest\nz = h * 60 + m + elapsed\nr = z % 1440\nday = (z - r) / 1440\nminute = r % 60\nhour = (r - minute) / 60\nsay work\nsay rest\nsay elapsed\nsay day\nsay hour\nsay minute",
    "cases": [
      {
        "input": "23 50 3 20",
        "output": "60\n40\n145\n1\n2\n15"
      },
      {
        "input": "0 0 1 0",
        "output": "0\n0\n45\n0\n0\n45"
      },
      {
        "input": "23 59 1 1440",
        "output": "1440\n0\n1485\n2\n0\n44"
      },
      {
        "input": "0 0 100 1440",
        "output": "144000\n1980\n146025\n101\n9\n45"
      },
      {
        "input": "23 59 100 1440",
        "output": "144000\n1980\n146025\n102\n9\n44"
      },
      {
        "input": "19 24 28 612",
        "output": "17136\n540\n17721\n13\n2\n45"
      },
      {
        "input": "3 55 92 274",
        "output": "25208\n1820\n27073\n18\n23\n8"
      },
      {
        "input": "8 48 78 242",
        "output": "18876\n1540\n20461\n14\n13\n49"
      },
      {
        "input": "19 11 60 420",
        "output": "25200\n1180\n26425\n19\n3\n36"
      },
      {
        "input": "17 5 56 43",
        "output": "2408\n1100\n3553\n3\n4\n18"
      },
      {
        "input": "7 4 53 693",
        "output": "36729\n1040\n37814\n26\n13\n18"
      },
      {
        "input": "8 34 67 1228",
        "output": "82276\n1320\n83641\n58\n10\n35"
      },
      {
        "input": "17 59 70 889",
        "output": "62230\n1380\n63655\n44\n22\n54"
      },
      {
        "input": "20 21 39 1040",
        "output": "40560\n760\n41365\n29\n13\n46"
      },
      {
        "input": "23 14 33 1187",
        "output": "39171\n640\n39856\n28\n15\n30"
      },
      {
        "input": "5 57 56 101",
        "output": "5656\n1100\n6801\n4\n23\n18"
      },
      {
        "input": "11 58 45 1418",
        "output": "63810\n880\n64735\n45\n10\n53"
      },
      {
        "input": "11 50 30 402",
        "output": "12060\n580\n12685\n9\n7\n15"
      },
      {
        "input": "19 23 37 1046",
        "output": "38702\n720\n39467\n28\n5\n10"
      },
      {
        "input": "22 3 42 527",
        "output": "22134\n820\n22999\n16\n21\n22"
      },
      {
        "input": "0 30 63 775",
        "output": "48825\n1240\n50110\n34\n19\n40"
      },
      {
        "input": "22 58 58 892",
        "output": "51736\n1140\n52921\n37\n16\n59"
      },
      {
        "input": "3 29 66 1133",
        "output": "74778\n1300\n76123\n53\n0\n12"
      },
      {
        "input": "19 6 35 666",
        "output": "23310\n680\n24035\n17\n11\n41"
      },
      {
        "input": "10 45 65 306",
        "output": "19890\n1280\n21215\n15\n4\n20"
      },
      {
        "input": "13 7 93 1319",
        "output": "122667\n1840\n124552\n87\n0\n59"
      },
      {
        "input": "7 31 10 78",
        "output": "780\n180\n1005\n1\n0\n16"
      },
      {
        "input": "4 37 80 705",
        "output": "56400\n1580\n58025\n40\n11\n42"
      },
      {
        "input": "0 57 84 528",
        "output": "44352\n1660\n46057\n32\n0\n34"
      },
      {
        "input": "8 31 60 442",
        "output": "26520\n1180\n27745\n19\n14\n56"
      },
      {
        "input": "14 28 2 366",
        "output": "732\n20\n797\n1\n3\n45"
      },
      {
        "input": "0 11 17 492",
        "output": "8364\n320\n8729\n6\n1\n40"
      },
      {
        "input": "2 12 86 363",
        "output": "31218\n1700\n32963\n22\n23\n35"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "23 50 3",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-schedule-clock-4",
    "topic": "schedule-clock",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "電子實驗自動量測",
      "en": "Lab measurement schedule"
    },
    "description": {
      "zh": "實驗室安排一系列連續的量測工作，從指定的時刻開始。正式工作之前需花 5 分鐘準備，接著完成 n 個等長工作段，每段 d 分鐘；相鄰工作段之間有固定 8 分鐘休息或設備重置。最後一段結束就停止，不再額外休息。\n\n請製作時程報表，包含實際工作分鐘、段間休息總分鐘、從開始準備至結束的總經過時間，以及最終落在開始日之後第幾天的幾點幾分。開始日編號為0；例如隔天凌晨的日期偏移為1。跨越多個午夜時必須完整保留天數，不能只用一天的鐘面時間表示。\n\nn=1 時沒有段間休息；d=0 表示該工作段耗時0，段間休息仍依 n−1 計算。若恰好在午夜結束，時和分皆為0，天數增加。分鐘欄位必須介於0到59，時欄位介於0到23，不輸出冒號或補零字串。",
      "en": "Start at h:m, prepare for 5 minutes, run n sessions of d minutes, with 8 minutes only between sessions.\n\nReport work, breaks, elapsed minutes, and day offset/hour/minute of the end. Day 0 is the starting date; preserve multiple midnight crossings.\n\nOne session has no breaks; zero-duration sessions still have intervening breaks. Midnight is day+1, hour/minute 0."
    },
    "variables": {
      "zh": "h,m 為開始時與分；n 為段數，d 為每段分鐘；W 為工作分鐘，B 為休息分鐘，E 為經過分鐘，Z 為從開始日午夜算起的結束分鐘。",
      "en": "h,m start; n sessions,d duration; W work,B breaks,E elapsed,Z absolute end minute."
    },
    "definition": {
      "zh": "W=nd；B=(n−1)×8；E=5+W+B；Z=60h+m+E。D=⌊Z/1440⌋；H=⌊(Z mod1440)/60⌋；M=Z mod60。",
      "en": "W=nd,B=(n-1)*8,E=5+W+B,Z=60h+m+E; D=floor(Z/1440),H=floor((Z mod1440)/60),M=Z mod60."
    },
    "input": {
      "zh": "依序 h m n d 四個整數；0≤h≤23，0≤m≤59，1≤n≤100，0≤d≤1440。",
      "en": "h m n d; h 0..23,m 0..59,n 1..100,d 0..1440."
    },
    "output": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "outputFields": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "sampleExplanation": {
      "zh": "範例一：實際工作60分鐘，休息16分鐘，加上準備後共81分鐘，於第1天1時11分結束。",
      "en": "Example 1: Elapsed 81 minutes; end day/hour/minute 1/1/11."
    },
    "hint": {
      "zh": "先換成連續分鐘再拆回日期與鐘面。",
      "en": "Convert to absolute minutes before splitting."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread m:Int\nread n:Int\nread d:Int\nwork = n * d\nrest = (n - 1) * 8\nelapsed = 5 + work + rest\nz = h * 60 + m + elapsed\nr = z % 1440\nday = (z - r) / 1440\nminute = r % 60\nhour = (r - minute) / 60\nsay work\nsay rest\nsay elapsed\nsay day\nsay hour\nsay minute",
    "cases": [
      {
        "input": "23 50 3 20",
        "output": "60\n16\n81\n1\n1\n11"
      },
      {
        "input": "0 0 1 0",
        "output": "0\n0\n5\n0\n0\n5"
      },
      {
        "input": "23 59 1 1440",
        "output": "1440\n0\n1445\n2\n0\n4"
      },
      {
        "input": "0 0 100 1440",
        "output": "144000\n792\n144797\n100\n13\n17"
      },
      {
        "input": "23 59 100 1440",
        "output": "144000\n792\n144797\n101\n13\n16"
      },
      {
        "input": "6 48 72 821",
        "output": "59112\n568\n59685\n41\n17\n33"
      },
      {
        "input": "18 54 11 266",
        "output": "2926\n80\n3011\n2\n21\n5"
      },
      {
        "input": "9 18 11 905",
        "output": "9955\n80\n10040\n7\n8\n38"
      },
      {
        "input": "0 28 76 1283",
        "output": "97508\n600\n98113\n68\n3\n41"
      },
      {
        "input": "17 49 35 393",
        "output": "13755\n272\n14032\n10\n11\n41"
      },
      {
        "input": "10 51 87 560",
        "output": "48720\n688\n49413\n34\n18\n24"
      },
      {
        "input": "22 16 96 1245",
        "output": "119520\n760\n120285\n84\n11\n1"
      },
      {
        "input": "17 20 59 727",
        "output": "42893\n464\n43362\n30\n20\n2"
      },
      {
        "input": "16 1 38 299",
        "output": "11362\n296\n11663\n8\n18\n24"
      },
      {
        "input": "22 17 63 843",
        "output": "53109\n496\n53610\n38\n3\n47"
      },
      {
        "input": "7 51 29 499",
        "output": "14471\n224\n14700\n10\n12\n51"
      },
      {
        "input": "15 27 13 675",
        "output": "8775\n96\n8876\n6\n19\n23"
      },
      {
        "input": "19 26 30 783",
        "output": "23490\n232\n23727\n17\n6\n53"
      },
      {
        "input": "14 38 48 1186",
        "output": "56928\n376\n57309\n40\n9\n47"
      },
      {
        "input": "20 21 83 898",
        "output": "74534\n656\n75195\n53\n1\n36"
      },
      {
        "input": "1 15 79 1359",
        "output": "107361\n624\n107990\n75\n1\n5"
      },
      {
        "input": "10 10 45 774",
        "output": "34830\n352\n35187\n24\n20\n37"
      },
      {
        "input": "9 48 56 623",
        "output": "34888\n440\n35333\n24\n22\n41"
      },
      {
        "input": "13 8 72 530",
        "output": "38160\n568\n38733\n27\n10\n41"
      },
      {
        "input": "7 58 69 844",
        "output": "58236\n544\n58785\n41\n3\n43"
      },
      {
        "input": "12 59 56 986",
        "output": "55216\n440\n55661\n39\n4\n40"
      },
      {
        "input": "9 26 76 255",
        "output": "19380\n600\n19985\n14\n6\n31"
      },
      {
        "input": "9 51 41 879",
        "output": "36039\n320\n36364\n25\n15\n55"
      },
      {
        "input": "17 38 16 615",
        "output": "9840\n120\n9965\n7\n15\n43"
      },
      {
        "input": "19 59 19 517",
        "output": "9823\n144\n9972\n7\n18\n11"
      },
      {
        "input": "13 39 28 590",
        "output": "16520\n216\n16741\n12\n4\n40"
      },
      {
        "input": "10 57 75 132",
        "output": "9900\n592\n10497\n7\n17\n54"
      },
      {
        "input": "22 21 82 484",
        "output": "39688\n648\n40341\n28\n22\n42"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "23 50 3",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-schedule-clock-5",
    "topic": "schedule-clock",
    "category": "basics",
    "level": 3,
    "title": {
      "zh": "籃球社團訓練時段",
      "en": "Basketball club training"
    },
    "description": {
      "zh": "籃球社安排一系列連續的訓練活動，從指定的時刻開始。正式工作之前需花 10 分鐘準備，接著完成 n 個等長工作段，每段 d 分鐘；相鄰工作段之間有固定 12 分鐘休息或設備重置。最後一段結束就停止，不再額外休息。\n\n請製作時程報表，包含實際工作分鐘、段間休息總分鐘、從開始準備至結束的總經過時間，以及最終落在開始日之後第幾天的幾點幾分。開始日編號為0；例如隔天凌晨的日期偏移為1。跨越多個午夜時必須完整保留天數，不能只用一天的鐘面時間表示。\n\nn=1 時沒有段間休息；d=0 表示該工作段耗時0，段間休息仍依 n−1 計算。若恰好在午夜結束，時和分皆為0，天數增加。分鐘欄位必須介於0到59，時欄位介於0到23，不輸出冒號或補零字串。",
      "en": "Start at h:m, prepare for 10 minutes, run n sessions of d minutes, with 12 minutes only between sessions.\n\nReport work, breaks, elapsed minutes, and day offset/hour/minute of the end. Day 0 is the starting date; preserve multiple midnight crossings.\n\nOne session has no breaks; zero-duration sessions still have intervening breaks. Midnight is day+1, hour/minute 0."
    },
    "variables": {
      "zh": "h,m 為開始時與分；n 為段數，d 為每段分鐘；W 為工作分鐘，B 為休息分鐘，E 為經過分鐘，Z 為從開始日午夜算起的結束分鐘。",
      "en": "h,m start; n sessions,d duration; W work,B breaks,E elapsed,Z absolute end minute."
    },
    "definition": {
      "zh": "W=nd；B=(n−1)×12；E=10+W+B；Z=60h+m+E。D=⌊Z/1440⌋；H=⌊(Z mod1440)/60⌋；M=Z mod60。",
      "en": "W=nd,B=(n-1)*12,E=10+W+B,Z=60h+m+E; D=floor(Z/1440),H=floor((Z mod1440)/60),M=Z mod60."
    },
    "input": {
      "zh": "依序 h m n d 四個整數；0≤h≤23，0≤m≤59，1≤n≤100，0≤d≤1440。",
      "en": "h m n d; h 0..23,m 0..59,n 1..100,d 0..1440."
    },
    "output": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "outputFields": {
      "zh": "六行整數 W、B、E、D、H、M，依序為工作、休息、經過分鐘、日偏移、結束時及分。",
      "en": "Six lines W,B,E,D,H,M."
    },
    "sampleExplanation": {
      "zh": "範例一：實際工作60分鐘，休息24分鐘，加上準備後共94分鐘，於第1天1時24分結束。",
      "en": "Example 1: Elapsed 94 minutes; end day/hour/minute 1/1/24."
    },
    "hint": {
      "zh": "先換成連續分鐘再拆回日期與鐘面。",
      "en": "Convert to absolute minutes before splitting."
    },
    "starter": "# Your code\n",
    "solution": "read h:Int\nread m:Int\nread n:Int\nread d:Int\nwork = n * d\nrest = (n - 1) * 12\nelapsed = 10 + work + rest\nz = h * 60 + m + elapsed\nr = z % 1440\nday = (z - r) / 1440\nminute = r % 60\nhour = (r - minute) / 60\nsay work\nsay rest\nsay elapsed\nsay day\nsay hour\nsay minute",
    "cases": [
      {
        "input": "23 50 3 20",
        "output": "60\n24\n94\n1\n1\n24"
      },
      {
        "input": "0 0 1 0",
        "output": "0\n0\n10\n0\n0\n10"
      },
      {
        "input": "23 59 1 1440",
        "output": "1440\n0\n1450\n2\n0\n9"
      },
      {
        "input": "0 0 100 1440",
        "output": "144000\n1188\n145198\n100\n19\n58"
      },
      {
        "input": "23 59 100 1440",
        "output": "144000\n1188\n145198\n101\n19\n57"
      },
      {
        "input": "22 24 71 1149",
        "output": "81579\n840\n82429\n58\n4\n13"
      },
      {
        "input": "13 41 33 777",
        "output": "25641\n384\n26035\n18\n15\n36"
      },
      {
        "input": "7 48 8 366",
        "output": "2928\n84\n3022\n2\n10\n10"
      },
      {
        "input": "8 5 12 1300",
        "output": "15600\n132\n15742\n11\n6\n27"
      },
      {
        "input": "21 56 38 1407",
        "output": "53466\n444\n53920\n38\n8\n36"
      },
      {
        "input": "1 10 85 1310",
        "output": "111350\n1008\n112368\n78\n1\n58"
      },
      {
        "input": "0 30 45 1206",
        "output": "54270\n528\n54808\n38\n1\n58"
      },
      {
        "input": "14 8 27 1297",
        "output": "35019\n312\n35341\n25\n3\n9"
      },
      {
        "input": "0 53 41 1157",
        "output": "47437\n480\n47927\n33\n7\n40"
      },
      {
        "input": "8 56 57 1074",
        "output": "61218\n672\n61900\n43\n8\n36"
      },
      {
        "input": "13 25 55 553",
        "output": "30415\n648\n31073\n22\n3\n18"
      },
      {
        "input": "0 12 69 1334",
        "output": "92046\n816\n92872\n64\n12\n4"
      },
      {
        "input": "6 34 53 734",
        "output": "38902\n624\n39536\n27\n17\n30"
      },
      {
        "input": "4 45 62 449",
        "output": "27838\n732\n28580\n20\n1\n5"
      },
      {
        "input": "13 55 96 117",
        "output": "11232\n1140\n12382\n9\n4\n17"
      },
      {
        "input": "14 36 19 847",
        "output": "16093\n216\n16319\n11\n22\n35"
      },
      {
        "input": "17 54 80 1270",
        "output": "101600\n948\n102558\n71\n23\n12"
      },
      {
        "input": "12 35 26 144",
        "output": "3744\n300\n4054\n3\n8\n9"
      },
      {
        "input": "2 6 5 728",
        "output": "3640\n48\n3698\n2\n15\n44"
      },
      {
        "input": "16 47 94 953",
        "output": "89582\n1116\n90708\n63\n16\n35"
      },
      {
        "input": "0 55 11 887",
        "output": "9757\n120\n9887\n6\n21\n42"
      },
      {
        "input": "16 24 78 1419",
        "output": "110682\n924\n111616\n78\n4\n40"
      },
      {
        "input": "11 56 23 1411",
        "output": "32453\n264\n32727\n23\n5\n23"
      },
      {
        "input": "21 27 52 55",
        "output": "2860\n612\n3482\n3\n7\n29"
      },
      {
        "input": "3 59 63 1136",
        "output": "71568\n744\n72322\n50\n9\n21"
      },
      {
        "input": "0 38 27 1290",
        "output": "34830\n312\n35152\n24\n10\n30"
      },
      {
        "input": "8 23 56 61",
        "output": "3416\n660\n4086\n3\n4\n29"
      },
      {
        "input": "23 22 2 1269",
        "output": "2538\n12\n2560\n2\n18\n2"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "23 50 3",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [],
    "batch": 20261209
  },
  {
    "id": "case-eligibility-ranking-1",
    "topic": "eligibility-ranking",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "校園機器人競賽資格",
      "en": "Robot contest selection"
    },
    "description": {
      "zh": "機器人競賽只剩兩位候選者 A 和 B。每人有三項評分：設計、實測、口試，以及缺件數。主辦方希望先檢查基本資格，再從合格者選出優勝者。三項原始分數均為整數且介於0至100，權重依序為 4、3、3，權重總和10。\n\n任一分數小於50或缺件數非0即失去資格；其他候選者加權平均須至少65。為避免浮點誤差，比較加權總分是否至少650。兩者均合格時，先比較加權總分，較高者勝；若相同，最低單項分較高者勝；仍同則第三項較高者勝；最後完全相同時為並列。\n\n若僅一人合格，直接選該人，不受不合格者的總分影響。若兩者不合格，勝方代碼為0。即使不合格，也必須輸出原本最低分和加權總分，供主辦方查核；不要把不合格者的分數重設為0。",
      "en": "Two candidates have three scores, weights 4,3,3, and missing-document counts. Evaluate eligibility before ranking.\n\nEach score must be ≥50, no missing documents, weighted total ≥650. Rank eligible candidates by total, minimum score, third score; exact tie shared.\n\nOne eligible candidate wins automatically; no eligible candidate gives 0. Always report raw minimum and total."
    },
    "variables": {
      "zh": "p,q,r,m：A三項及缺件；P,Q,R,M：B三項及缺件；L為最低分、S為加權總分、E為合格旗標。",
      "en": "p,q,r,m for A; P,Q,R,M for B; L minimum,S weighted total,E eligibility."
    },
    "definition": {
      "zh": "L=min(x,y,z)，S=4x+3y+3z，E=1 當 L≥50、缺件=0 且 S≥650，否則0。勝方依 (S,L,z) 由大至小比較。",
      "en": "L=min(x,y,z),S=4x+3y+3z,E=1 iff L>=50,missing=0,S>=650. Compare (S,L,z)."
    },
    "input": {
      "zh": "八個整數 p q r m P Q R M。六個分數0–100，兩個缺件數0–3。",
      "en": "Eight integers; scores 0..100, missing counts 0..3."
    },
    "output": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "outputFields": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "sampleExplanation": {
      "zh": "範例一：A加權840且旗標1，B加權900且旗標0，依資格及比較順序得勝方1。",
      "en": "Example 1: Eligibility flags 1,0, winner 1."
    },
    "hint": {
      "zh": "用整數權重，先判資格再排名。",
      "en": "Check eligibility before comparing scores."
    },
    "starter": "# Your code\n",
    "solution": "read p:Int\nread q:Int\nread r:Int\nread m:Int\nread pp:Int\nread qq:Int\nread rr:Int\nread mm:Int\nla = p\nif q < la\n    la = q\nif r < la\n    la = r\nlb = pp\nif qq < lb\n    lb = qq\nif rr < lb\n    lb = rr\nsa = 4 * p + 3 * q + 3 * r\nsb = 4 * pp + 3 * qq + 3 * rr\nea = 0\neb = 0\nif la >= 50 and m == 0 and sa >= 650\n    ea = 1\nif lb >= 50 and mm == 0 and sb >= 650\n    eb = 1\nwinner = 0\nif ea == 1 and eb == 0\n    winner = 1\nelse if eb == 1 and ea == 0\n    winner = 2\nelse if ea == 1 and eb == 1\n    if sa > sb or (sa == sb and la > lb) or (sa == sb and la == lb and r > rr)\n        winner = 1\n    else if sb > sa or (sa == sb and lb > la) or (sa == sb and lb == la and rr > r)\n        winner = 2\n    else\n        winner = 3\nsay la\nsay sa\nsay ea\nsay lb\nsay sb\nsay eb\nsay winner",
    "cases": [
      {
        "input": "90 80 80 0 90 90 90 1",
        "output": "80\n840\n1\n90\n900\n0\n1"
      },
      {
        "input": "65 65 65 0 65 65 65 0",
        "output": "65\n650\n1\n65\n650\n1\n3"
      },
      {
        "input": "49 100 100 0 100 100 100 0",
        "output": "49\n796\n0\n100\n1000\n1\n2"
      },
      {
        "input": "100 100 100 1 100 100 100 1",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "100 100 100 3 100 100 100 3",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "22 85 18 2 4 22 20 3",
        "output": "18\n397\n0\n4\n142\n0\n0"
      },
      {
        "input": "3 24 2 3 42 31 83 0",
        "output": "2\n90\n0\n31\n510\n0\n0"
      },
      {
        "input": "72 58 8 1 8 29 9 3",
        "output": "8\n486\n0\n8\n146\n0\n0"
      },
      {
        "input": "7 50 74 0 43 19 44 2",
        "output": "7\n400\n0\n19\n361\n0\n0"
      },
      {
        "input": "59 38 10 0 19 93 43 3",
        "output": "10\n380\n0\n19\n484\n0\n0"
      },
      {
        "input": "25 33 90 1 26 95 6 0",
        "output": "25\n469\n0\n6\n407\n0\n0"
      },
      {
        "input": "25 20 82 3 29 53 99 3",
        "output": "20\n406\n0\n29\n572\n0\n0"
      },
      {
        "input": "60 72 82 2 63 53 81 2",
        "output": "60\n702\n0\n53\n654\n0\n0"
      },
      {
        "input": "84 11 70 2 72 29 88 3",
        "output": "11\n579\n0\n29\n639\n0\n0"
      },
      {
        "input": "13 10 77 3 14 43 19 0",
        "output": "10\n313\n0\n14\n242\n0\n0"
      },
      {
        "input": "50 65 75 1 54 62 29 3",
        "output": "50\n620\n0\n29\n489\n0\n0"
      },
      {
        "input": "99 59 9 1 84 20 37 2",
        "output": "9\n600\n0\n20\n507\n0\n0"
      },
      {
        "input": "55 35 6 1 68 78 1 3",
        "output": "6\n343\n0\n1\n509\n0\n0"
      },
      {
        "input": "57 52 34 2 12 77 48 0",
        "output": "34\n486\n0\n12\n423\n0\n0"
      },
      {
        "input": "76 22 66 0 17 100 48 3",
        "output": "22\n568\n0\n17\n512\n0\n0"
      },
      {
        "input": "61 89 72 3 7 96 37 3",
        "output": "61\n727\n0\n7\n427\n0\n0"
      },
      {
        "input": "43 10 11 3 15 30 100 3",
        "output": "10\n235\n0\n15\n450\n0\n0"
      },
      {
        "input": "80 62 82 0 53 95 37 1",
        "output": "62\n752\n1\n37\n608\n0\n1"
      },
      {
        "input": "53 7 21 2 25 53 76 3",
        "output": "7\n296\n0\n25\n487\n0\n0"
      },
      {
        "input": "37 43 24 1 47 51 95 3",
        "output": "24\n349\n0\n47\n626\n0\n0"
      },
      {
        "input": "8 94 70 1 78 15 52 3",
        "output": "8\n524\n0\n15\n513\n0\n0"
      },
      {
        "input": "78 62 57 2 99 70 47 1",
        "output": "57\n669\n0\n47\n747\n0\n0"
      },
      {
        "input": "21 76 99 0 73 44 5 3",
        "output": "21\n609\n0\n5\n439\n0\n0"
      },
      {
        "input": "59 20 72 3 59 23 66 3",
        "output": "20\n512\n0\n23\n503\n0\n0"
      },
      {
        "input": "29 7 64 3 11 99 7 3",
        "output": "7\n329\n0\n7\n362\n0\n0"
      },
      {
        "input": "88 82 68 0 39 81 62 1",
        "output": "68\n802\n1\n39\n585\n0\n1"
      },
      {
        "input": "32 58 44 2 22 20 86 3",
        "output": "32\n434\n0\n20\n406\n0\n0"
      },
      {
        "input": "32 35 47 1 27 53 13 3",
        "output": "32\n374\n0\n13\n306\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "90 80 80 0 90 90 90",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-eligibility-ranking-2",
    "topic": "eligibility-ranking",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "志工服務隊面試評比",
      "en": "Volunteer selection"
    },
    "description": {
      "zh": "志工服務隊只剩兩位候選者 A 和 B。每人有三項評分：筆試、服務、面試，以及缺件數。主辦方希望先檢查基本資格，再從合格者選出優勝者。三項原始分數均為整數且介於0至100，權重依序為 2、4、4，權重總和10。\n\n任一分數小於60或缺件數非0即失去資格；其他候選者加權平均須至少75。為避免浮點誤差，比較加權總分是否至少750。兩者均合格時，先比較加權總分，較高者勝；若相同，最低單項分較高者勝；仍同則第三項較高者勝；最後完全相同時為並列。\n\n若僅一人合格，直接選該人，不受不合格者的總分影響。若兩者不合格，勝方代碼為0。即使不合格，也必須輸出原本最低分和加權總分，供主辦方查核；不要把不合格者的分數重設為0。",
      "en": "Two candidates have three scores, weights 2,4,4, and missing-document counts. Evaluate eligibility before ranking.\n\nEach score must be ≥60, no missing documents, weighted total ≥750. Rank eligible candidates by total, minimum score, third score; exact tie shared.\n\nOne eligible candidate wins automatically; no eligible candidate gives 0. Always report raw minimum and total."
    },
    "variables": {
      "zh": "p,q,r,m：A三項及缺件；P,Q,R,M：B三項及缺件；L為最低分、S為加權總分、E為合格旗標。",
      "en": "p,q,r,m for A; P,Q,R,M for B; L minimum,S weighted total,E eligibility."
    },
    "definition": {
      "zh": "L=min(x,y,z)，S=2x+4y+4z，E=1 當 L≥60、缺件=0 且 S≥750，否則0。勝方依 (S,L,z) 由大至小比較。",
      "en": "L=min(x,y,z),S=2x+4y+4z,E=1 iff L>=60,missing=0,S>=750. Compare (S,L,z)."
    },
    "input": {
      "zh": "八個整數 p q r m P Q R M。六個分數0–100，兩個缺件數0–3。",
      "en": "Eight integers; scores 0..100, missing counts 0..3."
    },
    "output": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "outputFields": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "sampleExplanation": {
      "zh": "範例一：A加權820且旗標1，B加權900且旗標0，依資格及比較順序得勝方1。",
      "en": "Example 1: Eligibility flags 1,0, winner 1."
    },
    "hint": {
      "zh": "用整數權重，先判資格再排名。",
      "en": "Check eligibility before comparing scores."
    },
    "starter": "# Your code\n",
    "solution": "read p:Int\nread q:Int\nread r:Int\nread m:Int\nread pp:Int\nread qq:Int\nread rr:Int\nread mm:Int\nla = p\nif q < la\n    la = q\nif r < la\n    la = r\nlb = pp\nif qq < lb\n    lb = qq\nif rr < lb\n    lb = rr\nsa = 2 * p + 4 * q + 4 * r\nsb = 2 * pp + 4 * qq + 4 * rr\nea = 0\neb = 0\nif la >= 60 and m == 0 and sa >= 750\n    ea = 1\nif lb >= 60 and mm == 0 and sb >= 750\n    eb = 1\nwinner = 0\nif ea == 1 and eb == 0\n    winner = 1\nelse if eb == 1 and ea == 0\n    winner = 2\nelse if ea == 1 and eb == 1\n    if sa > sb or (sa == sb and la > lb) or (sa == sb and la == lb and r > rr)\n        winner = 1\n    else if sb > sa or (sa == sb and lb > la) or (sa == sb and lb == la and rr > r)\n        winner = 2\n    else\n        winner = 3\nsay la\nsay sa\nsay ea\nsay lb\nsay sb\nsay eb\nsay winner",
    "cases": [
      {
        "input": "90 80 80 0 90 90 90 1",
        "output": "80\n820\n1\n90\n900\n0\n1"
      },
      {
        "input": "75 75 75 0 75 75 75 0",
        "output": "75\n750\n1\n75\n750\n1\n3"
      },
      {
        "input": "59 100 100 0 100 100 100 0",
        "output": "59\n918\n0\n100\n1000\n1\n2"
      },
      {
        "input": "100 100 100 1 100 100 100 1",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "100 100 100 3 100 100 100 3",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "90 32 66 1 59 72 76 3",
        "output": "32\n572\n0\n59\n710\n0\n0"
      },
      {
        "input": "19 49 52 2 0 62 78 1",
        "output": "19\n442\n0\n0\n560\n0\n0"
      },
      {
        "input": "47 30 1 0 31 81 33 3",
        "output": "1\n218\n0\n31\n518\n0\n0"
      },
      {
        "input": "0 0 43 3 62 55 18 3",
        "output": "0\n172\n0\n18\n416\n0\n0"
      },
      {
        "input": "63 1 31 3 23 75 41 0",
        "output": "1\n254\n0\n23\n510\n0\n0"
      },
      {
        "input": "24 25 80 0 37 65 6 1",
        "output": "24\n468\n0\n6\n358\n0\n0"
      },
      {
        "input": "21 49 4 2 20 46 41 0",
        "output": "4\n254\n0\n20\n388\n0\n0"
      },
      {
        "input": "73 52 82 1 6 38 79 3",
        "output": "52\n682\n0\n6\n480\n0\n0"
      },
      {
        "input": "44 18 17 1 5 76 46 0",
        "output": "17\n228\n0\n5\n498\n0\n0"
      },
      {
        "input": "99 67 82 2 26 100 89 1",
        "output": "67\n794\n0\n26\n808\n0\n0"
      },
      {
        "input": "27 17 80 0 1 84 62 0",
        "output": "17\n442\n0\n1\n586\n0\n0"
      },
      {
        "input": "11 28 26 3 36 92 8 3",
        "output": "11\n238\n0\n8\n472\n0\n0"
      },
      {
        "input": "28 56 77 3 73 83 4 0",
        "output": "28\n588\n0\n4\n494\n0\n0"
      },
      {
        "input": "20 41 22 0 86 90 67 1",
        "output": "20\n292\n0\n67\n800\n0\n0"
      },
      {
        "input": "27 0 51 2 62 98 16 0",
        "output": "0\n258\n0\n16\n580\n0\n0"
      },
      {
        "input": "30 81 100 2 51 86 40 3",
        "output": "30\n784\n0\n40\n606\n0\n0"
      },
      {
        "input": "4 23 45 2 82 34 100 0",
        "output": "4\n280\n0\n34\n700\n0\n0"
      },
      {
        "input": "95 42 98 3 52 18 8 1",
        "output": "42\n750\n0\n8\n208\n0\n0"
      },
      {
        "input": "97 32 17 1 67 14 1 0",
        "output": "17\n390\n0\n1\n194\n0\n0"
      },
      {
        "input": "98 75 37 0 79 98 28 0",
        "output": "37\n644\n0\n28\n662\n0\n0"
      },
      {
        "input": "84 19 59 0 66 10 77 0",
        "output": "19\n480\n0\n10\n480\n0\n0"
      },
      {
        "input": "0 52 68 1 99 73 99 2",
        "output": "0\n480\n0\n73\n886\n0\n0"
      },
      {
        "input": "21 0 91 3 68 9 64 0",
        "output": "0\n406\n0\n9\n428\n0\n0"
      },
      {
        "input": "39 81 50 2 83 63 37 0",
        "output": "39\n602\n0\n37\n566\n0\n0"
      },
      {
        "input": "67 79 34 2 34 28 47 0",
        "output": "34\n586\n0\n28\n368\n0\n0"
      },
      {
        "input": "60 81 21 3 23 14 38 2",
        "output": "21\n528\n0\n14\n254\n0\n0"
      },
      {
        "input": "82 59 64 1 91 88 32 0",
        "output": "59\n656\n0\n32\n662\n0\n0"
      },
      {
        "input": "32 90 64 0 55 26 49 0",
        "output": "32\n680\n0\n26\n410\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "90 80 80 0 90 90 90",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-eligibility-ranking-3",
    "topic": "eligibility-ranking",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "校園歌唱比賽評選",
      "en": "School singing contest"
    },
    "description": {
      "zh": "歌唱比賽只剩兩位候選者 A 和 B。每人有三項評分：音準、節奏、舞台表現，以及缺件數。主辦方希望先檢查基本資格，再從合格者選出優勝者。三項原始分數均為整數且介於0至100，權重依序為 3、2、5，權重總和10。\n\n任一分數小於45或缺件數非0即失去資格；其他候選者加權平均須至少70。為避免浮點誤差，比較加權總分是否至少700。兩者均合格時，先比較加權總分，較高者勝；若相同，最低單項分較高者勝；仍同則第三項較高者勝；最後完全相同時為並列。\n\n若僅一人合格，直接選該人，不受不合格者的總分影響。若兩者不合格，勝方代碼為0。即使不合格，也必須輸出原本最低分和加權總分，供主辦方查核；不要把不合格者的分數重設為0。",
      "en": "Two candidates have three scores, weights 3,2,5, and missing-document counts. Evaluate eligibility before ranking.\n\nEach score must be ≥45, no missing documents, weighted total ≥700. Rank eligible candidates by total, minimum score, third score; exact tie shared.\n\nOne eligible candidate wins automatically; no eligible candidate gives 0. Always report raw minimum and total."
    },
    "variables": {
      "zh": "p,q,r,m：A三項及缺件；P,Q,R,M：B三項及缺件；L為最低分、S為加權總分、E為合格旗標。",
      "en": "p,q,r,m for A; P,Q,R,M for B; L minimum,S weighted total,E eligibility."
    },
    "definition": {
      "zh": "L=min(x,y,z)，S=3x+2y+5z，E=1 當 L≥45、缺件=0 且 S≥700，否則0。勝方依 (S,L,z) 由大至小比較。",
      "en": "L=min(x,y,z),S=3x+2y+5z,E=1 iff L>=45,missing=0,S>=700. Compare (S,L,z)."
    },
    "input": {
      "zh": "八個整數 p q r m P Q R M。六個分數0–100，兩個缺件數0–3。",
      "en": "Eight integers; scores 0..100, missing counts 0..3."
    },
    "output": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "outputFields": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "sampleExplanation": {
      "zh": "範例一：A加權830且旗標1，B加權900且旗標0，依資格及比較順序得勝方1。",
      "en": "Example 1: Eligibility flags 1,0, winner 1."
    },
    "hint": {
      "zh": "用整數權重，先判資格再排名。",
      "en": "Check eligibility before comparing scores."
    },
    "starter": "# Your code\n",
    "solution": "read p:Int\nread q:Int\nread r:Int\nread m:Int\nread pp:Int\nread qq:Int\nread rr:Int\nread mm:Int\nla = p\nif q < la\n    la = q\nif r < la\n    la = r\nlb = pp\nif qq < lb\n    lb = qq\nif rr < lb\n    lb = rr\nsa = 3 * p + 2 * q + 5 * r\nsb = 3 * pp + 2 * qq + 5 * rr\nea = 0\neb = 0\nif la >= 45 and m == 0 and sa >= 700\n    ea = 1\nif lb >= 45 and mm == 0 and sb >= 700\n    eb = 1\nwinner = 0\nif ea == 1 and eb == 0\n    winner = 1\nelse if eb == 1 and ea == 0\n    winner = 2\nelse if ea == 1 and eb == 1\n    if sa > sb or (sa == sb and la > lb) or (sa == sb and la == lb and r > rr)\n        winner = 1\n    else if sb > sa or (sa == sb and lb > la) or (sa == sb and lb == la and rr > r)\n        winner = 2\n    else\n        winner = 3\nsay la\nsay sa\nsay ea\nsay lb\nsay sb\nsay eb\nsay winner",
    "cases": [
      {
        "input": "90 80 80 0 90 90 90 1",
        "output": "80\n830\n1\n90\n900\n0\n1"
      },
      {
        "input": "70 70 70 0 70 70 70 0",
        "output": "70\n700\n1\n70\n700\n1\n3"
      },
      {
        "input": "44 100 100 0 100 100 100 0",
        "output": "44\n832\n0\n100\n1000\n1\n2"
      },
      {
        "input": "100 100 100 1 100 100 100 1",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "100 100 100 3 100 100 100 3",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "63 12 94 0 74 36 4 0",
        "output": "12\n683\n0\n4\n314\n0\n0"
      },
      {
        "input": "60 41 87 1 62 4 42 2",
        "output": "41\n697\n0\n4\n404\n0\n0"
      },
      {
        "input": "65 16 24 3 38 95 0 0",
        "output": "16\n347\n0\n0\n304\n0\n0"
      },
      {
        "input": "13 90 62 2 15 1 67 0",
        "output": "13\n529\n0\n1\n382\n0\n0"
      },
      {
        "input": "97 89 40 2 68 14 85 0",
        "output": "40\n669\n0\n14\n657\n0\n0"
      },
      {
        "input": "36 64 37 3 71 71 47 2",
        "output": "36\n421\n0\n47\n590\n0\n0"
      },
      {
        "input": "68 47 51 1 3 7 21 0",
        "output": "47\n553\n0\n3\n128\n0\n0"
      },
      {
        "input": "72 97 68 0 9 97 12 0",
        "output": "68\n750\n1\n9\n281\n0\n1"
      },
      {
        "input": "87 34 80 0 60 96 17 1",
        "output": "34\n729\n0\n17\n457\n0\n0"
      },
      {
        "input": "76 84 99 1 40 48 5 2",
        "output": "76\n891\n0\n5\n241\n0\n0"
      },
      {
        "input": "87 81 13 3 48 45 23 1",
        "output": "13\n488\n0\n23\n349\n0\n0"
      },
      {
        "input": "47 19 39 2 26 8 14 0",
        "output": "19\n374\n0\n8\n164\n0\n0"
      },
      {
        "input": "54 40 0 2 87 31 81 1",
        "output": "0\n242\n0\n31\n728\n0\n0"
      },
      {
        "input": "25 50 27 3 93 44 84 2",
        "output": "25\n310\n0\n44\n787\n0\n0"
      },
      {
        "input": "29 18 79 1 19 53 95 1",
        "output": "18\n518\n0\n19\n638\n0\n0"
      },
      {
        "input": "37 95 90 0 62 14 37 0",
        "output": "37\n751\n0\n14\n399\n0\n0"
      },
      {
        "input": "34 53 91 0 51 12 19 1",
        "output": "34\n663\n0\n12\n272\n0\n0"
      },
      {
        "input": "89 18 23 1 72 51 75 2",
        "output": "18\n418\n0\n51\n693\n0\n0"
      },
      {
        "input": "94 18 6 3 40 23 1 1",
        "output": "6\n348\n0\n1\n171\n0\n0"
      },
      {
        "input": "97 57 58 3 67 78 39 0",
        "output": "57\n695\n0\n39\n552\n0\n0"
      },
      {
        "input": "57 85 21 3 45 76 62 1",
        "output": "21\n446\n0\n45\n597\n0\n0"
      },
      {
        "input": "16 66 28 0 60 55 77 2",
        "output": "16\n320\n0\n55\n675\n0\n0"
      },
      {
        "input": "0 88 31 2 21 76 67 1",
        "output": "0\n331\n0\n21\n550\n0\n0"
      },
      {
        "input": "34 60 40 1 9 44 15 1",
        "output": "34\n422\n0\n9\n190\n0\n0"
      },
      {
        "input": "64 12 75 1 43 85 90 1",
        "output": "12\n591\n0\n43\n749\n0\n0"
      },
      {
        "input": "18 68 33 2 66 26 15 3",
        "output": "18\n355\n0\n15\n325\n0\n0"
      },
      {
        "input": "62 7 10 0 40 69 88 1",
        "output": "7\n250\n0\n40\n698\n0\n0"
      },
      {
        "input": "6 62 63 3 79 57 66 1",
        "output": "6\n457\n0\n57\n681\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "90 80 80 0 90 90 90",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-eligibility-ranking-4",
    "topic": "eligibility-ranking",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "校刊編輯錄取",
      "en": "Editorial selection"
    },
    "description": {
      "zh": "校刊編輯只剩兩位候選者 A 和 B。每人有三項評分：文稿、查核、排版，以及缺件數。主辦方希望先檢查基本資格，再從合格者選出優勝者。三項原始分數均為整數且介於0至100，權重依序為 4、4、2，權重總和10。\n\n任一分數小於55或缺件數非0即失去資格；其他候選者加權平均須至少68。為避免浮點誤差，比較加權總分是否至少680。兩者均合格時，先比較加權總分，較高者勝；若相同，最低單項分較高者勝；仍同則第三項較高者勝；最後完全相同時為並列。\n\n若僅一人合格，直接選該人，不受不合格者的總分影響。若兩者不合格，勝方代碼為0。即使不合格，也必須輸出原本最低分和加權總分，供主辦方查核；不要把不合格者的分數重設為0。",
      "en": "Two candidates have three scores, weights 4,4,2, and missing-document counts. Evaluate eligibility before ranking.\n\nEach score must be ≥55, no missing documents, weighted total ≥680. Rank eligible candidates by total, minimum score, third score; exact tie shared.\n\nOne eligible candidate wins automatically; no eligible candidate gives 0. Always report raw minimum and total."
    },
    "variables": {
      "zh": "p,q,r,m：A三項及缺件；P,Q,R,M：B三項及缺件；L為最低分、S為加權總分、E為合格旗標。",
      "en": "p,q,r,m for A; P,Q,R,M for B; L minimum,S weighted total,E eligibility."
    },
    "definition": {
      "zh": "L=min(x,y,z)，S=4x+4y+2z，E=1 當 L≥55、缺件=0 且 S≥680，否則0。勝方依 (S,L,z) 由大至小比較。",
      "en": "L=min(x,y,z),S=4x+4y+2z,E=1 iff L>=55,missing=0,S>=680. Compare (S,L,z)."
    },
    "input": {
      "zh": "八個整數 p q r m P Q R M。六個分數0–100，兩個缺件數0–3。",
      "en": "Eight integers; scores 0..100, missing counts 0..3."
    },
    "output": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "outputFields": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "sampleExplanation": {
      "zh": "範例一：A加權840且旗標1，B加權900且旗標0，依資格及比較順序得勝方1。",
      "en": "Example 1: Eligibility flags 1,0, winner 1."
    },
    "hint": {
      "zh": "用整數權重，先判資格再排名。",
      "en": "Check eligibility before comparing scores."
    },
    "starter": "# Your code\n",
    "solution": "read p:Int\nread q:Int\nread r:Int\nread m:Int\nread pp:Int\nread qq:Int\nread rr:Int\nread mm:Int\nla = p\nif q < la\n    la = q\nif r < la\n    la = r\nlb = pp\nif qq < lb\n    lb = qq\nif rr < lb\n    lb = rr\nsa = 4 * p + 4 * q + 2 * r\nsb = 4 * pp + 4 * qq + 2 * rr\nea = 0\neb = 0\nif la >= 55 and m == 0 and sa >= 680\n    ea = 1\nif lb >= 55 and mm == 0 and sb >= 680\n    eb = 1\nwinner = 0\nif ea == 1 and eb == 0\n    winner = 1\nelse if eb == 1 and ea == 0\n    winner = 2\nelse if ea == 1 and eb == 1\n    if sa > sb or (sa == sb and la > lb) or (sa == sb and la == lb and r > rr)\n        winner = 1\n    else if sb > sa or (sa == sb and lb > la) or (sa == sb and lb == la and rr > r)\n        winner = 2\n    else\n        winner = 3\nsay la\nsay sa\nsay ea\nsay lb\nsay sb\nsay eb\nsay winner",
    "cases": [
      {
        "input": "90 80 80 0 90 90 90 1",
        "output": "80\n840\n1\n90\n900\n0\n1"
      },
      {
        "input": "68 68 68 0 68 68 68 0",
        "output": "68\n680\n1\n68\n680\n1\n3"
      },
      {
        "input": "54 100 100 0 100 100 100 0",
        "output": "54\n816\n0\n100\n1000\n1\n2"
      },
      {
        "input": "100 100 100 1 100 100 100 1",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "100 100 100 3 100 100 100 3",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "1 69 98 3 95 34 54 1",
        "output": "1\n476\n0\n34\n624\n0\n0"
      },
      {
        "input": "57 17 62 0 28 14 27 3",
        "output": "17\n420\n0\n14\n222\n0\n0"
      },
      {
        "input": "3 19 63 2 63 96 18 1",
        "output": "3\n214\n0\n18\n672\n0\n0"
      },
      {
        "input": "36 37 7 1 12 34 13 1",
        "output": "7\n306\n0\n12\n210\n0\n0"
      },
      {
        "input": "19 43 53 1 22 71 80 1",
        "output": "19\n354\n0\n22\n532\n0\n0"
      },
      {
        "input": "60 15 89 2 13 64 63 3",
        "output": "15\n478\n0\n13\n434\n0\n0"
      },
      {
        "input": "48 20 21 0 38 85 94 1",
        "output": "20\n314\n0\n38\n680\n0\n0"
      },
      {
        "input": "96 72 88 3 66 88 1 1",
        "output": "72\n848\n0\n1\n618\n0\n0"
      },
      {
        "input": "68 92 85 3 40 68 48 1",
        "output": "68\n810\n0\n40\n528\n0\n0"
      },
      {
        "input": "94 81 27 0 18 0 4 3",
        "output": "27\n754\n0\n0\n80\n0\n0"
      },
      {
        "input": "33 73 0 2 90 11 11 1",
        "output": "0\n424\n0\n11\n426\n0\n0"
      },
      {
        "input": "100 55 58 1 25 13 83 1",
        "output": "55\n736\n0\n13\n318\n0\n0"
      },
      {
        "input": "6 29 29 1 37 31 14 2",
        "output": "6\n198\n0\n14\n300\n0\n0"
      },
      {
        "input": "86 41 29 2 74 32 35 3",
        "output": "29\n566\n0\n32\n494\n0\n0"
      },
      {
        "input": "86 95 5 0 14 73 26 2",
        "output": "5\n734\n0\n14\n400\n0\n0"
      },
      {
        "input": "43 99 26 3 5 82 26 1",
        "output": "26\n620\n0\n5\n400\n0\n0"
      },
      {
        "input": "1 35 15 3 81 0 2 2",
        "output": "1\n174\n0\n0\n328\n0\n0"
      },
      {
        "input": "23 24 87 0 33 60 62 3",
        "output": "23\n362\n0\n33\n496\n0\n0"
      },
      {
        "input": "49 75 44 2 5 7 72 2",
        "output": "44\n584\n0\n5\n192\n0\n0"
      },
      {
        "input": "50 12 32 1 58 73 32 1",
        "output": "12\n312\n0\n32\n588\n0\n0"
      },
      {
        "input": "14 49 67 1 19 70 98 2",
        "output": "14\n386\n0\n19\n552\n0\n0"
      },
      {
        "input": "41 79 50 2 86 69 8 3",
        "output": "41\n580\n0\n8\n636\n0\n0"
      },
      {
        "input": "72 50 11 0 16 91 50 2",
        "output": "11\n510\n0\n16\n528\n0\n0"
      },
      {
        "input": "20 24 60 0 59 23 100 1",
        "output": "20\n296\n0\n23\n528\n0\n0"
      },
      {
        "input": "25 61 5 0 76 49 64 2",
        "output": "5\n354\n0\n49\n628\n0\n0"
      },
      {
        "input": "35 65 92 1 49 33 18 3",
        "output": "35\n584\n0\n18\n364\n0\n0"
      },
      {
        "input": "0 25 83 3 94 30 19 2",
        "output": "0\n266\n0\n19\n534\n0\n0"
      },
      {
        "input": "89 81 41 2 12 82 59 2",
        "output": "41\n762\n0\n12\n494\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "90 80 80 0 90 90 90",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-eligibility-ranking-5",
    "topic": "eligibility-ranking",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "創客作品獎項評定",
      "en": "Maker project selection"
    },
    "description": {
      "zh": "創客作品只剩兩位候選者 A 和 B。每人有三項評分：功能、穩定、呈現，以及缺件數。主辦方希望先檢查基本資格，再從合格者選出優勝者。三項原始分數均為整數且介於0至100，權重依序為 5、3、2，權重總和10。\n\n任一分數小於65或缺件數非0即失去資格；其他候選者加權平均須至少80。為避免浮點誤差，比較加權總分是否至少800。兩者均合格時，先比較加權總分，較高者勝；若相同，最低單項分較高者勝；仍同則第三項較高者勝；最後完全相同時為並列。\n\n若僅一人合格，直接選該人，不受不合格者的總分影響。若兩者不合格，勝方代碼為0。即使不合格，也必須輸出原本最低分和加權總分，供主辦方查核；不要把不合格者的分數重設為0。",
      "en": "Two candidates have three scores, weights 5,3,2, and missing-document counts. Evaluate eligibility before ranking.\n\nEach score must be ≥65, no missing documents, weighted total ≥800. Rank eligible candidates by total, minimum score, third score; exact tie shared.\n\nOne eligible candidate wins automatically; no eligible candidate gives 0. Always report raw minimum and total."
    },
    "variables": {
      "zh": "p,q,r,m：A三項及缺件；P,Q,R,M：B三項及缺件；L為最低分、S為加權總分、E為合格旗標。",
      "en": "p,q,r,m for A; P,Q,R,M for B; L minimum,S weighted total,E eligibility."
    },
    "definition": {
      "zh": "L=min(x,y,z)，S=5x+3y+2z，E=1 當 L≥65、缺件=0 且 S≥800，否則0。勝方依 (S,L,z) 由大至小比較。",
      "en": "L=min(x,y,z),S=5x+3y+2z,E=1 iff L>=65,missing=0,S>=800. Compare (S,L,z)."
    },
    "input": {
      "zh": "八個整數 p q r m P Q R M。六個分數0–100，兩個缺件數0–3。",
      "en": "Eight integers; scores 0..100, missing counts 0..3."
    },
    "output": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "outputFields": {
      "zh": "七行：A最低分、A加權總分、A旗標、B最低分、B加權總分、B旗標、勝方（0無、1 A、2 B、3並列）。",
      "en": "Seven lines: A minimum,total,flag; B minimum,total,flag; winner 0/1/2/3."
    },
    "sampleExplanation": {
      "zh": "範例一：A加權850且旗標1，B加權900且旗標0，依資格及比較順序得勝方1。",
      "en": "Example 1: Eligibility flags 1,0, winner 1."
    },
    "hint": {
      "zh": "用整數權重，先判資格再排名。",
      "en": "Check eligibility before comparing scores."
    },
    "starter": "# Your code\n",
    "solution": "read p:Int\nread q:Int\nread r:Int\nread m:Int\nread pp:Int\nread qq:Int\nread rr:Int\nread mm:Int\nla = p\nif q < la\n    la = q\nif r < la\n    la = r\nlb = pp\nif qq < lb\n    lb = qq\nif rr < lb\n    lb = rr\nsa = 5 * p + 3 * q + 2 * r\nsb = 5 * pp + 3 * qq + 2 * rr\nea = 0\neb = 0\nif la >= 65 and m == 0 and sa >= 800\n    ea = 1\nif lb >= 65 and mm == 0 and sb >= 800\n    eb = 1\nwinner = 0\nif ea == 1 and eb == 0\n    winner = 1\nelse if eb == 1 and ea == 0\n    winner = 2\nelse if ea == 1 and eb == 1\n    if sa > sb or (sa == sb and la > lb) or (sa == sb and la == lb and r > rr)\n        winner = 1\n    else if sb > sa or (sa == sb and lb > la) or (sa == sb and lb == la and rr > r)\n        winner = 2\n    else\n        winner = 3\nsay la\nsay sa\nsay ea\nsay lb\nsay sb\nsay eb\nsay winner",
    "cases": [
      {
        "input": "90 80 80 0 90 90 90 1",
        "output": "80\n850\n1\n90\n900\n0\n1"
      },
      {
        "input": "80 80 80 0 80 80 80 0",
        "output": "80\n800\n1\n80\n800\n1\n3"
      },
      {
        "input": "64 100 100 0 100 100 100 0",
        "output": "64\n820\n0\n100\n1000\n1\n2"
      },
      {
        "input": "100 100 100 1 100 100 100 1",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "0 0 0 0 0 0 0 0",
        "output": "0\n0\n0\n0\n0\n0\n0"
      },
      {
        "input": "100 100 100 3 100 100 100 3",
        "output": "100\n1000\n0\n100\n1000\n0\n0"
      },
      {
        "input": "1 41 24 2 70 90 13 2",
        "output": "1\n176\n0\n13\n646\n0\n0"
      },
      {
        "input": "46 51 38 3 68 97 53 0",
        "output": "38\n459\n0\n53\n737\n0\n0"
      },
      {
        "input": "93 65 41 1 60 73 12 2",
        "output": "41\n742\n0\n12\n543\n0\n0"
      },
      {
        "input": "62 18 38 0 53 70 51 2",
        "output": "18\n440\n0\n51\n577\n0\n0"
      },
      {
        "input": "35 5 35 0 77 85 38 2",
        "output": "5\n260\n0\n38\n716\n0\n0"
      },
      {
        "input": "87 13 59 1 16 11 85 0",
        "output": "13\n592\n0\n11\n283\n0\n0"
      },
      {
        "input": "4 99 61 3 12 4 29 2",
        "output": "4\n439\n0\n4\n130\n0\n0"
      },
      {
        "input": "94 9 73 2 49 99 34 2",
        "output": "9\n643\n0\n34\n610\n0\n0"
      },
      {
        "input": "6 36 22 2 65 54 3 2",
        "output": "6\n182\n0\n3\n493\n0\n0"
      },
      {
        "input": "0 51 59 3 1 5 4 0",
        "output": "0\n271\n0\n1\n28\n0\n0"
      },
      {
        "input": "4 16 0 1 45 37 35 2",
        "output": "0\n68\n0\n35\n406\n0\n0"
      },
      {
        "input": "87 13 90 0 97 63 83 2",
        "output": "13\n654\n0\n63\n840\n0\n0"
      },
      {
        "input": "11 78 65 0 89 69 26 2",
        "output": "11\n419\n0\n26\n704\n0\n0"
      },
      {
        "input": "4 51 83 1 61 88 25 0",
        "output": "4\n339\n0\n25\n619\n0\n0"
      },
      {
        "input": "51 59 15 3 7 29 64 2",
        "output": "15\n462\n0\n7\n250\n0\n0"
      },
      {
        "input": "11 22 89 2 22 37 95 2",
        "output": "11\n299\n0\n22\n411\n0\n0"
      },
      {
        "input": "45 28 50 2 68 18 2 3",
        "output": "28\n409\n0\n2\n398\n0\n0"
      },
      {
        "input": "72 39 32 3 51 59 71 0",
        "output": "32\n541\n0\n51\n574\n0\n0"
      },
      {
        "input": "31 37 51 1 42 71 15 3",
        "output": "31\n368\n0\n15\n453\n0\n0"
      },
      {
        "input": "84 26 8 0 77 100 80 2",
        "output": "8\n514\n0\n77\n845\n0\n0"
      },
      {
        "input": "100 55 37 0 10 35 87 3",
        "output": "37\n739\n0\n10\n329\n0\n0"
      },
      {
        "input": "10 36 35 1 76 3 89 0",
        "output": "10\n228\n0\n3\n567\n0\n0"
      },
      {
        "input": "9 18 46 3 73 89 59 3",
        "output": "9\n191\n0\n59\n750\n0\n0"
      },
      {
        "input": "73 23 29 2 42 3 64 2",
        "output": "23\n492\n0\n3\n347\n0\n0"
      },
      {
        "input": "92 81 91 2 96 92 9 3",
        "output": "81\n885\n0\n9\n774\n0\n0"
      },
      {
        "input": "0 69 73 3 55 95 43 0",
        "output": "0\n353\n0\n43\n646\n0\n0"
      },
      {
        "input": "80 42 31 1 3 36 27 3",
        "output": "31\n588\n0\n3\n177\n0\n0"
      },
      {
        "input": "14 34 76 1 40 79 97 2",
        "output": "14\n324\n0\n40\n631\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "90 80 80 0 90 90 90",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-interval-union-1",
    "topic": "interval-union",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "自習室雙組預約",
      "en": "Study room bookings"
    },
    "description": {
      "zh": "兩個使用者在同一時間軸上安排自習室的使用。A從第 a 分鐘開始使用 b 分鐘，B從第 c 分鐘開始使用 d 分鐘。兩組使用都必須完整保留，不能移動起點；監控系統只需分析它們的時間關係，不必重新安排預約。\n\n區間採左閉右開，包含開始而不包含結束，因此一組在另一組開始時恰好結束不算重疊。重疊長度為共同使用時間；聯集長度為至少一組使用的總時間，重疊只算一次。若無重疊，系統還需 5 分鐘的整理空檔；間隔小於 5 時需發出整理時間不足旗標。若已重疊則該旗標固定0，重疊由第一項呈現。\n\nb,d 都大於0。兩組緊鄰時重疊0、間隔0；完全包含時重疊為較短長度。另判斷B是否完全在A內（允許端點相同）。時間以連續整數表示，不按60或1440取模，所有長度均非負。",
      "en": "A occupies [a,a+b), B [c,c+d). Analyze overlaps, union, gap and turnaround.\n\nIntervals are half-open. Union counts overlap once. If no overlap, turnaround requires gap ≥5; warn if shorter. On overlap warning is 0.\n\nDurations positive. Touching means overlap=gap=0. Containment includes equal endpoints. Do not wrap time."
    },
    "variables": {
      "zh": "a,c 為開始點，b,d 為長度；E,F 為結束點，O重疊、U聯集、G間隔，W警告，K包含旗標。",
      "en": "a,c starts;b,d durations;E,F ends; O overlap,U union,G gap,W warning,K containment."
    },
    "definition": {
      "zh": "E=a+b，F=c+d；O=max(0,min(E,F)−max(a,c))；U=b+d−O；G=max(0,max(a,c)−min(E,F))；W=1 當 O=0 且 G<5；K=1 當 a≤c 且 F≤E。",
      "en": "E=a+b,F=c+d; O=max(0,min(E,F)-max(a,c)),U=b+d-O,G=max(0,max(a,c)-min(E,F)); W=(O=0 and G<5),K=(a<=c and F<=E)."
    },
    "input": {
      "zh": "四個整數 a b c d；開始點0–10000，長度1–1000。",
      "en": "a b c d; starts 0..10000,durations1..1000."
    },
    "output": {
      "zh": "五行 O、U、G、W、K；前三項單位分鐘，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "outputFields": {
      "zh": "五行 O、U、G、W、K；前三項單位分鐘，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "sampleExplanation": {
      "zh": "範例一：兩區間重疊0、聯集35、空檔0，整理不足旗標1，B包含旗標0。",
      "en": "Example 1: Overlap, union, gap, warning, containment: 0, 35, 0, 1, 0."
    },
    "hint": {
      "zh": "先比較較晚開始及較早結束。",
      "en": "Compare later start and earlier end."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\ne = a + b\nf = c + d\nleft = a\nif c > left\n    left = c\nright = e\nif f < right\n    right = f\noverlap = right - left\ngap = left - right\nif overlap < 0\n    overlap = 0\nif gap < 0\n    gap = 0\nwarn = 0\nif overlap == 0 and gap < 5\n    warn = 1\ncontained = 0\nif a <= c and f <= e\n    contained = 1\nsay overlap\nsay b + d - overlap\nsay gap\nsay warn\nsay contained",
    "cases": [
      {
        "input": "10 20 30 15",
        "output": "0\n35\n0\n1\n0"
      },
      {
        "input": "10 20 15 5",
        "output": "5\n20\n0\n0\n1"
      },
      {
        "input": "10 20 10 20",
        "output": "20\n20\n0\n0\n1"
      },
      {
        "input": "0 1 5 1",
        "output": "0\n2\n4\n1\n0"
      },
      {
        "input": "0 1 6 1",
        "output": "0\n2\n5\n0\n0"
      },
      {
        "input": "0 1 0 1",
        "output": "1\n1\n0\n0\n1"
      },
      {
        "input": "10000 1000 10000 1000",
        "output": "1000\n1000\n0\n0\n1"
      },
      {
        "input": "4997 944 8323 954",
        "output": "0\n1898\n2382\n0\n0"
      },
      {
        "input": "6981 382 1504 264",
        "output": "0\n646\n5213\n0\n0"
      },
      {
        "input": "317 606 1909 387",
        "output": "0\n993\n986\n0\n0"
      },
      {
        "input": "2190 452 4549 941",
        "output": "0\n1393\n1907\n0\n0"
      },
      {
        "input": "4819 549 5361 149",
        "output": "7\n691\n0\n0\n0"
      },
      {
        "input": "5652 220 4813 4",
        "output": "0\n224\n835\n0\n0"
      },
      {
        "input": "9478 517 7626 400",
        "output": "0\n917\n1452\n0\n0"
      },
      {
        "input": "8588 932 6134 492",
        "output": "0\n1424\n1962\n0\n0"
      },
      {
        "input": "4373 805 6241 420",
        "output": "0\n1225\n1063\n0\n0"
      },
      {
        "input": "9963 125 3897 188",
        "output": "0\n313\n5878\n0\n0"
      },
      {
        "input": "274 479 9879 953",
        "output": "0\n1432\n9126\n0\n0"
      },
      {
        "input": "3789 655 9339 814",
        "output": "0\n1469\n4895\n0\n0"
      },
      {
        "input": "6960 66 5550 775",
        "output": "0\n841\n635\n0\n0"
      },
      {
        "input": "7470 723 7271 712",
        "output": "513\n922\n0\n0\n0"
      },
      {
        "input": "739 358 329 542",
        "output": "132\n768\n0\n0\n0"
      },
      {
        "input": "4879 567 7405 548",
        "output": "0\n1115\n1959\n0\n0"
      },
      {
        "input": "719 258 9886 294",
        "output": "0\n552\n8909\n0\n0"
      },
      {
        "input": "1735 700 1258 144",
        "output": "0\n844\n333\n0\n0"
      },
      {
        "input": "1036 88 3834 671",
        "output": "0\n759\n2710\n0\n0"
      },
      {
        "input": "5544 266 9258 902",
        "output": "0\n1168\n3448\n0\n0"
      },
      {
        "input": "909 151 2370 705",
        "output": "0\n856\n1310\n0\n0"
      },
      {
        "input": "9065 562 1279 436",
        "output": "0\n998\n7350\n0\n0"
      },
      {
        "input": "8048 919 7410 700",
        "output": "62\n1557\n0\n0\n0"
      },
      {
        "input": "3894 978 7397 364",
        "output": "0\n1342\n2525\n0\n0"
      },
      {
        "input": "1259 240 2851 96",
        "output": "0\n336\n1352\n0\n0"
      },
      {
        "input": "3097 27 3124 580",
        "output": "0\n607\n0\n1\n0"
      },
      {
        "input": "8729 673 434 501",
        "output": "0\n1174\n7794\n0\n0"
      },
      {
        "input": "1664 86 1489 710",
        "output": "86\n710\n0\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "10 20 30",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-interval-union-2",
    "topic": "interval-union",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "共享實驗儀器預約",
      "en": "Lab equipment booking"
    },
    "description": {
      "zh": "兩個使用者在同一時間軸上安排實驗儀器的使用。A從第 a 分鐘開始使用 b 分鐘，B從第 c 分鐘開始使用 d 分鐘。兩組使用都必須完整保留，不能移動起點；監控系統只需分析它們的時間關係，不必重新安排預約。\n\n區間採左閉右開，包含開始而不包含結束，因此一組在另一組開始時恰好結束不算重疊。重疊長度為共同使用時間；聯集長度為至少一組使用的總時間，重疊只算一次。若無重疊，系統還需 10 分鐘的整理空檔；間隔小於 10 時需發出整理時間不足旗標。若已重疊則該旗標固定0，重疊由第一項呈現。\n\nb,d 都大於0。兩組緊鄰時重疊0、間隔0；完全包含時重疊為較短長度。另判斷B是否完全在A內（允許端點相同）。時間以連續整數表示，不按60或1440取模，所有長度均非負。",
      "en": "A occupies [a,a+b), B [c,c+d). Analyze overlaps, union, gap and turnaround.\n\nIntervals are half-open. Union counts overlap once. If no overlap, turnaround requires gap ≥10; warn if shorter. On overlap warning is 0.\n\nDurations positive. Touching means overlap=gap=0. Containment includes equal endpoints. Do not wrap time."
    },
    "variables": {
      "zh": "a,c 為開始點，b,d 為長度；E,F 為結束點，O重疊、U聯集、G間隔，W警告，K包含旗標。",
      "en": "a,c starts;b,d durations;E,F ends; O overlap,U union,G gap,W warning,K containment."
    },
    "definition": {
      "zh": "E=a+b，F=c+d；O=max(0,min(E,F)−max(a,c))；U=b+d−O；G=max(0,max(a,c)−min(E,F))；W=1 當 O=0 且 G<10；K=1 當 a≤c 且 F≤E。",
      "en": "E=a+b,F=c+d; O=max(0,min(E,F)-max(a,c)),U=b+d-O,G=max(0,max(a,c)-min(E,F)); W=(O=0 and G<10),K=(a<=c and F<=E)."
    },
    "input": {
      "zh": "四個整數 a b c d；開始點0–10000，長度1–1000。",
      "en": "a b c d; starts 0..10000,durations1..1000."
    },
    "output": {
      "zh": "五行 O、U、G、W、K；前三項單位分鐘，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "outputFields": {
      "zh": "五行 O、U、G、W、K；前三項單位分鐘，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "sampleExplanation": {
      "zh": "範例一：兩區間重疊0、聯集35、空檔0，整理不足旗標1，B包含旗標0。",
      "en": "Example 1: Overlap, union, gap, warning, containment: 0, 35, 0, 1, 0."
    },
    "hint": {
      "zh": "先比較較晚開始及較早結束。",
      "en": "Compare later start and earlier end."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\ne = a + b\nf = c + d\nleft = a\nif c > left\n    left = c\nright = e\nif f < right\n    right = f\noverlap = right - left\ngap = left - right\nif overlap < 0\n    overlap = 0\nif gap < 0\n    gap = 0\nwarn = 0\nif overlap == 0 and gap < 10\n    warn = 1\ncontained = 0\nif a <= c and f <= e\n    contained = 1\nsay overlap\nsay b + d - overlap\nsay gap\nsay warn\nsay contained",
    "cases": [
      {
        "input": "10 20 30 15",
        "output": "0\n35\n0\n1\n0"
      },
      {
        "input": "10 20 15 5",
        "output": "5\n20\n0\n0\n1"
      },
      {
        "input": "10 20 10 20",
        "output": "20\n20\n0\n0\n1"
      },
      {
        "input": "0 1 10 1",
        "output": "0\n2\n9\n1\n0"
      },
      {
        "input": "0 1 11 1",
        "output": "0\n2\n10\n0\n0"
      },
      {
        "input": "0 1 0 1",
        "output": "1\n1\n0\n0\n1"
      },
      {
        "input": "10000 1000 10000 1000",
        "output": "1000\n1000\n0\n0\n1"
      },
      {
        "input": "715 148 252 139",
        "output": "0\n287\n324\n0\n0"
      },
      {
        "input": "2772 785 6384 888",
        "output": "0\n1673\n2827\n0\n0"
      },
      {
        "input": "4852 936 3624 386",
        "output": "0\n1322\n842\n0\n0"
      },
      {
        "input": "9724 397 6107 364",
        "output": "0\n761\n3253\n0\n0"
      },
      {
        "input": "2482 461 475 234",
        "output": "0\n695\n1773\n0\n0"
      },
      {
        "input": "4611 890 196 432",
        "output": "0\n1322\n3983\n0\n0"
      },
      {
        "input": "819 722 5847 115",
        "output": "0\n837\n4306\n0\n0"
      },
      {
        "input": "3891 817 2155 974",
        "output": "0\n1791\n762\n0\n0"
      },
      {
        "input": "9691 393 4290 949",
        "output": "0\n1342\n4452\n0\n0"
      },
      {
        "input": "5149 520 7754 404",
        "output": "0\n924\n2085\n0\n0"
      },
      {
        "input": "7175 177 5399 472",
        "output": "0\n649\n1304\n0\n0"
      },
      {
        "input": "5066 392 3544 420",
        "output": "0\n812\n1102\n0\n0"
      },
      {
        "input": "8906 58 3072 84",
        "output": "0\n142\n5750\n0\n0"
      },
      {
        "input": "2137 586 961 261",
        "output": "0\n847\n915\n0\n0"
      },
      {
        "input": "6267 460 7905 761",
        "output": "0\n1221\n1178\n0\n0"
      },
      {
        "input": "422 636 1847 526",
        "output": "0\n1162\n789\n0\n0"
      },
      {
        "input": "9176 998 1165 975",
        "output": "0\n1973\n7036\n0\n0"
      },
      {
        "input": "8052 623 8340 945",
        "output": "335\n1233\n0\n0\n0"
      },
      {
        "input": "5758 578 8669 542",
        "output": "0\n1120\n2333\n0\n0"
      },
      {
        "input": "2462 787 4194 68",
        "output": "0\n855\n945\n0\n0"
      },
      {
        "input": "4309 943 8234 558",
        "output": "0\n1501\n2982\n0\n0"
      },
      {
        "input": "5760 489 9530 249",
        "output": "0\n738\n3281\n0\n0"
      },
      {
        "input": "4291 925 9495 615",
        "output": "0\n1540\n4279\n0\n0"
      },
      {
        "input": "8062 55 92 566",
        "output": "0\n621\n7404\n0\n0"
      },
      {
        "input": "5312 68 7153 809",
        "output": "0\n877\n1773\n0\n0"
      },
      {
        "input": "3102 814 7800 957",
        "output": "0\n1771\n3884\n0\n0"
      },
      {
        "input": "4994 675 5499 756",
        "output": "170\n1261\n0\n0\n0"
      },
      {
        "input": "4134 311 397 428",
        "output": "0\n739\n3309\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "10 20 30",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-interval-union-3",
    "topic": "interval-union",
    "category": "conditions",
    "level": 3,
    "title": {
      "zh": "展覽場地人流監測",
      "en": "Exhibition occupancy"
    },
    "description": {
      "zh": "兩個使用者在同一時間軸上安排展覽區的使用。A從第 a 分鐘開始使用 b 分鐘，B從第 c 分鐘開始使用 d 分鐘。兩組使用都必須完整保留，不能移動起點；監控系統只需分析它們的時間關係，不必重新安排預約。\n\n區間採左閉右開，包含開始而不包含結束，因此一組在另一組開始時恰好結束不算重疊。重疊長度為共同使用時間；聯集長度為至少一組使用的總時間，重疊只算一次。若無重疊，系統還需 15 分鐘的整理空檔；間隔小於 15 時需發出整理時間不足旗標。若已重疊則該旗標固定0，重疊由第一項呈現。\n\nb,d 都大於0。兩組緊鄰時重疊0、間隔0；完全包含時重疊為較短長度。另判斷B是否完全在A內（允許端點相同）。時間以連續整數表示，不按60或1440取模，所有長度均非負。",
      "en": "A occupies [a,a+b), B [c,c+d). Analyze overlaps, union, gap and turnaround.\n\nIntervals are half-open. Union counts overlap once. If no overlap, turnaround requires gap ≥15; warn if shorter. On overlap warning is 0.\n\nDurations positive. Touching means overlap=gap=0. Containment includes equal endpoints. Do not wrap time."
    },
    "variables": {
      "zh": "a,c 為開始點，b,d 為長度；E,F 為結束點，O重疊、U聯集、G間隔，W警告，K包含旗標。",
      "en": "a,c starts;b,d durations;E,F ends; O overlap,U union,G gap,W warning,K containment."
    },
    "definition": {
      "zh": "E=a+b，F=c+d；O=max(0,min(E,F)−max(a,c))；U=b+d−O；G=max(0,max(a,c)−min(E,F))；W=1 當 O=0 且 G<15；K=1 當 a≤c 且 F≤E。",
      "en": "E=a+b,F=c+d; O=max(0,min(E,F)-max(a,c)),U=b+d-O,G=max(0,max(a,c)-min(E,F)); W=(O=0 and G<15),K=(a<=c and F<=E)."
    },
    "input": {
      "zh": "四個整數 a b c d；開始點0–10000，長度1–1000。",
      "en": "a b c d; starts 0..10000,durations1..1000."
    },
    "output": {
      "zh": "五行 O、U、G、W、K；前三項單位分鐘，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "outputFields": {
      "zh": "五行 O、U、G、W、K；前三項單位分鐘，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "sampleExplanation": {
      "zh": "範例一：兩區間重疊0、聯集35、空檔0，整理不足旗標1，B包含旗標0。",
      "en": "Example 1: Overlap, union, gap, warning, containment: 0, 35, 0, 1, 0."
    },
    "hint": {
      "zh": "先比較較晚開始及較早結束。",
      "en": "Compare later start and earlier end."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\ne = a + b\nf = c + d\nleft = a\nif c > left\n    left = c\nright = e\nif f < right\n    right = f\noverlap = right - left\ngap = left - right\nif overlap < 0\n    overlap = 0\nif gap < 0\n    gap = 0\nwarn = 0\nif overlap == 0 and gap < 15\n    warn = 1\ncontained = 0\nif a <= c and f <= e\n    contained = 1\nsay overlap\nsay b + d - overlap\nsay gap\nsay warn\nsay contained",
    "cases": [
      {
        "input": "10 20 30 15",
        "output": "0\n35\n0\n1\n0"
      },
      {
        "input": "10 20 15 5",
        "output": "5\n20\n0\n0\n1"
      },
      {
        "input": "10 20 10 20",
        "output": "20\n20\n0\n0\n1"
      },
      {
        "input": "0 1 15 1",
        "output": "0\n2\n14\n1\n0"
      },
      {
        "input": "0 1 16 1",
        "output": "0\n2\n15\n0\n0"
      },
      {
        "input": "0 1 0 1",
        "output": "1\n1\n0\n0\n1"
      },
      {
        "input": "10000 1000 10000 1000",
        "output": "1000\n1000\n0\n0\n1"
      },
      {
        "input": "506 236 833 320",
        "output": "0\n556\n91\n0\n0"
      },
      {
        "input": "6405 272 2254 853",
        "output": "0\n1125\n3298\n0\n0"
      },
      {
        "input": "1146 542 4088 781",
        "output": "0\n1323\n2400\n0\n0"
      },
      {
        "input": "1143 410 6433 174",
        "output": "0\n584\n4880\n0\n0"
      },
      {
        "input": "1198 913 3497 795",
        "output": "0\n1708\n1386\n0\n0"
      },
      {
        "input": "1681 109 6955 81",
        "output": "0\n190\n5165\n0\n0"
      },
      {
        "input": "1842 604 4080 203",
        "output": "0\n807\n1634\n0\n0"
      },
      {
        "input": "8762 378 45 148",
        "output": "0\n526\n8569\n0\n0"
      },
      {
        "input": "4109 833 5183 355",
        "output": "0\n1188\n241\n0\n0"
      },
      {
        "input": "3679 119 3273 153",
        "output": "0\n272\n253\n0\n0"
      },
      {
        "input": "8885 767 5750 940",
        "output": "0\n1707\n2195\n0\n0"
      },
      {
        "input": "459 589 3803 310",
        "output": "0\n899\n2755\n0\n0"
      },
      {
        "input": "268 838 9802 598",
        "output": "0\n1436\n8696\n0\n0"
      },
      {
        "input": "6009 253 3330 445",
        "output": "0\n698\n2234\n0\n0"
      },
      {
        "input": "9063 670 6576 329",
        "output": "0\n999\n2158\n0\n0"
      },
      {
        "input": "2553 525 9968 29",
        "output": "0\n554\n6890\n0\n0"
      },
      {
        "input": "4221 622 7333 829",
        "output": "0\n1451\n2490\n0\n0"
      },
      {
        "input": "3571 510 6809 285",
        "output": "0\n795\n2728\n0\n0"
      },
      {
        "input": "6589 792 9131 482",
        "output": "0\n1274\n1750\n0\n0"
      },
      {
        "input": "4329 168 5154 303",
        "output": "0\n471\n657\n0\n0"
      },
      {
        "input": "2914 139 1876 632",
        "output": "0\n771\n406\n0\n0"
      },
      {
        "input": "1454 420 2235 801",
        "output": "0\n1221\n361\n0\n0"
      },
      {
        "input": "5372 423 2357 295",
        "output": "0\n718\n2720\n0\n0"
      },
      {
        "input": "3710 760 5924 397",
        "output": "0\n1157\n1454\n0\n0"
      },
      {
        "input": "4750 915 7234 231",
        "output": "0\n1146\n1569\n0\n0"
      },
      {
        "input": "6290 573 4869 225",
        "output": "0\n798\n1196\n0\n0"
      },
      {
        "input": "6992 57 9470 160",
        "output": "0\n217\n2421\n0\n0"
      },
      {
        "input": "9684 195 7907 575",
        "output": "0\n770\n1202\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "10 20 30",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-interval-union-4",
    "topic": "interval-union",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "無線電頻道占用",
      "en": "Radio channel occupancy"
    },
    "description": {
      "zh": "兩個使用者在同一時間軸上安排無線電頻道的使用。A從第 a 秒開始使用 b 秒，B從第 c 秒開始使用 d 秒。兩組使用都必須完整保留，不能移動起點；監控系統只需分析它們的時間關係，不必重新安排預約。\n\n區間採左閉右開，包含開始而不包含結束，因此一組在另一組開始時恰好結束不算重疊。重疊長度為共同使用時間；聯集長度為至少一組使用的總時間，重疊只算一次。若無重疊，系統還需 3 秒的整理空檔；間隔小於 3 時需發出整理時間不足旗標。若已重疊則該旗標固定0，重疊由第一項呈現。\n\nb,d 都大於0。兩組緊鄰時重疊0、間隔0；完全包含時重疊為較短長度。另判斷B是否完全在A內（允許端點相同）。時間以連續整數表示，不按60或1440取模，所有長度均非負。",
      "en": "A occupies [a,a+b), B [c,c+d). Analyze overlaps, union, gap and turnaround.\n\nIntervals are half-open. Union counts overlap once. If no overlap, turnaround requires gap ≥3; warn if shorter. On overlap warning is 0.\n\nDurations positive. Touching means overlap=gap=0. Containment includes equal endpoints. Do not wrap time."
    },
    "variables": {
      "zh": "a,c 為開始點，b,d 為長度；E,F 為結束點，O重疊、U聯集、G間隔，W警告，K包含旗標。",
      "en": "a,c starts;b,d durations;E,F ends; O overlap,U union,G gap,W warning,K containment."
    },
    "definition": {
      "zh": "E=a+b，F=c+d；O=max(0,min(E,F)−max(a,c))；U=b+d−O；G=max(0,max(a,c)−min(E,F))；W=1 當 O=0 且 G<3；K=1 當 a≤c 且 F≤E。",
      "en": "E=a+b,F=c+d; O=max(0,min(E,F)-max(a,c)),U=b+d-O,G=max(0,max(a,c)-min(E,F)); W=(O=0 and G<3),K=(a<=c and F<=E)."
    },
    "input": {
      "zh": "四個整數 a b c d；開始點0–10000，長度1–1000。",
      "en": "a b c d; starts 0..10000,durations1..1000."
    },
    "output": {
      "zh": "五行 O、U、G、W、K；前三項單位秒，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "outputFields": {
      "zh": "五行 O、U、G、W、K；前三項單位秒，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "sampleExplanation": {
      "zh": "範例一：兩區間重疊0、聯集35、空檔0，整理不足旗標1，B包含旗標0。",
      "en": "Example 1: Overlap, union, gap, warning, containment: 0, 35, 0, 1, 0."
    },
    "hint": {
      "zh": "先比較較晚開始及較早結束。",
      "en": "Compare later start and earlier end."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\ne = a + b\nf = c + d\nleft = a\nif c > left\n    left = c\nright = e\nif f < right\n    right = f\noverlap = right - left\ngap = left - right\nif overlap < 0\n    overlap = 0\nif gap < 0\n    gap = 0\nwarn = 0\nif overlap == 0 and gap < 3\n    warn = 1\ncontained = 0\nif a <= c and f <= e\n    contained = 1\nsay overlap\nsay b + d - overlap\nsay gap\nsay warn\nsay contained",
    "cases": [
      {
        "input": "10 20 30 15",
        "output": "0\n35\n0\n1\n0"
      },
      {
        "input": "10 20 15 5",
        "output": "5\n20\n0\n0\n1"
      },
      {
        "input": "10 20 10 20",
        "output": "20\n20\n0\n0\n1"
      },
      {
        "input": "0 1 3 1",
        "output": "0\n2\n2\n1\n0"
      },
      {
        "input": "0 1 4 1",
        "output": "0\n2\n3\n0\n0"
      },
      {
        "input": "0 1 0 1",
        "output": "1\n1\n0\n0\n1"
      },
      {
        "input": "10000 1000 10000 1000",
        "output": "1000\n1000\n0\n0\n1"
      },
      {
        "input": "940 888 501 850",
        "output": "411\n1327\n0\n0\n0"
      },
      {
        "input": "837 163 4603 957",
        "output": "0\n1120\n3603\n0\n0"
      },
      {
        "input": "823 152 304 621",
        "output": "102\n671\n0\n0\n0"
      },
      {
        "input": "9045 779 9230 381",
        "output": "381\n779\n0\n0\n1"
      },
      {
        "input": "1015 369 7654 369",
        "output": "0\n738\n6270\n0\n0"
      },
      {
        "input": "6268 380 1701 5",
        "output": "0\n385\n4562\n0\n0"
      },
      {
        "input": "7546 738 2598 86",
        "output": "0\n824\n4862\n0\n0"
      },
      {
        "input": "9906 623 2879 999",
        "output": "0\n1622\n6028\n0\n0"
      },
      {
        "input": "6491 797 3742 388",
        "output": "0\n1185\n2361\n0\n0"
      },
      {
        "input": "4590 34 4690 129",
        "output": "0\n163\n66\n0\n0"
      },
      {
        "input": "6963 177 9887 403",
        "output": "0\n580\n2747\n0\n0"
      },
      {
        "input": "1820 182 3516 341",
        "output": "0\n523\n1514\n0\n0"
      },
      {
        "input": "5295 494 9719 451",
        "output": "0\n945\n3930\n0\n0"
      },
      {
        "input": "4318 83 2719 65",
        "output": "0\n148\n1534\n0\n0"
      },
      {
        "input": "3815 475 3857 868",
        "output": "433\n910\n0\n0\n0"
      },
      {
        "input": "370 90 904 463",
        "output": "0\n553\n444\n0\n0"
      },
      {
        "input": "8667 706 6942 54",
        "output": "0\n760\n1671\n0\n0"
      },
      {
        "input": "3980 177 6839 21",
        "output": "0\n198\n2682\n0\n0"
      },
      {
        "input": "5601 770 6703 17",
        "output": "0\n787\n332\n0\n0"
      },
      {
        "input": "7294 257 3504 301",
        "output": "0\n558\n3489\n0\n0"
      },
      {
        "input": "5741 147 1838 573",
        "output": "0\n720\n3330\n0\n0"
      },
      {
        "input": "4397 699 4505 334",
        "output": "334\n699\n0\n0\n1"
      },
      {
        "input": "5008 645 1329 906",
        "output": "0\n1551\n2773\n0\n0"
      },
      {
        "input": "9527 141 6209 519",
        "output": "0\n660\n2799\n0\n0"
      },
      {
        "input": "1366 311 4879 56",
        "output": "0\n367\n3202\n0\n0"
      },
      {
        "input": "5576 736 3173 962",
        "output": "0\n1698\n1441\n0\n0"
      },
      {
        "input": "1114 451 1399 631",
        "output": "166\n916\n0\n0\n0"
      },
      {
        "input": "9333 412 2852 949",
        "output": "0\n1361\n5532\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "10 20 30",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-interval-union-5",
    "topic": "interval-union",
    "category": "conditions",
    "level": 4,
    "title": {
      "zh": "線上遊戲限時活動重疊",
      "en": "Online game event overlap"
    },
    "description": {
      "zh": "兩個使用者在同一時間軸上安排同一遊戲伺服器上的限時活動。A從第 a 秒開始使用 b 秒，B從第 c 秒開始使用 d 秒。兩組使用都必須完整保留，不能移動起點；監控系統只需分析它們的時間關係，不必重新安排預約。\n\n區間採左閉右開，包含開始而不包含結束，因此一組在另一組開始時恰好結束不算重疊。重疊長度為共同使用時間；聯集長度為至少一組使用的總時間，重疊只算一次。若無重疊，系統還需 8 秒的整理空檔；間隔小於 8 時需發出整理時間不足旗標。若已重疊則該旗標固定0，重疊由第一項呈現。\n\nb,d 都大於0。兩組緊鄰時重疊0、間隔0；完全包含時重疊為較短長度。另判斷B是否完全在A內（允許端點相同）。時間以連續整數表示，不按60或1440取模，所有長度均非負。",
      "en": "A occupies [a,a+b), B [c,c+d). Analyze overlaps, union, gap and turnaround.\n\nIntervals are half-open. Union counts overlap once. If no overlap, turnaround requires gap ≥8; warn if shorter. On overlap warning is 0.\n\nDurations positive. Touching means overlap=gap=0. Containment includes equal endpoints. Do not wrap time."
    },
    "variables": {
      "zh": "a,c 為開始點，b,d 為長度；E,F 為結束點，O重疊、U聯集、G間隔，W警告，K包含旗標。",
      "en": "a,c starts;b,d durations;E,F ends; O overlap,U union,G gap,W warning,K containment."
    },
    "definition": {
      "zh": "E=a+b，F=c+d；O=max(0,min(E,F)−max(a,c))；U=b+d−O；G=max(0,max(a,c)−min(E,F))；W=1 當 O=0 且 G<8；K=1 當 a≤c 且 F≤E。",
      "en": "E=a+b,F=c+d; O=max(0,min(E,F)-max(a,c)),U=b+d-O,G=max(0,max(a,c)-min(E,F)); W=(O=0 and G<8),K=(a<=c and F<=E)."
    },
    "input": {
      "zh": "四個整數 a b c d；開始點0–10000，長度1–1000。",
      "en": "a b c d; starts 0..10000,durations1..1000."
    },
    "output": {
      "zh": "五行 O、U、G、W、K；前三項單位秒，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "outputFields": {
      "zh": "五行 O、U、G、W、K；前三項單位秒，後兩項0或1。",
      "en": "Five lines O,U,G,W,K; flags 0/1."
    },
    "sampleExplanation": {
      "zh": "範例一：兩區間重疊0、聯集35、空檔0，整理不足旗標1，B包含旗標0。",
      "en": "Example 1: Overlap, union, gap, warning, containment: 0, 35, 0, 1, 0."
    },
    "hint": {
      "zh": "先比較較晚開始及較早結束。",
      "en": "Compare later start and earlier end."
    },
    "starter": "# Your code\n",
    "solution": "read a:Int\nread b:Int\nread c:Int\nread d:Int\ne = a + b\nf = c + d\nleft = a\nif c > left\n    left = c\nright = e\nif f < right\n    right = f\noverlap = right - left\ngap = left - right\nif overlap < 0\n    overlap = 0\nif gap < 0\n    gap = 0\nwarn = 0\nif overlap == 0 and gap < 8\n    warn = 1\ncontained = 0\nif a <= c and f <= e\n    contained = 1\nsay overlap\nsay b + d - overlap\nsay gap\nsay warn\nsay contained",
    "cases": [
      {
        "input": "10 20 30 15",
        "output": "0\n35\n0\n1\n0"
      },
      {
        "input": "10 20 15 5",
        "output": "5\n20\n0\n0\n1"
      },
      {
        "input": "10 20 10 20",
        "output": "20\n20\n0\n0\n1"
      },
      {
        "input": "0 1 8 1",
        "output": "0\n2\n7\n1\n0"
      },
      {
        "input": "0 1 9 1",
        "output": "0\n2\n8\n0\n0"
      },
      {
        "input": "0 1 0 1",
        "output": "1\n1\n0\n0\n1"
      },
      {
        "input": "10000 1000 10000 1000",
        "output": "1000\n1000\n0\n0\n1"
      },
      {
        "input": "6383 392 778 15",
        "output": "0\n407\n5590\n0\n0"
      },
      {
        "input": "2377 186 1419 146",
        "output": "0\n332\n812\n0\n0"
      },
      {
        "input": "3979 222 1536 528",
        "output": "0\n750\n1915\n0\n0"
      },
      {
        "input": "8889 8 4108 735",
        "output": "0\n743\n4046\n0\n0"
      },
      {
        "input": "981 869 4078 354",
        "output": "0\n1223\n2228\n0\n0"
      },
      {
        "input": "172 15 2524 118",
        "output": "0\n133\n2337\n0\n0"
      },
      {
        "input": "2607 908 753 125",
        "output": "0\n1033\n1729\n0\n0"
      },
      {
        "input": "9332 96 3074 557",
        "output": "0\n653\n5701\n0\n0"
      },
      {
        "input": "2669 285 7201 377",
        "output": "0\n662\n4247\n0\n0"
      },
      {
        "input": "2819 153 4527 110",
        "output": "0\n263\n1555\n0\n0"
      },
      {
        "input": "1694 215 2661 206",
        "output": "0\n421\n752\n0\n0"
      },
      {
        "input": "887 827 7779 559",
        "output": "0\n1386\n6065\n0\n0"
      },
      {
        "input": "5322 842 495 796",
        "output": "0\n1638\n4031\n0\n0"
      },
      {
        "input": "3862 966 424 714",
        "output": "0\n1680\n2724\n0\n0"
      },
      {
        "input": "6212 997 1051 172",
        "output": "0\n1169\n4989\n0\n0"
      },
      {
        "input": "4067 307 1234 709",
        "output": "0\n1016\n2124\n0\n0"
      },
      {
        "input": "5923 90 3513 228",
        "output": "0\n318\n2182\n0\n0"
      },
      {
        "input": "41 152 1600 458",
        "output": "0\n610\n1407\n0\n0"
      },
      {
        "input": "9379 800 7942 125",
        "output": "0\n925\n1312\n0\n0"
      },
      {
        "input": "6565 990 9329 455",
        "output": "0\n1445\n1774\n0\n0"
      },
      {
        "input": "6995 471 1830 415",
        "output": "0\n886\n4750\n0\n0"
      },
      {
        "input": "6961 702 9111 598",
        "output": "0\n1300\n1448\n0\n0"
      },
      {
        "input": "3861 823 4707 938",
        "output": "0\n1761\n23\n0\n0"
      },
      {
        "input": "9998 86 4412 6",
        "output": "0\n92\n5580\n0\n0"
      },
      {
        "input": "8883 63 477 238",
        "output": "0\n301\n8168\n0\n0"
      },
      {
        "input": "3667 951 1573 478",
        "output": "0\n1429\n1616\n0\n0"
      },
      {
        "input": "826 537 6740 475",
        "output": "0\n1012\n5377\n0\n0"
      },
      {
        "input": "8952 441 6420 552",
        "output": "0\n993\n1980\n0\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "10 20 30",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "condition"
    ],
    "batch": 20261209
  },
  {
    "id": "case-hysteresis-control-1",
    "topic": "hysteresis-control",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "魚缸水位警報",
      "en": "Aquarium water-level alert"
    },
    "description": {
      "zh": "控制器每分鐘讀取一次水位，用來控制高水位警報裝置。為避免門檻附近的小幅波動造成頻繁切換，採用兩個門檻的遲滯機制。裝置初始關閉，控制器每次只使用當下讀值與上一分鐘的狀態，不預測未來，也不平滑讀值。\n\n關閉時若讀值至少60，立刻開啟；開啟時若讀值不大於20，立刻關閉。介於兩門檻之間時保持上一狀態。當分鐘的運作時間與能耗以更新後狀態計算，開啟一分鐘消耗4單位。統計開啟分鐘、狀態切換次數、最長連續開啟區段、首次開啟分鐘、最終狀態及能耗。\n\n讀值剛好等於門檻也觸發對應動作。重複達高門檻但已開啟不算切換；開啟後關閉即中斷連續區段。若從未開啟，首次開啟為−1，最長段和能耗為0。初始關閉不計一次切換。",
      "en": "Device starts off. Each minute read one value and update state using hysteresis thresholds.\n\nTurn on at >=60, off at <=20, otherwise retain. Count on minutes, transitions, longest on streak, first on, final state, energy at 4/minute.\n\nThreshold equality triggers. Repeated state is not a transition. Never-on first=-1 and streak/energy=0."
    },
    "variables": {
      "zh": "n 為分鐘數；a_i 第i分鐘讀值；s_i∈{0,1} 為更新後狀態，s_0=0。A開啟數、C切換數、B最長段、F首次、E能耗。",
      "en": "n minutes;a_i reading;s_i state, s_0=0; A on,C transitions,B longest,F first,E energy."
    },
    "definition": {
      "zh": "s_i=1 若 s_(i−1)=0 且 a_i≥60；s_i=0 若 s_(i−1)=1 且 a_i≤20；其餘沿用 s_(i−1)。A=Σs_i，C=Σ[s_i≠s_(i−1)]，E=4A。",
      "en": "s_i switches to 1 at upper threshold, 0 at lower; otherwise retains. A=sum(s_i), C=sum(state changes),E=4A."
    },
    "input": {
      "zh": "n 後接 n 個整數讀值；1≤n≤200，0≤a_i≤100。",
      "en": "n then n readings; n 1..200, values0..100."
    },
    "output": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "outputFields": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "sampleExplanation": {
      "zh": "範例一：依序更新裝置後，開啟3分鐘、切換4次，最長2分鐘，能耗12。",
      "en": "Example 1: On minutes 3, transitions 4, energy 12."
    },
    "hint": {
      "zh": "以單一變數保存上一狀態，切換後再累計。",
      "en": "Save previous state, then count."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstate = 0\ncount = 0\nchanges = 0\ncurrent = 0\nlongest = 0\nfirst = -1\nfor i in 1..n\n    read x:Int\n    old = state\n    if state == 0 and x >= 60\n        state = 1\n    else if state == 1 and x <= 20\n        state = 0\n    if old != state\n        changes += 1\n    if state == 1\n        count += 1\n        current += 1\n        if first == -1\n            first = i\n        if current > longest\n            longest = current\n    else\n        current = 0\nsay count\nsay changes\nsay longest\nsay first\nsay state\nsay count * 4",
    "cases": [
      {
        "input": "6 60 59 20 21 60 20",
        "output": "3\n4\n2\n1\n0\n12"
      },
      {
        "input": "1 20",
        "output": "0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 60",
        "output": "1\n1\n1\n1\n1\n4"
      },
      {
        "input": "200 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60 60",
        "output": "200\n1\n200\n1\n1\n800"
      },
      {
        "input": "26 5 36 95 93 32 10 10 20 14 6 61 18 87 38 95 13 65 57 80 62 100 47 46 30 38 42",
        "output": "17\n7\n10\n3\n1\n68"
      },
      {
        "input": "145 17 50 50 16 86 14 52 15 2 2 3 9 40 0 53 6 22 41 99 93 95 75 38 62 100 15 59 35 79 27 3 71 18 54 88 98 72 78 34 98 56 95 29 38 41 85 36 55 73 9 13 15 3 96 32 67 95 12 73 63 96 3 54 39 42 54 26 9 67 96 60 15 19 16 28 7 5 18 68 31 3 40 98 46 47 85 38 43 84 59 1 94 56 37 98 71 62 20 6 69 55 48 77 44 47 32 17 82 56 56 99 8 82 56 73 98 39 79 27 45 82 42 6 56 90 23 79 95 94 97 78 27 22 62 45 60 80 23 73 14 89 65 25 94 11",
        "output": "92\n32\n15\n5\n0\n368"
      },
      {
        "input": "25 82 7 3 65 71 13 85 99 35 64 89 53 91 68 64 15 21 51 70 31 2 25 18 12 39",
        "output": "14\n8\n9\n1\n0\n56"
      },
      {
        "input": "163 31 20 75 63 11 10 71 23 48 86 43 0 78 91 90 98 92 29 63 7 48 3 23 36 92 8 87 19 67 65 32 97 86 11 31 18 38 34 28 33 12 59 90 47 13 27 39 4 1 83 75 76 38 67 93 100 98 15 23 9 91 70 42 3 1 32 9 28 84 30 37 42 26 43 65 98 29 39 28 24 64 32 28 82 56 86 64 85 97 24 39 57 39 66 6 85 80 98 74 3 64 57 13 73 22 83 10 92 41 13 65 54 90 24 96 92 66 55 66 53 95 68 40 33 54 22 48 62 81 34 31 99 17 52 84 77 49 65 58 65 46 54 23 73 33 8 74 5 48 21 74 90 17 49 34 0 42 35 48 9 22 62 24",
        "output": "109\n37\n26\n3\n1\n436"
      },
      {
        "input": "27 18 62 84 25 44 40 37 64 26 7 42 23 20 48 98 82 16 48 54 9 90 26 14 17 89 52 54",
        "output": "15\n7\n8\n2\n1\n60"
      },
      {
        "input": "4 63 33 44 33",
        "output": "4\n1\n4\n1\n1\n16"
      },
      {
        "input": "16 88 81 24 62 28 60 21 27 59 33 27 16 16 57 32 22",
        "output": "11\n2\n11\n1\n0\n44"
      },
      {
        "input": "34 1 42 33 19 72 53 75 47 88 49 34 94 18 34 31 50 48 90 57 100 38 76 96 23 70 87 49 93 81 2 28 89 33 52",
        "output": "23\n5\n12\n5\n1\n92"
      },
      {
        "input": "73 10 85 58 42 26 29 85 9 16 19 79 42 21 88 67 88 90 72 53 37 61 95 70 93 83 29 93 50 33 71 13 79 35 31 95 20 43 35 75 21 74 67 62 95 91 8 22 24 4 62 87 50 59 27 12 86 81 27 63 10 95 69 41 66 99 78 13 30 80 21 80 60 48",
        "output": "57\n15\n20\n2\n1\n228"
      },
      {
        "input": "89 40 21 15 39 49 32 91 89 14 12 41 33 37 19 13 17 0 82 46 88 52 81 71 72 79 47 58 76 22 62 42 63 7 74 37 31 63 85 81 34 54 76 78 66 34 35 0 98 60 54 56 6 0 80 68 75 35 53 30 57 12 28 66 49 11 36 97 42 99 66 40 66 44 73 61 30 61 28 85 5 39 43 74 21 65 24 81 20 33",
        "output": "61\n16\n15\n7\n0\n244"
      },
      {
        "input": "126 91 72 17 7 32 63 48 18 13 53 20 49 17 49 100 16 30 15 58 60 22 16 70 13 36 49 43 65 51 47 34 81 60 23 83 3 77 26 57 59 87 72 12 29 15 41 51 7 54 59 30 31 65 66 57 42 68 20 58 74 92 77 71 45 10 54 38 84 38 12 31 38 10 2 84 1 93 85 15 8 35 80 68 5 85 3 34 37 83 88 47 23 68 33 1 66 41 95 74 57 68 24 13 56 60 83 63 60 73 20 21 81 22 51 22 7 71 45 95 45 64 13 88 79 8 25",
        "output": "69\n40\n8\n1\n0\n276"
      },
      {
        "input": "114 13 79 32 56 92 36 17 87 35 2 67 14 5 45 85 86 53 86 28 22 1 15 36 72 34 3 83 73 31 1 55 5 29 3 23 33 18 8 93 96 49 84 14 9 49 54 94 19 34 47 27 79 19 13 65 56 7 63 97 7 56 0 20 70 44 15 87 11 9 71 76 17 80 38 12 57 95 5 75 48 21 50 27 60 33 93 65 80 91 99 70 44 50 19 3 93 61 60 21 89 1 26 55 93 47 90 64 70 67 63 21 84 88 85",
        "output": "68\n37\n15\n2\n1\n272"
      },
      {
        "input": "188 21 94 79 14 29 50 43 44 34 0 32 84 17 73 19 85 25 89 76 44 0 6 41 86 10 85 58 49 34 77 74 92 92 83 1 29 29 71 31 62 69 3 64 40 79 41 7 91 50 5 38 15 69 37 85 16 46 69 87 41 13 25 74 64 54 42 10 71 63 76 61 4 59 67 20 30 12 18 70 47 76 55 40 68 79 45 7 5 74 60 86 81 36 46 76 35 92 86 71 39 62 13 39 50 35 3 50 13 50 17 99 5 86 87 26 50 61 71 63 21 15 78 77 54 4 21 16 24 44 54 45 76 2 61 42 6 48 14 70 34 30 54 18 94 39 9 45 53 87 83 11 64 8 74 27 23 28 25 54 22 28 62 23 67 1 27 40 95 89 21 61 35 80 5 78 8 58 90 55 8 89 80 82 23 22 95 70 55",
        "output": "117\n59\n13\n2\n1\n468"
      },
      {
        "input": "20 12 94 81 38 77 89 46 42 51 88 51 55 50 65 45 29 43 85 4 51",
        "output": "17\n2\n17\n2\n0\n68"
      },
      {
        "input": "77 30 93 27 95 97 27 49 75 3 98 63 0 72 19 35 16 52 78 40 3 29 26 68 18 69 97 9 5 58 16 90 23 62 19 31 73 68 14 95 85 80 100 83 13 62 19 58 47 22 81 75 82 86 2 87 64 45 100 37 21 73 42 22 79 34 48 73 15 87 42 4 69 13 98 62 25 80",
        "output": "50\n29\n13\n2\n1\n200"
      },
      {
        "input": "78 18 11 27 1 54 6 70 68 81 23 11 69 50 93 26 36 81 82 54 77 63 32 38 80 29 99 84 25 12 13 60 8 98 77 100 42 49 41 83 19 44 35 47 2 62 2 62 32 56 66 41 55 71 70 88 22 64 40 25 1 22 26 92 1 62 93 88 43 80 70 4 96 0 43 99 91 2 9",
        "output": "53\n20\n17\n7\n0\n212"
      },
      {
        "input": "3 27 19 26",
        "output": "0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "82 67 15 9 82 79 8 69 43 43 97 82 90 85 34 50 52 87 5 10 4 25 94 94 71 23 84 65 99 90 8 2 37 39 56 55 59 70 94 57 88 53 18 100 5 75 24 90 56 95 41 7 46 75 88 49 28 79 25 82 54 47 48 97 29 34 8 41 51 36 77 87 90 38 90 65 32 64 9 14 81 26 48",
        "output": "58\n19\n13\n1\n1\n232"
      },
      {
        "input": "27 67 21 79 66 96 26 51 67 7 100 20 62 62 74 26 36 59 46 33 43 21 78 98 36 90 7 44",
        "output": "23\n6\n14\n1\n0\n92"
      },
      {
        "input": "90 20 1 40 10 90 51 76 7 58 24 70 4 66 7 100 6 9 7 26 31 83 64 57 22 32 66 30 63 44 37 50 16 72 60 65 56 38 77 16 42 66 33 97 54 93 14 12 96 49 35 59 58 1 93 82 19 20 75 82 80 90 34 32 64 51 99 33 38 3 22 68 42 30 99 42 53 68 15 79 50 76 86 33 62 89 37 56 36 58 69",
        "output": "65\n23\n12\n5\n1\n260"
      },
      {
        "input": "77 85 59 68 55 53 74 55 4 56 75 40 7 87 18 54 23 25 28 75 73 34 88 49 1 35 93 33 43 75 58 12 73 62 24 54 63 59 87 96 77 29 20 90 42 60 65 35 43 70 27 35 59 89 10 50 71 90 53 15 41 41 18 53 82 85 84 98 82 13 28 53 7 16 2 40 13 49",
        "output": "49\n18\n11\n1\n0\n196"
      },
      {
        "input": "117 68 16 64 66 86 63 79 64 41 89 70 97 55 69 58 78 39 45 89 87 51 4 98 50 80 90 98 68 3 64 42 40 61 41 76 74 9 98 57 83 40 49 46 33 28 67 43 50 8 38 4 100 42 92 55 26 81 73 88 32 78 78 36 44 24 24 38 25 37 28 7 12 95 13 27 67 34 99 17 5 81 41 36 45 67 91 75 34 1 64 29 26 4 57 35 33 57 68 76 30 70 17 74 20 95 62 40 71 83 56 12 67 91 30 64 68 88",
        "output": "95\n27\n19\n1\n1\n380"
      },
      {
        "input": "152 9 59 27 94 96 42 22 22 48 41 55 80 79 20 77 85 67 67 76 53 47 22 7 51 59 30 36 88 58 50 36 27 58 4 91 66 89 69 5 24 83 72 100 49 35 74 3 28 33 40 7 74 49 73 59 10 100 46 37 77 57 12 7 10 84 80 65 23 38 84 32 38 49 81 65 86 95 15 50 20 83 26 15 65 54 64 99 5 72 25 79 82 81 15 63 99 98 9 62 52 9 38 98 59 77 81 22 76 6 82 85 3 92 29 60 21 29 23 6 7 22 44 54 64 38 45 33 86 67 20 40 93 92 78 16 97 89 58 28 22 74 62 57 97 66 62 34 74 45 61 95 23",
        "output": "112\n37\n17\n4\n1\n448"
      },
      {
        "input": "34 39 52 98 10 34 16 63 8 57 98 31 10 42 36 6 8 48 47 16 5 79 66 96 89 47 97 14 17 80 65 87 87 2 36",
        "output": "14\n10\n6\n3\n0\n56"
      },
      {
        "input": "135 59 47 86 79 6 77 70 10 11 40 91 41 74 52 9 43 70 90 88 64 90 23 20 78 81 62 62 49 15 93 82 88 28 85 63 59 91 45 48 5 78 81 57 0 24 31 60 2 32 88 59 37 43 31 46 42 12 84 36 86 63 25 39 72 34 80 51 6 49 40 53 60 13 49 19 89 4 12 30 81 23 98 95 28 0 34 35 54 10 91 57 92 0 80 62 64 83 2 17 98 16 44 53 46 71 17 83 49 58 78 37 65 62 91 66 28 44 94 12 79 6 37 5 97 1 95 96 35 48 67 98 73 92 59 57",
        "output": "90\n41\n12\n3\n1\n360"
      },
      {
        "input": "168 5 51 61 35 40 71 96 38 43 65 18 88 29 94 19 55 54 48 84 40 49 69 71 38 0 11 89 53 26 93 12 95 28 90 90 35 11 98 12 90 42 55 61 47 58 21 67 56 46 34 17 97 30 67 16 32 70 15 62 40 23 70 18 60 64 77 29 47 35 27 85 96 7 38 64 3 77 83 84 5 3 99 44 56 24 13 57 80 88 4 51 94 40 13 13 70 69 20 43 9 71 84 2 45 89 15 82 41 14 79 64 84 68 27 16 35 35 84 92 22 46 16 60 60 1 74 74 50 29 32 30 68 97 61 52 6 85 37 16 16 26 36 21 13 24 96 4 74 60 29 36 31 25 50 61 48 63 95 16 69 74 100 84 5 88 3 3 68",
        "output": "115\n59\n11\n3\n1\n460"
      },
      {
        "input": "32 90 55 48 37 94 27 61 76 58 100 35 1 49 82 44 87 21 88 54 53 47 2 53 37 96 33 19 24 21 29 3 5",
        "output": "21\n6\n11\n1\n0\n84"
      },
      {
        "input": "34 38 42 19 93 94 46 66 58 6 7 67 10 12 19 67 94 43 32 52 6 46 63 7 86 19 31 91 90 82 84 56 60 78 68",
        "output": "21\n11\n8\n4\n1\n84"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "6 60 59 20 21 60",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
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
    "id": "case-hysteresis-control-2",
    "topic": "hysteresis-control",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "冷氣室溫調節",
      "en": "Room cooling control"
    },
    "description": {
      "zh": "控制器每分鐘讀取一次溫度，用來控制冷卻裝置。為避免門檻附近的小幅波動造成頻繁切換，採用兩個門檻的遲滯機制。裝置初始關閉，控制器每次只使用當下讀值與上一分鐘的狀態，不預測未來，也不平滑讀值。\n\n關閉時若讀值至少30，立刻開啟；開啟時若讀值不大於24，立刻關閉。介於兩門檻之間時保持上一狀態。當分鐘的運作時間與能耗以更新後狀態計算，開啟一分鐘消耗7單位。統計開啟分鐘、狀態切換次數、最長連續開啟區段、首次開啟分鐘、最終狀態及能耗。\n\n讀值剛好等於門檻也觸發對應動作。重複達高門檻但已開啟不算切換；開啟後關閉即中斷連續區段。若從未開啟，首次開啟為−1，最長段和能耗為0。初始關閉不計一次切換。",
      "en": "Device starts off. Each minute read one value and update state using hysteresis thresholds.\n\nTurn on at >=30, off at <=24, otherwise retain. Count on minutes, transitions, longest on streak, first on, final state, energy at 7/minute.\n\nThreshold equality triggers. Repeated state is not a transition. Never-on first=-1 and streak/energy=0."
    },
    "variables": {
      "zh": "n 為分鐘數；a_i 第i分鐘讀值；s_i∈{0,1} 為更新後狀態，s_0=0。A開啟數、C切換數、B最長段、F首次、E能耗。",
      "en": "n minutes;a_i reading;s_i state, s_0=0; A on,C transitions,B longest,F first,E energy."
    },
    "definition": {
      "zh": "s_i=1 若 s_(i−1)=0 且 a_i≥30；s_i=0 若 s_(i−1)=1 且 a_i≤24；其餘沿用 s_(i−1)。A=Σs_i，C=Σ[s_i≠s_(i−1)]，E=7A。",
      "en": "s_i switches to 1 at upper threshold, 0 at lower; otherwise retains. A=sum(s_i), C=sum(state changes),E=7A."
    },
    "input": {
      "zh": "n 後接 n 個整數讀值；1≤n≤200，0≤a_i≤100。",
      "en": "n then n readings; n 1..200, values0..100."
    },
    "output": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "outputFields": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "sampleExplanation": {
      "zh": "範例一：依序更新裝置後，開啟3分鐘、切換4次，最長2分鐘，能耗21。",
      "en": "Example 1: On minutes 3, transitions 4, energy 21."
    },
    "hint": {
      "zh": "以單一變數保存上一狀態，切換後再累計。",
      "en": "Save previous state, then count."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstate = 0\ncount = 0\nchanges = 0\ncurrent = 0\nlongest = 0\nfirst = -1\nfor i in 1..n\n    read x:Int\n    old = state\n    if state == 0 and x >= 30\n        state = 1\n    else if state == 1 and x <= 24\n        state = 0\n    if old != state\n        changes += 1\n    if state == 1\n        count += 1\n        current += 1\n        if first == -1\n            first = i\n        if current > longest\n            longest = current\n    else\n        current = 0\nsay count\nsay changes\nsay longest\nsay first\nsay state\nsay count * 7",
    "cases": [
      {
        "input": "6 30 29 24 25 30 24",
        "output": "3\n4\n2\n1\n0\n21"
      },
      {
        "input": "1 24",
        "output": "0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 30",
        "output": "1\n1\n1\n1\n1\n7"
      },
      {
        "input": "200 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30 30",
        "output": "200\n1\n200\n1\n1\n1400"
      },
      {
        "input": "65 88 61 42 57 28 47 99 75 45 14 1 81 59 3 21 95 58 82 22 86 18 97 93 78 35 16 85 79 23 55 74 92 41 36 61 43 87 69 46 34 35 59 41 34 54 1 25 63 93 12 99 8 31 36 70 82 62 76 79 95 94 19 79 0 38",
        "output": "51\n23\n16\n1\n1\n357"
      },
      {
        "input": "31 74 58 32 18 2 78 28 10 86 98 41 49 29 5 23 58 99 41 36 34 54 6 12 98 35 93 26 82 73 34 63",
        "output": "24\n9\n8\n1\n1\n168"
      },
      {
        "input": "165 83 58 56 84 56 25 42 24 76 33 29 15 91 15 66 98 95 86 44 100 72 52 3 2 21 43 25 27 28 47 14 17 61 20 27 48 97 6 40 45 56 79 49 40 29 43 54 48 86 64 45 57 52 27 17 22 8 0 19 3 85 40 2 68 14 71 4 22 62 64 57 24 66 50 83 36 52 100 29 62 43 35 19 45 66 43 87 58 53 97 73 23 54 64 49 13 2 48 40 33 3 41 85 89 46 39 39 68 38 44 36 46 67 80 28 34 3 25 14 22 32 43 97 73 20 46 84 6 28 26 66 26 88 76 74 63 33 28 65 89 35 93 38 40 15 16 20 86 70 99 49 3 95 25 23 100 51 40 54 33 58 18 93 59 20",
        "output": "123\n48\n16\n1\n0\n861"
      },
      {
        "input": "164 44 69 70 73 40 0 60 10 13 24 96 82 37 9 100 80 20 98 9 24 32 30 73 83 5 26 82 49 31 14 17 45 66 13 80 4 90 77 9 35 46 27 58 63 95 7 52 10 5 83 32 87 34 35 98 47 16 53 64 88 64 80 29 88 75 1 8 39 64 70 57 31 27 24 12 51 2 16 11 25 45 32 25 37 83 76 3 56 49 33 100 31 70 79 17 20 77 19 85 75 55 80 43 47 61 20 95 89 55 76 78 65 44 17 44 87 55 73 51 9 96 27 35 93 11 30 70 23 18 67 31 80 92 92 81 64 74 68 16 33 25 46 83 79 68 81 33 30 73 4 58 44 54 25 80 38 35 86 12 55 27 11 86 20",
        "output": "122\n58\n10\n1\n0\n854"
      },
      {
        "input": "47 54 65 28 86 70 17 85 92 16 76 18 32 89 57 35 89 29 34 51 34 70 66 42 77 12 80 4 74 25 67 19 75 67 58 35 39 54 96 59 89 83 30 35 28 75 61 49",
        "output": "41\n13\n16\n1\n1\n287"
      },
      {
        "input": "44 69 52 94 54 54 100 14 51 82 31 50 11 79 9 95 58 14 91 46 81 5 93 15 68 57 49 95 7 73 97 2 27 11 57 66 39 95 15 8 67 6 51 82 33",
        "output": "31\n21\n6\n1\n1\n217"
      },
      {
        "input": "2 29 37",
        "output": "1\n1\n1\n2\n1\n7"
      },
      {
        "input": "109 49 78 62 77 45 8 26 44 70 50 64 68 9 11 98 38 4 74 30 38 65 11 85 13 91 48 90 2 100 53 24 60 80 100 51 95 37 72 9 31 74 81 5 85 3 54 31 33 79 98 5 98 73 25 53 66 67 56 78 48 55 4 7 25 85 12 23 18 88 81 6 22 31 13 4 82 69 70 64 44 21 90 60 88 69 45 41 92 95 34 42 49 17 96 20 28 14 50 53 40 47 74 91 95 27 31 32 52 7",
        "output": "80\n38\n11\n1\n0\n560"
      },
      {
        "input": "68 47 46 84 99 19 74 54 5 7 36 28 54 94 55 17 52 72 81 85 13 77 65 3 31 55 24 68 54 74 49 7 85 1 39 95 40 61 47 59 94 49 34 65 19 41 72 63 80 54 36 80 81 62 15 96 91 40 53 63 24 21 82 66 69 45 74 48 98",
        "output": "55\n23\n10\n1\n1\n385"
      },
      {
        "input": "53 0 67 45 81 9 98 58 4 68 67 5 35 75 45 98 54 7 92 33 98 28 54 3 67 19 57 89 51 27 97 36 80 45 97 44 53 65 48 22 98 65 30 32 79 24 0 98 40 81 7 94 22 70",
        "output": "41\n21\n13\n2\n1\n287"
      },
      {
        "input": "111 73 6 1 50 84 96 13 69 95 91 90 10 13 45 98 55 80 51 59 41 79 1 36 24 69 62 90 14 50 32 91 43 43 48 24 17 85 21 83 53 76 47 76 17 39 73 85 63 27 96 97 88 50 21 11 76 85 33 85 98 29 76 83 96 50 100 36 8 33 51 22 15 68 3 33 66 47 67 90 50 87 66 95 46 58 30 77 69 90 95 43 18 12 30 37 54 49 67 59 68 53 91 52 74 20 64 15 37 13 5 58",
        "output": "87\n35\n17\n1\n1\n609"
      },
      {
        "input": "35 0 3 15 89 7 93 96 85 5 61 45 48 16 9 14 39 21 67 74 43 86 32 40 30 70 95 86 73 56 78 38 17 33 45 1",
        "output": "24\n12\n14\n4\n0\n168"
      },
      {
        "input": "113 7 63 73 85 16 95 84 25 24 52 74 88 65 30 7 68 52 27 70 44 10 8 18 49 60 16 43 30 72 50 47 54 52 69 40 89 89 23 55 14 52 19 55 55 10 75 72 60 83 34 80 45 28 78 90 70 34 77 80 69 37 64 99 79 51 14 81 73 61 8 78 29 74 13 79 18 7 38 19 39 4 67 30 26 62 32 99 4 61 50 49 91 60 46 76 83 5 99 0 2 45 88 80 21 7 60 68 66 30 52 78 15 45",
        "output": "87\n41\n20\n2\n1\n609"
      },
      {
        "input": "11 28 47 48 47 52 51 46 51 31 75 5",
        "output": "9\n2\n9\n2\n0\n63"
      },
      {
        "input": "171 63 100 12 79 39 97 27 38 94 98 19 17 8 100 68 55 26 92 18 8 7 46 68 56 65 54 64 31 87 6 54 86 85 43 70 13 86 35 64 100 63 89 24 70 96 48 54 0 6 58 59 64 48 10 2 59 60 98 28 57 72 100 10 75 51 40 73 20 50 88 83 63 53 82 87 40 89 50 22 25 23 100 79 45 58 13 90 91 84 8 99 42 20 70 10 22 12 94 14 14 94 66 99 79 22 94 21 68 51 67 42 97 41 100 93 65 84 83 54 58 83 54 91 26 59 68 1 96 100 0 92 81 100 67 79 50 62 94 90 32 25 76 4 66 90 22 29 30 6 18 73 9 9 51 63 63 99 47 69 95 85 50 92 83 93 46 83 25 51 92 0",
        "output": "132\n50\n19\n1\n0\n924"
      },
      {
        "input": "139 34 63 28 1 54 36 93 25 43 86 20 53 43 54 27 58 34 87 6 0 17 26 2 75 39 25 37 21 1 32 11 19 97 41 41 72 85 92 7 9 47 18 28 59 66 53 39 33 50 80 43 13 96 6 18 77 33 96 32 6 19 12 28 46 8 44 10 44 83 29 75 15 13 16 11 43 63 87 2 44 4 41 22 35 87 60 24 92 2 26 47 99 30 70 5 4 54 9 23 2 25 2 11 77 64 44 49 75 47 45 75 73 66 92 17 68 13 41 1 13 24 28 26 68 71 71 51 19 6 97 77 31 37 27 30 93 57 44 0",
        "output": "87\n50\n11\n1\n0\n609"
      },
      {
        "input": "86 29 43 58 36 59 81 26 22 69 12 33 0 1 11 86 51 80 48 7 54 28 90 17 7 16 34 31 30 99 5 97 53 34 48 100 79 15 70 58 16 87 2 5 3 69 18 23 34 13 49 83 84 56 86 88 34 15 42 22 63 18 11 45 22 97 63 99 66 50 40 63 63 91 64 99 43 7 92 4 51 46 84 26 28 20 98",
        "output": "59\n37\n12\n2\n1\n413"
      },
      {
        "input": "134 3 42 51 10 28 86 88 16 77 72 45 6 11 57 86 100 93 41 16 88 23 35 17 62 91 55 98 30 20 42 47 62 19 70 65 98 36 10 45 68 65 7 80 18 42 19 21 60 32 66 80 49 29 92 63 15 15 20 76 40 43 18 93 99 81 42 75 82 97 24 53 24 88 84 2 78 20 4 81 56 17 61 72 65 26 64 55 48 24 51 51 50 94 33 99 17 5 53 67 72 83 10 42 79 1 74 88 82 42 69 14 24 76 77 98 3 53 73 89 22 66 51 97 7 6 64 38 94 8 58 15 58 54 84",
        "output": "95\n59\n8\n2\n1\n665"
      },
      {
        "input": "109 8 21 69 56 71 25 59 79 16 65 29 47 34 39 74 25 71 61 50 19 99 42 67 16 27 9 75 87 36 45 96 72 51 3 78 68 30 27 98 64 18 21 85 18 38 84 63 5 98 82 70 83 69 90 93 48 28 26 85 42 9 79 25 20 30 74 8 26 0 18 95 67 37 3 85 91 80 73 68 17 79 40 65 85 95 75 66 66 52 2 23 36 59 49 96 82 42 5 84 70 74 24 48 4 1 65 16 37 22",
        "output": "81\n36\n12\n3\n0\n567"
      },
      {
        "input": "128 48 34 78 15 88 61 18 48 5 23 51 61 97 14 90 34 64 22 40 28 42 92 75 75 50 16 63 67 48 28 39 99 4 78 20 42 99 2 25 83 15 88 15 41 66 16 87 90 23 89 70 21 29 17 97 42 72 48 97 82 91 9 90 0 80 56 100 8 76 25 49 98 86 43 69 93 53 69 36 56 3 91 44 31 99 23 71 29 59 69 98 71 18 49 34 70 39 36 92 49 11 2 72 30 84 95 35 59 40 89 25 42 71 95 49 45 21 19 73 63 66 65 0 17 80 78 44 91",
        "output": "98\n47\n14\n1\n1\n686"
      },
      {
        "input": "42 49 47 63 98 43 19 46 80 56 83 91 76 0 42 48 23 51 40 13 77 57 36 1 17 43 40 100 69 31 72 18 81 97 87 97 42 100 71 51 18 68 85",
        "output": "34\n15\n8\n1\n1\n238"
      },
      {
        "input": "135 61 97 76 54 0 69 53 33 52 42 39 43 24 19 91 100 50 38 82 98 91 45 2 63 75 61 55 70 23 81 59 4 70 89 2 3 70 23 90 71 48 8 5 94 90 31 42 6 43 23 26 45 32 28 59 14 18 71 46 59 22 73 24 14 21 57 1 41 47 59 29 35 81 40 5 9 4 36 16 24 28 91 57 63 58 55 2 71 18 0 70 14 17 23 41 51 9 88 61 76 73 88 33 87 67 66 67 71 34 4 48 40 57 46 35 31 52 98 42 93 28 72 95 45 0 45 83 90 79 61 49 3 28 87 15",
        "output": "96\n48\n14\n1\n0\n672"
      },
      {
        "input": "6 45 42 66 81 38 22",
        "output": "5\n2\n5\n1\n0\n35"
      },
      {
        "input": "70 62 28 86 8 6 50 80 74 13 14 51 42 5 45 58 51 15 49 34 50 0 31 1 87 12 52 91 7 73 65 4 62 1 14 3 30 25 0 19 52 3 42 42 78 69 11 2 63 12 81 70 29 16 31 44 11 87 52 47 75 24 37 63 45 68 37 66 45 12 0",
        "output": "45\n36\n7\n1\n0\n315"
      },
      {
        "input": "47 15 2 6 85 30 46 53 33 75 72 15 23 73 87 19 96 38 69 7 18 80 24 83 50 83 85 84 59 3 64 82 2 68 93 99 82 52 69 98 21 53 85 42 37 43 27 18",
        "output": "34\n16\n7\n4\n0\n238"
      },
      {
        "input": "164 91 97 94 36 84 6 91 12 27 65 1 42 58 50 16 91 95 22 31 53 70 7 72 68 94 60 13 39 9 22 89 85 59 62 4 70 99 17 57 28 67 43 8 66 39 43 3 21 53 80 20 73 36 59 77 77 8 93 46 70 44 52 29 18 10 19 34 49 98 49 56 96 97 54 63 90 97 66 79 34 63 25 95 63 65 45 7 68 36 97 17 36 18 66 64 49 90 70 93 33 77 22 41 20 49 20 9 50 75 39 24 37 31 65 96 81 17 25 44 95 53 83 60 59 89 96 72 4 99 74 1 19 5 71 65 24 71 0 35 79 9 65 44 100 37 53 73 18 3 80 43 7 34 77 77 41 22 48 49 56 36 44 96 65",
        "output": "123\n63\n20\n1\n1\n861"
      },
      {
        "input": "115 79 54 58 43 27 86 0 37 15 95 65 28 10 95 30 72 27 58 93 95 94 26 81 83 23 38 56 60 49 12 51 77 49 29 79 62 55 86 42 0 46 46 45 21 7 29 92 34 14 20 35 74 65 28 59 29 83 18 26 1 10 12 5 81 11 92 65 43 43 10 0 28 94 28 18 13 67 61 31 46 13 61 52 21 22 60 69 22 88 91 47 68 6 54 10 48 35 38 13 32 50 91 86 56 69 92 22 78 73 86 19 2 25 80 75",
        "output": "81\n41\n11\n1\n1\n567"
      },
      {
        "input": "193 5 62 74 24 58 18 75 42 70 14 76 84 7 33 33 0 36 22 94 12 75 28 67 55 59 7 66 54 88 71 43 89 55 44 40 81 4 74 25 80 86 86 57 34 61 44 58 41 72 72 4 35 85 62 32 58 11 53 23 2 58 17 22 35 15 67 30 51 22 79 87 3 0 56 59 99 47 22 34 60 35 47 0 47 45 53 67 82 72 37 90 98 36 83 97 20 43 51 91 90 79 91 12 18 5 45 19 19 40 89 19 6 5 38 49 82 99 8 81 84 45 7 2 27 43 16 62 17 90 83 65 47 21 99 19 97 54 61 16 98 60 78 4 35 61 84 20 54 53 58 48 4 88 10 37 43 33 60 30 24 15 13 82 75 81 33 0 89 50 44 87 73 50 84 83 30 92 82 62 95 4 75 21 54 96 7 19 30 79 33 32 64 88",
        "output": "141\n77\n13\n2\n1\n987"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "6 30 29 24 25 30",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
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
    "id": "case-hysteresis-control-3",
    "topic": "hysteresis-control",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "伺服器風扇管理",
      "en": "Server fan control"
    },
    "description": {
      "zh": "控制器每分鐘讀取一次溫度，用來控制風扇。為避免門檻附近的小幅波動造成頻繁切換，採用兩個門檻的遲滯機制。裝置初始關閉，控制器每次只使用當下讀值與上一分鐘的狀態，不預測未來，也不平滑讀值。\n\n關閉時若讀值至少75，立刻開啟；開啟時若讀值不大於40，立刻關閉。介於兩門檻之間時保持上一狀態。當分鐘的運作時間與能耗以更新後狀態計算，開啟一分鐘消耗12單位。統計開啟分鐘、狀態切換次數、最長連續開啟區段、首次開啟分鐘、最終狀態及能耗。\n\n讀值剛好等於門檻也觸發對應動作。重複達高門檻但已開啟不算切換；開啟後關閉即中斷連續區段。若從未開啟，首次開啟為−1，最長段和能耗為0。初始關閉不計一次切換。",
      "en": "Device starts off. Each minute read one value and update state using hysteresis thresholds.\n\nTurn on at >=75, off at <=40, otherwise retain. Count on minutes, transitions, longest on streak, first on, final state, energy at 12/minute.\n\nThreshold equality triggers. Repeated state is not a transition. Never-on first=-1 and streak/energy=0."
    },
    "variables": {
      "zh": "n 為分鐘數；a_i 第i分鐘讀值；s_i∈{0,1} 為更新後狀態，s_0=0。A開啟數、C切換數、B最長段、F首次、E能耗。",
      "en": "n minutes;a_i reading;s_i state, s_0=0; A on,C transitions,B longest,F first,E energy."
    },
    "definition": {
      "zh": "s_i=1 若 s_(i−1)=0 且 a_i≥75；s_i=0 若 s_(i−1)=1 且 a_i≤40；其餘沿用 s_(i−1)。A=Σs_i，C=Σ[s_i≠s_(i−1)]，E=12A。",
      "en": "s_i switches to 1 at upper threshold, 0 at lower; otherwise retains. A=sum(s_i), C=sum(state changes),E=12A."
    },
    "input": {
      "zh": "n 後接 n 個整數讀值；1≤n≤200，0≤a_i≤100。",
      "en": "n then n readings; n 1..200, values0..100."
    },
    "output": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "outputFields": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "sampleExplanation": {
      "zh": "範例一：依序更新裝置後，開啟3分鐘、切換4次，最長2分鐘，能耗36。",
      "en": "Example 1: On minutes 3, transitions 4, energy 36."
    },
    "hint": {
      "zh": "以單一變數保存上一狀態，切換後再累計。",
      "en": "Save previous state, then count."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstate = 0\ncount = 0\nchanges = 0\ncurrent = 0\nlongest = 0\nfirst = -1\nfor i in 1..n\n    read x:Int\n    old = state\n    if state == 0 and x >= 75\n        state = 1\n    else if state == 1 and x <= 40\n        state = 0\n    if old != state\n        changes += 1\n    if state == 1\n        count += 1\n        current += 1\n        if first == -1\n            first = i\n        if current > longest\n            longest = current\n    else\n        current = 0\nsay count\nsay changes\nsay longest\nsay first\nsay state\nsay count * 12",
    "cases": [
      {
        "input": "6 75 74 40 41 75 40",
        "output": "3\n4\n2\n1\n0\n36"
      },
      {
        "input": "1 40",
        "output": "0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 75",
        "output": "1\n1\n1\n1\n1\n12"
      },
      {
        "input": "200 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75 75",
        "output": "200\n1\n200\n1\n1\n2400"
      },
      {
        "input": "40 78 15 59 57 8 14 56 28 94 38 76 0 68 5 93 96 26 30 25 57 9 12 42 66 18 32 2 40 25 84 84 56 62 22 53 69 64 74 86 65",
        "output": "11\n11\n4\n1\n1\n132"
      },
      {
        "input": "89 36 47 8 93 90 58 54 49 70 72 58 96 36 37 80 30 42 41 89 67 51 64 62 48 36 23 5 59 28 7 24 97 45 87 65 11 42 94 36 67 45 73 48 30 59 60 31 10 99 63 46 47 59 19 57 43 0 21 32 50 21 47 77 44 14 63 20 89 39 5 87 0 67 37 44 24 82 32 35 47 77 76 89 62 22 30 100 35 58",
        "output": "36\n24\n9\n4\n0\n432"
      },
      {
        "input": "91 59 61 69 92 8 18 21 58 14 11 80 2 21 68 51 62 95 62 78 36 100 74 19 10 68 26 79 84 89 16 56 81 36 81 59 58 17 2 1 1 66 78 92 100 99 72 14 20 90 94 7 12 50 64 12 18 16 87 90 72 8 66 18 38 31 67 57 50 100 20 39 39 78 4 27 25 45 18 75 61 47 34 85 48 26 38 81 95 69 86 41",
        "output": "36\n29\n5\n4\n1\n432"
      },
      {
        "input": "176 89 48 100 6 68 48 92 2 89 29 62 50 42 35 54 96 57 0 31 10 23 67 12 85 83 53 7 57 23 95 49 68 30 40 20 33 92 12 81 18 1 43 51 45 46 14 74 51 86 1 3 82 19 46 59 31 70 13 19 59 87 6 39 82 77 87 22 41 90 26 2 47 83 0 32 60 43 20 3 21 38 98 3 72 57 91 69 33 60 56 93 73 40 14 67 53 50 42 39 41 87 12 6 98 81 98 87 73 94 33 86 43 87 61 26 45 9 77 59 10 33 77 59 12 49 49 23 3 31 39 2 15 46 63 34 26 59 66 27 68 26 58 85 63 64 48 81 46 72 71 23 15 88 100 82 16 68 42 97 54 57 21 33 20 51 42 80 61 92 77 39 83 69 22 93 35",
        "output": "64\n56\n8\n1\n0\n768"
      },
      {
        "input": "118 17 76 12 86 88 23 81 19 94 87 51 36 54 22 22 29 6 72 14 45 75 19 59 60 49 41 78 28 65 25 5 43 12 11 53 19 8 98 68 47 78 48 13 85 52 45 51 0 14 30 11 84 64 6 60 58 37 96 34 96 33 13 38 21 75 89 52 94 89 58 14 99 94 84 34 21 29 44 67 99 50 46 18 74 64 68 34 88 49 28 67 56 11 22 90 68 28 100 77 43 57 86 93 1 48 60 62 47 93 13 18 7 16 38 18 54 13 90",
        "output": "46\n37\n6\n2\n1\n552"
      },
      {
        "input": "99 74 24 3 32 70 85 37 41 22 1 52 86 52 99 47 52 4 82 92 96 42 66 72 44 64 8 26 75 100 100 43 18 39 52 35 1 94 57 58 48 85 1 36 92 35 68 65 79 68 72 43 43 81 93 68 96 78 16 32 29 18 96 81 53 20 49 88 79 66 64 20 98 15 41 45 14 54 87 49 23 55 40 29 49 21 24 61 30 13 8 76 4 57 29 12 41 69 98 77",
        "output": "47\n25\n10\n6\n1\n564"
      },
      {
        "input": "149 3 36 77 72 35 22 76 34 87 47 77 84 57 56 6 98 97 43 52 9 91 59 71 2 1 96 30 31 47 4 51 39 27 42 2 56 26 29 20 14 68 9 2 13 53 29 89 86 39 40 45 87 4 31 31 2 64 70 94 26 19 19 32 82 22 51 1 36 28 46 62 14 54 91 48 34 50 4 33 56 63 28 83 40 0 81 77 69 98 76 49 97 73 42 71 58 78 61 93 17 49 50 90 54 44 92 18 4 59 79 46 70 69 31 22 37 85 48 18 39 2 23 1 63 98 16 76 23 62 82 34 92 46 10 99 31 71 62 73 42 5 85 82 21 41 92 56 57 29",
        "output": "60\n46\n14\n3\n0\n720"
      },
      {
        "input": "84 63 42 96 67 30 90 97 12 100 55 18 39 85 71 47 87 60 45 1 32 71 32 16 99 43 35 53 74 81 89 64 2 23 72 40 54 100 7 86 60 44 80 97 83 52 66 45 26 72 49 39 2 23 97 45 38 88 65 57 57 38 9 87 41 4 5 32 79 40 1 95 26 57 27 23 74 40 85 74 83 5 99 23 20",
        "output": "41\n30\n9\n3\n0\n492"
      },
      {
        "input": "140 21 43 66 3 91 4 38 81 17 40 11 14 11 11 19 50 9 58 9 42 83 99 89 100 45 57 84 46 9 40 23 46 45 85 87 50 37 16 30 78 9 42 13 60 22 47 97 14 20 16 67 51 40 31 26 94 83 55 59 69 91 93 98 19 62 37 41 19 37 13 60 41 85 66 61 38 58 34 26 76 78 37 84 74 36 100 6 9 14 96 33 55 22 35 15 58 29 96 24 57 64 98 81 92 52 50 35 52 23 24 78 69 88 86 0 54 38 71 48 59 86 75 19 77 75 50 99 55 36 59 59 62 24 53 52 75 19 89 22 5",
        "output": "51\n38\n8\n5\n0\n612"
      },
      {
        "input": "37 96 87 87 1 45 92 94 32 1 11 74 19 38 17 12 87 53 47 68 51 36 23 72 48 52 62 66 6 42 97 89 17 53 58 1 29 6",
        "output": "12\n8\n5\n1\n0\n144"
      },
      {
        "input": "166 23 41 38 53 20 73 6 32 26 83 9 22 24 80 52 24 73 96 56 0 65 28 23 34 7 45 53 60 56 47 64 4 38 17 3 58 75 88 51 47 100 62 5 55 33 95 43 25 15 61 10 93 82 7 13 87 55 93 80 37 74 56 45 85 79 41 7 33 44 12 3 46 97 15 69 48 81 17 44 19 81 60 45 66 62 83 53 18 17 54 56 99 41 49 58 67 32 23 53 86 57 5 66 2 81 95 69 60 10 22 12 52 6 53 79 74 73 82 48 60 95 7 34 10 21 46 51 34 28 8 22 55 65 33 87 82 25 49 1 27 58 44 13 4 73 13 10 84 4 44 55 61 77 8 7 19 60 26 65 17 55 64 92 97 48 63",
        "output": "57\n37\n7\n10\n1\n684"
      },
      {
        "input": "110 49 90 100 100 43 21 66 25 98 18 50 30 85 66 14 96 43 45 93 5 35 65 41 53 83 39 88 11 70 1 56 40 43 44 42 43 85 72 32 40 4 20 10 15 72 91 46 57 28 97 84 95 24 27 68 87 50 71 11 26 66 45 96 96 19 40 61 36 83 55 32 45 34 14 60 21 69 42 80 83 36 9 67 78 42 98 72 45 71 74 99 71 87 33 60 47 3 45 21 22 29 1 22 58 34 75 95 2 11 8",
        "output": "42\n30\n10\n2\n0\n504"
      },
      {
        "input": "15 79 69 73 22 90 83 16 40 20 41 26 32 51 58 25",
        "output": "5\n4\n3\n1\n0\n60"
      },
      {
        "input": "22 59 24 18 53 81 5 94 5 99 3 25 44 83 55 88 17 9 28 68 3 2 36",
        "output": "6\n8\n3\n5\n0\n72"
      },
      {
        "input": "46 39 8 4 52 33 65 7 26 3 46 1 7 88 27 35 5 39 90 76 50 75 90 68 8 44 8 95 79 50 27 42 75 78 25 45 26 48 13 98 38 71 3 49 79 12 14",
        "output": "14\n12\n6\n13\n0\n168"
      },
      {
        "input": "92 74 43 87 27 60 63 15 39 31 39 60 64 74 71 4 7 55 26 88 82 77 62 52 94 15 30 68 68 79 17 31 59 17 78 28 80 38 37 67 77 24 83 13 1 41 67 20 19 40 100 34 81 70 73 50 92 11 90 43 54 60 59 99 54 27 72 91 100 1 42 2 0 100 45 79 75 55 4 83 13 31 80 6 59 20 29 51 92 14 51 97 1",
        "output": "36\n32\n7\n3\n0\n432"
      },
      {
        "input": "78 74 80 20 53 5 44 86 20 51 98 51 64 25 31 46 91 38 51 11 7 90 64 57 11 89 78 20 37 28 55 82 76 77 62 34 43 13 69 88 8 75 96 83 79 100 98 71 19 3 11 90 12 25 64 77 45 50 58 20 12 45 5 66 5 74 87 28 92 73 71 94 33 50 29 77 10 79 77",
        "output": "36\n29\n7\n2\n1\n432"
      },
      {
        "input": "190 18 16 92 98 60 19 92 50 93 42 81 43 98 19 0 28 12 40 11 14 94 37 53 43 11 42 20 14 45 47 16 21 47 61 47 41 55 64 36 51 66 26 42 67 71 81 48 19 42 28 45 57 97 100 36 96 0 48 75 14 9 19 38 20 83 22 77 15 50 18 97 4 28 75 16 90 37 59 16 94 29 81 28 5 25 10 49 78 19 95 83 97 42 4 19 91 87 40 9 53 100 84 73 70 91 18 57 7 29 92 40 83 23 13 33 63 92 81 28 42 19 31 24 4 4 8 88 48 30 51 14 87 5 10 97 49 12 91 16 62 89 17 6 28 60 23 74 3 70 65 28 91 10 53 66 3 82 62 46 0 76 67 98 88 62 21 98 95 92 76 26 84 92 89 76 50 81 83 92 71 2 84 17 68 51 64 51 60 94 75",
        "output": "72\n65\n9\n3\n1\n864"
      },
      {
        "input": "17 41 82 73 1 13 26 80 13 88 100 72 98 40 44 50 58 75",
        "output": "8\n7\n4\n2\n1\n96"
      },
      {
        "input": "57 52 77 72 11 2 59 54 48 20 16 79 65 89 33 61 12 50 96 76 35 12 4 61 26 13 41 14 57 56 33 100 6 63 39 85 99 54 42 78 52 85 83 62 60 25 64 38 28 45 96 65 96 93 29 92 36 70",
        "output": "23\n14\n10\n2\n0\n276"
      },
      {
        "input": "85 89 81 75 27 34 86 36 39 52 27 17 58 4 68 68 65 51 58 24 81 46 82 83 50 27 86 58 75 90 19 33 81 87 82 57 51 75 85 60 69 79 43 21 20 54 36 2 52 81 64 31 94 51 33 79 41 84 61 89 13 15 27 21 13 32 48 88 51 1 26 17 52 55 64 57 41 74 64 56 17 16 4 91 68 10",
        "output": "37\n20\n11\n1\n0\n444"
      },
      {
        "input": "189 23 86 22 49 31 53 69 69 96 89 72 0 30 50 97 53 55 49 14 75 71 50 57 0 13 39 42 29 54 19 76 38 79 41 97 55 82 94 88 77 35 37 73 74 69 33 32 79 10 67 72 43 58 90 46 34 0 57 54 16 78 39 86 97 2 1 23 46 89 63 55 47 50 84 16 32 87 34 69 38 92 30 6 100 75 1 21 11 67 12 69 69 22 74 79 64 15 93 96 78 56 87 2 34 89 32 0 55 69 56 64 52 4 17 71 59 27 47 99 27 4 25 17 100 55 31 77 83 29 77 66 65 51 3 94 16 11 72 34 61 5 67 65 37 11 26 69 6 84 8 47 20 16 9 42 56 43 77 3 1 31 53 55 7 88 75 41 46 33 83 60 69 5 86 7 27 64 5 89 89 54 55 68 79 44 63 20 15 62",
        "output": "73\n56\n8\n2\n0\n876"
      },
      {
        "input": "130 63 66 92 58 55 72 29 56 96 1 82 22 22 48 60 97 23 29 5 35 71 44 17 94 16 46 61 58 27 56 93 16 62 14 52 67 22 97 6 27 53 22 10 41 91 65 80 44 43 69 40 22 41 79 91 14 81 98 70 66 69 7 20 47 94 100 43 80 76 2 92 65 49 96 16 79 47 28 74 44 80 57 55 25 74 61 66 45 95 81 97 43 55 98 32 55 50 54 78 37 14 78 26 72 62 57 24 54 100 66 62 55 36 15 33 19 19 41 74 6 36 67 2 17 32 93 20 4 5 16",
        "output": "50\n38\n6\n3\n0\n600"
      },
      {
        "input": "107 31 91 83 95 49 15 81 70 70 55 20 63 3 23 47 23 37 98 53 6 38 11 91 83 23 48 84 86 35 34 26 74 66 33 51 41 20 72 4 47 23 57 74 7 91 24 71 47 30 92 85 5 90 92 40 50 69 69 72 26 38 94 19 49 92 30 91 64 17 40 9 62 92 60 13 16 53 27 97 27 95 46 9 80 16 72 32 58 51 83 93 55 67 53 27 93 5 43 90 17 70 64 16 50 38 27 61",
        "output": "36\n36\n5\n2\n0\n432"
      },
      {
        "input": "146 7 13 31 46 62 90 77 75 86 99 53 84 56 98 6 83 48 47 89 96 22 100 2 0 36 29 6 80 13 54 64 98 31 45 80 73 91 99 94 10 88 58 19 36 39 29 90 31 48 23 30 55 96 97 56 90 75 78 2 55 51 40 82 48 47 89 46 67 91 34 59 39 10 74 9 54 70 14 45 11 8 10 83 22 33 89 54 88 55 81 75 99 84 13 6 35 59 98 39 46 99 11 39 89 55 25 49 3 83 13 99 61 36 41 72 56 54 10 73 67 68 47 42 71 8 2 54 14 18 10 59 24 83 16 63 30 35 21 2 87 99 3 4 2 84 20",
        "output": "58\n40\n9\n6\n0\n696"
      },
      {
        "input": "155 70 33 55 61 67 2 46 87 58 26 70 60 40 40 79 6 91 59 9 47 92 79 13 88 24 40 63 27 73 74 68 63 71 68 87 40 53 66 71 14 80 12 90 85 84 99 21 79 12 62 4 78 55 23 99 76 80 94 3 76 20 91 77 21 42 97 34 11 69 78 71 95 78 37 52 13 6 38 62 74 38 86 92 11 60 7 22 82 37 54 54 59 79 76 47 9 42 95 95 41 100 56 25 46 38 52 61 46 84 49 22 87 96 45 30 76 98 97 62 75 9 86 48 30 9 34 64 54 22 75 31 77 95 52 66 33 55 91 47 23 93 97 0 15 90 82 37 86 13 59 39 60 51 42 47",
        "output": "64\n58\n5\n8\n0\n768"
      },
      {
        "input": "133 55 30 0 70 0 79 77 28 56 2 65 57 73 85 51 88 10 1 3 52 15 99 9 8 15 66 18 99 31 76 33 11 87 94 31 76 79 93 26 93 27 75 29 91 60 35 26 24 32 46 20 84 31 15 2 3 57 16 14 4 57 4 88 31 58 4 14 86 36 28 55 29 26 33 8 36 2 47 57 37 39 70 25 3 87 94 38 93 45 12 77 30 61 42 28 41 42 18 5 14 37 49 92 75 13 65 7 54 27 95 31 40 36 76 5 0 11 32 12 81 48 65 93 92 14 95 84 3 16 41 55 73 24",
        "output": "36\n42\n5\n6\n0\n432"
      },
      {
        "input": "54 31 44 4 65 65 48 95 46 64 87 20 31 25 60 3 59 80 32 89 90 95 33 6 41 92 5 50 40 97 78 11 23 48 16 79 36 56 71 87 60 81 50 94 59 39 63 57 46 66 97 42 28 69 68",
        "output": "20\n16\n6\n7\n0\n240"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "6 75 74 40 41 75",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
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
    "id": "case-hysteresis-control-4",
    "topic": "hysteresis-control",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "展場亮度自動控制",
      "en": "Exhibit brightness control"
    },
    "description": {
      "zh": "控制器每分鐘讀取一次亮度，用來控制遮光裝置。為避免門檻附近的小幅波動造成頻繁切換，採用兩個門檻的遲滯機制。裝置初始關閉，控制器每次只使用當下讀值與上一分鐘的狀態，不預測未來，也不平滑讀值。\n\n關閉時若讀值至少80，立刻開啟；開啟時若讀值不大於30，立刻關閉。介於兩門檻之間時保持上一狀態。當分鐘的運作時間與能耗以更新後狀態計算，開啟一分鐘消耗3單位。統計開啟分鐘、狀態切換次數、最長連續開啟區段、首次開啟分鐘、最終狀態及能耗。\n\n讀值剛好等於門檻也觸發對應動作。重複達高門檻但已開啟不算切換；開啟後關閉即中斷連續區段。若從未開啟，首次開啟為−1，最長段和能耗為0。初始關閉不計一次切換。",
      "en": "Device starts off. Each minute read one value and update state using hysteresis thresholds.\n\nTurn on at >=80, off at <=30, otherwise retain. Count on minutes, transitions, longest on streak, first on, final state, energy at 3/minute.\n\nThreshold equality triggers. Repeated state is not a transition. Never-on first=-1 and streak/energy=0."
    },
    "variables": {
      "zh": "n 為分鐘數；a_i 第i分鐘讀值；s_i∈{0,1} 為更新後狀態，s_0=0。A開啟數、C切換數、B最長段、F首次、E能耗。",
      "en": "n minutes;a_i reading;s_i state, s_0=0; A on,C transitions,B longest,F first,E energy."
    },
    "definition": {
      "zh": "s_i=1 若 s_(i−1)=0 且 a_i≥80；s_i=0 若 s_(i−1)=1 且 a_i≤30；其餘沿用 s_(i−1)。A=Σs_i，C=Σ[s_i≠s_(i−1)]，E=3A。",
      "en": "s_i switches to 1 at upper threshold, 0 at lower; otherwise retains. A=sum(s_i), C=sum(state changes),E=3A."
    },
    "input": {
      "zh": "n 後接 n 個整數讀值；1≤n≤200，0≤a_i≤100。",
      "en": "n then n readings; n 1..200, values0..100."
    },
    "output": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "outputFields": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "sampleExplanation": {
      "zh": "範例一：依序更新裝置後，開啟3分鐘、切換4次，最長2分鐘，能耗9。",
      "en": "Example 1: On minutes 3, transitions 4, energy 9."
    },
    "hint": {
      "zh": "以單一變數保存上一狀態，切換後再累計。",
      "en": "Save previous state, then count."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstate = 0\ncount = 0\nchanges = 0\ncurrent = 0\nlongest = 0\nfirst = -1\nfor i in 1..n\n    read x:Int\n    old = state\n    if state == 0 and x >= 80\n        state = 1\n    else if state == 1 and x <= 30\n        state = 0\n    if old != state\n        changes += 1\n    if state == 1\n        count += 1\n        current += 1\n        if first == -1\n            first = i\n        if current > longest\n            longest = current\n    else\n        current = 0\nsay count\nsay changes\nsay longest\nsay first\nsay state\nsay count * 3",
    "cases": [
      {
        "input": "6 80 79 30 31 80 30",
        "output": "3\n4\n2\n1\n0\n9"
      },
      {
        "input": "1 30",
        "output": "0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 80",
        "output": "1\n1\n1\n1\n1\n3"
      },
      {
        "input": "200 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80 80",
        "output": "200\n1\n200\n1\n1\n600"
      },
      {
        "input": "17 55 21 54 32 45 66 32 7 67 75 56 62 85 5 24 15 76",
        "output": "1\n2\n1\n13\n0\n3"
      },
      {
        "input": "156 18 72 47 4 98 30 97 71 90 35 29 28 38 44 99 42 81 50 54 84 46 90 67 10 84 29 50 76 66 25 10 72 15 63 39 65 45 74 55 47 9 59 39 30 52 18 13 61 38 92 14 64 22 16 53 28 12 23 57 80 90 92 84 84 82 95 49 63 81 8 93 32 16 42 32 85 49 14 20 81 5 54 44 16 73 25 100 59 12 38 56 60 42 13 90 61 81 83 42 13 90 38 27 7 53 84 86 37 36 70 50 43 85 46 11 40 90 41 6 13 41 17 9 16 28 32 11 28 100 64 51 46 48 53 3 45 34 36 85 68 54 53 90 87 1 62 55 26 81 54 25 61 23 62 83 75",
        "output": "67\n35\n10\n5\n1\n201"
      },
      {
        "input": "104 0 21 4 55 69 62 74 28 8 8 72 43 3 33 14 97 71 33 76 1 24 74 61 50 52 24 32 52 23 59 19 100 14 71 50 74 30 30 1 8 53 58 88 37 34 40 45 6 53 53 99 60 38 23 18 88 90 18 42 4 21 29 61 27 97 1 16 17 96 67 24 58 6 12 44 59 49 25 77 75 65 5 55 67 33 21 70 95 6 64 54 18 12 93 60 50 100 46 99 77 11 48 30 48",
        "output": "26\n18\n7\n16\n0\n78"
      },
      {
        "input": "112 68 87 2 15 25 63 42 96 41 50 52 27 49 72 64 15 35 12 17 17 67 19 8 3 4 89 44 31 5 8 48 38 42 3 59 50 80 6 90 66 85 31 46 54 37 79 92 15 60 21 93 19 75 93 90 19 90 8 58 13 36 27 26 64 9 68 77 37 51 38 65 26 60 42 16 46 1 41 68 85 96 57 12 38 50 53 28 87 84 93 65 14 99 52 51 85 66 1 77 97 95 54 43 60 61 45 58 38 94 89 78 84",
        "output": "47\n23\n13\n2\n1\n141"
      },
      {
        "input": "146 61 7 58 38 36 7 78 48 87 45 6 3 43 82 31 44 12 72 31 94 70 58 76 83 39 80 80 40 53 22 43 3 38 96 20 98 18 59 91 48 65 94 51 40 54 89 100 24 63 28 66 35 54 97 11 2 14 15 19 23 56 84 77 72 60 63 22 95 4 68 57 23 8 35 36 37 20 23 69 5 94 97 4 11 20 85 37 71 100 28 7 92 12 40 90 33 82 65 4 8 56 58 35 8 29 14 30 3 83 53 4 36 97 93 99 35 16 1 54 47 20 97 100 46 29 86 52 27 2 32 74 31 64 12 18 4 38 5 30 94 65 37 46 96 43 18",
        "output": "61\n36\n10\n9\n0\n183"
      },
      {
        "input": "161 31 41 71 92 50 42 33 64 56 99 1 12 36 2 77 87 59 72 50 17 29 78 99 15 32 92 28 10 100 72 33 14 27 28 72 6 7 28 62 65 50 20 62 20 51 26 73 52 7 69 46 84 54 0 5 85 4 67 88 100 0 87 79 13 64 49 30 85 26 73 38 71 12 71 50 75 32 86 82 40 99 69 33 98 59 77 76 35 52 1 57 89 83 50 74 13 95 35 14 50 89 74 40 62 98 25 49 82 51 58 17 71 66 43 73 67 99 98 63 75 79 82 3 44 72 5 4 33 86 43 41 47 73 56 65 18 10 51 28 12 30 84 86 21 51 99 85 25 21 73 55 10 52 6 66 2 26 51 35 63 7",
        "output": "67\n38\n12\n4\n0\n201"
      },
      {
        "input": "180 86 54 44 65 34 24 31 10 63 16 19 85 61 19 8 91 42 45 55 19 70 51 99 52 99 74 48 68 95 22 50 86 62 77 46 55 100 71 82 49 34 29 100 37 87 56 10 6 57 20 17 85 35 20 10 90 47 69 59 84 97 8 9 58 37 52 16 98 32 54 66 14 4 62 8 91 87 64 32 88 0 80 7 15 8 41 30 79 59 58 31 15 21 55 94 28 28 50 77 84 18 78 26 39 48 8 1 56 51 45 63 3 85 75 11 100 68 28 66 85 80 99 64 22 16 70 18 66 93 58 28 22 85 37 90 54 32 44 68 13 47 44 97 79 63 98 13 20 23 31 96 57 49 33 2 59 21 99 17 88 44 12 66 43 65 51 23 76 23 18 46 15 14 67 43 78 56 59 62 94",
        "output": "81\n45\n10\n1\n1\n243"
      },
      {
        "input": "143 73 49 27 6 68 19 23 33 47 27 51 44 58 70 85 25 25 65 25 88 63 5 75 65 74 29 2 13 7 9 36 42 1 13 37 98 14 23 90 26 75 98 63 98 90 97 12 51 86 17 96 93 90 47 78 93 73 85 96 48 17 83 3 33 65 44 11 59 35 66 6 53 2 1 53 58 21 100 98 57 52 39 90 97 84 8 77 50 37 52 48 21 92 2 48 67 2 61 67 23 91 22 81 35 0 2 16 37 90 15 35 78 51 45 94 59 26 74 84 79 89 87 88 23 65 75 48 64 84 29 5 24 17 22 81 60 92 85 72 86 77 70 42",
        "output": "52\n33\n10\n15\n1\n156"
      },
      {
        "input": "153 14 17 91 40 64 44 84 76 5 52 97 18 6 87 5 70 62 95 42 2 36 11 59 10 60 49 95 3 84 58 40 6 82 1 54 2 21 78 33 34 20 20 80 1 3 12 29 51 98 53 63 87 30 82 25 17 34 100 95 46 43 89 84 8 99 98 45 92 14 52 48 100 18 84 98 24 79 14 43 0 66 56 58 9 83 62 50 99 5 53 19 0 17 25 28 91 4 71 26 77 28 84 11 4 41 35 50 86 94 39 3 34 40 31 9 89 45 17 87 49 15 34 77 26 6 51 58 7 56 42 49 98 35 35 87 44 85 85 80 28 27 17 68 87 100 54 75 68 50 40 40 31 69",
        "output": "65\n43\n10\n3\n1\n195"
      },
      {
        "input": "182 90 16 21 0 69 37 9 98 47 9 88 96 86 0 2 50 65 48 85 79 17 22 27 63 29 57 15 75 95 81 17 59 48 7 26 20 78 78 20 89 64 64 6 96 97 19 94 67 37 90 19 17 60 25 8 61 25 92 32 80 98 2 67 5 73 100 99 30 15 52 61 18 16 8 3 88 77 20 30 74 65 46 97 27 100 4 38 11 10 89 73 68 58 82 81 12 23 31 46 39 29 98 94 52 33 92 66 86 52 94 16 22 61 55 16 89 69 94 10 43 20 67 94 83 59 75 74 49 5 91 15 45 87 92 3 28 13 54 64 11 4 20 25 78 66 4 16 64 27 42 36 35 92 53 18 95 46 15 20 12 75 16 75 25 78 22 62 25 69 44 44 45 96 29 88 10 86 29 55 99 34 36",
        "output": "66\n49\n9\n1\n1\n198"
      },
      {
        "input": "144 32 45 58 71 25 35 4 52 12 19 94 27 51 94 9 54 1 93 100 27 92 49 46 76 6 51 21 19 27 82 75 60 45 3 2 33 23 15 20 46 62 68 60 3 74 54 86 67 71 72 63 26 92 54 49 21 64 45 6 34 74 58 86 87 42 65 99 84 74 27 8 33 82 3 97 60 26 96 17 2 2 81 73 29 27 68 13 18 89 87 74 50 46 95 11 20 45 35 59 71 4 91 2 15 16 32 28 92 43 76 91 57 26 99 64 98 12 19 63 6 100 38 51 41 36 25 34 77 45 7 98 21 62 89 91 29 10 25 48 16 27 56 11 23",
        "output": "56\n38\n7\n11\n0\n168"
      },
      {
        "input": "113 88 77 79 93 97 10 89 23 8 19 23 21 95 46 1 99 65 24 53 47 76 46 79 24 78 73 83 76 29 15 19 11 2 48 96 65 66 39 14 100 46 4 32 60 81 64 14 7 84 46 53 87 71 13 19 30 36 84 68 75 94 63 51 43 88 1 59 49 45 3 88 82 37 78 36 12 69 35 62 54 41 68 91 49 50 14 61 8 82 7 81 95 70 25 45 14 91 69 51 94 36 35 75 28 13 72 34 12 64 19 91 66 89",
        "output": "55\n31\n8\n1\n1\n165"
      },
      {
        "input": "108 15 34 80 28 61 47 48 17 60 80 4 10 12 67 40 91 33 6 94 33 89 13 56 52 59 78 89 13 45 37 85 37 55 84 70 31 47 52 4 34 77 85 43 44 86 98 59 83 54 11 52 79 1 18 69 47 61 25 82 28 81 19 73 94 23 66 11 57 91 37 65 27 28 20 68 76 93 69 67 77 32 79 4 15 48 42 26 24 26 36 96 100 62 37 90 59 9 92 55 22 19 30 81 14 40 14 62 85",
        "output": "46\n31\n8\n3\n1\n138"
      },
      {
        "input": "117 99 74 96 75 5 10 75 94 87 16 95 85 5 9 88 40 60 74 40 76 10 24 99 15 59 49 67 66 48 32 55 56 76 78 63 70 35 8 43 87 72 89 37 73 89 13 78 92 27 39 30 71 97 9 57 18 77 10 100 100 21 7 20 4 42 74 3 71 38 91 97 12 15 27 56 67 42 6 80 87 39 2 29 27 70 70 20 14 44 47 77 49 94 21 14 57 93 47 34 24 27 15 78 15 69 59 20 81 4 24 14 98 56 72 25 55 87",
        "output": "39\n31\n6\n1\n1\n117"
      },
      {
        "input": "104 99 59 19 81 13 69 28 40 11 66 6 81 75 53 44 25 1 93 74 51 41 44 98 2 44 16 94 49 15 29 35 49 69 50 94 81 61 33 63 36 98 2 99 34 39 64 80 15 60 2 88 25 77 20 32 4 44 18 44 18 87 28 35 25 86 46 51 52 38 44 25 0 87 15 64 81 46 26 41 46 17 53 90 21 39 15 3 4 13 4 37 69 37 92 53 63 71 59 89 44 2 39 29 46",
        "output": "46\n28\n7\n1\n0\n138"
      },
      {
        "input": "93 88 43 66 10 14 97 56 5 4 52 49 84 41 91 96 76 70 86 73 46 54 88 63 24 47 32 49 60 80 76 1 54 82 47 45 43 61 21 45 44 78 75 37 14 63 67 88 85 6 47 95 8 8 67 75 20 38 93 4 60 65 49 9 77 82 53 47 51 90 47 78 12 47 61 66 94 58 86 16 3 26 49 3 0 54 63 29 99 7 6 87 10 19",
        "output": "40\n24\n12\n1\n0\n120"
      },
      {
        "input": "89 29 97 67 81 12 52 4 37 97 65 38 26 70 13 43 82 16 30 40 80 47 10 44 79 21 85 82 27 13 64 92 48 45 40 24 28 57 46 78 93 91 37 31 91 97 26 68 82 59 89 61 83 64 19 34 54 8 72 47 1 42 18 67 78 44 70 52 43 4 41 78 38 43 27 69 94 69 36 93 0 15 9 6 72 1 2 40 65 18",
        "output": "31\n18\n6\n2\n0\n93"
      },
      {
        "input": "88 42 99 83 23 65 37 54 55 42 48 50 44 37 48 80 20 35 86 29 90 36 32 90 61 2 12 80 50 71 29 47 68 61 0 76 76 23 42 87 98 89 11 2 52 76 27 6 64 84 19 68 82 20 60 92 35 76 32 18 28 11 92 57 39 51 88 11 21 10 90 5 33 10 67 53 73 94 22 98 83 10 70 25 56 7 56 55 39",
        "output": "30\n26\n5\n2\n0\n90"
      },
      {
        "input": "84 27 40 19 22 34 75 12 21 74 17 54 38 69 70 98 15 13 88 5 74 1 84 75 72 15 66 9 94 72 30 14 99 48 45 92 47 83 5 45 20 53 72 16 31 62 58 71 13 11 76 45 71 85 80 12 83 42 20 78 1 49 74 12 33 5 23 24 10 88 0 75 69 60 77 95 55 15 75 43 29 74 89 88 19",
        "output": "22\n20\n6\n15\n0\n66"
      },
      {
        "input": "133 49 38 4 64 39 61 84 20 76 19 2 71 78 84 16 50 96 5 34 26 0 39 3 80 30 39 86 82 88 36 42 87 36 71 53 84 30 85 15 91 38 37 65 81 83 39 46 88 94 18 33 87 36 26 93 85 62 95 11 76 32 72 33 17 50 6 11 29 37 46 12 63 73 100 84 37 11 64 61 75 53 67 45 3 24 99 73 49 23 77 44 57 53 95 71 58 57 3 4 39 43 75 14 24 14 58 5 89 29 16 5 2 5 82 4 42 51 36 27 72 77 81 23 87 100 95 15 11 99 7 16 54 84",
        "output": "49\n35\n10\n7\n1\n147"
      },
      {
        "input": "3 89 36 18",
        "output": "2\n2\n2\n1\n0\n6"
      },
      {
        "input": "117 12 56 1 61 96 13 59 56 90 76 37 73 70 48 11 10 84 87 99 63 93 98 90 31 84 32 25 30 43 69 49 79 61 13 72 68 37 73 71 71 50 92 51 96 33 45 27 4 84 44 67 77 31 88 1 51 99 40 83 64 100 57 98 71 39 9 86 94 9 95 82 67 80 92 6 30 88 33 43 26 74 2 24 34 21 80 80 32 16 57 12 94 21 25 61 94 20 38 74 0 73 22 89 70 25 84 51 51 34 47 100 54 9 68 73 9 33",
        "output": "61\n28\n10\n5\n0\n183"
      },
      {
        "input": "134 28 5 34 80 10 93 97 100 60 31 92 59 70 48 67 30 63 72 95 83 79 92 7 25 47 96 54 4 9 94 30 61 22 78 3 100 15 95 41 73 37 64 37 97 89 89 13 39 38 37 40 26 28 26 59 91 59 85 72 41 29 56 42 23 16 33 48 32 16 70 11 31 45 18 61 31 49 79 14 1 18 12 87 55 71 71 80 40 19 67 36 67 13 90 88 56 17 13 28 100 32 36 78 45 49 29 55 14 42 75 40 1 71 11 100 22 38 8 84 71 36 20 27 36 37 68 58 35 98 52 69 35 29 75",
        "output": "56\n28\n10\n4\n0\n168"
      },
      {
        "input": "188 79 50 55 27 45 74 29 62 65 34 20 98 95 87 56 25 51 34 47 25 49 63 60 29 74 12 45 42 81 14 96 71 76 43 94 85 91 28 86 11 50 16 99 66 37 15 74 78 46 49 74 9 81 53 51 51 31 64 72 76 0 48 77 99 64 60 48 41 73 87 3 3 49 79 85 34 45 84 91 47 4 40 42 81 73 63 7 59 89 43 71 66 47 12 25 35 61 38 51 10 89 20 23 44 3 69 83 90 14 70 69 75 64 84 23 25 4 30 1 69 74 90 71 40 10 49 12 9 66 34 60 20 81 94 93 8 66 94 78 76 48 13 20 21 41 66 13 42 38 93 7 65 52 19 52 0 75 32 50 73 70 21 63 96 62 62 52 54 50 17 22 91 67 84 12 89 42 96 24 46 86 76 93 27 7 17 97 97",
        "output": "77\n43\n8\n12\n1\n231"
      },
      {
        "input": "153 82 97 12 42 98 55 66 5 80 51 13 97 90 51 85 100 98 49 99 57 7 4 36 29 1 18 5 84 26 34 29 8 62 68 44 46 64 64 69 31 84 29 7 73 8 56 64 88 12 92 10 71 30 15 33 97 81 56 31 45 69 82 59 4 75 18 16 29 57 46 53 46 10 22 33 93 58 21 88 86 30 55 100 35 39 37 48 91 26 73 16 93 21 23 3 67 68 56 3 23 12 68 51 91 80 72 68 7 72 90 77 52 86 88 95 13 0 90 10 70 21 17 51 69 41 31 21 33 27 37 8 44 93 35 22 90 18 15 62 93 67 88 1 60 74 1 32 27 9 7 47 59 62",
        "output": "56\n38\n9\n1\n0\n168"
      },
      {
        "input": "196 11 48 40 22 44 59 91 72 61 93 81 69 26 8 28 82 57 73 6 7 85 99 13 42 90 12 88 40 95 30 31 68 34 41 8 13 45 7 20 4 35 61 64 4 11 93 14 11 64 99 48 22 5 54 80 19 68 64 52 77 78 24 98 82 64 1 93 88 62 56 36 35 18 28 61 18 48 33 68 33 81 67 97 68 98 40 83 74 100 81 52 22 52 56 27 71 1 11 13 96 70 92 99 20 33 47 0 99 11 92 79 75 81 97 27 67 52 74 70 12 52 46 53 94 57 76 83 80 42 83 59 60 25 7 2 54 36 74 24 61 65 91 29 69 20 58 89 9 15 80 39 80 20 18 34 55 49 19 5 68 53 83 78 96 14 13 91 84 11 34 4 45 93 0 82 39 27 43 91 53 83 96 33 74 15 57 97 80 75 63 44 81 82 91 97 60",
        "output": "87\n47\n11\n7\n1\n261"
      },
      {
        "input": "102 32 51 0 64 53 17 5 78 65 1 15 24 87 17 38 10 78 27 31 6 89 52 56 9 53 32 75 54 42 99 18 58 95 0 49 47 34 61 36 10 92 51 18 98 67 6 70 100 83 42 47 61 43 31 21 0 7 92 98 87 100 46 76 79 34 12 22 21 67 49 41 81 39 68 70 24 82 77 38 23 78 47 70 97 29 82 3 35 82 46 93 62 62 50 42 72 12 100 63 97 31 19",
        "output": "46\n28\n8\n13\n0\n138"
      },
      {
        "input": "96 83 31 98 99 51 75 6 90 92 57 43 78 60 40 76 90 79 14 100 5 45 61 7 74 0 90 12 54 0 90 21 34 27 52 72 11 21 26 46 68 79 2 81 14 9 53 94 58 12 89 64 80 88 72 75 19 96 36 42 40 92 88 19 53 15 46 11 34 34 53 11 64 16 24 53 65 58 44 31 28 21 63 22 58 15 100 76 95 29 43 29 94 67 60 0 14",
        "output": "40\n22\n10\n1\n0\n120"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "6 80 79 30 31 80",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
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
    "id": "case-hysteresis-control-5",
    "topic": "hysteresis-control",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "電池負載保護",
      "en": "Battery load protection"
    },
    "description": {
      "zh": "控制器每分鐘讀取一次電流，用來控制保護裝置。為避免門檻附近的小幅波動造成頻繁切換，採用兩個門檻的遲滯機制。裝置初始關閉，控制器每次只使用當下讀值與上一分鐘的狀態，不預測未來，也不平滑讀值。\n\n關閉時若讀值至少50，立刻開啟；開啟時若讀值不大於15，立刻關閉。介於兩門檻之間時保持上一狀態。當分鐘的運作時間與能耗以更新後狀態計算，開啟一分鐘消耗5單位。統計開啟分鐘、狀態切換次數、最長連續開啟區段、首次開啟分鐘、最終狀態及能耗。\n\n讀值剛好等於門檻也觸發對應動作。重複達高門檻但已開啟不算切換；開啟後關閉即中斷連續區段。若從未開啟，首次開啟為−1，最長段和能耗為0。初始關閉不計一次切換。",
      "en": "Device starts off. Each minute read one value and update state using hysteresis thresholds.\n\nTurn on at >=50, off at <=15, otherwise retain. Count on minutes, transitions, longest on streak, first on, final state, energy at 5/minute.\n\nThreshold equality triggers. Repeated state is not a transition. Never-on first=-1 and streak/energy=0."
    },
    "variables": {
      "zh": "n 為分鐘數；a_i 第i分鐘讀值；s_i∈{0,1} 為更新後狀態，s_0=0。A開啟數、C切換數、B最長段、F首次、E能耗。",
      "en": "n minutes;a_i reading;s_i state, s_0=0; A on,C transitions,B longest,F first,E energy."
    },
    "definition": {
      "zh": "s_i=1 若 s_(i−1)=0 且 a_i≥50；s_i=0 若 s_(i−1)=1 且 a_i≤15；其餘沿用 s_(i−1)。A=Σs_i，C=Σ[s_i≠s_(i−1)]，E=5A。",
      "en": "s_i switches to 1 at upper threshold, 0 at lower; otherwise retains. A=sum(s_i), C=sum(state changes),E=5A."
    },
    "input": {
      "zh": "n 後接 n 個整數讀值；1≤n≤200，0≤a_i≤100。",
      "en": "n then n readings; n 1..200, values0..100."
    },
    "output": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "outputFields": {
      "zh": "六行：A、C、B、F（1起算、無−1）、s_n、E。",
      "en": "Six lines A,C,B,F (1-based,-1 if absent),s_n,E."
    },
    "sampleExplanation": {
      "zh": "範例一：依序更新裝置後，開啟3分鐘、切換4次，最長2分鐘，能耗15。",
      "en": "Example 1: On minutes 3, transitions 4, energy 15."
    },
    "hint": {
      "zh": "以單一變數保存上一狀態，切換後再累計。",
      "en": "Save previous state, then count."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nstate = 0\ncount = 0\nchanges = 0\ncurrent = 0\nlongest = 0\nfirst = -1\nfor i in 1..n\n    read x:Int\n    old = state\n    if state == 0 and x >= 50\n        state = 1\n    else if state == 1 and x <= 15\n        state = 0\n    if old != state\n        changes += 1\n    if state == 1\n        count += 1\n        current += 1\n        if first == -1\n            first = i\n        if current > longest\n            longest = current\n    else\n        current = 0\nsay count\nsay changes\nsay longest\nsay first\nsay state\nsay count * 5",
    "cases": [
      {
        "input": "6 50 49 15 16 50 15",
        "output": "3\n4\n2\n1\n0\n15"
      },
      {
        "input": "1 15",
        "output": "0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 50",
        "output": "1\n1\n1\n1\n1\n5"
      },
      {
        "input": "200 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50 50",
        "output": "200\n1\n200\n1\n1\n1000"
      },
      {
        "input": "185 24 34 83 92 99 82 61 72 40 89 67 31 65 18 43 98 41 77 83 36 90 100 83 38 99 52 60 46 35 63 46 74 55 48 69 62 53 12 9 0 71 71 97 91 48 77 59 28 2 97 93 38 19 3 49 16 18 29 18 70 11 28 96 88 60 59 10 99 39 13 33 75 61 5 94 21 18 69 62 14 77 56 17 78 2 11 27 99 16 28 97 32 81 30 40 13 30 50 11 28 13 68 25 56 50 59 26 51 89 61 73 59 60 17 2 12 95 21 30 88 19 53 76 29 30 23 72 92 17 9 87 59 67 35 64 33 3 31 36 23 61 41 7 70 10 40 75 60 73 90 41 33 67 52 87 11 18 76 7 57 38 18 48 88 31 29 84 67 89 69 95 15 6 7 36 58 40 69 73 31 72 44 9 44 17",
        "output": "138\n40\n35\n3\n0\n690"
      },
      {
        "input": "132 0 37 0 78 100 46 55 44 96 84 75 31 11 62 91 58 23 41 5 86 30 45 35 41 23 3 40 77 67 82 19 73 40 10 5 29 2 0 5 48 33 97 98 2 31 86 98 22 96 39 2 12 98 52 22 0 57 48 81 52 17 69 57 2 86 59 61 63 13 70 89 79 75 49 41 58 9 61 15 31 42 71 42 43 59 97 8 60 4 8 17 95 37 63 11 14 51 43 74 2 43 19 51 90 10 60 69 79 85 54 53 3 27 38 55 50 74 16 56 44 88 3 20 7 80 3 72 78 8 44 35 15",
        "output": "85\n40\n9\n4\n0\n425"
      },
      {
        "input": "186 94 12 17 51 8 1 30 74 98 43 96 69 72 44 26 6 53 78 63 34 40 92 45 62 66 45 81 79 87 30 71 36 59 47 86 89 72 74 31 53 79 13 95 33 20 15 79 56 35 68 9 68 1 70 41 80 84 51 78 26 7 24 64 40 87 95 23 26 89 75 62 79 22 12 46 45 78 49 26 46 16 58 84 8 51 25 88 4 52 17 48 65 93 69 94 54 47 60 47 54 97 19 87 94 34 5 32 59 62 14 12 15 43 58 66 78 35 76 58 84 5 81 18 59 51 2 91 3 17 94 55 70 96 59 27 93 55 51 75 90 12 70 99 33 68 32 44 91 67 58 80 27 56 83 66 24 2 47 0 46 80 16 54 61 81 87 71 63 88 35 38 3 8 58 57 96 57 5 78 66 53 63 53 32 52 96",
        "output": "151\n41\n25\n1\n1\n755"
      },
      {
        "input": "143 14 30 8 72 57 24 15 28 29 5 27 78 49 91 47 37 4 52 6 79 11 69 68 30 22 78 2 43 58 1 84 58 41 20 92 94 35 37 30 67 58 34 37 70 78 71 84 11 50 81 24 82 13 72 65 67 70 0 35 79 46 70 29 57 65 100 76 49 9 13 69 47 31 77 15 43 49 97 66 58 51 66 12 90 74 38 7 18 24 59 51 65 1 73 27 28 85 23 24 58 23 60 89 28 44 46 100 47 37 91 9 14 62 92 65 45 65 52 63 38 93 77 67 66 8 90 81 57 63 74 96 41 55 74 12 80 73 31 52 22 87 23 51",
        "output": "111\n35\n17\n4\n1\n555"
      },
      {
        "input": "58 81 88 40 7 3 93 66 47 83 58 56 19 31 41 5 53 97 73 24 48 88 76 38 44 10 91 81 49 13 26 39 99 65 7 5 61 21 42 4 71 9 75 14 29 91 7 21 94 33 55 42 35 50 69 4 70 28 75",
        "output": "42\n21\n9\n1\n1\n210"
      },
      {
        "input": "37 95 10 86 25 6 12 36 2 98 66 3 26 28 76 96 67 59 100 36 73 87 82 96 54 94 78 81 20 100 16 4 62 87 53 40 79 81",
        "output": "28\n9\n17\n1\n1\n140"
      },
      {
        "input": "159 84 57 35 16 64 54 19 79 53 93 49 33 6 0 70 84 99 59 7 34 32 61 53 45 84 3 16 69 84 77 67 43 93 90 0 80 27 61 53 30 72 97 0 39 72 72 48 34 0 40 1 11 50 44 55 96 2 100 46 73 64 9 55 64 41 98 42 82 2 81 20 28 42 10 88 42 38 42 42 82 59 75 100 21 75 71 18 45 21 32 12 58 90 76 68 39 26 70 24 63 98 7 98 77 52 22 41 50 47 9 41 13 70 4 52 96 34 92 48 67 79 27 0 77 9 85 89 1 83 79 30 99 27 1 64 66 56 42 76 20 23 50 51 80 51 81 25 96 81 17 39 30 100 35 82 67 39 66 24",
        "output": "131\n37\n25\n1\n1\n655"
      },
      {
        "input": "61 71 81 60 84 16 81 96 97 94 16 55 10 23 73 42 71 55 26 100 2 56 19 85 6 93 52 87 37 56 41 33 11 80 26 23 43 83 21 44 67 78 34 18 29 68 91 12 12 72 56 82 28 13 39 64 70 34 5 8 59 67",
        "output": "50\n15\n14\n1\n1\n250"
      },
      {
        "input": "64 13 86 35 40 63 12 60 64 64 68 7 18 80 73 35 26 0 6 98 68 79 87 16 64 55 84 91 60 15 91 56 75 5 2 88 46 22 59 86 14 5 90 66 16 10 4 50 18 4 78 82 44 35 44 11 57 18 16 1 11 39 63 58 56",
        "output": "46\n21\n10\n2\n1\n230"
      },
      {
        "input": "18 52 15 43 74 68 95 34 99 22 3 31 47 65 97 7 50 14 97",
        "output": "11\n9\n6\n1\n1\n55"
      },
      {
        "input": "30 92 66 81 34 14 27 93 98 83 69 56 72 4 63 32 21 1 58 26 40 80 62 56 88 100 67 16 57 3 48",
        "output": "24\n8\n11\n1\n0\n120"
      },
      {
        "input": "134 74 27 62 86 70 97 87 55 94 8 90 90 19 96 17 71 53 5 63 39 19 66 86 42 52 49 97 1 23 80 59 34 17 23 47 4 7 5 51 78 8 52 71 53 86 88 46 6 99 9 46 79 20 72 87 57 27 26 9 2 0 40 76 52 31 82 66 20 46 77 83 21 76 15 23 2 94 28 28 40 7 44 81 5 44 100 44 76 43 55 36 16 66 76 77 72 26 23 98 15 50 34 46 20 90 65 54 36 53 11 88 92 13 70 80 78 55 56 44 57 82 0 89 4 30 30 91 14 0 91 27 79 34 2",
        "output": "102\n36\n14\n1\n0\n510"
      },
      {
        "input": "118 1 56 34 27 16 97 76 99 32 29 50 72 70 87 26 66 25 44 12 41 76 95 88 88 36 40 31 72 4 89 86 62 62 27 32 80 63 65 93 92 38 67 84 7 45 28 92 93 9 76 2 50 96 91 67 96 2 20 20 76 90 55 95 32 77 93 21 30 36 21 89 30 38 8 64 70 84 24 32 98 91 63 43 39 94 42 34 76 31 96 44 93 47 37 20 42 12 78 45 65 60 17 25 41 72 37 25 51 71 85 10 55 55 13 90 9 37 5",
        "output": "99\n22\n22\n2\n0\n495"
      },
      {
        "input": "11 58 56 14 12 20 74 2 57 50 5 41",
        "output": "5\n6\n2\n1\n0\n25"
      },
      {
        "input": "58 43 19 33 6 90 17 8 99 78 91 90 89 50 42 87 49 35 59 25 24 5 44 9 42 67 94 78 81 96 66 80 72 3 44 59 82 95 91 76 43 97 24 61 12 44 98 69 98 60 45 79 90 40 95 89 86 60 15",
        "output": "44\n10\n13\n5\n0\n220"
      },
      {
        "input": "6 58 34 4 15 84 50",
        "output": "4\n3\n2\n1\n1\n20"
      },
      {
        "input": "120 81 34 23 13 72 35 84 78 98 34 14 27 88 90 7 43 31 29 18 31 56 90 57 67 67 63 13 92 25 49 68 95 16 99 88 66 18 61 20 50 52 77 35 25 99 41 63 30 77 27 62 10 7 37 46 73 41 51 69 90 13 42 9 62 77 54 50 40 16 39 38 41 41 81 64 67 96 22 3 76 19 3 29 19 7 11 27 63 36 67 45 26 10 98 4 69 96 7 24 58 61 85 66 60 37 58 77 1 17 96 59 71 59 17 26 79 19 28 23 80",
        "output": "90\n25\n24\n1\n1\n450"
      },
      {
        "input": "179 52 87 27 99 28 60 31 19 21 67 74 32 46 70 22 78 29 40 61 28 64 51 76 22 71 17 22 91 14 91 62 4 43 34 90 87 3 40 3 88 93 88 83 87 84 45 49 66 88 11 57 29 23 69 8 39 16 10 34 48 10 0 57 15 65 24 81 21 67 7 1 69 66 45 89 83 69 92 65 60 36 54 80 68 11 65 32 57 35 57 17 17 79 49 9 44 29 95 66 83 30 69 0 36 31 36 43 47 6 54 87 75 66 32 0 18 55 76 79 26 65 67 1 95 2 62 79 66 58 74 77 96 67 31 23 74 7 26 18 10 99 87 61 93 55 6 66 87 34 8 11 10 68 90 56 72 64 85 28 16 41 2 29 10 19 63 49 78 65 5 20 78 77 64 17 54 77 29 15",
        "output": "130\n38\n28\n1\n0\n650"
      },
      {
        "input": "160 5 46 78 87 74 20 78 23 87 79 18 97 80 9 16 24 98 4 11 52 18 34 77 38 91 0 97 64 98 56 50 14 85 44 53 37 28 15 80 16 95 42 14 58 59 27 11 51 87 69 1 13 15 100 55 75 0 18 48 88 70 46 65 78 55 25 84 70 31 74 23 93 39 81 100 23 56 84 76 66 25 46 66 92 54 61 50 51 81 72 28 46 50 49 27 69 75 100 66 85 30 33 88 83 83 44 48 73 43 2 37 61 23 3 95 24 72 1 83 16 42 34 84 25 77 20 85 82 66 29 53 4 8 100 88 11 1 87 48 50 86 8 13 76 65 77 54 68 49 78 2 12 92 8 80 72 84 1 63 37",
        "output": "128\n37\n50\n3\n1\n640"
      },
      {
        "input": "92 70 44 55 83 7 67 88 3 93 75 48 31 32 91 74 93 71 40 69 11 70 97 64 60 7 84 99 2 50 79 7 64 41 6 85 36 50 91 91 98 76 38 40 37 96 51 63 20 71 21 14 18 26 68 75 100 84 63 66 42 9 14 87 54 43 54 40 67 75 69 10 16 65 22 45 34 12 41 92 36 38 12 79 76 40 73 38 78 4 93 2 21",
        "output": "72\n28\n16\n1\n0\n360"
      },
      {
        "input": "18 35 6 69 37 50 92 30 60 24 100 9 19 33 42 59 9 100 30",
        "output": "11\n5\n8\n3\n1\n55"
      },
      {
        "input": "174 97 88 54 34 35 65 41 75 58 54 6 42 31 93 47 60 67 30 4 22 45 25 8 46 10 82 91 37 2 35 96 65 52 79 55 87 11 62 50 92 69 32 21 93 85 12 8 56 48 62 65 79 17 59 77 13 47 72 82 82 2 35 41 83 83 58 85 62 97 80 11 48 65 9 61 70 18 2 36 46 69 87 76 78 12 50 23 9 52 28 94 96 31 78 52 75 39 61 79 33 77 90 73 76 17 88 4 43 71 51 7 88 90 89 38 48 9 39 56 51 73 65 53 90 97 6 46 61 45 90 67 26 77 72 54 32 7 63 77 92 82 19 41 9 54 17 71 42 41 15 62 77 87 12 41 52 12 63 85 29 94 81 3 93 85 54 63 84 46 33 79 83 87 55",
        "output": "132\n45\n18\n1\n1\n660"
      },
      {
        "input": "179 100 60 61 5 69 84 80 28 41 91 1 19 71 89 50 59 24 58 33 49 37 22 85 1 18 69 11 59 61 17 81 29 19 96 79 77 82 73 83 13 12 97 62 90 12 37 60 0 65 83 12 66 1 76 36 46 34 26 3 44 81 7 7 91 97 20 80 38 67 70 83 68 76 57 40 34 59 58 62 78 42 90 13 39 77 62 22 72 62 4 36 5 80 89 17 35 23 56 20 53 56 12 79 30 36 26 73 76 67 60 10 86 2 63 13 67 92 54 87 33 33 1 25 85 97 92 72 51 64 11 23 96 25 66 8 23 21 6 14 18 90 47 28 66 71 69 20 40 5 78 86 65 3 43 99 74 54 42 19 67 43 58 51 42 84 54 22 54 65 3 15 8 71 19 24 97 28 46 20",
        "output": "137\n47\n19\n1\n1\n685"
      },
      {
        "input": "16 47 98 21 93 50 84 84 45 62 67 79 58 64 44 38 87",
        "output": "15\n1\n15\n2\n1\n75"
      },
      {
        "input": "31 44 6 18 24 58 35 61 52 78 93 79 35 6 31 17 58 46 24 39 61 93 22 11 35 89 62 21 76 1 60 46",
        "output": "21\n7\n8\n5\n1\n105"
      },
      {
        "input": "181 62 81 92 79 30 40 65 62 24 0 62 10 36 40 82 40 75 48 91 38 74 53 57 77 36 47 0 22 21 55 25 43 67 92 44 8 96 97 45 19 57 92 25 39 87 87 14 29 8 82 37 10 36 14 28 77 24 93 61 96 70 13 57 93 73 15 27 22 74 75 6 46 66 99 89 86 0 57 81 17 11 43 43 16 33 68 20 20 80 50 20 59 95 75 78 54 49 61 80 51 86 52 4 45 49 21 8 62 73 1 44 16 94 72 72 22 29 61 12 91 17 37 20 40 15 46 34 100 6 63 28 35 89 10 65 18 99 60 63 70 86 28 91 96 16 47 66 96 15 50 19 52 56 51 42 49 14 81 94 36 3 85 74 33 63 40 70 50 6 68 87 60 89 86 4 65 89 81 43 27 0",
        "output": "134\n46\n17\n1\n0\n670"
      },
      {
        "input": "126 31 68 9 86 12 41 61 82 20 18 47 22 16 24 2 27 54 29 61 4 41 54 13 86 93 74 73 0 27 35 27 90 94 99 93 91 75 55 92 14 97 41 98 2 40 97 36 72 30 33 51 85 15 48 55 97 66 14 70 73 14 43 58 86 22 80 16 13 24 86 16 100 22 48 59 81 13 65 7 76 56 21 67 16 52 1 88 41 40 19 34 92 89 94 75 61 80 60 93 73 88 7 14 6 91 14 84 39 90 60 95 36 59 63 85 94 13 40 51 90 62 70 74 82 23 51",
        "output": "94\n37\n15\n2\n1\n470"
      },
      {
        "input": "197 4 5 65 29 68 23 53 50 71 22 65 79 95 3 16 91 74 27 5 98 70 2 59 71 74 65 79 41 97 76 95 14 99 78 15 36 81 32 21 54 63 47 67 92 87 82 10 4 92 4 93 77 0 64 10 35 75 15 13 34 21 88 21 31 41 64 35 16 70 49 86 29 30 90 23 26 91 39 8 87 17 100 57 12 1 74 32 14 41 73 74 98 71 90 39 100 24 67 29 77 78 38 77 51 57 10 87 24 10 70 19 0 77 83 38 75 82 50 15 46 57 19 0 33 88 98 80 31 52 65 92 19 19 9 0 72 92 62 47 86 78 57 48 33 92 87 51 50 26 27 17 40 80 45 94 82 40 13 97 47 28 97 18 47 100 100 31 16 40 9 35 54 55 73 33 97 98 93 3 10 0 7 75 90 8 44 71 47 35 26 49 93 66 51 96 59 87",
        "output": "155\n47\n22\n3\n1\n775"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "6 50 49 15 16 50",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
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
    "id": "case-inventory-ledger-1",
    "topic": "inventory-ledger",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "體育館球具借還紀錄",
      "en": "Sports equipment ledger"
    },
    "description": {
      "zh": "管理員以整數紀錄球具的庫存，庫存上限固定為40。每筆交易是有號整數 d：正數表示歸還，負數表示借出，0表示只查詢不改變。交易必須按輸入順序處理，前一筆成功後的庫存才是下一筆的起點。\n\n如果交易後庫存會小於0或大於40，整筆拒絕，不允許部分完成，庫存保持原值；拒絕後仍處理下一筆。成功的正數加到入庫總量，負數的絕對值加到出庫總量。統計最後庫存、成功入庫出庫總量、拒絕筆數、首筆拒絕位置及歷史最高最低庫存。\n\n初始庫存亦納入最高與最低值，拒絕的假設庫存不納入。0是有效交易但不增加出入庫量；恰好達0或上限均合法。若沒有拒絕，首筆拒絕輸出−1。最後庫存必須符合初始+成功入庫−成功出庫。",
      "en": "Capacity 40, initial s. Positive signed transaction adds, negative removes, zero leaves stock unchanged. Process in order.\n\nReject the entire transaction outside [0,40], no partial. Continue afterwards. Count accepted inbound/outbound, rejections, first rejection and historical extrema.\n\nInitial stock counts in extrema. Zero is valid; boundaries inclusive. No rejection => -1. Final equals initial+in-out."
    },
    "variables": {
      "zh": "n為交易數，s為初始庫存，d_i為有號變化；S最終庫存、I入庫、O出庫、R拒絕數、F首次拒絕、H/L極值。",
      "en": "n transactions,s initial,d_i change; S,I,O,R,F,H,L results."
    },
    "definition": {
      "zh": "候選 x=S_(i−1)+d_i；0≤x≤40 時 S_i=x，否則 S_i=S_(i−1)。I=Σ成功正 d_i，O=Σ成功負 d_i 的絕對值；H=max(S_0..S_n)，L=min(S_0..S_n)。",
      "en": "If candidate x in [0,40] accept, else retain previous stock. Sum accepted positive/negative magnitudes; extrema over S_0..S_n."
    },
    "input": {
      "zh": "先輸入 n s，再輸入 n 個 d_i；1≤n≤200，0≤s≤40，−40≤d_i≤40。",
      "en": "n s then n changes; n1..200,s0..40,d ±40."
    },
    "output": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "outputFields": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "sampleExplanation": {
      "zh": "範例一：依序交易後庫存0，成功入庫40、出庫40，共拒絕2筆；最高40、最低0。",
      "en": "Example 1: Final stock 0, rejected 2."
    },
    "hint": {
      "zh": "拒絕時使用 continue 或分支，避免更新庫存。",
      "en": "Keep stock unchanged on rejection."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nincoming = 0\noutgoing = 0\nrejected = 0\nfirst = -1\nhigh = s\nlow = s\nfor i in 1..n\n    read d:Int\n    next = s + d\n    if next < 0 or next > 40\n        rejected += 1\n        if first == -1\n            first = i\n        continue\n    s = next\n    if d > 0\n        incoming += d\n    else\n        outgoing -= d\n    if s > high\n        high = s\n    if s < low\n        low = s\nsay s\nsay incoming\nsay outgoing\nsay rejected\nsay first\nsay high\nsay low",
    "cases": [
      {
        "input": "5 0 40 1 -40 -1 0",
        "output": "0\n40\n40\n2\n2\n40\n0"
      },
      {
        "input": "1 0 0",
        "output": "0\n0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 40 1",
        "output": "40\n0\n0\n1\n1\n40\n40"
      },
      {
        "input": "200 40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40 -40",
        "output": "0\n0\n40\n199\n2\n40\n0"
      },
      {
        "input": "111 29 39 0 5 30 3 33 21 24 16 40 18 -33 -35 -35 12 22 16 -18 26 -40 28 -19 19 -27 -20 9 16 37 30 9 -20 -7 14 14 34 17 -21 26 -26 33 -23 -16 26 34 1 -15 25 24 6 26 29 -21 -5 22 -39 -26 -6 8 -17 20 17 14 8 -11 26 -14 38 -25 39 -40 8 -18 -1 34 -27 6 26 -40 25 2 19 -1 -24 -22 -25 -10 -7 31 -18 24 -17 12 24 -1 -40 -30 23 -40 -21 17 -40 -27 22 9 38 -9 -40 -15 12 34 0",
        "output": "19\n468\n478\n52\n1\n40\n0"
      },
      {
        "input": "34 14 32 8 -35 15 4 -8 -29 19 -19 -24 27 22 -9 -4 37 29 -10 -11 -6 -4 10 29 16 37 15 -17 -21 18 -12 18 -20 33 13 -26",
        "output": "12\n177\n179\n13\n1\n39\n0"
      },
      {
        "input": "43 39 -26 21 24 5 -16 -1 -23 18 -2 25 40 33 -38 -28 -5 -18 29 36 31 3 -19 -5 -34 -17 23 4 24 37 -5 18 22 26 9 37 -25 -25 39 15 -6 -30 26 -16 1",
        "output": "8\n128\n159\n22\n3\n40\n0"
      },
      {
        "input": "185 16 -16 -14 -16 -36 3 -21 13 -38 13 -32 31 -17 -17 7 -1 2 12 -39 2 25 28 18 -37 5 -17 8 1 12 -29 -25 16 -17 -39 -5 -26 32 6 -2 -28 -10 3 23 -15 17 -40 38 -25 11 23 -2 -12 -39 -11 -30 3 -27 -10 33 34 29 -8 -38 20 14 33 24 13 -13 23 -13 18 38 7 18 35 26 -34 -14 -7 37 25 24 21 -25 -1 -17 -2 26 -1 39 35 16 21 22 -12 -8 -13 -14 18 34 17 15 26 -7 -7 15 -21 -11 -37 -1 -2 -27 27 -35 -6 -8 -21 -30 33 -1 27 -4 -37 35 -9 -36 27 21 -4 2 36 17 23 40 33 -26 6 -39 -27 -23 -18 -29 10 10 18 -38 11 -10 36 -28 1 -22 40 -1 13 31 -34 -32 -15 -31 23 9 38 -31 32 -6 37 31 -24 25 -40 29 -8 10 -37 2 19 -1 9 -7 8 25 39 -26 9",
        "output": "18\n557\n555\n96\n2\n40\n0"
      },
      {
        "input": "6 15 -33 -4 10 19 28 -21",
        "output": "19\n29\n25\n2\n1\n40\n11"
      },
      {
        "input": "183 5 -27 8 28 -38 17 -39 9 -20 -17 -29 -39 -21 -15 22 8 -4 -22 30 -40 18 -33 3 -9 10 19 -19 27 28 -21 22 38 8 -37 -31 35 -32 -5 -24 -32 34 16 -13 36 -28 -12 -10 3 -33 30 30 -6 -36 30 -24 -24 -35 7 -29 7 -13 -5 7 -14 11 31 -22 27 22 -26 9 -9 -26 -22 36 -23 -7 21 9 -37 -25 -40 -3 3 -27 8 30 0 5 6 -6 1 8 36 13 26 -32 36 -30 37 20 2 7 1 29 -36 33 31 -22 37 -5 7 0 17 -32 3 30 29 -10 -28 34 -6 27 36 37 35 -1 -26 2 32 -35 21 -20 18 -7 -38 36 33 -30 33 27 37 35 -18 -21 1 3 -20 -32 20 33 -10 -1 -33 5 26 12 -3 -24 -38 -40 -23 -32 24 21 37 -3 -17 -3 -22 -38 36 -5 -29 -33 -38 29 -15 4 -15 5 35 -5 20",
        "output": "29\n678\n654\n90\n1\n40\n0"
      },
      {
        "input": "157 6 34 -21 11 22 -3 6 -8 5 15 -10 -31 22 -36 -13 -12 18 21 11 25 -4 -6 13 -8 24 -22 -36 15 -36 -5 32 27 -6 -23 -20 25 35 16 29 -1 -27 -3 -11 -5 -31 -23 -33 4 6 16 12 32 -28 37 -16 29 17 -3 0 35 -34 -25 12 17 -1 17 11 20 -29 6 -4 -26 21 21 -14 -16 0 -36 35 -5 -1 -13 -29 -23 -18 -2 -25 38 18 -15 -9 -12 7 -25 -14 12 -22 -26 16 -33 2 25 -32 8 -12 -15 22 6 33 12 -21 4 -2 -27 -5 -32 21 -17 37 5 -3 -28 -12 -38 -16 -40 38 13 -40 31 9 -26 24 -10 15 -23 23 34 14 -1 2 19 36 -35 -19 32 -36 -34 24 -32 -17 35 4 -31 -25 34 22 -17",
        "output": "14\n640\n632\n65\n4\n40\n0"
      },
      {
        "input": "171 17 16 25 -3 -28 -17 32 -35 -23 32 -7 32 2 2 -6 14 -3 39 -21 20 -21 -19 2 -11 18 1 14 -16 8 2 12 7 -9 9 5 3 -21 31 20 -36 21 -6 15 38 14 29 2 15 -21 -26 40 -16 -3 -20 1 -31 14 37 -24 28 32 -11 -28 -26 24 2 -22 -12 -25 -3 17 19 -12 -5 25 -28 -27 23 -7 -18 5 21 -33 -24 18 -2 27 -37 -21 -1 -9 12 -39 23 -6 -16 -37 29 1 27 29 38 -24 -20 39 -17 20 -23 10 -16 -36 -14 31 -10 16 4 4 -35 11 23 40 -21 27 -10 -16 -30 26 23 16 38 9 19 22 -16 -6 -21 -35 -27 34 -33 24 -15 -31 -24 33 34 17 -34 3 21 37 -6 25 -27 -15 -30 28 36 -19 33 16 -6 14 3 -8 -21 35 -13 -27 -20 3 -36",
        "output": "12\n669\n674\n78\n2\n40\n0"
      },
      {
        "input": "88 28 8 -21 13 14 1 3 38 -18 39 3 -25 -19 23 -32 -3 31 -39 36 -16 15 40 10 -28 19 27 1 -17 1 -32 -15 -24 12 -13 2 25 18 -22 -35 -25 11 33 36 9 -21 -40 21 -20 -40 -7 11 -27 35 28 0 31 -4 -31 36 14 -1 35 -6 -35 24 8 5 35 0 -3 32 -31 -1 -24 14 -20 -37 -30 28 5 -36 30 8 -32 30 29 -24 30 -26",
        "output": "7\n293\n314\n41\n4\n40\n0"
      },
      {
        "input": "157 18 -39 18 20 -14 30 -22 0 35 -19 7 6 -2 29 3 -11 28 -18 2 -9 -13 39 -29 11 40 17 -9 -18 8 9 10 -30 -33 0 33 -24 31 -11 8 -1 18 -14 -1 -31 4 25 6 30 -22 -5 10 25 -22 29 12 14 35 -1 -33 37 -18 -31 0 -16 -22 -19 5 -39 4 -6 30 17 25 24 25 24 35 27 -19 -10 -39 27 12 37 34 -7 32 -11 -28 -22 -32 -1 10 11 -4 -31 -12 -35 40 -27 4 15 20 32 32 32 -38 3 34 -22 -24 24 5 14 35 37 -38 0 -26 17 -35 11 9 17 -13 -3 -34 -7 24 -33 28 7 12 -7 -34 -12 35 -33 10 31 17 -12 -35 25 2 28 11 8 -21 -32 10 -18 23 -37 31 13 9 -34",
        "output": "0\n523\n541\n74\n1\n40\n0"
      },
      {
        "input": "18 7 23 3 0 -10 26 -33 -7 38 -14 -6 36 -32 -31 -30 -17 -11 14 -10",
        "output": "10\n76\n73\n8\n5\n38\n2"
      },
      {
        "input": "193 21 16 25 7 -13 -28 18 -24 -18 -18 -17 38 -27 -12 -26 0 5 -22 10 -9 -12 10 27 3 -33 10 24 17 4 -27 10 35 30 5 -22 -34 20 40 38 -3 -2 -37 37 -30 -20 -29 -29 28 -3 -40 -39 38 2 -28 -38 3 -33 2 33 5 -2 39 -17 17 -35 -17 18 -16 35 -10 -11 36 22 -8 -40 -13 34 -15 32 -8 -4 24 -27 -1 -30 -4 32 8 -22 29 -23 0 -18 36 4 -2 16 -5 2 -15 23 -7 -29 9 -26 -27 26 31 27 -24 -30 36 36 -7 17 14 10 -36 -3 5 26 -25 -30 22 -4 2 24 -31 34 36 20 -14 23 24 16 2 -25 1 25 -16 -6 4 -40 -15 -6 22 -27 36 14 14 4 -22 -3 -27 -28 -31 -17 20 32 32 6 -37 -20 -21 -14 -23 7 11 -17 12 -12 36 2 23 34 -18 1 -27 25 -34 -39 27 32 3 -2 3 -22 17 -12 13 36 -2 -27 35",
        "output": "21\n719\n719\n87\n2\n40\n0"
      },
      {
        "input": "51 28 -26 3 -38 -24 -34 39 -9 -31 29 -15 16 -16 -38 36 24 -19 -1 -15 29 23 13 16 8 -36 37 21 -12 -33 11 -31 -33 38 4 36 -10 17 -31 -8 -37 -10 1 36 -6 -2 8 23 -30 -21 29 39 40",
        "output": "32\n215\n211\n26\n3\n38\n0"
      },
      {
        "input": "129 1 14 37 -17 -25 -9 33 -8 -3 -14 -8 14 -2 30 3 1 -32 16 31 27 -30 -7 12 -37 -10 4 28 -12 -10 -4 -20 12 -34 -29 -36 27 13 13 29 1 -35 14 -23 -30 6 27 6 -24 -33 -28 23 35 -32 -35 -20 37 -34 -14 8 32 27 21 30 -2 -32 39 7 40 -21 -30 4 -28 -40 -15 3 -11 34 29 27 32 40 -33 36 20 -12 -29 -22 3 38 -13 24 -18 21 32 -1 30 2 35 16 -40 27 6 -37 -13 -37 11 -11 -29 -17 1 -25 -40 7 -38 -40 11 -6 -6 -18 21 -22 -12 -33 35 -20 -2 -18 10 4 -9",
        "output": "10\n424\n415\n64\n2\n40\n0"
      },
      {
        "input": "95 18 16 34 -10 3 19 -28 6 -20 -36 5 25 24 -10 28 22 28 -8 -1 -34 14 -32 29 2 -32 20 23 -14 40 -17 16 36 -30 12 -19 -36 27 35 35 24 14 -40 -28 -20 4 -21 6 1 -16 30 -3 -37 -31 39 29 -30 -38 10 -36 -19 20 -34 -5 35 5 -10 -31 -35 28 3 30 3 29 24 -22 -19 -2 24 -4 35 -9 -14 7 1 -19 -14 12 -34 -33 18 -39 -13 -30 -21 7 23",
        "output": "25\n295\n288\n52\n2\n40\n0"
      },
      {
        "input": "175 37 34 7 -19 20 -16 -25 17 2 -16 37 31 -21 36 14 40 10 -11 -3 33 12 -1 -39 -11 -13 -21 20 23 -24 -31 27 -40 23 8 -27 16 -5 23 30 40 30 -40 -40 7 -27 14 -5 -6 -27 -11 -24 -31 10 -35 10 -39 -1 34 -24 33 1 -7 18 -32 5 -23 16 37 -37 -40 8 -20 -23 -25 -31 -20 -29 20 10 -3 40 11 -29 4 -32 -26 -25 -16 38 -37 17 -37 26 35 13 21 26 -38 -7 -12 11 27 1 -23 -18 27 12 -4 28 -35 -25 -20 33 -21 -8 -12 20 40 -19 -14 17 -26 14 -20 33 -1 25 33 -22 -8 -39 28 10 8 -40 -2 18 -14 -31 14 -35 39 4 19 -32 -6 -34 37 10 9 22 -22 16 22 33 -28 10 35 -22 16 25 -24 -15 19 6 2 28 2 15 -29 -14 11 17 -25 -19 29",
        "output": "37\n622\n622\n93\n1\n39\n0"
      },
      {
        "input": "10 11 30 -1 10 8 31 37 -30 35 -19 27",
        "output": "36\n45\n20\n5\n1\n36\n9"
      },
      {
        "input": "127 23 17 -38 -29 -21 6 5 -32 -10 -6 34 8 -40 19 6 23 -5 -10 0 -2 -16 16 -11 -39 13 -18 6 -18 8 -9 11 14 -7 28 9 5 18 4 22 21 21 -39 -15 -40 25 8 -18 -6 13 -22 10 -29 2 24 17 -37 14 32 -37 -10 -34 -37 11 -35 -7 -27 -2 34 24 -36 -30 -10 27 23 36 2 22 -27 -40 8 -38 -2 -35 -37 -24 33 22 28 38 -39 -9 29 32 -35 -26 -12 -1 -29 -7 7 -23 3 6 28 29 -2 2 28 -22 1 -18 3 -31 -13 -2 8 -11 39 6 40 16 38 -1 -10 36 -25 -17 17",
        "output": "30\n412\n405\n60\n3\n40\n0"
      },
      {
        "input": "183 16 -30 6 20 12 30 -31 -12 -40 -16 30 29 -22 -23 26 9 29 26 -11 31 -15 -2 29 8 -26 -17 -30 34 35 -33 15 3 1 -3 13 -2 -19 -28 -38 31 33 17 -14 -23 -5 7 22 -31 -30 17 -38 -8 14 -14 39 -16 17 19 -16 -23 17 18 26 -5 35 -16 33 -3 29 38 -40 -11 27 -37 -8 22 -6 -13 26 -36 27 -38 -5 -21 34 1 -14 39 -20 3 -8 39 19 -10 -1 9 22 -30 -22 -7 40 -5 -40 -33 -35 20 40 -14 11 -39 31 -3 24 -5 -15 0 1 9 -16 33 20 -2 -9 -38 40 18 -4 -26 17 14 38 7 27 25 13 -17 22 -34 4 15 -17 15 -11 -38 -14 -9 23 -33 -19 40 -35 -11 11 -5 -26 -30 12 -36 -4 -20 -32 17 -22 -19 12 -2 -28 1 29 -18 -40 -15 13 17 -17 -8 33 24 10 -27 35 -11 0 -36",
        "output": "1\n640\n655\n88\n1\n40\n0"
      },
      {
        "input": "125 31 -39 -17 -22 -38 -3 -33 -20 9 -10 -16 -29 3 38 10 -30 2 40 -19 -19 -26 -9 16 17 -34 -13 -20 -29 34 11 -39 -9 -17 29 29 -13 -35 -4 -14 -19 -21 24 -28 2 -40 31 7 8 40 18 6 -5 -15 33 36 28 37 20 -34 -1 -9 5 -12 11 9 -31 -15 -2 2 -21 30 -35 31 -19 -27 38 -2 9 10 -4 -40 -32 10 -27 -25 16 13 40 19 13 -2 -28 17 13 -20 -35 17 -40 -16 -37 18 -29 -3 2 -14 -34 0 -1 3 21 -30 -12 6 -9 -37 -3 -28 -33 -8 -39 -33 -37 13 4 15 -21",
        "output": "15\n409\n425\n62\n1\n39\n0"
      },
      {
        "input": "52 0 -32 -32 24 29 -30 -3 6 -14 24 -15 14 36 15 -9 28 -22 36 12 1 -20 29 -7 34 -11 -10 10 13 -16 -18 13 0 34 7 15 22 -19 32 -3 -3 26 38 -8 -23 34 10 -12 12 0 -39 4 -38 40",
        "output": "37\n202\n165\n23\n1\n40\n0"
      },
      {
        "input": "78 9 -4 10 -25 -39 2 11 32 7 6 -10 11 28 40 22 -9 -6 37 -14 -38 6 -23 -23 4 24 7 28 31 -26 39 -6 9 -26 -19 30 36 40 10 -30 19 -4 21 -13 18 32 5 -6 19 -32 40 -23 17 6 23 20 -5 34 -37 -35 8 -21 3 7 -10 17 17 -12 21 -23 -26 -16 -24 -39 7 -38 -13 38 5 -18",
        "output": "16\n229\n222\n39\n3\n39\n0"
      },
      {
        "input": "17 2 -7 -16 37 23 -22 -22 -13 28 -3 29 -26 -30 6 31 -30 -26 9",
        "output": "19\n111\n94\n7\n1\n40\n2"
      },
      {
        "input": "34 26 7 -16 -6 -14 -13 14 1 -37 13 34 36 -16 26 24 7 -3 39 -34 -19 38 -31 11 10 -10 36 27 -37 24 -12 36 -13 8 -26 4",
        "output": "19\n75\n82\n18\n4\n39\n7"
      },
      {
        "input": "118 35 32 26 11 -21 -18 -35 5 17 -16 11 11 -13 27 -9 -27 -10 38 9 5 -13 -21 12 -15 -38 -33 25 -17 -26 -34 -14 34 -32 -34 -26 -31 -17 14 39 -16 13 1 10 -34 37 2 22 -13 -22 -29 -1 29 33 33 29 -22 -40 -20 -3 -31 -30 -29 15 -17 -28 18 -38 -6 3 -25 37 20 -14 -8 25 -10 -1 12 16 23 8 -23 27 6 33 33 7 -12 -14 -37 19 -8 20 -22 8 -1 -32 -25 37 -38 -2 -31 -16 31 15 30 -18 11 -35 12 2 -2 -29 35 39 2 -35 4 -27",
        "output": "8\n378\n405\n60\n1\n39\n1"
      },
      {
        "input": "187 37 -7 -25 -30 -13 -32 16 10 -15 14 1 -28 -27 26 9 -32 35 -23 5 -35 -34 -18 -37 39 11 -34 -36 -18 -16 25 15 -8 -24 14 -36 -19 22 14 35 14 15 -1 31 32 -28 10 25 39 22 27 -16 5 -3 -27 -35 -22 21 0 -39 -8 -20 -38 -9 21 -10 -30 -10 16 -11 -31 8 -17 -24 -27 -26 -21 1 -6 25 6 1 29 -17 16 -11 -23 9 6 1 -14 -19 -22 21 10 9 -28 27 -27 25 -30 -15 -2 -19 -9 8 -18 8 32 0 7 40 -19 19 33 15 -11 -36 -13 -38 -19 -35 10 -37 35 2 37 34 37 -4 -5 -38 -24 0 -33 5 -33 -20 -5 -39 8 -22 -26 30 27 6 -3 15 32 -12 28 -34 0 4 11 -12 8 -18 8 -2 -36 7 -14 28 -40 -40 -35 -12 -31 1 -15 -17 7 -40 6 40 -33 21 -31 35 5 -14 -15 -24 -14 -24 10 40 -26",
        "output": "10\n582\n609\n91\n3\n40\n0"
      },
      {
        "input": "172 15 36 30 -31 6 -3 -36 24 -39 11 -8 -3 40 -28 -13 31 -20 -11 1 -17 27 35 7 -32 -2 16 1 25 35 -31 -20 23 0 23 19 -12 -38 -37 -14 40 -4 38 39 38 -21 -29 38 25 22 -21 28 18 -28 38 28 -8 -17 -10 24 28 -35 -30 2 20 5 2 11 -35 13 -12 16 -11 32 15 9 18 -40 21 -3 -37 21 24 -30 -34 -29 33 -25 -6 2 39 11 34 17 19 -14 -35 31 27 18 5 -27 -25 32 38 -29 35 -18 -4 10 2 15 7 35 23 26 32 37 -23 -8 36 -24 33 8 -17 -13 8 30 -33 36 13 25 5 30 -15 6 7 -39 -23 -18 -33 -29 0 -9 -13 -34 26 10 -26 0 11 36 15 -11 -11 5 23 29 26 0 -11 -6 -17 7 -29 34 -24 -34 -31 -34 -26 -27 37 32",
        "output": "9\n628\n634\n84\n1\n40\n0"
      },
      {
        "input": "145 10 -9 -24 -31 15 -23 -38 23 -32 10 -5 34 33 -8 -33 8 33 -7 37 20 -15 -30 -11 -31 26 -19 25 33 -34 -40 -19 29 13 -6 -29 11 4 38 24 35 -22 12 -10 -18 -12 28 35 1 36 -6 0 -29 22 17 18 15 32 -35 36 -13 -30 13 35 -20 -32 17 -18 -30 24 30 -8 -26 -22 -17 32 27 27 -25 2 -15 -14 -39 18 28 32 -23 0 -35 -33 36 30 -36 -29 27 -20 7 31 30 -1 -36 3 20 -24 -32 -23 0 -31 -23 11 -27 29 19 2 4 30 -39 33 33 36 -40 2 28 9 5 -37 8 -40 -33 -21 15 -13 10 3 19 21 -14 7 36 22 -5 1 17 -14 31 21 -28",
        "output": "11\n467\n466\n78\n2\n40\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 40 1 -40 -1",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "continue"
    ],
    "batch": 20261209
  },
  {
    "id": "case-inventory-ledger-2",
    "topic": "inventory-ledger",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "校園腳踏車租借",
      "en": "Bicycle rental ledger"
    },
    "description": {
      "zh": "管理員以整數紀錄腳踏車的庫存，庫存上限固定為100。每筆交易是有號整數 d：正數表示歸還，負數表示借出，0表示只查詢不改變。交易必須按輸入順序處理，前一筆成功後的庫存才是下一筆的起點。\n\n如果交易後庫存會小於0或大於100，整筆拒絕，不允許部分完成，庫存保持原值；拒絕後仍處理下一筆。成功的正數加到入庫總量，負數的絕對值加到出庫總量。統計最後庫存、成功入庫出庫總量、拒絕筆數、首筆拒絕位置及歷史最高最低庫存。\n\n初始庫存亦納入最高與最低值，拒絕的假設庫存不納入。0是有效交易但不增加出入庫量；恰好達0或上限均合法。若沒有拒絕，首筆拒絕輸出−1。最後庫存必須符合初始+成功入庫−成功出庫。",
      "en": "Capacity 100, initial s. Positive signed transaction adds, negative removes, zero leaves stock unchanged. Process in order.\n\nReject the entire transaction outside [0,100], no partial. Continue afterwards. Count accepted inbound/outbound, rejections, first rejection and historical extrema.\n\nInitial stock counts in extrema. Zero is valid; boundaries inclusive. No rejection => -1. Final equals initial+in-out."
    },
    "variables": {
      "zh": "n為交易數，s為初始庫存，d_i為有號變化；S最終庫存、I入庫、O出庫、R拒絕數、F首次拒絕、H/L極值。",
      "en": "n transactions,s initial,d_i change; S,I,O,R,F,H,L results."
    },
    "definition": {
      "zh": "候選 x=S_(i−1)+d_i；0≤x≤100 時 S_i=x，否則 S_i=S_(i−1)。I=Σ成功正 d_i，O=Σ成功負 d_i 的絕對值；H=max(S_0..S_n)，L=min(S_0..S_n)。",
      "en": "If candidate x in [0,100] accept, else retain previous stock. Sum accepted positive/negative magnitudes; extrema over S_0..S_n."
    },
    "input": {
      "zh": "先輸入 n s，再輸入 n 個 d_i；1≤n≤200，0≤s≤100，−100≤d_i≤100。",
      "en": "n s then n changes; n1..200,s0..100,d ±100."
    },
    "output": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "outputFields": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "sampleExplanation": {
      "zh": "範例一：依序交易後庫存0，成功入庫100、出庫100，共拒絕2筆；最高100、最低0。",
      "en": "Example 1: Final stock 0, rejected 2."
    },
    "hint": {
      "zh": "拒絕時使用 continue 或分支，避免更新庫存。",
      "en": "Keep stock unchanged on rejection."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nincoming = 0\noutgoing = 0\nrejected = 0\nfirst = -1\nhigh = s\nlow = s\nfor i in 1..n\n    read d:Int\n    next = s + d\n    if next < 0 or next > 100\n        rejected += 1\n        if first == -1\n            first = i\n        continue\n    s = next\n    if d > 0\n        incoming += d\n    else\n        outgoing -= d\n    if s > high\n        high = s\n    if s < low\n        low = s\nsay s\nsay incoming\nsay outgoing\nsay rejected\nsay first\nsay high\nsay low",
    "cases": [
      {
        "input": "5 0 100 1 -100 -1 0",
        "output": "0\n100\n100\n2\n2\n100\n0"
      },
      {
        "input": "1 0 0",
        "output": "0\n0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 100 1",
        "output": "100\n0\n0\n1\n1\n100\n100"
      },
      {
        "input": "200 100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100 -100",
        "output": "0\n0\n100\n199\n2\n100\n0"
      },
      {
        "input": "192 26 -64 -13 55 20 -88 56 -81 24 83 -25 -8 33 -5 -34 -91 66 60 58 -84 -7 -96 -30 -8 -46 26 -86 -30 -11 41 -61 -74 29 15 -34 29 12 -56 0 51 55 41 84 22 -28 -8 -89 96 -81 -75 11 -68 -88 70 70 -56 74 10 19 93 38 28 -82 -77 15 -46 16 51 42 62 -82 -8 30 78 -39 -13 23 -92 82 -13 69 -36 -48 -9 -55 35 91 -11 17 -26 -12 6 74 100 30 81 -62 73 -41 74 6 -35 94 84 80 -88 35 -14 -89 -74 15 -13 0 -83 66 64 6 92 72 -92 27 0 -95 20 79 77 -51 25 -19 58 59 -41 -41 -84 -62 -84 25 -97 -96 55 -38 -82 -95 21 -78 39 21 -26 21 82 -72 -26 -10 50 11 -29 -77 49 -41 52 55 4 78 -74 70 -31 94 -72 -62 49 -63 -87 -26 22 -53 80 65 96 -13 63 -27 8 8 -42 -11 -64 -86 84 76 -61 100 -22 88",
        "output": "97\n1650\n1579\n91\n1\n100\n0"
      },
      {
        "input": "186 3 5 65 -62 42 100 -53 92 60 -33 -60 -86 -51 79 90 74 -26 -24 -42 -28 -12 82 11 -99 -1 69 78 -10 14 -58 39 53 -47 -17 34 -63 79 58 69 57 -18 -53 -13 -61 -84 -94 77 20 -17 64 -64 -83 -79 -96 -61 80 15 -90 -40 -70 -100 58 38 28 -6 7 -21 -68 48 -69 -25 -86 -30 29 -21 -73 64 -80 31 95 -86 -6 30 57 -98 38 -42 -50 -76 89 99 61 -33 51 42 57 -39 -72 -86 -63 60 -62 41 76 11 -37 17 28 -85 52 33 -70 3 35 -85 -6 -55 -8 -51 -19 63 9 47 11 25 25 81 66 -72 -84 16 -74 11 -55 -67 83 -89 -11 -13 26 45 48 32 -35 -69 65 92 -64 -98 62 -52 24 79 -38 -1 89 85 4 -46 -14 16 -63 -81 24 82 64 70 79 -57 -77 -34 75 -18 30 65 59 76 79 12 -1 100 0 32 -27 -100 -24 88",
        "output": "42\n1583\n1544\n98\n5\n100\n0"
      },
      {
        "input": "44 93 -67 -58 77 -27 24 72 52 24 3 21 88 99 26 -35 60 -34 42 27 -70 3 19 -58 -5 -51 -98 -69 68 -40 59 -25 -65 15 -26 1 -50 61 -87 -9 88 29 -28 52 -69 -11",
        "output": "52\n387\n428\n20\n2\n98\n3"
      },
      {
        "input": "75 19 48 89 -7 98 -29 75 92 -37 -60 -9 7 27 81 -88 -48 16 -46 -8 -33 51 92 -31 7 92 65 13 17 -66 -87 39 -89 -50 24 45 23 79 33 -55 -86 68 55 95 53 98 -70 -15 -19 -45 -98 -8 -31 43 99 -62 -42 -40 15 -73 -64 78 -65 45 -27 93 61 -63 86 95 81 8 -45 -45 -95 -85 -82",
        "output": "10\n516\n525\n43\n2\n94\n0"
      },
      {
        "input": "31 79 68 -47 16 70 -90 -94 57 -23 97 32 44 23 -3 -23 52 33 -30 56 -36 97 -69 57 90 46 -45 1 88 -82 -71 -67 -75",
        "output": "34\n162\n207\n18\n1\n87\n21"
      },
      {
        "input": "99 47 67 -88 -73 95 -18 -64 -90 -82 -97 -52 21 -12 23 -30 83 -6 29 -37 10 -15 -67 -53 27 67 38 -56 -79 -47 -74 -15 28 -31 46 97 24 -53 -88 -97 38 70 -98 95 -46 31 -89 93 51 21 -3 -32 -54 -84 87 -44 86 -25 -85 -90 40 -74 16 79 -92 62 -48 -46 38 30 93 -39 -86 10 19 -90 -40 56 -75 39 -54 -86 -94 -100 30 6 -97 93 42 -57 95 -10 55 -76 -32 -73 99 -35 27 63 69",
        "output": "53\n763\n757\n52\n1\n99\n3"
      },
      {
        "input": "21 48 -72 12 -56 57 -60 -63 7 40 14 -36 59 -76 -90 -30 -21 -1 2 -56 -70 36 -12",
        "output": "34\n227\n241\n7\n1\n85\n1"
      },
      {
        "input": "75 27 -3 -40 50 -44 49 77 96 -48 73 -100 -86 -33 19 -11 -24 68 -18 33 -61 -90 61 45 47 25 54 56 -3 48 -84 30 8 89 -89 97 54 -66 -69 48 -69 -12 -89 -52 25 67 -28 21 -19 -1 -31 7 -96 86 -43 28 69 -64 -33 48 -83 90 73 48 19 -47 -31 -40 0 -28 65 61 55 -52 78 15 60",
        "output": "96\n657\n588\n39\n2\n98\n5"
      },
      {
        "input": "168 16 15 -98 -3 66 -10 69 79 -18 76 69 -45 -83 -53 42 -54 91 92 69 89 20 72 7 99 81 36 32 15 69 -81 49 -36 68 63 91 -69 37 50 92 45 0 -58 -86 -14 99 -57 -75 -98 23 68 -46 -27 -89 -96 -9 -77 -10 27 0 -62 -47 56 -65 55 -66 -91 -46 55 -10 39 21 8 -54 -88 -8 -63 79 59 80 30 80 -5 -84 -90 86 -23 4 -87 89 -17 26 61 19 38 83 57 95 74 -1 -100 29 62 89 12 -51 -38 -24 72 42 -68 32 -47 29 -97 -96 -63 32 -91 40 60 -97 -65 -41 -12 -21 8 -36 -31 57 28 39 -62 -46 -17 22 18 -85 5 57 -44 52 -68 -16 86 -56 -64 18 69 -60 68 83 22 -48 -53 -35 78 -37 83 -30 95 91 -92 -68 -43 -88 53 -66 55 36",
        "output": "70\n1446\n1392\n98\n2\n100\n5"
      },
      {
        "input": "38 17 67 84 44 40 -22 -90 -99 54 -46 91 -75 -98 -79 27 77 -6 94 -73 2 3 -81 23 -88 47 -68 44 25 85 -29 92 -96 31 37 42 -65 27 29 23",
        "output": "83\n234\n168\n24\n2\n92\n16"
      },
      {
        "input": "91 66 23 -43 -6 15 -45 -94 -33 -76 10 -9 -24 37 24 -14 -99 100 -78 -64 -92 -82 -25 85 64 50 94 -56 46 34 35 84 0 24 34 22 -58 70 83 58 -10 6 100 -100 99 1 -63 -24 -6 -41 10 79 55 16 59 -88 -68 -25 -66 88 84 -85 -27 -98 100 19 -79 -53 -12 62 -65 -75 -37 -24 -11 -76 75 -51 25 -53 -21 53 15 -99 -35 -45 -84 0 -49 35 -50 -16 -65",
        "output": "1\n757\n822\n47\n6\n99\n0"
      },
      {
        "input": "96 63 -55 -34 71 -44 -48 92 -27 -43 92 91 38 21 50 49 91 -2 -94 47 97 35 -22 43 50 -78 -94 8 39 -53 68 69 -58 -38 46 11 -62 -8 -98 69 -26 -35 -30 -45 -24 35 30 -26 -41 12 -75 2 -75 -58 -17 37 -45 7 26 18 -73 -73 -1 62 69 94 -15 -39 90 -48 -100 -16 30 -58 7 -62 -41 -24 -51 91 -53 -37 31 -80 -87 52 36 -49 65 29 36 87 9 8 2 -73 -61 78",
        "output": "97\n1013\n979\n43\n2\n100\n0"
      },
      {
        "input": "53 86 -5 55 55 -4 -63 -7 38 96 -77 100 56 54 -37 94 11 -28 -4 -56 1 81 -85 9 46 -94 30 -49 76 1 -24 -37 -72 -16 -30 36 16 -30 91 31 -27 77 -63 -39 24 49 28 -66 11 10 -47 -55 -63 -71 -74",
        "output": "43\n346\n389\n26\n2\n99\n3"
      },
      {
        "input": "47 40 -92 54 89 -10 -15 73 -60 44 -87 39 -31 30 -32 71 45 -37 -83 -55 -20 92 36 -19 -90 82 -71 74 0 57 -60 -86 30 -21 -41 85 92 -13 16 -59 -2 33 15 29 6 -62 -55 -49 92",
        "output": "20\n433\n453\n21\n1\n94\n2"
      },
      {
        "input": "109 42 21 -32 -24 90 29 -57 -10 -54 -3 -59 61 -38 -64 55 -56 59 -61 -3 -24 100 -45 11 24 -78 63 -22 -67 -36 -7 -5 -27 100 62 -98 12 -29 -15 96 -44 42 -90 76 99 -6 78 -40 89 -55 70 -54 94 -86 -52 -100 54 -21 -26 1 47 83 44 44 57 47 0 -83 -96 -89 -65 18 -95 -97 60 -2 -33 31 -19 7 90 46 57 85 39 68 27 -67 -84 94 94 68 10 -92 45 47 -77 9 34 -61 31 14 27 -90 -67 -72 40 26 -46 -39 63",
        "output": "93\n963\n912\n59\n5\n100\n0"
      },
      {
        "input": "101 84 26 -94 59 -62 88 -45 13 -78 -68 7 -1 2 99 -68 85 96 -41 50 -31 89 5 23 -86 80 -69 49 66 3 -61 -61 17 -100 -17 99 31 40 -21 67 -11 -18 -19 -55 -48 -56 -92 -31 -52 -84 -55 -45 -52 97 38 98 64 -97 33 88 -4 -9 -1 -39 97 -66 2 45 -45 61 -36 60 8 70 -74 -47 -39 59 -4 -80 -99 26 -33 85 78 -5 -58 96 -13 69 25 -40 29 54 37 24 -53 -21 -42 33 -45 90 -52",
        "output": "38\n664\n710\n56\n1\n99\n0"
      },
      {
        "input": "156 60 12 -25 -27 -56 -91 -38 86 -75 -13 -53 -47 -32 99 18 -78 -99 -56 -100 -32 60 16 46 -43 -28 -21 58 27 53 34 60 -96 -46 6 -6 -7 -8 57 -88 4 -79 -97 -43 -47 -71 85 37 -98 68 69 68 -78 8 98 67 -11 42 -37 51 -80 -29 -26 44 -27 -71 -60 -44 12 34 11 -99 55 53 57 41 -47 -70 -36 5 21 99 75 100 -72 -17 19 38 -77 -7 99 68 31 -51 -88 77 10 49 -72 -98 -71 -23 -78 -74 -91 -95 -82 -3 46 45 3 -55 29 -16 17 -72 -50 -81 43 -54 -79 37 -19 -73 58 -76 -28 10 40 66 30 -14 -6 60 94 -55 28 -67 87 -7 -42 2 2 -100 45 22 99 -4 -46 -74 81 -64 -83 -7 42 -60 -75 -12",
        "output": "46\n1036\n1050\n85\n4\n99\n2"
      },
      {
        "input": "112 75 -55 34 74 66 -90 95 22 -46 -94 -97 -51 -6 -10 90 -23 -53 98 -55 -17 -91 4 -45 89 -57 100 -96 -5 -4 85 95 -97 -22 -22 -5 -59 19 -67 -64 95 54 -10 10 -74 51 -33 94 66 31 -15 -20 -52 87 19 -71 21 -49 84 -66 40 77 13 -52 -76 88 -45 35 73 83 68 -42 -96 -54 -49 -92 18 -3 -5 -88 -21 26 -35 0 29 59 -26 53 -27 -99 -64 -93 7 -3 -31 -41 68 -74 -46 -62 66 98 80 71 82 25 -87 -81 11 -95 -93 97 45 -29",
        "output": "33\n833\n875\n58\n3\n95\n0"
      },
      {
        "input": "168 12 60 64 90 -82 -6 74 -47 19 12 61 36 -6 65 -80 -23 -80 -17 81 -72 -33 63 93 82 -11 75 -13 15 0 -36 -11 -19 33 45 -46 95 38 -31 59 -67 37 55 -43 25 74 9 -35 -72 51 -63 50 26 11 66 91 59 -22 62 -17 52 90 14 -28 -37 -44 94 96 13 60 -10 -13 52 43 -32 -33 25 -24 -74 71 90 88 55 -15 43 60 -30 19 -18 12 -91 32 -13 -22 31 41 -70 -76 21 -83 -73 16 91 91 30 -66 67 49 -52 84 6 -14 46 82 19 -63 -1 91 92 -78 30 -11 93 51 -92 93 82 83 -28 69 -94 1 -78 -87 -5 -95 -69 29 -48 -96 -57 -15 -42 24 -97 79 -76 -43 65 14 -7 95 17 27 -94 -56 87 7 -47 -34 -17 -75 80 51 86 -10 31 -41 -96 14",
        "output": "44\n1502\n1470\n77\n2\n100\n0"
      },
      {
        "input": "147 36 -74 27 -27 79 -20 -35 -29 -33 13 24 -62 28 -94 -47 48 -45 -82 -90 -46 82 -15 -88 -64 77 -51 67 71 -14 42 98 -5 74 -54 53 100 62 -84 19 -30 -57 73 44 -14 70 -58 -79 -18 15 28 -12 9 96 -99 43 -76 2 -46 -8 -19 14 -30 44 72 21 -20 -30 -85 63 -92 17 -15 77 -30 -77 85 5 -34 97 68 -12 -33 88 16 -56 -73 76 8 -38 50 99 77 73 -86 -2 69 59 -24 91 -35 100 -29 -76 50 -24 -59 -52 -64 82 -99 70 -61 78 -88 8 48 90 77 -39 57 2 73 48 14 -13 -72 68 -96 -26 -83 27 72 -46 33 -50 -5 -1 64 32 -17 86 17 94 21 -25 22 -45 -6",
        "output": "45\n1498\n1489\n63\n1\n100\n1"
      },
      {
        "input": "53 78 -9 -7 -69 -77 28 3 -57 -84 74 -70 -13 11 -51 21 40 -12 45 -82 76 -74 -82 -30 9 21 86 21 -95 -70 40 -32 47 -1 3 -92 -81 3 -85 91 60 -82 -84 -21 -47 -60 -10 -27 45 99 -44 -84 -57 68 83",
        "output": "78\n389\n389\n26\n3\n95\n1"
      },
      {
        "input": "147 64 10 95 -79 31 44 28 -98 -44 -32 -27 43 45 62 -91 -70 65 64 -95 24 -86 -81 25 10 -74 -64 -78 -93 56 -24 27 54 -32 23 72 53 -47 4 97 -98 -90 92 30 2 57 53 93 63 89 19 68 -37 -45 -17 45 -66 -29 -63 22 -43 -31 -4 43 14 80 -70 48 19 -93 74 69 90 39 4 -70 -5 -96 -68 -70 79 100 -5 56 33 42 4 -9 19 -12 8 30 -5 10 22 -7 -64 -91 -95 63 57 -36 -5 27 65 0 -95 91 94 9 -88 -84 -37 23 -10 -69 -47 79 -81 -37 -40 59 -85 -85 -92 -39 4 -28 99 99 3 32 43 -9 92 64 45 81 -38 -44 -73 98 -45 -25 -51 -67 95 -21 -71",
        "output": "15\n992\n1041\n81\n2\n99\n0"
      },
      {
        "input": "152 63 65 21 -60 46 36 -56 24 -9 -37 -37 76 -83 86 36 78 -90 -30 -32 -66 -52 70 85 60 69 -40 65 -100 -14 -49 93 -50 -96 -47 90 -88 -7 45 -96 53 32 -34 -4 30 36 -79 73 -40 23 -3 96 -57 57 -75 59 -50 72 -43 38 50 -18 -87 18 29 1 44 -24 33 23 -10 -48 -83 87 76 8 40 -15 -99 -20 -92 35 100 6 65 47 48 7 78 84 35 34 50 -54 11 4 90 -7 61 -94 35 63 -94 61 53 -94 -95 -49 93 -20 67 -36 -71 -77 89 -50 -30 -61 58 -60 71 -27 -16 25 -85 21 -55 -5 19 13 -23 81 15 3 -18 -92 52 4 -92 -16 -29 -22 13 21 17 -4 28 5 -77 77 76 -17 18 -83",
        "output": "0\n1166\n1229\n75\n1\n100\n0"
      },
      {
        "input": "23 100 75 97 -12 -45 -54 67 71 20 -43 -97 35 -68 21 42 63 49 -48 21 -37 20 51 87 91",
        "output": "83\n168\n185\n12\n1\n100\n12"
      },
      {
        "input": "101 3 54 9 63 -87 86 96 25 88 50 -69 92 30 40 33 21 63 -64 -63 86 26 -20 76 94 -33 -53 55 75 -54 56 -49 -63 -12 95 -40 -31 23 8 -52 100 -23 -98 -13 43 19 -54 -45 -60 5 -13 51 69 95 -60 -61 9 49 -17 -5 22 -90 93 -53 70 82 -22 -75 51 66 -35 18 45 -43 -95 32 80 -7 77 -14 -83 39 -93 -76 47 20 90 29 29 -77 -59 -94 -56 -17 63 62 11 25 50 -14 67 -77 42",
        "output": "63\n849\n789\n53\n3\n97\n1"
      },
      {
        "input": "5 85 -5 13 10 -43 82",
        "output": "50\n13\n48\n2\n3\n93\n50"
      },
      {
        "input": "50 73 54 36 -32 -91 46 -46 -5 -64 -10 67 75 -69 -3 -13 14 -10 46 -8 74 29 -24 -52 17 23 -20 8 8 85 -84 36 -99 -18 -70 99 48 -7 42 -41 83 54 -84 -40 34 77 73 -58 -88 -68 72 -15",
        "output": "30\n370\n413\n21\n1\n93\n3"
      },
      {
        "input": "129 61 55 94 -19 -51 -100 4 20 88 27 54 13 71 92 100 -8 -93 32 62 -73 -66 37 -70 100 -25 54 -5 -94 39 58 -80 -50 -8 -63 -73 -26 -88 59 1 15 18 46 67 -17 -89 -92 86 -85 -20 -40 100 -40 76 70 100 95 -80 -9 -16 75 -77 -54 1 -50 91 -92 -17 -14 -10 -21 -87 -51 -8 14 91 84 80 -32 -20 91 32 35 -29 -91 -47 34 95 -63 75 -11 34 -84 99 1 99 -54 71 -28 -48 63 -21 -5 -1 71 100 -49 -19 -82 6 86 29 61 -84 22 40 -94 14 91 39 80 73 69 -96 64 84 7 56 -78 80 37",
        "output": "99\n856\n818\n77\n1\n99\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 100 1 -100 -1",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "continue"
    ],
    "batch": 20261209
  },
  {
    "id": "case-inventory-ledger-3",
    "topic": "inventory-ledger",
    "category": "loops",
    "level": 3,
    "title": {
      "zh": "社團器材庫存",
      "en": "Club equipment ledger"
    },
    "description": {
      "zh": "管理員以整數紀錄器材的庫存，庫存上限固定為60。每筆交易是有號整數 d：正數表示歸還，負數表示領用，0表示只查詢不改變。交易必須按輸入順序處理，前一筆成功後的庫存才是下一筆的起點。\n\n如果交易後庫存會小於0或大於60，整筆拒絕，不允許部分完成，庫存保持原值；拒絕後仍處理下一筆。成功的正數加到入庫總量，負數的絕對值加到出庫總量。統計最後庫存、成功入庫出庫總量、拒絕筆數、首筆拒絕位置及歷史最高最低庫存。\n\n初始庫存亦納入最高與最低值，拒絕的假設庫存不納入。0是有效交易但不增加出入庫量；恰好達0或上限均合法。若沒有拒絕，首筆拒絕輸出−1。最後庫存必須符合初始+成功入庫−成功出庫。",
      "en": "Capacity 60, initial s. Positive signed transaction adds, negative removes, zero leaves stock unchanged. Process in order.\n\nReject the entire transaction outside [0,60], no partial. Continue afterwards. Count accepted inbound/outbound, rejections, first rejection and historical extrema.\n\nInitial stock counts in extrema. Zero is valid; boundaries inclusive. No rejection => -1. Final equals initial+in-out."
    },
    "variables": {
      "zh": "n為交易數，s為初始庫存，d_i為有號變化；S最終庫存、I入庫、O出庫、R拒絕數、F首次拒絕、H/L極值。",
      "en": "n transactions,s initial,d_i change; S,I,O,R,F,H,L results."
    },
    "definition": {
      "zh": "候選 x=S_(i−1)+d_i；0≤x≤60 時 S_i=x，否則 S_i=S_(i−1)。I=Σ成功正 d_i，O=Σ成功負 d_i 的絕對值；H=max(S_0..S_n)，L=min(S_0..S_n)。",
      "en": "If candidate x in [0,60] accept, else retain previous stock. Sum accepted positive/negative magnitudes; extrema over S_0..S_n."
    },
    "input": {
      "zh": "先輸入 n s，再輸入 n 個 d_i；1≤n≤200，0≤s≤60，−60≤d_i≤60。",
      "en": "n s then n changes; n1..200,s0..60,d ±60."
    },
    "output": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "outputFields": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "sampleExplanation": {
      "zh": "範例一：依序交易後庫存0，成功入庫60、出庫60，共拒絕2筆；最高60、最低0。",
      "en": "Example 1: Final stock 0, rejected 2."
    },
    "hint": {
      "zh": "拒絕時使用 continue 或分支，避免更新庫存。",
      "en": "Keep stock unchanged on rejection."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nincoming = 0\noutgoing = 0\nrejected = 0\nfirst = -1\nhigh = s\nlow = s\nfor i in 1..n\n    read d:Int\n    next = s + d\n    if next < 0 or next > 60\n        rejected += 1\n        if first == -1\n            first = i\n        continue\n    s = next\n    if d > 0\n        incoming += d\n    else\n        outgoing -= d\n    if s > high\n        high = s\n    if s < low\n        low = s\nsay s\nsay incoming\nsay outgoing\nsay rejected\nsay first\nsay high\nsay low",
    "cases": [
      {
        "input": "5 0 60 1 -60 -1 0",
        "output": "0\n60\n60\n2\n2\n60\n0"
      },
      {
        "input": "1 0 0",
        "output": "0\n0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 60 1",
        "output": "60\n0\n0\n1\n1\n60\n60"
      },
      {
        "input": "200 60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60 -60",
        "output": "0\n0\n60\n199\n2\n60\n0"
      },
      {
        "input": "50 28 -10 -4 -7 7 -32 31 -16 -13 17 -13 56 -56 -3 -43 -24 41 44 31 41 -35 6 51 12 -7 -50 -14 -50 59 -59 19 -13 58 -2 -51 33 -29 58 35 13 47 1 -21 8 -9 -52 -3 -23 28 36 -18",
        "output": "27\n216\n217\n21\n5\n58\n7"
      },
      {
        "input": "61 40 -50 -19 55 -40 41 10 40 19 -41 -30 -37 -27 -13 22 -54 -56 14 -33 -11 23 -28 25 31 -28 -40 20 49 28 54 -60 10 26 -11 30 53 29 38 -26 18 -20 -45 -33 -33 25 -17 -27 -36 7 57 -60 15 -11 45 -26 34 -8 51 17 44 50 34",
        "output": "48\n259\n251\n35\n1\n51\n1"
      },
      {
        "input": "181 4 -15 -48 46 -2 -38 -35 -32 -58 35 38 16 56 31 -44 3 44 19 34 57 -40 41 -4 38 -21 14 -16 -27 26 -38 24 46 -26 33 -55 -48 -40 23 -6 38 -6 14 -16 2 55 26 -56 -51 -12 54 59 -20 28 48 30 -20 -9 58 32 32 26 11 -28 24 -18 34 -27 35 -14 -28 47 30 46 7 43 5 1 26 56 45 -27 -34 -46 15 -22 -24 -59 -35 46 0 -28 -26 3 15 -56 -2 -27 30 -5 -30 -36 -18 -12 24 -27 -1 42 -14 54 -19 -57 -40 18 -14 52 16 30 -28 -9 -5 46 -22 13 58 1 58 23 -42 -49 42 -48 39 -11 -30 -7 -60 -15 -5 -33 21 25 60 50 47 -13 -38 -54 -37 42 40 28 26 17 -17 -52 58 -8 -6 48 52 -31 -15 16 -48 -32 -13 -56 -21 54 17 -17 25 9 -32 3 9 41 42 -56 28 1 -1",
        "output": "58\n1071\n1017\n81\n1\n60\n0"
      },
      {
        "input": "164 17 -40 -55 -40 -10 39 22 40 -14 42 35 27 -15 -27 -58 32 -29 38 -17 47 29 29 -50 19 -47 57 -56 -21 -18 26 -33 -51 -47 -42 14 16 -60 48 -52 6 -20 -41 -58 10 8 2 4 -9 32 47 -12 -19 24 39 -13 -58 19 -32 -25 8 35 38 41 -50 -5 23 -49 -44 0 13 -32 -50 17 -6 -41 18 -34 25 -7 -13 29 -43 -51 -3 35 -43 36 -34 25 33 -30 -19 32 9 12 -34 -32 -26 23 1 14 -20 47 -28 34 28 31 53 47 55 -7 53 -12 10 -4 52 48 -51 -5 -14 -9 32 -56 -49 17 39 53 -58 17 39 27 -35 -15 -3 49 -33 5 -52 2 24 -9 35 25 -32 -23 60 -43 11 -37 -48 55 11 -33 3 12 42 30 -49 28 13 6 51 22 48 -46",
        "output": "10\n803\n810\n80\n1\n60\n0"
      },
      {
        "input": "127 54 57 -16 13 15 -54 -20 -5 43 -20 17 -40 39 7 41 -17 -10 -45 47 -18 -56 42 -48 21 -14 -22 -44 -28 1 -47 0 -56 49 -56 -59 45 28 -16 -9 -31 -60 1 47 -20 -15 -39 18 -5 27 38 -41 -21 9 -29 59 50 28 -13 6 13 60 -22 37 -29 -55 50 -35 36 -21 -32 -44 -33 32 55 -37 31 39 -58 -12 -56 11 -50 -9 8 11 -49 23 -36 35 15 -30 -50 27 -36 -21 -33 41 54 -20 -56 24 -42 53 39 5 -48 -58 -47 17 45 44 -48 50 7 -16 53 15 57 -3 -19 -55 -57 -58 8 -50 59 17 58",
        "output": "58\n618\n614\n67\n1\n60\n0"
      },
      {
        "input": "194 3 30 -23 53 0 7 -38 47 48 -2 -2 37 -8 -46 33 19 -47 23 -18 -20 -14 50 -35 34 -33 16 56 15 42 -23 17 51 25 -8 -54 -25 -35 28 8 40 7 56 59 -8 55 8 5 -59 42 -55 -7 49 29 46 -56 34 22 36 -23 -15 -48 7 32 43 56 -53 -44 0 -42 -1 8 9 43 5 -3 35 9 47 -27 10 -13 -51 12 -29 -21 9 -39 -23 -47 10 -23 39 -52 -31 -31 -53 -11 52 -7 30 26 46 -35 33 -5 10 7 13 -57 33 16 -40 21 26 12 -38 -23 2 -23 -12 37 -19 31 13 -34 5 -50 -14 49 -26 -26 -54 -37 -36 12 -36 50 33 -37 -47 50 47 -31 -57 -46 8 11 -25 -4 3 51 -25 51 32 40 44 11 -29 57 40 -41 -13 -16 -29 37 -44 1 42 20 -46 -4 19 -52 4 48 6 -12 5 -42 56 -9 -52 40 -59 45 -42 -49 5 39 3 23 5 -41 0 -7",
        "output": "10\n1171\n1164\n84\n3\n60\n0"
      },
      {
        "input": "53 56 55 41 36 32 -31 34 33 8 60 -16 17 33 43 48 -50 27 51 12 -15 15 37 6 -15 33 -44 31 -3 30 -44 19 27 58 -30 -39 -25 -48 36 20 33 22 46 -37 60 24 -14 -38 -17 -42 43 46 -14 -16 -59",
        "output": "26\n253\n283\n29\n1\n60\n1"
      },
      {
        "input": "200 46 -41 40 -53 28 -21 39 10 -57 32 -24 4 -55 -3 -58 -58 35 -25 -9 59 -49 7 -23 34 -27 -18 55 -16 -42 44 -57 44 14 58 -60 6 47 8 -54 40 -59 -52 17 -25 54 55 2 -44 -6 39 44 29 -26 -28 -7 38 -39 9 48 -4 -24 -9 31 20 11 -51 -56 11 22 60 -20 28 8 53 -1 -32 -21 33 -1 -56 -39 49 -52 38 -17 59 53 38 -39 52 30 -57 -30 -28 29 -42 41 50 -24 13 19 -14 -7 -54 26 9 -15 -32 -57 -45 39 -42 5 33 4 22 12 -48 -32 -50 -34 -8 1 49 -33 -39 42 57 45 -45 37 -9 38 32 -1 48 16 37 -4 4 20 -53 25 -25 12 41 -8 -38 -49 9 -9 -27 -13 22 -42 -12 54 -2 51 36 -24 53 2 48 60 59 -33 38 60 -23 8 -8 -15 2 55 -17 -34 -42 49 9 30 8 52 34 54 -3 -19 1 11 33 -48 -16 -32 40 -52 -23 -39 47 -54 -11 -26",
        "output": "16\n1265\n1295\n88\n3\n59\n0"
      },
      {
        "input": "22 52 58 -50 -17 28 13 -11 -31 -52 -42 15 40 36 29 9 3 22 56 -40 40 46 0 51",
        "output": "59\n139\n132\n11\n1\n59\n1"
      },
      {
        "input": "101 51 21 1 37 -59 57 34 -6 -30 13 45 -59 38 25 -22 -31 -16 -27 9 -21 -53 58 -41 -7 -9 50 41 -19 -19 27 -48 -55 -3 -54 -35 17 -44 51 -31 54 -15 -4 -27 -50 -23 -11 -28 3 -37 -54 54 52 29 -47 -17 26 -1 6 6 51 10 -24 -23 34 37 47 28 50 -51 23 11 36 46 -3 -57 -42 15 0 -16 -60 14 57 -35 -11 -42 -7 -19 29 -52 -45 -51 24 23 10 9 -60 55 -12 -26 57 39 -5",
        "output": "51\n468\n468\n55\n1\n60\n0"
      },
      {
        "input": "167 27 -43 49 -25 -25 -42 -39 6 -1 -58 51 -57 29 53 21 -14 -42 -53 56 -56 29 23 -29 -55 59 -45 -42 -30 31 -20 -44 -20 -36 3 -6 -52 42 13 -16 44 26 -54 2 -41 -2 -55 -30 53 35 15 -47 -6 18 56 -42 -13 -33 -1 -4 39 -7 47 -18 -27 -5 -18 3 -2 -57 59 -15 7 53 28 33 4 -49 -51 60 52 -10 -31 -58 -33 52 -38 -8 -53 -8 42 -12 -22 32 29 -42 -35 -2 53 52 40 16 18 12 58 60 -58 -8 7 -32 53 -3 32 -20 -53 4 -14 59 -20 19 60 -32 -19 25 -33 -19 -6 -26 -6 -56 49 7 45 -58 7 -4 18 -24 46 58 -5 1 1 -60 18 -52 45 -36 -11 -44 24 -40 -27 -2 -49 8 0 -16 9 8 -47 -44 2 20 2 31 -60 39 6",
        "output": "55\n821\n793\n84\n1\n60\n0"
      },
      {
        "input": "161 48 -29 51 -59 -20 -33 54 32 -11 -57 18 -36 -32 -22 -45 51 1 -34 49 11 54 -32 -4 -25 26 9 39 58 -30 -32 41 24 -60 46 -6 -42 50 13 0 -55 -48 -19 -35 57 45 44 54 -39 18 12 23 60 -11 -34 11 17 -57 24 60 -51 -34 -19 -48 -9 -51 -39 -14 2 31 -28 56 41 19 -30 -57 -9 -39 18 -31 -45 -31 -48 10 -44 34 6 27 43 -57 37 26 -23 -5 -2 -4 -29 -22 -38 1 48 -20 -11 36 51 33 -31 -33 33 -16 -34 22 -34 -24 -47 36 -10 44 55 -36 -40 -33 32 -44 1 2 -47 38 -5 50 -55 -49 -14 -51 18 53 -24 -46 2 20 -4 15 47 -11 -50 -39 -3 -60 5 -50 -32 49 -12 -47 -2 48 29 49 -18 6 -48 -17 50",
        "output": "14\n749\n783\n84\n2\n58\n0"
      },
      {
        "input": "9 54 -9 19 39 51 -15 -55 -11 40 38",
        "output": "59\n40\n35\n5\n2\n59\n19"
      },
      {
        "input": "23 19 -25 -38 -13 -13 -53 5 53 39 48 1 53 -45 -29 -5 -49 -39 -36 -5 -14 48 -20 35 39",
        "output": "29\n93\n83\n15\n1\n51\n1"
      },
      {
        "input": "15 21 -2 -1 16 -46 -52 -33 -53 17 -27 -47 -30 33 15 58 30",
        "output": "51\n66\n36\n9\n4\n51\n1"
      },
      {
        "input": "168 45 41 -52 56 58 15 -11 20 -21 31 -53 -54 47 -27 6 -26 -52 10 23 35 -37 -43 22 -3 -51 -19 27 -17 -55 21 59 -26 -24 -25 39 49 54 51 25 14 -52 -54 -27 -17 -9 -37 -23 -16 29 -5 28 45 -24 -31 15 -60 1 -4 -54 30 40 -8 57 28 -34 -7 12 -12 -48 -50 -53 -10 -8 28 46 -3 -11 -39 14 54 27 -20 -15 14 -42 -5 -46 -10 -47 -28 22 29 58 -60 13 42 -19 45 32 58 -36 9 -30 58 -3 -28 -16 -41 1 3 -23 -7 7 -9 -52 43 -42 -6 -37 -15 -45 -26 38 -53 -4 11 -25 41 -12 3 1 30 -23 -34 46 -5 48 45 -56 -14 -18 13 -20 37 -5 -48 -10 -25 21 14 20 -39 -51 -9 -39 57 13 -49 -32 -51 -53 32 39 26 -45 57 59 9 -55",
        "output": "16\n838\n867\n84\n1\n60\n0"
      },
      {
        "input": "92 47 28 7 48 -44 -34 52 25 -47 46 -11 -11 -37 16 36 -17 -27 -23 59 38 -8 7 -60 60 -39 32 -60 37 -1 10 9 -37 45 57 27 3 -23 -7 -45 -14 -54 -47 -53 -18 48 36 31 34 34 37 4 -47 -13 36 -35 23 1 -60 -26 -47 -50 -58 36 -20 22 -8 -10 -54 52 -7 -38 -25 13 29 -31 20 25 -25 33 -4 -40 -48 -3 -8 -10 -33 14 28 -27 -4 -30 59 13",
        "output": "26\n486\n507\n43\n1\n60\n2"
      },
      {
        "input": "184 13 -52 21 26 -37 -43 -37 -10 47 19 52 -13 15 -59 -54 17 55 11 29 25 -17 -32 18 0 1 27 25 -53 -34 -28 -14 12 36 51 7 53 -28 -47 38 0 60 -43 22 51 -46 32 40 9 -54 25 -30 -17 -55 -48 60 1 -43 58 42 12 -46 6 -35 9 -10 41 -3 39 -2 -54 15 59 -30 31 -22 -9 -60 21 -9 -52 -6 -45 15 -13 -16 55 46 -19 -12 -29 -30 34 -38 -48 -54 -28 29 -3 -8 -28 59 36 54 -3 -57 50 -46 -32 2 9 -19 60 -34 4 9 -18 -5 -40 -35 -14 -41 18 -28 4 17 14 21 -20 -20 -35 47 -45 12 4 -32 -11 -15 -45 42 45 -38 -17 11 -4 -56 -60 59 59 -43 -4 60 0 -26 -17 -55 26 -15 4 -24 -23 -18 -39 -44 33 -10 6 33 35 -27 -28 25 -44 48 19 -23 35 9 -57 46 60 -40 17 -48 -39 13",
        "output": "18\n926\n921\n90\n1\n60\n0"
      },
      {
        "input": "95 35 -57 9 -21 58 58 55 -36 52 39 45 40 59 -33 -51 15 -8 -58 40 37 -45 2 -40 40 -51 51 -25 10 2 35 -28 -49 -31 31 -14 46 -28 -58 57 45 40 34 27 -8 -8 44 30 3 45 33 -47 46 -40 -7 32 -60 9 49 10 -36 -54 -33 26 39 28 -9 55 -43 -2 58 1 1 8 -10 22 2 -39 26 6 -16 -16 2 47 -17 59 -29 58 -34 39 -24 33 -2 -20 -18 -52 -34",
        "output": "14\n415\n436\n49\n1\n60\n0"
      },
      {
        "input": "5 26 -51 33 -43 -21 20",
        "output": "36\n53\n43\n2\n1\n59\n16"
      },
      {
        "input": "171 38 60 -46 8 28 -11 31 17 29 -27 -28 35 -19 -36 27 46 29 21 42 40 -5 45 -52 -6 -41 39 -36 43 3 -49 43 -4 -3 -50 -56 43 -7 -49 54 45 -27 -21 -60 -49 30 29 -31 32 -8 -36 -42 -20 -60 -15 34 -49 -15 -54 26 2 -9 5 -45 29 -43 32 33 -18 -43 -38 -21 15 -10 38 42 13 52 -32 -10 31 -48 9 -59 45 26 29 -31 32 7 50 -57 -29 -46 -44 -35 -4 -24 -58 -24 -49 -49 15 -9 10 -8 -8 41 -56 -58 58 31 -51 -43 -13 -54 19 31 22 -42 38 -55 -51 41 25 60 -28 -50 -27 -12 31 7 45 -7 53 33 -47 -16 -2 -19 44 -18 -6 -46 30 -11 42 47 19 1 1 0 -22 54 -48 -41 39 52 44 31 42 -57 28 -2 41 -49 -36 -41 21 -47 -45 -15 51",
        "output": "10\n797\n825\n94\n1\n60\n0"
      },
      {
        "input": "24 57 18 -45 46 58 -51 -29 -47 -50 14 -49 9 -7 -20 -19 17 -6 46 -29 -29 58 17 6 -46 -11",
        "output": "3\n190\n244\n9\n1\n60\n2"
      },
      {
        "input": "125 29 -58 35 9 34 23 -59 -3 -23 -14 34 7 6 48 41 -9 -58 -18 -7 20 22 -23 -9 -12 58 58 28 52 58 -53 30 59 15 12 -11 -31 33 -12 49 -54 38 -35 -52 1 -60 17 32 47 23 42 -17 34 -58 49 27 9 -37 47 -5 46 -43 -24 -19 -27 47 39 -38 -21 10 27 -5 -6 5 -47 14 -44 3 -27 -52 -30 -50 -5 -22 -26 54 51 49 -21 -36 -42 45 -60 -5 59 41 -53 11 -40 8 -11 16 -56 60 -52 32 -18 29 11 -54 48 -37 29 17 -54 -55 -12 -12 56 -55 5 57 -49 -34 36 -10 -4",
        "output": "32\n621\n618\n67\n1\n60\n0"
      },
      {
        "input": "120 10 -4 7 41 -51 34 45 -58 -24 5 60 58 25 52 -55 40 -33 34 18 -5 -54 -10 -5 -47 -48 6 2 59 -52 -36 40 -54 -34 24 33 -33 -35 -32 6 -22 -40 11 8 -8 -28 9 31 45 -31 -17 29 -11 -10 31 59 -19 40 29 25 -30 11 33 -14 -32 17 39 23 3 -21 14 7 5 -59 -9 -48 -47 27 33 47 -3 14 58 15 11 -15 7 10 -41 -32 26 -11 15 -5 34 6 14 55 -46 -17 26 55 -26 2 50 37 49 30 49 -43 -11 -49 18 40 51 -10 -23 -52 -54 -3 50 34",
        "output": "48\n598\n560\n56\n6\n59\n3"
      },
      {
        "input": "100 16 51 30 16 -33 22 -46 54 57 26 47 16 44 48 2 57 41 15 54 -53 44 -23 -21 50 -54 -50 17 1 18 -40 -27 -52 -42 -29 -37 36 -46 36 -48 -20 44 60 -28 -2 4 0 -47 56 -43 53 -39 -14 -2 -23 48 27 14 21 -33 51 53 26 -44 -49 33 9 -2 -8 -7 -33 38 36 3 9 6 24 8 15 -44 55 -26 -8 -40 -6 -55 -18 -28 40 19 23 -28 -54 -22 -30 32 -27 -52 30 56 -2 -39",
        "output": "10\n514\n520\n55\n1\n59\n0"
      },
      {
        "input": "77 40 0 -32 26 -3 6 43 -50 -38 26 18 13 -29 -58 -46 -55 43 37 -36 -17 39 -19 -33 -57 50 -51 -36 7 56 10 40 55 26 25 -5 -32 35 -56 32 -31 37 -3 -1 -1 -46 -26 36 49 -16 13 34 33 -25 -22 -26 -38 -28 -55 37 55 37 -7 -17 -28 58 29 34 0 46 44 -49 -54 -39 -6 -40 -17 -16 -2",
        "output": "0\n293\n333\n43\n6\n55\n0"
      },
      {
        "input": "115 10 -44 53 27 12 27 50 -37 -5 41 -42 18 5 29 41 -37 13 38 59 -32 -42 -48 -39 42 59 -3 57 46 26 52 9 41 57 43 -38 -2 -53 -46 -7 4 -7 14 -13 -19 -13 -15 12 54 26 -17 -33 29 60 -43 37 -42 -7 44 -9 -27 54 -52 -29 -14 23 -40 -41 -59 -26 38 -27 19 58 52 -37 -27 -35 15 54 21 -30 -7 16 56 -3 16 -19 13 24 35 48 43 -56 -17 18 6 47 21 -50 31 -26 -44 -35 -49 -44 26 23 22 48 -15 3 11 -51 -42 32 -51",
        "output": "38\n697\n669\n54\n1\n58\n0"
      },
      {
        "input": "94 11 31 -24 14 -54 -30 48 -42 22 -35 -48 50 60 -33 55 -23 -18 29 37 -37 9 29 -30 50 40 -19 -13 -23 -28 -27 -11 -59 2 31 -4 11 -56 25 39 -15 3 2 -21 17 -15 -32 60 40 -50 32 16 25 30 55 39 -22 -1 -2 -30 53 -37 -38 30 24 -48 31 36 53 -40 -36 8 -54 -10 39 54 -39 -14 43 29 47 7 -30 -1 29 -43 18 25 -18 3 -47 40 -38 17 9 -17",
        "output": "13\n606\n604\n41\n4\n59\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 60 1 -60 -1",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "continue"
    ],
    "batch": 20261209
  },
  {
    "id": "case-inventory-ledger-4",
    "topic": "inventory-ledger",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "電子零件倉庫調整",
      "en": "Electronic parts ledger"
    },
    "description": {
      "zh": "管理員以整數紀錄零件的庫存，庫存上限固定為200。每筆交易是有號整數 d：正數表示入庫，負數表示出貨，0表示只查詢不改變。交易必須按輸入順序處理，前一筆成功後的庫存才是下一筆的起點。\n\n如果交易後庫存會小於0或大於200，整筆拒絕，不允許部分完成，庫存保持原值；拒絕後仍處理下一筆。成功的正數加到入庫總量，負數的絕對值加到出庫總量。統計最後庫存、成功入庫出庫總量、拒絕筆數、首筆拒絕位置及歷史最高最低庫存。\n\n初始庫存亦納入最高與最低值，拒絕的假設庫存不納入。0是有效交易但不增加出入庫量；恰好達0或上限均合法。若沒有拒絕，首筆拒絕輸出−1。最後庫存必須符合初始+成功入庫−成功出庫。",
      "en": "Capacity 200, initial s. Positive signed transaction adds, negative removes, zero leaves stock unchanged. Process in order.\n\nReject the entire transaction outside [0,200], no partial. Continue afterwards. Count accepted inbound/outbound, rejections, first rejection and historical extrema.\n\nInitial stock counts in extrema. Zero is valid; boundaries inclusive. No rejection => -1. Final equals initial+in-out."
    },
    "variables": {
      "zh": "n為交易數，s為初始庫存，d_i為有號變化；S最終庫存、I入庫、O出庫、R拒絕數、F首次拒絕、H/L極值。",
      "en": "n transactions,s initial,d_i change; S,I,O,R,F,H,L results."
    },
    "definition": {
      "zh": "候選 x=S_(i−1)+d_i；0≤x≤200 時 S_i=x，否則 S_i=S_(i−1)。I=Σ成功正 d_i，O=Σ成功負 d_i 的絕對值；H=max(S_0..S_n)，L=min(S_0..S_n)。",
      "en": "If candidate x in [0,200] accept, else retain previous stock. Sum accepted positive/negative magnitudes; extrema over S_0..S_n."
    },
    "input": {
      "zh": "先輸入 n s，再輸入 n 個 d_i；1≤n≤200，0≤s≤200，−200≤d_i≤200。",
      "en": "n s then n changes; n1..200,s0..200,d ±200."
    },
    "output": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "outputFields": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "sampleExplanation": {
      "zh": "範例一：依序交易後庫存0，成功入庫200、出庫200，共拒絕2筆；最高200、最低0。",
      "en": "Example 1: Final stock 0, rejected 2."
    },
    "hint": {
      "zh": "拒絕時使用 continue 或分支，避免更新庫存。",
      "en": "Keep stock unchanged on rejection."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nincoming = 0\noutgoing = 0\nrejected = 0\nfirst = -1\nhigh = s\nlow = s\nfor i in 1..n\n    read d:Int\n    next = s + d\n    if next < 0 or next > 200\n        rejected += 1\n        if first == -1\n            first = i\n        continue\n    s = next\n    if d > 0\n        incoming += d\n    else\n        outgoing -= d\n    if s > high\n        high = s\n    if s < low\n        low = s\nsay s\nsay incoming\nsay outgoing\nsay rejected\nsay first\nsay high\nsay low",
    "cases": [
      {
        "input": "5 0 200 1 -200 -1 0",
        "output": "0\n200\n200\n2\n2\n200\n0"
      },
      {
        "input": "1 0 0",
        "output": "0\n0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 200 1",
        "output": "200\n0\n0\n1\n1\n200\n200"
      },
      {
        "input": "200 200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200 -200",
        "output": "0\n0\n200\n199\n2\n200\n0"
      },
      {
        "input": "99 86 146 -107 -114 177 76 -122 28 -162 -104 58 160 -126 -135 141 188 -142 -89 53 -29 -152 -5 54 86 22 -132 96 74 13 31 26 -181 46 -48 140 187 -197 -34 -32 56 -45 -187 166 -139 -63 153 -164 -162 -156 -3 -144 81 187 -172 170 -21 147 74 -77 37 -93 -5 25 -57 -192 -10 -121 -51 -85 -124 15 141 36 -195 134 162 182 152 -12 -111 123 -98 -136 105 161 -173 120 -194 6 24 145 31 -126 113 -17 -40 67 -21 -82 -156",
        "output": "68\n1941\n1959\n44\n1\n198\n0"
      },
      {
        "input": "118 157 -171 186 3 -59 158 -32 111 -11 -21 155 -199 -125 -106 -86 65 18 -152 104 -139 110 34 96 -55 -131 151 164 -67 -66 -159 -170 -108 -28 -200 72 -32 -85 56 52 -29 -155 -6 70 135 57 10 40 51 -60 146 139 76 -134 -90 -45 -126 46 68 -116 -42 126 13 125 106 -181 9 7 -32 -104 -196 -107 -42 39 -93 153 -11 -5 -191 75 -140 -14 71 127 180 187 -150 -1 -60 -33 -146 71 -8 49 21 52 165 -193 179 -140 49 -93 -198 -12 123 -84 173 -84 -67 -197 -63 145 70 -65 104 172 -106 86 132 120",
        "output": "174\n1580\n1563\n64\n1\n198\n2"
      },
      {
        "input": "114 130 165 -130 -102 74 -168 180 175 -62 -141 -77 184 -4 -16 -195 62 35 134 -128 191 111 172 -166 46 16 -72 171 -69 -195 -10 32 -98 -126 10 135 41 69 -28 -44 -80 -132 24 -32 179 111 175 192 74 155 114 14 66 108 -84 147 36 -26 163 -95 82 -162 -74 -157 128 186 -85 44 42 16 8 -59 109 58 136 52 120 3 -136 162 3 -176 172 134 76 -49 -27 -139 7 55 182 -111 192 -46 157 -32 128 43 -41 -89 -199 -69 -155 154 150 -45 14 -147 105 121 37 -69 -5 -159 98 -139",
        "output": "53\n1810\n1887\n55\n1\n196\n0"
      },
      {
        "input": "35 7 -74 150 9 17 -195 163 -190 126 165 -114 132 -128 136 197 -144 123 35 -103 198 -10 -164 132 -200 -79 -35 -159 -125 -102 -180 -178 140 160 -85 -84 -97",
        "output": "55\n439\n391\n25\n1\n192\n0"
      },
      {
        "input": "179 110 -106 100 45 124 4 -85 193 -183 -174 41 84 84 119 87 -156 -86 157 41 -45 -121 97 35 54 -154 -47 45 181 104 -75 119 -131 137 186 -78 191 98 101 -45 196 -111 143 -195 51 101 -109 43 143 -150 -76 163 2 -12 189 -31 193 -28 115 143 -22 -121 3 -36 159 -85 -115 20 134 41 178 52 -161 -185 -73 -55 20 -49 151 -122 181 91 -196 179 96 -143 -132 -127 162 -49 54 -9 77 -59 64 -62 -22 106 131 170 101 -158 -40 -92 -70 -50 -17 -155 105 -31 98 66 194 108 -123 -16 -60 -34 -6 67 85 -106 161 91 139 35 149 130 145 137 -193 -196 -56 -185 197 148 -8 -196 -72 15 -171 -199 -186 -133 72 -4 -74 63 -106 17 45 -30 0 -176 -184 69 -12 -114 -107 -137 105 104 -47 61 -188 -17 -17 143 -130 -130 21 -47 32 -84 49 -43 -114 -59 -114 68 121",
        "output": "80\n3037\n3067\n87\n4\n199\n2"
      },
      {
        "input": "94 82 150 -178 123 25 9 193 -3 44 96 25 149 70 129 64 84 12 99 -98 -74 -37 -73 -106 186 -102 -156 -104 130 -198 19 101 -200 118 -127 5 147 72 51 -122 96 -128 177 165 14 76 -165 150 -77 -48 35 -98 111 -130 174 -175 60 -168 -172 -35 -184 -133 83 -75 34 -37 89 -104 102 194 -186 -62 67 72 67 -51 111 129 132 -95 -181 43 4 45 119 58 -129 85 -54 54 -157 8 35 -194 -140 156",
        "output": "200\n1787\n1669\n46\n1\n200\n7"
      },
      {
        "input": "80 89 132 99 17 -63 176 2 174 -183 -15 -170 -82 186 158 -90 -64 -103 -173 156 -43 -77 -7 -58 -80 92 -141 -95 -45 27 166 5 -55 173 -181 198 -167 20 -155 40 -97 192 -83 0 -105 84 178 -76 17 105 -150 -197 -188 -141 56 -196 170 -175 -167 119 -100 -68 1 -37 87 24 -153 -172 -151 200 82 -168 145 -81 62 -96 189 -6 -110 -171 184 -131",
        "output": "62\n1385\n1412\n41\n1\n200\n2"
      },
      {
        "input": "68 174 139 -120 168 -114 106 157 -107 140 -113 191 -106 100 79 67 57 149 53 77 -70 -148 121 -148 75 16 -29 58 119 67 -84 -50 48 -36 -164 60 -41 33 143 156 -110 -131 156 64 -59 30 169 -164 -165 -171 34 -111 140 -65 102 -140 -175 148 16 -99 54 -182 183 32 63 -132 -148 90 52 -17",
        "output": "178\n1137\n1133\n36\n1\n195\n22"
      },
      {
        "input": "90 193 21 12 13 -147 -151 150 136 148 -151 175 96 29 94 82 112 168 148 167 32 -118 8 -147 21 -115 93 134 -68 38 58 130 -117 55 72 83 -77 -118 51 129 8 -140 -134 -85 -127 -163 -101 -126 -21 -33 136 121 84 -115 -2 79 182 -55 -189 -170 -86 76 -87 -130 -46 -56 132 134 -92 132 145 -64 -75 50 -177 -34 162 -38 -147 -6 133 53 73 69 105 169 -171 164 -118 -71 -139 77",
        "output": "141\n1683\n1735\n51\n1\n196\n2"
      },
      {
        "input": "146 41 142 -80 12 153 12 91 124 161 99 -78 95 -125 134 -170 67 -39 -1 82 -42 11 100 29 74 -145 -191 -147 -169 39 -14 177 -168 -80 -185 183 55 176 -173 -110 62 32 72 156 -141 140 137 -141 -103 -193 -53 -192 -113 135 125 116 195 39 -98 -192 -128 120 186 -113 -194 -61 197 -125 193 -7 35 5 -32 138 -79 -108 -171 -6 -128 -78 6 70 -100 76 109 5 -87 142 136 -77 174 55 94 187 52 -96 -64 -99 115 24 -197 73 -71 160 182 180 9 -120 61 186 -96 -191 -7 -40 -19 -143 -10 -138 199 13 193 61 124 -66 76 -13 53 -4 -156 -154 -77 130 -21 119 -139 89 64 -170 -137 -77 -32 38 -58 -197 126 127 -72 -23",
        "output": "69\n2473\n2445\n71\n4\n199\n0"
      },
      {
        "input": "116 194 -28 176 -95 -134 -112 17 -92 107 -17 30 -178 -78 -190 120 -169 191 -50 108 45 70 -41 -105 -170 -156 -48 -114 7 -138 25 92 -167 -96 -188 108 15 199 -76 -72 152 60 -63 10 116 30 21 43 100 -60 127 -80 156 -13 28 55 -180 76 -109 -45 -139 -148 78 -28 -108 -27 -64 91 199 108 126 119 101 -18 -44 40 -93 -48 103 108 79 172 180 79 73 19 -187 -18 178 -182 152 -42 -39 -178 -49 133 -149 21 -29 195 -134 -92 43 181 -127 -43 -18 -129 -64 -107 57 -160 -158 132 65 -102 142 -42",
        "output": "46\n1688\n1836\n60\n2\n195\n0"
      },
      {
        "input": "65 46 54 -158 91 -146 180 142 -35 93 41 45 -65 -85 -58 -66 -50 -175 145 65 -142 19 99 73 123 0 66 127 -3 126 132 -167 109 -186 92 -194 -7 184 80 172 -80 -156 193 -6 104 -89 -26 90 89 -53 13 -61 130 -104 159 -72 -161 -185 26 -30 178 -133 -145 138 79 89 -154",
        "output": "10\n1092\n1128\n35\n2\n193\n0"
      },
      {
        "input": "74 136 71 27 137 74 35 17 -140 120 96 -92 35 -131 -173 157 184 133 -13 104 118 182 -77 1 141 46 104 -71 -39 -22 -113 96 22 59 -105 -147 105 -62 -41 -174 -105 106 -59 185 111 -131 197 33 69 35 -107 -166 -18 -176 -120 27 -180 -170 -42 -96 188 102 -176 -1 189 118 -5 16 -110 107 -81 91 -143 -47 -51 -135",
        "output": "7\n1099\n1228\n38\n1\n198\n7"
      },
      {
        "input": "195 133 -142 99 102 176 -62 142 35 -144 25 161 -165 17 157 43 -148 47 -37 -65 122 -70 186 -138 42 30 -17 146 -7 -60 -169 59 -65 -118 -129 37 120 -51 -86 38 56 134 17 -4 116 -164 -119 -12 56 45 40 177 81 -47 -70 72 56 -119 155 19 185 -150 -120 97 60 -132 120 42 2 -59 159 -172 16 37 -102 -5 -169 22 51 94 46 -16 46 -48 -37 101 78 84 114 158 -196 -194 48 -11 177 -21 42 67 -16 154 -112 194 -144 175 131 -66 51 -24 63 -171 -142 50 -152 77 -180 -109 17 -125 154 -129 -27 169 196 -17 -187 -59 50 107 94 -171 -146 -8 -131 117 156 -128 -125 165 0 -86 195 18 17 -52 171 149 -191 -197 90 61 176 165 29 -8 -180 -20 -159 82 -186 173 -92 -13 13 0 35 -45 -142 -148 76 -166 53 31 -172 134 134 101 -174 79 181 99 200 -36 35 -172 162 75 93 -170 -43 199 -28 45 1 5 153 111 22",
        "output": "143\n3134\n3124\n91\n1\n199\n0"
      },
      {
        "input": "159 111 -20 69 196 -166 82 -101 -107 -45 114 -171 -149 -74 -33 -85 171 -189 -183 5 -194 -37 169 -155 114 -172 -92 -76 73 -141 194 45 -134 -94 123 184 -110 -65 -108 -45 70 38 -7 -171 -94 117 -178 -173 57 -13 -67 -126 148 190 -169 -102 41 119 125 182 171 -52 -40 -44 68 21 -29 190 107 127 -26 78 -129 -36 -32 -105 163 -197 189 -149 56 33 -200 -116 -197 -172 -191 151 -175 166 125 -169 200 111 38 -86 -44 -126 -118 -168 -177 -98 -67 31 -127 -96 182 -17 152 157 -118 -53 -76 -132 66 165 115 95 -80 -82 -72 95 185 36 121 65 -34 77 -6 -8 -139 162 166 115 -114 196 109 33 -68 -71 -94 -22 -168 23 166 131 91 -70 123 -30 182 73 -179 -180 4 109 129 2 107 195 191",
        "output": "159\n2647\n2599\n87\n3\n197\n3"
      },
      {
        "input": "196 159 -197 1 -43 197 108 -200 -46 -191 -185 -39 -37 13 116 160 179 -52 150 37 18 146 -167 168 -117 129 51 120 -77 180 -31 -167 -53 -41 22 -187 -190 -39 141 -15 -8 -128 -85 -159 169 -67 129 -188 -137 -65 -104 80 -103 189 16 -69 31 174 56 47 167 -28 -54 -66 157 -174 144 -169 171 -54 130 131 -191 -90 166 194 196 -30 -132 -47 -113 -6 -184 -2 -123 -135 57 155 -24 -71 161 -125 36 140 174 29 -184 149 -129 29 141 -171 -180 -79 142 -104 -99 124 -153 -187 160 -66 164 -154 0 81 120 178 52 -173 -120 -98 196 -61 -72 74 -101 175 18 -130 -10 171 100 114 -161 52 179 114 73 172 -195 -23 4 32 -193 -29 -27 -122 -29 -161 -174 -115 90 200 -80 141 -86 31 -36 155 84 -106 -165 -11 -170 -100 -166 8 -42 182 138 -44 -23 152 -5 -21 -99 183 -139 196 -34 -192 -129 96 -62 -49 182 126 -126 -62 -40 -170 -127 188 54 163 82 -128",
        "output": "64\n3344\n3439\n103\n1\n200\n1"
      },
      {
        "input": "141 74 62 -103 63 -2 166 -124 -164 -101 -25 -196 73 -105 131 180 91 42 -38 -22 153 133 -18 -166 -77 -191 -32 -33 -117 139 118 -109 -175 -43 53 127 186 -148 -16 -43 -108 -4 145 121 189 119 80 93 -10 -82 -46 80 3 -77 -183 -129 193 -200 20 -84 184 130 165 65 161 28 -9 4 109 109 -84 158 33 -29 135 -29 33 65 -12 -133 -179 -91 21 -31 145 -107 60 46 -97 -142 -179 -125 52 142 -186 -10 -141 -52 -144 43 29 82 -103 87 173 -125 30 -70 -110 11 -75 -21 12 102 189 116 -18 -82 36 -110 190 72 19 -136 26 103 19 133 -32 -137 78 45 -196 118 117 -179 -4 60 11 85 -160 -152 -6",
        "output": "11\n2212\n2275\n65\n5\n195\n0"
      },
      {
        "input": "43 75 -95 -42 -78 -170 153 83 -196 -45 167 197 171 42 -46 -153 -40 66 -176 -154 -185 -107 45 34 -4 72 200 -43 79 -194 -167 190 37 9 -36 125 -50 -114 -37 -192 -143 -119 77 34 -117",
        "output": "67\n773\n781\n19\n1\n192\n9"
      },
      {
        "input": "91 103 180 -148 168 4 8 -173 12 -75 119 -154 -98 -130 -161 136 -97 194 -86 121 -197 -19 -155 -127 143 -159 140 50 20 86 -68 -173 -66 176 -36 -145 22 -146 -56 22 74 145 157 8 -176 -28 -49 170 135 -122 69 59 72 46 110 122 80 111 168 54 19 -156 162 -63 -141 1 184 175 -186 18 115 -104 57 79 -83 120 -180 106 -122 -174 -103 -150 -65 -87 19 64 88 -162 -51 177 -146 -170 -120",
        "output": "68\n1234\n1269\n54\n1\n196\n3"
      },
      {
        "input": "29 186 -116 143 -172 158 194 -7 -28 139 61 -91 50 47 -68 88 42 103 -43 -195 -160 -61 124 -84 -71 -62 -10 -159 -100 81 -192",
        "output": "83\n405\n508\n15\n2\n200\n2"
      },
      {
        "input": "137 115 32 -81 -168 193 -99 120 -62 -16 -181 150 90 -8 108 109 108 -18 -173 79 -83 80 89 132 -106 16 -132 167 92 0 -108 175 144 64 -194 27 82 -1 -138 -83 45 -43 38 -157 184 -103 1 181 -195 -56 126 111 128 -165 110 158 169 66 -130 5 -152 -82 -174 161 -141 108 51 105 -161 -57 -19 -26 38 4 -11 21 105 79 -28 192 77 -66 34 62 -50 121 71 1 20 -145 79 -15 105 -136 99 -134 106 -170 -173 7 -148 -157 5 -143 -93 -170 120 55 -78 65 -109 76 -9 -184 -158 121 119 -86 -155 108 56 -49 145 -165 -132 195 151 -95 -70 -22 -196 -100 -50 109 -20 92 -99 21 87",
        "output": "200\n2071\n1986\n71\n3\n200\n0"
      },
      {
        "input": "28 172 -161 -116 192 172 -156 -67 -12 4 -57 2 -164 79 -22 36 -93 166 78 -148 23 63 134 -6 177 158 -84 111 23 -43",
        "output": "126\n679\n725\n9\n2\n187\n11"
      },
      {
        "input": "73 167 73 -180 -67 103 -104 -144 -138 33 123 199 102 120 -11 69 126 -47 198 88 -196 174 -9 163 -175 -78 70 166 11 -165 1 -84 -175 -87 140 37 44 195 174 -162 -162 184 138 155 75 -109 -73 -3 -179 -123 172 -103 80 -68 93 -158 128 -30 197 -189 -93 -183 132 -163 -152 -127 96 17 194 17 74 -74 176 33 -39",
        "output": "66\n1058\n1159\n42\n1\n195\n6"
      },
      {
        "input": "183 0 -24 58 -32 -51 -155 96 -37 110 -25 102 131 194 -99 -71 -156 -161 173 -33 135 119 45 -148 -170 61 121 5 12 -113 -138 55 97 -46 171 -78 -54 -40 -147 105 -36 -88 -197 127 -171 100 -115 153 6 58 -63 149 -164 -116 120 35 96 183 108 -180 -101 -154 -44 38 103 48 34 -160 158 -82 -96 158 172 52 -34 -101 95 47 -120 -69 -122 158 -93 -169 -122 158 -74 -156 161 -51 190 64 50 71 162 -114 -183 -113 -87 -199 117 -78 11 79 -100 -95 -66 64 -103 -85 115 197 -136 -76 197 -118 84 34 -33 -47 105 -167 70 14 -11 35 -20 -112 -147 -27 48 129 -136 61 -32 -126 81 106 -85 179 163 -27 -110 -118 160 -134 107 171 -88 -70 88 -77 -111 187 -115 174 -49 -174 72 67 -53 -23 -138 -75 14 104 -156 40 -117 -33 58 89 -191 -52 75 -120 -133 106 121 -36 -66 166 -41 73 -106",
        "output": "32\n4029\n3997\n81\n1\n195\n0"
      },
      {
        "input": "164 4 0 30 -33 -48 -175 170 116 147 93 -21 -15 29 140 -123 102 -35 66 108 91 161 -31 -156 65 -2 113 -176 27 63 11 -58 -57 -175 -1 7 125 74 77 -61 -4 -196 -40 -36 32 159 -84 -64 160 21 183 104 -25 -171 65 29 25 -75 -111 -125 36 -138 193 48 156 -123 166 102 -131 -37 -129 -63 171 -49 34 -138 28 59 -42 -183 24 -72 -88 82 99 189 85 -64 -80 -16 -77 67 -96 -150 51 70 10 -195 -193 -93 137 -133 38 111 183 -6 -45 94 -31 -41 -33 101 -98 -179 41 55 -162 -92 36 164 -32 67 -155 -72 180 -93 -44 105 -35 -200 123 171 -101 127 -105 -68 -102 -52 -167 -82 64 96 180 -177 14 83 90 -10 162 113 -118 82 -137 -42 66 184 -159 -83 54 89 1 130 200 32 -103 200",
        "output": "65\n2987\n2926\n70\n4\n198\n1"
      },
      {
        "input": "123 7 -2 127 113 61 111 93 -58 -44 103 150 3 -109 71 -114 123 150 -109 -173 -4 90 -138 -6 -84 -65 68 -70 -6 183 -28 -180 143 -73 105 25 -117 174 166 23 -150 196 147 153 61 -105 -66 142 13 -4 -95 10 50 -83 -174 172 5 61 39 150 -24 -20 89 -117 156 72 -10 101 -52 126 -125 99 -123 -188 -41 -16 -192 -46 -199 -20 -78 -65 172 -23 -183 -108 153 -1 28 12 -156 -194 -120 17 114 -86 -184 -58 15 133 -24 -81 -104 188 -91 188 -148 -120 107 -29 -155 -73 174 35 -188 -56 -107 56 -128 -31 -129 67 49 -185 -43",
        "output": "2\n2406\n2411\n52\n3\n197\n1"
      },
      {
        "input": "46 9 200 5 -10 109 -75 196 -8 123 -63 11 -40 21 104 -117 26 7 76 -150 -111 -169 -114 -173 179 185 -44 90 74 164 56 169 154 196 -124 94 108 -54 -63 191 116 -185 -194 -62 189 93 -77 179",
        "output": "115\n949\n843\n20\n1\n192\n4"
      },
      {
        "input": "176 161 -56 -53 2 130 164 -6 74 191 -114 129 125 67 -55 100 -135 158 -175 -189 31 193 32 14 54 138 -187 70 -182 198 152 101 137 -48 -142 -185 -174 2 57 124 -141 138 51 13 105 140 130 -107 -64 108 43 -179 133 59 -165 53 145 198 73 -13 -57 77 -63 -107 62 147 -24 142 167 -135 162 16 93 -95 -10 -190 6 -116 -135 160 95 86 -47 -56 4 -75 117 96 147 -62 -3 -19 -56 152 196 0 160 -53 148 147 -153 -28 126 -18 42 -190 184 83 -70 -27 123 155 111 33 -31 90 -166 137 -18 -90 78 -85 -108 125 -26 -33 46 -132 -178 89 -36 -192 199 98 73 136 33 -18 189 147 173 24 83 -85 108 59 -27 -7 95 -191 123 89 86 -80 27 -42 -108 -119 -164 -57 -187 144 138 41 78 -14 -115 -11 -97 -84 98 -146 68 67 198 76 -21 175",
        "output": "178\n2795\n2778\n91\n5\n199\n0"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 200 1 -200 -1",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "continue"
    ],
    "batch": 20261209
  },
  {
    "id": "case-inventory-ledger-5",
    "topic": "inventory-ledger",
    "category": "loops",
    "level": 4,
    "title": {
      "zh": "合作社餐券庫存",
      "en": "Lunch voucher ledger"
    },
    "description": {
      "zh": "管理員以整數紀錄餐券的庫存，庫存上限固定為120。每筆交易是有號整數 d：正數表示回收，負數表示發放，0表示只查詢不改變。交易必須按輸入順序處理，前一筆成功後的庫存才是下一筆的起點。\n\n如果交易後庫存會小於0或大於120，整筆拒絕，不允許部分完成，庫存保持原值；拒絕後仍處理下一筆。成功的正數加到入庫總量，負數的絕對值加到出庫總量。統計最後庫存、成功入庫出庫總量、拒絕筆數、首筆拒絕位置及歷史最高最低庫存。\n\n初始庫存亦納入最高與最低值，拒絕的假設庫存不納入。0是有效交易但不增加出入庫量；恰好達0或上限均合法。若沒有拒絕，首筆拒絕輸出−1。最後庫存必須符合初始+成功入庫−成功出庫。",
      "en": "Capacity 120, initial s. Positive signed transaction adds, negative removes, zero leaves stock unchanged. Process in order.\n\nReject the entire transaction outside [0,120], no partial. Continue afterwards. Count accepted inbound/outbound, rejections, first rejection and historical extrema.\n\nInitial stock counts in extrema. Zero is valid; boundaries inclusive. No rejection => -1. Final equals initial+in-out."
    },
    "variables": {
      "zh": "n為交易數，s為初始庫存，d_i為有號變化；S最終庫存、I入庫、O出庫、R拒絕數、F首次拒絕、H/L極值。",
      "en": "n transactions,s initial,d_i change; S,I,O,R,F,H,L results."
    },
    "definition": {
      "zh": "候選 x=S_(i−1)+d_i；0≤x≤120 時 S_i=x，否則 S_i=S_(i−1)。I=Σ成功正 d_i，O=Σ成功負 d_i 的絕對值；H=max(S_0..S_n)，L=min(S_0..S_n)。",
      "en": "If candidate x in [0,120] accept, else retain previous stock. Sum accepted positive/negative magnitudes; extrema over S_0..S_n."
    },
    "input": {
      "zh": "先輸入 n s，再輸入 n 個 d_i；1≤n≤200，0≤s≤120，−120≤d_i≤120。",
      "en": "n s then n changes; n1..200,s0..120,d ±120."
    },
    "output": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "outputFields": {
      "zh": "七行 S、I、O、R、F、H、L；F從1起算，無拒絕−1。",
      "en": "Seven lines S,I,O,R,F,H,L; F 1-based or -1."
    },
    "sampleExplanation": {
      "zh": "範例一：依序交易後庫存0，成功入庫120、出庫120，共拒絕2筆；最高120、最低0。",
      "en": "Example 1: Final stock 0, rejected 2."
    },
    "hint": {
      "zh": "拒絕時使用 continue 或分支，避免更新庫存。",
      "en": "Keep stock unchanged on rejection."
    },
    "starter": "# Your code\n",
    "solution": "read n:Int\nread s:Int\nincoming = 0\noutgoing = 0\nrejected = 0\nfirst = -1\nhigh = s\nlow = s\nfor i in 1..n\n    read d:Int\n    next = s + d\n    if next < 0 or next > 120\n        rejected += 1\n        if first == -1\n            first = i\n        continue\n    s = next\n    if d > 0\n        incoming += d\n    else\n        outgoing -= d\n    if s > high\n        high = s\n    if s < low\n        low = s\nsay s\nsay incoming\nsay outgoing\nsay rejected\nsay first\nsay high\nsay low",
    "cases": [
      {
        "input": "5 0 120 1 -120 -1 0",
        "output": "0\n120\n120\n2\n2\n120\n0"
      },
      {
        "input": "1 0 0",
        "output": "0\n0\n0\n0\n-1\n0\n0"
      },
      {
        "input": "1 120 1",
        "output": "120\n0\n0\n1\n1\n120\n120"
      },
      {
        "input": "200 120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120 -120",
        "output": "0\n0\n120\n199\n2\n120\n0"
      },
      {
        "input": "62 24 -54 -114 114 85 -1 76 10 -50 27 24 -8 90 106 -67 -56 -104 41 13 -44 43 87 100 -72 110 48 6 -50 20 19 35 -116 39 -9 103 -79 7 47 -83 -44 -112 -60 -11 -116 32 102 26 3 -34 -94 -118 -92 36 -82 -1 -35 -1 -51 -112 39 -29 67 113",
        "output": "117\n628\n535\n26\n1\n119\n14"
      },
      {
        "input": "119 99 69 -37 -109 -120 -115 17 96 -32 -81 -43 101 -33 44 -5 -7 31 8 25 90 -76 90 -95 -37 43 46 -75 84 -67 -103 -70 -24 116 -2 119 -70 -33 -48 -31 23 -27 -32 75 8 35 -1 117 -30 95 -104 57 -110 -66 -98 27 50 -39 13 -110 70 -48 65 79 78 118 -91 -11 -13 100 -24 -6 32 -80 38 96 87 68 -75 -29 91 42 -84 39 -60 111 111 -5 91 -52 -42 118 -98 9 50 -29 -103 -103 1 -82 54 -70 -61 -22 -78 64 32 103 26 76 -90 -111 -110 111 6 -2 -51 71 43 70 -69",
        "output": "40\n1122\n1181\n63\n1\n119\n1"
      },
      {
        "input": "20 34 74 -114 23 -53 9 -76 51 67 -25 -79 -114 74 -48 -50 -65 46 22 -88 8 -65",
        "output": "25\n284\n293\n8\n2\n115\n11"
      },
      {
        "input": "185 9 -66 -68 -71 -90 -28 -4 -64 -117 -61 -26 27 12 90 -16 -100 26 91 -30 -43 -99 -27 -100 98 115 21 -117 109 -9 -17 111 -88 64 -13 13 32 96 24 39 -93 -6 78 15 96 -53 -2 36 98 -67 -112 -116 109 111 7 -83 18 -82 85 24 -22 -45 64 -42 86 19 -108 -80 -9 104 17 13 -39 57 74 -20 1 0 -44 112 -120 -41 -94 57 -83 -18 107 -93 -57 41 -115 -64 60 -105 3 93 -26 15 116 114 -59 47 34 8 -19 84 107 -29 34 -75 107 110 -3 34 8 82 39 -46 -36 -90 14 -53 -101 -2 -97 60 -27 60 37 97 37 -74 -21 84 -24 -113 0 68 108 45 87 114 51 60 17 -46 -70 111 -104 24 48 -27 32 41 119 63 110 -94 82 13 41 -74 112 -38 -70 -66 40 6 -47 -16 10 -32 -96 -82 43 -115 20 95 8 -120 77 -9 -77 -85 -53 -14 52",
        "output": "54\n1702\n1657\n95\n1\n119\n1"
      },
      {
        "input": "79 50 7 -107 2 16 -8 -47 -64 65 77 -1 8 -77 30 -23 -63 32 57 37 -120 111 -31 -28 -78 -65 -64 -69 49 97 -87 -78 77 111 -102 108 -36 23 -80 8 115 -98 72 -77 30 -100 -99 -67 104 -97 -38 -81 -14 -61 -81 -92 120 -10 -19 -11 -25 3 -72 -49 -35 93 -2 -77 -30 -99 -82 -117 117 -116 3 -63 -20 21 -2 37 86",
        "output": "57\n561\n554\n46\n2\n111\n1"
      },
      {
        "input": "55 16 -3 41 -97 -99 20 -57 10 47 72 26 56 120 117 -30 94 -78 -91 -18 5 58 20 108 -57 -7 -17 17 85 -20 -37 -65 -72 36 28 9 -53 -22 -93 -100 -33 102 -33 69 68 80 -91 -57 -60 -67 98 91 -11 29 14 91 -28",
        "output": "80\n478\n414\n28\n3\n115\n7"
      },
      {
        "input": "136 20 72 43 -32 105 -104 101 120 -49 -9 41 70 4 86 42 -94 3 -23 2 99 22 -81 30 -30 -28 41 17 104 59 -105 77 -106 -23 85 -13 66 -114 -78 56 52 120 -25 -61 -42 -98 -56 -102 -9 82 -120 -35 -28 -63 -111 -116 -106 -86 -54 38 -64 -15 -94 83 17 92 9 -80 116 -66 -81 -102 73 104 81 -96 10 30 -43 -111 -37 -79 -85 -29 -47 100 35 72 -29 3 54 27 -1 -22 96 26 -93 88 50 -11 -57 -92 -16 63 108 -112 83 -15 -32 -28 -48 93 -50 17 -9 -59 36 -13 7 47 -98 12 21 -15 -89 102 28 -93 -107 -52 -61 4 75 -56 -78 103 2 116",
        "output": "44\n1483\n1459\n63\n2\n118\n2"
      },
      {
        "input": "44 93 -80 -92 70 74 -116 -40 30 -60 -40 33 -110 70 37 -110 117 -57 109 53 62 -65 106 -47 -93 -73 57 -66 -24 -97 0 -75 -9 99 54 -104 43 81 -23 119 -36 -59 -79 -52 -41 9",
        "output": "31\n432\n494\n25\n2\n116\n3"
      },
      {
        "input": "178 47 20 -49 -72 -113 -97 43 -1 -41 -51 104 -100 9 95 -84 33 72 99 120 -63 108 -86 91 0 -44 -25 64 101 -81 -41 59 -19 -57 24 92 12 16 51 -111 24 116 77 65 73 52 -62 -43 -54 44 20 -7 -37 113 39 48 10 -49 20 92 -62 -109 69 15 89 -63 68 -10 -102 6 117 62 -42 -89 68 -30 68 -56 83 -71 -8 -9 -56 -102 -99 76 -118 102 100 -79 62 -43 55 42 -65 6 34 -75 -11 21 -47 21 19 -87 97 91 -47 -118 77 45 89 60 102 -5 -50 43 105 40 -60 -114 -73 -21 81 -23 96 68 119 3 7 18 -10 103 -83 100 -7 -40 56 16 18 13 32 -13 -45 -55 -113 77 7 -64 68 -79 63 -36 -89 52 63 -106 -76 -99 -70 66 -115 25 -74 -61 115 -80 102 -31 -24 62 76 -1 92 -119 107 -11 82 -49 -21 78",
        "output": "79\n1857\n1825\n87\n3\n120\n0"
      },
      {
        "input": "120 47 -72 -97 30 -114 8 82 106 -49 73 97 -61 -72 29 -16 14 -7 -1 -90 36 -58 -50 104 -90 74 -40 -46 -98 -8 98 33 -87 -68 7 -40 64 3 -71 94 -13 -101 -1 89 -113 -111 -68 -4 -100 -12 -108 -39 -24 -94 -41 16 84 -53 87 -62 -76 26 7 113 12 -1 -117 111 76 19 87 113 97 -92 75 118 86 6 -111 -4 -79 -70 61 27 62 22 -51 52 -6 79 47 -120 -74 60 -36 -67 58 99 -74 65 -74 90 33 -12 -16 -105 -107 108 92 69 40 37 90 -40 -111 -25 113 -73 22 -48 -42 87",
        "output": "87\n1321\n1281\n57\n1\n119\n0"
      },
      {
        "input": "155 104 86 31 114 100 53 10 105 -25 2 -57 55 -45 -101 14 -35 67 108 47 -64 -47 34 94 43 -116 -4 42 45 88 40 60 103 71 23 60 16 41 99 108 -28 -40 6 86 -34 -86 75 -69 28 93 11 86 -17 90 -32 -14 48 36 98 -120 -101 10 41 87 35 -89 1 -42 79 -67 -85 -76 116 107 -72 -120 76 -87 4 36 10 -115 86 28 -5 95 -36 -114 -9 -43 -117 -27 -40 -99 -16 11 -45 93 -39 -45 -118 -22 51 69 -7 -16 36 -55 -19 -94 -120 -12 35 -44 55 -110 -83 -117 -43 -78 24 105 65 -53 -109 90 116 -86 -101 28 7 -21 101 -76 -51 63 96 94 -85 -3 12 -7 120 -72 -68 -64 42 108 69 119 -17 94 -109 -62 -50 -34 86",
        "output": "87\n1366\n1383\n81\n1\n115\n1"
      },
      {
        "input": "100 44 112 95 -67 -75 -111 96 26 115 29 21 -62 -81 45 30 -60 -80 -12 -33 30 94 90 -64 47 -60 40 -108 87 89 8 -9 30 -94 -46 0 113 -100 -33 80 86 -42 -38 -76 -53 -40 -83 -94 -100 -102 60 115 41 -62 -97 102 -98 65 -3 -89 -57 117 111 25 -32 -36 -7 -12 -3 42 -55 -80 -71 -53 -23 27 38 -11 -21 3 -67 -67 30 59 106 -59 31 76 -54 -22 76 -92 67 -57 -118 -102 93 41 53 -104 63 -102",
        "output": "74\n909\n879\n56\n1\n120\n0"
      },
      {
        "input": "197 50 -109 -68 64 -97 94 2 -72 -22 2 -112 22 -81 -39 -86 -69 -21 -16 120 22 -86 25 7 -46 49 20 50 -45 2 -88 -103 -98 10 92 106 85 -79 -36 32 1 -26 -22 82 -85 3 -86 68 -40 69 89 75 -60 29 70 63 50 -32 -3 -117 -3 47 -46 -86 -7 -74 -45 39 23 34 -56 -81 11 -89 120 101 67 90 118 53 -71 7 -120 4 51 -54 -61 -94 -51 -120 -68 -106 -8 -33 -35 -20 -35 -8 -106 -113 -24 34 56 19 67 -44 112 -14 107 -88 88 -76 66 70 -36 -69 -32 -91 58 100 -31 20 -116 -62 -8 -111 46 48 -45 12 108 -95 -81 17 47 11 93 47 22 4 -96 111 -89 -106 55 -54 11 -14 -94 -7 98 40 4 -91 56 92 41 -110 -97 -6 35 -82 101 -31 -58 -85 114 97 71 -103 68 -77 44 81 -2 102 -5 -66 -40 -87 -47 106 -64 -113 2 48 76 -70 -57 1 52 93 -28 13 -117 59 11 -28 -67",
        "output": "24\n1741\n1767\n102\n1\n119\n4"
      },
      {
        "input": "96 27 -52 -109 -29 -95 -116 -115 -119 -75 -16 15 41 74 -18 -104 88 -30 -19 -41 -24 -23 -39 -109 66 -46 15 -27 11 -30 18 114 115 89 -68 4 116 67 20 -82 -68 56 -64 -76 81 110 -89 28 -78 -32 -10 110 6 -63 -59 109 28 100 8 -46 7 19 -40 29 -65 -109 76 98 70 -99 -26 43 -86 57 3 -54 81 16 16 109 -84 115 -116 114 23 96 66 37 21 -15 -27 -85 89 -9 13 -23 102 -108",
        "output": "49\n832\n810\n53\n1\n116\n0"
      },
      {
        "input": "11 106 3 -21 -95 57 -112 13 50 -117 -44 109 5",
        "output": "62\n21\n65\n6\n3\n109\n57"
      },
      {
        "input": "197 34 105 -36 -53 10 0 -73 55 8 86 18 -26 -83 79 -18 -15 64 117 112 -18 71 -97 -78 82 75 -53 71 45 -41 97 -98 10 49 -72 65 -31 -72 -86 34 -93 110 90 -99 31 -20 110 -12 43 28 -80 31 -106 -74 -1 89 87 -102 56 -50 47 -37 45 42 -67 4 114 28 -30 -34 99 120 -94 -112 105 -1 15 -101 30 -21 110 2 -81 -82 31 -77 104 -67 -114 -97 -6 -53 9 -54 -103 108 13 -10 42 -52 119 48 89 114 -31 33 -69 92 -119 -118 -103 -24 112 40 65 58 99 -77 51 -98 101 76 72 -30 82 -15 -48 97 94 18 114 -66 17 81 -103 -106 100 -53 28 93 90 -2 -110 72 -66 -9 -116 19 -50 1 -89 -90 -3 83 56 60 -43 17 -96 77 -9 -98 66 104 -111 -46 14 13 -92 -79 72 51 -71 -67 62 -53 -82 -13 -78 105 66 -25 -8 62 -111 -8 -113 -93 77 83 46 -55 -35 -26 -74 105 109 18 -37",
        "output": "79\n2146\n2101\n96\n1\n119\n0"
      },
      {
        "input": "122 88 -79 -90 -101 -88 -39 101 79 -115 -34 58 -88 108 -112 118 -65 -63 33 -73 53 -55 82 61 -87 1 -111 27 78 -8 -116 -14 100 71 79 52 -52 99 -28 52 53 106 -101 -14 5 -113 2 106 20 -96 118 -11 -28 58 19 -5 23 52 65 30 -67 -35 105 82 -36 77 -35 -20 -83 96 -42 77 4 94 48 -59 3 84 80 14 33 -115 76 67 -10 -27 -4 9 -94 35 -4 -104 76 119 12 2 -39 25 33 76 -105 13 14 -25 -98 52 -14 -29 12 81 106 -108 -113 58 -97 86 82 -5 -23 -104 -13 77 -56 -117",
        "output": "38\n1470\n1520\n51\n2\n118\n0"
      },
      {
        "input": "140 25 -117 -20 -83 -44 -65 -68 106 -10 96 -101 27 -93 55 -59 -89 -114 44 32 -75 -34 -7 -89 117 -23 30 52 40 28 -33 65 6 -101 -25 -1 88 -3 -31 44 -59 -47 18 -120 7 36 -86 13 75 -100 83 -6 -40 -40 -58 64 90 36 81 23 -89 -55 -75 89 -64 -41 41 43 -35 -118 109 119 -116 92 -60 65 27 57 -14 -77 -79 -58 -89 62 -3 -1 -14 40 -105 76 -84 -45 0 94 -37 -98 -45 104 65 90 -53 -88 14 42 74 -98 -120 -4 98 37 13 -53 86 -17 -84 30 -10 -115 44 -9 32 28 -91 110 53 -19 23 -15 44 -45 2 116 -94 -6 -18 112 53 111 -39 54 66 9",
        "output": "115\n1390\n1300\n68\n1\n119\n0"
      },
      {
        "input": "119 10 13 -105 -10 -66 89 -12 -45 8 -68 88 49 -99 -109 46 91 -84 -49 1 38 93 -94 119 -6 88 -17 25 -79 12 86 -27 72 26 118 -58 4 43 -89 43 -39 114 -120 -2 -53 66 -114 -30 -48 51 -82 -83 93 -14 -40 -114 -49 -98 -89 -57 85 3 -96 -106 36 -50 109 51 53 -100 -14 113 -18 32 52 9 40 13 1 -120 -87 78 -40 4 70 2 35 -58 -84 -94 18 -56 -85 36 61 -55 60 -35 -57 55 -31 12 76 106 104 -100 31 -85 -103 -12 29 113 85 -14 99 -11 97 101 45 59 113",
        "output": "115\n1221\n1116\n54\n2\n115\n0"
      },
      {
        "input": "136 99 -102 -61 -8 -36 23 93 -96 71 -66 48 -87 -110 15 89 32 18 19 -80 115 75 9 -106 58 -112 -17 37 -3 100 92 -34 120 -9 -60 62 115 54 -7 -115 -100 -7 56 89 100 57 -77 104 -44 99 -72 -117 -90 75 76 14 -89 98 7 -22 -117 18 -15 22 -11 -88 -8 52 40 -117 -77 -51 -101 -58 -29 108 102 -52 -2 -4 104 15 -4 -96 -31 38 67 -43 -55 63 -13 -9 -51 50 10 29 90 -113 -1 17 -1 35 94 117 -94 -81 101 104 -74 89 11 13 113 117 -118 -35 45 41 -57 -5 -113 95 -6 -116 -100 -83 43 -104 -30 34 -65 -70 104 -35 24 23 -21 -58",
        "output": "50\n1265\n1314\n67\n1\n118\n0"
      },
      {
        "input": "139 41 57 -2 62 86 43 -73 -4 -95 2 -5 109 -34 8 33 6 -71 -82 14 46 -67 78 120 41 101 98 -83 -74 63 -4 35 44 -65 13 105 98 64 -109 60 48 -93 66 -119 -21 -17 -89 -33 -92 -101 -61 -39 68 -109 78 44 103 -18 83 -32 -26 -46 -111 -5 -12 -86 31 67 -92 -42 70 61 18 15 95 -7 -111 -36 -22 2 -28 27 -102 58 5 -76 48 76 -70 89 37 29 71 -66 -114 112 -78 -78 101 -23 95 -56 -36 83 -88 -110 65 -26 -94 110 -76 12 -107 49 -34 70 80 105 5 -101 85 76 55 77 84 41 33 -38 38 104 -26 116 -101 115 100 -63 0 24 70 18 61",
        "output": "69\n1467\n1439\n69\n3\n116\n2"
      },
      {
        "input": "182 53 120 -5 -81 67 -47 117 -52 -99 47 -50 -62 107 -79 88 117 -49 100 -50 106 113 -1 95 8 -25 40 103 41 78 -88 110 -31 47 -16 27 56 -116 99 32 91 105 -19 -104 17 40 -74 -119 44 37 -115 -98 36 17 50 97 39 -9 -17 62 -93 -67 -5 18 48 -62 -9 -116 -101 59 -114 65 -109 -39 20 82 28 56 45 -47 -18 26 -108 45 -16 -95 -77 -110 65 -5 -34 -13 -64 79 -47 -46 56 99 62 90 68 23 87 62 69 -51 -113 -30 34 -5 62 36 -102 -55 -14 -51 22 -9 -51 23 109 19 83 17 57 109 29 56 -81 47 -115 112 -36 -71 -15 -44 61 8 -75 10 -44 53 72 69 37 -117 41 59 -42 3 -75 -69 110 28 76 74 63 -22 52 -56 84 78 -118 43 -70 -74 13 7 -49 10 -120 -41 56 60 2 -44 -34 -18 -54 0 71 -93 81 98",
        "output": "79\n1686\n1660\n91\n1\n120\n2"
      },
      {
        "input": "159 69 60 107 86 -3 -74 -72 76 62 8 -115 48 -84 78 79 -17 5 113 77 -22 -36 92 52 13 -40 80 28 -110 -95 117 -110 70 22 42 90 -119 112 106 42 -55 -75 -16 28 -95 41 36 -117 78 -21 -84 -66 -51 72 -71 -48 65 73 110 63 -107 -42 -76 -36 -3 100 -81 27 26 -97 -87 48 22 -109 25 40 27 -45 -67 -61 83 95 -87 85 53 81 -106 -56 55 -90 -42 -71 58 16 70 99 58 106 -40 -55 -4 32 -52 -87 -44 0 -120 -118 -40 32 11 -112 2 -31 -104 -90 0 50 -39 34 -46 82 37 82 101 32 107 -78 38 -73 86 -103 89 72 -84 51 -80 108 25 -99 -45 -79 -20 -58 7 120 33 18 78 -90 -69 -39 15 50 48 -82 -39 -48 19 110 -115",
        "output": "21\n1471\n1519\n88\n1\n120\n0"
      },
      {
        "input": "74 13 -35 -13 -46 76 -120 -112 -116 -10 108 -1 -13 -20 -83 -57 35 -102 80 -42 -47 -79 -92 52 55 -52 -56 41 -39 -13 -23 -50 -80 -37 15 -51 -34 38 -10 116 18 35 -59 67 111 106 -44 62 102 -77 38 -109 103 116 25 -80 -88 -58 90 1 -3 -102 -109 25 28 -28 -61 99 30 -36 -29 -62 55 -50 -55 109",
        "output": "116\n856\n753\n36\n1\n118\n0"
      },
      {
        "input": "158 16 48 56 -76 -55 97 -10 -81 49 -54 -2 -25 8 -48 -35 -4 72 66 58 59 97 -103 -61 -53 87 101 -69 74 21 92 59 40 -103 27 16 2 -66 9 -10 43 54 -6 -19 -69 -106 -3 38 -109 60 79 -75 61 -47 75 33 114 -10 -95 -3 -28 60 16 72 71 -13 57 -44 52 -7 32 -35 27 47 -24 90 8 78 114 63 91 83 73 -101 18 10 -37 90 81 47 76 73 -57 -111 -18 46 -114 85 -98 53 -35 115 -28 91 22 18 -93 105 4 93 99 111 37 76 41 -61 91 -97 41 -86 -2 -13 70 -101 -3 72 -82 96 71 42 -101 -80 50 -58 -102 -72 55 32 8 88 18 -40 -107 -14 -109 -77 59 -81 -103 -113 91 -106 -111 87 30 -19 -42 -31 -99 82",
        "output": "89\n1641\n1568\n79\n4\n120\n1"
      },
      {
        "input": "99 38 -13 59 73 -27 -90 93 29 -20 -17 -100 -35 -48 69 -41 52 -60 52 118 -53 100 -77 42 -102 -28 68 -101 -51 -76 -87 83 18 -119 -47 -74 -29 113 -110 108 -37 69 -11 -71 52 115 -103 43 -48 -84 28 16 -28 94 96 -14 39 68 18 1 -93 47 83 -78 -33 -60 -91 103 105 -80 -11 73 -9 92 -98 118 67 23 2 -14 -20 69 82 -27 116 34 -10 -59 -35 -99 -76 -48 67 -24 -38 -119 -62 -35 55 -111 46",
        "output": "82\n1094\n1050\n46\n3\n119\n2"
      },
      {
        "input": "151 29 -49 -113 -85 49 -27 92 -15 -50 3 43 86 -83 32 -20 -25 -23 -22 -71 39 34 -63 -1 88 -26 -17 15 43 -45 -51 26 65 70 49 17 -40 2 5 26 79 -66 50 42 91 43 -85 63 102 -29 33 55 -89 82 -52 51 44 -35 -6 39 -30 -18 -96 -32 -65 2 49 -94 -6 18 40 64 -87 57 59 117 -86 92 -12 79 13 -87 -99 106 -16 10 14 -95 -1 -73 -101 85 -26 113 24 -23 -23 -46 -23 -85 98 84 -50 -24 71 82 -51 -82 61 26 57 -83 -84 14 -39 -41 75 -35 -36 21 -118 1 -94 -16 -5 -70 10 90 -75 -34 -36 41 -56 -94 -113 72 -59 -77 99 61 26 -108 88 -114 -87 23 -31 92 71 62 -87 -45 109",
        "output": "114\n1724\n1639\n65\n1\n115\n0"
      },
      {
        "input": "42 80 48 -78 66 -26 43 -115 107 -4 -85 -4 -117 44 -6 -111 120 -95 -50 -27 65 -32 -13 -6 -36 27 -106 -71 -101 13 38 -90 92 4 101 78 35 -58 -16 94 -13 -74 9 68",
        "output": "109\n425\n396\n19\n1\n119\n2"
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
          "zh": "首欄不是規格指定的整數。",
          "en": "First field is not an integer."
        }
      },
      {
        "input": "5 0 120 1 -120 -1",
        "reason": {
          "zh": "資料少一欄，不符合輸入格式。",
          "en": "One required field is missing."
        }
      }
    ],
    "mode": "native",
    "modules": [],
    "requirements": [
      "loop",
      "continue"
    ],
    "batch": 20261209
  }
];
export const expandedTopicsA=[
  {
    "id": "progressive-tariff",
    "category": "basics",
    "zh": "分段費率與計價",
    "en": "Tiered tariffs"
  },
  {
    "id": "batch-packaging",
    "category": "basics",
    "zh": "整數除法與批次配置",
    "en": "Batch allocation"
  },
  {
    "id": "schedule-clock",
    "category": "basics",
    "zh": "時間換算與跨日",
    "en": "Clock arithmetic"
  },
  {
    "id": "eligibility-ranking",
    "category": "conditions",
    "zh": "多條件資格與排序",
    "en": "Eligibility and tie breaks"
  },
  {
    "id": "interval-union",
    "category": "conditions",
    "zh": "區間交集與聯集",
    "en": "Interval overlap"
  },
  {
    "id": "hysteresis-control",
    "category": "loops",
    "zh": "狀態機與遲滯控制",
    "en": "State machines and hysteresis"
  },
  {
    "id": "inventory-ledger",
    "category": "loops",
    "zh": "循序交易與庫存",
    "en": "Sequential ledger"
  }
];
