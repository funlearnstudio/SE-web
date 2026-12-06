export type ModuleMember = {
  name: string;
  usage: string;
  description: { en: string; zh: string };
  kind?: 'function' | 'value';
};

export type SeModule = {
  name: string;
  group: string;
  description: { en: string; zh: string };
  members: ModuleMember[];
  example: string;
};

const zhExact: Record<string, string> = {
  'Read a file. Fallible.': '讀取檔案。此操作可能失敗。',
  'Write a file. Fallible.': '寫入檔案。此操作可能失敗。',
  'Append Text to a file. Fallible.': '將 Text 追加到檔案。此操作可能失敗。',
  'Open a file handle. Fallible.': '開啟檔案 handle。此操作可能失敗。',
  'Copy a file. Fallible.': '複製檔案。此操作可能失敗。',
  'Move or rename a path. Fallible.': '移動或重新命名路徑。此操作可能失敗。',
  'Recursively copy a directory. Fallible.': '遞迴複製目錄。此操作可能失敗。',
  'Remove a file or directory tree. Fallible.': '移除檔案或整個目錄樹。此操作可能失敗。',
  'Create directories. Fallible.': '建立目錄。此操作可能失敗。',
  'Join one or more path parts.': '合併一個或多個路徑片段。',
  'Return the final path component.': '回傳路徑最後一個元件。',
  'Return the extension.': '回傳副檔名。',
  'Return the parent path.': '回傳父層路徑。',
  'Check whether a path exists.': '檢查路徑是否存在。',
  'Check whether a path is a file.': '檢查路徑是否為檔案。',
  'Check whether a path is a directory.': '檢查路徑是否為目錄。',
  'Return the current Time value.': '回傳目前的 Time 值。',
  'Convert Time to a Unix timestamp.': '將 Time 轉換成 Unix timestamp。',
  'Convert a Unix timestamp to Time.': '將 Unix timestamp 轉換成 Time。',
  'Format Time as UTC ISO-8601.': '將 Time 格式化為 UTC ISO-8601。',
  'Random Int in an inclusive range.': '在包含端點的範圍內產生隨機 Int。',
  'Random Num in [0, 1).': '產生 [0, 1) 範圍的隨機 Num。',
  'Parse JSON Text into an SE value.': '將 JSON Text 解析成 SE 值。',
  'Serialize an SE value as compact JSON.': '將 SE 值序列化為精簡 JSON。',
  'Serialize an SE value as formatted JSON.': '將 SE 值序列化為格式化 JSON。',
  'Trim surrounding whitespace.': '移除文字前後空白。',
  'Check whether Text contains a substring.': '檢查 Text 是否包含子字串。',
  'Check a prefix.': '檢查文字開頭。',
  'Check a suffix.': '檢查文字結尾。',
  'Replace text.': '替換文字。',
  'Split Text into a List.': '將 Text 切割成 List。',
  'Join values using a separator.': '使用分隔符號連接值。',
  'Repeat Text.': '重複 Text。',
  'Reverse a collection.': '反轉集合。',
  'Check membership.': '檢查成員是否存在。',
  'Return the first value.': '回傳第一個值。',
  'Return the last value.': '回傳最後一個值。',
  'Remove duplicate values.': '移除重複值。',
  'Sort values.': '排序值。',
  'Return Map keys.': '回傳 Map 的 keys。',
  'Return Map values.': '回傳 Map 的 values。',
  'Assert a Bool is true.': '斷言 Bool 為 true。',
  'Assert two values are equal.': '斷言兩個值相等。',
  'Assert two values differ.': '斷言兩個值不同。',
  'Fail a test explicitly.': '明確讓測試失敗。',
  'Start a managed task.': '啟動 managed task。',
  'Wait for a managed task. Fallible.': '等待 managed task 完成。此操作可能失敗。',
  'Check whether a task is complete.': '檢查 task 是否完成。',
  'Start a managed worker task.': '啟動 managed worker task。',
  'Wait for a managed worker task. Fallible.': '等待 managed worker task 完成。此操作可能失敗。',
  'Check whether a worker task is complete.': '檢查 worker task 是否完成。',
  'Create an Option containing a value.': '建立包含值的 Option。',
  'Create an empty Option.': '建立空的 Option。',
  'Check whether an Option contains a value.': '檢查 Option 是否包含值。',
  'Check whether an Option is empty.': '檢查 Option 是否為空。',
  'Get the contained value. Fallible.': '取得其中的值。此操作可能失敗。',
  'Return the value or a fallback.': '回傳值；沒有值時回傳 fallback。',
  'Create a successful Result.': '建立成功的 Result。',
  'Create a failed Result.': '建立失敗的 Result。',
  'Check for success.': '檢查是否成功。',
  'Check for failure.': '檢查是否失敗。',
  'Get the success value. Fallible.': '取得成功值。此操作可能失敗。',
  'Get the error message.': '取得錯誤訊息。',
  'Return success value or fallback.': '成功時回傳值，否則回傳 fallback。',
  'Generate a random UUID v4.': '產生隨機 UUID v4。',
  'Validate a UUID string.': '驗證 UUID 字串。',
  'Arithmetic mean.': '算術平均數。',
  'Median.': '中位數。',
  'Sample variance.': '樣本變異數。',
  'Population variance.': '母體變異數。',
  'Sample standard deviation.': '樣本標準差。',
  'Population standard deviation.': '母體標準差。',
  'Encode Text as Base64.': '將 Text 編碼成 Base64。',
  'Decode Base64 Text. Fallible.': '解碼 Base64 Text。此操作可能失敗。',
  'Current UTC ISO timestamp.': '目前 UTC ISO 時間字串。',
  'Current Unix timestamp.': '目前 Unix timestamp。',
  'Serialize a value as safe JSON Text.': '將值序列化為安全的 JSON Text。',
  'Deserialize safe JSON Text. Fallible.': '反序列化安全 JSON Text。此操作可能失敗。',
  'Return the runtime SE type name.': '回傳 runtime 中的 SE 型別名稱。',
  'Check the runtime type name.': '檢查 runtime 型別名稱。',
  'Assert a runtime type and return the value.': '確認 runtime 型別後回傳原值。'
};

function zh(en: string): string {
  if (zhExact[en]) return zhExact[en];
  return en
    .replace(/Fallible\\./g, '此操作可能失敗。')
    .replace(/^Return /, '回傳 ')
    .replace(/^Create /, '建立 ')
    .replace(/^Check whether /, '檢查是否 ')
    .replace(/^Check /, '檢查 ')
    .replace(/^Run /, '執行 ')
    .replace(/^Start /, '啟動 ')
    .replace(/^Stop /, '停止 ')
    .replace(/^Open /, '開啟 ')
    .replace(/^Read /, '讀取 ')
    .replace(/^Write /, '寫入 ')
    .replace(/^Parse /, '解析 ')
    .replace(/^Serialize /, '序列化 ')
    .replace(/^Convert /, '轉換 ')
    .replace(/^Generate /, '產生 ')
    .replace(/^Validate /, '驗證 ')
    .replace(/^Execute /, '執行 ')
    .replace(/^Perform /, '執行 ')
    .replace(/^Capture /, '擷取 ')
    .replace(/^Set /, '設定 ')
    .replace(/^Get /, '取得 ')
    .replace(/^Remove /, '移除 ')
    .replace(/^Append /, '加入 ')
    .replace(/^Copy /, '複製 ')
    .replace(/^Move /, '移動 ')
    .replace(/^Find /, '尋找 ')
    .replace(/^Format /, '格式化 ')
    .replace(/^Add /, '加入 ')
    .replace(/^Subtract /, '相減 ')
    .replace(/^Multiply /, '相乘 ')
    .replace(/^Divide /, '相除 ')
    .replace(/^Map /, '映射 ')
    .replace(/^Filter /, '篩選 ')
    .replace(/^Reduce /, '歸約 ')
    .replace(/^Sort /, '排序 ')
    .replace(/^Match /, '比對 ')
    .replace(/^Invoke /, '呼叫 ')
    .replace(/^Connect /, '連線 ')
    .replace(/^Download /, '下載 ')
    .replace(/^Compile /, '編譯 ')
    .replace(/^Percent-encode /, '將以下內容進行 URL 百分比編碼：')
    .replace(/^Decode /, '解碼')
    .replace(/^Encode /, '編碼')
    .replace(/^Sum /, '計算總和：')
    .replace(/^Mean /, '計算平均數：')
    .replace(/^Transpose /, '轉置')
    .replace(/^Dot /, '計算內積：')
    .replace(/^Factorial /, '計算階乘：')
    .replace(/^Combination /, '計算組合數：')
    .replace(/^Extract /, '擷取')
    .replace(/^Count /, '計算')
    .replace(/^Compute /, '計算')
    .replace(/^Sign /, '簽署')
    .replace(/^Verify /, '驗證')
    .replace(/^Compose /, '建立')
    .replace(/^Send /, '寄送')
    .replace(/^Exchange /, '交換')
    .replace(/^Request /, '向端點請求')
    .replace(/^Fit /, '擬合')
    .replace(/^Predict /, '預測')
    .replace(/^Render /, '渲染')
    .replace(/^Detect /, '偵測')
    .replace(/^Save /, '儲存')
    .replace(/^Escape /, '跳脫')
    .replace(/^List /, '列出')
    .replace(/^Upload /, '上傳')
    .replace(/^Enable /, '啟用')
    .replace(/^Test /, '測試')
    .replace(/^Evaluate /, '執行並取得結果 ');
}
const f = (name: string, usage: string, en: string, kind: 'function' | 'value' = 'function'): ModuleMember => ({
  name, usage, description: { en, zh: zh(en) }, kind
});

const groupInfo: Record<string, { en: string; zh: string }> = {
  core: { en: 'Core & system', zh: '核心與系統' },
  data: { en: 'Data & text', zh: '資料與文字' },
  math: { en: 'Math & utility', zh: '數學與工具' },
  io: { en: 'Files & processes', zh: '檔案與 Process' },
  network: { en: 'Networking & web', zh: '網路與 Web' },
  concurrency: { en: 'Async & concurrency', zh: 'Async 與並行' },
  safety: { en: 'Types & safe values', zh: '型別與安全值' },
  ecosystem: { en: 'Ecosystem bridges', zh: '生態系 Bridge' },
  database: { en: 'Database', zh: '資料庫' },
  testing: { en: 'Testing & logging', zh: '測試與 Logging' }
};

export { groupInfo };

const base: Record<string, Omit<SeModule, 'name'>> = {
  file: {
    group: 'io', description: { en: 'File reading, writing, copy, move, and directory helpers.', zh: '檔案讀寫、複製、移動與目錄操作。' },
    members: [f('read','read path','Read a file. Fallible.'),f('write','write path text','Write a file. Fallible.'),f('append','append path text','Append Text to a file. Fallible.'),f('open','open path','Open a file handle. Fallible.'),f('copy','copy source target','Copy a file. Fallible.'),f('move','move source target','Move or rename a path. Fallible.'),f('copytree','copytree source target','Recursively copy a directory. Fallible.'),f('remove','remove path','Remove a file or directory tree. Fallible.'),f('mkdir','mkdir path','Create directories. Fallible.')],
    example: 'use file\n\ntry file.write "notes.txt" "Hello from SE"\ntext = try file.read "notes.txt"\nsay text\ntry file.write "copy.txt" text'
  },
  path: {
    group: 'io', description: { en: 'Filesystem path helpers.', zh: '檔案系統路徑處理工具。' },
    members: [f('join','join part...','Join one or more path parts.'),f('name','name path','Return the final path component.'),f('ext','ext path','Return the extension.'),f('parent','parent path','Return the parent path.'),f('exists','exists path','Check whether a path exists.'),f('is_file','is_file path','Check whether a path is a file.'),f('is_dir','is_dir path','Check whether a path is a directory.')],
    example: 'use path\n\nfile = path.join "data" "users.json"\nsay file\nsay path.ext file\nsay path.exists file'
  },
  time: {
    group: 'core', description: { en: 'SE Time value helpers.', zh: 'SE Time 值與 Unix/ISO 時間工具。' },
    members: [f('now','now','Return the current Time value.'),f('unix','unix time','Convert Time to a Unix timestamp.'),f('from_unix','from_unix timestamp','Convert a Unix timestamp to Time.'),f('iso','iso time','Format Time as UTC ISO-8601.')],
    example: 'use time\n\nnow = time.now\nsay time.iso now\nsay time.unix now'
  },
  math: {
    group: 'math', description: { en: 'Mathematics, trigonometry, combinatorics, and statistics.', zh: '數學、三角函數、組合數學與基礎統計。' },
    members: [
      f('pi','pi','Pi.','value'),f('e','e','Euler number.','value'),f('tau','tau','Tau (2*pi).','value'),f('inf','inf','Positive infinity.','value'),
      ...['sqrt','cbrt','abs','floor','ceil','round','trunc','sin','cos','tan','asin','acos','atan','sinh','cosh','tanh','asinh','acosh','atanh','exp','exp2','expm1','log','log10','log2','log1p','degrees','radians','gamma','lgamma','erf','erfc'].map(n=>f(n,`${n} number`,'Numeric math helper.')),
      ...['atan2','pow','fmod','remainder','copysign','nextafter'].map(n=>f(n,`${n} a b`,'Two-number math helper.')),
      f('hypot','hypot number number...','Euclidean norm for two or more values.'),f('min','min number number...','Minimum of two or more values.'),f('max','max number number...','Maximum of two or more values.'),f('clamp','clamp value min max','Clamp a number into a range.'),f('lerp','lerp a b t','Linear interpolation.'),f('map_range','map_range value in_min in_max out_min out_max','Map a value between ranges.'),f('sign','sign number','Return -1, 0, or 1.'),f('isfinite','isfinite number','Check whether a number is finite.'),f('isinf','isinf number','Check whether a number is infinite.'),f('isnan','isnan number','Check whether a number is NaN.'),f('gcd','gcd int int...','Greatest common divisor.'),f('lcm','lcm int int...','Least common multiple.'),f('factorial','factorial int','Factorial for a non-negative Int.'),f('comb','comb n k','Number of combinations.'),f('perm','perm n k','Number of permutations.'),f('sum','sum list','Sum numeric List values.'),f('mean','mean list','Mean of numeric List values.'),f('median','median list','Median of numeric List values.'),f('variance','variance list','Population variance helper.'),f('stddev','stddev list','Population standard deviation helper.')
    ],
    example: 'use math\n\nsay math.sqrt 81\nsay math.factorial 5\nsay math.clamp 120 0 100\nsay math.pi'
  },
  random: {
    group: 'math', description: { en: 'Random integer and number generation.', zh: '隨機整數與浮點數產生器。' },
    members: [f('int','int min max','Random Int in an inclusive range.'),f('num','num','Random Num in [0, 1).')],
    example: 'use random\n\nsay random.int 1 6\nsay random.num'
  },
  os: {
    group: 'core', description: { en: 'Operating-system and environment helpers.', zh: '作業系統與環境變數工具。' },
    members: [f('platform','platform','Current platform name.','value'),f('cwd','cwd','Current working directory.'),f('getenv','getenv name','Read an environment variable.'),f('has_env','has_env name','Check whether an environment variable exists.')],
    example: 'use os\n\nsay os.platform\nsay os.cwd\nif os.has_env "HOME"\n    say os.getenv "HOME"'
  },
  json: {
    group: 'data', description: { en: 'JSON parsing and serialization.', zh: 'JSON 解析與序列化。' },
    members: [f('parse','parse text','Parse JSON Text into an SE value.'),f('stringify','stringify value','Serialize an SE value as compact JSON.'),f('pretty','pretty value','Serialize an SE value as formatted JSON.')],
    example: 'use json\n\ndata = json.parse "{\\"name\\":\\"SE\\"}"\nsay data["name"]\nsay json.pretty data'
  },
  text: {
    group: 'data', description: { en: 'Text manipulation helpers.', zh: '文字處理工具。' },
    members: [f('trim','trim text','Trim surrounding whitespace.'),f('contains','contains text search','Check whether Text contains a substring.'),f('starts','starts text prefix','Check a prefix.'),f('ends','ends text suffix','Check a suffix.'),f('replace','replace text old new','Replace text.'),f('split','split text separator','Split Text into a List.'),f('join','join values separator','Join values using a separator.'),f('repeat','repeat text count','Repeat Text.')],
    example: 'use text\n\nwords = text.split "SE is simple" " "\nsay text.join words "-"\nsay text.trim "  hello  "'
  },
  collections: {
    group: 'data', description: { en: 'List, Map, Set, sorting, mapping, and filtering helpers.', zh: 'List、Map、Set、排序、map 與 filter 工具。' },
    members: [f('reverse','reverse values','Reverse a collection.'),f('contains','contains values value','Check membership.'),f('first','first values','Return the first value.'),f('last','last values','Return the last value.'),f('unique','unique values','Remove duplicate values.'),f('sort','sort values','Sort values.'),f('keys','keys map','Return Map keys.'),f('values','values map','Return Map values.'),f('filter','filter list predicate','Return values for which predicate is true.'),f('map','map list function','Transform every value into a new List.'),f('reduce','reduce list initial function','Reduce a List into one value.'),f('slice','slice list start end','Return a List slice.'),f('take','take list count','Take the first count values.'),f('drop','drop list count','Drop the first count values.'),f('sort_by','sort_by list field','Sort by a field/key.'),f('sort_by_desc','sort_by_desc list field','Sort descending by field/key.'),f('sort_with','sort_with list comparator','Sort using a comparator function.')],
    example: "use collections\n\ncollections.help\n\nnums = [3, 1, 3, 2]\nsay collections.sort nums\nsay collections.unique nums\nsay collections.first nums"
  },
  test: {
    group: 'testing', description: { en: 'Assertions for SE tests.', zh: 'SE 測試 assertion。' },
    members: [f('ok','ok condition','Assert a Bool is true.'),f('equal','equal actual expected','Assert two values are equal.'),f('not_equal','not_equal actual expected','Assert two values differ.'),f('fail','fail message','Fail a test explicitly.')],
    example: 'use test\n\ntest.equal 4 (2 + 2)\ntest.ok true\ntest.not_equal "SE" "Python"'
  },
  process: {
    group: 'io', description: { en: 'External process execution.', zh: '外部 process 執行。' },
    members: [f('run','run command args...','Run an external process. Fallible.'),f('output','output command','Capture process output. Fallible.')],
    example: 'use process\n\nversion = try process.output "node --version"\nsay version'
  },
  http: {
    group: 'network', description: { en: 'HTTP client helpers.', zh: 'HTTP client 工具。' },
    members: [f('get','get url','Perform an HTTP GET request. Fallible.'),f('post','post url body','Perform an HTTP POST request. Fallible.'),f('post_json','post_json url json','POST a JSON body. Fallible.'),f('request','request method url body','Perform a general HTTP request. Fallible.')],
    example: 'use http\n\nbody = try http.get "http://example.com"\nsay body'
  },
  web: {
    group: 'network', description: { en: 'SE HTTP server and routing.', zh: 'SE 內建 HTTP server 與 routing。' },
    members: [...['get','post','put','patch','delete'].map(n=>f(n,`${n} path handler`,`Register an HTTP ${n.toUpperCase()} route.`)),f('listen','listen port','Start the SE web server. Fallible.'),f('text','text body','Create a text response.'),f('json','json body','Create a JSON response.'),f('response','response status body type','Create a custom response.'),f('method','method','Current request method.'),f('path','path','Current request path.'),f('query','query','Current request query string.'),f('body','body','Current request body.'),f('header','header name','Read a request header.'),f('param','param name','Read a route parameter.'),f('handle','handle method path body','Invoke a route in-process.'),f('handle_status','handle_status method path body','Return in-process route status.'),f('route_count','route_count','Number of registered routes.')],
    example: 'use web\n\nmake home\n    give web.text "Hello from SE"\n\nweb.get "/" home\ntry web.listen 8080'
  },
  js: {
    group: 'ecosystem', description: { en: 'JavaScript bridge.', zh: 'JavaScript bridge。' },
    members: [f('run','run file','Run a JavaScript file. Fallible.'),f('output','output file','Run JavaScript and capture output. Fallible.'),f('eval','eval code','Evaluate JavaScript and capture output. Fallible.')],
    example: 'use js\n\nanswer = try js.eval "console.log(6 * 7)"\nsay answer'
  },
  ts: {
    group: 'ecosystem', description: { en: 'TypeScript bridge.', zh: 'TypeScript bridge。' },
    members: [f('run','run file','Run TypeScript. Fallible.'),f('compile','compile file','Compile TypeScript. Fallible.'),f('output','output file','Run TypeScript and capture output. Fallible.')],
    example: 'use ts\n\ntry ts.compile "app.ts"\noutput = try ts.output "app.ts"\nsay output'
  },
  function: {
    group: 'safety', description: { en: 'Function-value and higher-order helpers.', zh: '函式值與高階函式工具。' },
    members: [f('bind','bind function args...','Partially bind function arguments.'),f('partial','partial function args...','Create a partially applied function.'),f('call','call function args...','Call a function value.'),f('pipe','pipe value functions...','Pass a value through functions.'),f('reduce','reduce function list initial?','Reduce a List using a function.'),f('map','map function list','Map a function over a List.'),f('filter','filter function list','Filter a List using a predicate.')],
    example: 'use function\n\nmake double x\n    give x * 2\n\nnums = [1, 2, 3]\nsay function.map double nums'
  },
  async: {
    group: 'concurrency', description: { en: 'Managed asynchronous tasks.', zh: 'Managed asynchronous task。' },
    members: [f('run','run function args...','Start a managed task.'),f('await','await task','Wait for a managed task. Fallible.'),f('ready','ready task','Check whether a task is complete.')],
    example: 'use async\n\nmake work value\n    give value * 2\n\njob = async.run work 21\nanswer = try async.await job\nsay answer'
  },
  threading: {
    group: 'concurrency', description: { en: 'Managed worker tasks.', zh: 'Managed worker task。' },
    members: [f('run','run function args...','Start a managed worker task.'),f('join','join task','Wait for a managed worker task. Fallible.'),f('ready','ready task','Check whether a worker task is complete.')],
    example: 'use threading\n\nmake work value\n    give value * 2\n\nworker = threading.run work 21\nanswer = try threading.join worker\nsay answer'
  },
  option: {
    group: 'safety', description: { en: 'Optional-value helpers.', zh: 'Optional value 工具。' },
    members: [f('some','some value','Create an Option containing a value.'),f('none','none','Create an empty Option.'),f('is_some','is_some option','Check whether an Option contains a value.'),f('is_none','is_none option','Check whether an Option is empty.'),f('value','value option','Get the contained value. Fallible.'),f('or','or option fallback','Return the value or a fallback.')],
    example: 'use option\n\nvalue = option.some 42\nsay option.is_some value\nsay option.or value 0'
  },
  result: {
    group: 'safety', description: { en: 'Success/failure result helpers.', zh: '成功／失敗 Result 工具。' },
    members: [f('ok','ok value','Create a successful Result.'),f('err','err message','Create a failed Result.'),f('is_ok','is_ok result','Check for success.'),f('is_err','is_err result','Check for failure.'),f('value','value result','Get the success value. Fallible.'),f('error','error result','Get the error message.'),f('or','or result fallback','Return success value or fallback.')],
    example: 'use result\n\nanswer = result.ok 42\nsay result.is_ok answer\nsay result.or answer 0'
  },
  match: {
    group: 'safety', description: { en: 'Functional matching helpers.', zh: '函式式 matching 工具。' },
    members: [f('value','value subject pattern handler ... fallback','Match values with handler functions.'),f('option','option option some_handler none_handler','Match an Option.'),f('result','result result ok_handler error_handler','Match a Result.')],
    example: 'use match\nuse option\n\nmake on_some value\n    give value * 2\n\nmake on_none value\n    give 0\n\noption_value = option.some 5\nanswer = match.option option_value on_some on_none\nsay answer'
  },
  db: {
    group: 'database', description: { en: 'Local key/value database.', zh: '本機 key/value 資料庫。' },
    members: [f('open','open path','Open a local key/value database. Fallible.'),f('set','set database key value','Set and persist a Text value. Fallible.'),f('get','get database key','Get a value as Option.'),f('has','has database key','Check whether a key exists.'),f('remove','remove database key','Remove and persist a key. Fallible.'),f('keys','keys database','List keys.'),f('save','save database','Persist the database. Fallible.')],
    example: 'use db\n\nstore = try db.open "app.db"\ntry db.set store "name" "SE"\nvalue = db.get store "name"\nsay value'
  },
  https: {
    group: 'network', description: { en: 'HTTPS client through curl.', zh: '透過 curl 提供的 HTTPS client。' },
    members: [f('get','get url','Perform an HTTPS GET request. Fallible.'),f('post','post url body','Perform an HTTPS POST request. Fallible.'),f('post_json','post_json url json','POST JSON over HTTPS. Fallible.')],
    example: 'use https\n\nbody = try https.get "https://example.com"\nsay body'
  },
  data: {
    group: 'data', description: { en: 'Mutable List/Map/Set data helpers.', zh: '可變 List/Map/Set 資料操作工具。' },
    members: [f('append','append list value','Append to a List.'),f('extend','extend list values','Extend a List.'),f('insert','insert list index value','Insert into a List.'),f('pop','pop list index?','Remove and return a List value.'),f('clear','clear collection','Clear a List, Map, or Set.'),f('copy','copy collection','Shallow-copy a List, Map, or Set.'),f('get','get map key default?','Read a Map value with optional default.'),f('set','set map key value','Set a Map value.'),f('update','update map source','Merge Map values.'),f('delete','delete map key','Delete a Map key.'),f('has','has collection value','Check a List value or Map key.'),f('keys','keys map','List Map keys.'),f('values','values map','List Map values.'),f('items','items map','List Map key/value pairs.')],
    example: 'use data\n\nnums = [1, 2]\ndata.append nums 3\nsay nums\n\nuser = ["name": "SE"]\nsay data.get user "name" "unknown"'
  },
  net: {
    group: 'network', description: { en: 'HTTP/HTTPS networking through curl.', zh: '透過 curl 的 HTTP/HTTPS 網路工具。' },
    members: [f('get','get url','GET an HTTP/HTTPS URL through curl. Fallible.'),f('post','post url body','POST Text through curl. Fallible.'),f('post_json','post_json url json','POST JSON through curl. Fallible.'),f('request','request method url body','General network request. Fallible.'),f('download','download url path','Download a URL to a file. Fallible.')],
    example: 'use net\n\nbody = try net.get "https://example.com"\ntry net.download "https://example.com/file.txt" "file.txt"'
  },
  node: {
    group: 'ecosystem', description: { en: 'Node.js, npm, and npx bridge.', zh: 'Node.js、npm 與 npx bridge。' },
    members: [f('version','version','Return Node.js version. Fallible.'),f('run','run file','Run a Node.js file. Fallible.'),f('output','output file','Run Node.js and capture output. Fallible.'),f('eval','eval code','Evaluate JavaScript with Node.js. Fallible.'),f('npm','npm args','Run npm arguments. Fallible.'),f('npx','npx args','Run npx arguments. Fallible.')],
    example: 'use node\n\nsay try node.version\noutput = try node.eval "console.log(21 * 2)"\nsay output'
  },
  next: {
    group: 'ecosystem', description: { en: 'Next.js project commands.', zh: 'Next.js 專案指令 bridge。' },
    members: [f('create','create project','Create a Next.js project. Fallible.'),f('dev','dev project','Run npm run dev. Fallible.'),f('build','build project','Run npm run build. Fallible.'),f('start','start project','Run npm run start. Fallible.'),f('lint','lint project','Run npm run lint. Fallible.')],
    example: 'use next\n\ntry next.create "my-site"\ntry next.build "my-site"'
  },
  game: {
    group: 'ecosystem', description: { en: 'Small canvas-game scene builder.', zh: '輕量 Canvas 遊戲場景 builder。' },
    members: [f("new","new width height title","Create a game scene and return its id."),f("background","background scene color","Set scene background."),f("clear","clear scene","Clear draw commands."),f("rect","rect scene x y width height color fill","Draw a rectangle."),f("circle","circle scene x y radius color fill","Draw a circle."),f("line","line scene x1 y1 x2 y2 color width","Draw a line."),f("text","text scene text x y size color","Draw text."),f("script","script scene javascript","Append browser JavaScript to a scene."),f("html","html scene","Return generated scene HTML."),f("save","save scene path","Save scene HTML. Fallible."),f("show","show scene","Open scene in a browser. Fallible."),f("image","image scene url x y width height","Draw a browser image."),f("sprite","sprite scene name url x y width height","Add an image sprite."),f("sprite_color","sprite_color scene name x y width height color","Add a colored sprite."),f("position","position scene name x y","Set a sprite position."),f("move","move scene name dx dy","Move a sprite."),f("velocity","velocity scene name vx vy","Set sprite velocity."),f("animate","animate scene fps","Start the sprite animation loop."),f("key_move","key_move scene name key dx dy","Move a sprite when a key is pressed."),f("follow_mouse","follow_mouse scene name","Follow the mouse with a sprite."),f("sound","sound scene name url","Register a browser sound."),f("play","play scene name loop volume","Play a registered sound."),f("stop","stop scene name","Stop a registered sound."),f("fullscreen","fullscreen scene","Enable double-click fullscreen."),f("camera","camera scene x y","Set the scene camera offset."),f("particles","particles scene x y count color speed","Emit particles."),f("rect_hit","rect_hit ax ay aw ah bx by bw bh","Test rectangle overlap."),f("circle_hit","circle_hit ax ay ar bx by br","Test circle overlap."),f("distance","distance x1 y1 x2 y2","Distance between two points."),f("vector","vector x y","Create a 2D vector List.")],
    example: 'use game\n\nscene = game.new 640 360 "SE Game"\ngame.background scene "#111"\ngame.circle scene 320 180 50 "#8b7cff" true\ntry game.show scene'
  },
  statistics: {
    group: 'math', description: { en: 'Mean, median, variance, and standard deviation.', zh: '平均數、中位數、變異數與標準差。' },
    members: [f('mean','mean list','Arithmetic mean.'),f('median','median list','Median.'),f('variance','variance list','Sample variance.'),f('pvariance','pvariance list','Population variance.'),f('stdev','stdev list','Sample standard deviation.'),f('pstdev','pstdev list','Population standard deviation.')],
    example: 'use statistics\n\nnums = [10, 20, 30, 40]\nsay statistics.mean nums\nsay statistics.median nums\nsay statistics.stdev nums'
  },
  regex: {
    group: 'data', description: { en: 'Regular-expression helpers.', zh: 'Regular expression 工具。' },
    members: [f('match','match pattern text','Check whether all Text matches a regex.'),f('search','search pattern text','Search Text with a regex.'),f('replace','replace pattern text replacement','Regex replacement.'),f('split','split pattern text','Split Text with a regex.')],
    example: 'use regex\n\nemail = "hello@example.com"\nsay regex.search "@" email\nsay regex.replace "example" email "se"'
  },
  base64: {
    group: 'data', description: { en: 'Base64 encoding and decoding.', zh: 'Base64 編碼與解碼。' },
    members: [f('encode','encode text','Encode Text as Base64.'),f('decode','decode text','Decode Base64 Text. Fallible.')],
    example: 'use base64\n\nencoded = base64.encode "Hello SE"\nsay encoded\nsay try base64.decode encoded'
  },
  uuid: {
    group: 'data', description: { en: 'UUID v4 generation and validation.', zh: 'UUID v4 產生與驗證。' },
    members: [f('v4','v4','Generate a random UUID v4.'),f('valid','valid text','Validate a UUID string.')],
    example: 'use uuid\n\nid = uuid.v4\nsay id\nsay uuid.valid id'
  },
  iter: {
    group: 'data', description: { en: 'Range, enumerate, zip, product, permutations, and combinations.', zh: 'Range、enumerate、zip、product、排列與組合工具。' },
    members: [f('range','range stop | range start stop step?','Build an Int range as a List.'),f('enumerate','enumerate list','Pair indexes with values.'),f('zip','zip list list','Zip two Lists.'),f('product','product list list','Cartesian product.'),f('permutations','permutations list r?','Generate permutations.'),f('combinations','combinations list r','Generate combinations.')],
    example: 'use iter\n\nnums = iter.range 1 6\nsay nums\nsay iter.enumerate nums\nsay iter.combinations nums 2'
  },
  copy: {
    group: 'data', description: { en: 'Shallow and deep collection copying.', zh: '集合的 shallow / deep copy。' },
    members: [f('shallow','shallow value','Shallow-copy List, Map, or Set values.'),f('deep','deep value','Recursively copy supported collection values.')],
    example: 'use copy\n\noriginal = [[1, 2], [3, 4]]\nclone = copy.deep original\nsay clone'
  },
  operator: {
    group: 'math', description: { en: 'Operator functions.', zh: '把運算子當作函式使用。' },
    members: [...['add','sub','mul','div','mod','eq','ne','lt','le','gt','ge'].map(n=>f(n,`${n} a b`,'Call an operator as a function.'))],
    example: 'use operator\n\nsay operator.add 20 22\nsay operator.gt 10 3'
  },
  decimal: {
    group: 'math', description: { en: 'Text-based decimal arithmetic helpers.', zh: '以 Text 表示的 decimal 算術工具。' },
    members: [f('parse','parse text','Normalize decimal Text.'),f('add','add a b','Add decimal Text values.'),f('sub','sub a b','Subtract decimal Text values.'),f('mul','mul a b','Multiply decimal Text values.'),f('div','div a b precision?','Divide decimal Text values.'),f('quantize','quantize value precision','Format decimal Text to a precision.')],
    example: 'use decimal\n\nprice = decimal.parse "19.95"\nsay decimal.add price "5.05"\nsay decimal.quantize "3.14159" 2'
  },
  csv: {
    group: 'data', description: { en: 'CSV parsing, serialization, and files.', zh: 'CSV 解析、序列化與檔案操作。' },
    members: [f('parse','parse text','Parse CSV Text into rows.'),f('stringify','stringify rows','Serialize rows as CSV.'),f('read','read path','Read and parse a CSV file. Fallible.'),f('write','write path rows','Write rows as CSV. Fallible.')],
    example: 'use csv\n\nrows = csv.parse "name,score\\nSE,100"\nsay rows\ntry csv.write "scores.csv" rows'
  },
  datetime: {
    group: 'core', description: { en: 'UTC date/time text and timestamp helpers.', zh: 'UTC 日期時間文字與 timestamp 工具。' },
    members: [f('now','now','Current UTC ISO timestamp.'),f('timestamp','timestamp','Current Unix timestamp.'),f('from_timestamp','from_timestamp timestamp','Convert timestamp to UTC ISO Text.'),f('format','format timestamp format','Format a timestamp.'),f('add_seconds','add_seconds timestamp seconds','Add seconds to a timestamp.')],
    example: 'use datetime\n\nsay datetime.now\nts = datetime.timestamp\nsay datetime.from_timestamp ts'
  },
  hash: {
    group: 'data', description: { en: 'SHA-256 hashing helpers.', zh: 'SHA-256 hashing 工具。' },
    members: [f('sha256','sha256 text','SHA-256 digest for Text. Fallible.'),f('file_sha256','file_sha256 path','SHA-256 digest for a file. Fallible.')],
    example: 'use hash\n\nsay try hash.sha256 "Hello SE"\nsay try hash.file_sha256 "app.se"'
  },
  pickle: {
    group: 'data', description: { en: 'Safe JSON-based serialization helpers.', zh: '安全、以 JSON 為基礎的序列化工具。' },
    members: [f('dumps','dumps value','Serialize a value as safe JSON Text.'),f('loads','loads text','Deserialize safe JSON Text. Fallible.')],
    example: 'use pickle\n\ndata = ["name": "SE"]\nencoded = pickle.dumps data\nrestored = try pickle.loads encoded\nsay restored'
  },
  args: {
    group: 'core', description: { en: 'Command-line argument parsing helpers.', zh: '命令列參數解析工具。' },
    members: [f('parse','parse argv','Parse CLI argument Text values.'),f('get','get parsed name default?','Read a parsed argument.'),f('flag','flag parsed name','Read a Bool flag.')],
    example: 'use args\n\nparsed = args.parse ["--name", "SE", "--fast"]\nsay args.get parsed "name" "guest"\nsay args.flag parsed "fast"'
  },
  log: {
    group: 'testing', description: { en: 'Logging helpers.', zh: 'Logging 工具。' },
    members: [f('level','level name','Set logging threshold.'),f('debug','debug message','Write a debug log.'),f('info','info message','Write an info log.'),f('warn','warn message','Write a warning log.'),f('error','error message','Write an error log.')],
    example: 'use log\n\nlog.level "info"\nlog.info "SE started"\nlog.warn "Example warning"'
  },
  shutil: {
    group: 'io', description: { en: 'Filesystem copy/move helpers.', zh: '檔案系統複製與移動工具。' },
    members: [f('copy','copy source target','Copy a file. Fallible.'),f('move','move source target','Move or rename a path. Fallible.'),f('copytree','copytree source target','Recursively copy a directory. Fallible.'),f('remove','remove path','Remove a path tree. Fallible.'),f('mkdir','mkdir path','Create directories. Fallible.')],
    example: 'use shutil\n\ntry file.write "app.se" "say \\\"SE\\\""\ntry shutil.mkdir "backup"\ntry shutil.copy "app.se" "backup/app.se"\nsay path.exists "backup/app.se"'
  },
  glob: {
    group: 'io', description: { en: 'Filesystem wildcard matching.', zh: '檔案系統 wildcard matching。' },
    members: [f('match','match pattern text','Match Text against a wildcard pattern.'),f('find','find pattern','Find filesystem paths by wildcard. Fallible.')],
    example: 'use glob\n\nsay glob.match "*.se" "app.se"\nfiles = try glob.find "src/*.se"\nsay files'
  },
  zip: {
    group: 'io', description: { en: 'ZIP archive helpers.', zh: 'ZIP 壓縮檔工具。' },
    members: [f('create','create archive files','Create a ZIP archive. Fallible.'),f('extract','extract archive directory','Extract a ZIP archive. Fallible.'),f('list','list archive','List ZIP entries. Fallible.')],
    example: 'use zip\n\ntry zip.create "project.zip" ["app.se", "README.md"]\nsay try zip.list "project.zip"'
  },
  subprocess: {
    group: 'io', description: { en: 'Shell process helpers.', zh: 'Shell process 工具。' },
    members: [f('run','run command','Run a shell command. Fallible.'),f('output','output command','Capture shell command output. Fallible.')],
    example: 'use subprocess\n\nout = try subprocess.output "echo SE"\nsay out'
  },
  socket: {
    group: 'network', description: { en: 'DNS resolution and simple TCP helpers.', zh: 'DNS 解析與簡單 TCP 工具。' },
    members: [f('resolve','resolve host','Resolve a hostname. Fallible.'),f('tcp','tcp host port payload','Connect, send, and receive TCP data. Fallible.')],
    example: 'use socket\n\naddress = try socket.resolve "example.com"\nsay address'
  },
  queue: {
    group: 'concurrency', description: { en: 'FIFO queue helpers.', zh: 'FIFO queue 工具。' },
    members: [f('new','new','Create a FIFO queue.'),f('put','put queue value','Append a value.'),f('get','get queue','Remove the first value. Fallible when empty.'),f('empty','empty queue','Check whether a queue is empty.'),f('size','size queue','Return queue size.')],
    example: 'use queue\n\nq = queue.new\nqueue.put q "first"\nqueue.put q "second"\nsay try queue.get q\nsay queue.size q'
  },
  sqlite: {
    group: 'database', description: { en: 'SQLite CLI bridge.', zh: 'SQLite CLI bridge。' },
    members: [f('open','open path','Open a SQLite database handle.'),f('exec','exec database sql','Execute SQL. Fallible.'),f('query','query database sql','Run a query and return CSV-style rows. Fallible.')],
    example: 'use sqlite\n\ndb = sqlite.open "app.db"\ntry sqlite.exec db "create table if not exists users(name text)"\nrows = try sqlite.query db "select * from users"\nsay rows'
  },
  functools: {
    group: 'safety', description: { en: 'Higher-order function helpers.', zh: '高階函式工具。' },
    members: [f('partial','partial function args...','Create a partially applied function.'),f('reduce','reduce function list initial?','Reduce a List.'),f('map','map function list','Map a function over a List.'),f('filter','filter function list','Filter a List.')],
    example: 'use functools\n\nmake double x\n    give x * 2\n\nsay functools.map double [1, 2, 3]'
  },
  enum: {
    group: 'safety', description: { en: 'Runtime enumeration helpers.', zh: 'Runtime enumeration 工具。' },
    members: [f('make','make names','Create name -> integer enum Map starting at zero.'),f('name','name enum value','Find the name for a value. Fallible.'),f('value','value enum name','Find the value for a name. Fallible.'),f('has','has enum name','Check whether a name exists.')],
    example: 'use enum\n\nColor = enum.make ["Red", "Green", "Blue"]\nsay Color\nsay try enum.value Color "Green"'
  },
  typing: {
    group: 'safety', description: { en: 'Runtime type inspection helpers.', zh: 'Runtime 型別檢查工具。' },
    members: [f('type_of','type_of value','Return the runtime SE type name.'),f('is','is value type_name','Check the runtime type name.'),f('cast','cast value type_name','Assert a runtime type and return the value.')],
    example: 'use typing\n\nvalue = 42\nsay typing.type_of value\nsay typing.is value "Int"\nsay typing.cast value "Int"'
  },
  url: {
    group: "data", description: { en: "URL percent encoding and query strings.", zh: "URL 百分比編碼、解碼與 query string 工具。" },
    members: [f("encode","encode text","Percent-encode URL text."),f("decode","decode text","Decode percent-encoded text. Fallible."),f("query","query map","Build a URL query string from a Map."),f("parse_query","parse_query text","Parse a query string into a Map. Fallible.")],
    example: "use url\n\nencoded = url.encode \"SE language\"\nsay encoded\nsay try url.decode encoded"
  },
  encoding: {
    group: "data", description: { en: "Hexadecimal encoding and UTF-8 validation.", zh: "十六進位編碼與 UTF-8 驗證工具。" },
    members: [f("hex","hex text","Encode text as hexadecimal."),f("unhex","unhex text","Decode hexadecimal text. Fallible."),f("utf8_valid","utf8_valid text","Check UTF-8 validity.")],
    example: "use encoding\n\nsay encoding.hex \"SE\"\nsay try encoding.unhex \"5345\""
  },
  dotenv: {
    group: "core", description: { en: "Parse simple KEY=VALUE configuration.", zh: "讀取及查詢 KEY=VALUE 設定。" },
    members: [f("parse","parse text","Parse KEY=VALUE lines into a Map. Fallible."),f("get","get config key","Read a required key from a configuration Map. Fallible.")],
    example: "use dotenv\n\nconfig = try dotenv.parse \"MODE=dev\\nPORT=3000\"\nsay try dotenv.get config \"MODE\""
  },
  array: {
    group: "data", description: { en: "Numeric List statistics and slicing.", zh: "數值 List 的總和、平均數與切片。" },
    members: [f("sum","sum values","Sum a numeric List."),f("mean","mean values","Mean of a numeric List. Fallible."),f("slice","slice values start end","Slice a List with checked bounds. Fallible.")],
    example: "use array\n\nnums = [1, 2, 3, 4]\nsay array.sum nums\nsay try array.mean nums"
  },
  matrix: {
    group: "math", description: { en: "Matrix multiplication, transposition, and dot products.", zh: "矩陣轉置、乘法與向量內積。" },
    members: [f("transpose","transpose rows","Transpose a matrix. Fallible."),f("multiply","multiply left right","Multiply two matrices. Fallible."),f("dot","dot left right","Dot product of equal-length vectors. Fallible.")],
    example: "use matrix\n\nrows = [[1, 2], [3, 4]]\nsay try matrix.transpose rows"
  },
  probability: {
    group: "math", description: { en: "Factorial and combination counts.", zh: "階乘與組合數計算。" },
    members: [f("factorial","factorial n","Factorial for 0 to 20. Fallible."),f("choose","choose n k","Combination count with bounded inputs. Fallible.")],
    example: "use probability\n\nsay try probability.factorial 5\nsay try probability.choose 5 2"
  },
  fraction: {
    group: "math", description: { en: "Reduced fractions and decimal conversion.", zh: "建立約分分數並轉換成小數。" },
    members: [f("make","make numerator denominator","Create a reduced fraction List. Fallible."),f("decimal","decimal fraction","Convert a fraction List to a number. Fallible.")],
    example: "use fraction\n\npart = try fraction.make 3 6\nsay part\nsay try fraction.decimal part"
  },
  complex: {
    group: "math", description: { en: "Complex numbers represented as [real, imaginary].", zh: "複數建立、加法、乘法與模長計算。" },
    members: [f("make","make real imaginary","Create a complex number List."),f("add","add left right","Add complex numbers. Fallible."),f("multiply","multiply left right","Multiply complex numbers. Fallible."),f("magnitude","magnitude value","Magnitude of a complex number. Fallible.")],
    example: "use complex\n\na = complex.make 2 3\nb = complex.make 1 4\nsay try complex.add a b"
  },
  calculus: {
    group: "math", description: { en: "One-variable polynomial evaluation, derivative, and definite integral.", zh: "多項式求值、導數與定積分。" },
    members: [f("polynomial","polynomial coefficients x","Evaluate a polynomial with ascending coefficients."),f("derivative","derivative coefficients x","Evaluate its derivative."),f("integral","integral coefficients start end","Definite integral of a polynomial.")],
    example: "use calculus\n\ncoefficients = [1, 2, 3]\nsay calculus.polynomial coefficients 2\nsay calculus.derivative coefficients 2"
  },
  units: {
    group: "math", description: { en: "Length, time, mass, and temperature conversions.", zh: "長度、時間、質量與溫度單位換算。" },
    members: [f("convert","convert value from_unit to_unit","Convert compatible length, time, or mass units. Fallible."),f("celsius_to_fahrenheit","celsius_to_fahrenheit value","Convert Celsius to Fahrenheit."),f("fahrenheit_to_celsius","fahrenheit_to_celsius value","Convert Fahrenheit to Celsius.")],
    example: "use units\n\nsay try units.convert 1 \"km\" \"m\"\nsay units.celsius_to_fahrenheit 0"
  },
  table: {
    group: "data", description: { en: "Read and project columns from Map rows.", zh: "讀取 Map 列資料並選取欄位。" },
    members: [f("column","column rows name","Extract a column from Map rows. Fallible."),f("row_count","row_count rows","Count table rows."),f("select","select rows columns","Project table columns. Fallible.")],
    example: "use table\n\nrows = [[\"name\": \"Amy\", \"score\": 92], [\"name\": \"Ben\", \"score\": 85]]\nsay try table.column rows \"score\""
  },
  cookie: {
    group: "network", description: { en: "Parse Cookie headers and create Set-Cookie values.", zh: "解析 Cookie 標頭並建立 Set-Cookie 值。" },
    members: [f("parse","parse header","Parse a Cookie header into a Map."),f("set","set name value","Create a Set-Cookie header. Fallible.")],
    example: "use cookie\n\nvalues = cookie.parse \"theme=dark; lang=zh\"\nsay values[\"theme\"]\nsay try cookie.set \"theme\" \"dark\""
  },
  cors: {
    group: "network", description: { en: "Construct CORS response headers.", zh: "建立 CORS 回應標頭。" },
    members: [f("allow_origin","allow_origin origin","Create CORS origin headers. Fallible."),f("preflight","preflight origin methods","Create CORS preflight headers. Fallible.")],
    example: "use cors\n\nheaders = try cors.allow_origin \"https://example.com\"\nsay headers"
  },
  template: {
    group: "data", description: { en: "HTML-escaped {{key}} template rendering.", zh: "HTML 跳脫與 {{key}} 樣板渲染。" },
    members: [f("escape","escape text","Escape HTML text."),f("render","render source values","Render escaped {{key}} placeholders. Fallible.")],
    example: "use template\n\npage = try template.render \"Hello {{name}}\" [\"name\": \"SE\"]\nsay page"
  },
  static: {
    group: "io", description: { en: "Read rooted static files and detect MIME types.", zh: "讀取指定根目錄內的靜態檔案並判斷 MIME 類型。" },
    members: [f("mime","mime filename","Detect MIME type from an extension."),f("read","read root filename","Read a file inside a root directory. Fallible.")],
    example: "use static\n\nsay static.mime \"index.html\""
  },
  upload: {
    group: "io", description: { en: "Save data within an existing root directory.", zh: "將上傳內容存入指定根目錄。" },
    members: [f("save","save root filename body","Save a file within an existing root directory. Fallible.")],
    example: "use upload\n\ntry upload.save \"uploads\" \"note.txt\" \"Hello SE\""
  },
  tilemap: {
    group: "ecosystem", description: { en: "Parse and inspect text tile maps.", zh: "解析文字 tile map 並讀取格子內容。" },
    members: [f("parse","parse text","Parse a rectangular text tilemap. Fallible."),f("at","at map x y","Read a tile at coordinates. Fallible."),f("size","size map","Return tilemap dimensions.")],
    example: "use tilemap\n\nworld = try tilemap.parse \"###\\n#.#\\n###\"\nsay tilemap.size world\nsay try tilemap.at world 1 1"
  },
  toml: {
    group: "data", description: { en: "TOML parsing through Python 3.11+.", zh: "透過 Python 解析 TOML。" },
    members: [f("parse","parse text","Parse TOML using Python 3.11+. Fallible.")],
    example: "use toml\n\nsettings = try toml.parse \"name = \\\"SE\\\"\"\nsay settings[\"name\"]"
  },
  yaml: {
    group: "data", description: { en: "YAML parsing and serialization (requires PyYAML).", zh: "解析與序列化 YAML（需要 PyYAML）。" },
    members: [f("parse","parse text","Parse YAML using PyYAML. Fallible."),f("stringify","stringify value","Serialize YAML using PyYAML. Fallible.")],
    example: "use yaml\n\nsettings = try yaml.parse \"name: SE\"\nsay settings[\"name\"]\nsay try yaml.stringify settings"
  },
  xml: {
    group: "data", description: { en: "XML parsing and escaping through Python.", zh: "透過 Python 解析 XML 並跳脫文字。" },
    members: [f("parse","parse text","Parse XML using Python. Fallible."),f("escape","escape text","Escape XML text. Fallible.")],
    example: "use xml\n\nvalue = try xml.parse \"<name>SE</name>\"\nsay try xml.escape \"SE & Web\""
  },
  markdown: {
    group: "data", description: { en: "CommonMark rendering (requires markdown-it-py).", zh: "使用 CommonMark 渲染 Markdown（需要 markdown-it-py）。" },
    members: [f("render","render text","Render Markdown using markdown-it-py. Fallible.")],
    example: "use markdown\n\nhtml = try markdown.render \"# Hello SE\"\nsay html"
  },
  crypto: {
    group: "safety", description: { en: "SHA-256, HMAC, secure randomness, and constant-time comparison.", zh: "SHA-256、HMAC、安全亂數與固定時間比較。" },
    members: [f("sha256","sha256 text","Compute a SHA-256 hex digest. Fallible."),f("hmac_sha256","hmac_sha256 key text","Compute an HMAC-SHA256 hex digest. Fallible."),f("random_hex","random_hex byte_count","Generate cryptographically random hex. Fallible."),f("constant_time_equal","constant_time_equal left right","Compare text in constant time. Fallible.")],
    example: "use crypto\n\nsay try crypto.sha256 \"SE\"\nsay try crypto.random_hex 8"
  },
  jwt: {
    group: "safety", description: { en: "HS256 signing and verification.", zh: "建立與驗證 HS256 JSON claims。" },
    members: [f("sign","sign claims secret","Sign HS256 JSON claims. Fallible."),f("verify","verify token secret","Verify an HS256 token and return claims. Fallible.")],
    example: "use jwt\n\nclaims = [\"sub\": \"student\"]\ntoken = try jwt.sign claims \"local-demo-secret\"\nsay try jwt.verify token \"local-demo-secret\""
  },
  session: {
    group: "safety", description: { en: "Signed, stateless session claims using HS256.", zh: "使用 HS256 編碼與解碼簽章 session claims。" },
    members: [f("encode","encode claims secret","Encode signed session claims. Fallible."),f("decode","decode token secret","Decode signed session claims. Fallible.")],
    example: "use session\n\nclaims = [\"user\": \"student\"]\ntoken = try session.encode claims \"local-demo-secret\"\nsay try session.decode token \"local-demo-secret\""
  },
  auth: {
    group: "safety", description: { en: "PBKDF2 password hashing and verification.", zh: "使用 PBKDF2 雜湊與驗證密碼。" },
    members: [f("hash_password","hash_password password","Create a PBKDF2 password hash. Fallible."),f("verify_password","verify_password password encoded_hash","Verify a password hash. Fallible.")],
    example: "use auth\n\nhashed = try auth.hash_password \"example-password\"\nsay try auth.verify_password \"example-password\" hashed"
  },
  email: {
    group: "network", description: { en: "Compose and parse email messages.", zh: "建立與解析 email 訊息。" },
    members: [f("compose","compose sender recipient subject body","Compose an email message. Fallible."),f("parse","parse message","Parse an email message. Fallible.")],
    example: "use email\n\nmessage = try email.compose \"from@example.com\" \"to@example.com\" \"Hello\" \"Message body\"\nsay message"
  },
  smtp: {
    group: "network", description: { en: "Send mail with SMTP over TLS.", zh: "透過 TLS 使用 SMTP 寄信。" },
    members: [f("send","send host port username password recipient message","Send email over SMTP with TLS. Fallible.")],
    example: "use smtp\n\n# Provide mail server credentials before running.\ntry smtp.send \"smtp.example.com\" 465 \"user\" \"password\" \"to@example.com\" \"message\""
  },
  imap: {
    group: "network", description: { en: "Read mail subjects with IMAP over TLS.", zh: "透過 TLS 讀取 IMAP 郵件主旨。" },
    members: [f("subjects","subjects host username password mailbox limit","Read IMAP message subjects over TLS. Fallible.")],
    example: "use imap\n\n# Provide mail server credentials before running.\nsay try imap.subjects \"imap.example.com\" \"user\" \"password\" \"INBOX\" 10"
  },
  ftp: {
    group: "network", description: { en: "List, download, and upload files through FTPS.", zh: "透過 FTPS 列出、下載與上傳檔案。" },
    members: [f("list","list host username password directory","List files over FTPS. Fallible."),f("download","download host username password filename","Download a file over FTPS. Fallible."),f("upload","upload host username password filename body","Upload a file over FTPS. Fallible.")],
    example: "use ftp\n\n# Provide FTPS credentials before running.\nsay try ftp.list \"ftp.example.com\" \"user\" \"password\" \"/\""
  },
  ssh: {
    group: "network", description: { en: "Run a remote command using Paramiko and known_hosts.", zh: "透過 Paramiko 與 known_hosts 執行遠端命令。" },
    members: [f("run","run host username command","Run an SSH command using known_hosts. Fallible.")],
    example: "use ssh\n\n# Requires a trusted host entry in known_hosts.\nsay try ssh.run \"server.example.com\" \"user\" \"whoami\""
  },
  websocket: {
    group: "network", description: { en: "One-message WSS exchange (requires websockets).", zh: "透過 WSS 傳送一則訊息並接收回覆。" },
    members: [f("exchange","exchange url message","Exchange a message over WSS. Fallible.")],
    example: "use websocket\n\n# Connect to a WSS endpoint that accepts one message.\nsay try websocket.exchange \"wss://example.com/socket\" \"Hello\""
  },
  ai: {
    group: "ecosystem", description: { en: "Chat with a compatible HTTPS AI endpoint.", zh: "呼叫相容的 HTTPS AI 端點進行對話。" },
    members: [f("chat","chat endpoint api_key model prompt","Request an HTTPS chat completion. Fallible.")],
    example: "use ai\n\n# Supply a compatible endpoint, API key, and model.\nanswer = try ai.chat \"https://api.example.com/v1\" \"API_KEY\" \"model\" \"Explain SE briefly\"\nsay answer"
  },
  embedding: {
    group: "ecosystem", description: { en: "Create vectors through a compatible HTTPS embedding endpoint.", zh: "呼叫相容的 HTTPS embedding 端點建立向量。" },
    members: [f("create","create endpoint api_key model text","Request an HTTPS embedding vector. Fallible.")],
    example: "use embedding\n\n# Supply a compatible endpoint and API key.\nvector = try embedding.create \"https://api.example.com/v1\" \"API_KEY\" \"model\" \"SE language\"\nsay vector"
  },
  ml: {
    group: "math", description: { en: "One-variable linear regression and prediction.", zh: "單變數線性迴歸與數值預測。" },
    members: [f("linear_regression","linear_regression xs ys","Fit a one-variable linear regression. Fallible."),f("predict","predict model x","Predict a numeric value. Fallible.")],
    example: "use ml\n\nmodel = try ml.linear_regression [1, 2, 3] [3, 5, 7]\nsay try ml.predict model 4"
  },
  tensor: {
    group: "math", description: { en: "Numeric tensor shape, addition, and 2D multiplication.", zh: "數值 tensor 維度、加法與二維乘法。" },
    members: [f("shape","shape values","Return tensor dimensions. Fallible."),f("add","add left right","Add tensors elementwise. Fallible."),f("matmul","matmul left right","Multiply 2D tensors. Fallible.")],
    example: "use tensor\n\na = [[1, 2], [3, 4]]\nb = [[1, 0], [0, 1]]\nsay try tensor.shape a\nsay try tensor.add a b"
  },
  video: {
    group: "ecosystem", description: { en: "Add browser video to an SE game scene.", zh: "將瀏覽器影片加入 SE game scene。" },
    members: [f("add","add scene url x y width height","Add browser video to a scene."),f("stop","stop scene","Stop scene video playback.")],
    example: "use video\n\nscene = game.new 640 360 \"Video demo\"\nvideo.add scene \"clip.mp4\" 0 0 320 180"
  },
  camera: {
    group: "ecosystem", description: { en: "Request and display browser camera video.", zh: "請求瀏覽器相機並顯示影像。" },
    members: [f("start","start scene x y width height","Request browser camera for a scene."),f("stop","stop scene","Stop browser camera capture.")],
    example: "use camera\n\nscene = game.new 640 360 \"Camera demo\"\ncamera.start scene 0 0 320 240"
  }
};

const moduleOrder = ['file','path','time','math','random','os','json','text','collections','test','process','http','web','js','ts','function','async','threading','option','result','match','db','https','data','net','node','next','game','statistics','regex','re','base64','uuid','iter','itertools','copy','operator','decimal','csv','datetime','hash','hashlib','pickle','args','argparse','log','logging','shutil','glob','zip','zipfile','subprocess','socket','queue','sqlite','sqlite3','functools','enum','typing','url','encoding','dotenv','config','array','series','matrix','linear','probability','fraction','complex','calculus','units','table','dataset','cookie','cors','template','static','upload','tilemap','http_server','router','dns','toml','yaml','xml','markdown','crypto','jwt','session','auth','email','smtp','imap','ftp','ssh','websocket','ai','embedding','ml','tensor','video','camera','gui','window','canvas','input','sprite','physics','sound','keyboard','mouse','animation','scene','collision','image','audio'
];

const independentPackages: Record<string, Omit<SeModule, 'name'>> = {
  re: {
    group: 'data', description: { en: 'Regular expression search, extraction, and replacement tools.', zh: zh('Regular expression search, extraction, and replacement tools.') },
    members: [f("find_all","find_all args...","Regular expression search, extraction, replacement, and escaping."),f("count","count args...","Regular expression search, extraction, replacement, and escaping."),f("escape","escape args...","Regular expression search, extraction, replacement, and escaping."),f("groups","groups args...","Regular expression search, extraction, replacement, and escaping."),f("match","match args...","Regular expression search, extraction, replacement, and escaping."),f("search","search args...","Regular expression search, extraction, replacement, and escaping."),f("replace","replace args...","Regular expression search, extraction, replacement, and escaping."),f("split","split args...","Regular expression search, extraction, replacement, and escaping.")],
    example: "use re\n\nmatches = try re.find_all \"[0-9]+\" \"Order 12 then 34\"\nsay matches.len"
  },
  itertools: {
    group: 'data', description: { en: 'Sequence construction, chunking, windows, and transformations.', zh: zh('Sequence construction, chunking, windows, and transformations.') },
    members: [f("chain","chain args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("flatten","flatten args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("chunked","chunked args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("take","take args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("drop","drop args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("windows","windows args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("cycle","cycle args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("pairs","pairs args...","Sequence chaining, flattening, chunking, windows, and uniqueness."),f("unique","unique args...","Sequence chaining, flattening, chunking, windows, and uniqueness.")],
    example: "use itertools\n\nnumbers = [1, 2, 3, 4, 5]\nchunks = itertools.chunked numbers 2\nsay chunks.len"
  },
  hashlib: {
    group: 'safety', description: { en: 'Cryptographic digests, HMAC, file hashing, and comparisons.', zh: zh('Cryptographic digests, HMAC, file hashing, and comparisons.') },
    members: [f("sha256","sha256 args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("file_sha256","file_sha256 args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("sha512","sha512 args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("file_sha512","file_sha512 args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("digest","digest args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("file_digest","file_digest args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("hmac_sha256","hmac_sha256 args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("compare","compare args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison."),f("to_hex","to_hex args...","SHA-256 and SHA-512 digests, file hashing, HMAC, and comparison.")],
    example: "use hashlib\n\ndigest = try hashlib.sha256 \"hello\"\nsay digest\nmac = try hashlib.hmac_sha256 \"secret\" \"hello\"\nsay mac"
  },
  argparse: {
    group: 'io', description: { en: 'Declarative command-line argument parsing and generated help.', zh: zh('Declarative command-line argument parsing and generated help.') },
    members: [f("parse_args","parse_args args...","Parse CLI options, retrieve values and flags, and print usage help."),f("get","get args...","Parse CLI options, retrieve values and flags, and print usage help."),f("flag","flag args...","Parse CLI options, retrieve values and flags, and print usage help."),f("help","help args...","Parse CLI options, retrieve values and flags, and print usage help."),f("has","has args...","Parse CLI options, retrieve values and flags, and print usage help."),f("positionals","positionals args...","Parse CLI options, retrieve values and flags, and print usage help."),f("get_int","get_int args...","Parse CLI options, retrieve values and flags, and print usage help."),f("require","require args...","Parse CLI options, retrieve values and flags, and print usage help.")],
    example: "use argparse\n\nargv = [\"--mode\", \"fast\", \"--verbose\"]\noptions = argparse.parse_args argv\nsay argparse.get options \"mode\"\nsay argparse.flag options \"verbose\""
  },
  logging: {
    group: 'io', description: { en: 'Named loggers, configurable levels, formatting, and log records.', zh: zh('Named loggers, configurable levels, formatting, and log records.') },
    members: [f("set_level","set_level args...","Set log levels, write leveled messages, and inspect recent records."),f("debug","debug args...","Set log levels, write leveled messages, and inspect recent records."),f("info","info args...","Set log levels, write leveled messages, and inspect recent records."),f("warning","warning args...","Set log levels, write leveled messages, and inspect recent records."),f("error","error args...","Set log levels, write leveled messages, and inspect recent records."),f("critical","critical args...","Set log levels, write leveled messages, and inspect recent records."),f("records","records args...","Set log levels, write leveled messages, and inspect recent records.")],
    example: "use logging\n\nlogging.set_level \"info\"\nlogging.info \"service ready\"\nrecords = logging.records\nsay records.len"
  },
  zipfile: {
    group: 'io', description: { en: 'ZIP archive creation, inspection, extraction, and integrity checks.', zh: zh('ZIP archive creation, inspection, extraction, and integrity checks.') },
    members: [f("create","create args...","Create, list, read, test, and extract ZIP archives."),f("extract","extract args...","Create, list, read, test, and extract ZIP archives."),f("is_zip","is_zip args...","Create, list, read, test, and extract ZIP archives."),f("entries","entries args...","Create, list, read, test, and extract ZIP archives."),f("read","read args...","Create, list, read, test, and extract ZIP archives."),f("test","test args...","Create, list, read, test, and extract ZIP archives.")],
    example: "use zipfile\n\nentries = try zipfile.entries \"backup.zip\"\nsay entries.len\nvalid = try zipfile.test \"backup.zip\"\nsay valid"
  },
  sqlite3: {
    group: 'data', description: { en: 'SQLite connections, parameterized queries, transactions, and schema inspection.', zh: zh('SQLite connections, parameterized queries, transactions, and schema inspection.') },
    members: [f("open","open args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("exec","exec args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("query","query args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("query_one","query_one args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("tables","tables args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("table_info","table_info args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("execute_many","execute_many args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files."),f("backup","backup args...","Open SQLite databases, query rows, inspect tables, run batches, and back up files.")],
    example: "use sqlite3\n\ndb = try sqlite3.open \"app.db\"\ntables = try sqlite3.tables db\nsay tables.len"
  },
  config: {
    group: 'io', description: { en: 'Structured settings with typed reads, sections, merging, and environment overrides.', zh: zh('Structured settings with typed reads, sections, merging, and environment overrides.') },
    members: [f("parse","parse args...","Parse sectioned settings, read typed values, and merge maps."),f("get","get args...","Parse sectioned settings, read typed values, and merge maps."),f("get_int","get_int args...","Parse sectioned settings, read typed values, and merge maps."),f("get_bool","get_bool args...","Parse sectioned settings, read typed values, and merge maps."),f("section","section args...","Parse sectioned settings, read typed values, and merge maps."),f("merge","merge args...","Parse sectioned settings, read typed values, and merge maps.")],
    example: "use config\n\nsettings = try config.parse \"[server]\\nport = 8080\"\nport = try config.get_int settings \"server.port\"\nsay port"
  },
  series: {
    group: 'math', description: { en: 'Numeric time-series transforms and rolling statistics.', zh: zh('Numeric time-series transforms and rolling statistics.') },
    members: [f("sum","sum args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("mean","mean args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("min","min args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("max","max args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("diff","diff args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("lag","lag args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("moving_average","moving_average args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("cumulative_sum","cumulative_sum args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("returns","returns args...","Numeric series summaries, differences, rolling averages, returns, and normalization."),f("normalize","normalize args...","Numeric series summaries, differences, rolling averages, returns, and normalization.")],
    example: "use series\n\nvalues = [3, 5, 4, 8, 9]\naverages = try series.moving_average values 3\nsay averages.len"
  },
  linear: {
    group: 'math', description: { en: 'Vector and matrix algebra, including determinant and inverse operations.', zh: zh('Vector and matrix algebra, including determinant and inverse operations.') },
    members: [f("transpose","transpose args...","Vector and matrix operations, determinants, inverses, and normalization."),f("multiply","multiply args...","Vector and matrix operations, determinants, inverses, and normalization."),f("dot","dot args...","Vector and matrix operations, determinants, inverses, and normalization."),f("add","add args...","Vector and matrix operations, determinants, inverses, and normalization."),f("subtract","subtract args...","Vector and matrix operations, determinants, inverses, and normalization."),f("scale","scale args...","Vector and matrix operations, determinants, inverses, and normalization."),f("identity","identity args...","Vector and matrix operations, determinants, inverses, and normalization."),f("determinant","determinant args...","Vector and matrix operations, determinants, inverses, and normalization."),f("inverse","inverse args...","Vector and matrix operations, determinants, inverses, and normalization."),f("norm","norm args...","Vector and matrix operations, determinants, inverses, and normalization."),f("normalize","normalize args...","Vector and matrix operations, determinants, inverses, and normalization.")],
    example: "use linear\n\nmatrix = [[2, 1], [1, 3]]\ndeterminant = try linear.determinant matrix\nsay determinant\ninverse = try linear.inverse matrix\nsay inverse.len"
  },
  dataset: {
    group: 'data', description: { en: 'Dataset column selection, filtering, uniqueness, and train/test splits.', zh: zh('Dataset column selection, filtering, uniqueness, and train/test splits.') },
    members: [f("row_count","row_count args...","Inspect, select, filter, de-duplicate, and split datasets."),f("select","select args...","Inspect, select, filter, de-duplicate, and split datasets."),f("describe","describe args...","Inspect, select, filter, de-duplicate, and split datasets."),f("train_test_split","train_test_split args...","Inspect, select, filter, de-duplicate, and split datasets."),f("columns","columns args...","Inspect, select, filter, de-duplicate, and split datasets."),f("filter_eq","filter_eq args...","Inspect, select, filter, de-duplicate, and split datasets."),f("unique","unique args...","Inspect, select, filter, de-duplicate, and split datasets."),f("split","split args...","Inspect, select, filter, de-duplicate, and split datasets.")],
    example: "use dataset\n\nrows = [[\"name\": \"Ada\", \"team\": \"A\"], [\"name\": \"Lin\", \"team\": \"B\"]]\nsay dataset.row_count rows\ncolumns = try dataset.columns rows\nsay columns.len"
  },
  http_server: {
    group: 'network', description: { en: 'HTTP application setup, middleware, static files, and responses.', zh: zh('HTTP application setup, middleware, static files, and responses.') },
    members: [f("get","get args...","HTTP handlers, response helpers, request access, and server startup."),f("post","post args...","HTTP handlers, response helpers, request access, and server startup."),f("put","put args...","HTTP handlers, response helpers, request access, and server startup."),f("patch","patch args...","HTTP handlers, response helpers, request access, and server startup."),f("delete","delete args...","HTTP handlers, response helpers, request access, and server startup."),f("listen","listen args...","HTTP handlers, response helpers, request access, and server startup."),f("text","text args...","HTTP handlers, response helpers, request access, and server startup."),f("json","json args...","HTTP handlers, response helpers, request access, and server startup."),f("response","response args...","HTTP handlers, response helpers, request access, and server startup."),f("method","method args...","HTTP handlers, response helpers, request access, and server startup."),f("path","path args...","HTTP handlers, response helpers, request access, and server startup."),f("query","query args...","HTTP handlers, response helpers, request access, and server startup."),f("body","body args...","HTTP handlers, response helpers, request access, and server startup."),f("header","header args...","HTTP handlers, response helpers, request access, and server startup."),f("param","param args...","HTTP handlers, response helpers, request access, and server startup."),f("handle","handle method path","Handle an HTTP request using the registered routes."),f("route_count","route_count args...","HTTP handlers, response helpers, request access, and server startup.")],
    example: "use http_server\n\nmake handler request\n    give http_server.text \"OK\"\nhttp_server.get \"/health\" handler\nsay http_server.handle \"GET\" \"/health\" \"\""
  },
  router: {
    group: 'network', description: { en: 'Independent route registration, matching, parameter extraction, and dispatch.', zh: zh('Independent route registration, matching, parameter extraction, and dispatch.') },
    members: [f("get","get args...","Focused route registration, request matching, dispatch, and parameter access."),f("post","post args...","Focused route registration, request matching, dispatch, and parameter access."),f("put","put args...","Focused route registration, request matching, dispatch, and parameter access."),f("delete","delete args...","Focused route registration, request matching, dispatch, and parameter access."),f("path","path args...","Focused route registration, request matching, dispatch, and parameter access."),f("param","param args...","Focused route registration, request matching, dispatch, and parameter access."),f("handle","handle args...","Focused route registration, request matching, dispatch, and parameter access."),f("handle_status","handle_status args...","Focused route registration, request matching, dispatch, and parameter access."),f("route_count","route_count args...","Focused route registration, request matching, dispatch, and parameter access.")],
    example: "use router\n\nmake user_handler request\n    give \"user\"\nrouter.get \"/users/:id\" user_handler\nsay router.route_count"
  },
  dns: {
    group: 'network', description: { en: 'Host and address lookup, reverse DNS, and IP validation.', zh: zh('Host and address lookup, reverse DNS, and IP validation.') },
    members: [f("resolve","resolve args...","Forward and reverse lookups, IP validation, and DNS record queries."),f("resolve4","resolve4 args...","Forward and reverse lookups, IP validation, and DNS record queries."),f("resolve6","resolve6 args...","Forward and reverse lookups, IP validation, and DNS record queries."),f("reverse","reverse args...","Forward and reverse lookups, IP validation, and DNS record queries."),f("is_ip","is_ip args...","Forward and reverse lookups, IP validation, and DNS record queries."),f("lookup_mx","lookup_mx args...","Forward and reverse lookups, IP validation, and DNS record queries."),f("lookup_txt","lookup_txt args...","Forward and reverse lookups, IP validation, and DNS record queries.")],
    example: "use dns\n\naddresses = try dns.resolve4 \"example.com\"\nsay addresses"
  },
  gui: {
    group: "ecosystem", description: { en: "Compose and show a focused graphical interface from canvas controls.", zh: zh("Compose and show a focused graphical interface from canvas controls.") },
    members: [f("new","new args...","Focused gui scene helper."),f("rect","rect args...","Focused gui scene helper."),f("circle","circle args...","Focused gui scene helper."),f("text","text args...","Focused gui scene helper."),f("show","show args...","Focused gui scene helper."),f("save","save args...","Focused gui scene helper."),f("html","html args...","Focused gui scene helper.")],
    example: "use gui\n\nscene = gui.new 640 360 \"Interface\"\ngui.rect scene 20 20 160 48 \"#3344aa\" true"
  },
  window: {
    group: "ecosystem", description: { en: "Focused window operations for browser game scenes.", zh: zh("Focused window operations for browser game scenes.") },
    members: [f("new","new args...","Focused window scene helper."),f("fullscreen","fullscreen args...","Focused window scene helper."),f("show","show args...","Focused window scene helper.")],
    example: "use window\n\nscene = window.new 640 360 \"Demo\"\nwindow.fullscreen scene"
  },
  canvas: {
    group: "ecosystem", description: { en: "Focused canvas operations for browser game scenes.", zh: zh("Focused canvas operations for browser game scenes.") },
    members: [f("new","new width height title","Create a canvas scene and return its id."),f("background","background args...","Set the scene background."),f("clear","clear args...","Clear scene drawing commands."),f("rect","rect args...","Draw a rectangle."),f("circle","circle args...","Draw a circle."),f("line","line args...","Draw a line."),f("text","text args...","Draw text."),f("show","show scene","Open the scene in a browser."),f("save","save scene path","Save the scene HTML."),f("html","html scene","Render scene HTML.")],
    example: "use canvas\n\nscene = canvas.new 320 200 \"Canvas\"\ncanvas.background scene \"#112233\"\ncanvas.circle scene 80 80 30 \"orange\" true"
  },
  input: {
    group: "ecosystem", description: { en: "Focused input operations for browser game scenes.", zh: zh("Focused input operations for browser game scenes.") },
    members: [f("key_move","key_move args...","Focused input scene helper."),f("follow_mouse","follow_mouse args...","Focused input scene helper.")],
    example: "use input\n\nscene = game.new 640 360 \"Input\"\ninput.key_move scene \"player\" \"ArrowRight\" 4 0"
  },
  sprite: {
    group: "ecosystem", description: { en: "Focused sprite operations for browser game scenes.", zh: zh("Focused sprite operations for browser game scenes.") },
    members: [f("image","image args...","Focused sprite scene helper."),f("sprite","sprite args...","Focused sprite scene helper."),f("sprite_color","sprite_color args...","Focused sprite scene helper."),f("position","position args...","Focused sprite scene helper."),f("move","move args...","Focused sprite scene helper."),f("velocity","velocity args...","Focused sprite scene helper."),f("animate","animate args...","Focused sprite scene helper.")],
    example: "use canvas\nuse sprite\n\nscene = canvas.new 640 360 \"Sprites\"\nsprite.sprite scene \"hero\" \"hero.png\" 40 40 32 32\nsprite.velocity scene \"hero\" 3 0\nsprite.animate scene 60"
  },
  physics: {
    group: "ecosystem", description: { en: "Focused physics operations for browser game scenes.", zh: zh("Focused physics operations for browser game scenes.") },
    members: [f("velocity","velocity args...","Focused physics scene helper."),f("rect_hit","rect_hit args...","Focused physics scene helper."),f("circle_hit","circle_hit args...","Focused physics scene helper."),f("distance","distance args...","Focused physics scene helper."),f("vector","vector args...","Focused physics scene helper."),f("particles","particles args...","Focused physics scene helper."),f("camera","camera args...","Focused physics scene helper.")],
    example: "use canvas\nuse physics\n\nscene = canvas.new 640 360 \"Physics\"\ndistance = physics.distance 0 0 3 4\nsay distance"
  },
  sound: {
    group: "ecosystem", description: { en: "Focused sound operations for browser game scenes.", zh: zh("Focused sound operations for browser game scenes.") },
    members: [f("sound","sound args...","Focused sound scene helper."),f("play","play args...","Focused sound scene helper."),f("stop","stop args...","Focused sound scene helper.")],
    example: "use sound\n\nscene = game.new 640 360 \"Sound\"\nsound.sound scene \"theme\" \"theme.ogg\"\nsound.play scene \"theme\" true 0.7"
  },
  keyboard: {
    group: "ecosystem", description: { en: "Focused keyboard operations for browser game scenes.", zh: zh("Focused keyboard operations for browser game scenes.") },
    members: [f("key_move","key_move args...","Focused keyboard scene helper.")],
    example: "use keyboard\n\nscene = game.new 640 360 \"Keyboard\"\nkeyboard.key_move scene \"player\" \"ArrowLeft\" -4 0"
  },
  mouse: {
    group: "ecosystem", description: { en: "Focused mouse operations for browser game scenes.", zh: zh("Focused mouse operations for browser game scenes.") },
    members: [f("follow_mouse","follow_mouse args...","Focused mouse scene helper."),f("camera","camera args...","Focused mouse scene helper.")],
    example: "use mouse\n\nscene = game.new 640 360 \"Pointer\"\nmouse.follow_mouse scene \"cursor\""
  },
  animation: {
    group: "ecosystem", description: { en: "Focused animation operations for browser game scenes.", zh: zh("Focused animation operations for browser game scenes.") },
    members: [f("animate","animate args...","Focused animation scene helper."),f("move","move args...","Focused animation scene helper."),f("velocity","velocity args...","Focused animation scene helper.")],
    example: "use animation\n\nscene = game.new 640 360 \"Animation\"\nanimation.animate scene 60"
  },
  scene: {
    group: "ecosystem", description: { en: "Focused scene operations for browser game scenes.", zh: zh("Focused scene operations for browser game scenes.") },
    members: [f("new","new args...","Focused scene scene helper."),f("background","background args...","Focused scene scene helper."),f("clear","clear args...","Focused scene scene helper."),f("html","html args...","Focused scene scene helper."),f("save","save args...","Focused scene scene helper."),f("show","show args...","Focused scene scene helper.")],
    example: "use scene\n\nlevel = scene.new 640 360 \"Level 1\"\nscene.background level \"#203040\""
  },
  collision: {
    group: "ecosystem", description: { en: "Focused collision operations for browser game scenes.", zh: zh("Focused collision operations for browser game scenes.") },
    members: [f("rect_hit","rect_hit args...","Focused collision scene helper."),f("circle_hit","circle_hit args...","Focused collision scene helper."),f("distance","distance args...","Focused collision scene helper."),f("vector","vector args...","Focused collision scene helper.")],
    example: "use collision\n\nsay collision.rect_hit 0 0 20 20 15 15 20 20"
  },
  image: {
    group: "ecosystem", description: { en: "Focused image operations for browser game scenes.", zh: zh("Focused image operations for browser game scenes.") },
    members: [f("image","image args...","Focused image scene helper."),f("sprite","sprite args...","Focused image scene helper.")],
    example: "use image\n\nscene = game.new 640 360 \"Images\"\nimage.image scene \"icon.png\" 10 10 64 64"
  },
  audio: {
    group: "ecosystem", description: { en: "Focused audio operations for browser game scenes.", zh: zh("Focused audio operations for browser game scenes.") },
    members: [f("sound","sound args...","Focused audio scene helper."),f("play","play args...","Focused audio scene helper."),f("stop","stop args...","Focused audio scene helper.")],
    example: "use audio\n\nscene = game.new 640 360 \"Audio\"\naudio.sound scene \"track\" \"theme.ogg\"\naudio.play scene \"track\" true 0.8"
  }
};
Object.assign(base, independentPackages);

// Native SE 0.10.1 API inventory from the released C++ runtime.
base["numeric"] = { group: "math", description: {"en":"Vectorized numerical operations (51 native APIs).","zh":"向量化數值運算（51 個原生 API）。"}, example: "use numeric\n\nxs = [1, 2, 3]\nys = [2, 4, 6]\nsay try numeric.dot xs ys", members: [...(base["numeric"]?.members ?? []).filter(member => !["abs","square","sqrt","cbrt","exp","expm1","log","log1p","log2","log10","sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","floor","ceil","round","trunc","reciprocal","sign","degrees","radians","add","subtract","multiply","divide","power","minimum","maximum","hypot","sum","prod","cumsum","cumprod","dot","outer","sort","argsort","unique","linspace","arange","clip","norm","trapz","interp","diff"].includes(member.name)), ...[{"name":"abs","usage":"abs list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"square","usage":"square list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sqrt","usage":"sqrt list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cbrt","usage":"cbrt list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"exp","usage":"exp list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"expm1","usage":"expm1 list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"log","usage":"log list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"log1p","usage":"log1p list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"log2","usage":"log2 list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"log10","usage":"log10 list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sin","usage":"sin list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cos","usage":"cos list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tan","usage":"tan list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"asin","usage":"asin list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"acos","usage":"acos list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"atan","usage":"atan list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sinh","usage":"sinh list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cosh","usage":"cosh list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tanh","usage":"tanh list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"floor","usage":"floor list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"ceil","usage":"ceil list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"round","usage":"round list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"trunc","usage":"trunc list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"reciprocal","usage":"reciprocal list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sign","usage":"sign list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"degrees","usage":"degrees list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"radians","usage":"radians list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"add","usage":"add list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"subtract","usage":"subtract list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"multiply","usage":"multiply list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"divide","usage":"divide list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"power","usage":"power list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"minimum","usage":"minimum list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"maximum","usage":"maximum list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"hypot","usage":"hypot list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sum","usage":"sum list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"prod","usage":"prod list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cumsum","usage":"cumsum list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cumprod","usage":"cumprod list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"dot","usage":"dot list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"outer","usage":"outer list1 list2","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sort","usage":"sort list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"argsort","usage":"argsort list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"unique","usage":"unique list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"linspace","usage":"linspace start stop count","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"arange","usage":"arange start stop step","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"clip","usage":"clip values min max","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"norm","usage":"norm list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"trapz","usage":"trapz xs ys","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"interp","usage":"interp xs ys query","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"diff","usage":"diff list1","description":{"en":"Native numeric operation. Fallible. See the native AI reference for semantics.","zh":"原生 numeric 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
moduleOrder.push("numeric");
base["ai"] = { group: "math", description: {"en":"Native neural-network operators and HTTPS chat. CPU training; GPU matmul uses device/tensor.","zh":"原生神經網路運算及 HTTPS 對話。訓練使用 CPU；GPU 矩陣乘法請使用 device/tensor。"}, example: "use ai\n\nimage = [[1, 2], [3, 4]]\nkernel = [[1, 1], [1, 1]]\nsay try ai.conv2d image kernel 1 0", members: [...(base["ai"]?.members ?? []).filter(member => !["conv2d_nchw","conv2d_nchw_backward","multihead_attention","transformer_encoder","lstm_sequence","embedding_lookup","one_hot","binary_cross_entropy_logits","bce_backward","clip_grad_norm","momentum","rmsprop","cosine_similarity","elu","silu","hard_sigmoid","hard_tanh","log_sigmoid","rnn_step","rnn_sequence","lstm_step","attention","positional_encoding","max_pool2d_backward","avg_pool2d_backward","conv2d_backward","cross_entropy_backward","leaky_relu","gelu","softplus","layer_norm","dropout","relu_backward","tanh_backward","sigmoid_backward","mse_backward","adam","conv2d","max_pool2d","avg_pool2d","relu_list","tanh_list","sigmoid_list","cross_entropy","sgd","dense_backward","relu","sigmoid","tanh","softmax","mse","dense"].includes(member.name)), ...[{"name":"conv2d_nchw","usage":"conv2d_nchw input weights bias stride padding","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"conv2d_nchw_backward","usage":"conv2d_nchw_backward input weights upstream stride padding","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"multihead_attention","usage":"multihead_attention query key value heads causal","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"transformer_encoder","usage":"transformer_encoder input wq wk wv wo w1 b1 w2 b2 heads epsilon","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"lstm_sequence","usage":"lstm_sequence input hidden cell wx wh bias","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"embedding_lookup","usage":"embedding_lookup list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"one_hot","usage":"one_hot list1 int2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"binary_cross_entropy_logits","usage":"binary_cross_entropy_logits list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"bce_backward","usage":"bce_backward list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"clip_grad_norm","usage":"clip_grad_norm list1 number2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"momentum","usage":"momentum list1 list2 list3 number4 number5","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"rmsprop","usage":"rmsprop list1 list2 list3 number4 number5 number6","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cosine_similarity","usage":"cosine_similarity list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"elu","usage":"elu list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"silu","usage":"silu list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"hard_sigmoid","usage":"hard_sigmoid list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"hard_tanh","usage":"hard_tanh list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"log_sigmoid","usage":"log_sigmoid list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"rnn_step","usage":"rnn_step input hidden wx wh bias","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"rnn_sequence","usage":"rnn_sequence input hidden wx wh bias","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"lstm_step","usage":"lstm_step input hidden cell wx wh bias","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"attention","usage":"attention query key value causal","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"positional_encoding","usage":"positional_encoding int1 int2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"max_pool2d_backward","usage":"max_pool2d_backward list1 list2 int3 int4","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"avg_pool2d_backward","usage":"avg_pool2d_backward list1 list2 int3 int4","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"conv2d_backward","usage":"conv2d_backward input kernel upstream stride padding","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cross_entropy_backward","usage":"cross_entropy_backward list1 int2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"leaky_relu","usage":"leaky_relu list1 number2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"gelu","usage":"gelu list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"softplus","usage":"softplus list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"layer_norm","usage":"layer_norm list1 number2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"dropout","usage":"dropout list1 number2 int3","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"relu_backward","usage":"relu_backward list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tanh_backward","usage":"tanh_backward list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sigmoid_backward","usage":"sigmoid_backward list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"mse_backward","usage":"mse_backward list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"adam","usage":"adam weights gradients first_moment second_moment step lr beta1 beta2 epsilon","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"conv2d","usage":"conv2d input kernel stride padding","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"max_pool2d","usage":"max_pool2d input kernel stride","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"avg_pool2d","usage":"avg_pool2d input kernel stride","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"relu_list","usage":"relu_list list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tanh_list","usage":"tanh_list list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sigmoid_list","usage":"sigmoid_list list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cross_entropy","usage":"cross_entropy list1 int2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sgd","usage":"sgd list1 list2 number3","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"dense_backward","usage":"dense_backward input weights upstream","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"relu","usage":"relu number1","description":{"en":"Native ai operation. See the native AI reference for semantics.","zh":"原生 ai 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"sigmoid","usage":"sigmoid number1","description":{"en":"Native ai operation. See the native AI reference for semantics.","zh":"原生 ai 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"tanh","usage":"tanh number1","description":{"en":"Native ai operation. See the native AI reference for semantics.","zh":"原生 ai 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"softmax","usage":"softmax list1","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"mse","usage":"mse list1 list2","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"dense","usage":"dense input weights bias","description":{"en":"Native ai operation. Fallible. See the native AI reference for semantics.","zh":"原生 ai 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
base["ml"] = { group: "math", description: {"en":"Native regression, KNN, K-means and evaluation.","zh":"原生回歸、KNN、K-means 及評估指標。"}, example: "use ml\n\nxs = [1, 2, 3]\nys = [3, 5, 7]\nmodel = try ml.linear_regression xs ys\nsay try ml.predict model 4", members: [...(base["ml"]?.members ?? []).filter(member => !["kmeans","confusion_matrix","knn_classify","knn_regression","accuracy","linear_regression","predict","predict_many","correlation","covariance","r2","mae","rmse"].includes(member.name)), ...[{"name":"kmeans","usage":"kmeans training k iterations seed","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"confusion_matrix","usage":"confusion_matrix list1 list2 int3","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"knn_classify","usage":"knn_classify training labels query k","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"knn_regression","usage":"knn_regression training targets query k","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"accuracy","usage":"accuracy list1 list2","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"linear_regression","usage":"linear_regression xs ys","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"predict","usage":"predict model x","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"predict_many","usage":"predict_many model xs","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"correlation","usage":"correlation list1 list2","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"covariance","usage":"covariance list1 list2","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"r2","usage":"r2 list1 list2","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"mae","usage":"mae list1 list2","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"rmse","usage":"rmse list1 list2","description":{"en":"Native ml operation. Fallible. See the native AI reference for semantics.","zh":"原生 ml 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
base["tensor"] = { group: "math", description: {"en":"CPU row-major tensors and explicit FP32 GPU transfers/matmul; legacy nested-list APIs retained.","zh":"CPU 張量與明確的 FP32 GPU 傳輸／矩陣乘法；保留舊有巢狀 List API。"}, example: "use tensor\n\ndims = [2, 2]\na = try tensor.ones dims\nb = try tensor.tensor_matmul a a\nsay try tensor.flatten b", members: [...(base["tensor"]?.members ?? []).filter(member => !["to","from_device","gpu_matmul","gpu_shape","gpu_free","scale","mean","transpose","randn","zeros","ones","make","tensor_shape","flatten","reshape","tensor_add","multiply","sum","tensor_matmul"].includes(member.name)), ...[{"name":"to","usage":"to tensor device","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"from_device","usage":"from_device gpu_tensor","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"gpu_matmul","usage":"gpu_matmul left right","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"gpu_shape","usage":"gpu_shape handle1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"gpu_free","usage":"gpu_free handle1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"scale","usage":"scale map1 number2","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"mean","usage":"mean map1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"transpose","usage":"transpose map1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"randn","usage":"randn shape seed","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"zeros","usage":"zeros list1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"ones","usage":"ones list1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"make","usage":"make values shape","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_shape","usage":"tensor_shape map1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"flatten","usage":"flatten map1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"reshape","usage":"reshape map1 list2","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_add","usage":"tensor_add map1 map2","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"multiply","usage":"multiply map1 map2","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sum","usage":"sum map1","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_matmul","usage":"tensor_matmul left right","description":{"en":"Native tensor operation. Fallible. See the native AI reference for semantics.","zh":"原生 tensor 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
base["autograd"] = { group: "math", description: {"en":"CPU reverse-mode autodiff, differentiable CNN, RNN/LSTM and Transformer encoder.","zh":"CPU 反向模式自動微分，支援可微分 CNN、RNN/LSTM 及 Transformer Encoder。"}, example: "use autograd\n\nx = try autograd.variable 3\ny = try autograd.multiply x x\ntry autograd.backward y\nsay try autograd.grad x", members: [...(base["autograd"]?.members ?? []).filter(member => !["linear","conv2d","max_pool2d","avg_pool2d","rnn_sequence","lstm_sequence","attention","transformer_encoder","mse","cross_entropy","tensor_reshape","tensor_row","tensor_step","tensor_detach","tensor","tensor_shape","tensor_values","tensor_grad","tensor_sum","tensor_mean","tensor_matmul","tensor_add","tensor_subtract","tensor_multiply","tensor_divide","tensor_relu","tensor_tanh","tensor_sigmoid","tensor_exp","variable","value","grad","backward","detach","add","subtract","multiply","divide","exp","log","tanh","relu","sin","cos","square","pow"].includes(member.name)), ...[{"name":"linear","usage":"linear handle1 handle2 handle3","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"conv2d","usage":"conv2d input weights bias stride padding","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"max_pool2d","usage":"max_pool2d input kernel stride","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"avg_pool2d","usage":"avg_pool2d input kernel stride","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"rnn_sequence","usage":"rnn_sequence input hidden wx wh bias","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"lstm_sequence","usage":"lstm_sequence input hidden cell wx wh bias","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"attention","usage":"attention query key value heads causal","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"transformer_encoder","usage":"transformer_encoder input wq wk wv wo w1 b1 w2 b2 heads epsilon","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"mse","usage":"mse handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cross_entropy","usage":"cross_entropy handle1 int2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_reshape","usage":"tensor_reshape handle1 list2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_row","usage":"tensor_row handle1 int2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_step","usage":"tensor_step tensor lr","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_detach","usage":"tensor_detach handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor","usage":"tensor values shape","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_shape","usage":"tensor_shape handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_values","usage":"tensor_values handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_grad","usage":"tensor_grad handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_sum","usage":"tensor_sum handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_mean","usage":"tensor_mean handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_matmul","usage":"tensor_matmul left right","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_add","usage":"tensor_add handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_subtract","usage":"tensor_subtract handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_multiply","usage":"tensor_multiply handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_divide","usage":"tensor_divide handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_relu","usage":"tensor_relu handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_tanh","usage":"tensor_tanh handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_sigmoid","usage":"tensor_sigmoid handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tensor_exp","usage":"tensor_exp handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"variable","usage":"variable number1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"value","usage":"value handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"grad","usage":"grad handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"backward","usage":"backward handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"detach","usage":"detach handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"add","usage":"add handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"subtract","usage":"subtract handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"multiply","usage":"multiply handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"divide","usage":"divide handle1 handle2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"exp","usage":"exp handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"log","usage":"log handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"tanh","usage":"tanh handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"relu","usage":"relu handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"sin","usage":"sin handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"cos","usage":"cos handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"square","usage":"square handle1","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"pow","usage":"pow handle1 number2","description":{"en":"Native autograd operation. Fallible. See the native AI reference for semantics.","zh":"原生 autograd 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
moduleOrder.push("autograd");
base["device"] = { group: "core", description: {"en":"Native Metal/CUDA FP32 buffers and matrix multiplication. Metal verified; CUDA hardware unverified.","zh":"原生 Metal／CUDA FP32 Buffer 與矩陣乘法；Metal 已驗證，CUDA 尚未實機驗證。"}, example: "use device\n\nif device.available \"metal\"\n    gpu = try device.open \"metal\"\n    values = [1, 2, 3]\n    buf = try device.upload gpu values\n    say try device.download buf\n    try device.free buf", members: [...(base["device"]?.members ?? []).filter(member => !["write","zero","available","open","name","allocate","upload","download","size","free","matmul"].includes(member.name)), ...[{"name":"write","usage":"write buffer values","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"zero","usage":"zero handle1","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"available","usage":"available backend","description":{"en":"Native device operation. See the native AI reference for semantics.","zh":"原生 device 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"open","usage":"open backend","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"name","usage":"name handle1","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"allocate","usage":"allocate device count","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"upload","usage":"upload device values","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"download","usage":"download handle1","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"size","usage":"size handle1","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"free","usage":"free handle1","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"matmul","usage":"matmul left right rows cols shared","description":{"en":"Native device operation. Fallible. See the native AI reference for semantics.","zh":"原生 device 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
moduleOrder.push("device");
base["stats"] = { group: "math", description: {"en":"Descriptive statistics and standardization.","zh":"描述統計、百分位數與標準化。"}, example: "use stats\n\nxs = [1, 2, 3, 4]\nsay try stats.mean xs", members: [...(base["stats"]?.members ?? []).filter(member => !["quantile","zscore","mean","median","variance","stddev","normalize"].includes(member.name)), ...[{"name":"quantile","usage":"quantile values q","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"zscore","usage":"zscore list1","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"mean","usage":"mean list1","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"median","usage":"median list1","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"variance","usage":"variance list1","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"stddev","usage":"stddev list1","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"normalize","usage":"normalize list1","description":{"en":"Native stats operation. Fallible. See the native AI reference for semantics.","zh":"原生 stats 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
moduleOrder.push("stats");
base["algorithm"] = { group: "math", description: {"en":"Sorting, binary search, prefix sums and integer GCD.","zh":"排序、二分搜尋、前綴和與最大公因數。"}, example: "use algorithm\n\nxs = [3, 1, 2]\nsay try algorithm.sort xs", members: [...(base["algorithm"]?.members ?? []).filter(member => !["sort","lower_bound","prefix_sum","argmax","argmin","gcd"].includes(member.name)), ...[{"name":"sort","usage":"sort list1","description":{"en":"Native algorithm operation. Fallible. See the native AI reference for semantics.","zh":"原生 algorithm 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"lower_bound","usage":"lower_bound sorted_values target","description":{"en":"Native algorithm operation. Fallible. See the native AI reference for semantics.","zh":"原生 algorithm 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"prefix_sum","usage":"prefix_sum list1","description":{"en":"Native algorithm operation. See the native AI reference for semantics.","zh":"原生 algorithm 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"argmax","usage":"argmax list1","description":{"en":"Native algorithm operation. Fallible. See the native AI reference for semantics.","zh":"原生 algorithm 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"argmin","usage":"argmin list1","description":{"en":"Native algorithm operation. Fallible. See the native AI reference for semantics.","zh":"原生 algorithm 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"gcd","usage":"gcd int1 int2","description":{"en":"Native algorithm operation. Fallible. See the native AI reference for semantics.","zh":"原生 algorithm 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}]] };
moduleOrder.push("algorithm");
base["clock"] = { group: "core", description: {"en":"Legacy monotonic clock alias; prefer use time.","zh":"相容用單調時鐘模組；建議統一使用 time。"}, example: "use time\n\nstart = time.nanos\nfinish = time.nanos\nsay finish - start", members: [...(base["clock"]?.members ?? []).filter(member => !["nanos","micros","millis","seconds"].includes(member.name)), ...[{"name":"nanos","usage":"nanos","description":{"en":"Native clock operation. See the native AI reference for semantics.","zh":"原生 clock 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"micros","usage":"micros","description":{"en":"Native clock operation. See the native AI reference for semantics.","zh":"原生 clock 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"millis","usage":"millis","description":{"en":"Native clock operation. See the native AI reference for semantics.","zh":"原生 clock 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"seconds","usage":"seconds","description":{"en":"Native clock operation. See the native AI reference for semantics.","zh":"原生 clock 運算。 詳細語意請參考原生 AI 文件。"}}]] };
moduleOrder.push("clock");
base.data.members.push(...[{"name":"unique","usage":"unique list1","description":{"en":"Native data operation. Fallible. See the native AI reference for semantics.","zh":"原生 data 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"counts","usage":"counts list1","description":{"en":"Native data operation. Fallible. See the native AI reference for semantics.","zh":"原生 data 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}},{"name":"concat","usage":"concat list1 list2","description":{"en":"Native data operation. See the native AI reference for semantics.","zh":"原生 data 運算。 詳細語意請參考原生 AI 文件。"}},{"name":"chunk","usage":"chunk list1 int2","description":{"en":"Native data operation. Fallible. See the native AI reference for semantics.","zh":"原生 data 運算。此操作可能失敗，使用 try。 詳細語意請參考原生 AI 文件。"}}].filter(member => !base.data.members.some(existing => existing.name === member.name)));
base.time.description = { en: 'Unified calendar and high-resolution monotonic time APIs.', zh: '統一日期時間與高精度單調時鐘 API。' };
base.time.members.push(f("nanos","nanos","Monotonic nanoseconds."),f("micros","micros","Monotonic microseconds."),f("millis","millis","Monotonic milliseconds."),f("seconds","seconds","Monotonic fractional seconds."),f("now_iso","now_iso","UTC ISO time text."),f("timestamp","timestamp","Unix timestamp."),f("from_timestamp","from_timestamp timestamp","UTC time text."),f("format","format timestamp format","Format a timestamp."),f("add_seconds","add_seconds timestamp seconds","Add seconds."),f("unix_precise","unix_precise time","Fractional Unix seconds."));
base.time.example = "use time\n\nstart = time.nanos\nfinish = time.nanos\nsay (finish - start) / 1000000.0";


const helpMember: ModuleMember = {
  name: 'help',
  usage: 'help',
  kind: 'value',
  description: { en: "Show this module's available members and descriptions.", zh: '顯示此模組可用成員的說明。' }
};

export const modules: SeModule[] = moduleOrder.map((name) => {
  const data = base[name];
  if (!data) throw new Error(`Missing module data: ${name}`);
  return { name, ...data, members: [helpMember, ...data.members] };
});
export const moduleByName = Object.fromEntries(modules.map((m) => [m.name, m]));
export const moduleCount = modules.length;
