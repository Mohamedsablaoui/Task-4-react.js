const orders = [
  {
    id: "o-201",
    status: "PAID",
    customer: { id: "c-101", region: "EU" },
    placedAt: new Date("2025-08-20T10:05:00Z"),
    currency: "EUR",
    items: [
      {
        sku: "LAP-13",
        category: "Laptops",
        qty: 1,
        unitPrice: 1299,
        discountPct: 0.1,
        returned: false,
      },
      {
        sku: "MOU-02",
        category: "Mice",
        qty: 2,
        unitPrice: 25,
        discountPct: 0,
        returned: false,
      },
    ],
  },
  {
    id: "o-202",
    status: "PAID",
    customer: { id: "c-102", region: "US" },
    placedAt: new Date("2025-08-19T15:40:00Z"),
    currency: "USD",
    items: [
      {
        sku: "KEY-07",
        category: "Keyboards",
        qty: 1,
        unitPrice: 120,
        discountPct: 0.15,
        returned: false,
      },
    ],
  },
  {
    id: "o-203",
    status: "REFUNDED",
    customer: { id: "c-103", region: "EU" },
    placedAt: new Date("2025-08-05T08:00:00Z"),
    currency: "GBP",
    items: [
      {
        sku: "MON-24",
        category: "Monitors",
        qty: 2,
        unitPrice: 250,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
  {
    id: "o-204",
    status: "PAID",
    customer: { id: "c-104", region: "EU" },
    placedAt: new Date("2025-07-01T12:00:00Z"),
    currency: "USD",
    items: [
      {
        sku: "MOU-05",
        category: "Mice",
        qty: 3,
        unitPrice: 35,
        discountPct: 0.1,
        returned: false,
      },
    ],
  },
  {
    id: "o-205",
    status: "PAID",
    customer: { id: "c-105", region: "EU" },
    placedAt: new Date("2025-08-03T11:30:00Z"),
    currency: "GBP",
    items: [
      {
        sku: "LAP-11",
        category: "Laptops",
        qty: 1,
        unitPrice: 999,
        discountPct: 0.05,
        returned: true,
      },
      {
        sku: "HDS-03",
        category: "Headsets",
        qty: 4,
        unitPrice: 70,
        discountPct: 0.1,
        returned: false,
      },
    ],
  },
  {
    id: "o-206",
    status: "PAID",
    customer: { id: "c-106", region: "EU" },
    placedAt: new Date("2025-08-22T09:12:00Z"),
    currency: "USD",
    items: [
      {
        sku: "MON-27",
        category: "Monitors",
        qty: 1,
        unitPrice: 310,
        discountPct: 0.12,
        returned: false,
      },
      {
        sku: "CAB-01",
        category: "Cables",
        qty: 5,
        unitPrice: 12,
        discountPct: 0,
        returned: false,
      },
    ],
  },
  {
    id: "o-207",
    status: "CANCELED",
    customer: { id: "c-107", region: "EU" },
    placedAt: new Date("2025-08-14T18:45:00Z"),
    currency: "EUR",
    items: [
      {
        sku: "KEY-11",
        category: "Keyboards",
        qty: 2,
        unitPrice: 89,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
  {
    id: "o-208",
    status: "PAID",
    customer: { id: "c-108", region: "ASIA" },
    placedAt: new Date("2025-08-21T13:05:00Z"),
    currency: "USD",
    items: [
      {
        sku: "MIC-09",
        category: "Microphones",
        qty: 1,
        unitPrice: 150,
        discountPct: 0.2,
        returned: false,
      },
    ],
  },
  {
    id: "o-209",
    status: "PAID",
    customer: { id: "c-109", region: "EU" },
    placedAt: new Date("2025-08-17T07:22:00Z"),
    currency: "EUR",
    items: [
      {
        sku: "HDS-07",
        category: "Headsets",
        qty: 2,
        unitPrice: 95,
        discountPct: 0.1,
        returned: false,
      },
      {
        sku: "MOU-08",
        category: "Mice",
        qty: 1,
        unitPrice: 45,
        discountPct: 0,
        returned: true,
      },
    ],
  },
  {
    id: "o-210",
    status: "PAID",
    customer: { id: "c-110", region: "EU" },
    placedAt: new Date("2025-08-02T16:15:00Z"),
    currency: "GBP",
    items: [
      {
        sku: "LAP-15",
        category: "Laptops",
        qty: 1,
        unitPrice: 1399,
        discountPct: 0.08,
        returned: false,
      },
      {
        sku: "BAG-01",
        category: "Bags",
        qty: 1,
        unitPrice: 60,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
  {
    id: "o-211",
    status: "PAID",
    customer: { id: "c-111", region: "EU" },
    placedAt: new Date("2025-08-11T10:00:00Z"),
    currency: "USD",
    items: [
      {
        sku: "MON-34",
        category: "Monitors",
        qty: 2,
        unitPrice: 220,
        discountPct: 0.15,
        returned: false,
      },
      {
        sku: "CAB-03",
        category: "Cables",
        qty: 3,
        unitPrice: 10,
        discountPct: 0,
        returned: false,
      },
    ],
  },
  {
    id: "o-212",
    status: "PAID",
    customer: { id: "c-112", region: "US" },
    placedAt: new Date("2025-07-28T19:00:00Z"),
    currency: "USD",
    items: [
      {
        sku: "MOU-10",
        category: "Mice",
        qty: 5,
        unitPrice: 18,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
  {
    id: "o-213",
    status: "PAID",
    customer: { id: "c-113", region: "EU" },
    placedAt: new Date("2025-08-23T21:30:00Z"),
    currency: "EUR",
    items: [
      {
        sku: "KEY-21",
        category: "Keyboards",
        qty: 1,
        unitPrice: 130,
        discountPct: 0.1,
        returned: false,
      },
      {
        sku: "HUB-02",
        category: "USB Hubs",
        qty: 2,
        unitPrice: 35,
        discountPct: 0,
        returned: false,
      },
    ],
  },
  {
    id: "o-214",
    status: "REFUNDED",
    customer: { id: "c-114", region: "EU" },
    placedAt: new Date("2025-08-09T12:12:00Z"),
    currency: "GBP",
    items: [
      {
        sku: "SSD-01",
        category: "Storage",
        qty: 2,
        unitPrice: 120,
        discountPct: 0.1,
        returned: false,
      },
    ],
  },
  {
    id: "o-215",
    status: "PAID",
    customer: { id: "c-115", region: "EU" },
    placedAt: new Date("2025-08-15T09:45:00Z"),
    currency: "USD",
    items: [
      {
        sku: "STN-01",
        category: "Stands",
        qty: 1,
        unitPrice: 60,
        discountPct: 0,
        returned: false,
      },
      {
        sku: "MIC-10",
        category: "Microphones",
        qty: 1,
        unitPrice: 180,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
  {
    id: "o-216",
    status: "PAID",
    customer: { id: "c-116", region: "EU" },
    placedAt: new Date("2025-08-04T14:05:00Z"),
    currency: "EUR",
    items: [
      {
        sku: "HDS-12",
        category: "Headsets",
        qty: 3,
        unitPrice: 80,
        discountPct: 0.2,
        returned: false,
      },
      {
        sku: "MOU-12",
        category: "Mice",
        qty: 2,
        unitPrice: 30,
        discountPct: 0,
        returned: false,
      },
    ],
  },
  {
    id: "o-217",
    status: "PAID",
    customer: { id: "c-117", region: "EU" },
    placedAt: new Date("2025-08-06T06:20:00Z"),
    currency: "GBP",
    items: [
      {
        sku: "MON-29",
        category: "Monitors",
        qty: 1,
        unitPrice: 275,
        discountPct: 0.07,
        returned: false,
      },
      {
        sku: "CAB-05",
        category: "Cables",
        qty: 10,
        unitPrice: 8,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
  {
    id: "o-218",
    status: "CANCELED",
    customer: { id: "c-118", region: "ASIA" },
    placedAt: new Date("2025-08-07T22:10:00Z"),
    currency: "USD",
    items: [
      {
        sku: "LAP-17",
        category: "Laptops",
        qty: 1,
        unitPrice: 1149,
        discountPct: 0.1,
        returned: false,
      },
    ],
  },
  {
    id: "o-219",
    status: "PAID",
    customer: { id: "c-119", region: "EU" },
    placedAt: new Date("2025-08-01T11:11:00Z"),
    currency: "EUR",
    items: [
      {
        sku: "KEY-31",
        category: "Keyboards",
        qty: 2,
        unitPrice: 105,
        discountPct: 0.05,
        returned: true,
      },
      {
        sku: "PAD-01",
        category: "Mousepads",
        qty: 3,
        unitPrice: 15,
        discountPct: 0,
        returned: false,
      },
    ],
  },
  {
    id: "o-220",
    status: "PAID",
    customer: { id: "c-120", region: "EU" },
    placedAt: new Date("2025-08-18T20:40:00Z"),
    currency: "USD",
    items: [
      {
        sku: "WEBC-01",
        category: "Webcams",
        qty: 1,
        unitPrice: 95,
        discountPct: 0.1,
        returned: false,
      },
      {
        sku: "LGT-02",
        category: "Lighting",
        qty: 2,
        unitPrice: 40,
        discountPct: 0.05,
        returned: false,
      },
    ],
  },
];
const exchangeRates = {
  EUR: 1.0,
  USD: 0.85,
  GBP: 1.15,
};

function analyzeOrders() {
  const daysRange = parseInt(document.getElementById("days").value);
  const topN = document.getElementById("topN").value;
  const now = new Date();
  const dateThreshold = new Date(
    now.getTime() - daysRange * 24 * 60 * 60 * 1000
  );
  const filteredOrders = orders.filter(
    (order) =>
      order.status === "PAID" &&
      order.customer.region === "EU" &&
      order.placedAt >= dateThreshold
  );
const categoryRevenue = {};
let totalRevenue = 0;
let totalOrders = filteredOrders.length;
let totalItems = 0;
filteredOrders.forEach((order) => {
    order.items.forEach((item) => {
    if (!item.returned) {
        const discountedPrice = item.unitPrice * (1 - item.discountPct);
        const revenueInEUR =
          discountedPrice * item.qty * exchangeRates[order.currency];

        if (!categoryRevenue[item.category]) {
        categoryRevenue[item.category] = {
            revenue: 0,
            items: 0,
            orders: new Set(),
        };
        }
        categoryRevenue[item.category].revenue += revenueInEUR;
        categoryRevenue[item.category].items += item.qty;
        categoryRevenue[item.category].orders.add(order.id);
        totalRevenue += revenueInEUR;
        totalItems += item.qty;
    }
    });
});
const sortedCategories = Object.entries(categoryRevenue)
    .map(([category, data]) => ({
    category,
    revenue: data.revenue,
    items: data.items,
    orders: data.orders.size,
    avgOrderValue: data.revenue / data.orders.size,
    }))
    .sort((a, b) => b.revenue - a.revenue);
const displayCategories =
    topN === "all"
    ? sortedCategories
    : sortedCategories.slice(0, parseInt(topN));
displayResults(
    displayCategories,
    totalRevenue,
    totalOrders,
    totalItems,
    daysRange
);
}

function displayResults(
    categories,
    totalRevenue,
    totalOrders,
    totalItems,

) {
const resultsDiv = document.getElementById("results");
const summaryDiv = document.getElementById("summary");
const tableContainer = document.getElementById("tableContainer");
resultsDiv.style.display = "block";
summaryDiv.innerHTML = `
                <div class="summary-item">
                    <div class="summary-value">€${totalRevenue.toLocaleString(
                    "en-US",
                    { maximumFractionDigits: 0 }
                    )}</div>
                    <div class="summary-label">Total Revenue</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${totalOrders}</div>
                    <div class="summary-label">Orders Processed</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${totalItems}</div>
                    <div class="summary-label">Items Sold</div>
                </div>
                <div class="summary-item">
                    <div class="summary-value">${categories.length}</div>
                    <div class="summary-label">Categories</div>
                </div>
            `;
if (categories.length === 0) {
    tableContainer.innerHTML =
    '<div class="no-results">No data found for the selected criteria.</div>';
    return;
}
let tableHTML = `
                <table>
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Category</th>
                            <th>Revenue (EUR)</th>
                            <th>Items Sold</th>
                            <th>Orders</th>
                            <th>Avg Order Value</th>
                            <th>Market Share</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
categories.forEach((category, index) => {
    const marketShare = ((category.revenue / totalRevenue) * 100).toFixed(1);
    tableHTML += `<tr>
            <td><span class="rank">${index + 1}</span></td>
            <td><strong>${category.category}</strong></td>
            <td class="revenue">€${category.revenue.toLocaleString(
            "en-US",
            { maximumFractionDigits: 0 }
            )}</td>
            <td>${category.items}</td>
            <td>${category.orders}</td>
            <td>€${category.avgOrderValue.toLocaleString("en-US", {maximumFractionDigits: 0,
            })}</td>
                <td>${marketShare}%</td>
                </tr>`;
});

tableHTML += "</tbody></table>";
tableContainer.innerHTML = tableHTML;
}
analyzeOrders();
