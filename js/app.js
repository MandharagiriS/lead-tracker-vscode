// ===== Settings, course lists, colours =====
var KEY = "leadtracker:v3:" + (ME ? ME.email : "guest"),
  ST = ["Pending", "Processing", "Win", "Dead"],
  CO = ["DM", "VE", "UIUX", "DA", "AI", "FDE"],
  SRC = [
    "Instagram",
    "Facebook",
    "Google",
    "Website",
    "WhatsApp",
    "Referral",
    "Walk-in",
    "Cold call",
    "Webinar",
    "Other",
  ],
  PAY = ["Cash", "UPI", "Card", "EMI", "Bank transfer"],
  BG = [
    "Student",
    "Working professional",
    "Business owner",
    "Homemaker",
    "Job seeker",
    "Other",
  ],
  QUAL = ["10th", "12th", "Diploma", "UG", "PG", "Other"],
  DEADR = [
    "Fees too high",
    "No time",
    "Chose another institute",
    "Not interested",
    "Not reachable",
    "Wrong number",
    "Other",
  ];
var CC = {
  DM: "#BE185D",
  VE: "#C2410C",
  UIUX: "#A16207",
  DA: "#0369A1",
  AI: "#6D28D9",
  FDE: "#047857",
};
var MIG = {
  "BMA-DM": "DM",
  "BMA-VE": "VE",
  "BMA-UI/UX": "UIUX",
  "BMA-DA": "DA",
  "BMA-AI": "AI",
  "BMA-FDE": "FDE",
  "DLH-DM": "DM",
  "DLH-VE": "VE",
};
function mig(a) {
  return a.map(function (l) {
    var n = MIG[l.course] ? Object.assign({}, l, { course: MIG[l.course] }) : Object.assign({}, l);
    n.history = Array.isArray(n.history) ? n.history : [];
    return n;
  });
}
function sc(c) {
  return String(c || "?").replace(/^[A-Z]+\s*-\s*/, "");
}
var editId = null,
  pendingDel = null,
  cf = [],
  dragId = null,
  IC = { Pending: "⏳", Processing: "⚙️", Win: "🏆", Dead: "💀" };
// ===== Data: sample data, load and save =====
function dAgo(n) {
  var d = new Date();
  d.setDate(d.getDate() - n);
  return isoD(d);
}
function seed() {
  var o = "Demo";
  return [
    {
      id: 1,
      next: dAgo(-1),
      notes: "Parents will decide this weekend.",
      dead: "",
      name: "Arun Kumar",
      phone: "98765 43210",
      alt: "",
      age: 22,
      email: "arun@gmail.com",
      course: "FDE",
      value: 25000,
      status: "Processing",
      source: "Instagram",
      ldate: dAgo(6),
      owner: o,
      city: "Coimbatore",
      pay: "EMI",
      down: 5000,
      wdate: "",
      missed: "No",
      bg: "Student",
      qual: "UG",
    },
    {
      id: 2,
      next: dAgo(2),
      notes: "Call missed. Try again in the evening.",
      dead: "",
      name: "Priya Nair",
      phone: "97000 11122",
      alt: "",
      age: 24,
      email: "priya@gmail.com",
      course: "DM",
      value: 18000,
      status: "Pending",
      source: "Facebook",
      ldate: dAgo(2),
      owner: o,
      city: "Tiruppur",
      pay: "",
      down: 0,
      wdate: "",
      missed: "Yes",
      bg: "Job seeker",
      qual: "PG",
    },
    {
      id: 3,
      next: dAgo(0),
      notes: "Asked for demo class timing.",
      dead: "",
      name: "Karthik R",
      phone: "96000 22233",
      alt: "96000 22234",
      age: 21,
      email: "karthik@gmail.com",
      course: "AI",
      value: 30000,
      status: "Processing",
      source: "Website",
      ldate: dAgo(9),
      owner: o,
      city: "Coimbatore",
      pay: "UPI",
      down: 10000,
      wdate: "",
      missed: "No",
      bg: "Student",
      qual: "UG",
    },
    {
      id: 4,
      next: "",
      notes: "",
      dead: "",
      name: "Meena S",
      phone: "94430 55667",
      alt: "",
      age: 26,
      email: "meena@gmail.com",
      course: "UIUX",
      value: 22000,
      status: "Win",
      source: "Referral",
      ldate: dAgo(14),
      owner: o,
      city: "Erode",
      pay: "Card",
      down: 22000,
      wdate: dAgo(1),
      missed: "No",
      bg: "Working professional",
      qual: "UG",
    },
    {
      id: 5,
      next: "",
      notes: "Said the fee is too high.",
      dead: "Fees too high",
      name: "Vikram J",
      phone: "99940 88776",
      alt: "",
      age: 23,
      email: "vikram@gmail.com",
      course: "VE",
      value: 25000,
      status: "Dead",
      source: "Cold call",
      ldate: dAgo(20),
      owner: o,
      city: "Salem",
      pay: "",
      down: 0,
      wdate: "",
      missed: "Yes",
      bg: "Student",
      qual: "12th",
    },
    {
      id: 6,
      next: "",
      notes: "",
      dead: "",
      name: "Divya P",
      phone: "90030 44556",
      alt: "",
      age: 20,
      email: "divya@gmail.com",
      course: "DA",
      value: 35000,
      status: "Processing",
      source: "Instagram",
      ldate: dAgo(4),
      owner: o,
      city: "Coimbatore",
      pay: "EMI",
      down: 7000,
      wdate: "",
      missed: "No",
      bg: "Student",
      qual: "Diploma",
    },
  ];
}
function load() {
  try {
    var r = localStorage.getItem(KEY);
    if (r) return mig(JSON.parse(r));
  } catch (e) {}
  return ME && ME.email === "demo@leadtracker.app" ? seed() : [];
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(leads));
  } catch (e) {}
}
var leads = load();
var $ = function (id) {
  return document.getElementById(id);
};
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}
function inr(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN");
}
function sum(a) {
  return a.reduce(function (t, l) {
    return t + (+l.value || 0);
  }, 0);
}
function vis() {
  return cf.length
    ? leads.filter(function (l) {
        return cf.indexOf(l.course) > -1;
      })
    : leads;
}
function by(s) {
  return leads.filter(function (l) {
    return l.status === s;
  });
}
var DF = "all";
function rangeLeads() {
  if (DF === "all") return leads.slice();
  var d = new Date(),
    end = isoD(d),
    start = end;
  if (DF === "week") {
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    start = isoD(d);
  } else if (DF === "month") {
    start = end.slice(0, 7) + "-01";
  }
  return leads.filter(function (l) {
    var x = l.ldate || "";
    return x >= start && x <= end;
  });
}
function ageInfo(l) {
  if (!l.ldate) return { age: "", cls: "cold", text: "Not set" };
  var n = Math.max(0, Math.round((new Date(tdy() + "T00:00:00") - new Date(l.ldate + "T00:00:00")) / 864e5));
  return n <= 3
    ? { age: n, cls: "hot", text: n + (n === 1 ? " day" : " days") }
    : n <= 10
      ? { age: n, cls: "warm", text: n + " days" }
      : { age: n, cls: "cold", text: n + " days" };
}
function timeNow(d) {
  d = d || new Date();
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
function isOverdue(l, today, time) {
  today = today || tdy();
  time = time || timeNow();
  return !!(
    l.next &&
    (l.next < today ||
      (l.next === today && l.nextTime && l.nextTime <= time))
  );
}
function addHistory(l, type, before, after) {
  if (before === after) return;
  l.history = Array.isArray(l.history) ? l.history : [];
  l.history.unshift({
    date: tdy(),
    time: new Date().toISOString(),
    type: type,
    from: before || "",
    to: after || "",
  });
  l.history = l.history.slice(0, 50);
}
function sv(s) {
  return "var(--" + s.toLowerCase() + ")";
}
// ===== Dashboard page: scoreboard, status split =====
function renderScore() {
  var ds = rangeLeads(),
    t = ds.length,
    w = ds.filter(function (l) { return l.status === "Win"; }).length,
    rate = t ? Math.round((w / t) * 100) : 0,
    C = 326.7;
  $("ring").innerHTML =
    '<svg viewBox="0 0 120 120" role="img" aria-label="Win rate ' +
    rate +
    ' percent"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--track)" stroke-width="14"/><circle cx="60" cy="60" r="52" fill="none" stroke="var(--win)" stroke-width="14" stroke-linecap="round" stroke-dasharray="' +
    (C * rate) / 100 +
    " " +
    C +
    '" transform="rotate(-90 60 60)"/><text class="dn" x="60" y="68" text-anchor="middle">' +
    rate +
    "%</text></svg><small>WIN RATE</small>";
  var open = ds.filter(function (l) { return l.status === "Pending" || l.status === "Processing"; }),
    today = tdy(),
    now = timeNow(),
    overdue = ds.filter(function (l) {
      return (l.status === "Pending" || l.status === "Processing") && isOverdue(l, today, now);
    }).length,
    dueToday = ds.filter(function (l) {
      return (
        (l.status === "Pending" || l.status === "Processing") &&
        l.next === today &&
        !isOverdue(l, today, now)
      );
    }).length;
  var items = [
    [t, "Total leads"],
    [inr(sum(ds.filter(function (l) { return l.status === "Win"; }))), "Win value"],
    [inr(sum(open)), "Open pipeline"],
    [overdue, "Overdue follow-ups"],
    [dueToday, "Due today"],
  ];
  $("nums").innerHTML = items
    .map(function (i) {
      return "<div><b>" + esc(i[0]) + "</b><span>" + i[1] + "</span></div>";
    })
    .join("");
  $("stripe").innerHTML = ST.map(function (s) {
    var n = ds.filter(function (l) { return l.status === s; }).length;
    return (
      '<i style="width:' +
      (t ? (n / t) * 100 : 0) +
      "%;background:" +
      sv(s) +
      '" title="' +
      s +
      ": " +
      n +
      '"></i>'
    );
  }).join("");
  $("legend").innerHTML = ST.map(function (s) {
    var n = ds.filter(function (l) { return l.status === s; }).length;
    return (
      '<span style="--c:' + sv(s) + '">' + s + " " + n + "</span>"
    );
  }).join("");
}
function renderCourses() {
  function h(id) {
    return (
      '<label for="' +
      id +
      '" class="cl">Course Selected</label><select id="' +
      id +
      '" data-csel="1"><option value="">All courses</option>' +
      CO.map(function (c) {
        return (
          '<option value="' +
          esc(c) +
          '"' +
          (cf[0] === c ? " selected" : "") +
          ">" +
          esc(c) +
          "</option>"
        );
      }).join("") +
      "</select>"
    );
  }
  $("courses2").innerHTML = h("csel2");
}
// ===== Leads page: filters and the leads list =====
var F = {
  q: "",
  stage: "",
  source: "",
  owner: "",
  city: "",
  pay: "",
  ld1: "",
  ld2: "",
  nextTime: "",
  wd1: "",
  wd2: "",
};
function pass(l) {
  if (cf.length && cf.indexOf(l.course) < 0) return false;
  if (F.stage && l.status !== F.stage) return false;
  if (F.source && l.source !== F.source) return false;
  if (F.owner && l.owner !== F.owner) return false;
  if (F.pay && l.pay !== F.pay) return false;
  if (
    F.city &&
    String(l.city || "")
      .toLowerCase()
      .indexOf(F.city.toLowerCase()) < 0
  )
    return false;
  if (F.ld1 && !(l.ldate && l.ldate >= F.ld1)) return false;
  if (F.ld2 && !(l.ldate && l.ldate <= F.ld2)) return false;
  if (F.nextTime && l.nextTime !== F.nextTime) return false;
  if (F.wd1 && !(l.wdate && l.wdate >= F.wd1)) return false;
  if (F.wd2 && !(l.wdate && l.wdate <= F.wd2)) return false;
  if (
    F.q &&
    [l.name, l.phone, l.alt, l.email, l.course]
      .join(" ")
      .toLowerCase()
      .indexOf(F.q.toLowerCase()) < 0
  )
    return false;
  return true;
}
function fmtD(x) {
  if (!x) return "";
  var p = x.split("-");
  return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
function renderBoard() {
  var shown = leads.filter(pass);
  var head =
    "<thead><tr><th>Course</th><th>Name</th><th>Phone</th><th>Mail ID</th><th>City</th><th>Source</th><th>Owner</th><th>Lead date</th><th>Lead age</th><th>Next follow-up date &amp; time</th><th>Value</th><th>Status</th><th>Win date</th><th></th></tr></thead>";
  var rows = shown
    .map(function (l) {
      var opts = ST.map(function (o) {
        return (
          "<option" +
          (o === l.status ? " selected" : "") +
          ">" +
          o +
          "</option>"
        );
      }).join("");
      var del =
        pendingDel === l.id
          ? '<button class="btn sm" data-act="del" data-id="' +
            l.id +
            '">Confirm</button><button class="btn ghost sm" data-act="keep">Keep</button>'
          : '<button class="btn ghost sm" data-act="del" data-id="' +
            l.id +
            '">Delete</button>';
      var age = ageInfo(l);
      return (
        '<tr class="lead-row" data-id="' +
        esc(l.id) +
        '"><td><span class="m" style="--c:' +
        (CC[l.course] || "#555") +
        '">' +
        esc(sc(l.course)) +
        '</span></td><td><button class="lead-open" type="button" data-act="open" data-id="' +
        esc(l.id) +
        '">' +
        esc(l.name) +
        "</button></td><td>" +
        phoneCell(l) +
        (l.missed === "Yes"
          ? ' <small style="color:#9F1239;font-weight:800">missed</small>'
          : "") +
        "</td><td>" +
        esc(l.email) +
        "</td><td>" +
        esc(l.city) +
        "</td><td>" +
        esc(l.source) +
        "</td><td>" +
        esc(l.owner) +
        "</td><td>" +
        esc(fmtD(l.ldate)) +
        '</td><td><span class="age ' + age.cls + '">' + esc(age.text) + "</span></td><td>" +
        nextCell(l) +
        "</td><td><b>" +
        inr(l.value) +
        '</b></td><td><select class="st" data-id="' +
        l.id +
        '" aria-label="Status for ' +
        esc(l.name) +
        '" style="background:' +
        sv(l.status) +
        '">' +
        opts +
        "</select></td><td>" +
        esc(fmtD(l.wdate)) +
        '</td><td class="ac">' +
        del +
        "</td></tr>"
      );
    })
    .join("");
  $("board").innerHTML =
    '<div class="tw"><table class="lt">' +
    head +
    "<tbody>" +
    (rows || '<tr><td colspan="14" class="empty">No leads found.</td></tr>') +
    "</tbody></table></div>";
  $("lcount").textContent = shown.length + " of " + leads.length + " leads";
  var n =
    Object.keys(F).filter(function (k) {
      return F[k];
    }).length + (cf.length ? 1 : 0);
  $("fcount").textContent = n ? "(" + n + " active)" : "";
}
function openLeadDetails(id) {
  var l = leads.filter(function (x) {
    return x.id === id;
  })[0];
  if (!l) return;
  function item(label, value) {
    if (value == null || value === "") return "";
    return (
      '<div class="detail-item"><small>' +
      esc(label) +
      "</small><strong>" +
      esc(value) +
      "</strong></div>"
    );
  }
  var followup = l.next
    ? fmtD(l.next) + (l.nextTime ? " · " + l.nextTime : "")
    : "";
  $("detail-title").textContent = l.name;
  $("detail-content").innerHTML = [
    item("Course", l.course),
    item("Status", l.status),
    item("Mobile number", l.phone),
    item("Alternate number", l.alt),
    item("Email address", l.email),
    item("City / District", l.city),
    item("Lead source", l.source),
    item("Lead owner", l.owner),
    item("Lead date", fmtD(l.ldate)),
    item("Lead age", ageInfo(l).text),
    item("Next follow-up", followup),
    item("Win date", fmtD(l.wdate)),
    item("Course fee", +l.value ? inr(l.value) : ""),
    item("Method of payment", l.pay),
    item("Down payment", +l.down ? inr(l.down) : ""),
    item("Call missed", l.missed === "Yes" ? "Yes" : ""),
    item("Background", l.bg),
    item("Highest qualification", l.qual),
    item("Notes", l.notes),
    item("Dead reason", l.dead),
  ].join("");
  $("detail-edit").dataset.id = l.id;
  $("detail-ov").hidden = false;
  $("detail-close").focus();
}
var FD = [
  ["q", "Contact name / mobile / email", "text"],
  ["course", "Course Selected", "select", CO],
  ["stage", "Lead Stage", "select", ST],
  ["source", "Lead Source", "select", SRC],
  ["owner", "Lead Owner", "select", []],
  ["city", "City / District", "text"],
  ["pay", "Method Of Payment", "select", PAY],
  ["ld1", "Lead Date from", "date"],
  ["ld2", "Lead Date to", "date"],
  ["nextTime", "Next Follow-up Time", "time"],
  ["wd1", "Win Date from", "date"],
  ["wd2", "Win Date to", "date"],
];
function fopts(a) {
  return (
    '<option value="">All</option>' +
    a
      .map(function (x) {
        return "<option>" + esc(x) + "</option>";
      })
      .join("")
  );
}
$("fgrid2").innerHTML = FD.map(function (f) {
  var id = "ff-" + f[0];
  return (
    '<div class="ff"><label for="' +
    id +
    '">' +
    f[1] +
    "</label>" +
    (f[2] === "select"
      ? '<select id="' +
        id +
        '" data-f="' +
        f[0] +
        '">' +
        fopts(f[3]) +
        "</select>"
      : '<input id="' + id + '" data-f="' + f[0] + '" type="' + f[2] + '">') +
    "</div>"
  );
}).join("");
function syncF() {
  var o = [];
  leads.forEach(function (l) {
    if (l.owner && o.indexOf(l.owner) < 0) o.push(l.owner);
  });
  if (window.ME && o.indexOf(ME.name) < 0) o.push(ME.name);
  var so = $("ff-owner"),
    cv = so.value;
  so.innerHTML = fopts(o.sort());
  so.value = cv;
  $("ff-course").value = cf[0] || "";
}
function fChange(e) {
  var k = e.target.getAttribute("data-f");
  if (!k) return;
  if (k === "course") {
    cf = e.target.value ? [e.target.value] : [];
    render();
    return;
  }
  F[k] = e.target.value.trim();
  renderBoard();
}
$("fgrid2").oninput = fChange;
$("fgrid2").onchange = fChange;
$("fclear").onclick = function () {
  Object.keys(F).forEach(function (k) {
    F[k] = "";
  });
  cf = [];
  document.querySelectorAll("#fgrid2 [data-f]").forEach(function (x) {
    x.value = "";
  });
  render();
};
function greet() {
  var h = new Date().getHours(),
    g = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening",
    n = by("Processing").length;
  $("hp").textContent =
    g +
    ", " +
    MEN +
    ". " +
    (n
      ? n + (n === 1 ? " lead is" : " leads are") + " in processing."
      : "Track every lead from Pending to Win.");
}
// ===== Follow-ups page: queue, WhatsApp message composer, templates =====
var LK = "leadtracker:fu:" + (ME ? ME.email : "guest"),
  fu = loadFU(),
  selId = null,
  msgDraft = {};
function loadFU() {
  try {
    var r = localStorage.getItem(LK);
    if (r) {
      var o = JSON.parse(r);
      if (o.syl) {
        var n = {};
        Object.keys(o.syl).forEach(function (k) {
          n[MIG[k] || k] = o.syl[k];
        });
        o.syl = n;
      }
      return o;
    }
  } catch (e) {}
  return { target: 10, days: {} };
}
function saveFU() {
  try {
    localStorage.setItem(LK, JSON.stringify(fu));
  } catch (e) {}
}
function isoD(d) {
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}
function tdy() {
  return isoD(new Date());
}
var TPL = {
  admit: [
    "Admission confirmed",
    "Dear Student,\n\n🎉 Congratulations! Your admission has been successfully confirmed.\n\nThank you for choosing us and for your valuable time. We are excited to have you as part of our learning community.\n\nKindly complete the remaining admission formalities at the earliest.\n\nFor EMI Enrollment:\nPlease share the following documents:\nAadhaar Card\nPAN Card\n\nIf you have any questions or need assistance regarding the course, classes, or payment process, please feel free to contact our support team. We are happy to assist you.\n\nWe look forward to supporting your learning journey and helping you achieve your career goals.\n\nWelcome aboard and best wishes for your success! 🚀\n\nTeam Brand Monk Academy",
  ],
  first: ["Syllabus PDF", "{syllabus}"],
  details: [
    "Course details (text)",
    "Hi {name}, here are the details of our {course} course.\n\n{info}{fee}We also have a free demo class. Would you like me to reserve a seat for you? Feel free to ask me any questions.",
  ],
  follow: [
    "Follow-up",
    "Hi {name}, this is {me} from Brand Monk Academy. Just following up on the {course} course we spoke about. Do you have any questions I can help with?",
  ],
  demo: [
    "Demo invite",
    "Hi {name}, we have a free demo class for {course} coming up. Would you like me to reserve a seat for you?",
  ],
  fee: [
    "Fee reminder",
    "Hi {name}, a quick reminder about your {course} enrolment. The course fee is {value}. Let me know if you need any help with the next steps.",
  ],
};
var CN = { AI: "Agentic AI", VE: "Video Editing", DM: "Digital Marketing" };
var CI = {
  AI: "*Agentic AI Program (Post Graduate Certification)*\nDuration: 3 months (2 months peer learning + 1 month guaranteed internship), 2 hrs per day\nYou will learn: Python, Machine Learning, LLMs and Prompt Engineering, AI Agents and Automation (Zapier, Flowise, n8n), RAG with LangChain, MCP and a capstone project\nOne to one mentorship, government certificate, EMI options available",
  VE: "*Video Editing Program (Intermediate)*\nDuration: 3 months (2 months peer learning + 1 month guaranteed internship), 2 hrs per day\nYou will learn: Adobe Premiere Pro (12 sessions), After Effects (10 sessions) and Photoshop (8 sessions)\n3 case studies, government certificate, zero cost EMI options available",
  DM: "*Digital Marketing Program (Post Graduate Certification)*\nDuration: 3 months (2 months peer learning + 1 month guaranteed internship), 2 hrs per day\nYou will learn: SEO, Google Ads, Social Media and Meta Ads, Email Marketing, LinkedIn and YouTube Marketing, Canva, WordPress and Wix websites, AI tools and a capstone project\nOne to one mentorship, 10 case studies, government certificate, EMI options available (2 installments)",
};
function fill(t, l) {
  return t
    .replace("{name}", (l.name || "").split(" ")[0])
    .replace("{me}", MEN)
    .replace(/\{course\}/g, CN[l.course] || l.course || "")
    .replace("{info}", CI[l.course] ? CI[l.course] + "\n\n" : "")
    .replace("{value}", inr(l.value))
    .replace("{syllabus}", syl(l.course))
    .replace(
      "{fee}",
      +l.value > 0 ? "Course fee: " + inr(l.value) + "\n\n" : "",
    );
}
function waNum(p) {
  var d = String(p || "").replace(/\D/g, "");
  if (d.length === 10) return "91" + d;
  if (d.length === 11 && d[0] === "0") return "91" + d.slice(1);
  if (d.length === 12 && d.slice(0, 2) === "91") return d;
  return "";
}
function nTime(v) {
  v = String(v || "").trim();
  if (!v) return "";
  var m = v.match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i);
  if (!m) return "";
  var h = +m[1],
    min = +m[2];
  if (min > 59) return "";
  if (m[3]) {
    if (h < 1 || h > 12) return "";
    h = (h % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0);
  } else if (h > 23) return "";
  return String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0");
}
function ago(s) {
  if (!s) return "Never contacted";
  var n = Math.round(
    (new Date(tdy() + "T00:00:00") - new Date(s + "T00:00:00")) / 864e5,
  );
  return n <= 0 ? "Today" : n === 1 ? "Yesterday" : n + " days ago";
}
function isDue(l, t) {
  return (
    (l.status === "Pending" || l.status === "Processing") &&
    (l.next ? l.next <= t : l.last !== t)
  );
}
function queue() {
  var t = tdy(),
    now = timeNow();
  return vis()
    .filter(function (l) {
      return isDue(l, t) || (l.status === "Win" && !l.admitDone);
    })
    .sort(function (a, b) {
      var ra = isOverdue(a, t, now) ? 0 : 1,
        rb = isOverdue(b, t, now) ? 0 : 1,
        ad = a.next || a.last || "",
        bd = b.next || b.last || "";
      if (ra !== rb) return ra - rb;
      if (ad !== bd) return ad < bd ? -1 : 1;
      var at = a.nextTime || "",
        bt = b.nextTime || "";
      return at < bt ? -1 : at > bt ? 1 : 0;
    });
}
function dueTxt(l) {
  var t = tdy(),
    now = timeNow();
  if (isOverdue(l, t, now)) {
    if (l.next === t && l.nextTime) return "Overdue since " + l.nextTime;
    var n = Math.round(
      (new Date(t + "T00:00:00") - new Date(l.next + "T00:00:00")) / 864e5,
    );
    return "Overdue " + n + (n === 1 ? " day" : " days");
  }
  if (l.next) return "Due today" + (l.nextTime ? " · " + l.nextTime : "");
  return ago(l.last);
}
function tplKey(l) {
  return l.status === "Win" && !l.admitDone
    ? "admit"
    : l.last
      ? "follow"
      : "first";
}
var SYL_DEF = {
  VE: "https://drive.google.com/file/d/17KkLhI0M00GjEIIK4ILLA_9KEL9-7W-3/view?usp=drive_link",
  AI: "https://drive.google.com/file/d/1a3_P5XdnuTA_ylng9uUgoksrc-yNG5F7/view?usp=drive_link",
  DA: "https://drive.google.com/file/d/1HDxT99hrM_XQ6Qz4dfpKdRKRwYwAaFyY/view?usp=drive_link",
  DM: "https://drive.google.com/file/d/1qNcvjnASmcZx1lPQXEm0h9VhsqWCh2SW/view?usp=drive_link",
  UIUX: "https://drive.google.com/file/d/18pue_wHYvZ2YhLWnAc-pOH7R9uJs0344/view?usp=drive_link",
};
function syl(c) {
  return (fu.syl || {})[c] || SYL_DEF[c] || "";
}
$("sylgrid").innerHTML = CO.map(function (c) {
  return (
    '<div><label for="syl-' +
    c +
    '">' +
    c +
    ' syllabus link</label><input id="syl-' +
    c +
    '" data-c="' +
    c +
    '" type="url" placeholder="' +
    esc(syl(c) || "Paste Google Drive or PDF link") +
    '" value="' +
    esc((fu.syl || {})[c] || "") +
    '"></div>'
  );
}).join("");
$("sylgrid").onchange = function (e) {
  var c = e.target.dataset.c;
  if (!c) return;
  fu.syl = fu.syl || {};
  fu.syl[c] = e.target.value.trim();
  saveFU();
  msgDraft = {};
  renderComp();
};
function cur() {
  return leads.filter(function (x) {
    return x.id === selId;
  })[0];
}
function toastMsg(m) {
  var t = $("toast");
  t.textContent = m;
  t.hidden = false;
  clearTimeout(window._t);
  window._t = setTimeout(function () {
    t.hidden = true;
  }, 2800);
}
function renderComp() {
  var l = cur(),
    el = $("comp");
  if (!l) {
    el.innerHTML = '<p class="empty">Select a lead to see the message.</p>';
    return;
  }
  var k = (msgDraft.id === l.id && msgDraft.k) || tplKey(l);
  var txt =
      msgDraft.id === l.id && msgDraft.t != null
        ? msgDraft.t
        : fill(TPL[k][1], l),
    num = waNum(l.phone);
  el.innerHTML =
    '<h3 class="dn" style="font-size:18px;margin-bottom:2px">' +
    esc(l.name) +
    '</h3><small style="color:var(--muted);font-weight:700">' +
    esc(l.course) +
    " · " +
    esc(l.phone || "No phone") +
    " · " +
    ago(l.last) +
    "</small>" +
    '<label for="c-next" style="margin-top:14px">Next follow-up date</label><input id="c-next" type="date" value="' +
    esc(l.next || "") +
    '"><label for="c-next-time" style="margin-top:12px">Next follow-up time</label><input id="c-next-time" type="time" value="' +
    esc(l.nextTime || "") +
    '"><small id="c-next-time-hint"' +
    (l.next ? " hidden" : "") +
    '>Set a follow-up date too to save a time.</small><label for="c-notes" style="margin-top:12px">Notes</label><textarea id="c-notes" rows="2">' +
    esc(l.notes || "") +
    '</textarea><label for="tpl" style="margin-top:12px">Template</label><select id="tpl">' +
    Object.keys(TPL)
      .map(function (x) {
        return (
          '<option value="' +
          x +
          '"' +
          (x === k ? " selected" : "") +
          ">" +
          TPL[x][0] +
          "</option>"
        );
      })
      .join("") +
    "</select>" +
    '<label for="msg" style="margin-top:12px">Message (you can edit it)</label><textarea id="msg" rows="6">' +
    esc(txt) +
    "</textarea>" +
    '<div class="row" style="margin-top:14px">' +
    (num && txt.trim()
      ? '<a class="btn wa" id="wa" href="https://wa.me/' +
        num +
        "?text=" +
        encodeURIComponent(txt) +
        '" target="_blank" rel="noopener">Send on WhatsApp</a>'
      : '<button class="btn" disabled>' +
        (num ? "Add a syllabus link first" : "Add a valid 10 digit phone") +
        "</button>") +
    '<small style="color:var(--muted);font-weight:700">' +
    (k === "first"
      ? "WhatsApp opens with the syllabus link. You tap Send."
      : "Opens WhatsApp with this message ready. You tap Send.") +
    "</small></div>" +
    (k === "first" && !syl(l.course)
      ? '<p class="empty" style="text-align:left;margin-top:10px">No syllabus link for ' +
        esc(l.course) +
        " yet. Add it under Syllabus links above.</p>"
      : "");
}
function renderFU() {
  var t = tdy(),
    q = queue(),
    done = vis().filter(function (l) {
      return l.last === t;
    }),
    n = fu.days[t] || 0,
    tg = fu.target || 10;
  $("tab-fu").textContent = "Follow-ups (" + q.length + ")";
  $("ptxt").textContent = n + " / " + tg + " messages sent today";
  $("pbar").style.width = Math.min(100, (n / tg) * 100) + "%";
  $("tgt").value = tg;
  var days = [],
    mx = tg;
  for (var i = 6; i >= 0; i--) {
    var d = new Date();
    d.setDate(d.getDate() - i);
    var c = fu.days[isoD(d)] || 0;
    if (c > mx) mx = c;
    days.push([c, "SMTWTFS"[d.getDay()]]);
  }
  $("week").innerHTML = days
    .map(function (x) {
      return (
        '<div title="' +
        x[0] +
        ' messages"><i style="height:' +
        Math.max(4, (x[0] / mx) * 52) +
        'px"></i>' +
        x[1] +
        "</div>"
      );
    })
    .join("");
  if (
    selId &&
    !q.some(function (l) {
      return l.id === selId;
    })
  )
    selId = null;
  if (!selId && q.length) selId = q[0].id;
  var overdueCount = q.filter(function (l) {
    return isOverdue(l, t);
  }).length;
  var dueTodayCount = q.filter(function (l) {
    return l.next === t && !isOverdue(l, t);
  }).length;
  $("qh").textContent =
    "Follow-ups today · " +
    overdueCount +
    " overdue · " +
    dueTodayCount +
    " due today";
  $("queue").innerHTML =
    (q
      .map(function (l) {
        return (
          '<button class="q" data-id="' +
          l.id +
          '" aria-pressed="' +
          (l.id === selId) +
          '"><span class="lh"><span class="m" style="--c:' +
          (CC[l.course] || "#555") +
          '">' +
          esc(sc(l.course)) +
          "</span></span><span><strong>" +
          esc(l.name) +
          '</strong><small style="display:block;color:var(--muted);font-weight:700">' +
          dueTxt(l) +
          " · " +
          l.status +
          "</small></span></button>"
        );
      })
      .join("") ||
      '<p class="empty">All caught up. Nobody is left to follow up today.</p>') +
    (done.length
      ? '<p class="empty" style="text-align:left">Done today: ' +
        done
          .map(function (l) {
            return "✓ " + esc(l.name);
          })
          .join(", ") +
        "</p>"
      : "");
  renderComp();
}
function markSent(l) {
  var t = tdy(),
    b = fu.days[t] || 0,
    k = (msgDraft.id === l.id && msgDraft.k) || tplKey(l);
  leads = leads.map(function (x) {
    var clearNext = x.next && x.next <= t;
    return x.id === l.id
      ? Object.assign({}, x, {
          last: t,
          sent: (x.sent || 0) + 1,
          admitDone: x.admitDone || k === "admit",
          next: clearNext ? "" : x.next || "",
          nextTime: clearNext ? "" : x.nextTime || "",
        })
      : x;
  });
  save();
  fu.days[t] = b + 1;
  saveFU();
  msgDraft = {};
  setTimeout(function () {
    render();
    if (b + 1 === fu.target) {
      boom();
      toastMsg("\ud83c\udfaf Daily target done!");
    }
  }, 350);
}
function setTab(t) {
  $("v-board").hidden = t !== "board";
  $("v-fu").hidden = t !== "fu";
  $("v-dash").hidden = t !== "dash";
  $("tab-board").setAttribute("aria-pressed", t === "board");
  $("tab-fu").setAttribute("aria-pressed", t === "fu");
  $("tab-dash").setAttribute("aria-pressed", t === "dash");
}
$("tab-board").onclick = function () {
  location.hash = "leads";
};
$("tab-fu").onclick = function () {
  location.hash = "followups";
};
$("tab-dash").onclick = function () {
  location.hash = "dashboard";
};
$("tgt").onchange = function () {
  fu.target = Math.max(1, +this.value || 10);
  saveFU();
  renderFU();
};
$("queue").onclick = function (e) {
  var b = e.target.closest(".q");
  if (!b) return;
  selId = +b.dataset.id;
  renderFU();
};
$("comp").oninput = function (e) {
  if (e.target.id !== "msg") return;
  var l = cur();
  msgDraft = {
    id: l.id,
    k: msgDraft.id === l.id ? msgDraft.k : null,
    t: e.target.value,
  };
  var a = $("wa");
  if (a)
    a.href =
      "https://wa.me/" +
      waNum(l.phone) +
      "?text=" +
      encodeURIComponent(e.target.value);
};
function upd(id, ch, quiet) {
  leads = leads.map(function (x) {
    return x.id === id ? Object.assign({}, x, ch) : x;
  });
  save();
  if (!quiet) render();
}
$("comp").onchange = function (e) {
  var l = cur();
  if (!l) return;
  if (e.target.id === "tpl") {
    msgDraft = { id: l.id, k: e.target.value, t: null };
    renderComp();
  } else if (e.target.id === "c-next") {
    if (!e.target.value && l.nextTime)
      toastMsg("Time cleared because the follow-up date was removed.");
    upd(l.id, {
      next: e.target.value,
      nextTime: e.target.value ? l.nextTime || "" : "",
    });
  } else if (e.target.id === "c-next-time") {
    if (!l.next && e.target.value) {
      toastMsg("Choose a follow-up date before saving a time.");
      renderComp();
      return;
    }
    upd(l.id, { nextTime: e.target.value });
  } else if (e.target.id === "c-notes") {
    upd(l.id, { notes: e.target.value.trim() }, true);
  }
};
$("comp").onclick = function (e) {
  if (e.target.closest("#wa")) markSent(cur());
};
function dRow(label, a, c) {
  var n = a.length,
    st = {};
  ST.forEach(function (s) {
    st[s] = a.filter(function (l) {
      return l.status === s;
    }).length;
  });
  var rate = n ? Math.round((st.Win / n) * 100) : 0;
  var bar =
    '<div class="stripe">' +
    ST.map(function (s) {
      return (
        '<i style="width:' +
        (n ? (st[s] / n) * 100 : 0) +
        "%;background:" +
        sv(s) +
        '" title="' +
        s +
        ": " +
        st[s] +
        '"></i>'
      );
    }).join("") +
    "</div>";
  return (
    '<tr class="' +
    (c ? "dr" : "dt") +
    '"' +
    (c ? ' data-c="' + esc(c) + '"' : "") +
    '><th scope="row">' +
    (c
      ? '<span class="m" style="--c:' +
        (CC[c] || "#555") +
        '">' +
        esc(c) +
        "</span>"
      : "Total") +
    "</th><td><b>" +
    n +
    "</b></td><td>" +
    st.Pending +
    "</td><td>" +
    st.Processing +
    "</td><td>" +
    st.Win +
    "</td><td>" +
    st.Dead +
    "</td><td>" +
    rate +
    "%</td><td>" +
    bar +
    "</td></tr>"
  );
}
// ===== Dashboard page: course report =====
function renderDash() {
  var th = function (t, s) {
    return (
      "<th" +
      (s ? ' style="background:' + sv(s) + ';color:var(--on)"' : "") +
      ">" +
      t +
      "</th>"
    );
  };
  var head =
    "<thead><tr>" +
    th("Course") +
    th("Leads") +
    th("Pending", "Pending") +
    th("Processing", "Processing") +
    th("Win", "Win") +
    th("Dead", "Dead") +
    th("Win rate") +
    th("Split") +
    "</tr></thead>";
  var ds = rangeLeads();
  $("dtab").innerHTML =
    head +
    "<tbody>" +
    CO.map(function (c) {
      return dRow(
        c,
        ds.filter(function (l) {
          return l.course === c;
        }),
        c,
      );
    }).join("") +
    dRow("Total", ds, "") +
    "</tbody>";
}
$("dtab").onclick = function (e) {
  var r = e.target.closest(".dr");
  if (!r) return;
  cf = [r.dataset.c];
  render();
  location.hash = "leads";
};
function renderOwner() {
  var ds = rangeLeads(), owners = {};
  ds.forEach(function (l) {
    var o = l.owner || "Unassigned";
    owners[o] = owners[o] || { leads: 0, followups: 0, wins: 0, value: 0 };
    owners[o].leads++;
    if (l.status === "Win") {
      owners[o].wins++;
      owners[o].value += +l.value || 0;
    }
  });
  Object.keys(owners).forEach(function (o) {
    owners[o].followups = ds.filter(function (l) {
      return (l.owner || "Unassigned") === o && l.last;
    }).length;
  });
  var ks = Object.keys(owners).sort(function (a, b) {
    return owners[b].wins - owners[a].wins || owners[b].leads - owners[a].leads;
  });
  $("otab").innerHTML = "<thead><tr><th>Owner</th><th>Leads</th><th>Follow-ups contacted</th><th>Wins</th><th>Win value</th><th>Win rate</th></tr></thead><tbody>" +
    (ks.map(function (o) {
      var x = owners[o], rate = x.leads ? Math.round((x.wins / x.leads) * 100) : 0;
      return "<tr><td><b>" + esc(o) + "</b></td><td>" + x.leads + "</td><td>" + x.followups + "</td><td>" + x.wins + "</td><td>" + inr(x.value) + "</td><td>" + rate + "%</td></tr>";
    }).join("") || '<tr><td colspan="6" class="empty">No leads in this range.</td></tr>') + "</tbody>";
}
function renderBackup() {
  var last = "";
  try { last = localStorage.getItem("leadtracker:last-backup") || ""; } catch (e) {}
  if (!last) return;
  var days = Math.max(0, Math.round((new Date(tdy() + "T00:00:00") - new Date(last + "T00:00:00")) / 864e5));
  var note = $("backup-note");
  if (days >= 7) {
    note.innerHTML = "<b>Backup overdue</b><span>Last CSV backup was " + days + " days ago. Export a fresh backup.</span>";
  } else {
    note.innerHTML = "<b>Backup status</b><span>Last CSV backup: " + fmtD(last) + ". Clearing browser data will remove leads that are not backed up.</span>";
  }
}
var reminderAudio = null;
var reminderSoundPrompted = false;
function enableReminderSound() {
  var AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return Promise.resolve(false);
  if (!reminderAudio) {
    try {
      reminderAudio = new AudioContextClass();
    } catch (e) {
      console.error("Could not create the reminder audio context.", e);
      return Promise.resolve(false);
    }
  }
  return reminderAudio.resume().then(
    function () {
      return reminderAudio.state === "running";
    },
    function (e) {
      console.error("Could not enable reminder sound.", e);
      return false;
    },
  );
}
function playReminderSound() {
  if (!reminderAudio || reminderAudio.state !== "running") return false;
  var now = reminderAudio.currentTime;
  try {
    [784, 1046.5].forEach(function (frequency, i) {
      var start = now + i * 0.18,
        end = start + 0.22,
        oscillator = reminderAudio.createOscillator(),
        gain = reminderAudio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.07, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      oscillator.connect(gain);
      gain.connect(reminderAudio.destination);
      oscillator.start(start);
      oscillator.stop(end);
    });
    return true;
  } catch (e) {
    console.error("Could not play the reminder sound.", e);
    return false;
  }
}
function reminderIds(key, currentIds) {
  var raw = localStorage.getItem(key);
  if (!raw) return [];
  if (raw === "1") {
    localStorage.setItem(key, JSON.stringify(currentIds));
    return currentIds.slice();
  }
  try {
    var ids = JSON.parse(raw);
    if (Array.isArray(ids)) return ids;
    console.error("Saved reminder state is not a list.");
  } catch (e) {
    console.error("Could not read saved reminder state.", e);
  }
  localStorage.setItem(key, "[]");
  return [];
}
function renderReminder() {
  var today = tdy(),
    now = timeNow(),
    overdueLeads = leads.filter(function (l) {
      return (l.status === "Pending" || l.status === "Processing") && isOverdue(l, today, now);
    }),
    due = leads.filter(function (l) {
      return (l.status === "Pending" || l.status === "Processing") &&
        l.next === today && !isOverdue(l, today, now);
    }).length,
    overdue = overdueLeads.length;
  var el = $("followup-alert");
  if (!overdue && !due) {
    el.hidden = true;
    return;
  }
  el.hidden = false;
  el.innerHTML = '<b>Follow-up reminder:</b> ' + overdue + " overdue · " + due + " due today.";
  var key = "leadtracker:reminder:" + today,
    soundKey = "leadtracker:reminder-sound:" + today,
    ids = overdueLeads.map(function (l) { return l.id; }),
    notified = reminderIds(key, ids),
    sounded = reminderIds(soundKey, ids),
    newNotifications = overdueLeads.filter(function (l) { return notified.indexOf(l.id) < 0; }),
    newSounds = overdueLeads.filter(function (l) { return sounded.indexOf(l.id) < 0; });
  if (overdue && "Notification" in window && Notification.permission === "granted") {
    if (newNotifications.length) {
      new Notification("Lead Tracker follow-ups", {
        body: newNotifications.length + " new follow-up" +
          (newNotifications.length === 1 ? " is" : "s are") +
          " overdue. " + due + " due today.",
      });
      localStorage.setItem(key, JSON.stringify(notified.concat(newNotifications.map(function (l) { return l.id; }))));
    }
    if (newSounds.length) {
      if (playReminderSound()) {
        localStorage.setItem(soundKey, JSON.stringify(sounded.concat(newSounds.map(function (l) { return l.id; }))));
      } else if (!reminderSoundPrompted) {
        reminderSoundPrompted = true;
        toastMsg("Overdue reminder sent. Click Enable sound reminders to hear the chime.");
      }
    }
  }
}
function render() {
  renderScore();
  renderCourses();
  renderBoard();
  syncF();
  renderFU();
  renderDash();
  renderMT();
  renderSrc();
  renderDead();
  renderOwner();
  renderReminder();
  renderBackup();
  greet();
}
function boom() {
  if (
    window.matchMedia &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  var cols = ["#FFC93C", "#8EA2FF", "#3DDC97", "#FF7A93", "#6D28D9", "#BE185D"];
  for (var i = 0; i < 42; i++) {
    var d = document.createElement("i");
    d.className = "cf";
    d.style.left = Math.random() * 100 + "vw";
    d.style.background = cols[i % cols.length];
    d.style.animationDelay = Math.random() * 0.4 + "s";
    d.style.animationDuration = 1.3 + Math.random() + "s";
    document.body.appendChild(d);
    setTimeout(
      function (x) {
        x.remove();
      }.bind(null, d),
      2800,
    );
  }
}
function setStatus(id, s) {
  var old = leads.filter(function (l) {
    return l.id === id;
  })[0];
  leads = leads.map(function (l) {
    if (l.id !== id) return l;
    var n = Object.assign({}, l, {
      status: s,
      wdate: s === "Win" ? l.wdate || tdy() : "",
    });
    addHistory(n, "Status", l.status, s);
    return n;
  });
  save();
  render();
  if (s === "Win" && old && old.status !== "Win") {
    boom();
    var t = $("toast");
    t.textContent = "🎉 " + old.name + " is a Win! " + inr(old.value);
    t.hidden = false;
    clearTimeout(window._t);
    window._t = setTimeout(function () {
      t.hidden = true;
    }, 2800);
  }
}
$("f-status").innerHTML = ST.map(function (s) {
  return "<option>" + s + "</option>";
}).join("");
$("f-course").innerHTML =
  '<option value="">Select</option>' +
  CO.map(function (s) {
    return "<option>" + esc(s) + "</option>";
  }).join("");
$("f-course").required = true;
function opts(a) {
  return (
    '<option value="">Select</option>' +
    a
      .map(function (x) {
        return "<option>" + esc(x) + "</option>";
      })
      .join("")
  );
}
$("f-source").innerHTML = opts(SRC);
$("f-pay").innerHTML = opts(PAY);

// ===== Add / edit lead form =====
var FM = {
  name: "f-name",
  phone: "f-phone",
  alt: "f-alt",
  email: "f-email",
  age: "f-age",
  city: "f-city",
  course: "f-course",
  status: "f-status",
  source: "f-source",
  ldate: "f-ldate",
  owner: "f-owner",
  value: "f-value",
  pay: "f-pay",
  down: "f-down",
  wdate: "f-wdate",
  next: "f-next",
  nextTime: "f-nexttime",
  notes: "f-notes",
};
function openForm(l) {
  editId = l ? l.id : null;
  $("ftitle").textContent = l ? "Edit lead" : "New lead";
  var d = l || {
    status: "Pending",
    ldate: tdy(),
    owner: window.ME ? ME.name : "",
    missed: "No",
  };
  Object.keys(FM).forEach(function (k) {
    $(FM[k]).value = d[k] == null ? "" : d[k];
  });
  $("f-nexttime-hint").hidden = !!d.next;
  $("ferr").textContent = "";
  $("f-history").innerHTML = l && l.history && l.history.length
    ? l.history.slice(0, 8).map(function (h) {
        return '<div class="history-item"><b>' + esc(h.type) + '</b><span>' + esc(h.from) + ' to ' + esc(h.to) + '</span><small>' + esc(fmtD(h.date)) + '</small></div>';
      }).join("")
    : '<p class="empty" style="text-align:left;margin:0">No status or owner changes yet.</p>';
  $("ov").hidden = false;
  $("f-name").focus();
}
$("add").onclick = function () {
  openForm(null);
};
$("f-next").onchange = function () {
  $("f-nexttime-hint").hidden = !!this.value;
};
$("cancel").onclick = function () {
  $("ov").hidden = true;
};
$("ov").onclick = function (e) {
  if (e.target === $("ov")) $("ov").hidden = true;
};
document.onkeydown = function (e) {
  if (e.key === "Escape") $("ov").hidden = true;
};
$("form").onsubmit = function (e) {
  e.preventDefault();
  var d = {};
  Object.keys(FM).forEach(function (k) {
    var v = $(FM[k]).value.trim();
    d[k] = k === "age" ? +v || "" : k === "value" || k === "down" ? +v || 0 : v;
  });
  if (!d.name) return;
  if (d.nextTime && !d.next) {
    $("ferr").textContent =
      "Choose a next follow-up date when a time is set.";
    return;
  }
  d.status = d.status || "Pending";
  var dup = findDup(d, editId);
  if (dup) {
    $("ferr").textContent =
      "This number already exists: " +
      dup.name +
      " (" +
      dup.course +
      ", " +
      dup.status +
      "). Edit that lead instead.";
    return;
  }
  $("ferr").textContent = "";
  d.wdate = d.status === "Win" ? d.wdate || tdy() : "";
  if (editId) {
    leads = leads.map(function (l) {
      if (l.id !== editId) return l;
      var n = Object.assign({}, l, d);
      addHistory(n, "Status", l.status, n.status);
      addHistory(n, "Owner", l.owner, n.owner);
      n.history = n.history || [];
      return n;
    });
  } else {
    d.id = Date.now();
    d.history = [{ date: tdy(), time: new Date().toISOString(), type: "Created", from: "", to: d.status || "Pending" }];
    if (d.owner) d.history.push({ date: tdy(), time: new Date().toISOString(), type: "Owner", from: "", to: d.owner });
    leads.unshift(d);
  }
  save();
  $("ov").hidden = true;
  render();
};
function csChange(e) {
  if (!e.target.getAttribute("data-csel")) return;
  var v = e.target.value;
  cf = v ? [v] : [];
  render();
}
$("courses2").onchange = csChange;
$("board").onclick = function (e) {
  var b = e.target.closest("button");
  if (b) {
    var id = +b.dataset.id,
      a = b.dataset.act;
    if (a === "open") {
      openLeadDetails(id);
    } else if (a === "del") {
      if (pendingDel === id) {
        leads = leads.filter(function (l) {
          return l.id !== id;
        });
        pendingDel = null;
        save();
      } else {
        pendingDel = id;
      }
      render();
    } else if (a === "keep") {
      pendingDel = null;
      render();
    }
    return;
  }
  if (e.target.closest("a,select,input")) return;
  var row = e.target.closest("tr.lead-row");
  if (row) openLeadDetails(+row.dataset.id);
};
$("detail-edit").onclick = function () {
  var id = +this.dataset.id,
    lead = leads.filter(function (l) {
      return l.id === id;
    })[0];
  $("detail-ov").hidden = true;
  if (lead) openForm(lead);
};
$("detail-close").onclick = function () {
  $("detail-ov").hidden = true;
};
$("detail-ov").onclick = function (e) {
  if (e.target === $("detail-ov")) $("detail-ov").hidden = true;
};
document.onkeydown = function (e) {
  if (e.key === "Escape") {
    $("ov").hidden = true;
    $("detail-ov").hidden = true;
  }
};
$("board").onchange = function (e) {
  var s = e.target.closest("select");
  if (!s) return;
  var id = +s.dataset.id;
  setStatus(id, s.value);
};
function d10(p) {
  return String(p || "")
    .replace(/\D/g, "")
    .slice(-10);
}
function findDup(d, selfId) {
  var a = [d10(d.phone), d10(d.alt)].filter(function (x) {
    return x.length === 10;
  });
  var email = String(d.email || "").trim().toLowerCase();
  var name = String(d.name || "").trim().toLowerCase().replace(/\s+/g, " ");
  var city = String(d.city || "").trim().toLowerCase();
  return leads.filter(function (l) {
    if (l.id === selfId) return false;
    var phoneMatch = a.length && [d10(l.phone), d10(l.alt)].some(function (x) {
      return x.length === 10 && a.indexOf(x) > -1;
    });
    var emailMatch = email && String(l.email || "").trim().toLowerCase() === email;
    var nameCityMatch = name && city && String(l.name || "").trim().toLowerCase().replace(/\s+/g, " ") === name && String(l.city || "").trim().toLowerCase() === city;
    return phoneMatch || emailMatch || nameCityMatch;
  })[0] || null;
}
function phoneCell(l) {
  var n = waNum(l.phone);
  return n
    ? '<a href="tel:+' +
        n +
        '" title="Call">' +
        esc(l.phone) +
        '</a> <a class="wal" href="https://wa.me/' +
        n +
        '" target="_blank" rel="noopener" title="Open WhatsApp">WA</a>'
    : esc(l.phone);
}
function nextCell(l) {
  if (!l.next) return "";
  var od =
    isOverdue(l) && (l.status === "Pending" || l.status === "Processing");
  return (
    '<span style="' +
    (od ? "color:#9F1239;font-weight:800" : "") +
    '">' +
    esc(fmtD(l.next)) +
    (l.nextTime ? " · " + esc(l.nextTime) : "") +
    (od ? " (overdue)" : "") +
    "</span>"
  );
}
// ===== Dashboard page: monthly target, source report, lost reasons =====
function renderMT() {
  var d = new Date(),
    ym = isoD(d).slice(0, 7),
    w = leads.filter(function (l) {
      return l.status === "Win" && l.wdate && l.wdate.slice(0, 7) === ym;
    });
  var tg = fu.mtarget || 15,
    left =
      new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() - d.getDate();
  $("mt").innerHTML =
    '<div class="row"><h3 class="dn" style="font-size:18px">This month: ' +
    w.length +
    " / " +
    tg +
    ' wins</h3><label style="margin:0">Monthly target <input id="mt-in" type="number" min="1" max="999" value="' +
    tg +
    '" style="width:80px;display:inline-block"></label></div><div class="pb"><i style="width:' +
    Math.min(100, (w.length / tg) * 100) +
    '%"></i></div><p class="empty" style="text-align:left;margin:0">Win value this month: <b>' +
    inr(sum(w)) +
    "</b> \u00b7 " +
    left +
    " days left" +
    (w.length >= tg ? " \u00b7 Target done!" : "") +
    "</p>";
}
$("mt").onchange = function (e) {
  if (e.target.id === "mt-in") {
    fu.mtarget = Math.max(1, +e.target.value || 15);
    saveFU();
    renderMT();
  }
};
function sRow(label, a, tot) {
  var r = dRow(label, a, "").replace(">Total</th>", ">" + esc(label) + "</th>");
  return tot ? r : r.replace('class="dt"', 'class="sr"');
}
function renderSrc() {
  var ds = rangeLeads();
  var th = function (t, s) {
    return (
      "<th" +
      (s ? ' style="background:' + sv(s) + ';color:var(--on)"' : "") +
      ">" +
      t +
      "</th>"
    );
  };
  var head =
    "<thead><tr>" +
    th("Lead source") +
    th("Leads") +
    th("Pending", "Pending") +
    th("Processing", "Processing") +
    th("Win", "Win") +
    th("Dead", "Dead") +
    th("Win rate") +
    th("Split") +
    "</tr></thead>";
  var keys = SRC.concat([""])
    .map(function (k) {
      return [
        k,
        ds.filter(function (l) {
          return (l.source || "") === k;
        }),
      ];
    })
    .filter(function (x) {
      return x[1].length;
    });
  keys.sort(function (a, b) {
    var wa = a[1].filter(function (l) {
        return l.status === "Win";
      }).length,
      wb = b[1].filter(function (l) {
        return l.status === "Win";
      }).length;
    return wb - wa || b[1].length - a[1].length;
  });
  $("stab").innerHTML =
    head +
    "<tbody>" +
    (keys
      .map(function (x) {
        return sRow(x[0] || "Not set", x[1], false);
      })
      .join("") ||
      '<tr><td colspan="8" class="empty">No leads yet.</td></tr>') +
    (keys.length ? sRow("Total", leads, true) : "") +
    "</tbody>";
}
function renderDead() {
  var m = {},
    dead = rangeLeads().filter(function (l) {
      return l.status === "Dead";
    });
  dead.forEach(function (l) {
    var r = l.dead || "No reason noted";
    m[r] = (m[r] || 0) + 1;
  });
  var ks = Object.keys(m).sort(function (a, b) {
      return m[b] - m[a];
    }),
    mx = ks.length ? m[ks[0]] : 1;
  $("dr").innerHTML = ks.length
    ? ks
        .map(function (k) {
          return (
            '<div class="rbar"><span>' +
            esc(k) +
            '</span><div class="tr"><i style="width:' +
            (m[k] / mx) * 100 +
            '%"></i></div><b>' +
            m[k] +
            "</b></div>"
          );
        })
        .join("")
    : '<p class="empty" style="text-align:left">No dead leads yet.</p>';
}
// ===== CSV export and import =====
var CSVH = [
  ["Contact Name", "name"],
  ["Mobile Number", "phone"],
  ["Alternate Number", "alt"],
  ["Email Address", "email"],
  ["Age", "age"],
  ["City / District", "city"],
  ["Course Selected", "course"],
  ["Lead Stage", "status"],
  ["Lead Source", "source"],
  ["Lead Owner", "owner"],
  ["Lead Date", "ldate"],
  ["Next Follow-up", "next"],
  ["Next Follow-up Time", "nextTime"],
  ["Win Date", "wdate"],
  ["Course Fee", "value"],
  ["Method Of Payment", "pay"],
  ["Down Payment", "down"],
  ["Call Missed by User", "missed"],
  ["Your background", "bg"],
  ["Highest qualification", "qual"],
  ["Dead Reason", "dead"],
  ["Notes", "notes"],
];
function csvq(v) {
  v = String(v == null ? "" : v);
  return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
$("csvout").onclick = function () {
  var rows = [
    CSVH.map(function (h) {
      return h[0];
    }),
  ].concat(
    leads.filter(pass).map(function (l) {
      return CSVH.map(function (h) {
        return l[h[1]];
      });
    }),
  );
  var txt =
    "\ufeff" +
    rows
      .map(function (r) {
        return r.map(csvq).join(",");
      })
      .join("\r\n");
  var a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([txt], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "leads-" + tdy() + ".csv";
  document.body.appendChild(a);
  a.click();
  setTimeout(function () {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
  toastMsg("Exported " + (rows.length - 1) + " leads");
};
function csvParse(t) {
  var r = [],
    row = [],
    f = "",
    q = false;
  t = t.replace(/^\ufeff/, "");
  for (var i = 0; i < t.length; i++) {
    var c = t[i];
    if (q) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += c;
    } else if (c === '"') q = true;
    else if (c === ",") {
      row.push(f);
      f = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      row.push(f);
      f = "";
      if (row.length > 1 || row[0] !== "") r.push(row);
      row = [];
    } else f += c;
  }
  row.push(f);
  if (row.length > 1 || row[0] !== "") r.push(row);
  return r;
}
var SYN = {
  contactname: "name",
  name: "name",
  studentname: "name",
  mobilenumber: "phone",
  mobile: "phone",
  phone: "phone",
  phonenumber: "phone",
  alternatenumber: "alt",
  alternate: "alt",
  emailaddress: "email",
  email: "email",
  mailid: "email",
  age: "age",
  citydistrict: "city",
  city: "city",
  courseselected: "course",
  course: "course",
  leadstage: "status",
  status: "status",
  stage: "status",
  leadsource: "source",
  source: "source",
  leadowner: "owner",
  owner: "owner",
  leaddate: "ldate",
  nextfollowup: "next",
  nextfollowupdate: "next",
  nextfollowuptime: "nextTime",
  followuptime: "nextTime",
  windate: "wdate",
  coursefee: "value",
  value: "value",
  fee: "value",
  methodofpayment: "pay",
  downpayment: "down",
  callmissedbyuser: "missed",
  callmissed: "missed",
  yourbackground: "bg",
  background: "bg",
  highestqualification: "qual",
  qualification: "qual",
  deadreason: "dead",
  notes: "notes",
  remarks: "notes",
};
function nDate(v) {
  v = String(v || "").trim();
  if (!v) return "";
  var m;
  if ((m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)))
    return m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
  if ((m = v.match(/^(\d{1,2})[-\/. ](\d{1,2})[-\/. ](\d{4})/)))
    return m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2);
  if ((m = v.match(/^(\d{1,2})[-\/ ]([A-Za-z]{3})[a-z]*[-\/ ,]*(\d{4})/))) {
    var mi = "janfebmaraprmayjunjulaugsepoctnovdec".indexOf(m[2].toLowerCase());
    if (mi >= 0)
      return (
        m[3] +
        "-" +
        ("0" + (mi / 3 + 1)).slice(-2) +
        "-" +
        ("0" + m[1]).slice(-2)
      );
  }
  return "";
}
function nStatus(v) {
  v = String(v || "").toLowerCase();
  if (/win|won|closed|enrol|admission/.test(v)) return "Win";
  if (/dead|lost|cancel/.test(v)) return "Dead";
  if (/process/.test(v)) return "Processing";
  return "Pending";
}
function nCourse(v) {
  v = String(v || "").trim();
  if (!v) return "";
  if (MIG[v]) return MIG[v];
  var u = v.toUpperCase().replace(/\s/g, "");
  if (CO.indexOf(u) > -1) return u;
  if (MIG[u]) return MIG[u];
  var N = {
    DIGITALMARKETING: "DM",
    VIDEOEDITING: "VE",
    AGENTICAI: "AI",
    ARTIFICIALINTELLIGENCE: "AI",
    DATAANALYTICS: "DA",
    DATASCIENCE: "DA",
    "UI/UX": "UIUX",
    UIUXDESIGN: "UIUX",
    FULLSTACK: "FDE",
    FULLSTACKDEVELOPMENT: "FDE",
  };
  return N[u] || "";
}
function pick(list, v) {
  v = String(v || "")
    .trim()
    .toLowerCase();
  for (var i = 0; i < list.length; i++)
    if (list[i].toLowerCase() === v) return list[i];
  return "";
}
$("csvin").onclick = function () {
  $("csvfile").click();
};
$("csvfile").onchange = function () {
  var f = this.files[0];
  if (!f) return;
  var inp = this;
  var rd = new FileReader();
  rd.onload = function () {
    var rows = csvParse(String(rd.result)),
      hd = (rows.shift() || []).map(function (h) {
        return (
          SYN[
            String(h)
              .toLowerCase()
              .replace(/[^a-z0-9]/g, "")
          ] || ""
        );
      });
    var add = 0,
      dup = 0,
      bad = 0,
      badTime = 0,
      t = tdy();
    rows.forEach(function (r, i) {
      var o = {};
      hd.forEach(function (k, j) {
        if (k) o[k] = (r[j] || "").trim();
      });
      var course = nCourse(o.course);
      if (!o.name || !course) {
        bad++;
        return;
      }
      var nextDate = nDate(o.next),
        nextTime = nTime(o.nextTime);
      if (o.nextTime && (!nextDate || !nextTime)) {
        badTime++;
        return;
      }
      var d = {
        id: Date.now() + i,
        name: o.name,
        phone: o.phone || "",
        alt: o.alt || "",
        email: o.email || "",
        age: +o.age || "",
        city: o.city || "",
        course: course,
        status: nStatus(o.status),
        source: pick(SRC, o.source) || (o.source ? "Other" : ""),
        owner: o.owner || (window.ME ? ME.name : ""),
        ldate: nDate(o.ldate) || t,
        next: nextDate,
        nextTime: nextDate ? nextTime : "",
        wdate: nDate(o.wdate),
        value: +String(o.value || "").replace(/[^0-9.]/g, "") || 0,
        pay: pick(PAY, o.pay),
        down: +String(o.down || "").replace(/[^0-9.]/g, "") || 0,
        missed: pick(["Yes", "No"], o.missed) || "No",
        bg: pick(BG, o.bg),
        qual: pick(QUAL, o.qual),
        dead: pick(DEADR, o.dead),
        notes: o.notes || "",
      };
      if (d.status === "Win" && !d.wdate) d.wdate = t;
      if (d.status !== "Win") d.wdate = "";
      if (findDup(d, null)) {
        dup++;
        return;
      }
      leads.unshift(d);
      add++;
    });
    save();
    render();
    inp.value = "";
    toastMsg(
      add +
        " imported" +
        (dup ? ", " + dup + " duplicates skipped" : "") +
        (bad ? ", " + bad + " skipped (no name or unknown course)" : "") +
        (badTime ? ", " + badTime + " skipped (invalid follow-up date/time)" : ""),
    );
  };
  rd.readAsText(f);
};
// ===== Pages and routing (#dashboard, #leads, #followups) =====
function route() {
  var h = (location.hash || "").slice(1);
  setTab(h === "leads" ? "board" : h === "followups" ? "fu" : "dash");
  window.scrollTo(0, 0);
}
window.onhashchange = route;
document.querySelectorAll(".drange").forEach(function (b) {
  b.onclick = function () {
    DF = b.dataset.range;
    document.querySelectorAll(".drange").forEach(function (x) {
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    render();
  };
});
$("notif-enable").onclick = function () {
  if (!("Notification" in window)) {
    toastMsg("Browser notifications are not supported here.");
    return;
  }
  var soundReady = enableReminderSound();
  Notification.requestPermission().then(function (p) {
    soundReady.then(function (ready) {
      if (p === "granted" && ready) renderReminder();
      toastMsg(
        p === "granted" && ready
          ? "Follow-up notifications and sound enabled."
          : p === "granted"
            ? "Notifications enabled, but sound could not start."
            : "Notification permission not granted.",
      );
    });
  }, function (e) {
    console.error("Could not request notification permission.", e);
    toastMsg("Could not enable browser notifications.");
  });
};
$("backup-export").onclick = function () {
  $("csvout").click();
  try { localStorage.setItem("leadtracker:last-backup", tdy()); } catch (e) {}
  var note = $("backup-note");
  note.innerHTML = "<b>Backup completed</b><span>Leads CSV exported today. Keep the file outside this browser as a recovery copy.</span>";
};
function downloadCsv(filename, rows) {
  var txt = "\ufeff" + rows.map(function (r) { return r.map(csvq).join(","); }).join("\r\n");
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([txt], { type: "text/csv;charset=utf-8" }));
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
$("report-export").onclick = function () {
  var ds = rangeLeads(), rows = [["Report", "Name", "Leads", "Pending", "Processing", "Win", "Dead", "Win rate"]];
  function addRows(label, field, values) {
    values.forEach(function (v) {
      var a = ds.filter(function (l) { return (l[field] || "") === v; });
      if (!a.length) return;
      var wins = a.filter(function (l) { return l.status === "Win"; }).length;
      rows.push([label, v || "Not set", a.length,
        a.filter(function (l) { return l.status === "Pending"; }).length,
        a.filter(function (l) { return l.status === "Processing"; }).length,
        wins,
        a.filter(function (l) { return l.status === "Dead"; }).length,
        (a.length ? Math.round(wins / a.length * 100) : 0) + "%"]);
    });
  }
  addRows("Course", "course", CO);
  addRows("Lead source", "source", SRC);
  var owners = [];
  ds.forEach(function (l) { var o = l.owner || "Unassigned"; if (owners.indexOf(o) < 0) owners.push(o); });
  addRows("Owner", "owner", owners);
  downloadCsv("lead-reports-" + tdy() + ".csv", rows);
  toastMsg("Summary report exported");
};
render();
route();
setInterval(function () {
  renderReminder();
  renderScore();
}, 30000);
