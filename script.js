const hero = document.querySelector(".hero");
const eyebrow = document.querySelector(".eyebrow");
const heroWord = document.querySelector(".hero-word");
const photoCards = [...document.querySelectorAll(".photo-card")].sort(
  (a, b) => Number(a.dataset.slot) - Number(b.dataset.slot)
);
const workMenu = document.querySelector(".nav-menu");
const workMenuTrigger = document.querySelector(".nav-menu-trigger");
const brandLink = document.querySelector(".brand");
const searchLink = document.querySelector(".search-link");
const myplansLink = document.querySelector(".myplans-link");
const financeLink = document.querySelector(".finance-link");
const myLoansLink = document.querySelector(".my-loans-link");
const listBusinessLink = document.querySelector(".list-business-link");
const planCount = document.querySelector(".plan-count");
const walletButtons = [...document.querySelectorAll(".wallet-button")];
const heroSection = document.querySelector(".hero");
const searchPage = document.querySelector(".search-page");
const siteFooter = document.querySelector(".site-footer");
const businessResults = document.querySelector(".business-results");
const businessDetail = document.querySelector(".business-detail");
const plansPage = document.querySelector(".plans-page");
const financePage = document.querySelector(".finance-page");
const myLoansPage = document.querySelector(".my-loans-page");
const listBusinessPage = document.querySelector(".list-business-page");
const plansList = document.querySelector(".plans-list");
const loansList = document.querySelector(".loans-list");
const backToSearch = document.querySelector(".back-to-search");
const backToFinance = document.querySelector(".back-to-finance");
const web3Modal = document.querySelector(".web3-modal");
const web3ModalContent = document.querySelector(".web3-modal-content");
const modalClose = document.querySelector(".modal-close");
const backToResults = document.querySelector(".back-to-results");
const detailHeroImage = document.querySelector(".detail-hero-image");
const detailContact = document.querySelector(".detail-contact");
const detailInfoSection = document.querySelector(".detail-info-section");
const detailScheduleSection = document.querySelector(".detail-schedule-section");
const detailPackageSection = document.querySelector(".detail-package-section");
const detailReviewsSection = document.querySelector(".detail-reviews-section");
const detailTabs = [...document.querySelectorAll(".detail-tabs a")];
const categoryLabel = document.querySelector('[data-filter-label="category"]');
const distanceLabel = document.querySelector('[data-filter-label="distance"]');
const activityPanel = document.querySelector(".activity-panel");
const amenitiesPanel = document.querySelector(".amenities-panel");
const distancePanel = document.querySelector(".distance-panel");
const filterMenus = [...document.querySelectorAll(".filter-menu")];

const activities = ["Pilates", "Beauty", "Fitness", "Boxing", "Hair Cut"];
const amenities = ["Showers", "Lockers", "Parking"];
const distances = [
  { label: "Auto", value: "auto" },
  { label: "1 km", value: "1" },
  { label: "2 km", value: "2" },
  { label: "5 km", value: "5" },
  { label: "10 km", value: "10" },
  { label: "20 km", value: "20" },
];

const businesses = [
  {
    name: "Soho Reformer Club",
    category: "fitness",
    activity: "Pilates",
    address: "2/F, 38 Staunton Street, Central, Hong Kong",
    distance: 0.8,
    rating: "4.9",
    reviews: "120+",
    amenities: ["Showers", "Lockers"],
    image: "assets/pilates-01.png",
    pos: "center",
    description:
      "A bright Central studio for reformer sessions, alignment work, and focused small-group Pilates classes.",
  },
  {
    name: "PeakForm Pilates",
    category: "fitness",
    activity: "Pilates",
    address: "18 Queen's Road Central, Central, Hong Kong",
    distance: 1.4,
    rating: "4.8",
    reviews: "90+",
    amenities: ["Lockers"],
    image: "assets/pilates-04.png",
    pos: "center",
    description:
      "Classic reformer classes with precise coaching, calm pacing, and options for first-timers or advanced movers.",
  },
  {
    name: "Glow Beauty Lounge",
    category: "beauty",
    activity: "Beauty",
    address: "Shop 706, Hysan Place, Causeway Bay, Hong Kong",
    distance: 3.2,
    rating: "4.9",
    reviews: "200+",
    amenities: ["Parking"],
    image: "assets/beauty-01.png",
    pos: "center",
    description:
      "Facials, lash services, and skin refresh appointments in the heart of Causeway Bay.",
  },
  {
    name: "Harbour Skin Studio",
    category: "beauty",
    activity: "Beauty",
    address: "12 Canton Road, Tsim Sha Tsui, Hong Kong",
    distance: 2.5,
    rating: "4.7",
    reviews: "80+",
    amenities: ["Lockers", "Parking"],
    image: "assets/beauty-07.png",
    pos: "42% center",
    description:
      "A polished beauty studio offering facial treatments, lashes, and restorative skin care near Victoria Harbour.",
  },
  {
    name: "Central Strength Lab",
    category: "fitness",
    activity: "Fitness",
    address: "9 Li Yuen Street West, Central, Hong Kong",
    distance: 0.9,
    rating: "5.0",
    reviews: "60+",
    amenities: ["Showers", "Lockers"],
    image: "assets/fitness-01.png",
    pos: "54% center",
    description:
      "Strength circuits, conditioning blocks, and coaching-led gym sessions designed for repeat training.",
  },
  {
    name: "Kowloon Performance House",
    category: "fitness",
    activity: "Fitness",
    address: "728 Nathan Road, Mong Kok, Hong Kong",
    distance: 5.8,
    rating: "4.8",
    reviews: "110+",
    amenities: ["Showers", "Parking"],
    image: "assets/fitness-07.png",
    pos: "48% center",
    description:
      "High-energy performance training with strength, mobility, and conditioning programs in Kowloon.",
  },
  {
    name: "Wan Chai Fight Club",
    category: "fitness",
    activity: "Boxing",
    address: "21 Johnston Road, Wan Chai, Hong Kong",
    distance: 2.1,
    rating: "4.9",
    reviews: "140+",
    amenities: ["Showers", "Lockers"],
    image: "assets/boxing-01.png",
    pos: "50% center",
    description:
      "Bag work, mitt rounds, footwork, and beginner-friendly boxing sessions with experienced coaches.",
  },
  {
    name: "TST Boxing Studio",
    category: "fitness",
    activity: "Boxing",
    address: "132 Nathan Road, Tsim Sha Tsui, Hong Kong",
    distance: 2.8,
    rating: "4.7",
    reviews: "70+",
    amenities: ["Lockers"],
    image: "assets/boxing-06.png",
    pos: "center",
    description:
      "Group boxing classes and technique drills for cardio, confidence, and sharper movement.",
  },
  {
    name: "Sheung Wan Barber Atelier",
    category: "beauty",
    activity: "Hair Cut",
    address: "66 Bonham Strand, Sheung Wan, Hong Kong",
    distance: 1.2,
    rating: "4.9",
    reviews: "95+",
    amenities: ["Parking"],
    image: "assets/haircut-01.png",
    pos: "54% center",
    description:
      "Clean fades, beard shaping, and detailed styling in a compact Sheung Wan barber studio.",
  },
  {
    name: "Quarry Bay Hair Studio",
    category: "beauty",
    activity: "Hair Cut",
    address: "979 King's Road, Quarry Bay, Hong Kong",
    distance: 6.4,
    rating: "4.8",
    reviews: "100+",
    amenities: ["Lockers", "Parking"],
    image: "assets/haircut-07.png",
    pos: "center",
    description:
      "Cuts, blowouts, and restyles from a friendly salon team near Quarry Bay station.",
  },
];

const searchState = {
  category: "all",
  activities: new Set(),
  amenities: new Set(),
  distance: "auto",
};

const STORAGE_KEYS = {
  wallet: "bcgp-wallet-address",
  plans: "bcgp-myplans-reset-1",
  loans: "bcgp-merchant-loans-reset-1",
  merchantWallet: "bcgp-merchant-wallet-connected",
};
const DAY_MS = 24 * 60 * 60 * 1000;
const CLIENT_COMMISSION_RATE = 0.005;
const ESCROW_PROTECTION_RATE = 0.01;
const DEMO_NETWORK = "Demo Chain";
const USDT_CONTRACT = "0x55d398326f99059fF775485246999027B3197955";
const PLATFORM_CONTRACT = "0x8C9Bf6F0E2c14A1cC0F9170BAaDdCC8A09D1F421";
const MERCHANT_WALLET = "0xB45a2C8a79E4dB8f2D1005A2E7c41B4d9382C8A1";
const FINANCE_ROUTING_CONTRACT = "0xF0A6E4d7B6c31D4A924d8027D9bAa456C19E0456";
const transactionRegistry = new Map();
let walletAddress = "";
let myPlans = [];
let merchantLoans = loadLoans();
let currentBusiness = null;
let pendingPurchase = null;
let pendingRefundId = "";
let pendingFinanceOfferId = "";
let pendingFinanceAccepted = false;

const demoMerchant = {
  name: "Lumi Beauty Studio",
  walletAddress: MERCHANT_WALLET,
  creditScore: "86 / 100",
  riskLevel: "Low",
  lockedEscrowBalance: 50000,
  serviceCompletionRate: "94%",
  refundRate: "3.2%",
  repeatPurchaseRate: "41%",
  eligibility: "Pre-qualified",
};

const financingOffers = [
  {
    id: "sme",
    partnerName: "Licensed SME Finance Partner",
    partnerWalletAddress: "0x1E9D3F9010A17B8cD4F5a6E7b890123456789001",
    advanceAmount: 35000,
    financingFeeRate: 0.015,
    financingFeeAmount: 525,
    totalRepaymentAmount: 35525,
    term: "90 days",
    repaymentRatioToLender: 0.7,
    merchantShareRatio: 0.3,
    status: "Pre-qualified",
  },
  {
    id: "digital",
    partnerName: "Digital Merchant Credit Provider",
    partnerWalletAddress: "0x2A6E4F9020B28C9dE5A6b7F8c901234567890002",
    advanceAmount: 25000,
    financingFeeRate: 0.018,
    financingFeeAmount: 450,
    totalRepaymentAmount: 25450,
    term: "90 days",
    repaymentRatioToLender: 0.65,
    merchantShareRatio: 0.35,
    status: "Available",
  },
  {
    id: "alternative",
    partnerName: "Alternative Business Financing Partner",
    partnerWalletAddress: "0x3B7F5A9030C39D0eF6B7c8A9d012345678900003",
    advanceAmount: 15000,
    financingFeeRate: 0.019,
    financingFeeAmount: 285,
    totalRepaymentAmount: 15285,
    term: "60 days",
    repaymentRatioToLender: 0.6,
    merchantShareRatio: 0.4,
    status: "Available",
  },
];

merchantLoans = merchantLoans.map(normalizeLoan);

const scheduleByActivity = {
  Pilates: [
    ["7:00 AM", "45 Min Reformer", "Emma L"],
    ["8:00 AM", "45 Min Reformer", "Emma L"],
    ["12:30 PM", "Power Reformer", "Jada H"],
    ["6:30 PM", "Alignment Reformer", "Mia C"],
    ["7:30 PM", "45 Min Reformer", "Jada H"],
  ],
  Beauty: [
    ["10:00 AM", "Signature Facial", "Ava C"],
    ["11:30 AM", "Hydrating Glow Facial", "Tina W"],
    ["2:00 PM", "Lash Lift", "Mandy L"],
    ["4:30 PM", "Skin Refresh", "Ava C"],
    ["6:00 PM", "Express Facial", "Tina W"],
  ],
  Fitness: [
    ["7:00 AM", "Strength Circuit", "Marcus L"],
    ["8:00 AM", "Conditioning Blocks", "Nina C"],
    ["12:15 PM", "Full Body Strength", "Marcus L"],
    ["6:15 PM", "Performance Training", "Calvin T"],
    ["7:15 PM", "Gym Time Coaching", "Nina C"],
  ],
  Boxing: [
    ["7:30 AM", "Boxing Fundamentals", "Ryan K"],
    ["8:30 AM", "Bag Work", "Ryan K"],
    ["12:45 PM", "Mitt Rounds", "Chris W"],
    ["6:30 PM", "Boxing Conditioning", "Maya C"],
    ["7:30 PM", "Technique Sparring", "Chris W"],
  ],
  "Hair Cut": [
    ["10:00 AM", "Precision Cut", "Leo T"],
    ["11:30 AM", "Cut and Style", "Iris W"],
    ["2:00 PM", "Men's Cut", "Leo T"],
    ["4:00 PM", "Cut and Blow Dry", "Chloe C"],
    ["6:00 PM", "Restyle Consultation", "Iris W"],
  ],
};

const reviewsByActivity = {
  Pilates: [
    ["Cindy", "Focused coaching, calm corrections, and a studio that feels polished without being intimidating."],
    ["Sierra", "The reformer class was challenging in the best way. Clear cues, steady pacing, and a great room."],
  ],
  Beauty: [
    ["Maggie", "The treatment felt thoughtful from start to finish, and my skin looked refreshed before I left."],
    ["Janice", "Clean space, gentle service, and very clear recommendations without pressure."],
  ],
  Fitness: [
    ["Aaron", "Smart programming and careful coaching. I left tired, but everything felt purposeful."],
    ["Nicole", "Great mix of strength and conditioning. The coach kept the group moving and checked form often."],
  ],
  Boxing: [
    ["Ken", "High energy class with enough technique to feel real, even as a beginner."],
    ["Amelia", "Great mitt work and clear footwork drills. The class moved fast but stayed approachable."],
  ],
  "Hair Cut": [
    ["Jason", "Clean consultation, sharp finish, and no rushed feeling during the appointment."],
    ["Rachel", "The stylist understood the shape I wanted and gave practical advice for keeping it neat."],
  ],
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 24);
}

function hkdApprox(usdt) {
  return `approx. HK$${Math.round(usdt * 7.8).toLocaleString("en-US")}`;
}

function calculatePlatformFees(packagePrice) {
  const servicePrice = Number(packagePrice || 0);
  const clientCommission = roundUsdt(servicePrice * CLIENT_COMMISSION_RATE);
  const escrowProtectionFee = roundUsdt(servicePrice * ESCROW_PROTECTION_RATE);
  const totalPlatformFee = roundUsdt(clientCommission + escrowProtectionFee);

  return {
    clientCommission,
    escrowProtectionFee,
    totalPlatformFee,
    totalPaidByUser: roundUsdt(servicePrice + totalPlatformFee),
    amountLockedInEscrow: servicePrice,
    merchantReceivableAmount: servicePrice,
  };
}

function packagePricesFor(business) {
  const packageSets = {
    Pilates: [
      ["Monthly Pilates Plan", 240, 8, 30, "8 confirmed reformer sessions over 30 days"],
      ["Annual Wellness Pass", 1440, 60, 365, "60 studio visits protected by escrow"],
      ["3-Session Pilates Pass", 90, 3, 90, "3 flexible Pilates sessions"],
    ],
    Beauty: [
      ["5-Session Beauty Plan", 500, 5, 120, "5 facial, lash, or skin-care appointments"],
      ["Monthly Beauty Care Plan", 220, 3, 30, "3 beauty appointments this month"],
      ["Annual Wellness Pass", 1600, 18, 365, "18 beauty and wellness services"],
    ],
    Fitness: [
      ["Monthly Fitness Plan", 240, 8, 30, "8 strength or conditioning sessions"],
      ["Annual Wellness Pass", 1680, 72, 365, "72 gym visits released per confirmed session"],
      ["3-Session Fitness Pass", 90, 3, 90, "3 flexible training sessions"],
    ],
    Boxing: [
      ["Monthly Boxing Plan", 240, 8, 30, "8 boxing classes with escrow protection"],
      ["Annual Wellness Pass", 1680, 72, 365, "72 boxing or conditioning visits"],
      ["3-Session Boxing Pass", 90, 3, 90, "3 flexible boxing sessions"],
    ],
    "Hair Cut": [
      ["5-Session Hair Care Plan", 250, 5, 180, "5 haircut or styling appointments"],
      ["Monthly Grooming Plan", 120, 2, 30, "2 grooming appointments this month"],
      ["Annual Wellness Pass", 900, 18, 365, "18 salon visits released per service"],
    ],
  };

  const packages = packageSets[business.activity] || packageSets.Fitness;

  return packages.map(([name, usdt, totalSessions, durationDays, detail]) => {
    const platformFees = calculatePlatformFees(usdt);

    return {
      name,
      kind: durationDays > 90 ? "membership" : "pass",
      usdt,
      totalSessions,
      totalUses: totalSessions,
      durationDays,
      detail,
      price: `${usdt.toLocaleString("en-US")} USDT`,
      hkd: hkdApprox(usdt),
      platformFees,
      perSessionReleaseAmount: usdt / totalSessions,
      escrowExplanation:
        "Your service payment is locked in escrow. Platform fees are charged separately for transaction processing and escrow protection.",
    };
  });
}

function renderScheduleRows(business) {
  const schedule = scheduleByActivity[business.activity] || scheduleByActivity.Fitness;
  return schedule
    .map(
      ([time, title, instructor]) => `
        <div class="schedule-row">
          <div>
            <strong>${time}</strong>
            <span>HKT</span>
            <small>${business.activity === "Hair Cut" ? "60 min" : business.activity === "Beauty" ? "50 min" : "45 min"}</small>
          </div>
          <div>
            <h4>${title}</h4>
            <p>${instructor}</p>
          </div>
          <button class="pricing-jump" type="button">See pricing</button>
        </div>
      `
    )
    .join("");
}

function renderPackages(business) {
  return packagePricesFor(business)
    .map(
      (membership, index) => `
        <article class="package-card">
          <span class="package-kicker">Smart contract protection</span>
          <h4>${membership.name}</h4>
          <strong>${membership.price}</strong>
          <span class="hkd-price">${membership.hkd}</span>
          <div class="package-meta">
            <span>${membership.totalSessions} services</span>
            <span>${membership.durationDays} days</span>
            <span>${formatUsdt(membership.perSessionReleaseAmount)} released per service</span>
          </div>
          <p>${membership.detail}</p>
          <p class="escrow-note">${membership.escrowExplanation}</p>
          <button type="button" data-plan-index="${index}">Buy with Wallet</button>
        </article>
      `
    )
    .join("");
}

function renderReviews(business) {
  const reviews = reviewsByActivity[business.activity] || reviewsByActivity.Fitness;
  return reviews
    .map(
      ([name, text]) => `
        <article class="review-item">
          <div class="review-avatar">${name.charAt(0)}</div>
          <div>
            <h4>${name}</h4>
            <strong>${business.activity} session</strong>
            <p>${text} <a href="#">read more</a></p>
          </div>
        </article>
      `
    )
    .join("");
}

function loadPlans() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.plans) || "[]");
  } catch {
    return [];
  }
}

function planWalletAddress(plan) {
  return plan.walletAddress || plan.approveTx?.walletAddress || plan.escrowTx?.walletAddress || plan.purchaseTx?.walletAddress || "";
}

function planBelongsToConnectedWallet(plan) {
  return Boolean(walletAddress && planWalletAddress(plan) === walletAddress);
}

function savePlans() {
  const otherWalletPlans = loadPlans().filter((plan) => planWalletAddress(plan) !== walletAddress);
  localStorage.setItem(STORAGE_KEYS.plans, JSON.stringify([...myPlans, ...otherWalletPlans]));
}

function loadLoans() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.loans) || "[]");
  } catch {
    return [];
  }
}

function saveLoans() {
  localStorage.setItem(STORAGE_KEYS.loans, JSON.stringify(merchantLoans));
}

function refreshTransactionRecords() {
  transactionRegistry.clear();
  myPlans = walletAddress
    ? loadPlans().filter(planBelongsToConnectedWallet).map(normalizePlan)
    : [];
  merchantLoans = loadLoans().map(normalizeLoan);
  updatePlanCount();
}

function randomHex(bytes) {
  const chars = "0123456789abcdef";
  let value = "0x";
  for (let index = 0; index < bytes * 2; index += 1) {
    value += chars[Math.floor(Math.random() * chars.length)];
  }
  return value;
}

function shortAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function getWalletAddress() {
  if (!walletAddress) {
    walletAddress = localStorage.getItem(STORAGE_KEYS.wallet) || randomHex(20);
    localStorage.setItem(STORAGE_KEYS.wallet, walletAddress);
    refreshTransactionRecords();
  }
  updateWalletButtons();
  return walletAddress;
}

function updateWalletButtons() {
  walletButtons.forEach((button) => {
    button.textContent = walletAddress ? shortAddress(walletAddress) : "Connect My Wallet";
  });
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatUsdt(value) {
  return `${Number(value).toLocaleString("en-US", {
    maximumFractionDigits: 2,
    minimumFractionDigits: Number.isInteger(Number(value)) ? 0 : 2,
  })} USDT`;
}

function hkdFromUsdt(value) {
  return `approx. HK$${Math.round(Number(value) * 7.8).toLocaleString("en-US")}`;
}

function roundUsdt(value) {
  return Math.max(0, Number(Number(value).toFixed(6)));
}

function explorerLink(txHash, label = "Explorer Link") {
  if (!txHash) {
    return "";
  }

  return `<a class="explorer-link" href="#prototype-explorer" data-explorer-tx="${txHash}">${label}</a>`;
}

function timelineExplorerLabel(item) {
  return item.txHash ? "Explorer Link" : "";
}

function makeTimelineItem({ label, detail, amountUsdt = 0, from = "", to = "", txHash = "", timestamp = "" }) {
  return {
    label,
    detail,
    amountUsdt: Number(amountUsdt),
    from,
    to,
    txHash,
    timestamp: timestamp || new Date().toISOString(),
  };
}

function makePrototypeTransactionRecord({
  id = "",
  type,
  title,
  businessAction,
  txHash,
  status = "Confirmed",
  from,
  to,
  amountUsdt = 0,
  token = "USDT",
  userWalletAddress = "",
  merchantWalletAddress = "",
  lenderWalletAddress = "",
  escrowContractAddress = PLATFORM_CONTRACT,
  financeRoutingContractAddress = "",
  usdtTokenContractAddress = USDT_CONTRACT,
  relatedPlan = "",
  relatedLoan = "",
  relatedSession = "",
  timestamp = "",
  blockNumber = "",
  network = DEMO_NETWORK,
  gasFeeUsdt = 0,
  remainingEscrowBalance = null,
  repaymentAmount = null,
  merchantPayoutAmount = null,
  remainingLoanBalance = null,
  approvedSpender = "",
  alreadyReleasedToMerchant = null,
  finalEscrowBalance = null,
}) {
  const numericAmount = Number(amountUsdt || 0);
  const numericGas = Number(gasFeeUsdt || 0);

  return {
    id: id || `record-${txHash}`,
    type,
    title,
    businessAction,
    txHash,
    status,
    from,
    to,
    amount: formatUsdt(numericAmount),
    amountUsdt: numericAmount,
    token,
    userWalletAddress,
    merchantWalletAddress,
    lenderWalletAddress,
    escrowContractAddress,
    financeRoutingContractAddress,
    usdtTokenContractAddress,
    relatedPlan,
    relatedLoan,
    relatedSession,
    timestamp: timestamp || new Date().toISOString(),
    blockNumber,
    network,
    gasFee: formatUsdt(numericGas),
    gasFeeUsdt: numericGas,
    remainingEscrowBalance:
      remainingEscrowBalance === null ? "" : formatUsdt(remainingEscrowBalance),
    repaymentAmount: repaymentAmount === null ? "" : formatUsdt(repaymentAmount),
    merchantPayoutAmount:
      merchantPayoutAmount === null ? "" : formatUsdt(merchantPayoutAmount),
    remainingLoanBalance:
      remainingLoanBalance === null ? "" : formatUsdt(remainingLoanBalance),
    approvedSpender,
    alreadyReleasedToMerchant:
      alreadyReleasedToMerchant === null ? "" : formatUsdt(alreadyReleasedToMerchant),
    finalEscrowBalance: finalEscrowBalance === null ? "" : formatUsdt(finalEscrowBalance),
  };
}

function registerPrototypeTransaction(record) {
  if (record?.txHash) {
    transactionRegistry.set(record.txHash, record);
  }
  return record;
}

function txStatus(tx) {
  return tx?.status === "Success" || !tx?.status ? "Confirmed" : tx.status;
}

function normalizeTransactionHistory(order) {
  const userWallet = order.walletAddress || order.approveTx?.walletAddress || "";
  const merchantWallet = order.merchantAddress || order.escrowTx?.merchantAddress || "";
  const escrowContract = order.escrowContractAddress || PLATFORM_CONTRACT;
  const relatedPlan = `${order.packageName || order.planName} at ${order.merchantName || order.businessName}`;
  const records = [];

  if (order.approveTxHash || order.approveTx?.txHash) {
    const tx = order.approveTx || {};
    records.push(
      makePrototypeTransactionRecord({
        id: `${order.id}-approve`,
        type: "USDT approve transaction",
        title: "USDT approved",
        businessAction:
          "User approved the escrow contract to spend USDT for the selected service plan.",
        txHash: order.approveTxHash || tx.txHash,
        status: txStatus(tx),
        from: userWallet,
        to: USDT_CONTRACT,
        amountUsdt: order.totalPrice,
        userWalletAddress: userWallet,
        merchantWalletAddress: merchantWallet,
        escrowContractAddress: escrowContract,
        usdtTokenContractAddress: USDT_CONTRACT,
        relatedPlan,
        timestamp: tx.timestamp || order.startAt,
        blockNumber: tx.blockNumber || "",
        network: tx.network || DEMO_NETWORK,
        gasFeeUsdt: tx.gasFeeUsdt || 0,
        approvedSpender: escrowContract,
      })
    );
  }

  if (order.purchaseTxHash || order.escrowTx?.txHash || order.purchaseTx?.txHash) {
    const tx = order.escrowTx || order.purchaseTx || {};
    records.push(
      makePrototypeTransactionRecord({
        id: `${order.id}-lock`,
        type: "Escrow lock transaction",
        title: "Funds locked in escrow",
        businessAction:
          "User payment was locked in the smart-contract escrow. The merchant has not received the full payment.",
        txHash: order.purchaseTxHash || tx.txHash,
        status: txStatus(tx),
        from: userWallet,
        to: escrowContract,
        amountUsdt: order.totalPrice,
        userWalletAddress: userWallet,
        merchantWalletAddress: merchantWallet,
        escrowContractAddress: escrowContract,
        usdtTokenContractAddress: USDT_CONTRACT,
        relatedPlan,
        timestamp: tx.timestamp || order.startAt,
        blockNumber: tx.blockNumber || "",
        network: tx.network || DEMO_NETWORK,
        gasFeeUsdt: tx.gasFeeUsdt || 0,
        remainingEscrowBalance: order.totalPrice,
      })
    );
  }

  let runningEscrowBalance = Number(order.totalPrice || 0);
  let releaseIndex = 0;
  (order.sessions || []).forEach((session) => {
    if (!session.releaseTxHash) {
      return;
    }

    const tx = session.releaseTx || order.releaseTxs?.[releaseIndex] || {};
    const releaseAmount = Number(tx.amountUsdt || order.perSessionReleaseAmount || 0);
    runningEscrowBalance = roundUsdt(runningEscrowBalance - releaseAmount);
    releaseIndex += 1;

    records.push(
      makePrototypeTransactionRecord({
        id: `${order.id}-release-${session.index}`,
        type: "Service release transaction",
        title: `Session ${session.index} payment released`,
        businessAction:
          "One service was completed and confirmed. The smart contract released one service payment to the merchant.",
        txHash: session.releaseTxHash,
        status: txStatus(tx),
        from: escrowContract,
        to: merchantWallet,
        amountUsdt: releaseAmount,
        userWalletAddress: userWallet,
        merchantWalletAddress: merchantWallet,
        escrowContractAddress: escrowContract,
        usdtTokenContractAddress: USDT_CONTRACT,
        relatedPlan,
        relatedSession: `Session ${session.index}`,
        timestamp: tx.timestamp || order.startAt,
        blockNumber: tx.blockNumber || "",
        network: tx.network || DEMO_NETWORK,
        gasFeeUsdt: tx.gasFeeUsdt || 0,
        remainingEscrowBalance: runningEscrowBalance,
      })
    );
  });

  if (order.refundTxHash || order.refundTx?.txHash) {
    const tx = order.refundTx || {};
    const refundAmount = Number(order.refundUsdt || order.refundedToUser || tx.amountUsdt || 0);
    records.push(
      makePrototypeTransactionRecord({
        id: `${order.id}-refund`,
        type: "Refund transaction",
        title: "Unused balance refunded",
        businessAction:
          "Unused balance was refunded to the user. Amount already released to the merchant cannot be refunded.",
        txHash: order.refundTxHash || tx.txHash,
        status: txStatus(tx),
        from: escrowContract,
        to: userWallet,
        amountUsdt: refundAmount,
        userWalletAddress: userWallet,
        merchantWalletAddress: merchantWallet,
        escrowContractAddress: escrowContract,
        usdtTokenContractAddress: USDT_CONTRACT,
        relatedPlan,
        timestamp: tx.timestamp || order.refundedAt || order.startAt,
        blockNumber: tx.blockNumber || "",
        network: tx.network || DEMO_NETWORK,
        gasFeeUsdt: tx.gasFeeUsdt || 0,
        remainingEscrowBalance: 0,
        alreadyReleasedToMerchant: order.amountReleased || 0,
        finalEscrowBalance: 0,
      })
    );
  }

  records.forEach(registerPrototypeTransaction);
  return records;
}

function formatRate(rate) {
  return `${(Number(rate) * 100).toFixed(1)}%`;
}

function formatRoutingRatio(lenderRatio, merchantRatio) {
  return `${Math.round(lenderRatio * 100)}% to lender, ${Math.round(merchantRatio * 100)}% to merchant`;
}

function merchantWalletConnected() {
  return localStorage.getItem(STORAGE_KEYS.merchantWallet) === "connected";
}

function makeFinanceTxRecord(type, amountUsdt, fromAddress, toAddress) {
  return {
    type,
    network: DEMO_NETWORK,
    chainId: "85201",
    token: "USDT",
    tokenContract: USDT_CONTRACT,
    contractAddress: FINANCE_ROUTING_CONTRACT,
    walletAddress: MERCHANT_WALLET,
    amountUsdt: Number(amountUsdt),
    fromAddress,
    toAddress,
    txHash: randomHex(32),
    signature: randomHex(65),
    blockNumber: 5290000 + Math.floor(Math.random() * 260000),
    gasFeeUsdt: 0.22 + Math.random() * 0.18,
    nonce: Math.floor(Math.random() * 900000),
    timestamp: new Date().toISOString(),
    status: "Success",
  };
}

function buildLoanActivationRecord(loan) {
  return makePrototypeTransactionRecord({
    id: `${loan.id}-activation`,
    type: "Repayment Routing Activation Transaction",
    title: "Repayment routing activated",
    businessAction:
      "Merchant accepted the partner financing offer and activated automatic repayment routing from future escrow releases.",
    txHash: loan.activationTxHash,
    status: "Confirmed",
    from: loan.merchantWalletAddress,
    to: loan.financeRoutingContract,
    amountUsdt: loan.advanceAmount,
    token: "USDT",
    merchantWalletAddress: loan.merchantWalletAddress,
    lenderWalletAddress: loan.lenderWalletAddress,
    escrowContractAddress: loan.linkedEscrowContract,
    financeRoutingContractAddress: loan.financeRoutingContract,
    usdtTokenContractAddress: USDT_CONTRACT,
    relatedLoan: loan.id,
    timestamp: loan.activationTx?.timestamp || loan.createdAt,
    blockNumber: loan.activationTx?.blockNumber || "",
    network: loan.activationTx?.network || DEMO_NETWORK,
    gasFeeUsdt: loan.activationTx?.gasFeeUsdt || 0,
    repaymentAmount: 0,
    merchantPayoutAmount: 0,
    remainingLoanBalance: loan.totalRepaymentAmount,
  });
}

function buildLoanFundingRecord(loan) {
  return makePrototypeTransactionRecord({
    id: `${loan.id}-funding`,
    type: "Partner Funding Transaction",
    title: "Partner advance funded",
    businessAction:
      "Partner lender transferred the approved advance amount to the merchant wallet.",
    txHash: loan.fundingTxHash,
    status: "Confirmed",
    from: loan.lenderWalletAddress,
    to: loan.merchantWalletAddress,
    amountUsdt: loan.advanceAmount,
    token: "USDT",
    merchantWalletAddress: loan.merchantWalletAddress,
    lenderWalletAddress: loan.lenderWalletAddress,
    escrowContractAddress: loan.linkedEscrowContract,
    financeRoutingContractAddress: loan.financeRoutingContract,
    usdtTokenContractAddress: USDT_CONTRACT,
    relatedLoan: loan.id,
    timestamp: loan.fundingTx?.timestamp || loan.createdAt,
    blockNumber: loan.fundingTx?.blockNumber || "",
    network: loan.fundingTx?.network || DEMO_NETWORK,
    gasFeeUsdt: loan.fundingTx?.gasFeeUsdt || 0,
    remainingLoanBalance: loan.totalRepaymentAmount,
  });
}

function buildRepaymentRecordTransaction(loan, repayment) {
  return makePrototypeTransactionRecord({
    id: repayment.id,
    type: "Service Release and Auto Repayment Transaction",
    title: `Session ${repayment.sessionNumber} release split`,
    businessAction:
      "Session completed. Escrow release was automatically split between lender repayment and merchant payout.",
    txHash: repayment.txHash,
    status: "Confirmed",
    from: repayment.fromEscrowContract,
    to: `${repayment.toLenderWallet} + ${repayment.toMerchantWallet}`,
    amountUsdt: repayment.escrowReleaseAmount,
    token: "USDT",
    merchantWalletAddress: loan.merchantWalletAddress,
    lenderWalletAddress: loan.lenderWalletAddress,
    escrowContractAddress: loan.linkedEscrowContract,
    financeRoutingContractAddress: loan.financeRoutingContract,
    usdtTokenContractAddress: USDT_CONTRACT,
    relatedLoan: loan.id,
    relatedSession: `Session ${repayment.sessionNumber}`,
    timestamp: repayment.timestamp,
    blockNumber: repayment.blockNumber || "",
    network: repayment.network || DEMO_NETWORK,
    gasFeeUsdt: repayment.gasFeeUsdt || 0,
    repaymentAmount: repayment.repaidToLender,
    merchantPayoutAmount: repayment.paidToMerchant,
    remainingLoanBalance: repayment.remainingLoanBalance,
  });
}

function buildLoanFullyRepaidRecord(loan) {
  if (loan.status !== "Fully Repaid") {
    return null;
  }
  const lastRepayment = loan.repaymentRecords[loan.repaymentRecords.length - 1];

  return makePrototypeTransactionRecord({
    id: `${loan.id}-fully-repaid`,
    type: "Loan Fully Repaid Status Record",
    title: "Loan fully repaid",
    businessAction:
      "The financing balance reached zero. Future completed-service escrow releases go fully to the merchant.",
    txHash: loan.fullyRepaidTxHash || lastRepayment?.txHash,
    status: "Confirmed",
    from: loan.financeRoutingContract,
    to: loan.merchantWalletAddress,
    amountUsdt: 0,
    token: "USDT",
    merchantWalletAddress: loan.merchantWalletAddress,
    lenderWalletAddress: loan.lenderWalletAddress,
    escrowContractAddress: loan.linkedEscrowContract,
    financeRoutingContractAddress: loan.financeRoutingContract,
    relatedLoan: loan.id,
    timestamp: loan.repaidAt || lastRepayment?.timestamp || loan.createdAt,
    remainingLoanBalance: 0,
  });
}

function registerLoanTransactions(loan) {
  [buildLoanActivationRecord(loan), buildLoanFundingRecord(loan), buildLoanFullyRepaidRecord(loan)]
    .filter(Boolean)
    .forEach(registerPrototypeTransaction);
  loan.repaymentRecords.forEach((record) => {
    registerPrototypeTransaction(buildRepaymentRecordTransaction(loan, record));
  });
}

function normalizeRepaymentRecord(record, loan) {
  return {
    id: record.id || `${loan.id}-repayment-${record.sessionNumber || 1}`,
    sessionNumber: Number(record.sessionNumber || 1),
    escrowReleaseAmount: Number(record.escrowReleaseAmount || 100),
    repaidToLender: Number(record.repaidToLender || 0),
    paidToMerchant: Number(record.paidToMerchant || 0),
    remainingLoanBalance: Number(record.remainingLoanBalance || 0),
    fromEscrowContract: record.fromEscrowContract || loan.linkedEscrowContract,
    toLenderWallet: record.toLenderWallet || loan.lenderWalletAddress,
    toMerchantWallet: record.toMerchantWallet || loan.merchantWalletAddress,
    txHash: record.txHash || randomHex(32),
    timestamp: record.timestamp || new Date().toISOString(),
    blockNumber: record.blockNumber || 5290000 + Math.floor(Math.random() * 260000),
    network: record.network || DEMO_NETWORK,
    gasFeeUsdt: Number(record.gasFeeUsdt || 0.24),
    explorerLink: record.explorerLink || "#prototype-explorer",
  };
}

function normalizeLoan(loan) {
  const repaymentRecords = (loan.repaymentRecords || []).map((record) =>
    normalizeRepaymentRecord(record, loan)
  );
  const repaidAmount = roundUsdt(
    repaymentRecords.reduce((sum, record) => sum + Number(record.repaidToLender || 0), 0)
  );
  const totalRepaymentAmount = Number(loan.totalRepaymentAmount || 0);
  const outstandingBalance = roundUsdt(Math.max(0, totalRepaymentAmount - repaidAmount));
  const status = outstandingBalance <= 0 && totalRepaymentAmount > 0 ? "Fully Repaid" : loan.status || "Active";

  const normalizedLoan = {
    ...loan,
    merchantName: loan.merchantName || demoMerchant.name,
    merchantWalletAddress: loan.merchantWalletAddress || demoMerchant.walletAddress,
    lenderName: loan.lenderName,
    lenderWalletAddress: loan.lenderWalletAddress,
    advanceAmount: Number(loan.advanceAmount || 0),
    financingFeeRate: Number(loan.financingFeeRate || 0),
    financingFeeAmount: Number(loan.financingFeeAmount || 0),
    totalRepaymentAmount,
    repaidAmount,
    outstandingBalance,
    repaymentRatioToLender: Number(loan.repaymentRatioToLender || 0),
    merchantShareRatio: Number(loan.merchantShareRatio || 0),
    linkedEscrowContract: loan.linkedEscrowContract || PLATFORM_CONTRACT,
    financeRoutingContract: loan.financeRoutingContract || FINANCE_ROUTING_CONTRACT,
    status,
    activationTxHash: loan.activationTxHash,
    fundingTxHash: loan.fundingTxHash,
    repaymentRecords,
    createdAt: loan.createdAt || new Date().toISOString(),
  };

  registerLoanTransactions(normalizedLoan);
  return normalizedLoan;
}

function daysRemaining(order) {
  return Math.max(0, Math.ceil((new Date(order.endAt).getTime() - Date.now()) / DAY_MS));
}

function normalizePlan(order) {
  const totalSessions = Number(order.totalSessions || order.totalUses || order.remainingUses || 1);
  const releasedSessionCount =
    order.sessions?.filter((session) => session.status === "Released").length ?? 0;
  const remainingUses = Number(order.remainingUses ?? totalSessions - releasedSessionCount);
  const usedSessions = Number(order.usedSessions ?? Math.max(0, totalSessions - remainingUses));
  const totalPrice = Number(order.totalPrice || order.amountUsdt || 0);
  const defaultPlatformFees = calculatePlatformFees(totalPrice);
  const platformFees = {
    ...defaultPlatformFees,
    clientCommission: Number(order.clientCommission ?? order.platformFees?.clientCommission ?? defaultPlatformFees.clientCommission),
    escrowProtectionFee: Number(order.escrowProtectionFee ?? order.platformFees?.escrowProtectionFee ?? defaultPlatformFees.escrowProtectionFee),
    totalPlatformFee: Number(order.totalPlatformFee ?? order.platformFees?.totalPlatformFee ?? defaultPlatformFees.totalPlatformFee),
    totalPaidByUser: Number(order.totalPaidByUser ?? order.platformFees?.totalPaidByUser ?? defaultPlatformFees.totalPaidByUser),
    amountLockedInEscrow: Number(order.amountLockedInEscrow ?? order.platformFees?.amountLockedInEscrow ?? totalPrice),
    merchantReceivableAmount: Number(order.merchantReceivableAmount ?? order.platformFees?.merchantReceivableAmount ?? totalPrice),
  };
  const perSessionReleaseAmount = Number(
    order.perSessionReleaseAmount || (totalSessions > 0 ? totalPrice / totalSessions : totalPrice)
  );
  const amountReleased = roundUsdt(order.amountReleased ?? usedSessions * perSessionReleaseAmount);
  const isRefunded = order.status === "Refunded";
  const refundTxHash = order.refundTxHash || order.refundTx?.txHash || "";
  const escrowTx =
    order.escrowTx ||
    order.purchaseTx || {
      type: "Funds locked in escrow",
      network: DEMO_NETWORK,
      chainId: "85201",
      token: "USDT",
      tokenContract: USDT_CONTRACT,
      contractAddress: PLATFORM_CONTRACT,
      walletAddress: localStorage.getItem(STORAGE_KEYS.wallet) || "",
      merchantAddress: order.merchantAddress || randomHex(20),
      amountUsdt: totalPrice,
      txHash: order.purchaseTxHash || randomHex(32),
      signature: randomHex(65),
      blockNumber: 4890000,
      gasFeeUsdt: 0,
      nonce: 0,
      timestamp: order.startAt || new Date().toISOString(),
      status: "Success",
    };
  const walletForOrder = order.walletAddress || order.approveTx?.walletAddress || escrowTx.walletAddress || "";
  const merchantForOrder = order.merchantAddress || escrowTx.merchantAddress || randomHex(20);
  const rawTimeline =
    order.timeline ||
    [
      {
        label: "Plan purchased",
        detail: `${formatUsdt(totalPrice)} approved from wallet`,
        txHash: order.approveTxHash || "",
      },
      {
        label: "Funds locked in escrow",
        detail: `${formatUsdt(totalPrice)} locked in smart contract`,
        txHash: order.purchaseTxHash || escrowTx.txHash,
      },
    ];
  const timeline = rawTimeline.map((item) => ({
    label: item.label || "Business action",
    detail: item.detail || "Escrow transaction record",
    amountUsdt: Number(item.amountUsdt || 0),
    from: item.from || "",
    to: item.to || "",
    txHash: item.txHash || "",
    timestamp: item.timestamp || order.startAt || new Date().toISOString(),
  }));
  const normalizedSessions =
    order.sessions ||
    Array.from({ length: totalSessions }, (_, index) => {
      const released = index < usedSessions;
      return {
        index: index + 1,
        status: released ? "Released" : "Pending",
        releaseTxHash: order.releaseTxHashes?.[index] || "",
        releaseTx: order.releaseTxs?.[index] || null,
      };
    });

  const normalizedOrder = {
    ...order,
    merchantName: order.merchantName || order.businessName || "KAPT merchant",
    packageName: order.packageName || order.planName || "Escrow service plan",
    totalPrice,
    amountUsdt: totalPrice,
    servicePackagePrice: totalPrice,
    clientCommission: platformFees.clientCommission,
    escrowProtectionFee: platformFees.escrowProtectionFee,
    totalPlatformFee: platformFees.totalPlatformFee,
    totalPaidByUser: platformFees.totalPaidByUser,
    amountLockedInEscrow: platformFees.amountLockedInEscrow,
    merchantReceivableAmount: platformFees.merchantReceivableAmount,
    platformFees,
    totalSessions,
    totalUses: totalSessions,
    usedSessions,
    amountReleased: isRefunded ? amountReleased : amountReleased,
    amountLocked: isRefunded ? 0 : roundUsdt(totalPrice - amountReleased),
    refundableBalance: isRefunded ? 0 : roundUsdt(totalPrice - amountReleased),
    perSessionReleaseAmount,
    escrowContractAddress: order.escrowContractAddress || order.purchaseTx?.contractAddress || PLATFORM_CONTRACT,
    approveTxHash: order.approveTxHash || order.approveTx?.txHash || "",
    purchaseTxHash: order.purchaseTxHash || escrowTx.txHash,
    escrowTx,
    purchaseTx: order.purchaseTx || escrowTx,
    releaseTxHashes: order.releaseTxHashes || [],
    releaseTxs: order.releaseTxs || [],
    refundTxHash,
    walletAddress: walletForOrder,
    merchantAddress: merchantForOrder,
    sessions: normalizedSessions,
    refundedToUser: Number(order.refundedToUser || order.refundUsdt || 0),
    timeline,
  };
  normalizedOrder.transactionHistory = normalizeTransactionHistory(normalizedOrder);
  return normalizedOrder;
}

function makeTxRecord(type, amountUsdt, merchantAddress) {
  return {
    type,
    network: DEMO_NETWORK,
    chainId: "85201",
    token: "USDT",
    tokenContract: USDT_CONTRACT,
    contractAddress: PLATFORM_CONTRACT,
    walletAddress: getWalletAddress(),
    merchantAddress,
    amountUsdt: Number(amountUsdt),
    txHash: randomHex(32),
    signature: randomHex(65),
    blockNumber: 4890000 + Math.floor(Math.random() * 400000),
    gasFeeUsdt: 0.28 + Math.random() * 0.16,
    nonce: Math.floor(Math.random() * 900000),
    timestamp: new Date().toISOString(),
    status: "Success",
  };
}

function createOrder(business, plan, approveTx, escrowTx, merchantAddress) {
  const startAt = new Date();
  const endAt = new Date(startAt.getTime() + plan.durationDays * DAY_MS);
  const perSessionReleaseAmount = roundUsdt(plan.perSessionReleaseAmount);
  const userWallet = approveTx.walletAddress;
  const platformFees = plan.platformFees || calculatePlatformFees(plan.usdt);

  const order = {
    id: `KAPT-${Date.now().toString(36).toUpperCase()}`,
    merchantName: business.name,
    businessName: business.name,
    businessActivity: business.activity,
    businessAddress: business.address,
    packageName: plan.name,
    planName: plan.name,
    planKind: plan.kind,
    totalPrice: plan.usdt,
    amountUsdt: plan.usdt,
    servicePackagePrice: plan.usdt,
    amountHkd: Math.round(plan.usdt * 7.8),
    clientCommission: platformFees.clientCommission,
    escrowProtectionFee: platformFees.escrowProtectionFee,
    totalPlatformFee: platformFees.totalPlatformFee,
    totalPaidByUser: platformFees.totalPaidByUser,
    amountLockedInEscrow: platformFees.amountLockedInEscrow,
    merchantReceivableAmount: platformFees.merchantReceivableAmount,
    platformFees,
    durationDays: plan.durationDays,
    totalSessions: plan.totalSessions,
    totalUses: plan.totalSessions,
    usedSessions: 0,
    remainingUses: plan.totalSessions,
    amountLocked: plan.usdt,
    amountReleased: 0,
    refundableBalance: plan.usdt,
    perSessionReleaseAmount,
    startAt: startAt.toISOString(),
    endAt: endAt.toISOString(),
    status: "Active",
    walletAddress: userWallet,
    merchantAddress,
    escrowContractAddress: PLATFORM_CONTRACT,
    approveTxHash: approveTx.txHash,
    purchaseTxHash: escrowTx.txHash,
    approveTx,
    escrowTx,
    purchaseTx: escrowTx,
    releaseTxHashes: [],
    releaseTxs: [],
    refundTx: null,
    refundTxHash: "",
    refundUsdt: 0,
    refundedToUser: 0,
    refundFormula: "",
    sessions: Array.from({ length: plan.totalSessions }, (_, index) => ({
      index: index + 1,
      status: "Pending",
      releaseTxHash: "",
      releaseTx: null,
    })),
    timeline: [
      makeTimelineItem({
        label: "Plan purchased",
        detail: `${formatUsdt(plan.usdt)} approved from wallet`,
        amountUsdt: plan.usdt,
        from: userWallet,
        to: USDT_CONTRACT,
        txHash: approveTx.txHash,
        timestamp: approveTx.timestamp,
      }),
      makeTimelineItem({
        label: "Funds locked in escrow",
        detail: `${formatUsdt(plan.usdt)} locked in smart contract`,
        amountUsdt: plan.usdt,
        from: userWallet,
        to: PLATFORM_CONTRACT,
        txHash: escrowTx.txHash,
        timestamp: escrowTx.timestamp,
      }),
    ],
  };
  order.transactionHistory = normalizeTransactionHistory(order);
  return order;
}

function calculateRefund(order) {
  if (order.status === "Refunded") {
    return {
      amountUsdt: 0,
      amountHkd: 0,
      formula: "This plan has already been refunded.",
      remainingDays: daysRemaining(order),
    };
  }

  const amountUsdt = roundUsdt(order.refundableBalance ?? order.amountLocked ?? 0);

  return {
    amountUsdt,
    amountHkd: Math.round(amountUsdt * 7.8),
    formula: `${formatUsdt(order.totalPrice || order.amountUsdt)} total prepaid - ${formatUsdt(order.amountReleased || 0)} already released to merchant = ${formatUsdt(amountUsdt)} unused balance refundable`,
    remainingDays: daysRemaining(order),
  };
}

function updatePlanCount() {
  const activeCount = walletAddress
    ? myPlans.filter((plan) => plan.status === "Active").length
    : 0;
  if (!planCount) {
    return;
  }
  planCount.textContent = String(activeCount);
  planCount.hidden = activeCount === 0;
}

function openWalletConnectionPanel() {
  const wallet = getWalletAddress();
  refreshTransactionRecords();
  if (!plansPage?.hidden) {
    renderPlans();
  }

  showModal(`
    <span class="modal-kicker success">Connected wallet</span>
    <h2 id="web3-modal-title">Wallet connected</h2>
    <p class="modal-copy">
      Wallet connection is not an on-chain transaction, so no transaction hash
      is generated here.
    </p>
    <div class="tx-success-grid">
      <div><span>Connected wallet</span><strong>${shortAddress(wallet)}</strong></div>
      <div><span>User wallet address</span><code>${wallet}</code></div>
      <div><span>Network</span><strong>${DEMO_NETWORK}</strong></div>
      <div><span>Payment token</span><strong>USDT</strong></div>
      <div><span>Wallet status</span><strong>Connected</strong></div>
    </div>
    <div class="modal-actions">
      <button class="primary-action" type="button" data-modal-close>Done</button>
    </div>
  `);
}

function getFinanceOffer(offerId) {
  return financingOffers.find((offer) => offer.id === offerId) || financingOffers[0];
}

function openFinancingApplicationModal(offerId) {
  const offer = getFinanceOffer(offerId);
  pendingFinanceOfferId = offer.id;
  const isConnected = merchantWalletConnected();
  const canActivate = isConnected && pendingFinanceAccepted;

  showModal(`
    <span class="modal-kicker">Partner financing</span>
    <h2 id="web3-modal-title">Financing Offer Review</h2>
    <p class="modal-copy">
      KAPT does not directly provide loans. This offer is provided by a partner
      lending institution based on verified escrow and fulfilment data.
    </p>
    <div class="tx-success-grid">
      <div><span>Merchant</span><strong>${demoMerchant.name}</strong></div>
      <div><span>Merchant wallet</span><code>${demoMerchant.walletAddress}</code></div>
      <div><span>Selected partner lender</span><strong>${offer.partnerName}</strong></div>
      <div><span>Lender wallet</span><code>${offer.partnerWalletAddress}</code></div>
      <div><span>Advance amount</span><strong>${formatUsdt(offer.advanceAmount)}</strong></div>
      <div><span>Financing fee</span><strong>${formatRate(offer.financingFeeRate)}</strong></div>
      <div><span>Total repayment amount</span><strong>${formatUsdt(offer.totalRepaymentAmount)}</strong></div>
      <div><span>Term</span><strong>${offer.term}</strong></div>
      <div><span>Linked escrow contract</span><code>${PLATFORM_CONTRACT}</code></div>
      <div><span>Finance routing contract</span><code>${FINANCE_ROUTING_CONTRACT}</code></div>
      <div><span>Repayment source</span><strong>Future escrow releases after confirmed services</strong></div>
      <div><span>Repayment routing</span><strong>${formatRoutingRatio(offer.repaymentRatioToLender, offer.merchantShareRatio)}</strong></div>
    </div>
    <div class="finance-protection-note">
      The lender can only receive repayment from completed-service escrow
      releases. The lender cannot access unused customer escrow balance. Unused
      customer balance remains refundable.
    </div>
    <div class="merchant-wallet-status">
      <div>
        <span>Merchant wallet connected</span>
        <strong>${isConnected ? demoMerchant.walletAddress : "Not connected"}</strong>
      </div>
      <div>
        <span>Network</span>
        <strong>${DEMO_NETWORK}</strong>
      </div>
      <div>
        <span>Status</span>
        <strong>${isConnected ? "Connected" : "Waiting for merchant wallet"}</strong>
      </div>
    </div>
    <div class="web3-flow-steps">
      <div class="web3-step ${isConnected ? "is-complete" : ""}">
        <b>1</b>
        <div><strong>Connect merchant wallet</strong><p>No txHash is generated for wallet connection.</p></div>
      </div>
      <div class="web3-step is-complete">
        <b>2</b>
        <div><strong>Review financing offer</strong><p>${offer.partnerName} · ${formatUsdt(offer.advanceAmount)} advance</p></div>
      </div>
      <div class="web3-step ${pendingFinanceAccepted ? "is-complete" : ""}">
        <b>3</b>
        <div><strong>Accept financing terms</strong><p>${formatRoutingRatio(offer.repaymentRatioToLender, offer.merchantShareRatio)}</p></div>
      </div>
    </div>
    <div class="modal-actions">
      <button class="secondary-action" type="button" data-connect-merchant-wallet>
        ${isConnected ? "Merchant Wallet Connected" : "Connect Merchant Wallet"}
      </button>
      <button class="secondary-action" type="button" data-accept-finance-offer ${isConnected ? "" : "disabled"}>
        ${pendingFinanceAccepted ? "Offer Accepted" : "Accept Financing Offer"}
      </button>
      <button class="primary-action" type="button" data-activate-finance-routing ${canActivate ? "" : "disabled"}>
        Activate Smart Contract Repayment Routing
      </button>
    </div>
  `);
}

function connectMerchantWallet() {
  localStorage.setItem(STORAGE_KEYS.merchantWallet, "connected");
  openFinancingApplicationModal(pendingFinanceOfferId);
}

function acceptFinanceOffer() {
  pendingFinanceAccepted = true;
  openFinancingApplicationModal(pendingFinanceOfferId);
}

function createMerchantLoan(offer) {
  const activationTx = makeFinanceTxRecord(
    "Repayment Routing Activation Transaction",
    offer.advanceAmount,
    demoMerchant.walletAddress,
    FINANCE_ROUTING_CONTRACT
  );
  const fundingTx = makeFinanceTxRecord(
    "Partner Funding Transaction",
    offer.advanceAmount,
    offer.partnerWalletAddress,
    demoMerchant.walletAddress
  );
  const createdAt = new Date().toISOString();
  const loan = normalizeLoan({
    id: `LOAN-${Date.now().toString(36).toUpperCase()}`,
    merchantName: demoMerchant.name,
    merchantWalletAddress: demoMerchant.walletAddress,
    lenderName: offer.partnerName,
    lenderWalletAddress: offer.partnerWalletAddress,
    advanceAmount: offer.advanceAmount,
    financingFeeRate: offer.financingFeeRate,
    financingFeeAmount: offer.financingFeeAmount,
    totalRepaymentAmount: offer.totalRepaymentAmount,
    repaidAmount: 0,
    outstandingBalance: offer.totalRepaymentAmount,
    repaymentRatioToLender: offer.repaymentRatioToLender,
    merchantShareRatio: offer.merchantShareRatio,
    linkedEscrowContract: PLATFORM_CONTRACT,
    financeRoutingContract: FINANCE_ROUTING_CONTRACT,
    status: "Active",
    activationTxHash: activationTx.txHash,
    fundingTxHash: fundingTx.txHash,
    activationTx,
    fundingTx,
    repaymentRecords: [],
    createdAt,
  });

  return loan;
}

function activateFinanceRouting() {
  const offer = getFinanceOffer(pendingFinanceOfferId);
  const loan = createMerchantLoan(offer);
  merchantLoans.unshift(loan);
  saveLoans();
  renderLoans();
  pendingFinanceAccepted = false;

  showModal(`
    <span class="modal-kicker success">Routing activated</span>
    <h2 id="web3-modal-title">Repayment Routing Activated</h2>
    <p class="modal-copy">
      The partner financing offer is now active. Future completed-service escrow
      releases can be routed through the finance routing contract.
    </p>
    <div class="web3-flow-steps">
      <div class="web3-step is-complete"><b>1</b><div><strong>Merchant wallet connected</strong><p>${shortAddress(demoMerchant.walletAddress)}</p></div></div>
      <div class="web3-step is-complete"><b>2</b><div><strong>Review financing offer</strong><p>${loan.lenderName}</p></div></div>
      <div class="web3-step is-complete"><b>3</b><div><strong>Accept financing terms</strong><p>${formatUsdt(loan.totalRepaymentAmount)} total repayment</p></div></div>
      <div class="web3-step is-complete"><b>4</b><div><strong>Call Finance Routing Contract</strong><p><code>${loan.activationTxHash}</code></p>${explorerLink(loan.activationTxHash, "View prototype transaction record")}</div></div>
      <div class="web3-step is-complete"><b>5</b><div><strong>Repayment routing activated</strong><p>Future completed-service releases follow the smart contract split.</p></div></div>
    </div>
    <div class="tx-success-grid">
      <div><span>Transaction type</span><strong>Repayment routing activation</strong></div>
      <div><span>Business action</span><strong>Merchant accepted the partner financing offer and activated automatic repayment routing from future escrow releases.</strong></div>
      <div><span>From</span><code>${loan.merchantWalletAddress}</code></div>
      <div><span>To</span><code>${loan.financeRoutingContract}</code></div>
      <div><span>Lender wallet</span><code>${loan.lenderWalletAddress}</code></div>
      <div><span>Linked escrow contract</span><code>${loan.linkedEscrowContract}</code></div>
      <div><span>Advance amount</span><strong>${formatUsdt(loan.advanceAmount)}</strong></div>
      <div><span>Total repayment amount</span><strong>${formatUsdt(loan.totalRepaymentAmount)}</strong></div>
      <div><span>Repayment ratio</span><strong>${formatRoutingRatio(loan.repaymentRatioToLender, loan.merchantShareRatio)}</strong></div>
      <div><span>Status</span><strong>Confirmed</strong></div>
      <div><span>Partner funding transaction</span><code>${loan.fundingTxHash}</code>${explorerLink(loan.fundingTxHash, "View prototype transaction record")}</div>
    </div>
    <div class="modal-actions">
      <button class="secondary-action" type="button" data-view-finance>Back to Finance</button>
      <button class="primary-action" type="button" data-view-loans>Go to My Loans</button>
    </div>
  `);
}

function showModal(content) {
  web3ModalContent.innerHTML = content;
  web3Modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeModal() {
  web3Modal.hidden = true;
  document.body.classList.remove("modal-open");
  pendingPurchase = null;
  pendingRefundId = "";
}

function openPurchaseModal(business, plan) {
  const wallet = getWalletAddress();
  const platformFees = plan.platformFees || calculatePlatformFees(plan.usdt);
  const merchantAddress = randomHex(20);
  const approveTx = makeTxRecord("Approve USDT spending", plan.usdt, merchantAddress);
  const escrowTx = makeTxRecord("Funds locked in escrow", plan.usdt, merchantAddress);
  pendingPurchase = { business, plan, approveTx, escrowTx, merchantAddress };
  registerPrototypeTransaction(
    makePrototypeTransactionRecord({
      id: `pending-${approveTx.txHash}`,
      type: "USDT approve transaction",
      title: "USDT approved",
      businessAction:
        "User approved the escrow contract to spend USDT for the selected service plan.",
      txHash: approveTx.txHash,
      status: txStatus(approveTx),
      from: wallet,
      to: USDT_CONTRACT,
      amountUsdt: plan.usdt,
      userWalletAddress: wallet,
      merchantWalletAddress: merchantAddress,
      escrowContractAddress: PLATFORM_CONTRACT,
      usdtTokenContractAddress: USDT_CONTRACT,
      relatedPlan: `${plan.name} at ${business.name}`,
      timestamp: approveTx.timestamp,
      blockNumber: approveTx.blockNumber,
      network: approveTx.network,
      gasFeeUsdt: approveTx.gasFeeUsdt,
      approvedSpender: PLATFORM_CONTRACT,
    })
  );
  registerPrototypeTransaction(
    makePrototypeTransactionRecord({
      id: `pending-${escrowTx.txHash}`,
      type: "Escrow lock transaction",
      title: "Funds locked in escrow",
      businessAction:
        "User payment was locked in the smart-contract escrow. The merchant has not received the full payment.",
      txHash: escrowTx.txHash,
      status: txStatus(escrowTx),
      from: wallet,
      to: PLATFORM_CONTRACT,
      amountUsdt: plan.usdt,
      userWalletAddress: wallet,
      merchantWalletAddress: merchantAddress,
      escrowContractAddress: PLATFORM_CONTRACT,
      usdtTokenContractAddress: USDT_CONTRACT,
      relatedPlan: `${plan.name} at ${business.name}`,
      timestamp: escrowTx.timestamp,
      blockNumber: escrowTx.blockNumber,
      network: escrowTx.network,
      gasFeeUsdt: escrowTx.gasFeeUsdt,
      remainingEscrowBalance: plan.usdt,
    })
  );

  showModal(`
    <span class="modal-kicker">Smart contract protection</span>
    <h2 id="web3-modal-title">Buy with Wallet</h2>
    <p class="modal-copy">
      Your payment is locked in escrow first. The merchant receives funds only
      after you confirm each completed service.
    </p>
    <div class="contract-summary">
      <div><span>Merchant</span><strong>${business.name}</strong></div>
      <div><span>Package</span><strong>${plan.name}</strong></div>
      <div><span>Package price</span><strong>${plan.price}</strong><small>${plan.hkd}</small></div>
      <div><span>Client-side transaction commission, 0.5%</span><strong>${formatUsdt(platformFees.clientCommission)}</strong></div>
      <div><span>Escrow protection fee, 1%</span><strong>${formatUsdt(platformFees.escrowProtectionFee)}</strong></div>
      <div><span>Total platform fee</span><strong>${formatUsdt(platformFees.totalPlatformFee)}</strong></div>
      <div><span>Total paid by user</span><strong>${formatUsdt(platformFees.totalPaidByUser)}</strong><small>${hkdFromUsdt(platformFees.totalPaidByUser)}</small></div>
      <div><span>Amount locked in escrow</span><strong>${formatUsdt(platformFees.amountLockedInEscrow)}</strong></div>
      <div><span>Per-service release amount</span><strong>${formatUsdt(plan.perSessionReleaseAmount)}</strong></div>
      <div><span>Wallet</span><strong>${shortAddress(wallet)}</strong></div>
      <div><span>Escrow contract</span><code>${PLATFORM_CONTRACT}</code></div>
      <div><span>Refundable unused balance</span><strong>${formatUsdt(plan.usdt)}</strong></div>
      <div><span>Merchant service revenue base</span><strong>${formatUsdt(platformFees.merchantReceivableAmount)}</strong><small>Released gradually after confirmed services</small></div>
    </div>
    <p class="fee-disclaimer">
      Your service payment is locked in escrow. Platform fees are charged
      separately for transaction processing and escrow protection. Platform fees
      are platform revenue and are not counted as merchant service revenue.
    </p>
    <div class="web3-flow-steps">
      <div class="web3-step is-complete">
        <b>1</b>
        <div>
          <strong>Wallet connected</strong>
          <p>${shortAddress(wallet)} is ready to sign.</p>
        </div>
      </div>
      <div class="web3-step is-complete">
        <b>2</b>
        <div>
          <strong>Approve USDT spending</strong>
          <p>USDT allowance approved from your wallet: <code>${approveTx.txHash}</code></p>
          ${explorerLink(approveTx.txHash, "Explorer Link")}
        </div>
      </div>
      <div class="web3-step is-complete">
        <b>3</b>
        <div>
          <strong>Lock funds in escrow contract</strong>
          <p>Full payment locked in escrow contract: <code>${escrowTx.txHash}</code></p>
          ${explorerLink(escrowTx.txHash, "Explorer Link")}
        </div>
      </div>
      <div class="web3-step">
        <b>4</b>
        <div>
          <strong>Plan activated</strong>
          <p>After signing, this plan appears in Myplans with service progress.</p>
        </div>
      </div>
    </div>
    <div class="signature-box">
      <span>Message to sign</span>
      <code>Authorize ${plan.usdt} USDT to be locked in KAPT escrow for ${plan.name} at ${business.name}</code>
    </div>
    <div class="modal-actions">
      <button class="secondary-action" type="button" data-modal-close>Cancel</button>
      <button class="primary-action" type="button" data-sign-purchase>Sign and activate plan</button>
    </div>
  `);
}

function completePurchase() {
  if (!pendingPurchase) {
    return;
  }

  const order = createOrder(
    pendingPurchase.business,
    pendingPurchase.plan,
    pendingPurchase.approveTx,
    pendingPurchase.escrowTx,
    pendingPurchase.merchantAddress
  );
  myPlans.unshift(order);
  savePlans();
  updatePlanCount();
  renderPlans();

  showModal(`
    <span class="modal-kicker success">Transaction success</span>
    <h2 id="web3-modal-title">Purchase completed</h2>
    <p class="modal-copy">
      ${formatUsdt(order.amountLockedInEscrow)} was locked in the escrow contract.
      ${formatUsdt(order.totalPlatformFee)} was charged separately as platform
      revenue and was not transferred to the merchant.
    </p>
    <div class="tx-success-grid">
      <div><span>Package</span><strong>${order.packageName}</strong></div>
      <div><span>Merchant</span><strong>${order.merchantName}</strong></div>
      <div><span>User wallet</span><code>${order.walletAddress}</code></div>
      <div><span>Merchant wallet</span><code>${order.merchantAddress}</code></div>
      <div><span>USDT token contract</span><code>${USDT_CONTRACT}</code></div>
      <div><span>Escrow contract</span><code>${order.escrowContractAddress}</code></div>
      <div><span>Package price</span><strong>${formatUsdt(order.totalPrice)}</strong></div>
      <div><span>Total platform fee</span><strong>${formatUsdt(order.totalPlatformFee)}</strong></div>
      <div><span>Total paid by user</span><strong>${formatUsdt(order.totalPaidByUser)}</strong><small>${hkdFromUsdt(order.totalPaidByUser)}</small></div>
      <div><span>Amount locked in escrow</span><strong>${formatUsdt(order.amountLocked)}</strong></div>
      <div><span>Merchant receivable amount</span><strong>${formatUsdt(order.merchantReceivableAmount)}</strong></div>
      <div><span>Per-service release</span><strong>${formatUsdt(order.perSessionReleaseAmount)}</strong></div>
      <div><span>USDT approve transaction</span><code>${order.approveTxHash}</code>${explorerLink(order.approveTxHash, "Explorer Link")}</div>
      <div><span>Escrow lock transaction</span><code>${order.purchaseTxHash}</code>${explorerLink(order.purchaseTxHash, "Explorer Link")}</div>
    </div>
    <div class="modal-actions">
      <button class="secondary-action" type="button" data-modal-close>Close</button>
      <button class="primary-action" type="button" data-view-plans>View Myplans</button>
    </div>
  `);
}

function renderServiceRows(order) {
  return order.sessions
    .map((session) => {
      const disabled = order.status !== "Active" || session.status !== "Pending";
      return `
        <div class="service-row">
          <div>
            <strong>Session ${session.index}</strong>
            <span class="session-pill status-${session.status.toLowerCase()}">${session.status}</span>
          </div>
          <div>
            ${
              session.releaseTxHash
                ? `<span>Service release transaction</span><code>${session.releaseTxHash}</code>${explorerLink(session.releaseTxHash, "Explorer Link")}`
                : `<span>Released after confirmed service</span><p>${formatUsdt(order.perSessionReleaseAmount)} will be released to merchant.</p>`
            }
          </div>
          <button type="button" data-confirm-session="${order.id}" data-session-index="${session.index}" ${disabled ? "disabled" : ""}>
            Confirm Service Completed
          </button>
        </div>
      `;
    })
    .join("");
}

function renderEscrowTimeline(order) {
  return `
    <div class="escrow-timeline">
      ${order.timeline
        .map(
          (item) => `
            <div class="timeline-item">
              <i></i>
              <div>
                <strong>${item.label}</strong>
                <p>${item.detail}</p>
                <div class="timeline-meta">
                  <span><b>Amount</b>${item.amountUsdt ? formatUsdt(item.amountUsdt) : "No transfer"}</span>
                  <span><b>From</b>${item.from ? `<code>${item.from}</code>` : "Off-chain confirmation"}</span>
                  <span><b>To</b>${item.to ? `<code>${item.to}</code>` : "Service record"}</span>
                  <span><b>txHash</b>${item.txHash ? `<code>${item.txHash}</code>` : "No on-chain transaction"}</span>
                  <span><b>Timestamp</b>${new Date(item.timestamp).toLocaleString("en-US")}</span>
                </div>
                ${item.txHash ? explorerLink(item.txHash, timelineExplorerLabel(item)) : ""}
              </div>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderPlans() {
  updatePlanCount();

  if (!plansList) {
    return;
  }

  if (!walletAddress) {
    plansList.innerHTML = `
      <div class="empty-plans">
        <h2>Connect wallet to view Myplans</h2>
        <p>Your package records refresh from the connected wallet, so no orders are shown before wallet login.</p>
        <button type="button" data-connect-wallet-from-plans>Connect My Wallet</button>
      </div>
    `;
    return;
  }

  myPlans = myPlans.filter(planBelongsToConnectedWallet).map(normalizePlan);

  if (myPlans.length === 0) {
    plansList.innerHTML = `
      <div class="empty-plans">
        <h2>No plans yet</h2>
        <p>Select a package from any business and lock funds into escrow to create your first record.</p>
      </div>
    `;
    return;
  }

  plansList.innerHTML = myPlans
    .map((order) => {
      return `
        <article class="plan-card ${order.status === "Refunded" ? "is-refunded" : ""}">
          <div class="plan-card-top">
            <span>${order.status}</span>
            <strong>Smart contract protection</strong>
          </div>
          <h2>${order.merchantName}</h2>
          <p>${order.packageName} · ${order.businessActivity} · ${order.businessAddress}</p>

          <h3 class="escrow-panel-title">Escrow status</h3>
          <div class="escrow-status-grid">
            <div>
              <span>Plan status</span>
              <strong>${order.status}</strong>
            </div>
            <div>
              <span>Total paid</span>
              <strong>${formatUsdt(order.totalPrice)}</strong>
              <small>${hkdFromUsdt(order.totalPrice)}</small>
            </div>
            <div>
              <span>Funds locked in escrow</span>
              <strong>${formatUsdt(order.amountLocked)}</strong>
            </div>
            <div>
              <span>Released to merchant</span>
              <strong>${formatUsdt(order.amountReleased)}</strong>
            </div>
            <div>
              <span>Refundable unused balance</span>
              <strong>${formatUsdt(order.refundableBalance)}</strong>
            </div>
            <div>
              <span>Refunded to user</span>
              <strong>${formatUsdt(order.refundedToUser || 0)}</strong>
            </div>
            <div>
              <span>Sessions used</span>
              <strong>${order.usedSessions} / ${order.totalSessions}</strong>
            </div>
            <div>
              <span>Escrow contract</span>
              <code>${order.escrowContractAddress}</code>
            </div>
          </div>

          <div class="platform-fee-section">
            <h3>Platform fee breakdown</h3>
            <p>
              Platform fees are paid on top of the package price and are not
              deducted from the merchant escrow balance.
            </p>
            <div class="platform-fee-grid">
              <div>
                <span>Client-side transaction commission, 0.5%</span>
                <strong>${formatUsdt(order.clientCommission)}</strong>
              </div>
              <div>
                <span>Escrow protection fee, 1%</span>
                <strong>${formatUsdt(order.escrowProtectionFee)}</strong>
              </div>
              <div>
                <span>Total platform fee</span>
                <strong>${formatUsdt(order.totalPlatformFee)}</strong>
              </div>
              <div>
                <span>Amount locked in escrow</span>
                <strong>${formatUsdt(order.amountLockedInEscrow)}</strong>
              </div>
              <div>
                <span>Merchant receivable amount</span>
                <strong>${formatUsdt(order.merchantReceivableAmount)}</strong>
                <small>Released gradually after confirmed services</small>
              </div>
            </div>
          </div>

          <div class="hash-line">
            <span>Purchase transaction hash</span>
            <code>${order.purchaseTxHash}</code>
            ${explorerLink(order.purchaseTxHash, "Explorer Link")}
          </div>

          <div class="service-progress">
            <div class="section-heading-row">
              <h3>Service Progress</h3>
              <strong>Released after confirmed service</strong>
            </div>
            ${renderServiceRows(order)}
          </div>

          <div class="timeline-section">
            <div class="section-heading-row">
              <h3>Escrow timeline</h3>
              <strong>Web3 transaction history</strong>
            </div>
            ${renderEscrowTimeline(order)}
          </div>

          <div class="plan-actions">
            <button type="button" data-plan-details="${order.id}">Web3 transaction record</button>
            <button type="button" data-plan-refund="${order.id}" ${order.refundableBalance <= 0 || order.status !== "Active" ? "disabled" : ""}>
              Request Refund for Unused Balance
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function confirmServiceCompleted(orderId, sessionIndex) {
  const order = myPlans.find((plan) => plan.id === orderId);
  if (!order || order.status !== "Active") {
    return;
  }

  const session = order.sessions.find((item) => item.index === Number(sessionIndex));
  if (!session || session.status !== "Pending") {
    return;
  }

  const releaseAmount = roundUsdt(Math.min(order.perSessionReleaseAmount, order.amountLocked));
  const releaseTx = makeTxRecord("Service release transaction", releaseAmount, order.merchantAddress);
  session.status = "Released";
  session.releaseTxHash = releaseTx.txHash;
  session.releaseTx = releaseTx;
  order.releaseTxHashes.push(releaseTx.txHash);
  order.releaseTxs.push(releaseTx);
  order.usedSessions += 1;
  order.remainingUses = Math.max(0, order.totalSessions - order.usedSessions);
  order.amountReleased = roundUsdt(order.amountReleased + releaseAmount);
  order.amountLocked = roundUsdt(order.amountLocked - releaseAmount);
  order.refundableBalance = roundUsdt(order.refundableBalance - releaseAmount);
  order.timeline.push(
    makeTimelineItem({
      label: `Service ${session.index} completed`,
      detail: "Confirmed by the user after the appointment.",
      amountUsdt: 0,
      from: order.walletAddress,
      to: order.escrowContractAddress,
      txHash: "",
    }),
    makeTimelineItem({
      label: `${formatUsdt(releaseAmount)} released to merchant`,
      detail: "Smart contract released one service amount to the merchant.",
      amountUsdt: releaseAmount,
      from: order.escrowContractAddress,
      to: order.merchantAddress,
      txHash: releaseTx.txHash,
      timestamp: releaseTx.timestamp,
    })
  );

  if (order.usedSessions >= order.totalSessions || order.amountLocked <= 0) {
    order.status = "Completed";
    order.amountLocked = 0;
    order.refundableBalance = 0;
    order.timeline.push(makeTimelineItem({
      label: "Plan completed",
      detail: "All prepaid services have been confirmed and released.",
      amountUsdt: 0,
      from: order.escrowContractAddress,
      to: order.merchantAddress,
      txHash: "",
    }));
  }

  order.transactionHistory = normalizeTransactionHistory(order);
  savePlans();
  renderPlans();

  showModal(`
    <span class="modal-kicker success">Service release transaction</span>
    <h2 id="web3-modal-title">Service release transaction</h2>
    <p class="modal-copy">
      Session ${session.index} was confirmed. One service amount was released
      from escrow to the merchant wallet.
    </p>
    <div class="tx-success-grid">
      <div><span>Session</span><strong>Session ${session.index}</strong></div>
      <div><span>Release amount</span><strong>${formatUsdt(releaseAmount)}</strong></div>
      <div><span>Released from escrow contract</span><code>${order.escrowContractAddress}</code></div>
      <div><span>Released to merchant wallet</span><code>${order.merchantAddress}</code></div>
      <div><span>Service release transaction</span><code>${releaseTx.txHash}</code></div>
      <div><span>Remaining escrow balance</span><strong>${formatUsdt(order.amountLocked)}</strong></div>
      <div><span>Explorer Link</span>${explorerLink(releaseTx.txHash, "Explorer Link")}</div>
    </div>
    <div class="modal-actions">
      <button class="primary-action" type="button" data-modal-close>Done</button>
    </div>
  `);
}

function openRefundModal(order) {
  const refund = calculateRefund(order);
  pendingRefundId = order.id;

  showModal(`
    <span class="modal-kicker">Refund transaction</span>
    <h2 id="web3-modal-title">Request Refund for Unused Balance</h2>
    <p class="modal-copy">
      Only the unused balance can be refunded. Amount already released to the
      merchant cannot be refunded.
    </p>
    <div class="refund-quote">
      <div><span>Plan</span><strong>${order.packageName}</strong></div>
      <div><span>Released to merchant</span><strong>${formatUsdt(order.amountReleased)}</strong></div>
      <div><span>Funds locked in escrow</span><strong>${formatUsdt(order.amountLocked)}</strong></div>
      <div><span>Refund amount</span><strong>${formatUsdt(refund.amountUsdt)}</strong><small>approx. HK$${refund.amountHkd.toLocaleString("en-US")}</small></div>
    </div>
    <div class="signature-box">
      <span>Refund logic</span>
      <code>${refund.formula}</code>
    </div>
    <div class="modal-actions">
      <button class="secondary-action" type="button" data-modal-close>Cancel</button>
      <button class="primary-action" type="button" data-sign-refund ${refund.amountUsdt <= 0 ? "disabled" : ""}>Sign refund transaction</button>
    </div>
  `);
}

function completeRefund() {
  const order = myPlans.find((plan) => plan.id === pendingRefundId);
  if (!order) {
    return;
  }

  const refund = calculateRefund(order);
  order.status = "Refunded";
  order.refundUsdt = Number(refund.amountUsdt.toFixed(6));
  order.refundFormula = refund.formula;
  order.refundTx = makeTxRecord("Refund", refund.amountUsdt, order.merchantAddress);
  order.refundTxHash = order.refundTx.txHash;
  order.refundedAt = new Date().toISOString();
  order.refundedToUser = refund.amountUsdt;
  order.amountLocked = 0;
  order.refundableBalance = 0;
  order.timeline.push(
    makeTimelineItem({
      label: "Refund requested",
      detail: "User requested unused balance from escrow.",
      amountUsdt: refund.amountUsdt,
      from: order.escrowContractAddress,
      to: order.walletAddress,
      txHash: "",
    }),
    makeTimelineItem({
      label: `${formatUsdt(refund.amountUsdt)} refunded to user`,
      detail: "Smart contract returned the unused balance to the wallet.",
      amountUsdt: refund.amountUsdt,
      from: order.escrowContractAddress,
      to: order.walletAddress,
      txHash: order.refundTxHash,
      timestamp: order.refundTx.timestamp,
    })
  );
  order.transactionHistory = normalizeTransactionHistory(order);
  savePlans();
  renderPlans();

  showModal(`
    <span class="modal-kicker success">Refund success</span>
    <h2 id="web3-modal-title">Refund transaction complete</h2>
    <p class="modal-copy">
      ${formatUsdt(refund.amountUsdt)} (${hkdFromUsdt(refund.amountUsdt)}) has
      been sent back to your wallet through the escrow refund transaction.
    </p>
    <div class="tx-success-grid">
      <div><span>Refund amount</span><strong>${formatUsdt(refund.amountUsdt)}</strong></div>
      <div><span>Refunded from escrow contract</span><code>${order.escrowContractAddress}</code></div>
      <div><span>Refunded to user wallet</span><code>${order.walletAddress}</code></div>
      <div><span>Refund transaction</span><code>${order.refundTx.txHash}</code></div>
      <div><span>Already released to merchant</span><strong>${formatUsdt(order.amountReleased)}</strong></div>
      <div><span>Final escrow balance</span><strong>${formatUsdt(order.amountLocked)}</strong></div>
      <div><span>Plan status</span><strong>${order.status}</strong></div>
      <div><span>Explorer Link</span>${explorerLink(order.refundTx.txHash, "Explorer Link")}</div>
    </div>
    <div class="modal-actions">
      <button class="primary-action" type="button" data-view-plans>Back to Myplans</button>
    </div>
  `);
}

function renderRepaymentRecords(loan) {
  if (loan.repaymentRecords.length === 0) {
    return `
      <div class="empty-repayments">
        <strong>No repayment records yet</strong>
        <p>Confirm a future service release to simulate automatic repayment routing.</p>
      </div>
    `;
  }

  return loan.repaymentRecords
    .map(
      (record) => `
        <article class="repayment-record">
          <div>
            <span>Repayment record ${record.sessionNumber}</span>
            <strong>Session ${record.sessionNumber} completed</strong>
            <p>Escrow release was automatically split between lender and merchant.</p>
          </div>
          <div class="repayment-grid">
            <div><span>Escrow release amount</span><strong>${formatUsdt(record.escrowReleaseAmount)}</strong></div>
            <div><span>Repaid to lender</span><strong>${formatUsdt(record.repaidToLender)}</strong></div>
            <div><span>Paid to merchant</span><strong>${formatUsdt(record.paidToMerchant)}</strong></div>
            <div><span>Remaining loan balance</span><strong>${formatUsdt(record.remainingLoanBalance)}</strong></div>
            <div><span>From</span><code>${record.fromEscrowContract}</code></div>
            <div><span>To lender</span><code>${record.toLenderWallet}</code></div>
            <div><span>To merchant</span><code>${record.toMerchantWallet}</code></div>
            <div><span>Transaction type</span><strong>Service release and auto repayment transaction</strong></div>
            <div><span>txHash</span><code>${record.txHash}</code>${explorerLink(record.txHash, "View prototype transaction record")}</div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderLoans() {
  if (!loansList) {
    return;
  }

  merchantLoans = merchantLoans.map(normalizeLoan);

  if (merchantLoans.length === 0) {
    loansList.innerHTML = `
      <div class="empty-plans">
        <h2>No merchant loans yet</h2>
        <p>Apply for a partner advance from the Finance page to activate smart-contract repayment routing.</p>
      </div>
    `;
    return;
  }

  loansList.innerHTML = merchantLoans
    .map(
      (loan) => `
        <article class="loan-card ${loan.status === "Fully Repaid" ? "is-repaid" : ""}">
          <div class="plan-card-top">
            <span>${loan.status}</span>
            <strong>Partner financing record</strong>
          </div>
          <h2>${loan.merchantName}</h2>
          <p>${loan.lenderName} · ${formatRoutingRatio(loan.repaymentRatioToLender, loan.merchantShareRatio)}</p>
          <div class="loan-metrics">
            <div><span>Lender</span><strong>${loan.lenderName}</strong></div>
            <div><span>Advance received</span><strong>${formatUsdt(loan.advanceAmount)}</strong></div>
            <div><span>Financing fee</span><strong>${formatUsdt(loan.financingFeeAmount)}</strong><small>${formatRate(loan.financingFeeRate)}</small></div>
            <div><span>Total repayment amount</span><strong>${formatUsdt(loan.totalRepaymentAmount)}</strong></div>
            <div><span>Repaid amount</span><strong>${formatUsdt(loan.repaidAmount)}</strong></div>
            <div><span>Outstanding balance</span><strong>${formatUsdt(loan.outstandingBalance)}</strong></div>
            <div><span>Repayment ratio</span><strong>${Math.round(loan.repaymentRatioToLender * 100)}% of each future escrow release</strong></div>
            <div><span>Merchant share</span><strong>${Math.round(loan.merchantShareRatio * 100)}% of each future escrow release</strong></div>
            <div><span>Linked escrow contract</span><code>${loan.linkedEscrowContract}</code></div>
            <div><span>Finance routing contract</span><code>${loan.financeRoutingContract}</code></div>
          </div>
          <div class="hash-line">
            <span>Activation transaction</span>
            <code>${loan.activationTxHash}</code>
            ${explorerLink(loan.activationTxHash, "View activation transaction")}
          </div>
          <div class="hash-line">
            <span>Funding transaction</span>
            <code>${loan.fundingTxHash}</code>
            ${explorerLink(loan.fundingTxHash, "View funding transaction")}
          </div>
          <div class="loan-actions">
            <button type="button" data-loan-tx="${loan.activationTxHash}">View activation transaction</button>
            <button type="button" data-loan-tx="${loan.fundingTxHash}">View funding transaction</button>
            <button type="button" data-toggle-repayments="${loan.id}">View repayment history</button>
            <button type="button" data-confirm-finance-service="${loan.id}" ${loan.status === "Fully Repaid" ? "disabled" : ""}>
              Confirm Future Service Release
            </button>
          </div>
          <section class="repayment-history" data-repayments-for="${loan.id}">
            <div class="section-heading-row">
              <h3>Repayment history</h3>
              <strong>Auto repayment from completed-service releases</strong>
            </div>
            ${renderRepaymentRecords(loan)}
          </section>
        </article>
      `
    )
    .join("");
}

function confirmFinanceServiceRelease(loanId) {
  const loan = merchantLoans.find((item) => item.id === loanId);
  if (!loan || loan.status === "Fully Repaid") {
    return;
  }

  const escrowReleaseAmount = 100;
  const sessionNumber = loan.repaymentRecords.length + 1;
  const repaidToLender = roundUsdt(Math.min(loan.outstandingBalance, escrowReleaseAmount * loan.repaymentRatioToLender));
  const paidToMerchant = roundUsdt(escrowReleaseAmount - repaidToLender);
  const remainingLoanBalance = roundUsdt(Math.max(0, loan.outstandingBalance - repaidToLender));
  const tx = makeFinanceTxRecord(
    "Service Release and Auto Repayment Transaction",
    escrowReleaseAmount,
    loan.linkedEscrowContract,
    `${loan.lenderWalletAddress} + ${loan.merchantWalletAddress}`
  );
  const repayment = normalizeRepaymentRecord(
    {
      id: `${loan.id}-repayment-${sessionNumber}`,
      sessionNumber,
      escrowReleaseAmount,
      repaidToLender,
      paidToMerchant,
      remainingLoanBalance,
      fromEscrowContract: loan.linkedEscrowContract,
      toLenderWallet: loan.lenderWalletAddress,
      toMerchantWallet: loan.merchantWalletAddress,
      txHash: tx.txHash,
      timestamp: tx.timestamp,
      blockNumber: tx.blockNumber,
      network: tx.network,
      gasFeeUsdt: tx.gasFeeUsdt,
      explorerLink: "#prototype-explorer",
    },
    loan
  );

  loan.repaymentRecords.push(repayment);
  loan.repaidAmount = roundUsdt(loan.repaidAmount + repaidToLender);
  loan.outstandingBalance = remainingLoanBalance;
  if (remainingLoanBalance <= 0) {
    loan.status = "Fully Repaid";
    loan.repaidAt = new Date().toISOString();
    loan.fullyRepaidTxHash = repayment.txHash;
  }

  const normalizedLoan = normalizeLoan(loan);
  merchantLoans = merchantLoans.map((item) => (item.id === loan.id ? normalizedLoan : item));
  saveLoans();
  renderLoans();

  showModal(`
    <span class="modal-kicker success">Auto repayment recorded</span>
    <h2 id="web3-modal-title">Service Release and Auto Repayment Transaction</h2>
    <p class="modal-copy">
      Session ${sessionNumber} completed. The escrow release was split by the
      finance routing contract.
    </p>
    <div class="tx-success-grid">
      <div><span>Escrow release amount</span><strong>${formatUsdt(escrowReleaseAmount)}</strong></div>
      <div><span>Repaid to lender</span><strong>${formatUsdt(repaidToLender)}</strong></div>
      <div><span>Paid to merchant</span><strong>${formatUsdt(paidToMerchant)}</strong></div>
      <div><span>Remaining loan balance</span><strong>${formatUsdt(remainingLoanBalance)}</strong></div>
      <div><span>From</span><code>${loan.linkedEscrowContract}</code></div>
      <div><span>To lender</span><code>${loan.lenderWalletAddress}</code></div>
      <div><span>To merchant</span><code>${loan.merchantWalletAddress}</code></div>
      <div><span>txHash</span><code>${repayment.txHash}</code>${explorerLink(repayment.txHash, "View prototype transaction record")}</div>
    </div>
    <div class="modal-actions">
      <button class="secondary-action" type="button" data-view-loans>Back to My Loans</button>
      <button class="primary-action" type="button" data-modal-close>Done</button>
    </div>
  `);
}

function findPrototypeTransaction(txHash) {
  if (transactionRegistry.has(txHash)) {
    return transactionRegistry.get(txHash);
  }

  myPlans = walletAddress
    ? myPlans.filter(planBelongsToConnectedWallet).map(normalizePlan)
    : [];
  for (const order of myPlans) {
    const record = order.transactionHistory?.find((item) => item.txHash === txHash);
    if (record) {
      registerPrototypeTransaction(record);
      return record;
    }
  }

  merchantLoans = merchantLoans.map(normalizeLoan);
  for (const loan of merchantLoans) {
    const records = [
      buildLoanActivationRecord(loan),
      buildLoanFundingRecord(loan),
      buildLoanFullyRepaidRecord(loan),
      ...loan.repaymentRecords.map((record) => buildRepaymentRecordTransaction(loan, record)),
    ].filter(Boolean);
    const record = records.find((item) => item.txHash === txHash);
    if (record) {
      registerPrototypeTransaction(record);
      return record;
    }
  }

  return null;
}

function prototypeExplorerRow(label, value, isCode = false) {
  if (value === undefined || value === null || value === "") {
    return "";
  }

  return `
    <div>
      <span>${label}</span>
      ${isCode ? `<code>${value}</code>` : `<strong>${value}</strong>`}
    </div>
  `;
}

function openPrototypeExplorer(txHash) {
  const record = findPrototypeTransaction(txHash);

  if (!record) {
    showModal(`
      <span class="modal-kicker">Demo Web3 record</span>
      <h2 id="web3-modal-title">Prototype Transaction Record</h2>
      <p class="prototype-note">
        This is a prototype transaction record for demonstration. In a real
        deployment, this link would point to the relevant blockchain explorer.
      </p>
      <div class="prototype-explorer-card">
        <div class="prototype-explorer-header">
          <div>
            <span>Prototype Explorer</span>
            <h3>Transaction Details</h3>
          </div>
          <strong class="status-badge">Not indexed</strong>
        </div>
        <div class="tx-detail-grid">
          ${prototypeExplorerRow("Transaction Hash", txHash, true)}
          ${prototypeExplorerRow("Business Action", "This record is not available in the current prototype session.")}
        </div>
      </div>
      <p class="prototype-bottom-note">
        This is a prototype Web3 transaction record. In a real deployment, this
        record would be verified on-chain through a blockchain explorer.
      </p>
      <div class="modal-actions">
        <button class="primary-action" type="button" data-modal-close>Done</button>
      </div>
    `);
    return;
  }

  showModal(`
    <span class="modal-kicker">Demo Web3 record</span>
    <h2 id="web3-modal-title">Prototype Transaction Record</h2>
    <p class="prototype-note">
      This is a prototype transaction record for demonstration. In a real
      deployment, this link would point to the relevant blockchain explorer.
    </p>
    <div class="prototype-explorer-card">
      <div class="prototype-explorer-header">
        <div>
          <span>Prototype Explorer</span>
          <h3>Transaction Details</h3>
        </div>
        <strong class="status-badge">${record.status}</strong>
      </div>
      <div class="tx-detail-grid">
        ${prototypeExplorerRow("Transaction Hash", record.txHash, true)}
        ${prototypeExplorerRow("Transaction Type", record.type)}
        ${prototypeExplorerRow("Business Action", record.businessAction)}
        ${prototypeExplorerRow("From Address", record.from, true)}
        ${prototypeExplorerRow("To Address", record.to, true)}
        ${prototypeExplorerRow(record.type === "Refund transaction" ? "Refund Amount" : "Amount", record.amount)}
        ${prototypeExplorerRow("Token", record.token)}
        ${prototypeExplorerRow("Approved Spender", record.approvedSpender, true)}
        ${prototypeExplorerRow("Escrow Contract", record.escrowContractAddress, true)}
        ${prototypeExplorerRow("Finance Routing Contract", record.financeRoutingContractAddress, true)}
        ${prototypeExplorerRow("USDT Token Contract", record.usdtTokenContractAddress, true)}
        ${prototypeExplorerRow("Merchant Wallet", record.merchantWalletAddress, true)}
        ${prototypeExplorerRow("Lender Wallet", record.lenderWalletAddress, true)}
        ${prototypeExplorerRow("User Wallet", record.userWalletAddress, true)}
        ${prototypeExplorerRow("Related Plan", record.relatedPlan)}
        ${prototypeExplorerRow("Related Loan", record.relatedLoan)}
        ${prototypeExplorerRow("Related Session", record.relatedSession)}
        ${prototypeExplorerRow("Repayment Amount", record.repaymentAmount)}
        ${prototypeExplorerRow("Merchant Payout Amount", record.merchantPayoutAmount)}
        ${prototypeExplorerRow("Remaining Loan Balance", record.remainingLoanBalance)}
        ${prototypeExplorerRow("Remaining Escrow Balance", record.remainingEscrowBalance)}
        ${prototypeExplorerRow("Already Released To Merchant", record.alreadyReleasedToMerchant)}
        ${prototypeExplorerRow("Final Escrow Balance", record.finalEscrowBalance)}
        ${prototypeExplorerRow("Timestamp", new Date(record.timestamp).toLocaleString("en-US"))}
        ${prototypeExplorerRow("Block Number", record.blockNumber)}
        ${prototypeExplorerRow("Network", record.network)}
        ${prototypeExplorerRow("Gas Fee", record.gasFee)}
      </div>
    </div>
    <p class="prototype-bottom-note">
      This is a prototype Web3 transaction record. In a real deployment, this
      record would be verified on-chain through a blockchain explorer.
    </p>
    <div class="modal-actions">
      <button class="primary-action" type="button" data-modal-close>Done</button>
    </div>
  `);
}

function txRows(tx) {
  return `
    <div><span>Type</span><strong>${tx.type}</strong></div>
    <div><span>Status</span><strong>${txStatus(tx)}</strong></div>
    <div><span>Network</span><strong>${tx.network}</strong></div>
    <div><span>Chain ID</span><strong>${tx.chainId}</strong></div>
    <div><span>Tx hash</span><code>${tx.txHash}</code></div>
    <div><span>Explorer Link</span>${explorerLink(tx.txHash)}</div>
    <div><span>Wallet address</span><code>${tx.walletAddress}</code></div>
    <div><span>Merchant address</span><code>${tx.merchantAddress}</code></div>
    <div><span>Contract address</span><code>${tx.contractAddress}</code></div>
    <div><span>USDT contract</span><code>${tx.tokenContract}</code></div>
    <div><span>Amount</span><strong>${formatUsdt(tx.amountUsdt)}</strong></div>
    <div><span>Gas fee</span><strong>${formatUsdt(tx.gasFeeUsdt)}</strong></div>
    <div><span>Block</span><strong>${tx.blockNumber}</strong></div>
    <div><span>Nonce</span><strong>${tx.nonce}</strong></div>
    <div><span>Signature</span><code>${tx.signature}</code></div>
    <div><span>Timestamp</span><strong>${new Date(tx.timestamp).toLocaleString("en-US")}</strong></div>
  `;
}

function openTransactionModal(order) {
  const releaseSections = (order.releaseTxs || [])
    .map(
      (tx, index) => `
        <h3 class="tx-heading">Release transaction ${index + 1}</h3>
        <div class="tx-detail-grid">${txRows(tx)}</div>
      `
    )
    .join("");

  showModal(`
    <span class="modal-kicker">Web3 escrow transaction record</span>
    <h2 id="web3-modal-title">${order.merchantName}</h2>
    <p class="modal-copy">
      Order ${order.id} · ${order.packageName} · ${order.status}
    </p>
    ${
      order.approveTx
        ? `
          <h3 class="tx-heading">Approve USDT spending</h3>
          <div class="tx-detail-grid">${txRows(order.approveTx)}</div>
        `
        : ""
    }
    <h3 class="tx-heading">Funds locked in escrow</h3>
    <div class="tx-detail-grid">${txRows(order.escrowTx || order.purchaseTx)}</div>
    ${releaseSections}
    ${
      order.refundTx
        ? `
          <h3 class="tx-heading">Refund transaction</h3>
          <div class="tx-detail-grid">${txRows(order.refundTx)}</div>
          <div class="signature-box">
            <span>Refund formula</span>
            <code>${order.refundFormula}</code>
          </div>
        `
        : ""
    }
    <div class="modal-actions">
      <button class="primary-action" type="button" data-modal-close>Done</button>
    </div>
  `);
}

if (workMenu && workMenuTrigger) {
  workMenuTrigger.addEventListener("click", () => {
    const isOpen = workMenu.classList.toggle("is-open");
    workMenuTrigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!workMenu.contains(event.target)) {
      workMenu.classList.remove("is-open");
      workMenuTrigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      workMenu.classList.remove("is-open");
      workMenuTrigger.setAttribute("aria-expanded", "false");
      workMenuTrigger.focus();
    }
  });
}

function showHome() {
  heroSection.hidden = false;
  siteFooter.hidden = false;
  searchPage.hidden = true;
  businessDetail.hidden = true;
  plansPage.hidden = true;
  financePage.hidden = true;
  myLoansPage.hidden = true;
  listBusinessPage.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showSearch() {
  heroSection.hidden = true;
  siteFooter.hidden = true;
  searchPage.hidden = false;
  businessDetail.hidden = true;
  plansPage.hidden = true;
  financePage.hidden = true;
  myLoansPage.hidden = true;
  listBusinessPage.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderBusinesses();
}

function showPlans() {
  heroSection.hidden = true;
  searchPage.hidden = true;
  businessDetail.hidden = true;
  siteFooter.hidden = true;
  plansPage.hidden = false;
  financePage.hidden = true;
  myLoansPage.hidden = true;
  listBusinessPage.hidden = true;
  if (walletAddress) {
    refreshTransactionRecords();
  }
  renderPlans();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showFinance() {
  heroSection.hidden = true;
  searchPage.hidden = true;
  businessDetail.hidden = true;
  plansPage.hidden = true;
  siteFooter.hidden = true;
  financePage.hidden = false;
  myLoansPage.hidden = true;
  listBusinessPage.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showMyLoans() {
  heroSection.hidden = true;
  searchPage.hidden = true;
  businessDetail.hidden = true;
  plansPage.hidden = true;
  siteFooter.hidden = true;
  financePage.hidden = true;
  myLoansPage.hidden = false;
  listBusinessPage.hidden = true;
  renderLoans();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showListBusiness() {
  heroSection.hidden = true;
  searchPage.hidden = true;
  businessDetail.hidden = true;
  plansPage.hidden = true;
  siteFooter.hidden = true;
  financePage.hidden = true;
  myLoansPage.hidden = true;
  listBusinessPage.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showBusinessDetail(business) {
  const contactSlug = slugify(business.name);
  const phoneTail = String(Math.round((business.distance + Number(business.rating)) * 1000)).padStart(4, "0");
  currentBusiness = business;

  heroSection.hidden = true;
  siteFooter.hidden = true;
  searchPage.hidden = true;
  businessDetail.hidden = false;
  plansPage.hidden = true;
  financePage.hidden = true;
  myLoansPage.hidden = true;
  listBusinessPage.hidden = true;

  detailHeroImage.src = business.image;
  detailHeroImage.alt = `${business.name} studio`;
  detailHeroImage.style.objectPosition = business.pos;

  detailContact.innerHTML = `
    <div class="contact-row">
      <span aria-hidden="true">⌁</span>
      <p>${business.address}</p>
    </div>
    <div class="contact-row">
      <span aria-hidden="true">☎</span>
      <p>+852 3008 ${phoneTail}</p>
    </div>
    <div class="contact-row">
      <span aria-hidden="true">▣</span>
      <p>${contactSlug}.hk</p>
    </div>
    <div class="contact-row">
      <span aria-hidden="true">@</span>
      <p>@${contactSlug}</p>
    </div>
  `;

  detailInfoSection.innerHTML = `
    <div class="detail-title-row">
      <div>
        <span class="business-type">${business.activity}</span>
        <h2>${business.name}</h2>
        <p class="detail-rating">${business.rating} ★★★★★ (${business.reviews})</p>
      </div>
      <div class="business-logo">${business.name.charAt(0)}</div>
    </div>
    <p>${business.description}</p>
    <p>${business.name} is located in Hong Kong and offers a polished, appointment-ready experience for members looking for dependable ${business.activity.toLowerCase()} sessions.</p>
  `;

  detailScheduleSection.innerHTML = `
    <div class="section-heading-row">
      <h2>Schedule</h2>
      <strong>Thu, Jun 25</strong>
    </div>
    ${renderScheduleRows(business)}
  `;

  detailPackageSection.innerHTML = `
    <div class="section-heading-row">
      <h2>Package</h2>
      <strong>Funds locked in escrow</strong>
    </div>
    <div class="package-grid">${renderPackages(business)}</div>
  `;

  detailReviewsSection.innerHTML = `
    <h2>${business.name} Reviews</h2>
    <div class="review-summary">
      <div>
        <strong>${business.rating}</strong>
        <span>★★★★★</span>
        <p>${business.reviews} ratings</p>
      </div>
      <div class="rating-bars" aria-hidden="true">
        <span><b>5</b><i style="--bar: 88%"></i></span>
        <span><b>4</b><i style="--bar: 16%"></i></span>
        <span><b>3</b><i style="--bar: 4%"></i></span>
        <span><b>2</b><i style="--bar: 0%"></i></span>
        <span><b>1</b><i style="--bar: 0%"></i></span>
      </div>
    </div>
    ${renderReviews(business)}
  `;

  detailScheduleSection.querySelectorAll(".pricing-jump").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#detail-package")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      detailTabs.forEach((tab) =>
        tab.classList.toggle("is-active", tab.getAttribute("href") === "#detail-package")
      );
    });
  });

  detailPackageSection.querySelectorAll("[data-plan-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const plan = packagePricesFor(business)[Number(button.dataset.planIndex)];
      openPurchaseModal(business, plan);
    });
  });

  detailTabs.forEach((tab, index) => tab.classList.toggle("is-active", index === 0));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeFilterMenus(exceptMenu) {
  filterMenus.forEach((menu) => {
    if (menu !== exceptMenu) {
      menu.classList.remove("is-open");
      menu.querySelector(".filter-trigger")?.setAttribute("aria-expanded", "false");
    }
  });
}

function makeChoice(type, value, label) {
  const choice = document.createElement("label");
  choice.className = "filter-choice";
  choice.innerHTML = `<input type="${type}" name="${type === "radio" ? "distance" : value}" value="${value}" /> <span>${label}</span>`;
  return choice;
}

function renderFilterPanels() {
  activityPanel.innerHTML = "";
  activities.forEach((activity) => {
    activityPanel.append(makeChoice("checkbox", activity, activity));
  });

  amenitiesPanel.innerHTML = "";
  amenities.forEach((amenity) => {
    amenitiesPanel.append(makeChoice("checkbox", amenity, amenity));
  });

  distancePanel.innerHTML = "";
  distances.forEach((distance) => {
    const choice = makeChoice("radio", distance.value, distance.label);
    const input = choice.querySelector("input");
    input.checked = distance.value === "auto";
    distancePanel.append(choice);
  });
}

function businessMatchesFilters(business) {
  const matchesCategory =
    searchState.category === "all" || business.category === searchState.category;
  const matchesActivities =
    searchState.activities.size === 0 || searchState.activities.has(business.activity);
  const matchesAmenities =
    searchState.amenities.size === 0 ||
    [...searchState.amenities].every((amenity) => business.amenities.includes(amenity));
  const matchesDistance =
    searchState.distance === "auto" || business.distance <= Number(searchState.distance);

  return matchesCategory && matchesActivities && matchesAmenities && matchesDistance;
}

function renderBusinesses() {
  const filteredBusinesses = businesses.filter(businessMatchesFilters);
  businessResults.innerHTML = "";

  if (filteredBusinesses.length === 0) {
    businessResults.innerHTML = '<p class="empty-results">No Hong Kong businesses match these filters.</p>';
    return;
  }

  filteredBusinesses.forEach((business) => {
    const card = document.createElement("article");
    card.className = "business-card";
    card.dataset.activity = business.activity;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${business.name}`);
    card.innerHTML = `
      <img src="${business.image}" alt="" style="--business-pos: ${business.pos}" />
      <div>
        <span class="business-type">${business.activity}</span>
        <h3>${business.name}</h3>
        <p class="business-address">${business.address}</p>
        <span class="rating">${business.rating} ★ (${business.reviews}) · ${business.distance} km</span>
      </div>
      <p class="business-description">${business.description}</p>
    `;
    card.addEventListener("click", () => showBusinessDetail(business));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showBusinessDetail(business);
      }
    });
    businessResults.append(card);
  });
}

function updateActivityFilters(input) {
  if (input.checked) {
    searchState.activities.add(input.value);
  } else {
    searchState.activities.delete(input.value);
  }
}

function updateAmenityFilters(input) {
  if (input.checked) {
    searchState.amenities.add(input.value);
  } else {
    searchState.amenities.delete(input.value);
  }
}

function setupSearchInteractions() {
  renderFilterPanels();

  searchLink?.addEventListener("click", (event) => {
    event.preventDefault();
    closeFilterMenus();
    showSearch();
  });

  myplansLink?.addEventListener("click", (event) => {
    event.preventDefault();
    closeFilterMenus();
    showPlans();
  });

  financeLink?.addEventListener("click", (event) => {
    event.preventDefault();
    workMenu?.classList.remove("is-open");
    workMenuTrigger?.setAttribute("aria-expanded", "false");
    closeFilterMenus();
    showFinance();
  });

  myLoansLink?.addEventListener("click", (event) => {
    event.preventDefault();
    workMenu?.classList.remove("is-open");
    workMenuTrigger?.setAttribute("aria-expanded", "false");
    closeFilterMenus();
    showMyLoans();
  });

  listBusinessLink?.addEventListener("click", (event) => {
    event.preventDefault();
    workMenu?.classList.remove("is-open");
    workMenuTrigger?.setAttribute("aria-expanded", "false");
    closeFilterMenus();
    showListBusiness();
  });

  brandLink?.addEventListener("click", (event) => {
    event.preventDefault();
    closeFilterMenus();
    showHome();
  });

  backToSearch?.addEventListener("click", () => {
    closeFilterMenus();
    showSearch();
  });

  backToResults?.addEventListener("click", () => {
    closeFilterMenus();
    showSearch();
  });

  backToFinance?.addEventListener("click", () => {
    closeFilterMenus();
    showFinance();
  });

  financePage?.addEventListener("click", (event) => {
    const applyButton = event.target.closest("[data-apply-finance]");
    if (!applyButton) {
      return;
    }

    pendingFinanceAccepted = false;
    openFinancingApplicationModal(applyButton.dataset.applyFinance);
  });

  walletButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openWalletConnectionPanel();
    });
  });

  document.addEventListener("click", (event) => {
    const explorerTarget = event.target.closest("[data-explorer-tx]");
    if (!explorerTarget) {
      return;
    }

    event.preventDefault();
    openPrototypeExplorer(explorerTarget.dataset.explorerTx);
  });

  modalClose?.addEventListener("click", closeModal);

  web3Modal?.addEventListener("click", (event) => {
    if (event.target === web3Modal || event.target.closest("[data-modal-close]")) {
      closeModal();
    }

    if (event.target.closest("[data-sign-purchase]")) {
      const button = event.target.closest("[data-sign-purchase]");
      button.disabled = true;
      button.textContent = "Signing...";
      window.setTimeout(completePurchase, 500);
    }

    if (event.target.closest("[data-view-plans]")) {
      closeModal();
      showPlans();
    }

    if (event.target.closest("[data-sign-refund]")) {
      const button = event.target.closest("[data-sign-refund]");
      button.disabled = true;
      button.textContent = "Signing refund...";
      window.setTimeout(completeRefund, 500);
    }

    if (event.target.closest("[data-connect-merchant-wallet]")) {
      connectMerchantWallet();
    }

    if (event.target.closest("[data-accept-finance-offer]")) {
      acceptFinanceOffer();
    }

    if (event.target.closest("[data-activate-finance-routing]")) {
      const button = event.target.closest("[data-activate-finance-routing]");
      button.disabled = true;
      button.textContent = "Activating...";
      window.setTimeout(activateFinanceRouting, 500);
    }

    if (event.target.closest("[data-view-finance]")) {
      closeModal();
      showFinance();
    }

    if (event.target.closest("[data-view-loans]")) {
      closeModal();
      showMyLoans();
    }
  });

  plansList?.addEventListener("click", (event) => {
    const connectWalletButton = event.target.closest("[data-connect-wallet-from-plans]");
    const detailsButton = event.target.closest("[data-plan-details]");
    const refundButton = event.target.closest("[data-plan-refund]");
    const releaseButton = event.target.closest("[data-confirm-session]");

    if (connectWalletButton) {
      openWalletConnectionPanel();
      return;
    }

    if (detailsButton) {
      const order = myPlans.find((plan) => plan.id === detailsButton.dataset.planDetails);
      if (order) {
        openTransactionModal(order);
      }
    }

    if (refundButton) {
      const order = myPlans.find((plan) => plan.id === refundButton.dataset.planRefund);
      if (order) {
        openRefundModal(order);
      }
    }

    if (releaseButton) {
      confirmServiceCompleted(
        releaseButton.dataset.confirmSession,
        releaseButton.dataset.sessionIndex
      );
    }
  });

  loansList?.addEventListener("click", (event) => {
    const loanTxButton = event.target.closest("[data-loan-tx]");
    const confirmButton = event.target.closest("[data-confirm-finance-service]");
    const toggleButton = event.target.closest("[data-toggle-repayments]");

    if (loanTxButton) {
      openPrototypeExplorer(loanTxButton.dataset.loanTx);
    }

    if (confirmButton) {
      confirmFinanceServiceRelease(confirmButton.dataset.confirmFinanceService);
    }

    if (toggleButton) {
      const panel = loansList.querySelector(
        `[data-repayments-for="${toggleButton.dataset.toggleRepayments}"]`
      );
      panel?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  detailTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      detailTabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    });
  });

  filterMenus.forEach((menu) => {
    const trigger = menu.querySelector(".filter-trigger");
    trigger?.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("is-open");
      closeFilterMenus(menu);
      menu.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.querySelectorAll(".category-option").forEach((option) => {
    option.addEventListener("click", () => {
      searchState.category = option.dataset.category;
      document
        .querySelectorAll(".category-option")
        .forEach((item) => item.classList.toggle("is-selected", item === option));
      categoryLabel.textContent = option.querySelector("strong").textContent;
      closeFilterMenus();
      renderBusinesses();
    });
  });

  activityPanel.addEventListener("change", (event) => {
    if (event.target.matches("input")) {
      updateActivityFilters(event.target);
      renderBusinesses();
    }
  });

  amenitiesPanel.addEventListener("change", (event) => {
    if (event.target.matches("input")) {
      updateAmenityFilters(event.target);
      renderBusinesses();
    }
  });

  distancePanel.addEventListener("change", (event) => {
    if (event.target.matches("input")) {
      searchState.distance = event.target.value;
      distanceLabel.textContent = distances.find((item) => item.value === event.target.value).label;
      renderBusinesses();
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".filter-menu")) {
      closeFilterMenus();
    }
  });
}

const categories = [
  {
    key: "pilates",
    word: "Pilates",
    photos: [
      "assets/pilates-01.png",
      "assets/pilates-03.png",
      "assets/pilates-07.png",
      "assets/pilates-05.png",
      "assets/pilates-02.png",
      "assets/pilates-06.png",
      "assets/pilates-04.png",
    ],
    positions: [
      "center top",
      "center",
      "center 38%",
      "68% center",
      "center",
      "38% center",
      "center",
    ],
  },
  {
    key: "beauty",
    word: "Beauty",
    photos: [
      "assets/beauty-01.png",
      "assets/beauty-03.png",
      "assets/beauty-02.png",
      "assets/beauty-04.png",
      "assets/beauty-05.png",
      "assets/beauty-07.png",
      "assets/beauty-06.png",
    ],
    positions: [
      "center",
      "center",
      "44% center",
      "38% center",
      "center",
      "42% center",
      "center",
    ],
  },
  {
    key: "fitness",
    word: "Fitness",
    photos: [
      "assets/fitness-01.png",
      "assets/fitness-02.png",
      "assets/fitness-03.png",
      "assets/fitness-04.png",
      "assets/fitness-06.png",
      "assets/fitness-07.png",
      "assets/fitness-05.png",
    ],
    positions: [
      "54% center",
      "center",
      "center",
      "43% center",
      "46% center",
      "48% center",
      "center",
    ],
  },
  {
    key: "boxing",
    word: "Boxing",
    photos: [
      "assets/boxing-01.png",
      "assets/boxing-02.png",
      "assets/boxing-05.png",
      "assets/boxing-04.png",
      "assets/boxing-03.png",
      "assets/boxing-06.png",
      "assets/boxing-06.png",
    ],
    positions: [
      "50% center",
      "48% center",
      "center",
      "45% center",
      "52% center",
      "center",
      "center",
    ],
  },
  {
    key: "haircut",
    word: "Hair Cut",
    photos: [
      "assets/haircut-01.png",
      "assets/haircut-07.png",
      "assets/haircut-05.png",
      "assets/haircut-04.png",
      "assets/haircut-02.png",
      "assets/haircut-06.png",
      "assets/haircut-03.png",
    ],
    positions: [
      "54% center",
      "center",
      "50% center",
      "50% center",
      "50% center",
      "center",
      "55% center",
    ],
  },
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeIndex = categories.length - 1;
let isAnimating = false;

categories.flatMap((category) => category.photos).forEach((src) => {
  const image = new Image();
  image.src = src;
});

function setCategory(category) {
  hero.dataset.scene = category.key;
  heroWord.textContent = category.word;
  photoCards.forEach((card, index) => {
    const image = card.querySelector("img");
    image.src = category.photos[index];
    image.style.setProperty("--zoom", "1.02");
    card.style.setProperty("--pos", category.positions[index]);
  });
}

function settle(animation) {
  return animation.finished.catch(() => undefined);
}

async function showNextCategory() {
  if (isAnimating || categories.length < 2) {
    return;
  }

  isAnimating = true;
  const nextIndex = (activeIndex + 1) % categories.length;
  const nextCategory = categories[nextIndex];

  if (reducedMotion) {
    setCategory(nextCategory);
    activeIndex = nextIndex;
    isAnimating = false;
    return;
  }

  hero.classList.add("is-transitioning");

  const wordOut = heroWord.animate(
    [
      { opacity: 1, transform: "translateY(0) scaleX(1.03)" },
      { opacity: 0, transform: "translateY(28px) scaleX(1.03)" },
    ],
    { duration: 260, easing: "cubic-bezier(0.55, 0, 1, 0.45)", fill: "forwards" }
  );

  const eyebrowOut = eyebrow.animate(
    [
      { opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(10px)" },
    ],
    { duration: 220, easing: "ease-in", fill: "forwards" }
  );

  const cardOuts = photoCards.map((card, index) =>
    card.animate(
      [
        { opacity: 1, filter: "blur(0)", transform: "translateY(0) scale(1)" },
        {
          opacity: 0,
          filter: "blur(8px)",
          transform: `translateY(${index % 2 === 0 ? -20 : 20}px) scale(0.96)`,
        },
      ],
      {
        duration: 340,
        delay: index * 34,
        easing: "cubic-bezier(0.55, 0, 1, 0.45)",
        fill: "forwards",
      }
    )
  );

  await Promise.all([settle(wordOut), settle(eyebrowOut), ...cardOuts.map(settle)]);
  [wordOut, eyebrowOut, ...cardOuts].forEach((animation) => animation.cancel());

  photoCards.forEach((card) => {
    card.style.opacity = "0";
  });
  setCategory(nextCategory);

  const wordIn = heroWord.animate(
    [
      { opacity: 0, transform: "translateY(-28px) scaleX(1.03)" },
      { opacity: 1, transform: "translateY(0) scaleX(1.03)" },
    ],
    { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );

  const eyebrowIn = eyebrow.animate(
    [
      { opacity: 0, transform: "translateY(-10px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );

  const cardIns = photoCards.map((card, index) =>
    card.animate(
      [
        {
          opacity: 0,
          filter: "blur(8px)",
          transform: `translateY(${index % 2 === 0 ? -24 : 24}px) scale(0.96)`,
        },
        { opacity: 1, filter: "blur(0)", transform: "translateY(0) scale(1)" },
      ],
      {
        duration: 600,
        delay: 90 + index * 46,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    )
  );

  await Promise.all([settle(wordIn), settle(eyebrowIn), ...cardIns.map(settle)]);
  [wordIn, eyebrowIn, ...cardIns].forEach((animation) => animation.cancel());

  photoCards.forEach((card) => {
    card.style.opacity = "";
  });
  activeIndex = nextIndex;
  hero.classList.remove("is-transitioning");
  isAnimating = false;
}

setupSearchInteractions();
updateWalletButtons();
updatePlanCount();
setCategory(categories[activeIndex]);
window.setInterval(showNextCategory, 8000);
