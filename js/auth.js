(function () {
  var UK = "leadtracker:users",
    SK = "leadtracker:session",
    DEMO = "demo@leadtracker.app",
    mode = "login";
  function g(id) {
    return document.getElementById(id);
  }
  function users() {
    try {
      return JSON.parse(localStorage.getItem(UK) || "{}");
    } catch (e) {
      return {};
    }
  }
  function put(u) {
    try {
      localStorage.setItem(UK, JSON.stringify(u));
    } catch (e) {}
  }
  function hex(b) {
    return Array.prototype.map
      .call(new Uint8Array(b), function (x) {
        return ("0" + x.toString(16)).slice(-2);
      })
      .join("");
  }
  function rnd() {
    var a = new Uint8Array(16);
    crypto.getRandomValues(a);
    return hex(a);
  }
  function hash(pw, salt) {
    var e = new TextEncoder();
    return crypto.subtle
      .importKey("raw", e.encode(pw), "PBKDF2", false, ["deriveBits"])
      .then(function (k) {
        return crypto.subtle.deriveBits(
          {
            name: "PBKDF2",
            salt: e.encode(salt),
            iterations: 100000,
            hash: "SHA-256",
          },
          k,
          256,
        );
      })
      .then(hex);
  }
  var sess = null;
  try {
    var em0 = localStorage.getItem(SK);
    if (em0) sess = users()[em0] || null;
  } catch (x) {}
  window.ME = sess;
  window.MEN = sess ? sess.name.split(" ")[0] : "there";
  function err(m) {
    g("aerr").textContent = m;
    g("a-go").disabled = false;
  }
  function enter(em) {
    try {
      var k = "leadtracker:v3:" + em,
        l = "leadtracker:fu:" + em;
      if (em !== DEMO && !localStorage.getItem("lt:claimed")) {
        var o = localStorage.getItem("leadtracker:v3");
        if (o && !localStorage.getItem(k)) {
          localStorage.setItem(k, o);
          var f = localStorage.getItem("leadtracker:fu");
          if (f) localStorage.setItem(l, f);
        }
        localStorage.setItem("lt:claimed", "1");
      }
      localStorage.setItem(SK, em);
    } catch (x) {}
    location.reload();
  }
  function setMode(m) {
    mode = m;
    err("");
    g("a-login").setAttribute("aria-pressed", m === "login");
    g("a-signup").setAttribute("aria-pressed", m === "signup");
    g("a-namebox").hidden = m !== "signup";
    g("atitle").textContent =
      m === "login" ? "Welcome back" : "Create your account";
    g("asub").textContent =
      m === "login"
        ? "Log in to see your leads."
        : "It takes less than a minute.";
    g("a-go").textContent = m === "login" ? "Log in" : "Create account";
    g("a-pw").autocomplete =
      m === "login" ? "current-password" : "new-password";
  }
  var lo = g("logout");
  if (lo)
    lo.onclick = function () {
      try {
        localStorage.removeItem(SK);
      } catch (e) {}
      location.reload();
    };
  if (sess) {
    g("auth").hidden = true;
    return;
  }
  g("auth").hidden = false;
  document.body.style.overflow = "hidden";
  g("a-login").onclick = function () {
    setMode("login");
  };
  g("a-signup").onclick = function () {
    setMode("signup");
  };
  g("a-eye").onclick = function () {
    var p = g("a-pw"),
      s = p.type === "password";
    p.type = s ? "text" : "password";
    this.textContent = s ? "Hide" : "Show";
  };
  g("a-demo").onclick = function () {
    var us = users();
    if (us[DEMO]) {
      enter(DEMO);
      return;
    }
    var salt = rnd();
    hash(rnd(), salt).then(function (h) {
      us[DEMO] = { name: "Demo", email: DEMO, salt: salt, hash: h };
      put(us);
      enter(DEMO);
    });
  };
  g("aform").onsubmit = function (e) {
    e.preventDefault();
    err("");
    var em = g("a-email").value.trim().toLowerCase(),
      pw = g("a-pw").value,
      nm = g("a-name").value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))
      return err("Enter a valid email address.");
    if (pw.length < 6) return err("Password must be at least 6 characters.");
    var us = users();
    g("a-go").disabled = true;
    if (mode === "signup") {
      if (!nm) return err("Enter your name.");
      if (us[em])
        return err(
          "An account with this email already exists. Log in instead.",
        );
      var salt = rnd();
      hash(pw, salt).then(function (h) {
        us[em] = { name: nm, email: em, salt: salt, hash: h };
        put(us);
        enter(em);
      });
    } else {
      var u = us[em];
      if (!u) return err("Incorrect email or password.");
      hash(pw, u.salt).then(function (h) {
        if (h !== u.hash) return err("Incorrect email or password.");
        enter(em);
      });
    }
  };
  g("a-email").focus();
})();
