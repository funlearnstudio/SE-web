// Explicit mathematical contracts for all 160 original exercises.
export const clarifications:Record<string,{vars:string;rule:string;out:string}> = {
  "add": {
    "vars": "a、b 為兩個整數",
    "rule": "S = a + b；負數依一般有號整數加法處理",
    "out": "S（整數）"
  },
  "difference": {
    "vars": "a 為被減數，b 為減數",
    "rule": "D = a − b；結果可為負",
    "out": "D（整數）"
  },
  "product": {
    "vars": "a、b 為兩個整數",
    "rule": "P = a × b，符號按乘法規則決定",
    "out": "P（整數）"
  },
  "square": {
    "vars": "n 為底數（整數）",
    "rule": "S = n² = n × n",
    "out": "S（整數）"
  },
  "cube": {
    "vars": "n 為底數（整數）",
    "rule": "C = n³ = n × n × n；負底數的立方為負",
    "out": "C（整數）"
  },
  "rectangle": {
    "vars": "a 為長，b 為寬，皆非負整數",
    "rule": "A = a × b；任一邊為 0 時面積為 0",
    "out": "A（平方單位，整數）"
  },
  "perimeter": {
    "vars": "a、b 為矩形的兩個相鄰邊長",
    "rule": "P = 2(a+b)；四邊合計，含零長度的退化情況",
    "out": "P（長度單位，整數）"
  },
  "minutes": {
    "vars": "n 為非負整數小時數",
    "rule": "1 小時 = 60 分鐘，M = 60n",
    "out": "M（分鐘）"
  },
  "seconds": {
    "vars": "h 為小時、m 為分鐘、s 為秒",
    "rule": "T = 3600h + 60m + s；0≤m,s≤59",
    "out": "T（總秒數）"
  },
  "remainder": {
    "vars": "a 為非負被除數、b 為正除數",
    "rule": "a = bq+r，q 為非負整數且 0≤r<b",
    "out": "r（餘數）"
  },
  "last-digit": {
    "vars": "n 為非負整數",
    "rule": "個位數 d = n mod 10，0≤d≤9",
    "out": "d"
  },
  "tens-digit": {
    "vars": "n 為非負整數",
    "rule": "十位數 d = ⌊n/10⌋ mod 10；n<10 時為 0",
    "out": "d"
  },
  "quotient": {
    "vars": "a 為非負被除數、b 為正除數，且 b 整除 a",
    "rule": "a = bq，求整數 q",
    "out": "q"
  },
  "three-sum": {
    "vars": "a、b、c 為三個整數",
    "rule": "S = a+b+c",
    "out": "S"
  },
  "weighted": {
    "vars": "a、b、c 為三個原始分數",
    "rule": "W = 2a+3b+c；權重只乘不除，不是平均",
    "out": "W"
  },
  "change": {
    "vars": "a 為付款金額、b 為商品價格，a≥b≥0",
    "rule": "C = a−b；恰好付款時為 0",
    "out": "C（元）"
  },
  "celsius": {
    "vars": "n 為攝氏溫度（5 的整數倍）",
    "rule": "F = 9n/5+32；本題保證 F 為整數",
    "out": "F（華氏度）"
  },
  "linear": {
    "vars": "a 為斜率、b 為截距、x 為自變數（皆整數）",
    "rule": "y = ax+b，先乘後加",
    "out": "y"
  },
  "greeting": {
    "vars": "name 為不含空白的英文名字",
    "rule": "在名字前接上 Hello 與一個半形空格；保留大小寫",
    "out": "Hello name（name 替換成輸入文字）"
  },
  "swap": {
    "vars": "a、b 為依序讀入的兩個整數",
    "rule": "不改變數值，只顛倒輸出順序",
    "out": "第一行 b，第二行 a"
  },
  "even": {
    "vars": "n 為整數",
    "rule": "若 n mod 2=0 為偶數，否則為奇數；0 為偶數",
    "out": "Even 或 Odd"
  },
  "positive": {
    "vars": "n 為整數",
    "rule": "判斷 n>0，0 不屬於正數",
    "out": "Yes 或 No"
  },
  "max-two": {
    "vars": "a、b 為整數",
    "rule": "max(a,b) 為不小於兩者的其中一個值；相等時仍只輸出一次",
    "out": "最大值 M"
  },
  "min-two": {
    "vars": "a、b 為整數",
    "rule": "min(a,b) 為不大於兩者的其中一個值",
    "out": "最小值 M"
  },
  "absolute": {
    "vars": "n 為整數",
    "rule": "n≥0 時 A=n，n<0 時 A=−n；不得使用模組",
    "out": "A"
  },
  "pass": {
    "vars": "n 為分數",
    "rule": "n≥60（包含60）及格，否則不及格",
    "out": "Pass 或 Fail"
  },
  "equal": {
    "vars": "a、b 為整數",
    "rule": "僅在 a=b 時成立",
    "out": "Yes 或 No"
  },
  "multiple": {
    "vars": "a 為整數，b 為正整數",
    "rule": "a mod b=0 代表 b 整除 a",
    "out": "Yes 或 No"
  },
  "interval": {
    "vars": "n 為整數",
    "rule": "10≤n≤20（兩端包含）",
    "out": "Yes 或 No"
  },
  "outside": {
    "vars": "n 為整數",
    "rule": "合法範圍 0≤n≤100；兩端均合法",
    "out": "Invalid 或 OK"
  },
  "leap": {
    "vars": "n 為正的西元年份",
    "rule": "閏年：400 整除 n，或 4 整除 n 且 100 不整除 n",
    "out": "Yes（閏年）或 No"
  },
  "triangle": {
    "vars": "a、b、c 為正整數邊長",
    "rule": "須同時滿足 a+b>c、a+c>b、b+c>a；等號不算三角形",
    "out": "Yes 或 No"
  },
  "right-triangle": {
    "vars": "a≤b≤c 為三個正整數邊長",
    "rule": "畢氏定理 a²+b²=c²，c 為最長邊",
    "out": "Yes 或 No"
  },
  "discount": {
    "vars": "n 為非負整數原價",
    "rule": "n≥1000 時 P=n−100，否則 P=n；只折一次",
    "out": "P（元）"
  },
  "shipping": {
    "vars": "n 為非負購物金額",
    "rule": "n≥500 時運費 0，否則運費 60；總額為商品金額加運費",
    "out": "總額 P（元）"
  },
  "password": {
    "vars": "word 為不含空白的文字",
    "rule": "和固定字串 SE2026 完全一致（區分大小寫）",
    "out": "OK 或 Denied"
  },
  "both": {
    "vars": "a、b 為布林值 true 或 false",
    "rule": "a AND b：只有兩者均真才成立",
    "out": "Yes 或 No"
  },
  "either": {
    "vars": "a、b 為布林值 true 或 false",
    "rule": "a OR b：至少一者為真（兩者都真也成立）",
    "out": "Yes 或 No"
  },
  "sign": {
    "vars": "n 為整數",
    "rule": "n>0 為正，n<0 為負，n=0 為零",
    "out": "Positive、Negative 或 Zero"
  },
  "max-three": {
    "vars": "a、b、c 為整數",
    "rule": "M=max(a,b,c)，有相同最大值仍只輸出一次",
    "out": "M"
  },
  "sum": {
    "vars": "n 為上限",
    "rule": "S=Σ(i=1..n)i；包含 1 與 n",
    "out": "S"
  },
  "sum-even": {
    "vars": "n 為上限",
    "rule": "S 為 1..n 中 i mod 2=0 的 i 之和；沒有則 0",
    "out": "S"
  },
  "sum-odd": {
    "vars": "n 為上限",
    "rule": "S 為 1..n 中 i mod 2≠0 的 i 之和",
    "out": "S"
  },
  "sum-squares": {
    "vars": "n 為上限",
    "rule": "S=Σ(i=1..n)i²，先平方再累加",
    "out": "S"
  },
  "sum-cubes": {
    "vars": "n 為上限",
    "rule": "S=Σ(i=1..n)i³",
    "out": "S"
  },
  "factorial": {
    "vars": "n 為非負整數",
    "rule": "n!=1×2×…×n，0!=1；空乘積為 1",
    "out": "n!"
  },
  "power-two": {
    "vars": "n 為非負指數",
    "rule": "2⁰=1；2ⁿ 為 n 個 2 相乘；用迴圈",
    "out": "2ⁿ"
  },
  "count-three": {
    "vars": "n 為上限",
    "rule": "計數 1≤i≤n 且 i mod 3=0 的整數",
    "out": "數量 C"
  },
  "skip-five": {
    "vars": "n 為上限",
    "rule": "S=Σ i，其中 1≤i≤n 且 i mod 5≠0；用 continue 跳過倍數",
    "out": "S"
  },
  "first-multiple": {
    "vars": "n 為搜尋起點",
    "rule": "求最小 m≥n 且 m mod 7=0；n 已是倍數時 m=n",
    "out": "m"
  },
  "countdown": {
    "vars": "n 為起始正整數",
    "rule": "依序減 1，到 1 停止，不輸出 0",
    "out": "n 行：n,n−1,…,1"
  },
  "multiplication-table": {
    "vars": "n 為乘數",
    "rule": "第 i 項 M_i=n×i，i=1..9",
    "out": "九行 M_1 至 M_9"
  },
  "fibonacci": {
    "vars": "n 為從 0 起算的索引",
    "rule": "費氏數列 F_0=0、F_1=1；n≥2 時 F_n=F_(n−1)+F_(n−2)。前六項為 0,1,1,2,3,5",
    "out": "F_n"
  },
  "triangular": {
    "vars": "n 為項數",
    "rule": "T_i=1+2+…+i；T_1=1，T_i=T_(i−1)+i",
    "out": "n 行 T_1 至 T_n"
  },
  "alternating": {
    "vars": "n 為最後一項",
    "rule": "奇數 i 加、偶數 i 減；S=Σ(-1)^(i+1)·i，i=1..n",
    "out": "S"
  },
  "pairs": {
    "vars": "n 為兩個編號的上限",
    "rule": "有序對 (i,j)，兩者獨立取 1..n；含 i=j，(i,j) 與 (j,i) 不同",
    "out": "配對數 C"
  },
  "strict-pairs": {
    "vars": "n 為編號上限",
    "rule": "只計 1≤i<j≤n 的配對；相等不算",
    "out": "配對數 C"
  },
  "diagonal": {
    "vars": "n 為正方形格子邊長",
    "rule": "列 i、行 j 均從 1 到 n；只計 i=j 的格子",
    "out": "格數 C"
  },
  "sum-until": {
    "vars": "n 為目標值",
    "rule": "求最小正整數 k，令 T_k=1+…+k≥n；T_(k−1)<n",
    "out": "k"
  },
  "range-product": {
    "vars": "a、b 為區間起點與終點",
    "rule": "P=a×(a+1)×…×b；a=b 時只乘一次",
    "out": "P"
  },
  "digit-sum": {
    "vars": "n 為十進位非負整數",
    "rule": "設各位為 d_i，S=Σd_i；0 的數字和為 0",
    "out": "S"
  },
  "digit-count": {
    "vars": "n 為非負整數",
    "rule": "計十進位表示位數，不補前導零；0 為一位",
    "out": "位數 C"
  },
  "reverse-number": {
    "vars": "n 為非負整數",
    "rule": "將十進位各位倒序後視為整數；末尾的 0 反轉後成前導零並省略",
    "out": "反轉整數 R"
  },
  "palindrome": {
    "vars": "n 為非負整數",
    "rule": "正序與倒序的十進位字元完全一致才是迴文；0 為迴文",
    "out": "Yes 或 No"
  },
  "digit-product": {
    "vars": "n 為正整數",
    "rule": "P=各位數相乘；含任何 0 則 P=0",
    "out": "P"
  },
  "digit-max": {
    "vars": "n 為非負整數",
    "rule": "在十進位各位數中求最大值；0 的最大位為 0",
    "out": "最大數字 M"
  },
  "digit-zeros": {
    "vars": "n 為正整數",
    "rule": "統計十進位表示中實際出現的 0；不算前導零",
    "out": "數量 C"
  },
  "divisors": {
    "vars": "n 為正整數",
    "rule": "正因數 d 滿足 1≤d≤n 且 n mod d=0；含 1、n",
    "out": "因數數量 C"
  },
  "divisor-sum": {
    "vars": "n 為正整數",
    "rule": "S=Σd，d 為 n 的正因數，包含 n",
    "out": "S"
  },
  "prime": {
    "vars": "n 為正整數",
    "rule": "質數 n≥2 且正因數只有 1 與 n；1 不是質數",
    "out": "Yes 或 No"
  },
  "perfect": {
    "vars": "n 為正整數",
    "rule": "真因數為 1≤d<n 且 d 整除 n；其總和等於 n 才是完全數",
    "out": "Yes 或 No"
  },
  "square-test": {
    "vars": "n 為非負整數",
    "rule": "存在非負整數 k，使 k²=n 即成立；0 是完全平方數",
    "out": "Yes 或 No"
  },
  "is-power-two": {
    "vars": "n 為正整數",
    "rule": "存在整數 k≥0 使 n=2^k；1=2⁰",
    "out": "Yes 或 No"
  },
  "binary-ones": {
    "vars": "n 為非負整數",
    "rule": "n=Σb_i·2^i，b_i∈{0,1}；計算 Σb_i，n=0 時為 0",
    "out": "1 的數量 C"
  },
  "trailing-zero": {
    "vars": "n 為正整數",
    "rule": "n! 每個尾零對應一組因數 2×5；S=⌊n/5⌋+⌊n/25⌋+⌊n/125⌋+…，直到商為 0",
    "out": "尾零數 S"
  },
  "collatz": {
    "vars": "n 為起始正整數",
    "rule": "若 x 為偶數，下一項 x/2；若為奇數，下一項 3x+1；到 1 停止，每次轉換計一步",
    "out": "步數 C（n=1 時 0）"
  },
  "next-prime": {
    "vars": "n 為下界",
    "rule": "求嚴格大於 n 的最小質數 p；質數 p≥2 且無其他正因數",
    "out": "p"
  },
  "count-prime": {
    "vars": "n 為上限",
    "rule": "統計 2≤p≤n 中質數個數；1 不算",
    "out": "數量 C"
  },
  "gcd": {
    "vars": "a、b 為正整數",
    "rule": "gcd(a,b) 是最大的共同正因數；gcd(a,0)=a，gcd(a,b)=gcd(b,a mod b)",
    "out": "最大公因數 g"
  },
  "lcm": {
    "vars": "a、b 為正整數",
    "rule": "最小公倍數為最小同時被 a,b 整除的正整數；lcm(a,b)=ab/gcd(a,b)",
    "out": "最小公倍數 m"
  },
  "array-sum": {
    "vars": "n 為元素數，a_i 為第 i 格（0 起）",
    "rule": "S=Σa_i，i=0..n−1",
    "out": "S"
  },
  "array-max": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "M=max(a_0,…,a_(n−1))；全負仍取最大者",
    "out": "M"
  },
  "array-min": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "M=min(a_0,…,a_(n−1))",
    "out": "M"
  },
  "array-range": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "R=max(a)−min(a)，單元素時 R=0",
    "out": "R"
  },
  "array-even": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "計數 a_i mod 2=0 的索引；重複元素分別計",
    "out": "C"
  },
  "array-positive": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "S=Σa_i（只納入 a_i>0）；無正數為 0",
    "out": "S"
  },
  "array-reverse": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "從 a_(n−1) 倒序至 a_0，不依大小排序",
    "out": "n 行，各一個元素"
  },
  "array-prefix": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "P_i=a_0+…+a_i，i=0..n−1；每項包含自身",
    "out": "n 行 P_0 至 P_(n−1)"
  },
  "array-increasing": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "所有 1≤i<n 均須滿足 a_i≥a_(i−1)；相等可，n=1 成立",
    "out": "Yes 或 No"
  },
  "array-palindrome": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "所有 i 均須滿足 a_i=a_(n−1−i)",
    "out": "Yes 或 No"
  },
  "array-max-index": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "求最小索引 i，滿足 a_i=max(a)；索引從 0 起",
    "out": "i"
  },
  "array-adjacent": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "計數 1≤i<n 且 a_i=a_(i−1)；連續三個相同算兩對",
    "out": "C"
  },
  "array-inversions": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "計數 0≤i<j<n 且 a_i>a_j；相等不算",
    "out": "C"
  },
  "array-distinct": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "每種整數只算一次；不得使用 Set",
    "out": "不同值數 C"
  },
  "array-max-subarray": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "在所有 0≤L≤R<n 中求 max(Σ(i=L..R)a_i)；必須非空，不能跳過中間元素",
    "out": "最大總和 S"
  },
  "array-selection": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "選擇排序：每輪找未排序區最小值，和區首交換；非遞減輸出",
    "out": "n 行，由小至大，保留重複"
  },
  "array-bubble": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "氣泡排序：反覆比較相鄰元素，若左大於右則交換，直至有序",
    "out": "n 行，由小至大，保留重複"
  },
  "array-insertion": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "插入排序：維護已排序前綴，把下一項插入正確位置",
    "out": "n 行，由小至大，保留重複"
  },
  "array-longest-rise": {
    "vars": "n 為元素數，a_i 為各格",
    "rule": "找最長連續區間 [L,R]，其中每一對相鄰元素嚴格遞增；相等會中斷",
    "out": "長度 R−L+1"
  },
  "array-search": {
    "vars": "n 為元素數，a_i 為各格，x 為目標",
    "rule": "搜尋最小索引 i 使 a_i=x；找不到為 -1",
    "out": "i 或 -1"
  },
  "fn-square": {
    "vars": "n 為整數輸入，x 為函式參數",
    "rule": "自訂函式回傳 x²；主程式以 n 呼叫",
    "out": "n²"
  },
  "fn-max": {
    "vars": "a、b 為整數，x、y 為函式參數",
    "rule": "自訂函式回傳 max(x,y)，以 a,b 呼叫",
    "out": "最大值 M"
  },
  "fn-abs": {
    "vars": "n 為整數，x 為函式參數",
    "rule": "自訂函式回傳 x≥0 時 x，否則 −x",
    "out": "絕對值 A"
  },
  "fn-parity": {
    "vars": "n 為整數，x 為函式參數",
    "rule": "自訂函式回傳布林 x mod 2=0；主程式呼叫",
    "out": "true 或 false（小寫）"
  },
  "fn-compose": {
    "vars": "n 為整數，x 為函式參數",
    "rule": "先用平方函式 f(x)=x²，再用遞增函式 g(x)=x+1；輸出 g(f(n))",
    "out": "n²+1"
  },
  "fn-area": {
    "vars": "a、b 為正整數邊長，x、y 為函式參數",
    "rule": "自訂面積函式 A(x,y)=xy；主程式以 a,b 呼叫",
    "out": "面積 A"
  },
  "fn-factorial": {
    "vars": "n 為非負整數",
    "rule": "遞迴定義 f(0)=1；f(n)=n·f(n−1)，n≥1",
    "out": "f(n)"
  },
  "fn-fibonacci": {
    "vars": "n 為從 0 起算的項目索引",
    "rule": "F_0=0、F_1=1；F_n=F_(n−1)+F_(n−2)，n≥2；用遞迴函式",
    "out": "F_n"
  },
  "fn-triangular": {
    "vars": "n 為非負整數",
    "rule": "T_0=0；T_n=n+T_(n−1)，n≥1；使用遞迴",
    "out": "T_n"
  },
  "fn-gcd": {
    "vars": "a、b 為非負整數且不同時為 0",
    "rule": "G(a,0)=a；b>0 時 G(a,b)=G(b,a mod b)；使用遞迴",
    "out": "G(a,b)"
  },
  "fn-power": {
    "vars": "a 為底數、b 為非負指數",
    "rule": "P(a,0)=1（含 0⁰），P(a,b)=a·P(a,b−1)；可用遞迴快速冪",
    "out": "P(a,b)"
  },
  "fn-digits": {
    "vars": "n 為非負整數",
    "rule": "S(0)=0；S(n)=n mod 10+S(⌊n/10⌋)，n>0",
    "out": "S(n)"
  },
  "fn-binomial": {
    "vars": "n 為總數，k 為選取數",
    "rule": "C(n,0)=C(n,n)=1；0<k<n 時 C(n,k)=C(n−1,k−1)+C(n−1,k)；使用 Pascal 遞迴",
    "out": "C(n,k)"
  },
  "fn-generic": {
    "vars": "word 為無空白文字，T 為泛型參數",
    "rule": "宣告泛型 identity[T](value:T)→T，原樣回傳 value",
    "out": "word（不修改）"
  },
  "fn-closure": {
    "vars": "a 為閉包捕捉的固定值，b 為呼叫值",
    "rule": "外層函式接收 a 並回傳內層函式 f(x)=a+x，再以 b 呼叫",
    "out": "a+b"
  },
  "fn-test": {
    "vars": "n 為整數",
    "rule": "自訂函式 f(x)=2x，實際以 test.equal 驗證 f(n)=2n，測試成功後才輸出",
    "out": "2n"
  },
  "fn-type": {
    "vars": "n 為整數增量",
    "rule": "自訂 Counter 型別，value 初值 0，add(n) 將 value 加 n；建立實例並呼叫",
    "out": "物件的 value"
  },
  "fn-error": {
    "vars": "n 為整數",
    "rule": "n<0 時用 fail 拋出訊息 Invalid 並捕捉；n≥0 回傳原值",
    "out": "Invalid 或 n"
  },
  "fn-match": {
    "vars": "n 為整數狀態碼",
    "rule": "以 match/case 分類：200→OK、404→Missing，其餘→Other",
    "out": "對應文字"
  },
  "fn-matrix": {
    "vars": "n 為矩陣邊長，a_(i,j) 為第 i 列第 j 欄整數（0 起）",
    "rule": "主對角線 i=j；S=Σ(i=0..n−1)a_(i,i)，非副對角線",
    "out": "S"
  },
  "math-sqrt": {
    "vars": "n 為非負完全平方數",
    "rule": "求非負 r，使 r²=n；使用 math.sqrt",
    "out": "r"
  },
  "math-abs": {
    "vars": "n 為整數",
    "rule": "A=abs(n)，即非負距離 0；使用 math.abs",
    "out": "A"
  },
  "math-floor": {
    "vars": "n 為有限小數",
    "rule": "⌊n⌋ 為不大於 n 的最大整數；例如 −1.2→−2",
    "out": "⌊n⌋"
  },
  "math-ceil": {
    "vars": "n 為有限小數",
    "rule": "⌈n⌉ 為不小於 n 的最小整數；例如 −1.2→−1",
    "out": "⌈n⌉"
  },
  "math-round": {
    "vars": "n 為非負小數",
    "rule": "四捨五入 R=⌊n+0.5⌋，正好 .5 向上",
    "out": "R"
  },
  "math-clamp": {
    "vars": "n 為整數",
    "rule": "R=min(100,max(0,n))；0 與 100 包含",
    "out": "R"
  },
  "math-sign": {
    "vars": "n 為整數",
    "rule": "n<0 為 −1，n=0 為 0，n>0 為 1",
    "out": "符號值"
  },
  "math-gcd": {
    "vars": "a、b 為非負整數，至少一個為正",
    "rule": "g 為最大公因數；G(a,0)=a，G(a,b)=G(b,a mod b)",
    "out": "g"
  },
  "math-lcm": {
    "vars": "a、b 為正整數",
    "rule": "m=ab/gcd(a,b)，為最小正公倍數",
    "out": "m"
  },
  "math-factorial": {
    "vars": "n 為非負整數",
    "rule": "n!=1×…×n，0!=1",
    "out": "n!"
  },
  "math-comb": {
    "vars": "n 為總數，k 為選取數",
    "rule": "C(n,k)=n!/[k!(n−k)!]，選取不計順序",
    "out": "C(n,k)"
  },
  "math-perm": {
    "vars": "n 為總數，k 為選取數",
    "rule": "P(n,k)=n!/(n−k)!，順序不同算不同",
    "out": "P(n,k)"
  },
  "math-hypot": {
    "vars": "a、b 為非負直角邊長",
    "rule": "斜邊 c=√(a²+b²)，保證為整數",
    "out": "c"
  },
  "math-lerp": {
    "vars": "a、b 為偶整數端點",
    "rule": "線性插值 f(t)=a+(b−a)t；t 固定 0.5",
    "out": "f(0.5)"
  },
  "math-pow": {
    "vars": "a 為底數，b 為正指數",
    "rule": "P=a^b，表示 b 個 a 相乘",
    "out": "P"
  },
  "stats-mean": {
    "vars": "a、b、c 為整數觀測值",
    "rule": "平均 μ=(a+b+c)/3，保證整除",
    "out": "μ"
  },
  "stats-median": {
    "vars": "a、b、c 為整數觀測值",
    "rule": "將三數由小到大排，第二項為中位數；允許相同",
    "out": "中位數 M"
  },
  "stats-variance": {
    "vars": "a、b、c 為等差整數觀測值",
    "rule": "μ=(a+b+c)/3；樣本變異數 s²=((a−μ)²+(b−μ)²+(c−μ)²)/2，分母為 n−1=2",
    "out": "s²"
  },
  "stats-stdev": {
    "vars": "a、b、c 為非遞減等差整數觀測值",
    "rule": "μ=(a+b+c)/3；樣本標準差 s=√(((a−μ)²+(b−μ)²+(c−μ)²)/2)",
    "out": "s"
  },
  "math-log2": {
    "vars": "n 為正的 2 的冪",
    "rule": "求整數 k≥0 使 2^k=n，即 log₂(n)",
    "out": "k"
  },
  "text-contains": {
    "vars": "a 為主字串、b 為搜尋字串",
    "rule": "b 須以連續字元形式出現在 a 內；區分大小寫",
    "out": "true 或 false"
  },
  "text-starts": {
    "vars": "a 為主字串、b 為字首",
    "rule": "a 的前 length(b) 個字元完全等於 b 才成立；區分大小寫",
    "out": "true 或 false"
  },
  "text-ends": {
    "vars": "a 為主字串、b 為字尾",
    "rule": "a 的末 length(b) 個字元完全等於 b 才成立；區分大小寫",
    "out": "true 或 false"
  },
  "text-repeat": {
    "vars": "word 為 ASCII 字詞，n 為重複次數",
    "rule": "連接 n 份 word，中間不加空格或分隔符",
    "out": "重複後字串"
  },
  "text-replace": {
    "vars": "word 為 ASCII 字詞",
    "rule": "每個小寫 a 替換成大寫 X；其餘字元不變",
    "out": "新字串"
  },
  "text-split": {
    "vars": "word 為逗號分隔的 ASCII 詞組",
    "rule": "每個逗號分隔相鄰欄位；欄位均非空，欄數=逗號數+1",
    "out": "欄位數 C"
  },
  "text-join": {
    "vars": "a、b、c 為 ASCII 字詞",
    "rule": "依序連接 a、半形連字號 -、b、-、c；沒有額外空格",
    "out": "連接結果"
  },
  "text-trim": {
    "vars": "word 為不含空白的字詞",
    "rule": "先在前後各加兩個空格，再用 trim 移除首尾空白",
    "out": "word"
  },
  "hex-encode": {
    "vars": "word 為 ASCII 字詞",
    "rule": "每個 ASCII 位元組轉成兩位十六進位（0–9,a–f），不足補 0，依序連接",
    "out": "小寫十六進位字串"
  },
  "hex-decode": {
    "vars": "word 為合法偶數長度十六進位字串",
    "rule": "每兩個十六進位數字還原一個 ASCII 位元組，依序轉成可列印文字",
    "out": "解碼文字"
  },
  "json-name": {
    "vars": "raw 為無空白 JSON 物件",
    "rule": "解析 JSON，讀取鍵 name 對應的字串值，不含 JSON 引號",
    "out": "name 的文字值"
  },
  "json-sum": {
    "vars": "raw 為無空白 JSON 陣列，含恰好三個整數 a,b,c",
    "rule": "解析 JSON，按索引 0,1,2 取得整數；S=a+b+c",
    "out": "S"
  },
  "path-name": {
    "vars": "word 為使用 / 的相對檔案路徑",
    "rule": "取最後一個 / 後方的完整檔名（保留副檔名）",
    "out": "檔名"
  },
  "path-extension": {
    "vars": "word 為檔名",
    "rule": "一般副檔名由最後一個 . 起至結尾，保留點；沒有則 None",
    "out": "副檔名或 None"
  },
  "option-fallback": {
    "vars": "n 為整數",
    "rule": "n≥0 建立 Some(n)，否則 None；option.or 在缺值時以 0 替代",
    "out": "n（非負）或 0"
  },
  "result-fallback": {
    "vars": "n 為整數",
    "rule": "n≥0 建立 Ok(n)，否則 Err(Invalid)；result.or 在失敗時回傳 0",
    "out": "n（非負）或 0"
  },
  "numeric-dot": {
    "vars": "a,b 為向量 u，c,d 為向量 v 的分量",
    "rule": "u·v=ac+bd；兩向量維度皆 2",
    "out": "內積 D"
  },
  "numeric-sum": {
    "vars": "a、b、c 為向量三個分量",
    "rule": "S=a+b+c；以 numeric.sum 計算",
    "out": "S"
  },
  "crypto-equal": {
    "vars": "a、b 為 ASCII 字詞",
    "rule": "以 constant_time_equal 比對整個字串，長度或任一字元不同即不相等",
    "out": "true 或 false"
  },
  "random-fixed": {
    "vars": "n 為整數，同時為上下界",
    "rule": "random.int 在閉區間 [n,n] 取值，只有 n 一種可能",
    "out": "n"
  }
};
