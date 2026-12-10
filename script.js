/* =========================================================
   1. 集中式資料源（新增或修改遊戲只改這裡）
========================================================= */

// S-F 六階說明定義（tierlist.html 懸停／手機點擊顯示）
const tierDefinitions = {
  S: "完全戳中我",
  A: "整體好玩，值得入手。",
  B: "還不錯等特價或對電波再買。",
  C: "中規中矩可圈可點",
  D: "小浪費錢，偏憨",
  F: "純純電子垃圾快逃"
};

// 2026 已玩遊戲清單（同步渲染 index.html、game.html、tierlist.html）
const playedGames = [
{
    id: "re7",
    title: "Resident Evil 7",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418370/library_600x900.jpg",
    tier: "A",
    verdict: "recommended", // recommended(綠) | mixed(灰) | avoid(紅)
    verdictLabel: "推薦",
    playtime: "8.9 小時",
    priceValue: "可以等特價",
    contentVolume: "一堆DLC",
    pros: [
      "RE系列多第三人稱，個人偏愛第一人稱的RE7",
      "壓迫感超讚，某些場景畫面讓人印象深刻",
      "難度適中，我這種憨憨也能玩完"
    ],
    cons: [
      "一刷各種繞路迷路",
      "選錯劇情結局會很幹",
    ],
    tags: ["#恐怖", "#劇情", "#單人"],
    steamUrl: "https://store.steampowered.com/app/418370/"
  },
  {
    id: "dbd",
    title: "Dead by Daylight",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/381210/library_600x900.jpg",
    tier: "B",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "800 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/381210/"
  },
  {
    id: "wardogs",
    title: "WARDOGS",
    cover: "https://cdn2.steamgriddb.com/thumb/e987fe638a25ab4a4b12fc6075db6372.jpg",
    tier: "C",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "21.8 小時",
    priceValue: "適中",
    contentVolume: "多但肝",
    pros: ["和朋友多人玩挺有趣的",
      "內容豐富，寬度和深度都不錯"
    ],
    cons: ["太肝，每月刷新",
      "某些職業太坐牢",
      "外掛小多，亞服毀滅，有鎖ping不能去其他服避難",
      "官方不太理玩家意見"
    ],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/1867240/WARDOGS/"
  },
  {
    id: "far-far-west",
    title: "Far Far West",
    cover: "https://cdn2.steamgriddb.com/thumb/1ee9375a181aeefa2e25d816a4562371.jpg",
    tier: "B",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "21 小時",
    priceValue: "小特價可買",
    contentVolume: "多",
    pros: ["定期大更新",
      "內容豐富，很多彩蛋和細節",
      "操作手感好"
    ],
    cons: ["小肝，但還能接受",
      "在做的事大同小異",
      "需要最高配置朋友"
    ],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3124540/Far_Far_West/"
  },
  {
    id: "afterlight-the-apartment",
    title: "AFTERLIGHT: The Apartment",
    cover: "https://shared.steamstatic.com/store_item_assets/steam/apps/4986740/90e99dbd7dc7eef96dc1c99c13a88ec2f133a865/library_capsule_2x.jpg?t=1787583997",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "1.1 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/4986740/AFTERLIGHT_The_Apartment/"
  },
  {
    id: "chained-together",
    title: "Chained Together",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2567870/library_600x900.jpg",
    tier: "B",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "9.2 小時",
    priceValue: "",
    contentVolume: "",
    pros: ["剛玩很有趣很新鮮",
      "內容多"
    ],
    cons: ["需要最高配置朋友",
      "挫折感小重",
      "越玩越無聊"
    ],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2567870/Chained_Together/"
  },
  {
    id: "rhythm-doctor",
    title: "Rhythm Doctor",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/774181/library_600x900.jpg",
    tier: "A",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "8.4 小時",
    priceValue: "小特價可買",
    contentVolume: "多且沒壓力",
    pros: ["沒玩過音遊也能玩",
      "治好我的電子陽痿",
      "有趣的玩法好聽的音樂"
    ],
    cons: ["剛玩難度小高"],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/774181/Rhythm_Doctor/"
  },
  {
    id: "photomaly",
    title: "Photomaly",
    cover: "https://cdn2.steamgriddb.com/thumb/3c41bdbaa12276323f718833600e88af.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "2 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/4286120/Photomaly/"
  },
  {
    id: "september-7th",
    title: "September 7th",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2249160/library_600x900.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "1 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2249160/September_7th/"
  },
  {
    id: "happy-wheels",
    title: "Happy Wheels",
    cover: "https://cdn2.steamgriddb.com/thumb/a9bd9c0b408807b73409246cd272a4d2.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "2.6 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/4705510/Happy_Wheels/"
  },
  {
    id: "dark-and-darker",
    title: "Dark and Darker",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2016590/library_600x900.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "11 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2016590/"
  },
  {
    id: "halloween-the-game",
    title: "Halloween: The Game",
    cover: "https://cdn2.steamgriddb.com/thumb/95213e36b79f4b3ac1bdb90434fdb600.jpg",
    tier: "",
    verdict: "avoid",
    verdictLabel: "非常不推薦",
    playtime: "34.2 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3219630/Halloween_The_Game/"
  },
  {
    id: "nmrih2",
    title: "No More Room in Hell II",
    cover: "https://cdn2.steamgriddb.com/thumb/92b9fe5c8ce2331f5e5a0ffd7f747b69.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "14.3 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/224260/No_More_Room_in_Hell/"
  },
  {
    id: "dread-flats",
    title: "凶寓 (Dread Flats)",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3114900/library_600x900.jpg",
    tier: "",
    verdict: "avoid",
    verdictLabel: "不推薦",
    playtime: "2.9 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3114900/Dread_Flats/"
  },
  {
    id: "hariti",
    title: "鬼子母 (Hariti)",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4018740/33039aac8f79847143cf85fda094e7263f066de3/header.jpg?t=1786496319",
    tier: "",
    verdict: "avoid",
    verdictLabel: "不推薦",
    playtime: "1.4 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/4018740/Hariti/"
  },
  {
    id: "jsp3",
    title: "日本事故物件監視協会3 (JSP3)",
    cover: "https://cdn2.steamgriddb.com/thumb/745092f31b956f475986b0cfc903ad80.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "2.3 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/4611990/%E6%97%A5%E6%9C%AC%E4%BA%8B%E6%95%85%E7%89%A9%E4%BB%B6%E7%9B%A3%E8%A6%96%E5%8D%94%E4%BC%9A3_Japan_Stigmatized_Property/"
  },
  {
    id: "7dtd",
    title: "7 Days to Die",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/251570/library_600x900.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "16.6 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/251570/7_Days_to_Die/"
  },
  {
    id: "re4",
    title: "Resident Evil 4",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "21.4 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2050650/Resident_Evil_4/"
  },
  {
    id: "meccha-chameleon",
    title: "MECCHA CHAMELEON",
    cover: "https://cdn2.steamgriddb.com/thumb/a439e47f2121ca4c6b94d5f21fe7ced5.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "3.4 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/4704690/MECCHA_CHAMELEON/"
  },
  {
    id: "backrooms-escape-together",
    title: "Backrooms: Escape Together",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2141730/library_600x900.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "4 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2141730/"
  },
  {
    id: "tlou1",
    title: "The Last of Us Part I",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1888930/library_600x900.jpg",
    tier: "B",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "16.4 小時",
    priceValue: "可以等特價",
    contentVolume: "主線約16–20小，劇情不錯",
    pros: [
      "劇情世界觀畫面頂級",
    ],
    cons: [
      "操作性２代大於１代",
    ],
    tags: ["#劇情", "#恐怖", "#單人"],
    steamUrl: "https://store.steampowered.com/app/1888930/"
  },
  {
    id: "tlou2",
    title: "The Last of Us Part II Remastered",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2531310/library_600x900.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "24.9 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2531310/The_Last_of_Us_Part_II_Remastered/"
  },
  {
    id: "no-im-not-a-human",
    title: "No, I'm not a Human",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3180070/library_600x900.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "5.5 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3180070/No_Im_not_a_Human/"
  },
  {
    id: "hellmart",
    title: "HELLMART",
    cover: "https://cdn2.steamgriddb.com/thumb/45a6664492064999848bfd0e1fd8fb76.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "6.1 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3762550/HELLMART/"
  },
  {
    id: "arc-raiders",
    title: "ARC Raiders",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1808500/library_600x900.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "600 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/1808500/ARC_Raiders/"
  },
  {
    id: "qd",
    title: "Queen's Domain",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1799840/library_600x900.jpg",
    tier: "S",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "16 小時",
    priceValue: "等特價 150 元內可考慮",
    contentVolume: "約 6–10 小時，偏短篇體驗",
    pros: [
      "像素畫風與配樂非常有特色",
      "前期謎題設計有驚喜感"
    ],
    cons: [
      "中段重複跑圖略顯枯燥",
      "結局收尾太倉促，留下不少問號"
    ],
    tags: ["#像素", "#小品"],
    steamUrl: "https://store.steampowered.com/app/1799840/"
  },
  {
    id: "outlast",
    title: "Outlast",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/238320/library_600x900.jpg",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "6.4 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: ["#恐怖", "#生存", "#單人"],
    steamUrl: "https://store.steampowered.com/app/238320/Outlast/"
  },
  {
    id: "the-outlast-trials",
    title: "The Outlast Trials",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1304930/b511ed32e00d90a15e6d1bf7861fe88f0cdde5db/library_capsule.jpg",
    tier: "",
    verdict: "avoid",
    verdictLabel: "不推薦",
    playtime: "4.7 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: ["#恐怖", "#合作", "#多人"],
    steamUrl: "https://store.steampowered.com/app/1304930/The_Outlast_Trials/"
  },
  {
    id: "loan-shark",
    title: "Loan Shark",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3751730/46e2e9c3e0c73fe370e5ccd48654e1685c937470/library_600x900.jpg",
    tier: "",
    verdict: "avoid",
    verdictLabel: "不推薦",
    playtime: "1.5 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: ["#恐怖", "#獨立遊戲", "#單人"],
    steamUrl: "https://store.steampowered.com/app/3751730/Loan_Shark/"
  },
  {
    id: "pineville-night-stalker",
    title: "Tales Beyond The Tomb - Pineville Night Stalker",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3288180/e4e3d653ebdef7356df60de7d0c148f5930a3194/library_capsule.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "1.6 小時",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: ["#恐怖", "#獨立遊戲", "#單人"],
    steamUrl: "https://store.steampowered.com/app/3288180/Tales_Beyond_The_Tomb_Pineville_Night_Stalker/"
  },{
    id: "texas-chain-saw-massacre",
    title: "The Texas Chain Saw Massacre",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1433140/library_600x900.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: ["#恐怖", "#生存", "#多人"],
    steamUrl: "https://store.steampowered.com/app/1433140/The_Texas_Chain_Saw_Massacre/"
  },
  {
    id: "worst-class",
    title: "我帶過的最差一屆",
    cover: "https://shared.steamstatic.com/store_item_assets/steam/apps/5175310/d41ab56a78628d770e558e9debd092e660308282/library_capsule_2x.jpg?t=1794273416",
    tier: "",
    verdict: "recommended",
    verdictLabel: "推薦",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/5175310/" 
  },
  {
    id: "nuclear-survival",
    title: "MISERY核處逢生",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2119830/library_600x900.jpg",
    tier: "",
    verdict: "mixed",
    verdictLabel: "普通",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2119830/"
  }
];

// 未來會玩的遊戲清單（渲染 future.html）
// statusTag 固定四選一：#尚未發售 | #demo | #補坑 | #觀眾送了必玩
const futureGames = [
  {
    id: "quantum-break",
    title: "Quantum Break",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/474960/library_600x900.jpg",
    statusTag: "#麻吉送的",
    styleTags: ["#動作", "#劇情", "#單人"],
    steamUrl: "https://store.steampowered.com/app/474960/Quantum_Break/"
  },
  {
    id: "dark-souls-3",
    title: "DARK SOULS™ III",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/374320/library_600x900.jpg",
    statusTag: "#麻吉送的",
    styleTags: ["#動作", "#RPG", "#單人"],
    steamUrl: "https://store.steampowered.com/app/374320/DARK_SOULS_III/"
  },
  {
    id: "deep-rock-galactic",
    title: "Deep Rock Galactic",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/548430/library_600x900.jpg",
    statusTag: "#麻吉送的",
    styleTags: ["#射擊", "#合作", "#多人"],
    steamUrl: "https://store.steampowered.com/app/548430/Deep_Rock_Galactic/"
  },
  {
    id: "re8",
    title: "Resident Evil Village",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/library_600x900.jpg",
    statusTag: "#補坑",
    styleTags: ["#恐怖", "#劇情", "#單人"],
    steamUrl: "https://store.steampowered.com/app/1196590/Resident_Evil_Village/"
  },
  {
    id: "resident-evil-requiem",
    title: "Resident Evil Requiem",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/ed3b2cae7d15f598f41006f5f1e605ec5517b5e4/library_capsule.jpg",
    statusTag: "#補坑",
    styleTags: ["#恐怖", "#劇情", "#單人"],
    steamUrl: "https://store.steampowered.com/app/3764200/Resident_Evil_Requiem/"
  },
  {
    id: "big-walk",
    title: "Big Walk",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1478500/5ce4747b1a7c3f3431fefd16976ce4316ac3615e/library_capsule.jpg",
    statusTag: "#補坑",
    styleTags: ["#合作", "#解謎", "#多人"],
    steamUrl: "https://store.steampowered.com/app/1478500/Big_Walk/"
  }
];

/* =========================================================
   2. 工具函式（安全轉義與 2:3 像素防破圖海報）
========================================================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 當 ./images/ 內尚未放入真實圖片時，自動生成 2:3 像素藍示範封面
function createFallbackPoster(title) {
  const safeTitle = escapeHtml(title).slice(0, 22);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
      <rect width="300" height="450" fill="#151E38"/>
      <rect x="12" y="12" width="276" height="426" fill="none" stroke="#38BDF8" stroke-width="4"/>
      <rect x="24" y="24" width="252" height="402" fill="none" stroke="#2A3B66" stroke-width="2" stroke-dasharray="8 6"/>
      <text x="150" y="185" fill="#38BDF8" font-family="monospace" font-size="16" font-weight="bold" text-anchor="middle">2:3 POSTER</text>
      <text x="150" y="230" fill="#F1F5F9" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">${safeTitle}</text>
      <text x="150" y="275" fill="#94A3B8" font-family="monospace" font-size="12" text-anchor="middle">2026 GAME LOG</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function attachPosterFallbacks(root) {
  const imgs = root.querySelectorAll("img[data-fallback-title]");
  imgs.forEach((img) => {
    img.addEventListener("error", function handleError() {
      this.removeEventListener("error", handleError);
      this.src = createFallbackPoster(this.dataset.fallbackTitle || "GAME");
    });
  });
}

function getAllUniqueTags(games) {
  const tagSet = new Set();
  games.forEach((game) => {
    (game.tags || []).forEach((tag) => tagSet.add(tag));
  });
  return Array.from(tagSet);
}

function getStatusClass(statusTag) {
  const map = {
    "#尚未發售": "status-unreleased",
    "#demo": "status-demo",
    "#補坑": "status-backlog",
    "#觀眾送了必玩": "status-gifted"
  };
  return map[statusTag] || "status-demo";
}

/* =========================================================
   3. 全站共用互動（手機漢堡選單＋返回頂部）
========================================================= */
function initMobileNav() {
  const toggleBtn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", window.scrollY > 360);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =========================================================
   4. 首頁渲染 (index.html)
========================================================= */
function initIndexPage() {
  const grid = document.getElementById("poster-grid");
  const filterBar = document.getElementById("index-tag-filters");
  const statsBox = document.getElementById("hero-stats");
  if (!grid || !filterBar) return;

  // 統計年度款數與總時數
  if (statsBox) {
    const totalHours = playedGames.reduce((sum, g) => sum + (parseFloat(g.playtime) || 0), 0);
    statsBox.innerHTML = `
      <div class="stat-chip">已收錄遊戲：<strong>${playedGames.length}</strong> 款</div>
      <div class="stat-chip">累計遊玩時數：<strong>${totalHours}</strong> 小時</div>
    `;
  }

  let activeTag = "全部";
  const allTags = ["全部", ...getAllUniqueTags(playedGames)];

  function renderFilterButtons() {
    filterBar.innerHTML = allTags
      .map(
        (tag) => `
        <button type="button" class="tag-btn ${tag === activeTag ? "is-active" : ""}" data-tag="${escapeHtml(tag)}">
          ${escapeHtml(tag)}
        </button>`
      )
      .join("");
  }

  function renderPosters() {
    const list =
      activeTag === "全部"
        ? playedGames
        : playedGames.filter((g) => (g.tags || []).includes(activeTag));

    grid.innerHTML = list
      .map(
        (game) => `
        <a href="./game.html#${escapeHtml(game.id)}" class="poster-card" aria-label="查看 ${escapeHtml(game.title)} 詳細評價">
          <img src="${escapeHtml(game.cover)}" alt="${escapeHtml(game.title)} 封面海報" data-fallback-title="${escapeHtml(game.title)}" loading="lazy" />
          <div class="poster-overlay">
            <h2 class="poster-overlay-title">${escapeHtml(game.title)}</h2>
            <div class="poster-overlay-tags">
              ${(game.tags || []).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
        </a>`
      )
      .join("");

    attachPosterFallbacks(grid);
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".tag-btn");
    if (!btn) return;
    activeTag = btn.dataset.tag;
    renderFilterButtons();
    renderPosters();
  });

  renderFilterButtons();
  renderPosters();
}

/* =========================================================
   5. 遊戲細項頁渲染 (game.html)
========================================================= */
function initGamePage() {
  const listEl = document.getElementById("game-review-list");
  const filterBar = document.getElementById("game-tag-filters");
  if (!listEl || !filterBar) return;

  let activeTag = "全部";
  const allTags = ["全部", ...getAllUniqueTags(playedGames)];

  function renderFilterButtons() {
    filterBar.innerHTML = allTags
      .map(
        (tag) => `
        <button type="button" class="tag-btn ${tag === activeTag ? "is-active" : ""}" data-tag="${escapeHtml(tag)}">
          ${escapeHtml(tag)}
        </button>`
      )
      .join("");
  }

  function renderReviews() {
    const list =
      activeTag === "全部"
        ? playedGames
        : playedGames.filter((g) => (g.tags || []).includes(activeTag));

    listEl.innerHTML = list
      .map((game) => {
        const verdictClass = `verdict-${escapeHtml(game.verdict)}`;
        return `
        <article class="game-card" id="${escapeHtml(game.id)}">
          <header class="game-card-header ${verdictClass}">
            <h2 class="game-card-title">${escapeHtml(game.title)}</h2>
            <span class="verdict-pill">${escapeHtml(game.verdictLabel)}</span>
          </header>
          <div class="game-card-body">
            <div class="game-card-media">
              <div class="game-poster-box">
                <img src="${escapeHtml(game.cover)}" alt="${escapeHtml(game.title)} 封面海報" data-fallback-title="${escapeHtml(game.title)}" loading="lazy" />
              </div>
              <a href="${escapeHtml(game.steamUrl)}" class="pixel-btn btn-primary steam-btn" target="_blank" rel="noopener noreferrer">
                前往 Steam 商店 ↗
              </a>
            </div>
            <div class="game-card-details">
              <div class="meta-grid">
                <div class="meta-box">
                  <span class="meta-label">遊玩時數</span>
                  <span class="meta-value">${escapeHtml(game.playtime)}</span>
                </div>
                <div class="meta-box">
                  <span class="meta-label">價格 CP 值</span>
                  <span class="meta-value">${escapeHtml(game.priceValue)}</span>
                </div>
                <div class="meta-box">
                  <span class="meta-label">內容份量</span>
                  <span class="meta-value">${escapeHtml(game.contentVolume)}</span>
                </div>
              </div>
              <div class="pros-cons-grid">
                <div class="review-box box-pros">
                  <h3>＋ 優點</h3>
                  <ul>
                    ${(game.pros || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                  </ul>
                </div>
                <div class="review-box box-cons">
                  <h3>－ 缺點</h3>
                  <ul>
                    ${(game.cons || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                  </ul>
                </div>
              </div>
              <div class="card-tags-row">
                ${(game.tags || []).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    attachPosterFallbacks(listEl);
  }

  function highlightTargetFromHash() {
    const targetId = window.location.hash.replace("#", "");
    if (!targetId) return;
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    document.querySelectorAll(".game-card.is-highlighted").forEach((el) => {
      el.classList.remove("is-highlighted");
    });

    targetEl.classList.add("is-highlighted");
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".tag-btn");
    if (!btn) return;
    activeTag = btn.dataset.tag;
    renderFilterButtons();
    renderReviews();
  });

  renderFilterButtons();
  renderReviews();
  setTimeout(highlightTargetFromHash, 80);
  window.addEventListener("hashchange", highlightTargetFromHash);
}

/* =========================================================
   6. 遊戲排行頁渲染 (tierlist.html)
========================================================= */
function initTierListPage() {
  const board = document.getElementById("tier-board");
  if (!board) return;

  const tiers = ["S", "A", "B", "C", "D", "F"];

  board.innerHTML = tiers
    .map((tier) => {
      const gamesInTier = playedGames.filter((g) => g.tier === tier);
      const thumbsHtml =
        gamesInTier.length > 0
          ? gamesInTier
              .map(
                (game) => `
                <a href="./game.html#${escapeHtml(game.id)}" class="tier-thumb" title="${escapeHtml(game.title)}">
                  <img src="${escapeHtml(game.cover)}" alt="${escapeHtml(game.title)}" data-fallback-title="${escapeHtml(game.title)}" loading="lazy" />
                </a>`
              )
              .join("")
          : `<span class="tier-empty">目前暫無收錄</span>`;

      return `
      <div class="tier-row">
        <div class="tier-label-wrap">
          <button type="button" class="tier-label-btn tier-${tier}" aria-expanded="false" aria-label="${tier} 級分級說明">
            <span>${tier}</span>
            <span class="tier-hint-icon">[?]</span>
          </button>
          <div class="tier-tooltip" role="tooltip">
            <strong>${tier} 級定義：</strong>${escapeHtml(tierDefinitions[tier] || "")}
          </div>
        </div>
        <div class="tier-items">
          ${thumbsHtml}
        </div>
      </div>`;
    })
    .join("");

  attachPosterFallbacks(board);

  // 手機點擊字母切換顯示分級說明框
  board.addEventListener("click", (e) => {
    const btn = e.target.closest(".tier-label-btn");
    if (!btn) return;

    const currentWrap = btn.closest(".tier-label-wrap");
    const isAlreadyOpen = currentWrap.classList.contains("is-open");

    board.querySelectorAll(".tier-label-wrap.is-open").forEach((wrap) => {
      wrap.classList.remove("is-open");
      const wrapBtn = wrap.querySelector(".tier-label-btn");
      if (wrapBtn) wrapBtn.setAttribute("aria-expanded", "false");
    });

    if (!isAlreadyOpen) {
      currentWrap.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  // 點擊空白處關閉分級說明框
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".tier-label-wrap")) {
      board.querySelectorAll(".tier-label-wrap.is-open").forEach((wrap) => {
        wrap.classList.remove("is-open");
        const wrapBtn = wrap.querySelector(".tier-label-btn");
        if (wrapBtn) wrapBtn.setAttribute("aria-expanded", "false");
      });
    }
  });
}

/* =========================================================
   7. 未來會玩頁渲染 (future.html)
========================================================= */
function initFuturePage() {
  const grid = document.getElementById("future-grid");
  if (!grid) return;

  grid.innerHTML = futureGames
    .map(
      (game) => `
      <article class="future-card">
        <div class="future-poster">
          <img src="${escapeHtml(game.cover)}" alt="${escapeHtml(game.title)} 封面海報" data-fallback-title="${escapeHtml(game.title)}" loading="lazy" />
          <span class="status-badge ${getStatusClass(game.statusTag)}">${escapeHtml(game.statusTag)}</span>
        </div>
        <div class="future-card-body">
          <h2 class="future-title">${escapeHtml(game.title)}</h2>
          <div class="card-tags-row">
            ${(game.styleTags || []).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <a href="${escapeHtml(game.steamUrl)}" class="pixel-btn btn-secondary" target="_blank" rel="noopener noreferrer">
            Steam 商店頁面 ↗
          </a>
        </div>
      </article>`
    )
    .join("");

  attachPosterFallbacks(grid);
}

/* =========================================================
   8. 頁面初始化入口
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initBackToTop();
  initIndexPage();
  initGamePage();
  initTierListPage();
  initFuturePage();
});