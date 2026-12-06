const cases = {
  "1": {
    name: "Jamie Davis", initials: "JD", avatar: "avatar-coral", email: "jamie.davis@email.com",
    subject: "Refund for duplicate charge", id: "#CS-2847", channel: "Email", time: "12 minutes ago", messageTime: "10:42 AM",
    message: "Hi, I noticed I was charged twice for my monthly subscription this month. I only have one account. Could you please check and refund the duplicate charge? My order number is #NS-2847. Thanks, Jamie",
    source: "Billing & Refund Policy",
    summary: "Customer reports a duplicate monthly subscription charge and requests a refund. Verify the two transactions before confirming a refund.",
    reply: "Hi Jamie,<br><br>Thanks for reaching out — I’m sorry for the concern. I can help look into this. I’ll verify the transactions on your account and, if there’s a duplicate charge, make sure it’s refunded according to our billing policy. You’ll receive an update by email within 1 business day.<br><br>Best,<br>Alex"
  },
  "2": {
    name: "Riley Lee", initials: "RL", avatar: "avatar-blue", email: "riley.lee@email.com",
    subject: "Can't access my account", id: "#CS-2846", channel: "Chat", time: "38 minutes ago", messageTime: "10:16 AM",
    message: "The password reset link keeps expiring before I can use it. I've tried twice this morning and still can't get into my account. Can someone help?",
    source: "Account Access Guide",
    summary: "Customer cannot complete password reset because links expire. Confirm the email on file and offer the secure reset flow; never request their password.",
    reply: "Hi Riley,<br><br>Sorry you're having trouble getting back in. For your security, please request a fresh password reset from the sign-in page and open the newest email within 15 minutes. If it still expires, reply here and we’ll help verify your account through our secure process. Please don’t send us your password.<br><br>Best,<br>Alex"
  },
  "3": {
    name: "Sam Kim", initials: "SK", avatar: "avatar-green", email: "sam.kim@email.com",
    subject: "Where is my order?", id: "#CS-2845", channel: "Email", time: "1 hour ago", messageTime: "9:54 AM",
    message: "Order #NS-48291 hasn't updated in a week. The tracking page still says it's in transit. Could you check what is happening?",
    source: "Shipping & Delivery Policy",
    summary: "Customer asks about a shipment with no tracking update for a week. Check carrier status and delivery exception procedures before promising an arrival date.",
    reply: "Hi Sam,<br><br>Thanks for flagging this. I’m sorry the tracking hasn’t updated. I’ll check the latest carrier scan for order #NS-48291 and follow up with the next steps if it’s delayed. We’ll send you an update within 1 business day.<br><br>Best,<br>Alex"
  },
  "4": {
    name: "Morgan Patel", initials: "MP", avatar: "avatar-yellow", email: "morgan.patel@email.com",
    subject: "Plan downgrade question", id: "#CS-2844", channel: "Email", time: "2 hours ago", messageTime: "8:42 AM",
    message: "If I downgrade my plan today, when does the change take effect? I want to make sure I don't lose access before the end of my billing cycle.",
    source: "Subscription Changes Guide",
    summary: "Customer wants to know when a plan downgrade takes effect. Verify the account's plan terms and renewal date; do not assume or alter the subscription.",
    reply: "Hi Morgan,<br><br>Happy to clarify. The timing can depend on your plan and billing cycle, so I’ll check the renewal date and applicable terms on your account before confirming. You’ll keep your current access until we verify the effective date together.<br><br>Best,<br>Alex"
  }
};

const toast = document.querySelector("#toast");
let toastTimer;
let currentCase = "1";
let isEditing = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function selectCase(id) {
  const item = cases[id];
  if (!item) return;
  currentCase = id;
  isEditing = false;
  document.querySelectorAll(".case-row").forEach(row => row.classList.toggle("selected", row.dataset.case === id));
  document.querySelector("#conversation-title").textContent = item.subject;
  document.querySelector("#conversation-meta").innerHTML = `${item.id} <span>·</span> via ${item.channel} <span>·</span> ${item.time}`;
  document.querySelector("#detail-avatar").className = `customer-avatar ${item.avatar}`;
  document.querySelector("#detail-avatar").textContent = item.initials;
  document.querySelector("#detail-customer").textContent = item.name;
  document.querySelector("#detail-email").textContent = item.email;
  document.querySelector("#customer-message").textContent = item.message;
  document.querySelector("#customer-message-author").textContent = `${item.name} · ${item.messageTime}`;
  document.querySelector("#ai-summary").textContent = item.summary;
  document.querySelector("#source-label").textContent = item.source;
  document.querySelector("#response-box").innerHTML = item.reply;
  document.querySelector("#response-box").contentEditable = "false";
  document.querySelector("#edit-button").innerHTML = "✎ <span>Edit</span>";
  document.querySelector("#feedback-confirm").textContent = "";
  document.querySelectorAll(".feedback-button").forEach(button => button.classList.remove("chosen"));
}

document.querySelectorAll(".case-row").forEach(row => row.addEventListener("click", () => selectCase(row.dataset.case)));

document.querySelector("#case-search").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();
  let visible = 0;
  document.querySelectorAll(".case-row").forEach(row => {
    const show = row.textContent.toLowerCase().includes(query);
    row.hidden = !show;
    if (show) visible++;
  });
  document.querySelector("#showing-count").textContent = visible;
});

document.querySelector("#edit-button").addEventListener("click", event => {
  const box = document.querySelector("#response-box");
  isEditing = !isEditing;
  box.contentEditable = String(isEditing);
  event.currentTarget.innerHTML = isEditing ? "✓ <span>Done editing</span>" : "✎ <span>Edit</span>";
  if (isEditing) box.focus();
});

document.querySelector("#approve-button").addEventListener("click", () => {
  if (isEditing) {
    showToast("Finish editing before approving the response.");
    return;
  }
  showToast("Demo only — response approved; nothing was sent.");
});

document.querySelector("#regenerate-button").addEventListener("click", () => {
  selectCase(currentCase);
  showToast("Suggestion refreshed from the sample knowledge base.");
});

document.querySelectorAll(".feedback-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".feedback-button").forEach(option => option.classList.remove("chosen"));
  button.classList.add("chosen");
  document.querySelector("#feedback-confirm").textContent = "Thanks — demo feedback recorded locally.";
}));

document.querySelector("#filter-button").addEventListener("click", () => showToast("Filters are a prototype interaction; sample queue shown."));
document.querySelector("#view-all-button").addEventListener("click", () => showToast("Showing all 8 demo priority conversations; 4 sample records are available."));
document.querySelector("#load-more-button").addEventListener("click", () => showToast("No more sample conversations in this prototype."));
document.querySelector("#reply-button").addEventListener("click", () => showToast("Live sending is disabled in this demo."));

document.querySelector("#new-case-button").addEventListener("click", () => document.querySelector("#new-case-dialog").showModal());
document.querySelector("#new-case-dialog").addEventListener("close", event => {
  if (event.target.returnValue === "confirm") showToast("Live customer intake is not connected in this demo.");
});

document.querySelectorAll("[data-view]").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  const view = link.dataset.view;
  if (view === "inbox") {
    document.querySelector("#inbox-view").classList.remove("hidden");
    document.querySelector("#placeholder-view").classList.add("hidden");
    document.querySelector("#breadcrumb-current").textContent = "Inbox";
    document.querySelectorAll(".nav-link").forEach(nav => nav.classList.toggle("active", nav === link));
    return;
  }
  const labels = {
    knowledge: ["Knowledge base", "Find trusted answers for every conversation.", "Knowledge base", "Illustrative source collection", "Connect an approved, versioned knowledge source before any production AI suggestion. This prototype displays sample policy snippets only."],
    analytics: ["Analytics", "Understand support performance and customer outcomes.", "Analytics overview", "Illustrative performance snapshot", "Demo data only. Production analytics require validated event tracking and a privacy review."]
  };
  const [title, description, heading, subtitle, copy] = labels[view];
  document.querySelector("#placeholder-title").textContent = title;
  document.querySelector("#placeholder-description").textContent = description;
  document.querySelector("#placeholder-heading").textContent = heading;
  document.querySelector("#placeholder-copy").textContent = `${subtitle}. ${copy}`;
  document.querySelector("#inbox-view").classList.add("hidden");
  document.querySelector("#placeholder-view").classList.remove("hidden");
  document.querySelector("#breadcrumb-current").textContent = title;
  document.querySelectorAll(".nav-link").forEach(nav => nav.classList.toggle("active", nav === link));
}));

document.querySelector("#back-to-inbox").addEventListener("click", () => document.querySelector('[data-view="inbox"]').click());
