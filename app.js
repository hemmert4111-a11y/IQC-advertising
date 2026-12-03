const STOREFRONTS = {
  advertising: {
    heroCaption: "Custom advertising and social media marketing campaigns crafted to help real businesses stand out online.",
    heroLinkLabel: "Open indiequillcreations.com",
    img: "./assets/advertising-studio.jpg",
    alt: "IndieQuill Creations Advertising campaign folder and letterpress proofs featuring the IQC quill logo",
    title: "Grow your audience with tailored advertising",
    description: "IndieQuill Creations Advertising & Social Media Marketing builds cohesive promotional campaigns, scroll-stopping social visuals, and clear brand messaging for real businesses.",
    bullets: [
      "Custom social media marketing graphics, launch campaigns, and web ad creatives",
      "Unified visual identity with refined typography and signature brand palettes",
      "Direct partnership with an independent studio focused on real business growth"
    ],
    ctaLabel: "Visit IndieQuill Advertising",
    url: "https://indiequillcreations.com/advertising"
  },
  redbubble: {
    heroCaption: "Original studio designs printed on cotton tees, vinyl stickers, canvas totes, notebooks, and framed art prints.",
    heroLinkLabel: "Open Redbubble shop",
    img: "./assets/redbubble-merch.jpg",
    alt: "IndieQuill Redbubble merchandise flat-lay with navy t-shirt, cream canvas tote, vinyl stickers, and framed print featuring the IQC quill logo",
    title: "Wear and collect original IndieQuill artwork",
    description: "The IndieQuill Redbubble shop turns independent studio illustrations into tactile goods printed on demand and shipped worldwide.",
    bullets: [
      "Graphic tees, hoodies, and durable canvas totes featuring original designs",
      "Die-cut vinyl stickers, linen notebooks, and everyday desk accessories",
      "Wall art prints produced on demand with worldwide fulfillment"
    ],
    ctaLabel: "Shop IndieQuill on Redbubble",
    url: "https://www.redbubble.com/people/IndieQuill/shop"
  },
  etsy: {
    heroCaption: "Instant-download digital templates, printable wall art, and graphic resources ready to customize right after checkout.",
    heroLinkLabel: "Open IQCDigitalDesigns on Etsy",
    img: "./assets/etsy-digital.jpg",
    alt: "IQCDigitalDesigns workspace showing digital templates on a tablet and printed sheets bearing the IQC quill logo",
    title: "Download ready-to-use digital designs immediately",
    description: "IQCDigitalDesigns on Etsy offers crisp digital downloads built for creators, planners, and small shops that want polished visuals without waiting on shipping.",
    bullets: [
      "Editable digital templates and graphics available for instant download",
      "High-resolution printable art and stationery layouts ready for home or print shop use",
      "Clean, organized files designed for fast customization"
    ],
    ctaLabel: "Browse IQCDigitalDesigns on Etsy",
    url: "https://www.etsy.com/shop/IQCDigitalDesigns?ref=profile_header"
  }
};

const FORMAT_PRESETS = {
  ad: {
    storeLabel: "IndieQuill Creations Advertising",
    formatNote: "Advertising and social media",
    subtext: "High-contrast campaign visuals built for instant recognition across social feeds and web placements.",
    summary: "Best matched with IndieQuill Creations Advertising for social media marketing and brand launch campaigns.",
    ctaLabel: "Explore Advertising services",
    url: "https://indiequillcreations.com/advertising",
    displayUrl: "indiequillcreations.com/advertising",
    modeClass: "mode-ad"
  },
  merch: {
    storeLabel: "IndieQuill on Redbubble",
    formatNote: "Apparel, stickers, and art prints",
    subtext: "Signature studio artwork framed for cotton tees, die-cut vinyl stickers, and heavy canvas totes.",
    summary: "Best matched with the IndieQuill Redbubble shop for physical merchandise and artist-designed gifts.",
    ctaLabel: "Browse Redbubble merchandise",
    url: "https://www.redbubble.com/people/IndieQuill/shop",
    displayUrl: "redbubble.com/people/IndieQuill/shop",
    modeClass: "mode-merch"
  },
  digital: {
    storeLabel: "IQCDigitalDesigns on Etsy",
    formatNote: "Instant digital download",
    subtext: "Polished layout files and printable art packaged for immediate download and effortless customization.",
    summary: "Best matched with IQCDigitalDesigns on Etsy for instant-download templates and printable artwork.",
    ctaLabel: "Shop Etsy digital files",
    url: "https://www.etsy.com/shop/IQCDigitalDesigns?ref=profile_header",
    displayUrl: "etsy.com/shop/IQCDigitalDesigns",
    modeClass: "mode-digital"
  }
};

// Header scroll separation
const siteHeader = document.getElementById("siteHeader");
const syncHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
};
window.addEventListener("scroll", syncHeaderState, { passive: true });
syncHeaderState();

// Smooth image swap helper
function swapImage(imgEl, newSrc, newAlt) {
  if (!imgEl || imgEl.getAttribute("src") === newSrc) return;
  imgEl.classList.add("is-swapping");
  window.setTimeout(() => {
    imgEl.src = newSrc;
    imgEl.alt = newAlt;
    imgEl.classList.remove("is-swapping");
  }, 110);
}

// Hero Stage Switcher
const heroTabs = document.querySelectorAll("[data-hero-tab]");
const heroStageImg = document.getElementById("heroStageImg");
const heroStageCaption = document.getElementById("heroStageCaption");
const heroStageLink = document.getElementById("heroStageLink");
const heroStageLinkLabel = document.getElementById("heroStageLinkLabel");

heroTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.heroTab;
    const data = STOREFRONTS[key];
    if (!data) return;

    heroTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    swapImage(heroStageImg, data.img, data.alt);
    heroStageCaption.textContent = data.heroCaption;
    heroStageLink.href = data.url;
    heroStageLinkLabel.textContent = data.heroLinkLabel;
  });
});

// Section 2: Storefront Showcase Switcher
const storeTabs = document.querySelectorAll("[data-store-tab]");
const showcaseImg = document.getElementById("showcaseImg");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseDesc = document.getElementById("showcaseDesc");
const showcaseList = document.getElementById("showcaseList");
const showcaseCta = document.getElementById("showcaseCta");

storeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.storeTab;
    const data = STOREFRONTS[key];
    if (!data) return;

    storeTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    swapImage(showcaseImg, data.img, data.alt);
    showcaseTitle.textContent = data.title;
    showcaseDesc.textContent = data.description;
    showcaseList.innerHTML = "";
    data.bullets.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      showcaseList.appendChild(li);
    });
    showcaseCta.textContent = data.ctaLabel;
    showcaseCta.href = data.url;
  });
});

// Section 3: Interactive Studio Workbench
const previewHeadlineInput = document.getElementById("previewHeadline");
const formatButtons = document.querySelectorAll("[data-format]");
const paletteButtons = document.querySelectorAll("[data-palette]");
const liveMockup = document.getElementById("liveMockup");
const mockupStoreLabel = document.getElementById("mockupStoreLabel");
const mockupFormatNote = document.getElementById("mockupFormatNote");
const mockupHeadline = document.getElementById("mockupHeadline");
const mockupSubtext = document.getElementById("mockupSubtext");
const mockupUrl = document.getElementById("mockupUrl");
const workbenchSummary = document.getElementById("workbenchSummary");
const workbenchLink = document.getElementById("workbenchLink");

let currentFormat = "ad";
let currentPalette = "navy";

function renderWorkbench() {
  const preset = FORMAT_PRESETS[currentFormat];
  if (!preset || !liveMockup) return;

  liveMockup.className = `live-mockup theme-${currentPalette} ${preset.modeClass}`;
  mockupStoreLabel.textContent = preset.storeLabel;
  mockupFormatNote.textContent = preset.formatNote;
  mockupSubtext.textContent = preset.subtext;
  mockupUrl.textContent = preset.displayUrl;
  workbenchSummary.textContent = preset.summary;
  workbenchLink.textContent = preset.ctaLabel;
  workbenchLink.href = preset.url;

  const rawText = previewHeadlineInput.value.trim();
  mockupHeadline.textContent = rawText || "Creative ads for real businesses.";
}

if (previewHeadlineInput) {
  previewHeadlineInput.addEventListener("input", renderWorkbench);
}

formatButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFormat = btn.dataset.format;
    formatButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", String(active));
    });
    renderWorkbench();
  });
});

paletteButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentPalette = btn.dataset.palette;
    paletteButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", String(active));
    });
    renderWorkbench();
  });
});

// Section 5: Interactive Brief Builder
const goalButtons = document.querySelectorAll("[data-goal]");
const briefForm = document.getElementById("briefForm");
const briefName = document.getElementById("briefName");
const briefNotes = document.getElementById("briefNotes");
const briefOutput = document.getElementById("briefOutput");
const briefOutputText = document.getElementById("briefOutputText");
const copyBriefBtn = document.getElementById("copyBriefBtn");

let selectedGoal = "Advertising & Social Media";

goalButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedGoal = btn.dataset.goal;
    goalButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", String(active));
    });
  });
});

if (briefForm) {
  briefForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameVal = briefName.value.trim();
    const notesVal = briefNotes.value.trim();
    if (!nameVal || !notesVal) return;

    const summary = `Project focus: ${selectedGoal}\nFrom: ${nameVal}\nDetails: ${notesVal}`;
    briefOutputText.textContent = summary;
    briefOutput.hidden = false;
    copyBriefBtn.textContent = "Copy brief text";
  });
}

if (copyBriefBtn) {
  copyBriefBtn.addEventListener("click", async () => {
    const text = briefOutputText.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyBriefBtn.textContent = "Copied to clipboard";
    } catch {
      copyBriefBtn.textContent = "Select text above to copy";
    }
  });
}
