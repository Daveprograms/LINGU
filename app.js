// Paste your live Stripe Payment Links here for each product ID.
// Example: p5: "https://buy.stripe.com/test_abc123"
const STRIPE_LINKS = {
  p2: "",
  p5: "",
  p10: "",
  p100: "",
  p200: "",
  p300: "",
  p720: "",
  p3798: "",
};

const PRODUCTS = [
  {
    id: "p2",
    price: 2,
    category: "books",
    badge: "Starter",
    format: "Cheat Sheet (PDF)",
    title: "The \$2 Millionaire Cheat Sheet",
    description:
      "A 1-page high-impact cheat sheet with the daily wealth habits, trading rules, and money formulas you can print or save on your phone.",
    includes: [
      "1-page printable PDF cheat sheet",
      "Daily wealth & trading checklist",
      "Instant digital download",
    ],
  },
  {
    id: "p5",
    price: 5,
    category: "books",
    badge: "Entry",
    format: "Mini Ebook (PDF)",
    title: "How to Be Rich: The Wealth Blueprint",
    description:
      "A no-fluff 30-page guide breaking down the exact money habits, cash-flow rules, and mindset shifts used to build real wealth from scratch.",
    includes: [
      "30-page illustrated PDF guide",
      "The 50/30/20 automated budget sheet",
      "90-day net worth tracker",
    ],
  },
  {
    id: "p10",
    price: 10,
    category: "books",
    badge: "Best Seller",
    format: "Full Ebook (PDF)",
    title: "Day Trading Mastery: Charts, Entries & Risk",
    description:
      "A 75-page step-by-step day trading book covering price action, support & resistance, risk management, and avoiding emotional trades.",
    includes: [
      "75-page Day Trading PDF book",
      "Pre-market & entry checklist",
      "Position size & risk calculator",
    ],
  },
  {
    id: "p100",
    price: 100,
    category: "systems",
    badge: "Popular",
    format: "Book + System",
    title: "The Wealth & Trading Operating System",
    description:
      "Our 140-page flagship book paired with a complete Notion & spreadsheet command center to track trades, investments, and income streams.",
    includes: [
      "140+ page flagship wealth & trading book",
      "Notion trading journal & portfolio tracker",
      "Automated P&L and dividend spreadsheets",
    ],
    featured: true,
  },
  {
    id: "p200",
    price: 200,
    category: "systems",
    badge: "Toolkit",
    format: "Course + Kit",
    title: "Side Hustle to \$10K/Month Launch Kit",
    description:
      "Everything you need to build a high-margin online income stream—from picking a niche and pricing offers to landing your first paying clients.",
    includes: [
      "8-module step-by-step video course",
      "Cold outreach scripts, SOPs & contracts",
      "Real-world \$0-to-\$10K case studies",
    ],
  },
  {
    id: "p300",
    price: 300,
    category: "coaching",
    badge: "Pro",
    format: "Masterclass + Pass",
    title: "Options & Swing Trading Masterclass",
    description:
      "Deep-dive video curriculum on high-probability swing setups and options strategies, plus 12 months of every new book and tool we release.",
    includes: [
      "Full Options & Swing Trading library",
      "Private trader community access",
      "12-month all-access pass to new releases",
    ],
  },
  {
    id: "p720",
    price: 720,
    category: "coaching",
    badge: "Cohort",
    format: "6-Week Program",
    title: "6-Week Wealth & Trading Accelerator",
    description:
      "Live weekly group calls where we review your charts, audit your portfolio, and build your personal income & trading plan together.",
    includes: [
      "6 live weekly group coaching calls",
      "Direct chart & portfolio feedback",
      "Every book, template & course included",
    ],
  },
  {
    id: "p3798",
    price: 3798,
    category: "coaching",
    badge: "VIP",
    format: "1-on-1 Mentorship",
    title: "VIP 1-on-1 Trading & Wealth Mentorship",
    description:
      "Private 1-on-1 mentorship with direct daily access, custom strategy building, and hands-on implementation to scale your income fast.",
    includes: [
      "Weekly 1-on-1 private strategy calls",
      "Direct private messaging access",
      "Custom trading & wealth roadmap built for you",
    ],
  },
];

const grid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("checkout-modal");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalClose = document.getElementById("modal-close");
const modalDismiss = document.getElementById("modal-dismiss");

document.getElementById("year").textContent = new Date().getFullYear();

function formatPrice(amount) {
  return "$" + amount.toLocaleString("en-US");
}

function renderProducts(filter = "all") {
  const items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="card ${p.featured ? "featured" : ""}">
        <div>
          <div class="card-top">
            <span class="badge">${p.badge}</span>
            <span class="format">${p.format}</span>
          </div>
          <h3>${p.title}</h3>
          <p class="card-desc">${p.description}</p>
          <ul class="card-list">
            ${p.includes.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="card-bottom">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-primary btn-sm buy-btn" data-id="${p.id}">
            Buy with Stripe
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".buy-btn");
  if (!btn) return;

  const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
  if (!product) return;

  const link = STRIPE_LINKS[product.id];
  if (link) {
    window.open(link, "_blank", "noopener,noreferrer");
  } else {
    modalTitle.textContent = product.title;
    modalPrice.textContent = formatPrice(product.price);
    modal.classList.remove("hidden");
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProducts(btn.dataset.filter);
  });
});

function closeModal() {
  modal.classList.add("hidden");
}

modalClose.addEventListener("click", closeModal);
modalDismiss.addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);

renderProducts();
