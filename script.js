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
    tier: "S",
    verdict: "recommended", // recommended(綠) | mixed(灰) | avoid(紅)
    verdictLabel: "推薦",
    playtime: "18 小時",
    priceValue: "可以等特價",
    contentVolume: "一堆DLC",
    pros: [
      "RE系列多第三人稱，個人偏愛第一人稱的RE7",
      "壓迫感超讚，某些場景畫面讓人印象深刻"
    ],
    cons: [
      "一刷各種繞路迷路",
      "選錯劇情結局會很幹",
     "難度適中，我這種憨憨也能玩完"
    ],
    tags: ["#恐怖", "#劇情", "#單人"],
    steamUrl: "https://store.steampowered.com/app/418370/"
  },
  {
    id: "dbd",
    title: "Dead by Daylight",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/381210/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1867240/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/1867240/WARDOGS/"
  },
  {
    id: "far-far-west",
    title: "Far Far West",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3124540/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3124540/Far_Far_West/"
  },
  {
    id: "afterlight-the-apartment",
    title: "AFTERLIGHT: The Apartment",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4986740/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/2567870/Chained_Together/"
  },
  {
    id: "rhythm-doctor",
    title: "Rhythm Doctor",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/774181/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/774181/Rhythm_Doctor/"
  },
  {
    id: "photomaly",
    title: "Photomaly",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4286120/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4705510/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3219630/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
    priceValue: "",
    contentVolume: "",
    pros: [],
    cons: [],
    tags: [],
    steamUrl: "https://store.steampowered.com/app/3219630/Halloween_The_Game/"
  },
  {
    id: "nmrih2",
    title: "No More Room in Hell",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/224260/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4018740/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4611990/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4704690/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3762550/library_600x900.jpg",
    tier: "",
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    verdict: "",
    verdictLabel: "",
    playtime: "",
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
    tier: "A",
    verdict: "mixed",
    verdictLabel: "一半一半",
    playtime: "9 小時",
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
    id: "avoid-sample",
    title: "範例踩雷聯機作",
    cover: "./images/avoid-sample.jpg",
    tier: "F",
    verdict: "avoid",
    verdictLabel: "不推薦",
    playtime: "4 小時",
    priceValue: "定價虛高，特價也不建議浪費錢",
    contentVolume: "內容極少，2 小時後就開始重複作業",
    pros: [
      "宣傳片概念看起來很有趣"
    ],
    cons: [
      "連線斷線與穿牆 Bug 頻發，嚴重影響遊戲體驗",
      "地圖只有兩張，玩法單調很快膩"
    ],
    tags: ["#派對", "#多人"],
    steamUrl: "https://store.steampowered.com/"
  }
];

// 未來會玩的遊戲清單（渲染 future.html）
// statusTag 固定四選一：#尚未發售 | #demo | #補坑 | #觀眾送了必玩
const futureGames = [
  {
    id: "future-1",
    title: "範例未發售恐怖新作",
    cover: "./images/future-1.jpg",
    statusTag: "#尚未發售",
    styleTags: ["#恐怖", "#劇情"],
    steamUrl: "https://store.steampowered.com/"
  },
  {
    id: "future-2",
    title: "範例新品節試玩版",
    cover: "./images/future-2.jpg",
    statusTag: "#demo",
    styleTags: ["#像素", "#小品"],
    steamUrl: "https://store.steampowered.com/"
  },
  {
    id: "future-3",
    title: "經典恐怖系列補坑",
    cover: "./images/future-3.jpg",
    statusTag: "#補坑",
    styleTags: ["#恐怖", "#單人"],
    steamUrl: "https://store.steampowered.com/"
  },
  {
    id: "future-4",
    title: "觀眾贈禮多人派對作",
    cover: "./images/future-4.jpg",
    statusTag: "#觀眾送了必玩",
    styleTags: ["#派對", "#多人"],
    steamUrl: "https://store.steampowered.com/"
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