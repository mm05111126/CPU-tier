/* =========================================================
   筆電 CPU 資料（2026-12-11 整理）

   ── 效能分數 ──
   來源：Notebookcheck「Mobile Processors - Benchmark List」
     https://www.notebookcheck.net/Mobile-Processors-Benchmark-List.2436.0.html
   gs = Geekbench 6 單核心、gm = Geekbench 6 多核心（Notebookcheck 收集多台筆電的平均值）
   畫面上的分數由程式換算：該項最高的處理器 = 100。
   選 Geekbench 6 是因為它在 Intel、AMD、Apple、高通（ARM）上都能原生執行，比較公平。

   注意：同一顆筆電 CPU 放在不同筆電裡，功耗設定和散熱不同，實際表現可能差 10～20%。

   ── 欄位 ──
   gen：天梯圖分欄用
     Intel：i12（12 代）、i13（13 代）、i14（14 代 HX／Core 5・7 U）、u1（Ultra 100）、u2（Ultra 200）、u3（Ultra 300）
     AMD：r7（Ryzen 7000）、r8（Ryzen 8000／200）、r9（Ryzen AI 300／AI Max／9000HX）、r4（Ryzen AI 400）
     Apple：m；高通：sd
   cls：類型篩選用。hx＝電競・工作站（HX 等高功耗）、h＝效能筆電（H／HS 等）、thin＝輕薄長續航
   launch：發表年份
   tdp：基礎功耗（W），Apple 沒有公布，填 null
   ========================================================= */

var LAPTOP_SOURCES = [
  { label: 'Notebookcheck：Mobile Processors - Benchmark List（Geekbench 6）', url: 'https://www.notebookcheck.net/Mobile-Processors-Benchmark-List.2436.0.html' }
];

var LAPTOP_CPUS = [
  // ---------- Apple ----------
  { id: 'm5-max',   brand: 'Apple', name: 'Apple M5 Max',           short: 'M5 Max',        gen: 'm', cls: 'h',    series: 'M5',  cores: 18, threads: 18, boost: 4.6, tdp: null, launch: '2026', gs: 4322, gm: 29256 },
  { id: 'm5-pro',   brand: 'Apple', name: 'Apple M5 Pro（18 核）',  short: 'M5 Pro',        gen: 'm', cls: 'h',    series: 'M5',  cores: 18, threads: 18, boost: 4.6, tdp: null, launch: '2026', gs: 4297, gm: 28897 },
  { id: 'm5',       brand: 'Apple', name: 'Apple M5（10 核）',      short: 'M5',            gen: 'm', cls: 'thin', series: 'M5',  cores: 10, threads: 10, boost: 4.6, tdp: null, launch: '2025', gs: 4195, gm: 17072 },
  { id: 'm4-max',   brand: 'Apple', name: 'Apple M4 Max（16 核）',  short: 'M4 Max',        gen: 'm', cls: 'h',    series: 'M4',  cores: 16, threads: 16, boost: 4.5, tdp: null, launch: '2024', gs: 3880, gm: 25760 },
  { id: 'm4-pro',   brand: 'Apple', name: 'Apple M4 Pro（14 核）',  short: 'M4 Pro',        gen: 'm', cls: 'h',    series: 'M4',  cores: 14, threads: 14, boost: 4.5, tdp: null, launch: '2024', gs: 3881, gm: 22526 },
  { id: 'm4',       brand: 'Apple', name: 'Apple M4（10 核）',      short: 'M4',            gen: 'm', cls: 'thin', series: 'M4',  cores: 10, threads: 10, boost: 4.5, tdp: null, launch: '2024', gs: 3748, gm: 14987 },
  { id: 'm3-max',   brand: 'Apple', name: 'Apple M3 Max（16 核）',  short: 'M3 Max',        gen: 'm', cls: 'h',    series: 'M3',  cores: 16, threads: 16, boost: 4.1, tdp: null, launch: '2023', gs: 3126, gm: 21253 },
  { id: 'm3-pro',   brand: 'Apple', name: 'Apple M3 Pro（12 核）',  short: 'M3 Pro',        gen: 'm', cls: 'h',    series: 'M3',  cores: 12, threads: 12, boost: 4.1, tdp: null, launch: '2023', gs: 3138, gm: 15480 },
  { id: 'm3',       brand: 'Apple', name: 'Apple M3',               short: 'M3',            gen: 'm', cls: 'thin', series: 'M3',  cores: 8,  threads: 8,  boost: 4.1, tdp: null, launch: '2023', gs: 3054, gm: 11966 },

  // ---------- Qualcomm ----------
  { id: 'x2e-96',  brand: 'Qualcomm', name: 'Snapdragon X2 Elite Extreme X2E-96-100', short: 'X2 Elite Ext.', gen: 'sd', cls: 'thin', series: 'Oryon v3', cores: 18, threads: 18, boost: 5.0, tdp: null, launch: '2026', gs: 4061, gm: 23166 },
  { id: 'x2e-88',  brand: 'Qualcomm', name: 'Snapdragon X2 Elite X2E-88-100',         short: 'X2 Elite',      gen: 'sd', cls: 'thin', series: 'Oryon v3', cores: 18, threads: 18, boost: 4.7, tdp: null, launch: '2026', gs: 3807, gm: 18907 },
  { id: 'x2p-42',  brand: 'Qualcomm', name: 'Snapdragon X2 Plus X2P-42-100',          short: 'X2 Plus',       gen: 'sd', cls: 'thin', series: 'Oryon v3', cores: 6,  threads: 6,  boost: 4.0, tdp: 22,   launch: '2026', gs: 3231, gm: 12011 },
  { id: 'x1e-84',  brand: 'Qualcomm', name: 'Snapdragon X Elite X1E-84-100',          short: 'X Elite 84',    gen: 'sd', cls: 'thin', series: 'Oryon',    cores: 12, threads: 12, boost: 4.2, tdp: null, launch: '2024', gs: 2892, gm: 15412 },
  { id: 'x1e-78',  brand: 'Qualcomm', name: 'Snapdragon X Elite X1E-78-100',          short: 'X Elite 78',    gen: 'sd', cls: 'thin', series: 'Oryon',    cores: 12, threads: 12, boost: 3.4, tdp: 35,   launch: '2024', gs: 2455, gm: 14256 },
  { id: 'x1p-42',  brand: 'Qualcomm', name: 'Snapdragon X Plus X1P-42-100',           short: 'X Plus 42',     gen: 'sd', cls: 'thin', series: 'Oryon',    cores: 8,  threads: 8,  boost: 3.4, tdp: 30,   launch: '2024', gs: 2404, gm: 11392 },

  // ---------- Intel Core Ultra 300（Panther Lake） ----------
  { id: 'ux9-388h', brand: 'Intel', name: 'Core Ultra X9 388H', short: 'UX9 388H', gen: 'u3', cls: 'h',    series: 'Panther Lake', cores: 16, threads: 16, boost: 5.1, tdp: 25, launch: '2026', gs: 3027, gm: 17694 },
  { id: 'ux7-358h', brand: 'Intel', name: 'Core Ultra X7 358H', short: 'UX7 358H', gen: 'u3', cls: 'h',    series: 'Panther Lake', cores: 16, threads: 16, boost: 4.8, tdp: 25, launch: '2026', gs: 2862, gm: 16596 },
  { id: 'u7-356h',  brand: 'Intel', name: 'Core Ultra 7 356H',  short: 'U7 356H',  gen: 'u3', cls: 'h',    series: 'Panther Lake', cores: 16, threads: 16, boost: 4.7, tdp: 25, launch: '2026', gs: 2809, gm: 16386 },
  { id: 'u5-338h',  brand: 'Intel', name: 'Core Ultra 5 338H',  short: 'U5 338H',  gen: 'u3', cls: 'h',    series: 'Panther Lake', cores: 12, threads: 12, boost: 4.7, tdp: 25, launch: '2026', gs: 2840, gm: 13368 },
  { id: 'u7-355',   brand: 'Intel', name: 'Core Ultra 7 355',   short: 'U7 355',   gen: 'u3', cls: 'thin', series: 'Panther Lake', cores: 8,  threads: 8,  boost: 4.7, tdp: 25, launch: '2026', gs: 2717, gm: 11255 },
  { id: 'u5-325',   brand: 'Intel', name: 'Core Ultra 5 325',   short: 'U5 325',   gen: 'u3', cls: 'thin', series: 'Panther Lake', cores: 8,  threads: 8,  boost: 4.5, tdp: 25, launch: '2026', gs: 2576, gm: 10907 },

  // ---------- Intel Core Ultra 200（Arrow Lake／Lunar Lake） ----------
  { id: 'u9-290hxp', brand: 'Intel', name: 'Core Ultra 9 290HX Plus', short: 'U9 290HX+', gen: 'u2', cls: 'hx',   series: 'Arrow Lake-HX', cores: 24, coresNote: '8P+16E', threads: 24, boost: 5.5, tdp: 55, launch: '2026', gs: 3179, gm: 20920 },
  { id: 'u9-285hx',  brand: 'Intel', name: 'Core Ultra 9 285HX',      short: 'U9 285HX',  gen: 'u2', cls: 'hx',   series: 'Arrow Lake-HX', cores: 24, coresNote: '8P+16E', threads: 24, boost: 5.5, tdp: 55, launch: '2025', gs: 3026, gm: 19479 },
  { id: 'u9-275hx',  brand: 'Intel', name: 'Core Ultra 9 275HX',      short: 'U9 275HX',  gen: 'u2', cls: 'hx',   series: 'Arrow Lake-HX', cores: 24, coresNote: '8P+16E', threads: 24, boost: 5.4, tdp: 55, launch: '2025', gs: 3062, gm: 19464 },
  { id: 'u7-270hxp', brand: 'Intel', name: 'Core Ultra 7 270HX Plus', short: 'U7 270HX+', gen: 'u2', cls: 'hx',   series: 'Arrow Lake-HX', cores: 20, coresNote: '8P+12E', threads: 20, boost: 5.3, tdp: 55, launch: '2026', gs: 2946, gm: 15852 },
  { id: 'u7-255hx',  brand: 'Intel', name: 'Core Ultra 7 255HX',      short: 'U7 255HX',  gen: 'u2', cls: 'hx',   series: 'Arrow Lake-HX', cores: 20, coresNote: '8P+12E', threads: 20, boost: 5.2, tdp: 55, launch: '2025', gs: 2951, gm: 17976 },
  { id: 'u5-245hx',  brand: 'Intel', name: 'Core Ultra 5 245HX',      short: 'U5 245HX',  gen: 'u2', cls: 'hx',   series: 'Arrow Lake-HX', cores: 14, coresNote: '6P+8E',  threads: 14, boost: 5.1, tdp: 55, launch: '2025', gs: 2882, gm: 14358 },
  { id: 'u9-285h',   brand: 'Intel', name: 'Core Ultra 9 285H',       short: 'U9 285H',   gen: 'u2', cls: 'h',    series: 'Arrow Lake-H',  cores: 16, coresNote: '6P+8E+2LP', threads: 16, boost: 5.4, tdp: 45, launch: '2025', gs: 2878, gm: 16207 },
  { id: 'u7-255h',   brand: 'Intel', name: 'Core Ultra 7 255H',       short: 'U7 255H',   gen: 'u2', cls: 'h',    series: 'Arrow Lake-H',  cores: 16, coresNote: '6P+8E+2LP', threads: 16, boost: 5.1, tdp: 28, launch: '2025', gs: 2866, gm: 15223 },
  { id: 'u5-225h',   brand: 'Intel', name: 'Core Ultra 5 225H',       short: 'U5 225H',   gen: 'u2', cls: 'h',    series: 'Arrow Lake-H',  cores: 14, coresNote: '4P+8E+2LP', threads: 14, boost: 4.9, tdp: 28, launch: '2025', gs: 2733, gm: 12099 },
  { id: 'u9-288v',   brand: 'Intel', name: 'Core Ultra 9 288V',       short: 'U9 288V',   gen: 'u2', cls: 'thin', series: 'Lunar Lake',    cores: 8,  coresNote: '4P+4LPE', threads: 8, boost: 5.1, tdp: 30, launch: '2024', gs: 2844, gm: 11049 },
  { id: 'u7-258v',   brand: 'Intel', name: 'Core Ultra 7 258V',       short: 'U7 258V',   gen: 'u2', cls: 'thin', series: 'Lunar Lake',    cores: 8,  coresNote: '4P+4LPE', threads: 8, boost: 4.8, tdp: 17, launch: '2024', gs: 2754, gm: 10965 },
  { id: 'u5-226v',   brand: 'Intel', name: 'Core Ultra 5 226V',       short: 'U5 226V',   gen: 'u2', cls: 'thin', series: 'Lunar Lake',    cores: 8,  coresNote: '4P+4LPE', threads: 8, boost: 4.5, tdp: 17, launch: '2024', gs: 2590, gm: 9980 },
  { id: 'u7-255u',   brand: 'Intel', name: 'Core Ultra 7 255U',       short: 'U7 255U',   gen: 'u2', cls: 'thin', series: 'Arrow Lake-U',  cores: 12, threads: 14, boost: 4.8, tdp: 15, launch: '2025', gs: 2462, gm: 10421 },
  { id: 'u5-225u',   brand: 'Intel', name: 'Core Ultra 5 225U',       short: 'U5 225U',   gen: 'u2', cls: 'thin', series: 'Arrow Lake-U',  cores: 12, threads: 14, boost: 4.8, tdp: 15, launch: '2025', gs: 2372, gm: 9886 },

  // ---------- Intel Core Ultra 100（Meteor Lake） ----------
  { id: 'u9-185h', brand: 'Intel', name: 'Core Ultra 9 185H', short: 'U9 185H', gen: 'u1', cls: 'h',    series: 'Meteor Lake-H', cores: 16, coresNote: '6P+8E+2LP', threads: 22, boost: 5.1, tdp: 45, launch: '2023', gs: 2490, gm: 13848 },
  { id: 'u7-155h', brand: 'Intel', name: 'Core Ultra 7 155H', short: 'U7 155H', gen: 'u1', cls: 'h',    series: 'Meteor Lake-H', cores: 16, coresNote: '6P+8E+2LP', threads: 22, boost: 4.8, tdp: 28, launch: '2023', gs: 2409, gm: 12385 },
  { id: 'u5-125h', brand: 'Intel', name: 'Core Ultra 5 125H', short: 'U5 125H', gen: 'u1', cls: 'h',    series: 'Meteor Lake-H', cores: 14, coresNote: '4P+8E+2LP', threads: 18, boost: 4.5, tdp: 28, launch: '2023', gs: 2279, gm: 11268 },
  { id: 'u7-155u', brand: 'Intel', name: 'Core Ultra 7 155U', short: 'U7 155U', gen: 'u1', cls: 'thin', series: 'Meteor Lake-U', cores: 12, coresNote: '2P+8E+2LP', threads: 14, boost: 4.8, tdp: 15, launch: '2023', gs: 2312, gm: 9278 },
  { id: 'u5-125u', brand: 'Intel', name: 'Core Ultra 5 125U', short: 'U5 125U', gen: 'u1', cls: 'thin', series: 'Meteor Lake-U', cores: 12, coresNote: '2P+8E+2LP', threads: 14, boost: 4.3, tdp: 15, launch: '2023', gs: 2150, gm: 9351 },

  // ---------- Intel 14 代 HX／Core 5・7 U ----------
  { id: 'i9-14900hx', brand: 'Intel', name: 'Core i9-14900HX', short: 'i9-14900HX', gen: 'i14', cls: 'hx',   series: 'Raptor Lake-HX Refresh', cores: 24, coresNote: '8P+16E', threads: 32, boost: 5.8, tdp: 55, launch: '2024', gs: 3013, gm: 17606 },
  { id: 'i7-14700hx', brand: 'Intel', name: 'Core i7-14700HX', short: 'i7-14700HX', gen: 'i14', cls: 'hx',   series: 'Raptor Lake-HX Refresh', cores: 20, coresNote: '8P+12E', threads: 28, boost: 5.5, tdp: 55, launch: '2024', gs: 2884, gm: 15765 },
  { id: 'i7-14650hx', brand: 'Intel', name: 'Core i7-14650HX', short: 'i7-14650HX', gen: 'i14', cls: 'hx',   series: 'Raptor Lake-HX Refresh', cores: 16, coresNote: '8P+8E',  threads: 24, boost: 5.2, tdp: 55, launch: '2024', gs: 2744, gm: 15878 },
  { id: 'i5-14500hx', brand: 'Intel', name: 'Core i5-14500HX', short: 'i5-14500HX', gen: 'i14', cls: 'hx',   series: 'Raptor Lake-HX Refresh', cores: 14, coresNote: '6P+8E',  threads: 20, boost: 5.0, tdp: 55, launch: '2024', gs: 2409, gm: 13427 },
  { id: 'i5-14450hx', brand: 'Intel', name: 'Core i5-14450HX', short: 'i5-14450HX', gen: 'i14', cls: 'hx',   series: 'Raptor Lake-HX Refresh', cores: 10, coresNote: '6P+4E',  threads: 16, boost: 4.8, tdp: 55, launch: '2024', gs: 2472, gm: 12423 },
  { id: 'c7-150u',    brand: 'Intel', name: 'Core 7 150U',     short: 'Core 7 150U', gen: 'i14', cls: 'thin', series: 'Raptor Lake-U Refresh', cores: 10, coresNote: '2P+8E', threads: 12, boost: 5.4, tdp: 15, launch: '2024', gs: 2655, gm: 9037 },
  { id: 'c5-120u',    brand: 'Intel', name: 'Core 5 120U',     short: 'Core 5 120U', gen: 'i14', cls: 'thin', series: 'Raptor Lake-U Refresh', cores: 10, coresNote: '2P+8E', threads: 12, boost: 5.0, tdp: 15, launch: '2024', gs: 2468, gm: 9069 },

  // ---------- Intel 13 代 ----------
  { id: 'i9-13980hx', brand: 'Intel', name: 'Core i9-13980HX', short: 'i9-13980HX', gen: 'i13', cls: 'hx', series: 'Raptor Lake-HX', cores: 24, coresNote: '8P+16E', threads: 32, boost: 5.6, tdp: 55, launch: '2023', gs: 2881, gm: 17564 },
  { id: 'i9-13900hx', brand: 'Intel', name: 'Core i9-13900HX', short: 'i9-13900HX', gen: 'i13', cls: 'hx', series: 'Raptor Lake-HX', cores: 24, coresNote: '8P+16E', threads: 32, boost: 5.4, tdp: 55, launch: '2023', gs: 2871, gm: 16712 },
  { id: 'i7-13700hx', brand: 'Intel', name: 'Core i7-13700HX', short: 'i7-13700HX', gen: 'i13', cls: 'hx', series: 'Raptor Lake-HX', cores: 16, coresNote: '8P+8E',  threads: 24, boost: 5.0, tdp: 55, launch: '2023', gs: 2541, gm: 11793 },
  { id: 'i7-13650hx', brand: 'Intel', name: 'Core i7-13650HX', short: 'i7-13650HX', gen: 'i13', cls: 'hx', series: 'Raptor Lake-HX', cores: 14, coresNote: '6P+8E',  threads: 20, boost: 4.9, tdp: 55, launch: '2023', gs: 2566, gm: 13632 },
  { id: 'i5-13500hx', brand: 'Intel', name: 'Core i5-13500HX', short: 'i5-13500HX', gen: 'i13', cls: 'hx', series: 'Raptor Lake-HX', cores: 14, coresNote: '6P+8E',  threads: 20, boost: 4.7, tdp: 55, launch: '2023', gs: 2478, gm: 13404 },
  { id: 'i5-13450hx', brand: 'Intel', name: 'Core i5-13450HX', short: 'i5-13450HX', gen: 'i13', cls: 'hx', series: 'Raptor Lake-HX', cores: 10, coresNote: '6P+4E',  threads: 16, boost: 4.6, tdp: 55, launch: '2023', gs: 2417, gm: 12684 },
  { id: 'i9-13900h',  brand: 'Intel', name: 'Core i9-13900H',  short: 'i9-13900H',  gen: 'i13', cls: 'h',  series: 'Raptor Lake-H',  cores: 14, coresNote: '6P+8E',  threads: 20, boost: 5.4, tdp: 45, launch: '2023', gs: 2653, gm: 12644 },
  { id: 'i7-13700h',  brand: 'Intel', name: 'Core i7-13700H',  short: 'i7-13700H',  gen: 'i13', cls: 'h',  series: 'Raptor Lake-H',  cores: 14, coresNote: '6P+8E',  threads: 20, boost: 5.0, tdp: 45, launch: '2023', gs: 2610, gm: 11809 },
  { id: 'i7-13620h',  brand: 'Intel', name: 'Core i7-13620H',  short: 'i7-13620H',  gen: 'i13', cls: 'h',  series: 'Raptor Lake-H',  cores: 10, coresNote: '6P+4E',  threads: 16, boost: 4.9, tdp: 45, launch: '2023', gs: 2568, gm: 11723 },
  { id: 'i5-13500h',  brand: 'Intel', name: 'Core i5-13500H',  short: 'i5-13500H',  gen: 'i13', cls: 'h',  series: 'Raptor Lake-H',  cores: 12, coresNote: '4P+8E',  threads: 16, boost: 4.7, tdp: 45, launch: '2023', gs: 2446, gm: 11828 },
  { id: 'i5-13420h',  brand: 'Intel', name: 'Core i5-13420H',  short: 'i5-13420H',  gen: 'i13', cls: 'h',  series: 'Raptor Lake-H',  cores: 8,  coresNote: '4P+4E',  threads: 12, boost: 4.6, tdp: 45, launch: '2023', gs: 2254, gm: 8444 },

  // ---------- Intel 12 代 ----------
  { id: 'i9-12900hx', brand: 'Intel', name: 'Core i9-12900HX', short: 'i9-12900HX', gen: 'i12', cls: 'hx', series: 'Alder Lake-HX', cores: 16, coresNote: '8P+8E', threads: 24, boost: 5.0, tdp: 55, launch: '2022', gs: 2564, gm: 13931 },
  { id: 'i5-12450hx', brand: 'Intel', name: 'Core i5-12450HX', short: 'i5-12450HX', gen: 'i12', cls: 'hx', series: 'Alder Lake-HX', cores: 8,  coresNote: '4P+4E', threads: 12, boost: 4.4, tdp: 55, launch: '2023', gs: 2210, gm: 7660 },
  { id: 'i7-12700h',  brand: 'Intel', name: 'Core i7-12700H',  short: 'i7-12700H',  gen: 'i12', cls: 'h',  series: 'Alder Lake-H',  cores: 14, coresNote: '6P+8E', threads: 20, boost: 4.7, tdp: 45, launch: '2022', gs: 2464, gm: 11748 },
  { id: 'i7-12650h',  brand: 'Intel', name: 'Core i7-12650H',  short: 'i7-12650H',  gen: 'i12', cls: 'h',  series: 'Alder Lake-H',  cores: 10, coresNote: '6P+4E', threads: 16, boost: 4.7, tdp: 45, launch: '2023', gs: 2384, gm: 9656 },
  { id: 'i5-12500h',  brand: 'Intel', name: 'Core i5-12500H',  short: 'i5-12500H',  gen: 'i12', cls: 'h',  series: 'Alder Lake-H',  cores: 12, coresNote: '4P+8E', threads: 16, boost: 4.5, tdp: 45, launch: '2022', gs: 2279, gm: 9891 },
  { id: 'i5-12450h',  brand: 'Intel', name: 'Core i5-12450H',  short: 'i5-12450H',  gen: 'i12', cls: 'h',  series: 'Alder Lake-H',  cores: 8,  coresNote: '4P+4E', threads: 12, boost: 4.4, tdp: 45, launch: '2022', gs: 2237, gm: 8123 },

  // ---------- AMD Ryzen AI 400（Gorgon Point） ----------
  { id: 'ai9-hx470', brand: 'AMD', name: 'Ryzen AI 9 HX 470', short: 'AI 9 HX 470', gen: 'r4', cls: 'h',    series: 'Gorgon Point', cores: 12, threads: 24, boost: 5.2, tdp: 54, launch: '2026', gs: 2928, gm: 15649 },
  { id: 'ai9-465',   brand: 'AMD', name: 'Ryzen AI 9 465',    short: 'AI 9 465',    gen: 'r4', cls: 'h',    series: 'Gorgon Point', cores: 10, threads: 20, boost: 5.0, tdp: 28, launch: '2026', gs: 2857, gm: 14315 },
  { id: 'ai7-450',   brand: 'AMD', name: 'Ryzen AI 7 450',    short: 'AI 7 450',    gen: 'r4', cls: 'thin', series: 'Gorgon Point', cores: 8,  threads: 16, boost: 5.1, tdp: 28, launch: '2026', gs: 2914, gm: 13789 },
  { id: 'ai5-435',   brand: 'AMD', name: 'Ryzen AI 5 435',    short: 'AI 5 435',    gen: 'r4', cls: 'thin', series: 'Gorgon Point', cores: 6,  threads: 12, boost: 4.5, tdp: 28, launch: '2026', gs: 2551, gm: 9818 },

  // ---------- AMD Ryzen AI 300／AI Max／9000HX ----------
  { id: 'r9-9955hx3d', brand: 'AMD', name: 'Ryzen 9 9955HX3D',  short: '9955HX3D',    gen: 'r9', cls: 'hx',   series: 'Fire Range-HX',  cores: 16, threads: 32, boost: 5.4, tdp: 55, launch: '2025', gs: 3181, gm: 19972 },
  { id: 'r9-9955hx',   brand: 'AMD', name: 'Ryzen 9 9955HX',    short: '9955HX',      gen: 'r9', cls: 'hx',   series: 'Fire Range-HX',  cores: 16, threads: 32, boost: 5.4, tdp: 55, launch: '2025', gs: 3230, gm: 19433 },
  { id: 'r9-9850hx',   brand: 'AMD', name: 'Ryzen 9 9850HX',    short: '9850HX',      gen: 'r9', cls: 'hx',   series: 'Fire Range-HX',  cores: 12, threads: 24, boost: 5.2, tdp: 45, launch: '2026', gs: 3147, gm: 18113 },
  { id: 'aimax-395',   brand: 'AMD', name: 'Ryzen AI Max+ 395', short: 'AI Max+ 395', gen: 'r9', cls: 'h',    series: 'Strix Halo',     cores: 16, threads: 32, boost: 5.1, tdp: 55, launch: '2025', gs: 2931, gm: 17599 },
  { id: 'aimax-390',   brand: 'AMD', name: 'Ryzen AI Max 390',  short: 'AI Max 390',  gen: 'r9', cls: 'h',    series: 'Strix Halo',     cores: 12, threads: 24, boost: 5.0, tdp: 55, launch: '2025', gs: 2901, gm: 17557 },
  { id: 'aimax-385',   brand: 'AMD', name: 'Ryzen AI Max 385',  short: 'AI Max 385',  gen: 'r9', cls: 'h',    series: 'Strix Halo',     cores: 8,  threads: 16, boost: 5.0, tdp: 55, launch: '2025', gs: 2945, gm: 16318 },
  { id: 'ai9-hx370',   brand: 'AMD', name: 'Ryzen AI 9 HX 370', short: 'AI 9 HX 370', gen: 'r9', cls: 'h',    series: 'Strix Point',    cores: 12, coresNote: '4 Zen 5＋8 Zen 5c', threads: 24, boost: 5.1, tdp: 28, launch: '2024', gs: 2880, gm: 14996 },
  { id: 'ai9-365',     brand: 'AMD', name: 'Ryzen AI 9 365',    short: 'AI 9 365',    gen: 'r9', cls: 'h',    series: 'Strix Point',    cores: 10, coresNote: '4 Zen 5＋6 Zen 5c', threads: 20, boost: 5.0, tdp: 28, launch: '2024', gs: 2815, gm: 14262 },
  { id: 'ai7-350',     brand: 'AMD', name: 'Ryzen AI 7 350',    short: 'AI 7 350',    gen: 'r9', cls: 'thin', series: 'Krackan Point',  cores: 8,  coresNote: '4 Zen 5＋4 Zen 5c', threads: 16, boost: 5.0, tdp: 28, launch: '2025', gs: 2853, gm: 12835 },
  { id: 'ai5-340',     brand: 'AMD', name: 'Ryzen AI 5 340',    short: 'AI 5 340',    gen: 'r9', cls: 'thin', series: 'Krackan Point',  cores: 6,  coresNote: '3 Zen 5＋3 Zen 5c', threads: 12, boost: 4.8, tdp: 28, launch: '2025', gs: 2781, gm: 10765 },

  // ---------- AMD Ryzen 8000／200 ----------
  { id: 'r9-8945hx',  brand: 'AMD', name: 'Ryzen 9 8945HX', short: '8945HX', gen: 'r8', cls: 'hx',   series: 'Dragon Range Refresh', cores: 16, threads: 32, boost: 5.4, tdp: 55, launch: '2025', gs: 2784, gm: 15473 },
  { id: 'r9-8940hx',  brand: 'AMD', name: 'Ryzen 9 8940HX', short: '8940HX', gen: 'r8', cls: 'hx',   series: 'Dragon Range Refresh', cores: 16, threads: 32, boost: 5.3, tdp: 55, launch: '2025', gs: 2825, gm: 16275 },
  { id: 'r7-8745hx',  brand: 'AMD', name: 'Ryzen 7 8745HX', short: '8745HX', gen: 'r8', cls: 'hx',   series: 'Dragon Range Refresh', cores: 8,  threads: 16, boost: 5.1, tdp: 55, launch: '2025', gs: 2777, gm: 13482 },
  { id: 'r9-8945hs',  brand: 'AMD', name: 'Ryzen 9 8945HS', short: '8945HS', gen: 'r8', cls: 'h',    series: 'Hawk Point',           cores: 8,  threads: 16, boost: 5.2, tdp: 45, launch: '2024', gs: 2641, gm: 13195 },
  { id: 'r7-8845hs',  brand: 'AMD', name: 'Ryzen 7 8845HS', short: '8845HS', gen: 'r8', cls: 'h',    series: 'Hawk Point',           cores: 8,  threads: 16, boost: 5.1, tdp: 45, launch: '2024', gs: 2630, gm: 12998 },
  { id: 'r7-260',     brand: 'AMD', name: 'Ryzen 7 260',    short: 'R7 260', gen: 'r8', cls: 'h',    series: 'Hawk Point',           cores: 8,  threads: 16, boost: 5.1, tdp: 45, launch: '2025', gs: 2668, gm: 12795 },
  { id: 'r7-8840hs',  brand: 'AMD', name: 'Ryzen 7 8840HS', short: '8840HS', gen: 'r8', cls: 'thin', series: 'Hawk Point',           cores: 8,  threads: 16, boost: 5.1, tdp: 28, launch: '2024', gs: 2552, gm: 11279 },
  { id: 'r5-8645hs',  brand: 'AMD', name: 'Ryzen 5 8645HS', short: '8645HS', gen: 'r8', cls: 'h',    series: 'Hawk Point',           cores: 6,  threads: 12, boost: 5.0, tdp: 45, launch: '2024', gs: 2570, gm: 10882 },
  { id: 'r5-240',     brand: 'AMD', name: 'Ryzen 5 240',    short: 'R5 240', gen: 'r8', cls: 'h',    series: 'Hawk Point',           cores: 6,  threads: 12, boost: 5.0, tdp: 45, launch: '2025', gs: 2582, gm: 10870 },
  { id: 'r7-8840u',   brand: 'AMD', name: 'Ryzen 7 8840U',  short: '8840U',  gen: 'r8', cls: 'thin', series: 'Hawk Point',           cores: 8,  threads: 16, boost: 5.1, tdp: 28, launch: '2024', gs: 2528, gm: 10366 },

  // ---------- AMD Ryzen 7000 ----------
  { id: 'r9-7945hx',  brand: 'AMD', name: 'Ryzen 9 7945HX', short: '7945HX', gen: 'r7', cls: 'hx',   series: 'Dragon Range',      cores: 16, threads: 32, boost: 5.4,  tdp: 55, launch: '2023', gs: 2876, gm: 16765 },
  { id: 'r9-7845hx',  brand: 'AMD', name: 'Ryzen 9 7845HX', short: '7845HX', gen: 'r7', cls: 'hx',   series: 'Dragon Range',      cores: 12, threads: 24, boost: 5.2,  tdp: 55, launch: '2023', gs: 2729, gm: 12585 },
  { id: 'r7-7745hx',  brand: 'AMD', name: 'Ryzen 7 7745HX', short: '7745HX', gen: 'r7', cls: 'hx',   series: 'Dragon Range',      cores: 8,  threads: 16, boost: 5.1,  tdp: 55, launch: '2023', gs: 2807, gm: 14825 },
  { id: 'r9-7940hs',  brand: 'AMD', name: 'Ryzen 9 7940HS', short: '7940HS', gen: 'r7', cls: 'h',    series: 'Phoenix',           cores: 8,  threads: 16, boost: 5.2,  tdp: 35, launch: '2023', gs: 2630, gm: 12249 },
  { id: 'r7-7840hs',  brand: 'AMD', name: 'Ryzen 7 7840HS', short: '7840HS', gen: 'r7', cls: 'h',    series: 'Phoenix',           cores: 8,  threads: 16, boost: 5.1,  tdp: 35, launch: '2023', gs: 2663, gm: 13065 },
  { id: 'r5-7640hs',  brand: 'AMD', name: 'Ryzen 5 7640HS', short: '7640HS', gen: 'r7', cls: 'h',    series: 'Phoenix',           cores: 6,  threads: 12, boost: 5.0,  tdp: 45, launch: '2023', gs: 2582, gm: 10789 },
  { id: 'r7-7840u',   brand: 'AMD', name: 'Ryzen 7 7840U',  short: '7840U',  gen: 'r7', cls: 'thin', series: 'Phoenix',           cores: 8,  threads: 16, boost: 5.1,  tdp: 28, launch: '2023', gs: 2394, gm: 10584 },
  { id: 'r7-7735hs',  brand: 'AMD', name: 'Ryzen 7 7735HS', short: '7735HS', gen: 'r7', cls: 'h',    series: 'Rembrandt-R（Zen 3+）', cores: 8, threads: 16, boost: 4.75, tdp: 35, launch: '2023', gs: 2098, gm: 9970 },
  { id: 'r5-7535hs',  brand: 'AMD', name: 'Ryzen 5 7535HS', short: '7535HS', gen: 'r7', cls: 'h',    series: 'Rembrandt-R（Zen 3+）', cores: 6, threads: 12, boost: 4.55, tdp: 35, launch: '2023', gs: 1988, gm: 8094 },
  { id: 'r7-7730u',   brand: 'AMD', name: 'Ryzen 7 7730U',  short: '7730U',  gen: 'r7', cls: 'thin', series: 'Barcelo-R（Zen 3）',   cores: 8, threads: 16, boost: 4.5,  tdp: 15, launch: '2023', gs: 1968, gm: 7386 },
  { id: 'r5-7530u',   brand: 'AMD', name: 'Ryzen 5 7530U',  short: '7530U',  gen: 'r7', cls: 'thin', series: 'Barcelo-R（Zen 3）',   cores: 6, threads: 12, boost: 4.5,  tdp: 15, launch: '2023', gs: 1969, gm: 6901 },
  { id: 'r5-7520u',   brand: 'AMD', name: 'Ryzen 5 7520U',  short: '7520U',  gen: 'r7', cls: 'thin', series: 'Mendocino（Zen 2）',   cores: 4, threads: 8,  boost: 4.3,  tdp: 15, launch: '2022', gs: 1374, gm: 4434 }
];
