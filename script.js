const listings = [
  { title: "5 Marla House, DHA Phase 6", area: "Phase 6", type: "House", price: 2.85, beds: 3, baths: 4, color: "#0f6b4f" },
  { title: "10 Marla House, DHA Phase 8", area: "Phase 8", type: "House", price: 5.40, beds: 4, baths: 5, color: "#8a5a2b" },
  { title: "1 Kanal Plot, DHA Phase 7", area: "Phase 7", type: "Plot", price: 4.10, beds: 0, baths: 0, color: "#31556e" },
  { title: "2 Bed Apartment, Johar Town", area: "Johar Town", type: "Apartment", price: 1.35, beds: 2, baths: 2, color: "#6e3a5b" },
  { title: "1 Kanal House, DHA Phase 5", area: "Phase 5", type: "House", price: 8.75, beds: 5, baths: 6, color: "#274b3a" },
  { title: "5 Marla Plot, DHA Phase 9", area: "Phase 9", type: "Plot", price: 1.60, beds: 0, baths: 0, color: "#7a4a21" }
];

const grid = document.getElementById("listingGrid");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");

function priceBand(price) {
  if (price < 3) return "low";
  if (price <= 6) return "mid";
  return "high";
}

function render(items) {
  grid.innerHTML = items.map(item => `
    <article class="card">
      <div class="card-art" style="background:linear-gradient(140deg, ${item.color}, #17211c)">${item.area}</div>
      <div class="card-body">
        <h3>${item.title}</h3>
        <p class="meta">${item.type}${item.beds ? ` · ${item.beds} beds · ${item.baths} baths` : " · Ready to build"}</p>
        <p class="price">PKR ${item.price.toFixed(2)} crore</p>
        <div class="tags"><span>Sample listing</span><span>Visit available</span></div>
      </div>
    </article>`).join("");
  count.textContent = `${items.length} listing${items.length === 1 ? "" : "s"} found`;
  empty.hidden = items.length > 0;
}

function applyFilters() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const band = document.getElementById("priceFilter").value;
  render(listings.filter(item =>
    (item.title.toLowerCase().includes(query) || item.area.toLowerCase().includes(query)) &&
    (type === "all" || item.type === type) &&
    (band === "all" || priceBand(item.price) === band)
  ));
}

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  applyFilters();
  document.getElementById("listings").scrollIntoView({ behavior: "smooth" });
});
["searchInput", "typeFilter", "priceFilter"].forEach(id =>
  document.getElementById(id).addEventListener("input", applyFilters));

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formNote").textContent =
    "Thank you. This is a practice form, so no details were sent anywhere.";
  event.target.reset();
});

render(listings);
