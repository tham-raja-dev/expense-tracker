const categories = [
  { id: "food", name: "Food & drink", color: "#dd877f", icon: "utensils" },
  { id: "home", name: "Home bills", color: "#6ebbb1", icon: "plug" },
  { id: "transport", name: "Transportation", color: "#91acc6", icon: "bus" },
  { id: "entertainment", name: "Entertainment", color: "#e4ba45", icon: "ticket" },
  { id: "fitness", name: "Health & fitness", color: "#91bb98", icon: "dumbbell" },
  { id: "travel", name: "Travel", color: "#de9869", icon: "plane" },
  { id: "education", name: "Education", color: "#8d9fd9", icon: "graduation-cap" },
  { id: "healthcare", name: "Healthcare", color: "#82b58d", icon: "heart-pulse" },
  { id: "technology", name: "Technology", color: "#c4a6d7", icon: "laptop" },
  { id: "finance", name: "Finance", color: "#8ec8c3", icon: "wallet" },
  { id: "investments", name: "Investments", color: "#d4c8a3", icon: "chart-line" },
  { id: "personal", name: "Personal Development", color: "#b4bee4", icon: "book-open" },
  { id: "unassigned", name: "Uncategorised", color: "#b3acb6", icon: "tag" },
];

const months = [
  { name: "Jul", total: 194000 }, { name: "Aug", total: 237800 },
  { name: "Sep", total: 245000 }, { name: "Oct", total: 227000 },
  { name: "Nov", total: 261000 },
];
const monthNumber = { Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const monthLabel = { Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December" };
const seed = [
  ["Corner Café", 450, "food", "22", "UPI/CORNER CAFE/BLR"],
  ["Namdhari's Fresh", 8500, "food", "02", "NAMDHARI'S FRESH INDIRANAGAR"],
  ["Swiggy", 1200, "food", "03", "SWIGGY / BENGALURU"],
  ["Dinner at Oota", 3500, "food", "04", "POS/RESTAURANT OOTA"],
  ["Thom's Bakery", 650, "food", "05", "THOMS BAKERY"],
  ["Supermarket", 17500, "food", "06", "RELIANCE FRESH"],
  ["Fruit shop", 2200, "food", "07", "UPI/FRUIT CORNER"],
  ["Weekend dinner", 9000, "food", "08", "POS/RESTAURANT"],
  ["Grocery top-up", 2000, "food", "09", "UPI/GROCERY STORE"],
  ["Monthly bus pass", 1200, "transport", "21", "BMTC MONTHLY PASS"],
  ["Cab ride", 650, "transport", "11", "UBER INDIA SYSTEMS"],
  ["Fuel", 2300, "transport", "12", "HPCL FUEL STATION"],
  ["Metro card", 850, "transport", "13", "NAMA METRO"],
  ["Movie tickets", 600, "entertainment", "21", "BOOKMYSHOW"],
  ["Streaming plan", 650, "entertainment", "15", "NETFLIX.COM"],
  ["Live show tickets", 7250, "entertainment", "16", "PAYTM INSIDER"],
  ["Electricity bill", 2700, "home", "22", "BESCOM ONLINE PAYMENT"],
  ["Internet subscription", 800, "home", "18", "ACT FIBERNET BILLDESK"],
  ["Phone bill", 500, "home", "19", "AIRTEL POSTPAID"],
  ["Home repair", 8000, "home", "20", "UPI/HOME MAINTENANCE"],
  ["Pharmacy", 400, "healthcare", "12", "APOLLO PHARMACY 0091"],
  ["Clinic visit", 2500, "healthcare", "19", "CLINIC CARD PAYMENT"],
  ["Lab tests", 4300, "healthcare", "18", "DIAGNOSTIC CENTRE"],
  ["Unknown merchant", 4500, null, "17", "UPI/MERCHANT 8841"],
  ["Unclear card payment", 8000, null, "16", "POS/REF 018242"],
  ["Unrecognised UPI", 2500, null, "15", "UPI/884193/BLR"],
  ["Weekend stay", 25000, "travel", "14", "HOTEL RESERVATION"],
  ["Course fee", 8000, "education", "13", "ONLINE COURSE PAYMENT"],
  ["Gym membership", 3000, "fitness", "01", "CULT FIT MEMBERSHIP"],
  ["Laptop accessories", 7500, "technology", "02", "CROMA DIGITAL"],
  ["Loan repayment", 15000, "finance", "03", "HDFC LOAN PAYMENT"],
  ["Investment transfer", 20000, "investments", "04", "BROKERAGE TRANSFER"],
  ["Workshop", 8800, "personal", "05", "DESIGN WORKSHOP FEE"],
];

function makeMonth(month, target, monthNumber, prefix = month.toLowerCase(), rows = seed) {
  const categoriesForVariation = ["food","home","transport","entertainment","fitness","travel","education","healthcare","technology","finance","investments","personal","unassigned"];
  const weighted = rows.map(row => {
    const categoryIndex = categoriesForVariation.indexOf(row[2] || "unassigned");
    const variation = 1 + Math.sin(monthNumber * 1.13 + categoryIndex * .79) * .18;
    return { row, weight: row[1] * variation };
  });
  const base = weighted.reduce((sum, item) => sum + item.weight, 0);
  const scaled = weighted.map(({ row, weight }) => ({ row, amount: Math.max(100, Math.round(weight * target / base / 10) * 10) }));
  scaled[scaled.length - 1].amount += target - scaled.reduce((sum, item) => sum + item.amount, 0);
  const referenceAmounts = month === "Nov" ? { "Corner Café": 450 } : {};
  let amountRebalanced = 0;
  scaled.forEach(item => {
    const referenceAmount = referenceAmounts[item.row[0]];
    if (referenceAmount !== undefined) {
      amountRebalanced += item.amount - referenceAmount;
      item.amount = referenceAmount;
    }
  });
  scaled[scaled.length - 1].amount += amountRebalanced;
  const weekTotals = [0, 0, 0, 0];
  const weekTargets = [0.22, 0.18, 0.32, 0.28].map(share => target * share);
  const weekByTransaction = Array(scaled.length);
  scaled.map((item, index) => ({ ...item, index }))
    .sort((a, b) => b.amount - a.amount)
    .forEach(({ amount, index }) => {
      const rotation = monthNumber % 4;
      const week = Array.from({ length: 4 }, (_, i) => (i + rotation) % 4)
        .sort((a, b) => weekTotals[a] / weekTargets[a] - weekTotals[b] / weekTargets[b])[0];
      weekByTransaction[index] = week;
      weekTotals[week] += amount;
    });
  const records = scaled.map(({ row, amount }, i) => {
    const profileDays = month === "Nov" ? { "Corner Café": 22, "Electricity bill": 22, "Movie tickets": 21, "Monthly bus pass": 21 } : {};
    const day = profileDays[row[0]] || weekByTransaction[i] * 7 + 1 + ((i * 3 + monthNumber) % 7);
    return {
      id: `${prefix}-${i + 1}`, merchant: row[0], amount, category: row[2], day: String(day).padStart(2, "0"),
      description: row[4], month, year: 2026, source: "HDFC Millennia ···· 0421",
      type: "Card payment", reference: `HDFC•••${7814 + i}`,
      date: `2026-${String(monthNumber).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    };
  });
  return records;
}
const transactions = months.flatMap(m => makeMonth(m.name, m.total, monthNumber[m.name]));
const decemberSample = makeMonth("Dec", 271000, monthNumber.Dec, "dec", seed.slice(0, 18));
const state = {
  page: "home", selectedMonth: "Sep", showAllHomeCategories: false, transactions, categories: categories.map(c => ({ ...c })),
  receiptIds: [], receiptIndex: 0, receiptBackPage: "home", receiptDirection: 0,
  selectedInsight: null, homeIntroPending: true,
  categoryFilter: "all", monthFilter: "all", bankFilter: "all", cardFilter: "all", query: "", toast: "",
};
const app = document.querySelector("#app");
const money = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const fullMoney = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
const safe = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const category = id => state.categories.find(c => c.id === id) || state.categories.find(c => c.id === "unassigned");
const monthOf = date => new Date(`${date}T12:00:00`).toLocaleDateString("en-US", { month: "short" });
const shortDate = date => new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

function icon(name, size = 20) {
  const aliases = {
    home: "house", person: "user", back: "chevron-left", next: "chevron-right",
    chevron: "chevron-right", down: "chevron-down",
  };
  const asset = new URL(`./assets/coolicons/line/${aliases[name] || name}.svg`, document.baseURI);
  return `<span class="cool-icon" style="--cool-icon:url('${asset.href}');--cool-size:${size}px" aria-hidden="true"></span>`;
}
function categoryIcon(category, size = 16) {
  return icon(category.icon || "tag", size);
}

function nav() {
  const items = [["home", "Home", "home"], ["upload", "Upload", "upload"], ["profile", "Profile", "person"]];
  return `<nav class="bottom-nav" aria-label="Main navigation">
    ${items.map(([page, label, glyph]) => `<button class="nav-item" data-page="${page}" ${state.page === page ? 'aria-current="page"' : ""}>
      <span class="nav-item-pill">${icon(glyph, 20)}<span>${label}</span></span>
    </button>`).join("")}
  </nav>`;
}
function header(title, backPage = "home", right = "") {
  return `<header class="screen-header"><button class="back-button" data-page="${backPage}" aria-label="Back">${icon("back", 20)}</button><h1>${title}</h1>${right}</header>`;
}
function render() {
  const primaryPages = ["home", "upload", "profile"].includes(state.page);
  app.innerHTML = `<main class="app-shell ${state.page}-screen">${pageContent()}${primaryPages ? nav() : ""}${state.toast ? `<div class="toast" role="status">${safe(state.toast)}</div>` : ""}</main>`;
  if (state.page === "home") state.homeIntroPending = false;
  state.receiptDirection = 0;
  bindEvents();
}
function pageContent() {
  if (state.page === "upload") return uploadPage();
  if (state.page === "profile") return profilePage();
  if (state.page === "transactions") return transactionsPage();
  if (state.page === "trends") return trendsPage();
  if (state.page === "detail" || state.page === "review") return receiptPage();
  return homePage();
}
function monthTransactions(month = state.selectedMonth) { return state.transactions.filter(t => t.month === month); }
function monthTotal(month = state.selectedMonth) { return monthTransactions(month).reduce((sum, t) => sum + t.amount, 0); }
function visibleMonths() {
  const available = state.transactions.some(t => t.month === "Dec") ? [...months, { name: "Dec", total: monthTotal("Dec") }] : months;
  // Keep the latest month first, matching the user's updated month-card exploration.
  return available.slice().reverse();
}
function monthStrip() {
  const data = visibleMonths().reverse();
  const maxTotal = Math.max(1, ...data.map(m => m.total));
  const introClass = state.homeIntroPending ? " is-intro" : "";
  return `<div class="month-strip${introClass}" role="group" aria-label="Monthly spending overview">
    ${data.map((m, index) => `<button class="month-tile" data-month="${m.name}" title="${monthLabel[m.name]} · ${money(m.total)}" aria-label="${monthLabel[m.name]}, total ${money(m.total)}" aria-pressed="${state.selectedMonth === m.name}">
      <span class="month-bar-track" aria-hidden="true"><i style="height:${Math.round(m.total / maxTotal * 56)}px;--bar-delay:${index * 26}ms"></i></span>
      <span>${m.name.toLowerCase()}</span>
    </button>`).join("")}
  </div>`;
}
function dailyTotals(month) {
  const dayCount = new Date(2026, monthNumber[month], 0).getDate();
  const totals = Array(dayCount).fill(0);
  monthTransactions(month).forEach(t => { totals[Number(t.day) - 1] += t.amount; });
  return totals;
}
function homePage() {
  const total = monthTotal();
  const periodList = visibleMonths();
  const index = periodList.findIndex(m => m.name === state.selectedMonth);
  const previous = index >= 0 && index < periodList.length - 1 ? monthTotal(periodList[index + 1].name) : 0;
  const delta = previous ? Math.round((total - previous) / previous * 100) : 0;
  const previousMonth = periodList[index + 1]?.name;
  const groups = state.categories.map(c => {
    const amount = monthTransactions().filter(t => (t.category || "unassigned") === c.id).reduce((sum,t) => sum + t.amount, 0);
    const previousAmount = previousMonth ? state.transactions.filter(t => t.month === previousMonth && (t.category || "unassigned") === c.id).reduce((sum,t) => sum + t.amount, 0) : 0;
    const change = previousAmount ? Math.round((amount - previousAmount) / previousAmount * 1000) / 10 : null;
    return { ...c, amount, change };
  }).filter(c => c.amount > 0).sort((a, b) => b.amount - a.amount);
  const totals = dailyTotals(state.selectedMonth);
  const maxDailyTotal = Math.max(1, ...totals);
  const visibleGroups = state.showAllHomeCategories ? groups : groups.slice(0, 6);
  const homeLabels = {food:"Food",transport:"Commute",home:"Utilities",healthcare:"Healthcare",unassigned:"Uncategorised"};
  return `<section class="home-content">
    <div class="home-overview">
      ${monthStrip()}
      <button class="insights-button" data-page="trends">${icon("chart-line", 20)}<span>Insights</span></button>
    </div>
    <div class="month-heading"><h1>${monthLabel[state.selectedMonth]}</h1></div>
    <div class="total-line"><strong>${money(total)}</strong>${previous ? `<span class="change-badge">${delta >= 0 ? "+" : "−"}${Math.abs(delta)}%</span>` : ""}</div>
    <div class="daily-chart" role="group" aria-label="Daily spending for ${monthLabel[state.selectedMonth]}">
      ${totals.map((amount, index) => {
        const height = Math.max(5, Math.round(amount / maxDailyTotal * 176));
        const label = `${index + 1} ${state.selectedMonth}: ${money(amount)}`;
        return `<span class="daily-bar" style="height:${height}px" title="${label}" role="img" aria-label="${label}"></span>`;
      }).join("")}
    </div>
    <section class="breakdown">
      <h2>Breakdown</h2>
      <div class="stacked-bar" role="img" aria-label="Spending by category">${groups.map(c => `<span style="flex-grow:${c.amount / total};background:${c.color}"></span>`).join("")}</div>
      <div class="category-rows">${visibleGroups.map(c => `<button class="home-category" ${c.id === "unassigned" ? 'data-action="review-current"' : `data-category="${c.id}"`}>
        <span class="home-category-icon" style="color:${c.color}">${categoryIcon(c, 24)}</span>
        <span class="category-label">${safe(homeLabels[c.id] || c.name)}</span>
        <strong>${money(c.amount)}</strong>
        <span class="category-change">${c.change === null ? "new" : `${c.change >= 0 ? "+" : "−"}${Math.abs(c.change).toFixed(1)}%`}</span>
      </button>`).join("")}</div>
      ${groups.length > 6 ? `<button class="show-all-categories" data-action="toggle-home-categories" aria-expanded="${state.showAllHomeCategories}">${state.showAllHomeCategories ? "Show fewer" : `See all ${groups.length} categories`} ${icon(state.showAllHomeCategories ? "chevron-up" : "chevron-down", 16)}</button>` : ""}
    </section>
  </section>`;
}
function uploadPage() {
  return `<section class="upload-content"><div class="upload-heading"><h1>Upload</h1><p>Bring in a statement to start sorting your spending.</p></div><div class="upload-card"><div class="upload-icon">${icon("upload",26)}</div><h2>Choose a statement</h2><p>Statement uploads are not enabled in this preview. Your real bank data needs sign-in and secure cloud storage first.</p><button class="upload-disabled" disabled>${icon("upload", 18)} Choose statement</button></div><div class="or-divider"><span>OR TRY THE FLOW</span></div><div class="sample-card"><span class="sample-icon">${icon("receipt",22)}</span><span><strong>December sample statement</strong><small>${decemberSample.length} fictional transactions · INR</small></span><em>Sample</em></div><button class="primary-action" data-action="start-sample">${icon("receipt", 18)} Review sample transactions</button><p class="privacy-note">Only fictional data is used in this preview.</p></section>`;
}
function profilePage() {
  const monthRows = state.transactions.filter(t=>t.month===state.selectedMonth);
  const referenceOrder = ["Corner Café", "Electricity bill", "Movie tickets", "Monthly bus pass"];
  const recent = state.selectedMonth === "Nov"
    ? referenceOrder.map(name=>monthRows.find(t=>t.merchant===name)).filter(Boolean)
    : monthRows.slice().sort((a,b)=>Number(b.day)-Number(a.day)).slice(0,4);
  const profileLabels = { home: "Utilities", transport: "Transport" };
  const transactionMarkup = (items) => items.map(t=>{const c=category(t.category||"unassigned");return `<button class="profile-transaction" data-transaction="${t.id}"><span><strong>${safe(t.merchant)}</strong><small>−${fullMoney(t.amount)}</small></span><span class="transaction-category" style="--category:${c.color}">${categoryIcon(c, 16)}<em>${safe(profileLabels[c.id]||c.name)}</em></span></button>`;}).join("");
  const groupedRecent = `${transactionMarkup(recent.slice(0,2))}${recent.length>2?`<div class="profile-day-divider">${shortDate(recent[2].date)}</div>${transactionMarkup(recent.slice(2,4))}`:""}`;
  return `<section class="profile-content"><div class="profile-avatar">Y</div><h1>Your account</h1><p class="profile-email">Sample account · sign-in not connected</p><h2 class="list-caption">Transactions</h2><section class="profile-card">${groupedRecent}<button class="all-transactions" data-page="transactions">All transactions ${icon("chevron",17)}</button></section><h2 class="list-caption account-caption">Account</h2><section class="profile-card account-options"><button disabled>Privacy &amp; security ${icon("chevron",17)}</button><button disabled>Log out ${icon("chevron",17)}</button><button class="delete-account" disabled>Delete account ${icon("chevron",17)}</button></section></section>`;
}
function transactionsPage() {
  const filtered = state.transactions.filter(t => (state.monthFilter === "all" || t.month === state.monthFilter) && (state.categoryFilter === "all" || (t.category||"unassigned") === state.categoryFilter) && (state.bankFilter === "all" || t.source.includes(state.bankFilter)) && (state.cardFilter === "all" || t.source.includes(state.cardFilter)) && `${t.merchant} ${t.description}`.toLowerCase().includes(state.query.toLowerCase()));
  const grouped = filtered.reduce((acc,t)=>{const key=`${t.month}-${t.day}`;(acc[key]??=[]).push(t);return acc;},{});
  const monthOrder = Object.fromEntries([...months.map((m,i)=>[m.name,i]),["Dec",5]]);
  return `<div class="list-screen">${header("All transactions")}<div class="filter-row"><label class="filter-select"><span class="sr-only">Category filter</span><select id="category-filter"><option value="all">Category</option>${state.categories.map(c=>`<option value="${c.id}" ${state.categoryFilter===c.id?"selected":""}>${safe(c.name)}</option>`).join("")}</select>${icon("down",16)}</label><label class="filter-select"><span class="sr-only">Month filter</span><select id="month-filter"><option value="all">Month</option>${[...months.map(m=>m.name),...(state.transactions.some(t=>t.month==="Dec")?["Dec"]:[])].map(m=>`<option value="${m}" ${state.monthFilter===m?"selected":""}>${monthLabel[m]}</option>`).join("")}</select>${icon("down",16)}</label><label class="filter-select"><span class="sr-only">Bank filter</span><select id="bank-filter"><option value="all">Bank</option><option value="HDFC" ${state.bankFilter==="HDFC"?"selected":""}>HDFC</option></select>${icon("down",16)}</label><label class="filter-select"><span class="sr-only">Card filter</span><select id="card-filter"><option value="all">Card</option><option value="Millennia" ${state.cardFilter==="Millennia"?"selected":""}>Millennia</option></select>${icon("down",16)}</label></div><div class="transactions-list">${Object.entries(grouped).sort((a,b)=>monthOrder[b[1][0].month]-monthOrder[a[1][0].month]||Number(b[1][0].day)-Number(a[1][0].day)).map(([key,rows])=>`<section class="day-group"><h2>${shortDate(rows[0].date)}</h2>${rows.map(t=>{const c=category(t.category||"unassigned");return `<button class="transaction-row" data-transaction="${t.id}"><span><strong>${safe(t.merchant)}</strong><small>−${fullMoney(t.amount)}</small></span><span class="transaction-category" style="--category:${c.color}">${categoryIcon(c,16)}<em>${safe(c.name)}</em></span></button>`;}).join("")}</section>`).join("")||`<p class="empty-list">No transactions match these filters.</p>`}</div></div>`;
}
function trendsPage() {
  const periodMonths = months.map(month => month.name);
  const foodRows = state.transactions.filter(t => t.category === "food");
  const isGrocery = t => /namdhari|supermarket|fruit shop|grocery/i.test(t.merchant);
  const groceries = foodRows.filter(isGrocery);
  const foodAndDrinks = foodRows.filter(t => !isGrocery(t));
  const totalFor = (rows, month) => rows.filter(t => t.month === month).reduce((sum, t) => sum + t.amount, 0);
  const charts = [
    { id: "all", name: "All expenses", values: periodMonths.map(month => monthTotal(month)) },
    { id: "food", name: "Food & drinks", values: periodMonths.map(month => totalFor(foodAndDrinks, month)) },
    { id: "groceries", name: "Groceries", values: periodMonths.map(month => totalFor(groceries, month)) },
    { id: "entertainment", name: "Entertainment", values: periodMonths.map(month => state.transactions.filter(t => t.month === month && t.category === "entertainment").reduce((sum, t) => sum + t.amount, 0)) },
  ];
  return `<div class="insights-screen">${header("Insights")}<div class="insights-content">${charts.map(chart=>{const avg=Math.round(chart.values.reduce((a,b)=>a+b,0)/chart.values.length);const max=Math.max(...chart.values,1);const selected=state.selectedInsight?.chart===chart.id?state.selectedInsight:null;const selectedIndex=selected?periodMonths.indexOf(selected.month):-1;const headingValue=selectedIndex>=0?`${monthLabel[selected.month]} · ${money(chart.values[selectedIndex])}`:`Avg: ${money(avg)}`;return `<section class="insight-chart"><div class="insight-heading"><h2>${safe(chart.name)}</h2><span>${headingValue}</span></div><div class="mini-bars">${chart.values.map((v,i)=>`<button class="mini-bar ${selected?.month===periodMonths[i]?"selected":""}" data-insight-chart="${chart.id}" data-insight-month="${periodMonths[i]}" aria-pressed="${selected?.month===periodMonths[i]}" style="height:${Math.max(5,Math.round(v/max*98))}px" title="${monthLabel[periodMonths[i]]}: ${money(v)}" aria-label="${monthLabel[periodMonths[i]]}: ${money(v)}"></button>`).join("")}</div></section>`;}).join("")}</div></div>`;
}
function receiptAt(index = state.receiptIndex) {
  return state.transactions.find(row => row.id === state.receiptIds[index]);
}
function openReceipts(page, ids, selectedId, backPage) {
  state.page = page;
  state.receiptIds = ids;
  state.receiptIndex = Math.max(0, ids.indexOf(selectedId));
  state.receiptBackPage = backPage;
  render();
  window.scrollTo(0, 0);
}
function receiptCard(t, position = "") {
  const c = category(t.category);
  const date = shortDate(t.date);
  const year = t.date.slice(0, 4);
  return `<article class="detail-receipt${position ? ` receipt-peek ${position}` : ""}" ${position ? 'aria-hidden="true" inert' : ""}>
    <div class="detail-receipt-summary">
      <h2>${safe(t.merchant)}</h2>
      <p>${safe(t.type)} · ${date}, 4:38 PM</p>
      <strong class="detail-amount">−${fullMoney(t.amount)}</strong>
      <span class="detail-current-category" style="--category:${c.color}">${categoryIcon(c, 16)}<span>${safe(c.name)}</span></span>
    </div>
    <section class="detail-info" aria-label="Transaction information">
      <div><span>Date &amp; time</span><strong>${date} ${year} · 4:38 PM</strong></div>
      <div><span>Paid with</span><strong>${safe(t.source)}</strong></div>
      <div><span>Transaction type</span><strong>${safe(t.type)}</strong></div>
      <div><span>Reference ID</span><strong>${safe(t.reference)}</strong></div>
    </section>
  </article>`;
}
function receiptPage() {
  const reviewing = state.page === "review";
  const title = reviewing ? "Review transactions" : "Transaction details";
  const t = receiptAt();
  if (!t) {
    return `<div class="detail-content">${header(title, state.receiptBackPage)}<div class="done-content"><span class="done-mark">${icon("check", 28)}</span><h2>End of receipts</h2><p>Skipped receipts stay uncategorised and still appear in your totals.</p><button class="primary-action" data-page="home">${icon("chart-line", 18)} View spending</button><button class="secondary-action" data-page="transactions">${icon("receipt", 18)} All transactions</button></div></div>`;
  }
  const previous = receiptAt(state.receiptIndex - 1);
  const next = receiptAt(state.receiptIndex + 1);
  const orderedIds = ["travel", "home", "education", "transport", "healthcare", "entertainment", "technology", "fitness", "finance", "food", "investments", "personal"];
  const options = [...orderedIds.map(id => state.categories.find(item => item.id === id)).filter(Boolean), ...state.categories.filter(item => item.id.startsWith("custom-"))];
  const direction = state.receiptDirection;
  return `<div class="detail-content">
    ${header(title, state.receiptBackPage)}
    <div class="receipt-carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Receipts. Use the left and right arrow keys to move between receipts.">
      <div class="receipt-track${direction ? ` receipt-enter-${direction > 0 ? "next" : "previous"}` : ""}">
        ${previous ? receiptCard(previous, "receipt-before") : ""}
        ${receiptCard(t)}
        ${next ? receiptCard(next, "receipt-after") : ""}
      </div>
    </div>
    <div class="receipt-controls">
      <button class="icon-button" data-action="previous" aria-label="Previous receipt" ${previous ? "" : "disabled"}>${icon("back", 20)}</button>
      <span role="status">${state.receiptIndex + 1} of ${state.receiptIds.length}</span>
      <button class="icon-button" data-action="next" aria-label="${next ? "Next receipt" : "Finish review"}" ${next || reviewing ? "" : "disabled"}>${icon("next", 20)}</button>
    </div>
    <section class="detail-category-grid" aria-label="Choose a category">
      <button class="detail-category-option new-category-option" data-action="new-category">${icon("plus", 18)} New category</button>
      ${options.map(option => `<button class="detail-category-option ${t.category === option.id ? "chosen" : ""}" aria-pressed="${t.category === option.id}" style="--category:${option.color}" data-assign="${option.id}">${categoryIcon(option, 20)}<span>${safe(option.name)}</span></button>`).join("")}
    </section>
  </div>`;
}
function stepReceipt(direction) {
  const index = state.receiptIndex + direction;
  const limit = state.receiptIds.length - (state.page === "review" ? 0 : 1);
  if (index < 0 || index > limit) return false;
  state.receiptIndex = index;
  state.receiptDirection = direction;
  render();
  (app.querySelector(".receipt-carousel") || app.querySelector(".done-content button"))?.focus({preventScroll: true});
  return true;
}
function assignReceipt(id) {
  const receipt = receiptAt();
  if (!receipt) return;
  receipt.category = id;
  if (stepReceipt(1)) window.scrollTo(0, 0);
  else {
    render();
    app.querySelector(`[data-assign="${id}"]`)?.focus({preventScroll: true});
  }
}
function bindEvents() {
  app.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",()=>{state.page=el.dataset.page;render();window.scrollTo(0,0);}));
  app.querySelectorAll("[data-month]").forEach(el=>el.addEventListener("click",()=>{state.selectedMonth=el.dataset.month;render();app.querySelector(`.month-tile[data-month="${state.selectedMonth}"]`)?.focus({preventScroll:true});}));
  app.querySelectorAll("[data-category]").forEach(el=>el.addEventListener("click",()=>{state.categoryFilter=el.dataset.category;state.monthFilter=state.selectedMonth;state.page="transactions";render();window.scrollTo(0,0);}));
  const transactionLinks = [...app.querySelectorAll("[data-transaction]")];
  const transactionIds = transactionLinks.map(el => el.dataset.transaction);
  transactionLinks.forEach(el => el.addEventListener("click", () => {
    openReceipts("detail", transactionIds, el.dataset.transaction, state.page);
  }));
  app.querySelectorAll("[data-assign]").forEach(el => el.addEventListener("click", () => assignReceipt(el.dataset.assign)));
  app.querySelectorAll("[data-insight-chart]").forEach(el=>el.addEventListener("click",()=>{const same=state.selectedInsight?.chart===el.dataset.insightChart&&state.selectedInsight?.month===el.dataset.insightMonth;state.selectedInsight=same?null:{chart:el.dataset.insightChart,month:el.dataset.insightMonth};render();}));
  const actions={
    "start-sample": () => {
      if (!state.transactions.some(t => t.month === "Dec")) {
        state.transactions.push(...decemberSample.map(t => ({...t, category: null})));
      }
      state.selectedMonth = "Dec";
      openReceipts("review", monthTransactions().map(t => t.id), null, "upload");
    },
    "review-current": () => openReceipts("review", monthTransactions()
      .filter(t => !t.category || t.category === "unassigned").map(t => t.id), null, "home"),
    "toggle-home-categories":()=>{state.showAllHomeCategories=!state.showAllHomeCategories;render();},
    "next": () => stepReceipt(1),
    "previous": () => stepReceipt(-1),
    "new-category":openCategoryDialog,
    "add-note":openNoteDialog,
  };
  app.querySelectorAll("[data-action]").forEach(el=>el.addEventListener("click",()=>actions[el.dataset.action]?.()));
  ["category-filter","month-filter","bank-filter","card-filter"].forEach(id=>{const input=app.querySelector(`#${id}`);if(input)input.addEventListener("change",e=>{if(id==="category-filter")state.categoryFilter=e.target.value;if(id==="month-filter")state.monthFilter=e.target.value;if(id==="bank-filter")state.bankFilter=e.target.value;if(id==="card-filter")state.cardFilter=e.target.value;render();});});
  const search=app.querySelector("#txn-search");if(search)search.addEventListener("input",e=>{state.query=e.target.value;const pos=search.selectionStart;render();const next=app.querySelector("#txn-search");next?.focus();next?.setSelectionRange(pos,pos);});
  const carousel = app.querySelector(".receipt-carousel");
  if (carousel) bindReceiptCarousel(carousel);
}
function bindReceiptCarousel(carousel) {
  const track = carousel.querySelector(".receipt-track");
  let start;
  function resetDrag() {
    start = null;
    track.classList.remove("is-dragging");
    track.style.removeProperty("--receipt-drag");
  }
  carousel.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = {x: event.clientX, y: event.clientY, id: event.pointerId};
    carousel.setPointerCapture(event.pointerId);
  });
  carousel.addEventListener("pointermove", event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) <= Math.abs(event.clientY - start.y) || Math.abs(dx) < 5) return;
    const boundary = dx > 0 ? !receiptAt(state.receiptIndex - 1) : !receiptAt(state.receiptIndex + 1);
    track.classList.add("is-dragging");
    track.style.setProperty("--receipt-drag", `${boundary ? dx / 4 : dx}px`);
  });
  carousel.addEventListener("pointerup", event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const swipe = Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(event.clientY - start.y);
    resetDrag();
    if (swipe) stepReceipt(dx < 0 ? 1 : -1);
  });
  carousel.addEventListener("pointercancel", resetDrag);
  carousel.addEventListener("lostpointercapture", resetDrag);
  carousel.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    stepReceipt(event.key === "ArrowRight" ? 1 : -1);
  });
}
function openCategoryDialog() {
  if (document.querySelector("#category-drawer")) return;
  const trigger = document.activeElement;
  const colors = [
    ["Coral", "#dd877f"], ["Green", "#9abd70"], ["Lavender", "#aa95ce"],
    ["Teal", "#6ebbb1"], ["Blue", "#91acc6"],
  ];
  const icons = [["Receipt", "receipt"], ...categories.filter(c => c.id !== "unassigned").map(c => [c.name, c.icon]), ["Tag", "tag"]];
  document.body.insertAdjacentHTML("beforeend", `<dialog class="category-drawer" id="category-drawer" aria-labelledby="category-drawer-title">
    <form>
      <div class="sheet-handle" aria-hidden="true"></div>
      <h2 id="category-drawer-title">New category</h2>
      <label class="category-drawer-name">Name
        <input name="name" maxlength="32" placeholder="e.g. Subscriptions" type="text" required autofocus aria-describedby="category-drawer-error">
      </label>
      <div class="category-drawer-options" role="group" aria-label="Category color">
        ${colors.map(([label, color], index) => `<label class="drawer-choice drawer-color" style="--swatch:${color}" title="${label}"><input type="radio" name="color" value="${color}" aria-label="${label}" ${index === 0 ? "checked" : ""}><span aria-hidden="true"></span></label>`).join("")}
      </div>
      <div class="category-drawer-options" role="group" aria-label="Category icon">
        ${icons.map(([label, glyph], index) => `<label class="drawer-choice drawer-icon" title="${safe(label)}"><input type="radio" name="icon" value="${glyph}" aria-label="${safe(label)}" ${index === 0 ? "checked" : ""}>${icon(glyph, 24)}</label>`).join("")}
      </div>
      <p class="dialog-error" id="category-drawer-error" role="alert" hidden></p>
      <div class="category-drawer-actions">
        <button type="button" class="secondary-action" data-cancel>Cancel</button>
        <button type="submit" class="primary-action">Create &amp; assign</button>
      </div>
    </form>
  </dialog>`);
  const dialog = document.querySelector("#category-drawer");
  const form = dialog.querySelector("form");
  const input = form.elements.name;
  const error = dialog.querySelector(".dialog-error");
  form.style.setProperty("--drawer-icon-color", form.elements.color.value);
  form.addEventListener("change", event => {
    if (event.target.name === "color") form.style.setProperty("--drawer-icon-color", event.target.value);
  });
  input.addEventListener("input", () => {
    error.hidden = true;
    input.removeAttribute("aria-invalid");
  });
  dialog.querySelector("[data-cancel]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    dialog.remove();
    if (trigger?.isConnected) trigger.focus({preventScroll: true});
  }, {once: true});
  form.addEventListener("submit", event => {
    event.preventDefault();
    const name = input.value.trim();
    const duplicate = state.categories.some(c => c.name.toLowerCase() === name.toLowerCase());
    if (!name || duplicate) {
      error.textContent = duplicate ? "That category already exists." : "Enter a category name.";
      error.hidden = false;
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    const id = `custom-${Date.now()}`;
    state.categories.push({id, name, color: form.elements.color.value, icon: form.elements.icon.value});
    dialog.close();
    assignReceipt(id);
  });
  dialog.showModal();
}
function openNoteDialog() {
  const t=receiptAt(); if(!t)return;
  document.body.insertAdjacentHTML("beforeend",`<div class="dialog-backdrop" id="note-dialog"><form class="category-dialog note-dialog" role="dialog" aria-modal="true"><div class="sheet-handle"></div><h2>Add a note</h2><p class="sheet-help">Keep a reminder with this transaction.</p><label for="transaction-note">Note</label><textarea id="transaction-note" maxlength="160" placeholder="Add a detail to remember">${safe(t.note||"")}</textarea><button type="submit" class="primary-action">${icon("check", 18)} Save note</button><button type="button" class="dialog-cancel" data-cancel>Cancel</button></form></div>`);
  const dialog=document.querySelector("#note-dialog"), form=dialog.querySelector("form"), input=dialog.querySelector("textarea");
  dialog.querySelector("[data-cancel]").addEventListener("click",()=>dialog.remove());
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.remove();});
  form.addEventListener("submit",e=>{e.preventDefault();t.note=input.value.trim();dialog.remove();render();});
  input.focus();
}
render();
