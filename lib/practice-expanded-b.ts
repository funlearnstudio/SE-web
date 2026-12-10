export const expandedB=[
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
    "batch": 20261209,
    "number": 281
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
    "batch": 20261209,
    "number": 286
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
    "batch": 20261209,
    "number": 291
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
    "batch": 20261209,
    "number": 296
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
    "batch": 20261209,
    "number": 301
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
    "batch": 20261209,
    "number": 306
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
