const MONTHLY_TARGET = 1000;
const MONTHS_SO_FAR = 3; // January to March

const members = [
  {
    id: 1,
    name: "Wanjiru Kamau",
    phone: "0712345678",
    payments: [1000, 1000, 1000],
  },
  {
    id: 2,
    name: "Otieno Odhiambo",
    phone: "0722111222",
    payments: [1000, 500],
  },
  { id: 3, name: "Akinyi Achieng", phone: "0733444555", payments: [3200] },
  { id: 4, name: "Mutua Musyoka", phone: "0700987654", payments: [] },
  {
    id: 5,
    name: "Chebet Kiprono",
    phone: "0711222333",
    payments: [1000, 1000],
  },
  {
    id: 6,
    name: "Hassan Abdi",
    phone: "0799888777",
    payments: [500, 500, 500, 500],
  },
  {
    id: 7,
    name: "Njeri Mwangi",
    phone: "0745678901",
    payments: [1000, 1000, 1500],
  },
  { id: 8, name: "Kibet Langat", phone: "0768123456", payments: [200] },
];

// --- Pure Data Functions (no DOM access) ---

function expectedAmount() {
  return MONTHLY_TARGET * MONTHS_SO_FAR;
}

function totalPaid(member) {
  return member.payments.reduce((sum, amount) => sum + amount, 0);
}

function balance(member) {
  return totalPaid(member) - expectedAmount();
}

function status(member) {
  const memberBalance = balance(member);
  if (memberBalance < 0) return "Owes";
  if (memberBalance > 0) return "Ahead";
  return "Up to date";
}

function groupTotal(list) {
  return list.reduce((sum, member) => sum + totalPaid(member), 0);
}

function computeSummary(list) {
  const totalCollected = groupTotal(list);
  const goodCount = list.filter((m) => status(m) !== "Owes").length;
  const owingMembers = list.filter((m) => status(m) === "Owes");
  const totalOwed = owingMembers.reduce(
    (sum, m) => sum + Math.abs(balance(m)),
    0,
  );

  const topMember = list.reduce((best, current) => {
    if (!best) return current;
    return totalPaid(current) > totalPaid(best) ? current : best;
  }, null);

  return {
    totalCollected,
    goodCount,
    owesCount: owingMembers.length,
    totalOwed,
    topContributor: topMember
      ? `${topMember.name} (KSh ${formatKsh(totalPaid(topMember))})`
      : "—",
  };
}

function filterMembers(list, query, statusFilter) {
  const normalized = query.trim().toLowerCase();

  return list.filter((member) => {
    const matchesStatus =
      statusFilter === "All" || status(member) === statusFilter;
    if (!matchesStatus) return false;

    if (!normalized) return true;
    const nameMatch = member.name.toLowerCase().includes(normalized);
    const phoneMatch = member.phone.toLowerCase().includes(normalized);
    return nameMatch || phoneMatch;
  });
}

function sortMembers(list, sortKey) {
  const copy = [...list];

  if (sortKey === "balance-asc") {
    return copy.sort(
      (a, b) => balance(a) - balance(b) || a.name.localeCompare(b.name),
    );
  }

  return copy.sort((a, b) => a.name.localeCompare(b.name));
}

function validatePaymentAmount(rawValue) {
  const amount = Number(rawValue);
  if (!Number.isInteger(amount) || amount < 50 || amount > 100000) {
    return {
      valid: false,
      message: "Enter a whole number between KSh 50 and KSh 100,000.",
    };
  }
  return { valid: true, amount };
}

// --- Formatting & DOM Helpers ---

function formatKsh(amount) {
  return new Intl.NumberFormat("en-KE").format(amount);
}

function formatSignedKsh(amount) {
  if (amount > 0) return `+KSh ${formatKsh(amount)}`;
  if (amount < 0) return `-KSh ${formatKsh(Math.abs(amount))}`;
  return "KSh 0";
}

function statusBadgeClass(memberStatus) {
  if (memberStatus === "Owes") return "badge-owes";
  if (memberStatus === "Ahead") return "badge-ahead";
  return "badge-up-to-date";
}

// --- Cached DOM References ---

const els = {
  totalCollected: document.getElementById("summary-total-collected"),
  goodCount: document.getElementById("summary-good-count"),
  owesCount: document.getElementById("summary-owes-count"),
  totalOwed: document.getElementById("summary-total-owed"),
  topContributor: document.getElementById("summary-top-contributor"),
  searchInput: document.getElementById("search-input"),
  statusFilter: document.getElementById("status-filter"),
  sortSelect: document.getElementById("sort-select"),
  paymentForm: document.getElementById("payment-form"),
  memberSelect: document.getElementById("member-select"),
  amountInput: document.getElementById("amount-input"),
  feedback: document.getElementById("payment-feedback"),
  emptyState: document.getElementById("empty-state"),
  tableWrapper: document.getElementById("table-wrapper"),
  tbody: document.getElementById("members-tbody"),
};

function populateMemberSelect() {
  els.memberSelect.textContent = "";

  members.forEach((member) => {
    const option = document.createElement("option");
    option.value = String(member.id);
    option.textContent = member.name;
    els.memberSelect.appendChild(option);
  });
}

function renderSummary(summary) {
  els.totalCollected.textContent = `KSh ${formatKsh(summary.totalCollected)}`;
  els.goodCount.textContent = String(summary.goodCount);
  els.owesCount.textContent = String(summary.owesCount);
  els.totalOwed.textContent = `KSh ${formatKsh(summary.totalOwed)}`;
  els.topContributor.textContent = summary.topContributor;
}

function buildMemberRow(member) {
  const tr = document.createElement("tr");
  const paid = totalPaid(member);
  const bal = balance(member);
  const memberStatus = status(member);

  if (memberStatus === "Owes") {
    tr.classList.add("row-owes");
  }

  const cells = [
    { text: member.name, className: "" },
    { text: member.phone, className: "" },
    { text: String(member.payments.length), className: "num" },
    { text: `KSh ${formatKsh(paid)}`, className: "num" },
    { text: formatSignedKsh(bal), className: "num" },
  ];

  cells.forEach(({ text, className }) => {
    const td = document.createElement("td");
    if (className) td.className = className;
    td.textContent = text;
    tr.appendChild(td);
  });

  const statusTd = document.createElement("td");
  const badge = document.createElement("span");
  badge.className = `badge ${statusBadgeClass(memberStatus)}`;
  badge.textContent = memberStatus;
  statusTd.appendChild(badge);
  tr.appendChild(statusTd);

  return tr;
}

function renderTable(visibleMembers) {
  els.tbody.textContent = "";

  if (visibleMembers.length === 0) {
    els.tableWrapper.hidden = true;
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  els.tableWrapper.hidden = false;

  visibleMembers.forEach((member) => {
    els.tbody.appendChild(buildMemberRow(member));
  });
}

function renderAll() {
  const summary = computeSummary(members);
  renderSummary(summary);

  const filtered = filterMembers(
    members,
    els.searchInput.value,
    els.statusFilter.value,
  );
  const sorted = sortMembers(filtered, els.sortSelect.value);
  renderTable(sorted);
}

function handlePaymentSubmit(event) {
  event.preventDefault();

  const memberId = Number(els.memberSelect.value);
  const targetMember = members.find((m) => m.id === memberId);
  if (!targetMember) {
    els.feedback.textContent = "Please select a valid member.";
    els.feedback.className = "feedback is-error";
    return;
  }

  const validation = validatePaymentAmount(els.amountInput.value);
  if (!validation.valid) {
    els.feedback.textContent = validation.message;
    els.feedback.className = "feedback is-error";
    els.amountInput.focus();
    return;
  }

  targetMember.payments.push(validation.amount);
  els.amountInput.value = "";
  els.feedback.textContent = `Recorded KSh ${formatKsh(validation.amount)} for ${targetMember.name}.`;
  els.feedback.className = "feedback is-success";

  renderAll();
}

// --- Event Wiring ---

els.searchInput.addEventListener("input", renderAll);
els.statusFilter.addEventListener("change", renderAll);
els.sortSelect.addEventListener("change", renderAll);
els.paymentForm.addEventListener("submit", handlePaymentSubmit);

populateMemberSelect();
renderAll();
