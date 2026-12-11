/* =========================================================
   桌上型 CPU 資料（2026-12-11 整理）

   ── 效能分數 ──
   基準：TechPowerUp「AMD Ryzen 7 5800X3D 10th Anniversary」評測（2026-08，RTX 5090）
     https://www.techpowerup.com/review/amd-ryzen-7-5800x3d-10th-anniversary/24.html
     遊戲＝Relative Performance Games 1920x1080；多核心＝Relative Performance Applications
     該項最快的 CPU = 100，其他等比例換算，保留一位小數（畫面顯示整數）

   est: true（推估）＝不在基準評測裡，改從其他 TechPowerUp 評測換算：
     用兩篇都有測到、架構相近的 CPU 當橋梁，算出比例後套用。
     不同評測的顯示卡、遊戲清單不同，推估值可能有幾 % 誤差。
     - 9950X3D2：9950X3D2 評測（2026-04），橋梁 9800X3D／9850X3D（遊戲）、9950X3D（多核心）
     - 7700X3D：7700X3D 評測（2026-07），橋梁 9850X3D／9800X3D／7800X3D（遊戲）、7800X3D／9600X／7600X（多核心）
     - 14900KS：14900KS 評測（2024-03），橋梁 14900K
     - 9900X：9800X3D 評測（2024-11，RTX 4090），橋梁 9950X、9700X
     - 14600K、12400F、14100：9800X3D 評測，橋梁 14900K、14700K
     - 8500G：9800X3D 評測，橋梁 7600X
     - 9900X3D：Tom's Hardware CPU 階層表（2026-11-20），遊戲以 9950X3D／9800X3D、多核心以 9900X 為橋梁
     - Core Ultra 5 225：Tom's Hardware 階層表，遊戲以 245K／265K／285K、多核心以 245K 為橋梁
     - i5-14400：TechPowerUp 沒測 14400，改用同晶片、時脈只差 0.1 GHz 的 13400F 實測（9800X3D 評測）換算
     - Ryzen 5 7500F：改用同架構、時脈只差 0.1 GHz 的 Ryzen 5 7600 實測（9800X3D 評測）換算，再扣 2%

   variants：效能相同、只差在有沒有內建顯示的版本（F／KF 沒有內顯）

   較舊的型號（2018～2023 年，例如 13 代、12 代、11 代、Ryzen 7000／5000／3000／2000）：
     大多來自 9800X3D 評測（2024-11），依架構族群用同族共同 CPU 的比例換算：
     遊戲 Intel ×0.925、Zen 4 ×0.934、Zen 4 X3D ×0.945、Zen 3／Zen 2 ×0.926
     多核心 Intel ×0.720、Zen 4 ×0.733、Zen 3／Zen 2 ×0.758
     7950X、7700X、5800X、3800X 在基準評測裡有實測，直接採用。

   ── 價格 ──
   原價屋 CPU 報價（2026-12-11），新台幣。price: null ＝ 原價屋目前沒有報價。

   ── 沒有收錄的型號 ──
   TechPowerUp 和 Tom's Hardware 都找不到可靠數據的型號先不收錄：
   Ryzen 5 8600G、8400F、8700G、9600、i7-14700（非 K）。

   更新資料時：
   1. 找最新一篇 TechPowerUp CPU 評測的 Performance Summary 頁，重新換算 game / multi
   2. 到原價屋更新 price，並改 DATA_UPDATED
   ========================================================= */

var DATA_UPDATED = '2026-12-11';
var DATA_IS_SAMPLE = false;

var SOURCES = [
  { label: 'TechPowerUp：Ryzen 7 5800X3D 10th Anniversary 評測（2026-08，基準）', url: 'https://www.techpowerup.com/review/amd-ryzen-7-5800x3d-10th-anniversary/24.html' },
  { label: 'TechPowerUp：Ryzen 7 7700X3D 評測（2026-07）', url: 'https://www.techpowerup.com/review/amd-ryzen-7-7700x3d/' },
  { label: 'TechPowerUp：Ryzen 9 9950X3D2 Dual Edition 評測（2026-04）', url: 'https://www.techpowerup.com/review/amd-ryzen-9-9950x3d2-dual-edition/' },
  { label: 'TechPowerUp：Ryzen 7 9800X3D 評測（2024-11）', url: 'https://www.techpowerup.com/review/amd-ryzen-7-9800x3d/' },
  { label: 'TechPowerUp：Core i9-14900KS 評測（2024-03）', url: 'https://www.techpowerup.com/review/intel-core-i9-14900ks/' },
  { label: "Tom's Hardware：CPU Benchmarks Hierarchy（2026-11-20）", url: 'https://www.tomshardware.com/reviews/cpu-hierarchy,4312.html' },
  { label: '原價屋 CPU 報價（2026-12-11）', url: 'https://www.coolpc.com.tw/evaluate.php' }
];

var CPUS = [
  // ---------- AMD AM5 ----------
  { id: 'r9-9950x3d2', brand: 'AMD', name: 'Ryzen 9 9950X3D2', socket: 'AM5', mem: 'DDR5', cores: 16, threads: 32, boost: 5.6, tdp: 200, igpu: true, launch: '2026-04', price: 31450, game: 98.5, multi: 100.0, est: true },
  { id: 'r9-9950x3d',  brand: 'AMD', name: 'Ryzen 9 9950X3D',  socket: 'AM5', mem: 'DDR5', cores: 16, threads: 32, boost: 5.7, tdp: 170, igpu: true, launch: '2025-03', price: 23950, game: 94.7, multi: 97.6 },
  { id: 'r9-9950x',    brand: 'AMD', name: 'Ryzen 9 9950X',    socket: 'AM5', mem: 'DDR5', cores: 16, threads: 32, boost: 5.7, tdp: 170, igpu: true, launch: '2024-08', price: 20350, game: 86.0, multi: 94.4 },
  { id: 'r9-9900x3d',  brand: 'AMD', name: 'Ryzen 9 9900X3D',  socket: 'AM5', mem: 'DDR5', cores: 12, threads: 24, boost: 5.5, tdp: 120, igpu: true, launch: '2025-03', price: 20450, game: 87.3, multi: 83.9, est: true },
  { id: 'r9-9900x',    brand: 'AMD', name: 'Ryzen 9 9900X',    socket: 'AM5', mem: 'DDR5', cores: 12, threads: 24, boost: 5.6, tdp: 120, igpu: true, launch: '2024-08', price: 14450, game: 84.7, multi: 83.5, est: true },
  { id: 'r7-9850x3d',  brand: 'AMD', name: 'Ryzen 7 9850X3D',  socket: 'AM5', mem: 'DDR5', cores: 8,  threads: 16, boost: 5.6, tdp: 120, igpu: true, launch: '2026-01', price: 17050, game: 100.0, multi: 78.1 },
  { id: 'r7-9800x3d',  brand: 'AMD', name: 'Ryzen 7 9800X3D',  socket: 'AM5', mem: 'DDR5', cores: 8,  threads: 16, boost: 5.2, tdp: 120, igpu: true, launch: '2024-11', price: 15000, game: 98.9, multi: 76.4 },
  { id: 'r7-9700x',    brand: 'AMD', name: 'Ryzen 7 9700X',    socket: 'AM5', mem: 'DDR5', cores: 8,  threads: 16, boost: 5.5, tdp: 65,  igpu: true, launch: '2024-08', price: 11550, game: 84.8, multi: 69.3 },
  { id: 'r5-9600x',    brand: 'AMD', name: 'Ryzen 5 9600X',    socket: 'AM5', mem: 'DDR5', cores: 6,  threads: 12, boost: 5.4, tdp: 65,  igpu: true, launch: '2024-08', price: 8150,  game: 81.9, multi: 61.7 },
  { id: 'r7-7800x3d',  brand: 'AMD', name: 'Ryzen 7 7800X3D',  socket: 'AM5', mem: 'DDR5', cores: 8,  threads: 16, boost: 5.0, tdp: 120, igpu: true, launch: '2023-04', price: 10290, priceNote: '散裝（Tray）', game: 90.6, multi: 63.4 },
  { id: 'r7-7700x3d',  brand: 'AMD', name: 'Ryzen 7 7700X3D',  socket: 'AM5', mem: 'DDR5', cores: 8,  threads: 16, boost: 4.5, tdp: 120, igpu: true, launch: '2026-07', price: null,  game: 87.8, multi: 59.4, est: true },
  { id: 'r7-7700',     brand: 'AMD', name: 'Ryzen 7 7700',     socket: 'AM5', mem: 'DDR5', cores: 8,  threads: 16, boost: 5.3, tdp: 65,  igpu: true, launch: '2023-01', price: 7290,  priceNote: 'MPK（含風扇）', game: 80.7, multi: 63.7 },
  { id: 'r5-7600x',    brand: 'AMD', name: 'Ryzen 5 7600X',    socket: 'AM5', mem: 'DDR5', cores: 6,  threads: 12, boost: 5.3, tdp: 105, igpu: true, launch: '2022-09', price: null,  game: 78.8, multi: 56.0 },
  { id: 'r5-7500f',    brand: 'AMD', name: 'Ryzen 5 7500F',    socket: 'AM5', mem: 'DDR5', cores: 6,  threads: 12, boost: 5.0, tdp: 65,  igpu: false, launch: '2023-07', price: 4890,  priceNote: 'MPK（含風扇）', game: 76.1, multi: 52.4, est: true },
  { id: 'r5-8500g',    brand: 'AMD', name: 'Ryzen 5 8500G',    socket: 'AM5', mem: 'DDR5', cores: 6, coresNote: '2 Zen 4＋4 Zen 4c', threads: 12, boost: 5.0, tdp: 65, igpu: true, launch: '2024-01', price: null, game: 63.2, multi: 44.0, est: true },

  // ---------- AMD AM4 ----------
  { id: 'r7-5800x3d',  brand: 'AMD', name: 'Ryzen 7 5800X3D',  socket: 'AM4', mem: 'DDR4', cores: 8,  threads: 16, boost: 4.5, tdp: 105, igpu: false, launch: '2022-04', price: 11790, priceNote: '十週年紀念版', game: 81.6, multi: 51.7 },
  { id: 'r5-5600',     brand: 'AMD', name: 'Ryzen 5 5600',     socket: 'AM4', mem: 'DDR4', cores: 6,  threads: 12, boost: 4.4, tdp: 65,  igpu: false, launch: '2022-04', price: null,  game: 64.0, multi: 43.0 },

  // ---------- Intel LGA1851 ----------
  { id: 'u9-285k',     brand: 'Intel', name: 'Core Ultra 9 285K',      socket: 'LGA1851', mem: 'DDR5', cores: 24, coresNote: '8P+16E', threads: 24, boost: 5.7, tdp: 125, igpu: true, launch: '2024-10', price: 21500, game: 85.1, multi: 91.8, variants: '285KF' },
  { id: 'u7-270kplus', brand: 'Intel', name: 'Core Ultra 7 270K Plus', socket: 'LGA1851', mem: 'DDR5', cores: 24, coresNote: '8P+16E', threads: 24, boost: 5.5, tdp: 125, igpu: true, launch: '2026-03', price: 11500, game: 85.9, multi: 92.9 },
  { id: 'u7-265k',     brand: 'Intel', name: 'Core Ultra 7 265K',      socket: 'LGA1851', mem: 'DDR5', cores: 20, coresNote: '8P+12E', threads: 20, boost: 5.5, tdp: 125, igpu: true, launch: '2024-10', price: null,  game: 83.0, multi: 84.7, variants: '265KF' },
  { id: 'u5-250kplus', brand: 'Intel', name: 'Core Ultra 5 250K Plus', socket: 'LGA1851', mem: 'DDR5', cores: 18, coresNote: '6P+12E', threads: 18, boost: 5.3, tdp: 125, igpu: true, launch: '2026-03', price: 7150,  game: 83.6, multi: 80.2, variants: '250KF Plus' },
  { id: 'u5-225',      brand: 'Intel', name: 'Core Ultra 5 225',       socket: 'LGA1851', mem: 'DDR5', cores: 10, coresNote: '6P+4E',  threads: 10, boost: 4.9, tdp: 65,  igpu: true, launch: '2025-01', price: 5600,  priceNote: '225F 為 NT$4,580', game: 73.9, multi: 48.3, est: true, variants: '225F' },
  { id: 'u5-245k',     brand: 'Intel', name: 'Core Ultra 5 245K',      socket: 'LGA1851', mem: 'DDR5', cores: 14, coresNote: '6P+8E',  threads: 14, boost: 5.2, tdp: 125, igpu: true, launch: '2024-10', price: null,  game: 79.3, multi: 70.6, variants: '245KF' },

  // ---------- Intel LGA1700 ----------
  { id: 'i9-14900ks', brand: 'Intel', name: 'Core i9-14900KS', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 24, coresNote: '8P+16E', threads: 32, boost: 6.2, tdp: 150, igpu: true,  launch: '2024-03', price: null, game: 86.8, multi: 87.7, est: true },
  { id: 'i9-14900k',  brand: 'Intel', name: 'Core i9-14900K',  socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 24, coresNote: '8P+16E', threads: 32, boost: 6.0, tdp: 125, igpu: true,  launch: '2023-10', price: null, game: 85.8, multi: 85.2, variants: '14900KF' },
  { id: 'i7-14700k',  brand: 'Intel', name: 'Core i7-14700K',  socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 20, coresNote: '8P+12E', threads: 28, boost: 5.6, tdp: 125, igpu: true,  launch: '2023-10', price: null, game: 84.2, multi: 80.0, variants: '14700KF' },
  { id: 'i5-14600k',  brand: 'Intel', name: 'Core i5-14600K',  socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 14, coresNote: '6P+8E',  threads: 20, boost: 5.3, tdp: 125, igpu: true,  launch: '2023-10', price: null, game: 80.6, multi: 67.2, est: true, variants: '14600KF' },
  { id: 'i5-14400',   brand: 'Intel', name: 'Core i5-14400',   socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 10, coresNote: '6P+4E',  threads: 16, boost: 4.7, tdp: 65,  igpu: true,  launch: '2024-01', price: 6350, game: 68.7, multi: 48.7, est: true, variants: '14400F' },
  { id: 'i5-12400',   brand: 'Intel', name: 'Core i5-12400',   socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 6,  threads: 12, boost: 4.4, tdp: 65,  igpu: true,  launch: '2022-01', price: 5800, game: 67.2, multi: 42.0, est: true, variants: '12400F' },
  { id: 'i3-14100',   brand: 'Intel', name: 'Core i3-14100',   socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 4,  threads: 8,  boost: 4.7, tdp: 60,  igpu: true,  launch: '2024-01', price: 4150, game: 63.3, multi: 35.8, est: true, variants: '14100F' },

  // ---------- 較舊的型號（2018～2023） ----------
  { id: 'r9-7950x3d', brand: 'AMD', name: 'Ryzen 9 7950X3D', socket: 'AM5', mem: 'DDR5', cores: 16, threads: 32, boost: 5.7, tdp: 120, igpu: true, launch: '2023-02', price: null, game: 86.7, multi: 85.2, est: true },
  { id: 'i9-13900k', brand: 'Intel', name: 'Core i9-13900K', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 24, coresNote: '8P+16E', threads: 32, boost: 5.8, tdp: 125, igpu: true, launch: '2022-10', price: null, game: 85.4, multi: 84.0, est: true, variants: '13900KF' },
  { id: 'i7-13700k', brand: 'Intel', name: 'Core i7-13700K', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 16, coresNote: '8P+8E', threads: 24, boost: 5.4, tdp: 125, igpu: true, launch: '2022-10', price: null, game: 83.5, multi: 74.6, est: true, variants: '13700KF' },
  { id: 'r9-7950x', brand: 'AMD', name: 'Ryzen 9 7950X', socket: 'AM5', mem: 'DDR5', cores: 16, threads: 32, boost: 5.7, tdp: 170, igpu: true, launch: '2022-09', price: null, game: 82.1, multi: 87.3 },
  { id: 'r9-7900x', brand: 'AMD', name: 'Ryzen 9 7900X', socket: 'AM5', mem: 'DDR5', cores: 12, threads: 24, boost: 5.6, tdp: 170, igpu: true, launch: '2022-09', price: null, game: 81.2, multi: 78.5, est: true },
  { id: 'r7-7700x', brand: 'AMD', name: 'Ryzen 7 7700X', socket: 'AM5', mem: 'DDR5', cores: 8, threads: 16, boost: 5.4, tdp: 105, igpu: true, launch: '2022-09', price: null, game: 81.1, multi: 66.2 },
  { id: 'r9-7900', brand: 'AMD', name: 'Ryzen 9 7900', socket: 'AM5', mem: 'DDR5', cores: 12, threads: 24, boost: 5.4, tdp: 65, igpu: true, launch: '2023-01', price: null, game: 79.4, multi: 72.2, est: true },
  { id: 'i5-13600k', brand: 'Intel', name: 'Core i5-13600K', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 14, coresNote: '6P+8E', threads: 20, boost: 5.1, tdp: 125, igpu: true, launch: '2022-10', price: null, game: 78.9, multi: 64.4, est: true, variants: '13600KF' },
  { id: 'r5-7600', brand: 'AMD', name: 'Ryzen 5 7600', socket: 'AM5', mem: 'DDR5', cores: 6, threads: 12, boost: 5.1, tdp: 65, igpu: true, launch: '2023-01', price: null, game: 78.5, multi: 54.2, est: true },
  { id: 'i9-12900k', brand: 'Intel', name: 'Core i9-12900K', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 16, coresNote: '8P+8E', threads: 24, boost: 5.2, tdp: 125, igpu: true, launch: '2021-11', price: null, game: 78.4, multi: 68.8, est: true, variants: '12900KF' },
  { id: 'i7-12700k', brand: 'Intel', name: 'Core i7-12700K', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 12, coresNote: '8P+4E', threads: 20, boost: 5.0, tdp: 125, igpu: true, launch: '2021-11', price: null, game: 76.6, multi: 62.4, est: true, variants: '12700KF' },
  { id: 'r9-5950x', brand: 'AMD', name: 'Ryzen 9 5950X', socket: 'AM4', mem: 'DDR4', cores: 16, threads: 32, boost: 4.9, tdp: 105, igpu: false, launch: '2020-11', price: null, game: 72.4, multi: 67.7, est: true },
  { id: 'i5-12600k', brand: 'Intel', name: 'Core i5-12600K', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 10, coresNote: '6P+4E', threads: 16, boost: 4.9, tdp: 125, igpu: true, launch: '2021-11', price: null, game: 72.1, multi: 54.1, est: true, variants: '12600KF' },
  { id: 'r9-5900x', brand: 'AMD', name: 'Ryzen 9 5900X', socket: 'AM4', mem: 'DDR4', cores: 12, threads: 24, boost: 4.8, tdp: 105, igpu: false, launch: '2020-11', price: null, game: 71.1, multi: 62.2, est: true },
  { id: 'i5-13400f', brand: 'Intel', name: 'Core i5-13400F', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 10, coresNote: '6P+4E', threads: 16, boost: 4.6, tdp: 65, igpu: false, launch: '2023-01', price: null, game: 68.7, multi: 48.7, est: true },
  { id: 'i9-11900k', brand: 'Intel', name: 'Core i9-11900K', socket: 'LGA1200', mem: 'DDR4', cores: 8, threads: 16, boost: 5.3, tdp: 125, igpu: true, launch: '2021-03', price: null, game: 68.2, multi: 49.6, est: true, variants: '11900KF' },
  { id: 'r7-5800x', brand: 'AMD', name: 'Ryzen 7 5800X', socket: 'AM4', mem: 'DDR4', cores: 8, threads: 16, boost: 4.7, tdp: 105, igpu: false, launch: '2020-11', price: null, game: 68.0, multi: 51.7 },
  { id: 'i7-11700kf', brand: 'Intel', name: 'Core i7-11700KF', socket: 'LGA1200', mem: 'DDR4', cores: 8, threads: 16, boost: 5.0, tdp: 125, igpu: false, launch: '2021-03', price: null, game: 67.1, multi: 47.2, est: true },
  { id: 'r7-5700x', brand: 'AMD', name: 'Ryzen 7 5700X', socket: 'AM4', mem: 'DDR4', cores: 8, threads: 16, boost: 4.6, tdp: 65, igpu: false, launch: '2022-04', price: null, game: 66.8, multi: 49.2, est: true },
  { id: 'r5-5600x', brand: 'AMD', name: 'Ryzen 5 5600X', socket: 'AM4', mem: 'DDR4', cores: 6, threads: 12, boost: 4.6, tdp: 65, igpu: false, launch: '2020-11', price: 4890, priceNote: 'MPK（含風扇）', game: 66.8, multi: 44.0, est: true },
  { id: 'i5-11600k', brand: 'Intel', name: 'Core i5-11600K', socket: 'LGA1200', mem: 'DDR4', cores: 6, threads: 12, boost: 4.9, tdp: 125, igpu: true, launch: '2021-03', price: null, game: 64.3, multi: 41.4, est: true, variants: '11600KF' },
  { id: 'r7-5700g', brand: 'AMD', name: 'Ryzen 7 5700G', socket: 'AM4', mem: 'DDR4', cores: 8, threads: 16, boost: 4.6, tdp: 65, igpu: true, launch: '2021-08', price: null, game: 59.9, multi: 47.4, est: true },
  { id: 'i3-12100f', brand: 'Intel', name: 'Core i3-12100F', socket: 'LGA1700', mem: 'DDR4 / DDR5', cores: 4, threads: 8, boost: 4.3, tdp: 58, igpu: false, launch: '2022-01', price: null, game: 59.9, multi: 32.4, est: true },
  { id: 'r9-3900x', brand: 'AMD', name: 'Ryzen 9 3900X', socket: 'AM4', mem: 'DDR4', cores: 12, threads: 24, boost: 4.6, tdp: 105, igpu: false, launch: '2019-07', price: null, game: 57.9, multi: 51.5, est: true },
  { id: 'r7-3700x', brand: 'AMD', name: 'Ryzen 7 3700X', socket: 'AM4', mem: 'DDR4', cores: 8, threads: 16, boost: 4.4, tdp: 65, igpu: false, launch: '2019-07', price: null, game: 56.5, multi: 42.5, est: true },
  { id: 'r7-3800x', brand: 'AMD', name: 'Ryzen 7 3800X', socket: 'AM4', mem: 'DDR4', cores: 8, threads: 16, boost: 4.5, tdp: 105, igpu: false, launch: '2019-07', price: null, game: 56.3, multi: 43.6 },
  { id: 'i5-11400f', brand: 'Intel', name: 'Core i5-11400F', socket: 'LGA1200', mem: 'DDR4', cores: 6, threads: 12, boost: 4.4, tdp: 65, igpu: false, launch: '2021-03', price: null, game: 53.8, multi: 32.1, est: true },
  { id: 'r5-3600', brand: 'AMD', name: 'Ryzen 5 3600', socket: 'AM4', mem: 'DDR4', cores: 6, threads: 12, boost: 4.2, tdp: 65, igpu: false, launch: '2019-07', price: null, game: 53.2, multi: 35.9, est: true },
  { id: 'r3-3300x', brand: 'AMD', name: 'Ryzen 3 3300X', socket: 'AM4', mem: 'DDR4', cores: 4, threads: 8, boost: 4.3, tdp: 65, igpu: false, launch: '2020-05', price: null, game: 51.0, multi: 29.0, est: true },
  { id: 'r7-2700x', brand: 'AMD', name: 'Ryzen 7 2700X', socket: 'AM4', mem: 'DDR4', cores: 8, threads: 16, boost: 4.3, tdp: 105, igpu: false, launch: '2018-04', price: null, game: 41.9, multi: 33.0, est: true }
];
