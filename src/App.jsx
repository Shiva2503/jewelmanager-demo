import React, { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  Users,
  MapPin,
  ReceiptText,
  Wallet,
  Search,
  Plus,
  Menu,
  X,
  ChevronRight,
  ArrowUpRight,
  IndianRupee,
  CalendarDays,
  UserRound,
  Download,
  CheckCircle2,
  Store,
  Filter,
  Coins,
  Gem,
  ShoppingBag,
  ArrowDownToLine,
  ArrowUpFromLine,
  Package,
  TrendingUp,
} from "lucide-react";
import "./i18n";

const initialCustomers = [
  {
    id: "JC1001",
    name: "Ramesh Kumar",
    phone: "9876543210",
    area: "West Street",
    village: "Tambaram",
    joined: "2026-06-12",
    status: "Active",
  },
  {
    id: "JC1002",
    name: "Lakshmi",
    phone: "9876501234",
    area: "Gandhi Road",
    village: "Chitlapakkam",
    joined: "2026-07-02",
    status: "Active",
  },
  {
    id: "JC1003",
    name: "Selvam",
    phone: "9840012345",
    area: "Market Street",
    village: "Sembakkam",
    joined: "2026-05-18",
    status: "Active",
  },
  {
    id: "JC1004",
    name: "Meena",
    phone: "9000012345",
    area: "North Street",
    village: "Tambaram",
    joined: "2026-08-01",
    status: "Inactive",
  },
];
const initialPayments = [
  {
    id: "TXN001",
    customerId: "JC1001",
    date: "2026-11-02",
    amount: 2000,
    receipt: "R-001",
    mode: "Cash",
    enteredBy: "Office",
  },
  {
    id: "TXN002",
    customerId: "JC1001",
    date: "2026-11-12",
    amount: 1500,
    receipt: "R-002",
    mode: "Cash",
    enteredBy: "Office",
  },
  {
    id: "TXN003",
    customerId: "JC1002",
    date: "2026-11-08",
    amount: 3000,
    receipt: "R-003",
    mode: "UPI",
    enteredBy: "Office",
  },
  {
    id: "TXN004",
    customerId: "JC1003",
    date: "2026-11-15",
    amount: 1000,
    receipt: "R-004",
    mode: "Cash",
    enteredBy: "Office",
  },
  {
    id: "TXN005",
    customerId: "JC1004",
    date: "2026-11-18",
    amount: 2500,
    receipt: "R-005",
    mode: "Cash",
    enteredBy: "Office",
  },
];
const initialItems = [
  "General Stock",
  "Earrings",
  "Ring",
  "Bracelet",
  "Chain",
  "Baby Ring",
  "Necklace",
  "Ear Bracelet",
  "Ear Chain",
  "Coin / Bar",
  "Sacred Pendant",
  "Bangle",
  "Other",
].map((name, index) => ({ id: `IT${index + 1}`, name, active: true }));
const initialAreas = [
  "West Street",
  "Gandhi Road",
  "Market Street",
  "North Street",
];
const initialSilverVariants = [
  {
    id: "S999",
    name: "Fine Silver",
    purity: "999",
    karat: "Fine",
    alertGrams: 100,
    active: true,
  },
  {
    id: "S925",
    name: "Sterling Silver",
    purity: "925",
    karat: "Sterling",
    alertGrams: 100,
    active: true,
  },
  {
    id: "S900",
    name: "Silver 900",
    purity: "900",
    karat: "900",
    alertGrams: 50,
    active: true,
  },
  {
    id: "S800",
    name: "Silver 800",
    purity: "800",
    karat: "800",
    alertGrams: 50,
    active: true,
  },
];
const initialGoldVariants = [
  {
    id: "G916",
    name: "22K Gold",
    purity: "916",
    karat: "22K",
    alertGrams: 50,
    active: true,
  },
  {
    id: "G999",
    name: "24K Gold",
    purity: "999",
    karat: "24K",
    alertGrams: 20,
    active: true,
  },
  {
    id: "G833",
    name: "20K Gold",
    purity: "833",
    karat: "20K",
    alertGrams: 10,
    active: true,
  },
  {
    id: "G750",
    name: "18K Gold",
    purity: "750",
    karat: "18K",
    alertGrams: 10,
    active: true,
  },
  {
    id: "G585",
    name: "14K Gold",
    purity: "585",
    karat: "14K",
    alertGrams: 5,
    active: true,
  },
];
const normalizePurity = (purity) =>
  ({ "22K": "916", "24K": "999", "20K": "833", "18K": "750", "14K": "585" })[
    String(purity)
  ] || String(purity);

const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n || 0);
const today = () => new Date().toISOString().slice(0, 10);
const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const { t, i18n } = useTranslation();
  const [customers, setCustomers] = useState(() =>
    readStore("jm_customers", initialCustomers).map((c) =>
      c.status === "Closed" ? { ...c, status: "Inactive" } : c,
    ),
  );
  const [payments, setPayments] = useState(() =>
    readStore("jm_payments", initialPayments),
  );
  const [areas, setAreas] = useState(() => readStore("jm_areas", initialAreas));
  const [stockMovements, setStockMovements] = useState(() =>
    readStore("jm_stock_movements", [
      {
        id: "ST001",
        metal: "Gold",
        direction: "IN",
        description: "Opening stock",
        purity: "916",
        grams: 250,
        rate: 6500,
        date: "2026-11-01",
        note: "Demo opening balance",
      },
      {
        id: "ST002",
        metal: "Silver",
        direction: "IN",
        description: "Opening stock",
        purity: "999",
        grams: 1000,
        rate: 100,
        date: "2026-11-01",
        note: "Demo opening balance",
      },
    ]).map((movement) => ({
      ...movement,
      itemId: movement.itemId || "IT1",
      itemName: movement.itemName || "General stock",
    })),
  );
  const [sales, setSales] = useState(() => readStore("jm_sales", []));
  const [items, setItems] = useState(() => readStore("jm_items", initialItems));
  const [orders, setOrders] = useState(() => readStore("jm_orders", []));
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [goldVariants, setGoldVariants] = useState(() =>
    readStore("jm_gold_variants", initialGoldVariants),
  );
  const [silverVariants, setSilverVariants] = useState(() =>
    readStore("jm_silver_variants", initialSilverVariants),
  );
  const [showVariantForm, setShowVariantForm] = useState(false);
  const [editingVariant, setEditingVariant] = useState(null);
  const [variantMetal, setVariantMetal] = useState("Gold");
  const [showStockForm, setShowStockForm] = useState(false);
  const [showAdjustmentForm, setShowAdjustmentForm] = useState(false);
  const [adjustmentMetal, setAdjustmentMetal] = useState("Gold");
  const [showSaleForm, setShowSaleForm] = useState(false);
  const [stockMetal, setStockMetal] = useState("Gold");
  const [page, setPage] = useState("dashboard");
  const [selectedId, setSelectedId] = useState("JC1001");
  const [search, setSearch] = useState("");
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showAreaForm, setShowAreaForm] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const persist = (key, value, setter) => {
    setter(value);
    localStorage.setItem(key, JSON.stringify(value));
  };
  const customerTotals = useMemo(() => {
    const map = {};
    payments.forEach(
      (p) => (map[p.customerId] = (map[p.customerId] || 0) + Number(p.amount)),
    );
    sales.forEach(
      (sale) =>
        (map[sale.customerId] =
          (map[sale.customerId] || 0) - Number(sale.chitUsed || 0)),
    );
    return map;
  }, [payments, sales]);
  const totalCollected = payments.reduce((sum, p) => sum + Number(p.amount), 0);
  const activeCustomers = customers.filter((c) => c.status === "Active").length;
  const selectedCustomer = customers.find((c) => c.id === selectedId);
  const selectedPayments = payments
    .filter((p) => p.customerId === selectedId)
    .sort((a, b) => b.date.localeCompare(a.date));
  const filteredCustomers = customers.filter((c) =>
    [c.name, c.id, c.phone, c.area, c.village]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const navItems = [
    ["dashboard", "Dashboard", LayoutDashboard],
    ["customers", "Customers", Users],
    ["areas", "Areas", MapPin],
    ["collections", "Collection entries", ReceiptText],
    ["statement", "Customer statement", Wallet],
    ["gold", "Gold", Coins],
    ["silver", "Silver", Gem],
    ["sales", "Sales", ShoppingBag],
    ["orders", "Orders", Package],
    ["reports", "Reports", TrendingUp],
  ];
  const navigate = (p) => {
    setPage(p);
    setMobileOpen(false);
    setSearch("");
  };

  function updateCustomerStatus(id, status) {
    const next = customers.map((c) => (c.id === id ? { ...c, status } : c));
    persist("jm_customers", next, setCustomers);
    setNotice(`Customer status changed to ${status}.`);
  }

  function deleteCustomer(id) {
    const customer = customers.find((c) => c.id === id);
    if (!customer) return;
    if (payments.some((p) => p.customerId === id)) {
      setNotice(
        "This customer has receipt history and cannot be deleted. Change the status to Inactive instead.",
      );
      return;
    }
    if (!window.confirm(`Delete ${customer.name}? This cannot be undone.`))
      return;
    const next = customers.filter((c) => c.id !== id);
    persist("jm_customers", next, setCustomers);
    if (selectedId === id) setSelectedId(next[0]?.id || "");
    setNotice("Customer deleted.");
  }

  function addCustomer(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const customer = {
      id: `JC${Math.max(1000, ...customers.map((c) => Number(String(c.id).replace("JC", "")) || 0)) + 1}`,
      name: f.get("name").trim(),
      phone: f.get("phone").trim(),
      area: f.get("area"),
      village: f.get("village").trim(),
      joined: f.get("joined"),
      status: f.get("status") || "Active",
    };
    const next = [...customers, customer];
    persist("jm_customers", next, setCustomers);
    setSelectedId(customer.id);
    setShowCustomerForm(false);
    setNotice("Customer added successfully.");
    navigate("customers");
  }

  function addPayment(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const payment = {
      id: `TXN${String(payments.length + 1).padStart(3, "0")}`,
      customerId: f.get("customerId"),
      date: f.get("date"),
      amount: Number(f.get("amount")),
      receipt: f.get("receipt").trim(),
      mode: f.get("mode"),
      enteredBy: "Office",
    };
    if (
      payments.some(
        (p) => p.receipt.toLowerCase() === payment.receipt.toLowerCase(),
      )
    ) {
      setNotice(
        "That receipt number already exists. Please check the paper receipt.",
      );
      return;
    }
    persist("jm_payments", [...payments, payment], setPayments);
    setSelectedId(payment.customerId);
    setShowPaymentForm(false);
    setNotice("Collection entry saved in this demo.");
    navigate("statement");
  }

  function addStockMovement(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const grams = Number(f.get("grams"));
    const itemId = String(f.get("itemId") || "");
    const item = items.find((x) => x.id === itemId);
    if (!item || !Number.isFinite(grams) || grams <= 0) {
      setNotice("Select an item and enter a valid weight.");
      return;
    }
    const movement = {
      id: `ST${Date.now()}`,
      metal: stockMetal,
      direction: "IN",
      itemId,
      itemName: item.name,
      description:
        String(f.get("description") || "").trim() ||
        `${item.name} stock inward`,
      grams,
      date: f.get("date"),
      huid: String(f.get("huid") || "").trim(),
      meltingNo: String(f.get("meltingNo") || "").trim(),
      note: String(f.get("note") || "").trim(),
    };
    persist(
      "jm_stock_movements",
      [...stockMovements, movement],
      setStockMovements,
    );
    setShowStockForm(false);
    setNotice(`${stockMetal} ${item.name} stock inward recorded.`);
  }

  function addStockAdjustment(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const direction = f.get("adjustmentType") === "increase" ? "IN" : "OUT";
    const itemId = String(f.get("itemId") || "");
    const item = items.find((x) => x.id === itemId);
    const grams = Number(f.get("grams"));
    const reason = String(f.get("reason") || "").trim();
    const current = stockMovements
      .filter(
        (m) => m.metal === adjustmentMetal && (m.itemId || "legacy") === itemId,
      )
      .reduce(
        (sum, m) =>
          sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
        0,
      );
    if (!item || !Number.isFinite(grams) || grams <= 0 || !reason) {
      setNotice("Select an item, enter a valid weight and provide a reason.");
      return;
    }
    if (direction === "OUT" && grams > current) {
      setNotice(
        `Cannot reduce more than available ${item.name} stock (${current.toFixed(3)} g).`,
      );
      return;
    }
    const movement = {
      id: `ADJ${Date.now()}`,
      metal: adjustmentMetal,
      direction,
      description: `Stock adjustment - ${direction === "IN" ? "Increase" : "Decrease"}`,
      itemId,
      itemName: item.name,
      grams,
      date: f.get("date"),
      note: reason,
      huid: "",
      meltingNo: "",
    };
    persist(
      "jm_stock_movements",
      [...stockMovements, movement],
      setStockMovements,
    );
    setShowAdjustmentForm(false);
    setNotice(
      `${adjustmentMetal} ${item.name} adjustment saved: ${direction === "IN" ? "+" : "−"}${grams.toFixed(3)} g.`,
    );
  }

  function addSale(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const customerType = f.get("customerType") || "existing";
    const customerId = customerType === "existing" ? f.get("customerId") : "";
    const walkInName = String(f.get("walkInName") || "").trim();
    const walkInPhone = String(f.get("walkInPhone") || "").trim();
    const metal = String(f.get("metal") || "Gold");
    const itemId = String(f.get("itemId") || "");
    const item = items.find((x) => x.id === itemId);
    const batchId = String(f.get("batchId") || "");
    const grams = Number(f.get("grams"));
    const batch = stockMovements.find(
      (m) => m.id === batchId && m.direction === "IN",
    );
    const availableStock = stockMovements
      .filter((m) => m.metal === metal && (m.itemId || "legacy") === itemId)
      .reduce(
        (sum, m) =>
          sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
        0,
      );
    const batchBalance = batch
      ? stockMovements
          .filter((m) => m.id === batch.id || m.batchId === batch.id)
          .reduce(
            (sum, m) =>
              sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
            0,
          )
      : availableStock;
    const chitBalance = customerId ? customerTotals[customerId] || 0 : 0;
    const amount = Number(f.get("amount"));
    const chitUsed =
      customerType === "existing" ? Number(f.get("chitUsed") || 0) : 0;
    if (
      customerType === "existing" &&
      !customers.some((c) => c.id === customerId && c.status === "Active")
    ) {
      setNotice("Select an active existing chit customer.");
      return;
    }
    if (customerType === "walkin" && !walkInName) {
      setNotice("Enter the walk-in customer's name.");
      return;
    }
    if (!item || grams <= 0 || amount <= 0) {
      setNotice("Select an item and enter valid sale weight and amount.");
      return;
    }
    if (grams > availableStock || (batch && grams > batchBalance)) {
      setNotice(
        `Insufficient ${metal.toLowerCase()} ${item.name} stock. Available: ${(batch ? batchBalance : availableStock).toFixed(3)} g.`,
      );
      return;
    }
    if (chitUsed < 0 || chitUsed > chitBalance || chitUsed > amount) {
      setNotice(
        `Chit utilisation must be within the available balance (${money(chitBalance)}) and sale amount.`,
      );
      return;
    }
    const sale = {
      id: `SALE${Date.now()}`,
      saleNo: `S-${String(sales.length + 1).padStart(4, "0")}`,
      customerType,
      customerId,
      customerName:
        customerType === "existing"
          ? customers.find((c) => c.id === customerId)?.name || ""
          : walkInName,
      customerPhone:
        customerType === "existing"
          ? customers.find((c) => c.id === customerId)?.phone || ""
          : walkInPhone,
      date: f.get("date"),
      metal,
      item: item.name,
      itemId,
      category: item.name,
      grams,
      amount,
      chitUsed,
      otherPayment: amount - chitUsed,
      mode: f.get("mode"),
      note: String(f.get("note") || "").trim(),
      batchId,
      huid: batch?.huid || "",
      meltingNo: batch?.meltingNo || "",
    };
    const movement = {
      id: `ST${Date.now()}-SALE`,
      metal,
      direction: "OUT",
      itemId,
      itemName: item.name,
      batchId: batch?.id || "",
      description: `Sale ${sale.saleNo} · ${sale.item}`,
      grams,
      date: sale.date,
      note: `Customer ${sale.customerName}; sale ${sale.saleNo}`,
      huid: batch?.huid || "",
      meltingNo: batch?.meltingNo || "",
    };
    persist("jm_sales", [...sales, sale], setSales);
    persist(
      "jm_stock_movements",
      [...stockMovements, movement],
      setStockMovements,
    );
    setSelectedId(customerId);
    setShowSaleForm(false);
    setNotice(
      `Sale ${sale.saleNo} saved. Stock reduced and chit balance adjusted by ${money(chitUsed)}.`,
    );
    navigate("sales");
  }

  function addItem(name) {
    const clean = String(name || "").trim();
    if (!clean) return;
    if (items.some((x) => x.name.toLowerCase() === clean.toLowerCase())) {
      setNotice("This item already exists.");
      return;
    }
    persist(
      "jm_items",
      [...items, { id: `IT${Date.now()}`, name: clean, active: true }],
      setItems,
    );
    setNotice(`${clean} added to item list.`);
  }

  function addOrder(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const order = {
      id: `ORD${Date.now()}`,
      orderNo: `O-${String(orders.length + 1).padStart(4, "0")}`,
      customerName: String(f.get("customerName") || "").trim(),
      vendorName: String(f.get("vendorName") || "").trim(),
      description: String(f.get("description") || "").trim(),
      dueDate: f.get("dueDate"),
      status: "Pending",
      createdAt: today(),
    };
    if (
      !order.customerName ||
      !order.vendorName ||
      !order.description ||
      !order.dueDate
    ) {
      setNotice("Complete all order details.");
      return;
    }
    persist("jm_orders", [...orders, order], setOrders);
    setShowOrderForm(false);
    setNotice(`${order.orderNo} saved.`);
  }

  function saveGoldVariant(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const purity = String(f.get("purity")).trim();
    const name = String(f.get("name")).trim();
    const karat = String(f.get("karat")).trim();
    const alertGrams = Number(f.get("alertGrams") || 0);
    if (!name || !purity || !karat) {
      setNotice("Enter variant name, purity and karat.");
      return;
    }
    const currentVariants =
      variantMetal === "Gold" ? goldVariants : silverVariants;
    const setter =
      variantMetal === "Gold" ? setGoldVariants : setSilverVariants;
    const key =
      variantMetal === "Gold" ? "jm_gold_variants" : "jm_silver_variants";
    const duplicate = currentVariants.some(
      (v) =>
        normalizePurity(v.purity) === normalizePurity(purity) &&
        v.id !== editingVariant?.id,
    );
    if (duplicate) {
      setNotice(`A ${variantMetal} variant with this purity already exists.`);
      return;
    }
    const variant = {
      id:
        editingVariant?.id ||
        `${variantMetal === "Gold" ? "G" : "S"}${Date.now()}`,
      name,
      purity,
      karat,
      alertGrams,
      active: f.get("active") === "on",
    };
    const next = editingVariant
      ? currentVariants.map((v) => (v.id === editingVariant.id ? variant : v))
      : [...currentVariants, variant];
    persist(key, next, setter);
    setShowVariantForm(false);
    setEditingVariant(null);
    setNotice(
      editingVariant
        ? `${variantMetal} variant updated.`
        : `${variantMetal} variant added.`,
    );
  }

  function openAddGoldVariant(metal = "Gold") {
    setVariantMetal(metal);
    setEditingVariant(null);
    setShowVariantForm(true);
  }
  function openEditGoldVariant(variant, metal = "Gold") {
    setVariantMetal(metal);
    setEditingVariant(variant);
    setShowVariantForm(true);
  }

  function addArea(e) {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("area").trim();
    if (name && !areas.some((a) => a.toLowerCase() === name.toLowerCase())) {
      persist("jm_areas", [...areas, name], setAreas);
      setNotice("Area added.");
    } else setNotice("Area already exists or is empty.");
    setShowAreaForm(false);
  }

  function exportCsv() {
    const rows = [
      ["Receipt", "Date", "Customer ID", "Customer", "Area", "Amount", "Mode"],
    ];
    payments.forEach((p) => {
      const c = customers.find((x) => x.id === p.customerId);
      rows.push([
        p.receipt,
        p.date,
        p.customerId,
        c?.name || "",
        c?.area || "",
        p.amount,
        p.mode,
      ]);
    });
    const csv = rows
      .map((r) =>
        r.map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`).join(","),
      )
      .join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "jewelmanager-demo-collections.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const title =
    page === "gold-variants"
      ? "Manage Gold Variants"
      : page === "silver-variants"
        ? "Manage Silver Variants"
        : navItems.find((n) => n[0] === page)?.[1] || "Dashboard";

  return (
    <div className="app-shell">
      {mobileOpen && (
        <div className="mobile-scrim" onClick={() => setMobileOpen(false)} />
      )}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Store size={21} />
          </div>
          <div>
            <div className="brand-name">JewelManager</div>
            <div className="brand-caption">JEWELLERY MANAGEMENT</div>
          </div>
          <button
            className="icon-btn mobile-close"
            onClick={() => setMobileOpen(false)}
          >
            <X size={19} />
          </button>
        </div>
        <div className="shop-switch">
          <div className="shop-avatar">S</div>
          <div className="min-w-0">
            <div className="shop-name">Sorna Lakshmi Jewellers</div>
            <div className="shop-caption">Demo workspace</div>
          </div>
          <span className="demo-dot" />
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="side-nav">
          <button
            className={`nav-link ${page === "dashboard" ? "active" : ""}`}
            onClick={() => navigate("dashboard")}
          >
            <LayoutDashboard size={18} />
            <span>{t("dashboard")}</span>
            {page === "dashboard" && (
              <ChevronRight size={15} className="nav-chevron" />
            )}
          </button>
          <div className="nav-group-label">COLLECTION</div>
          {navItems
            .filter(([id]) =>
              ["customers", "areas", "collections", "statement"].includes(id),
            )
            .map(([id, label, Icon]) => (
              <button
                key={id}
                className={`nav-link sub-nav ${page === id ? "active" : ""}`}
                onClick={() => navigate(id)}
              >
                <Icon size={17} />
                <span>
                  {id === "collections"
                    ? "Entries"
                    : id === "statement"
                      ? "Statement"
                      : label}
                </span>
                {page === id && (
                  <ChevronRight size={15} className="nav-chevron" />
                )}
              </button>
            ))}
          <div className="nav-group-label">INVENTORY</div>
          {navItems
            .filter(([id]) => ["gold", "silver"].includes(id))
            .map(([id, label, Icon]) => (
              <button
                key={id}
                className={`nav-link ${page === id || page === `${id}-variants` ? "active" : ""}`}
                onClick={() => {
                  setStockMetal(label);
                  navigate(id);
                }}
              >
                <Icon size={18} />
                <span>{label}</span>
                {page === id && (
                  <ChevronRight size={15} className="nav-chevron" />
                )}
              </button>
            ))}
          <div className="nav-group-label">SALES</div>
          <button
            className={`nav-link ${page === "sales" ? "active" : ""}`}
            onClick={() => navigate("sales")}
          >
            <ShoppingBag size={18} />
            <span>{t("sales")}</span>
            {page === "sales" && (
              <ChevronRight size={15} className="nav-chevron" />
            )}
          </button>
          <div className="nav-group-label">ORDERS</div>
          <button
            className={`nav-link ${page === "orders" ? "active" : ""}`}
            onClick={() => navigate("orders")}
          >
            <Package size={18} />
            <span>Orders</span>
            {page === "orders" && (
              <ChevronRight size={15} className="nav-chevron" />
            )}
          </button>
          <div className="nav-group-label">REPORTS</div>
          <button
            className={`nav-link ${page === "reports" ? "active" : ""}`}
            onClick={() => navigate("reports")}
          >
            <TrendingUp size={18} />
            <span>{t("reports")}</span>
            {page === "reports" && (
              <ChevronRight size={15} className="nav-chevron" />
            )}
          </button>
        </nav>
        <div className="sidebar-bottom">
          <div className="demo-note">
            <span className="demo-dot" /> Demo mode{" "}
            <span className="ms-auto">No login</span>
          </div>
          <div className="profile-row">
            <div className="profile-avatar">AD</div>
            <div>
              <div className="profile-name">Demo Admin</div>
              <div className="profile-role">Shop administrator</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="d-flex align-items-center gap-3">
            <button
              className="icon-btn menu-toggle"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>
            <div>
              <div className="breadcrumb">
                Workspace <span>/</span> {title}
              </div>
              <h1 className="page-title">{title}</h1>
            </div>
          </div>
          <div className="topbar-right">
            <div className="today-pill">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
            <div className="top-avatar">AD</div>
          </div>
          <div className="language-toggle">
            <button
              className={i18n.language === "en" ? "selected" : ""}
              onClick={() => {
                i18n.changeLanguage("en");
                localStorage.setItem("appLanguage", "en");
              }}
            >
              EN
            </button>

            <button
              className={i18n.language === "ta" ? "selected" : ""}
              onClick={() => {
                i18n.changeLanguage("ta");
                localStorage.setItem("appLanguage", "ta");
              }}
            >
              TA
            </button>
          </div>
        </header>

        {notice && (
          <div className="notice">
            <CheckCircle2 size={17} />
            {notice}
            <button onClick={() => setNotice("")}>
              <X size={15} />
            </button>
          </div>
        )}

        <div className="content">
          {page === "dashboard" && (
            <Dashboard
              customers={customers}
              payments={payments}
              sales={sales}
              stockMovements={stockMovements}
              totalCollected={totalCollected}
              activeCustomers={activeCustomers}
              customerTotals={customerTotals}
              onNavigate={navigate}
              onAdd={() => setShowPaymentForm(true)}
            />
          )}
          {page === "customers" && (
            <Customers
              customers={filteredCustomers}
              allCustomers={customers}
              customerTotals={customerTotals}
              search={search}
              setSearch={setSearch}
              onAdd={() => setShowCustomerForm(true)}
              onStatement={(id) => {
                setSelectedId(id);
                navigate("statement");
              }}
              onStatusChange={updateCustomerStatus}
              onDelete={deleteCustomer}
            />
          )}
          {page === "areas" && (
            <Areas
              areas={areas}
              customers={customers}
              onAdd={() => setShowAreaForm(true)}
            />
          )}
          {page === "collections" && (
            <Collections
              payments={payments}
              customers={customers}
              onAdd={() => setShowPaymentForm(true)}
              onStatement={(id) => {
                setSelectedId(id);
                navigate("statement");
              }}
            />
          )}
          {page === "statement" && (
            <Statement
              customers={customers}
              selectedCustomer={selectedCustomer}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
              payments={selectedPayments}
              sales={sales.filter((sale) => sale.customerId === selectedId)}
              total={customerTotals[selectedId] || 0}
              onAdd={() => setShowPaymentForm(true)}
            />
          )}
          {["gold", "silver"].includes(page) && (
            <InventoryPage
              metal={page === "gold" ? "Gold" : "Silver"}
              movements={stockMovements.filter(
                (m) => m.metal === (page === "gold" ? "Gold" : "Silver"),
              )}
              variants={page === "gold" ? goldVariants : silverVariants}
              items={items}
              onAddItem={addItem}
              onAdd={(metal) => {
                setStockMetal(metal);
                setShowStockForm(true);
              }}
              onAdjust={(metal) => {
                setAdjustmentMetal(metal);
                setShowAdjustmentForm(true);
              }}
              onManageVariants={(metal) =>
                navigate(metal === "Gold" ? "gold-variants" : "silver-variants")
              }
            />
          )}
          {["gold-variants", "silver-variants"].includes(page) && (
            <VariantManagementPage
              metal={page === "gold-variants" ? "Gold" : "Silver"}
              movements={stockMovements.filter(
                (m) =>
                  m.metal === (page === "gold-variants" ? "Gold" : "Silver"),
              )}
              variants={
                page === "gold-variants" ? goldVariants : silverVariants
              }
              onBack={() =>
                navigate(page === "gold-variants" ? "gold" : "silver")
              }
              onAdd={openAddGoldVariant}
              onEdit={openEditGoldVariant}
            />
          )}
          {page === "sales" && (
            <SalesPage
              sales={sales}
              customers={customers}
              onAdd={() => setShowSaleForm(true)}
            />
          )}
          {page === "orders" && (
            <OrdersPage
              orders={orders}
              onAdd={() => setShowOrderForm(true)}
              onStatusChange={(id, status) => {
                const next = orders.map((o) =>
                  o.id === id ? { ...o, status } : o,
                );
                persist("jm_orders", next, setOrders);
              }}
            />
          )}
          {page === "reports" && (
            <ReportsPage
              customers={customers}
              payments={payments}
              sales={sales}
              stockMovements={stockMovements}
            />
          )}
        </div>
        <footer className="footer">
          <span>JewelManager Demo</span>
          <span>Sample data · Stored in this browser only</span>
        </footer>
      </main>

      {showCustomerForm && (
        <Modal
          title="Add new customer"
          onClose={() => setShowCustomerForm(false)}
        >
          <form onSubmit={addCustomer} className="form-grid">
            <Field
              label="Customer name"
              name="name"
              placeholder="e.g. Ramesh Kumar"
              required
            />
            <Field
              label="Mobile number"
              name="phone"
              placeholder="10-digit mobile number"
              required
              pattern="[0-9]{10}"
            />
            <div>
              <label className="form-label">Area / Street</label>
              <select name="area" className="form-select" required>
                <option value="">Select area</option>
                {areas.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>
            <Field
              label="Village / Town"
              name="village"
              placeholder="e.g. Tambaram"
              required
            />
            <Field
              label="Joined date"
              name="joined"
              type="date"
              defaultValue={today()}
              required
            />
            <div>
              <label className="form-label">Account status</label>
              <select
                name="status"
                className="form-select"
                defaultValue="Active"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setShowCustomerForm(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary">Save customer</button>
            </div>
          </form>
        </Modal>
      )}
      {showPaymentForm && (
        <Modal
          title="Enter paper receipt"
          onClose={() => setShowPaymentForm(false)}
        >
          <CollectionForm
            customers={customers}
            areas={areas}
            defaultCustomerId={selectedId}
            onSubmit={addPayment}
            onCancel={() => setShowPaymentForm(false)}
          />
        </Modal>
      )}
      {showStockForm && (
        <Modal
          title={`${stockMetal} stock inward`}
          onClose={() => setShowStockForm(false)}
        >
          <StockForm
            metal={stockMetal}
            items={items.filter((x) => x.active)}
            onSubmit={addStockMovement}
            onCancel={() => setShowStockForm(false)}
          />
        </Modal>
      )}
      {showAdjustmentForm && (
        <Modal
          title={`${adjustmentMetal} stock adjustment`}
          onClose={() => setShowAdjustmentForm(false)}
        >
          <StockAdjustmentForm
            metal={adjustmentMetal}
            items={items.filter((x) => x.active)}
            movements={stockMovements}
            onSubmit={addStockAdjustment}
            onCancel={() => setShowAdjustmentForm(false)}
          />
        </Modal>
      )}
      {showSaleForm && (
        <Modal
          title="Create jewellery sale"
          onClose={() => setShowSaleForm(false)}
        >
          <SaleForm
            customers={customers}
            balances={customerTotals}
            stockMovements={stockMovements}
            items={items.filter((x) => x.active)}
            onSubmit={addSale}
            onCancel={() => setShowSaleForm(false)}
          />
        </Modal>
      )}
      {showOrderForm && (
        <Modal
          title="Create customer order"
          onClose={() => setShowOrderForm(false)}
        >
          <OrderForm
            customers={customers}
            onSubmit={addOrder}
            onCancel={() => setShowOrderForm(false)}
          />
        </Modal>
      )}
      {showVariantForm && (
        <Modal
          title={`${editingVariant ? "Edit" : "Add"} ${variantMetal} variant`}
          onClose={() => {
            setShowVariantForm(false);
            setEditingVariant(null);
          }}
        >
          <GoldVariantForm
            variant={editingVariant}
            metal={variantMetal}
            onSubmit={saveGoldVariant}
            onCancel={() => {
              setShowVariantForm(false);
              setEditingVariant(null);
            }}
          />
        </Modal>
      )}
      {showAreaForm && (
        <Modal title="Add area" onClose={() => setShowAreaForm(false)}>
          <form onSubmit={addArea} className="form-grid">
            <Field
              label="Area / Street name"
              name="area"
              placeholder="e.g. Lake View Road"
              required
            />
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setShowAreaForm(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary">Add area</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Dashboard({
  customers,
  payments,
  sales,
  stockMovements,
  totalCollected,
  activeCustomers,
  customerTotals,
  onNavigate,
  onAdd,
}) {
  const recent = [...payments]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const todayTotal = payments
    .filter((p) => p.date === today())
    .reduce((s, p) => s + p.amount, 0);
  const salesTotal = sales.reduce((sum, sale) => sum + Number(sale.amount), 0);
  const goldStock = stockMovements
    .filter((m) => m.metal === "Gold")
    .reduce(
      (sum, m) =>
        sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
      0,
    );
  const silverStock = stockMovements
    .filter((m) => m.metal === "Silver")
    .reduce(
      (sum, m) =>
        sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
      0,
    );
  return (
    <>
      <div className="welcome-row">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h2>
            Welcome, Admin <span>✦</span>
          </h2>
          <p>Your collection, inventory and jewellery sales at a glance.</p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> New collection
        </button>
      </div>
      <div className="stats-grid">
        <Stat
          icon={Users}
          label="Total customers"
          value={customers.length}
          foot={`${activeCustomers} active accounts`}
          tone="blue"
        />
        <Stat
          icon={Wallet}
          label="Total collections"
          value={money(totalCollected)}
          foot="Gross paper receipts entered"
          tone="green"
        />
        <Stat
          icon={ShoppingBag}
          label="Total sales"
          value={money(salesTotal)}
          foot={`${sales.length} sale invoices`}
          tone="purple"
        />
        <Stat
          icon={Coins}
          label="Gold available"
          value={`${goldStock.toFixed(3)} g`}
          foot="Calculated stock balance"
          tone="orange"
        />
        <Stat
          icon={Gem}
          label="Silver available"
          value={`${silverStock.toFixed(3)} g`}
          foot="Calculated stock balance"
          tone="blue"
        />
        <Stat
          icon={CalendarDays}
          label="Today's collection"
          value={money(todayTotal)}
          foot="Based on entry date"
          tone="orange"
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel recent-panel">
          <div className="panel-head">
            <div>
              <h3>Recent collection entries</h3>
              <p>Latest receipts entered into the system</p>
            </div>
            <button
              className="text-action"
              onClick={() => onNavigate("collections")}
            >
              View all <ArrowUpRight size={15} />
            </button>
          </div>
          <PaymentTable payments={recent} customers={customers} compact />
        </section>
        <section className="panel quick-panel">
          <div className="panel-head">
            <div>
              <h3>Quick actions</h3>
              <p>Common tasks</p>
            </div>
          </div>
          <button
            className="quick-action"
            onClick={() => onNavigate("customers")}
          >
            <span className="quick-icon blue">
              <Users size={18} />
            </span>
            <span>
              <b>Manage customers</b>
              <small>Add or find a customer</small>
            </span>
            <ChevronRight size={17} />
          </button>
          <button className="quick-action" onClick={onAdd}>
            <span className="quick-icon green">
              <Plus size={18} />
            </span>
            <span>
              <b>Enter collection</b>
              <small>Record a paper receipt</small>
            </span>
            <ChevronRight size={17} />
          </button>
          <button className="quick-action" onClick={() => onNavigate("areas")}>
            <span className="quick-icon amber">
              <MapPin size={18} />
            </span>
            <span>
              <b>Manage areas</b>
              <small>Organise customer locations</small>
            </span>
            <ChevronRight size={17} />
          </button>
          <button className="quick-action" onClick={() => onNavigate("gold")}>
            <span className="quick-icon amber">
              <Coins size={18} />
            </span>
            <span>
              <b>View gold stock</b>
              <small>Check inward and outward</small>
            </span>
            <ChevronRight size={17} />
          </button>
          <button className="quick-action" onClick={() => onNavigate("sales")}>
            <span className="quick-icon blue">
              <ShoppingBag size={18} />
            </span>
            <span>
              <b>Record a sale</b>
              <small>Sell jewellery and use chit balance</small>
            </span>
            <ChevronRight size={17} />
          </button>
        </section>
      </div>
      <section className="panel bottom-panel">
        <div className="panel-head">
          <div>
            <h3>Customer accounts</h3>
            <p>Quick view of customer savings</p>
          </div>
          <button
            className="text-action"
            onClick={() => onNavigate("customers")}
          >
            All customers <ArrowUpRight size={15} />
          </button>
        </div>
        <div className="mini-customer-grid">
          {customers.slice(0, 4).map((c) => (
            <div className="mini-customer" key={c.id}>
              <div className="customer-initial">{c.name[0]}</div>
              <div className="min-w-0">
                <b>{c.name}</b>
                <small>
                  {c.village} · {c.id}
                </small>
              </div>
              <strong>{money(customerTotals[c.id] || 0)}</strong>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Stat({ icon: Icon, label, value, foot, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={19} />
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">{foot}</div>
    </div>
  );
}

function Customers({
  customers,
  allCustomers,
  customerTotals,
  search,
  setSearch,
  onAdd,
  onStatement,
  onStatusChange,
  onDelete,
}) {
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Customers</h2>
          <p>Manage customer profiles and view their savings.</p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> Add customer
        </button>
      </div>
      <section className="panel">
        <div className="table-toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID, mobile or area..."
            />
          </div>
          <span className="result-count">
            {customers.length} of {allCustomers.length} customers
          </span>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Area / Village</th>
                <th>Mobile</th>
                <th>Total savings</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="table-person">
                      <div className="customer-initial">{c.name[0]}</div>
                      <div>
                        <b>{c.name}</b>
                        <small>{c.id}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    {c.area}
                    <small className="cell-sub">{c.village}</small>
                  </td>
                  <td>{c.phone}</td>
                  <td className="amount-cell">
                    {money(customerTotals[c.id] || 0)}
                  </td>
                  <td>
                    <select
                      className="form-select status-select"
                      value={c.status}
                      onChange={(e) => onStatusChange(c.id, e.target.value)}
                    >
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </td>
                  <td>
                    <div className="customer-actions">
                      <button
                        className="view-btn"
                        onClick={() => onStatement(c.id)}
                      >
                        Statement <ChevronRight size={14} />
                      </button>
                      <button
                        className="delete-btn"
                        title="Delete customer"
                        onClick={() => onDelete(c.id)}
                      >
                        <X size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {customers.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No customers found. Try another search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function Areas({ areas, customers, onAdd }) {
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Areas</h2>
          <p>Organise customers by village, street and collection area.</p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> Add area
        </button>
      </div>
      <div className="area-grid">
        {areas.map((a, i) => {
          const count = customers.filter((c) => c.area === a).length;
          return (
            <div className="area-card" key={a}>
              <div className="area-card-top">
                <span className="area-icon">
                  <MapPin size={19} />
                </span>
                <span className="area-code">
                  AREA {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{a}</h3>
              <p>{count} registered customers</p>
              <div className="area-progress">
                <span style={{ width: `${Math.min(count * 12, 100)}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Collections({ payments, customers, onAdd, onStatement }) {
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Collection entries</h2>
          <p>Digital records entered from physical paper receipts.</p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> Enter receipt
        </button>
      </div>
      <section className="panel">
        <div className="table-toolbar">
          <div>
            <b className="toolbar-title">All transactions</b>
            <small className="toolbar-sub">
              {payments.length} receipt entries
            </small>
          </div>
          <span className="result-count">Paper receipt register</span>
        </div>
        <PaymentTable
          payments={[...payments].sort((a, b) => b.date.localeCompare(a.date))}
          customers={customers}
          onStatement={onStatement}
        />
      </section>
    </>
  );
}

function PaymentTable({ payments, customers, compact = false, onStatement }) {
  return (
    <div className="table-responsive">
      <table className="table data-table">
        <thead>
          <tr>
            <th>Receipt</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Mode</th>
            <th className="text-end">Amount</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => {
            const c = customers.find((x) => x.id === p.customerId);
            return (
              <tr key={p.id}>
                <td>
                  <span className="receipt-tag">{p.receipt}</span>
                </td>
                <td>
                  <button
                    className="customer-link"
                    onClick={() => onStatement?.(p.customerId)}
                  >
                    {c?.name || "Unknown"}
                    <small>{p.customerId}</small>
                  </button>
                </td>
                <td>
                  {new Date(p.date + "T00:00:00").toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td>
                  <span className="mode-tag">{p.mode}</span>
                </td>
                <td className="text-end amount-cell">{money(p.amount)}</td>
              </tr>
            );
          })}
          {payments.length === 0 && (
            <tr>
              <td colSpan="5" className="empty-state">
                No collection entries yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Statement({
  customers,
  selectedCustomer,
  selectedId,
  setSelectedId,
  payments,
  sales,
  total,
  onAdd,
}) {
  const [filter, setFilter] = useState("");
  const [area, setArea] = useState(selectedCustomer?.area || "");
  useEffect(() => {
    if (selectedCustomer?.area) setArea(selectedCustomer.area);
  }, [selectedId]);
  const areaOptions = [...new Set(customers.map((c) => c.area))].sort();
  const areaCustomers = customers.filter((c) => c.area === area);
  const currentCustomer = customers.find((c) => c.id === selectedId);
  const visible = payments.filter((p) => !filter || p.date.startsWith(filter));
  const chooseArea = (value) => {
    setArea(value);
    const first = customers.find((c) => c.area === value);
    setSelectedId(first?.id || "");
  };
  if (!customers.length)
    return (
      <div className="panel empty-state">
        Add a customer to view a statement.
      </div>
    );
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Customer statement</h2>
          <p>
            Choose an area first, then select a customer to view their receipt
            history.
          </p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> Enter collection
        </button>
      </div>
      <section className="statement-head panel">
        <div className="statement-person">
          <div className="statement-avatar">
            {currentCustomer?.name?.[0] || "?"}
          </div>
          <div>
            <div className="eyebrow">CUSTOMER ACCOUNT</div>
            <h2>{currentCustomer?.name || "Select a customer"}</h2>
            <p>
              {currentCustomer
                ? `${currentCustomer.id} · ${currentCustomer.area}, ${currentCustomer.village}`
                : "Choose a customer below"}
            </p>
          </div>
        </div>
        <div className="statement-select statement-select-grid">
          <div>
            <label className="form-label">1. Select area</label>
            <select
              className="form-select"
              value={area}
              onChange={(e) => chooseArea(e.target.value)}
            >
              <option value="">Select area</option>
              {areaOptions.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">2. Select customer</label>
            <select
              className="form-select"
              value={
                areaCustomers.some((c) => c.id === selectedId) ? selectedId : ""
              }
              onChange={(e) => setSelectedId(e.target.value)}
              disabled={!area}
            >
              <option value="">Select customer</option>
              {areaCustomers.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name} · {c.id}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">3. Mobile number</label>
            <input
              className="form-control"
              value={
                currentCustomer?.id === selectedId &&
                currentCustomer?.area === area
                  ? currentCustomer.phone
                  : ""
              }
              placeholder="Auto-filled"
              readOnly
            />
          </div>
        </div>
      </section>
      {currentCustomer && currentCustomer.area === area && (
        <>
          <div className="statement-summary">
            <div className="summary-card">
              <span>Available chit balance</span>
              <strong>{money(total)}</strong>
              <small>Collections less chit utilised in sales</small>
            </div>
            <div className="summary-card">
              <span>Total transactions</span>
              <strong>{payments.length}</strong>
              <small>Paper receipts entered</small>
            </div>
            <div className="summary-card">
              <span>Account status</span>
              <strong className="status-text">{currentCustomer.status}</strong>
              <small>Current account state</small>
            </div>
          </div>
          <section className="panel">
            <div className="panel-head statement-table-head">
              <div>
                <h3>Customer account ledger</h3>
                <p>
                  Collections increase the balance; chit redemption on sales
                  reduces it.
                </p>
              </div>
              <input
                className="form-control month-filter"
                type="month"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
            <StatementLedger
              payments={payments}
              sales={sales}
              filter={filter}
            />
          </section>
        </>
      )}
    </>
  );
}

function InventoryPage({
  metal,
  movements,
  variants,
  items,
  onAddItem,
  onAdd,
  onAdjust,
}) {
  const [newItem, setNewItem] = useState("");
  const rows = items.map((item) => {
    const matching = movements.filter(
      (m) => (m.itemId || "legacy") === item.id,
    );
    const stock = matching.reduce(
      (sum, m) =>
        sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
      0,
    );
    const inward = matching
      .filter((m) => m.direction === "IN")
      .reduce((s, m) => s + Number(m.grams), 0);
    const outward = matching
      .filter((m) => m.direction === "OUT")
      .reduce((s, m) => s + Number(m.grams), 0);
    return { ...item, stock, inward, outward };
  });
  const balance = movements.reduce(
    (sum, m) =>
      sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
    0,
  );
  const inward = movements
    .filter((m) => m.direction === "IN")
    .reduce((s, m) => s + Number(m.grams), 0);
  const outward = movements
    .filter((m) => m.direction === "OUT")
    .reduce((s, m) => s + Number(m.grams), 0);
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>{metal} stock movement</h2>
          <p>Track stock by jewellery item, batch reference and weight.</p>
        </div>
        <div className="inventory-actions">
          <button className="btn btn-primary" onClick={() => onAdd(metal)}>
            <ArrowDownToLine size={16} /> Stock inward
          </button>
          <button className="btn btn-light" onClick={() => onAdjust(metal)}>
            <ArrowUpFromLine size={16} /> Stock adjustment
          </button>
        </div>
      </div>
      <div className="statement-summary">
        <div className="summary-card">
          <span>Available {metal}</span>
          <strong>{balance.toFixed(3)} g</strong>
          <small>Current total item stock</small>
        </div>
        <div className="summary-card">
          <span>Total inward</span>
          <strong>{inward.toFixed(3)} g</strong>
          <small>All stock additions</small>
        </div>
        <div className="summary-card">
          <span>Total outward</span>
          <strong>{outward.toFixed(3)} g</strong>
          <small>Sales and stock reductions</small>
        </div>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>{metal} item stock</h3>
            <p>Available weight for each jewellery item.</p>
          </div>
          <span className="result-count">{items.length} items</span>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Available stock</th>
                <th>Inward</th>
                <th>Outward</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((v) => (
                <tr key={v.id}>
                  <td>
                    <b>{v.name}</b>
                  </td>
                  <td className="amount-cell">{v.stock.toFixed(3)} g</td>
                  <td>{v.inward.toFixed(3)} g</td>
                  <td className="out-amount">{v.outward.toFixed(3)} g</td>
                  <td>
                    <span
                      className={`status ${v.stock > 0 ? "active" : "closed"}`}
                    >
                      {v.stock > 0 ? "In stock" : "No stock"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Manage jewellery items</h3>
            <p>
              Add an item once and use it in both Gold and Silver inward and
              Sales.
            </p>
          </div>
        </div>
        <form
          className="d-flex gap-2 flex-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            onAddItem(newItem);
            setNewItem("");
          }}
        >
          <input
            className="form-control"
            style={{ maxWidth: 360 }}
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            placeholder="e.g. Nose pin, Pendant, Waist chain"
          />
          <button className="btn btn-primary" type="submit">
            <Plus size={16} /> Add item
          </button>
        </form>
        <div className="d-flex gap-2 flex-wrap mt-3">
          {items.map((x) => (
            <span className="purity-chip" key={x.id}>
              {x.name}
            </span>
          ))}
        </div>
      </section>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Recent {metal.toLowerCase()} stock movements</h3>
            <p>
              Inward and outward transaction history, including HUID and Melting
              No.
            </p>
          </div>
          <span className="result-count">{movements.length} movements</span>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Movement</th>
                <th>Item</th>
                <th>HUID</th>
                <th>Melting No.</th>
                <th>Weight</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {[...movements]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((m) => (
                  <tr key={m.id}>
                    <td>{m.date}</td>
                    <td>
                      <span
                        className={`movement-tag ${m.direction.toLowerCase()}`}
                      >
                        {m.direction}
                      </span>
                    </td>
                    <td>{m.itemName || "General stock"}</td>
                    <td>{m.huid || "—"}</td>
                    <td>{m.meltingNo || "—"}</td>
                    <td
                      className={
                        m.direction === "IN" ? "amount-cell" : "out-amount"
                      }
                    >
                      {m.direction === "IN" ? "+" : "−"}
                      {Number(m.grams).toFixed(3)} g
                    </td>
                    <td>
                      {m.description}
                      <small className="cell-sub">{m.note}</small>
                    </td>
                  </tr>
                ))}
              {!movements.length && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No stock movements yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function VariantManagementPage({
  metal,
  movements,
  variants,
  onBack,
  onAdd,
  onEdit,
}) {
  const variantRows = variants.map((v) => {
    const matching = movements.filter(
      (m) => normalizePurity(m.purity) === normalizePurity(v.purity),
    );
    const stock = matching.reduce(
      (sum, m) =>
        sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
      0,
    );
    const inward = matching
      .filter((m) => m.direction === "IN")
      .reduce((s, m) => s + Number(m.grams), 0);
    const outward = matching
      .filter((m) => m.direction === "OUT")
      .reduce((s, m) => s + Number(m.grams), 0);
    return { ...v, stock, inward, outward };
  });
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Manage {metal} variants</h2>
          <p>
            Add, edit or deactivate purity and grade options used in stock
            entries and sales.
          </p>
        </div>
        <div className="inventory-actions">
          <button className="btn btn-light" onClick={onBack}>
            Back to {metal} stock
          </button>
          <button className="btn btn-primary" onClick={() => onAdd(metal)}>
            <Plus size={16} /> Add variant
          </button>
        </div>
      </div>
      <section className="panel variant-panel">
        <div className="panel-head">
          <div>
            <h3>{metal} purity variants</h3>
            <p>
              Inactive variants remain in historical records but are hidden from
              new stock and sales entries.
            </p>
          </div>
          <span className="result-count">{variantRows.length} variants</span>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Variant</th>
                <th>Purity</th>
                <th>Karat / grade</th>
                <th>Available stock</th>
                <th>Inward</th>
                <th>Outward</th>
                <th>Low-stock alert</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {variantRows.map((v) => (
                <tr key={v.id}>
                  <td>
                    <b>{v.name}</b>
                  </td>
                  <td>
                    <span className="purity-chip">{v.purity}</span>
                  </td>
                  <td>{v.karat}</td>
                  <td className="amount-cell">{v.stock.toFixed(3)} g</td>
                  <td>{v.inward.toFixed(3)} g</td>
                  <td className="out-amount">{v.outward.toFixed(3)} g</td>
                  <td>{v.alertGrams} g</td>
                  <td>
                    <span
                      className={`status ${v.active ? "active" : "closed"}`}
                    >
                      {v.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <button
                      className="view-btn"
                      onClick={() => onEdit(v, metal)}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
              {!variantRows.length && (
                <tr>
                  <td colSpan="9" className="empty-state">
                    No variants yet. Add your first variant.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="variant-footer">
          <span>Need another purity or grade?</span>
          <button className="text-action" onClick={() => onAdd(metal)}>
            <Plus size={14} /> Add {metal} variant
          </button>
        </div>
      </section>
    </>
  );
}

function GoldVariantForm({ variant, metal, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <Field
        label="Variant name"
        name="name"
        placeholder={
          metal === "Gold" ? "e.g. 22K Hallmarked Gold" : "e.g. Sterling Silver"
        }
        defaultValue={variant?.name || ""}
        required
      />
      <Field
        label="Purity / fineness"
        name="purity"
        placeholder="e.g. 916"
        defaultValue={variant?.purity || ""}
        required
      />
      <Field
        label="Karat"
        name="karat"
        placeholder={metal === "Gold" ? "e.g. 22K" : "e.g. 925 grade"}
        defaultValue={variant?.karat || ""}
        required
      />
      <Field
        label="Low-stock alert (grams)"
        name="alertGrams"
        type="number"
        min="0"
        step="0.001"
        placeholder="e.g. 50"
        defaultValue={variant?.alertGrams ?? 0}
      />
      <div className="full-field variant-modal-note">
        Opening stock is entered separately through{" "}
        <b>Stock movement → Inward</b>. This keeps the stock ledger auditable.
      </div>
      <label className="variant-active full-field">
        <input
          type="checkbox"
          name="active"
          defaultChecked={variant ? variant.active : true}
        />{" "}
        Active variant (available for new stock entries and sales)
      </label>
      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary">
          {variant ? "Save changes" : "Add variant"}
        </button>
      </div>
    </form>
  );
}

function StockForm({ metal, items, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div>
        <label className="form-label">Metal</label>
        <input className="form-control" value={metal} readOnly />
      </div>
      <div>
        <label className="form-label">Jewellery item</label>
        <select name="itemId" className="form-select" required>
          {items.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </div>
      <Field
        label="Vendor / Description"
        name="description"
        placeholder="e.g. Purchase from vendor"
      />
      <Field
        label="Weight (grams)"
        name="grams"
        type="number"
        min="0.001"
        step="any"
        placeholder="e.g. 2.125"
        required
      />
      <Field label="HUID (optional)" name="huid" placeholder="Enter HUID" />
      <Field
        label="M.no. / Melting No. (optional)"
        name="meltingNo"
        placeholder="Enter melting number"
      />
      <Field
        label="Date"
        name="date"
        type="date"
        defaultValue={today()}
        required
      />
      <div className="full-field">
        <label className="form-label">Notes</label>
        <input
          className="form-control"
          name="note"
          placeholder="Supplier, bill number or notes"
        />
      </div>
      <div className="form-hint full-field">
        Stock inward is recorded under the selected metal and item. HUID and
        Melting No. are saved with this inward batch.
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary">Save inward</button>
      </div>
    </form>
  );
}

function StockAdjustmentForm({ metal, items, movements, onSubmit, onCancel }) {
  const [itemId, setItemId] = useState(items[0]?.id || "");
  const [adjustmentType, setAdjustmentType] = useState("increase");
  const available = movements
    .filter((m) => m.metal === metal && (m.itemId || "legacy") === itemId)
    .reduce(
      (sum, m) =>
        sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
      0,
    );
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div className="full-field">
        <label className="form-label">Adjustment type</label>
        <select
          name="adjustmentType"
          className="form-select"
          value={adjustmentType}
          onChange={(e) => setAdjustmentType(e.target.value)}
        >
          <option value="increase">Increase stock</option>
          <option value="decrease">Decrease stock</option>
        </select>
      </div>
      <div>
        <label className="form-label">Metal</label>
        <input className="form-control" value={metal} readOnly />
      </div>
      <div>
        <label className="form-label">Jewellery item</label>
        <select
          name="itemId"
          className="form-select"
          value={itemId}
          onChange={(e) => setItemId(e.target.value)}
          required
        >
          {items.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </div>
      <div className="full-field">
        <label className="form-label">Current available stock</label>
        <input
          className="form-control"
          value={`${available.toFixed(3)} g`}
          readOnly
        />
      </div>
      <Field
        label="Adjustment weight (grams)"
        name="grams"
        type="number"
        min="0.001"
        step="any"
        required
      />
      <Field
        label="Adjustment date"
        name="date"
        type="date"
        defaultValue={today()}
        required
      />
      <div className="full-field">
        <label className="form-label">Reason for adjustment</label>
        <input
          className="form-control"
          name="reason"
          placeholder="e.g. Physical stock count correction"
          required
        />
      </div>
      <div className="form-hint full-field">
        {adjustmentType === "increase"
          ? "This adds weight to the selected item."
          : "This subtracts weight. Stock cannot become negative."}
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary">Save adjustment</button>
      </div>
    </form>
  );
}

function SaleForm({
  customers,
  balances,
  stockMovements,
  items,
  onSubmit,
  onCancel,
}) {
  const [customerType, setCustomerType] = useState("existing");
  const [area, setArea] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [metal, setMetal] = useState("Gold");
  const [itemId, setItemId] = useState(items[0]?.id || "");
  const [batchId, setBatchId] = useState("");
  const [saleWeight, setSaleWeight] = useState("");
  const availableCustomers = customers.filter(
    (c) => c.status === "Active" && c.area === area,
  );
  const selectedItem = items.find((x) => x.id === itemId);
  const matchingMovements = stockMovements.filter(
    (m) => m.metal === metal && (m.itemId || "legacy") === itemId,
  );
  const stock = matchingMovements.reduce(
    (sum, m) =>
      sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
    0,
  );
  const batches = matchingMovements
    .filter((m) => m.direction === "IN" && (m.huid || m.meltingNo))
    .map((m) => ({
      ...m,
      remaining: stockMovements
        .filter((x) => x.id === m.id || x.batchId === m.id)
        .reduce(
          (sum, x) =>
            sum + (x.direction === "IN" ? Number(x.grams) : -Number(x.grams)),
          0,
        ),
    }))
    .filter((m) => m.remaining > 0);
  const selectedBatch = batches.find((x) => x.id === batchId);
  const balance = balances[customerId] || 0;
  function changeArea(value) {
    setArea(value);
    setCustomerId("");
  }
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div className="full-field">
        <label className="form-label">Customer type</label>
        <div className="d-flex gap-3 flex-wrap">
          <label className="form-check-label">
            <input
              className="form-check-input me-2"
              type="radio"
              name="customerType"
              value="existing"
              checked={customerType === "existing"}
              onChange={() => setCustomerType("existing")}
            />
            Existing chit customer
          </label>
          <label className="form-check-label">
            <input
              className="form-check-input me-2"
              type="radio"
              name="customerType"
              value="walkin"
              checked={customerType === "walkin"}
              onChange={() => {
                setCustomerType("walkin");
                setCustomerId("");
                setArea("");
              }}
            />
            New / walk-in customer
          </label>
        </div>
      </div>
      {customerType === "existing" ? (
        <>
          <div>
            <label className="form-label">1. Area</label>
            <select
              className="form-select"
              value={area}
              onChange={(e) => changeArea(e.target.value)}
              required
            >
              <option value="">Select area</option>
              {[
                ...new Set(
                  customers
                    .filter((c) => c.status === "Active")
                    .map((c) => c.area),
                ),
              ]
                .sort()
                .map((a) => (
                  <option key={a}>{a}</option>
                ))}
            </select>
          </div>
          <div>
            <label className="form-label">2. Customer</label>
            <select
              name="customerId"
              className="form-select"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              required
              disabled={!area}
            >
              <option value="">Select customer</option>
              {availableCustomers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · {c.id}
                </option>
              ))}
            </select>
          </div>
          <div className="full-field">
            <label className="form-label">Available chit balance</label>
            <input
              className="form-control"
              readOnly
              value={customerId ? money(balance) : "Select customer first"}
            />
          </div>
        </>
      ) : (
        <>
          <Field
            label="Customer name"
            name="walkInName"
            placeholder="Enter customer name"
            required
          />
          <Field
            label="Mobile number (optional)"
            name="walkInPhone"
            placeholder="10-digit mobile number"
            pattern="[0-9]{10}"
          />
        </>
      )}
      <div>
        <label className="form-label">Metal</label>
        <select
          name="metal"
          className="form-select"
          value={metal}
          onChange={(e) => {
            setMetal(e.target.value);
            setBatchId("");
            setSaleWeight("");
          }}
        >
          <option>Gold</option>
          <option>Silver</option>
        </select>
        <small className="cell-sub">
          Available {selectedItem?.name || "item"}: {stock.toFixed(3)} g
        </small>
      </div>
      <div>
        <label className="form-label">Jewellery item</label>
        <select
          name="itemId"
          className="form-select"
          value={itemId}
          onChange={(e) => {
            setItemId(e.target.value);
            setBatchId("");
            setSaleWeight("");
          }}
          required
        >
          {items.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
      </div>
      <div className="full-field">
        <label className="form-label">
          Inward batch / HUID / Melting No. (optional)
        </label>
        <select
          name="batchId"
          className="form-select"
          value={batchId}
          onChange={(e) => {
            const id = e.target.value;
            setBatchId(id);

            const batch = batches.find((b) => b.id === id);

            setSaleWeight(batch ? batch.remaining.toFixed(3) : "");
          }}
        >
          <option value="">Use overall item stock (no batch link)</option>
          {batches.map((b) => (
            <option key={b.id} value={b.id}>
              {[
                b.huid && `HUID ${b.huid}`,
                b.meltingNo && `M.no. ${b.meltingNo}`,
              ]
                .filter(Boolean)
                .join(" · ")}{" "}
              — {b.remaining.toFixed(3)} g available
            </option>
          ))}
        </select>
        {selectedBatch && (
          <small className="cell-sub">
            This sale will be linked to the selected inward batch.
          </small>
        )}
      </div>
      <div>
        <label className="form-label">Weight (grams)</label>
        <input
          className="form-control"
          name="grams"
          type="number"
          min="0.001"
          max={selectedBatch?.remaining}
          step="any"
          placeholder="e.g. 2.125"
          value={saleWeight}
          onChange={(e) => setSaleWeight(e.target.value)}
          required
        />
        {selectedBatch && (
          <small className="cell-sub">
            Available in selected batch: {selectedBatch.remaining.toFixed(3)} g
          </small>
        )}
      </div>
      <Field
        label="Sale total (₹)"
        name="amount"
        type="number"
        min="1"
        step="any"
        placeholder="Including charges"
        required
      />
      {customerType === "existing" && (
        <Field
          label="Chit amount utilised (₹)"
          name="chitUsed"
          type="number"
          min="0"
          step="any"
          defaultValue="0"
          required
        />
      )}
      <Field
        label="Sale date"
        name="date"
        type="date"
        defaultValue={today()}
        required
      />
      <div>
        <label className="form-label">Other payment mode</label>
        <select name="mode" className="form-select">
          <option>Cash</option>
          <option>UPI</option>
          <option>Card</option>
          <option>Bank transfer</option>
          <option>Mixed</option>
          <option>Chit only</option>
        </select>
      </div>
      <div className="full-field">
        <label className="form-label">Notes</label>
        <input
          className="form-control"
          name="note"
          placeholder="Invoice reference or notes"
        />
      </div>
      <div className="form-hint full-field">
        Sale reduces stock for the selected item. Batch selection is optional;
        when selected, HUID and Melting No. are linked to the sale.
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary">Save sale</button>
      </div>
    </form>
  );
}

function SalesPage({ sales, customers, onAdd }) {
  const total = sales.reduce((s, x) => s + Number(x.amount), 0);
  const redeemed = sales.reduce((s, x) => s + Number(x.chitUsed || 0), 0);
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Sales</h2>
          <p>
            All jewellery purchases are sales, whether the buyer is an existing
            chit customer or a walk-in customer. Chit redemption is only a
            payment method.
          </p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> New sale
        </button>
      </div>
      <div className="statement-summary">
        <div className="summary-card">
          <span>Total sales</span>
          <strong>{money(total)}</strong>
          <small>{sales.length} demo invoices</small>
        </div>
        <div className="summary-card">
          <span>Chit utilised</span>
          <strong>{money(redeemed)}</strong>
          <small>Applied against customer purchases</small>
        </div>
        <div className="summary-card">
          <span>Other payments</span>
          <strong>{money(total - redeemed)}</strong>
          <small>Cash, UPI, card or bank</small>
        </div>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Sales register</h3>
            <p>Customer purchases and chit redemption</p>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Item / Category</th>
                <th>Metal</th>
                <th>Weight</th>
                <th>HUID</th>
                <th>Melting No.</th>
                <th>Sale total</th>
                <th>Chit used</th>
              </tr>
            </thead>
            <tbody>
              {[...sales]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((s) => (
                  <tr key={s.id}>
                    <td>
                      <span className="receipt-tag">{s.saleNo}</span>
                    </td>
                    <td>
                      {s.customerName ||
                        customers.find((c) => c.id === s.customerId)?.name ||
                        "Walk-in"}
                      <small className="cell-sub">
                        {s.customerId || s.customerPhone || "Walk-in sale"}
                      </small>
                    </td>
                    <td>{s.date}</td>
                    <td>
                      {s.item}
                      <small className="cell-sub">
                        {s.category || "Jewellery"}
                      </small>
                    </td>
                    <td>{s.metal}</td>
                    <td>{Number(s.grams).toFixed(3)} g</td>
                    <td>{s.huid || "—"}</td>
                    <td>{s.meltingNo || "—"}</td>
                    <td className="amount-cell">{money(s.amount)}</td>
                    <td>{money(s.chitUsed)}</td>
                  </tr>
                ))}
              {!sales.length && (
                <tr>
                  <td colSpan="10" className="empty-state">
                    No sales yet. Create a demo sale to see how stock and chit
                    balance connect.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function OrderForm({ customers, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <Field
        label="Customer name"
        name="customerName"
        placeholder="Customer name"
        required
      />
      <Field
        label="Vendor name"
        name="vendorName"
        placeholder="Vendor / artisan name"
        required
      />
      <div className="full-field">
        <label className="form-label">Order description</label>
        <textarea
          className="form-control"
          name="description"
          rows="3"
          placeholder="Describe the custom jewellery, size, design, weight expectation, etc."
          required
        />
      </div>
      <Field
        label="Due date"
        name="dueDate"
        type="date"
        defaultValue={today()}
        required
      />
      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary">Save order</button>
      </div>
    </form>
  );
}

function OrdersPage({ orders, onAdd, onStatusChange }) {
  const pending = orders.filter((o) => o.status !== "Completed").length;
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Customer orders</h2>
          <p>
            Track customised jewellery orders sent to vendors and monitor their
            due dates.
          </p>
        </div>
        <button className="btn btn-primary" onClick={onAdd}>
          <Plus size={17} /> New order
        </button>
      </div>
      <div className="statement-summary">
        <div className="summary-card">
          <span>Total orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="summary-card">
          <span>Pending orders</span>
          <strong>{pending}</strong>
        </div>
        <div className="summary-card">
          <span>Completed orders</span>
          <strong>{orders.length - pending}</strong>
        </div>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Order register</h3>
            <p>
              Customer requirements, assigned vendor and delivery commitment.
            </p>
          </div>
          <span className="result-count">{orders.length} orders</span>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Order No.</th>
                <th>Customer</th>
                <th>Vendor</th>
                <th>Description</th>
                <th>Due date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {[...orders]
                .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
                .map((o) => (
                  <tr key={o.id}>
                    <td>
                      <b>{o.orderNo}</b>
                    </td>
                    <td>{o.customerName}</td>
                    <td>{o.vendorName}</td>
                    <td>{o.description}</td>
                    <td>{o.dueDate}</td>
                    <td>
                      <span
                        className={`status ${o.status === "Completed" ? "active" : "closed"}`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="view-btn"
                        disabled={o.status === "Completed"}
                        onClick={() => onStatusChange(o.id, "Completed")}
                      >
                        Mark completed
                      </button>
                    </td>
                  </tr>
                ))}
              {!orders.length && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No orders recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function ReportsPage({ customers, payments, sales, stockMovements }) {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const inRange = (date) =>
    (!fromDate || date >= fromDate) && (!toDate || date <= toDate);
  const filteredPayments = payments.filter((p) => inRange(p.date || ""));
  const filteredSales = sales.filter((s) => inRange(s.date || ""));
  const collected = filteredPayments.reduce(
    (sum, p) => sum + Number(p.amount),
    0,
  );
  const sold = filteredSales.reduce((sum, s) => sum + Number(s.amount), 0);
  const chit = filteredSales.reduce(
    (sum, s) => sum + Number(s.chitUsed || 0),
    0,
  );
  const otherPayments = filteredSales.reduce(
    (sum, s) =>
      sum +
      Number(s.otherPayment ?? Number(s.amount) - Number(s.chitUsed || 0)),
    0,
  );
  const stock = (metal) =>
    stockMovements
      .filter((m) => m.metal === metal)
      .reduce(
        (sum, m) =>
          sum + (m.direction === "IN" ? Number(m.grams) : -Number(m.grams)),
        0,
      );
  const balances = customers
    .map((c) => ({
      ...c,
      balance:
        payments
          .filter((p) => p.customerId === c.id)
          .reduce((sum, p) => sum + Number(p.amount), 0) -
        sales
          .filter((s) => s.customerId === c.id)
          .reduce((sum, s) => sum + Number(s.chitUsed || 0), 0),
    }))
    .filter((c) => c.balance > 0)
    .sort((a, b) => b.balance - a.balance);
  return (
    <>
      <div className="page-intro">
        <div>
          <h2>Business reports</h2>
          <p>
            View chit collections, jewellery sales and stock separately. Filter
            by a date range to review business activity.
          </p>
        </div>
        <div className="d-flex align-items-end gap-2 flex-wrap">
          <div>
            <label className="form-label mb-1">From date</label>
            <input
              type="date"
              className="form-control"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>
          <div>
            <label className="form-label mb-1">To date</label>
            <input
              type="date"
              className="form-control"
              value={toDate}
              min={fromDate || undefined}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
          <button
            className="btn btn-light"
            type="button"
            onClick={() => {
              setFromDate("");
              setToDate("");
            }}
          >
            Clear dates
          </button>
        </div>
      </div>
      <div className="stats-grid">
        <Stat
          icon={Wallet}
          label="Chit collections"
          value={money(collected)}
          foot={`${filteredPayments.length} collection receipts`}
          tone="green"
        />
        <Stat
          icon={ShoppingBag}
          label="Jewellery sales"
          value={money(sold)}
          foot={`${filteredSales.length} sales invoices`}
          tone="blue"
        />
        <Stat
          icon={IndianRupee}
          label="Chit utilised"
          value={money(chit)}
          foot="Included in sales payment settlement"
          tone="purple"
        />
        <Stat
          icon={IndianRupee}
          label="Other sale payments"
          value={money(otherPayments)}
          foot="Cash, UPI, card or bank"
          tone="orange"
        />
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Selected date range</h3>
            <p>Transactions included in the totals above.</p>
          </div>
          <span className="result-count">
            {filteredPayments.length + filteredSales.length} transactions
          </span>
        </div>
        <div className="statement-summary">
          <div className="summary-card">
            <span>Collection receipts</span>
            <strong>{filteredPayments.length}</strong>
          </div>
          <div className="summary-card">
            <span>Sales invoices</span>
            <strong>{filteredSales.length}</strong>
          </div>
        </div>
      </section>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Current stock summary</h3>
            <p>
              Available metal weight from inward, sales and adjustments recorded
              in the stock ledger.
            </p>
          </div>
        </div>
        <div className="statement-summary">
          <div className="summary-card">
            <span>Gold available</span>
            <strong>{stock("Gold").toFixed(3)} g</strong>
          </div>
          <div className="summary-card">
            <span>Silver available</span>
            <strong>{stock("Silver").toFixed(3)} g</strong>
          </div>
        </div>
      </section>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Customers with chit balance</h3>
            <p>
              Remaining chit balance after collection credits and sale
              redemptions.
            </p>
          </div>
          <span className="result-count">{balances.length} customers</span>
        </div>
        <div className="table-responsive">
          <table className="table data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Customer ID</th>
                <th>Area</th>
                <th>Remaining chit balance</th>
              </tr>
            </thead>
            <tbody>
              {balances.map((c) => (
                <tr key={c.id}>
                  <td>
                    <b>{c.name}</b>
                  </td>
                  <td>{c.id}</td>
                  <td>{c.area}</td>
                  <td className="amount-cell">{money(c.balance)}</td>
                </tr>
              ))}
              {!balances.length && (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No customers have a positive chit balance.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      <p className="form-hint mt-3">
        These are operational demo reports, not statutory accounting, profit or
        GST reports. Chit collections are not added to jewellery sales.
      </p>
    </>
  );
}

function StatementLedger({ payments, sales, filter }) {
  const events = [
    ...payments.map((p) => ({
      date: p.date,
      kind: "Collection",
      ref: p.receipt,
      description: `${p.mode} receipt`,
      credit: Number(p.amount),
      debit: 0,
      id: p.id,
    })),
    ...sales.map((s) => ({
      date: s.date,
      kind: "Chit redemption",
      ref: s.saleNo,
      description: `${s.item} · ${s.metal}`,
      credit: 0,
      debit: Number(s.chitUsed || 0),
      id: s.id,
    })),
  ].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  let balance = 0;
  const rows = events
    .map((e) => {
      balance += e.credit - e.debit;
      return { ...e, balance };
    })
    .filter((e) => !filter || e.date.startsWith(filter))
    .reverse();
  return (
    <div className="table-responsive">
      <table className="table data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Reference</th>
            <th>Description</th>
            <th className="text-end">Credit</th>
            <th className="text-end">Debit</th>
            <th className="text-end">Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>{r.date}</td>
              <td>
                <span
                  className={`movement-tag ${r.kind === "Collection" ? "in" : "out"}`}
                >
                  {r.kind}
                </span>
              </td>
              <td>{r.ref}</td>
              <td>{r.description}</td>
              <td className="text-end amount-cell">
                {r.credit ? money(r.credit) : "—"}
              </td>
              <td className="text-end out-amount">
                {r.debit ? money(r.debit) : "—"}
              </td>
              <td className="text-end">
                <b>{money(r.balance)}</b>
              </td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan="7" className="empty-state">
                No account activity for this period.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function CollectionForm({
  customers,
  areas,
  defaultCustomerId,
  onSubmit,
  onCancel,
}) {
  const initial =
    customers.find(
      (c) => c.id === defaultCustomerId && c.status === "Active",
    ) || customers.find((c) => c.status === "Active");
  const [area, setArea] = useState(initial?.area || "");
  const [customerId, setCustomerId] = useState(initial?.id || "");
  const available = customers.filter(
    (c) => c.status === "Active" && c.area === area,
  );
  function changeArea(value) {
    setArea(value);
    setCustomerId(
      customers.find((c) => c.status === "Active" && c.area === value)?.id ||
        "",
    );
  }
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div>
        <label className="form-label">1. Area / Street</label>
        <select
          className="form-select"
          value={area}
          onChange={(e) => changeArea(e.target.value)}
          required
        >
          <option value="">Select area</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="form-label">2. Customer</label>
        <select
          name="customerId"
          className="form-select"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          required
          disabled={!area}
        >
          <option value="">Select customer</option>
          {available.map((c) => (
            <option value={c.id} key={c.id}>
              {c.name} · {c.id}
            </option>
          ))}
        </select>
      </div>
      <div className="full-field">
        <label className="form-label">Customer mobile</label>
        <input
          className="form-control"
          value={customers.find((c) => c.id === customerId)?.phone || ""}
          placeholder="Auto-filled after customer selection"
          readOnly
        />
      </div>
      <Field
        label="Paper receipt number"
        name="receipt"
        placeholder="e.g. R-006"
        required
      />
      <Field
        label="Collection date"
        name="date"
        type="date"
        defaultValue={today()}
        required
      />
      <Field
        label="Amount received (₹)"
        name="amount"
        type="number"
        min="1"
        placeholder="Enter amount"
        required
      />
      <div>
        <label className="form-label">Payment mode</label>
        <select name="mode" className="form-select">
          <option>Cash</option>
          <option>UPI</option>
          <option>Bank transfer</option>
        </select>
      </div>
      <div className="form-hint full-field">
        Demo entry only. In production, staff member and creation timestamp will
        also be recorded.
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary">Save collection</button>
      </div>
    </form>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div
      className="modal-backdrop-custom"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  defaultValue,
  pattern,
  min,
  step,
}) {
  return (
    <div>
      <label className="form-label">{label}</label>
      <input
        className="form-control"
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        pattern={pattern}
        min={min}
        step={step}
      />
    </div>
  );
}
