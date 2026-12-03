import Dexie from "dexie";

export const db = new Dexie("VoiceKhatariDB");

db.version(1).stores({
  customers: "id, name, phone, balance, last, createdAt",
  transactions: "id, customerId, customer, type, createdAt",
  meta: "key",
});

const AVATAR_COLORS = ["mint", "peach", "lavender", "blue", "yellow", "pink"];

const dayMs = 24 * 60 * 60 * 1000;

function makeInitialSeed() {
  const now = Date.now();
  const customers = [
    { id: "C001", name: "Ramesh Kumar", phone: "+91 98765 43210", balance: 2450, initials: "RK", color: "mint", last: "Today", createdAt: now - 6000 },
    { id: "C002", name: "Suresh Gowda", phone: "+91 98450 12345", balance: 1800, initials: "SG", color: "peach", last: "Yesterday", createdAt: now - 5000 },
    { id: "C003", name: "Lakshmi Devi", phone: "+91 99860 56789", balance: 750, initials: "LD", color: "lavender", last: "Today", createdAt: now - 4000 },
    { id: "C004", name: "Manjunath", phone: "+91 99001 23456", balance: 0, initials: "M", color: "blue", last: "2 days ago", createdAt: now - 3000 },
    { id: "C005", name: "Anitha", phone: "+91 98451 98765", balance: 3200, initials: "A", color: "yellow", last: "Today", createdAt: now - 2000 },
    { id: "C006", name: "Prakash", phone: "+91 99009 87654", balance: 1250, initials: "P", color: "pink", last: "3 days ago", createdAt: now - 1000 },
  ];

  const transactions = [
    { id: "TXN-1048", customerId: "C001", customer: "Ramesh Kumar", type: "Credit", amount: 500, date: "Today, 10:42 AM", method: "Voice entry", createdAt: now - 1 * 60 * 60 * 1000 },
    { id: "TXN-1047", customerId: "C003", customer: "Lakshmi Devi", type: "Payment", amount: 300, date: "Today, 10:15 AM", method: "Voice entry", createdAt: now - 2 * 60 * 60 * 1000 },
    { id: "TXN-1046", customerId: "C005", customer: "Anitha", type: "Credit", amount: 850, date: "Today, 9:30 AM", method: "Manual entry", createdAt: now - 3 * 60 * 60 * 1000 },
    { id: "TXN-1045", customerId: "C002", customer: "Suresh Gowda", type: "Payment", amount: 500, date: "Yesterday, 6:20 PM", method: "Voice entry", createdAt: now - 1 * dayMs },
    { id: "TXN-1044", customerId: "C006", customer: "Prakash", type: "Credit", amount: 250, date: "Yesterday, 4:05 PM", method: "Manual entry", createdAt: now - 1 * dayMs - 3600 * 1000 },
    { id: "TXN-1043", customerId: "C001", customer: "Ramesh Kumar", type: "Payment", amount: 200, date: "Yesterday, 11:12 AM", method: "Voice entry", createdAt: now - 1 * dayMs - 7200 * 1000 },
    { id: "TXN-1042", customerId: "C005", customer: "Anitha", type: "Credit", amount: 400, date: "Nov 21, 2:15 PM", method: "Manual entry", createdAt: now - 3 * dayMs },
  ];

  return { customers, transactions };
}

export function formatTransactionDate(timestamp) {
  const d = new Date(timestamp);
  const now = new Date();
  const timeStr = d.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  if (d.toDateString() === now.toDateString()) {
    return `Today, ${timeStr}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${timeStr}`;
  }

  const datePart = d.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });
  return `${datePart}, ${timeStr}`;
}

export function isTransactionToday(tx) {
  if (typeof tx?.createdAt === "number") {
    return new Date(tx.createdAt).toDateString() === new Date().toDateString();
  }
  return Boolean(tx?.date?.startsWith("Today"));
}

export async function loadLedgerData() {
  const [customers, transactions] = await Promise.all([
    db.customers.orderBy("createdAt").toArray(),
    db.transactions.orderBy("createdAt").reverse().toArray(),
  ]);
  return { customers, transactions };
}

export async function initializeLedger() {
  const seededFlag = await db.meta.get("seeded");
  const existingCount = await db.customers.count();

  if (!seededFlag && existingCount === 0) {
    const { customers, transactions } = makeInitialSeed();
    await db.transaction("rw", db.customers, db.transactions, db.meta, async () => {
      await db.customers.bulkPut(customers);
      await db.transactions.bulkPut(transactions);
      await db.meta.put({ key: "seeded", value: true });
    });
  }

  return loadLedgerData();
}

export async function addCustomerRecord({ name, phone }) {
  const trimmedName = String(name || "").trim();
  if (!trimmedName) {
    throw new Error("Customer name is required.");
  }

  const trimmedPhone = String(phone || "").trim() || "Not provided";
  const initials = trimmedName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return db.transaction("rw", db.customers, async () => {
    const existing = await db.customers.toArray();
    const maxNumericId = existing.reduce((max, item) => {
      const match = /^C(\d+)$/.exec(item.id);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);

    const customer = {
      id: "C" + String(maxNumericId + 1).padStart(3, "0"),
      name: trimmedName,
      phone: trimmedPhone,
      balance: 0,
      initials,
      color: AVATAR_COLORS[existing.length % AVATAR_COLORS.length],
      last: "Just added",
      createdAt: Date.now(),
    };

    await db.customers.add(customer);
    return customer;
  });
}

export async function recordTransactionInDb({ customerId, type, amount, method = "Voice entry" }) {
  const numericAmount = Number(amount);
  if (type !== "Credit" && type !== "Payment") {
    throw new Error("Transaction type must be Credit or Payment.");
  }
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    throw new Error("Please enter a valid positive amount.");
  }

  return db.transaction("rw", db.customers, db.transactions, async () => {
    const customer = await db.customers.get(customerId);
    if (!customer) {
      throw new Error("Selected customer was not found.");
    }

    const existingTxns = await db.transactions.toArray();
    const maxTxnNum = existingTxns.reduce((max, item) => {
      const match = /^TXN-(\d+)$/.exec(item.id);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 1048);

    const now = Date.now();
    const transaction = {
      id: `TXN-${maxTxnNum + 1}`,
      customerId: customer.id,
      customer: customer.name,
      type,
      amount: Math.round(numericAmount * 100) / 100,
      date: formatTransactionDate(now),
      method,
      createdAt: now,
    };

    const delta = type === "Credit" ? transaction.amount : -transaction.amount;
    const nextBalance = Math.max(0, Math.round((customer.balance + delta) * 100) / 100);

    await db.transactions.add(transaction);
    await db.customers.update(customer.id, {
      balance: nextBalance,
      last: "Today",
    });

    const updatedCustomer = { ...customer, balance: nextBalance, last: "Today" };
    return { transaction, updatedCustomer };
  });
}
