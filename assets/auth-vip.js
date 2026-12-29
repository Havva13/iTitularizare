// Schelet comun pentru auth/VIP/navigare pe GitHub Pages (demo local + owner guard)
(function () {
  const OWNER_EMAIL = "onisss03@gmail.com";
  const SESSION_KEY = "hub_demo_session_v3";
  const USERS_KEY = "hub_demo_users_v3";

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (href.endsWith(current)) a.classList.add("active");
  });

  function isOwnerEmail(email) {
    return String(email || "").trim().toLowerCase() === OWNER_EMAIL;
  }

  function readUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getSession() {
    try {
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (!s || !s.email) return null;
      if (isOwnerEmail(s.email)) {
        return { ...s, vip: true, isOwner: true };
      }
      return { ...s, isOwner: false };
    } catch (_) {
      return null;
    }
  }

  function setSession(session) {
    if (session) {
      const normalized = {
        ...session,
        vip: isOwnerEmail(session.email) ? true : Boolean(session.vip),
        isOwner: isOwnerEmail(session.email),
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(normalized));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
    renderAuthStatus();
  }

  function renderAuthStatus() {
    const session = getSession();
    const statusEl = document.getElementById("nav-auth-status");
    if (!statusEl) return;
    if (session && session.email) {
      const vipLabel = session.vip ? " · VIP" : "";
      statusEl.textContent = session.email + vipLabel;
      statusEl.className = "badge vip";
    } else {
      statusEl.textContent = "Neautentificat";
      statusEl.className = "badge";
    }
  }

  window.HubAuth = {
    ownerEmail: OWNER_EMAIL,
    getSession,
    isOwner() {
      const s = getSession();
      return Boolean(s && isOwnerEmail(s.email));
    },
    isVip() {
      const s = getSession();
      return Boolean(s && (s.vip || isOwnerEmail(s.email)));
    },
    setVip(val) {
      const s = getSession();
      if (!s) return { ok: false, error: "Autentifică-te întâi." };
      s.vip = isOwnerEmail(s.email) ? true : Boolean(val);
      const users = readUsers().map((u) =>
        u.email === s.email ? { ...u, vip: s.vip } : u
      );
      writeUsers(users);
      setSession(s);
      return { ok: true, session: getSession() };
    },
    register({ name, email, password }) {
      const cleanEmail = (email || "").trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes("@")) {
        return { ok: false, error: "Introdu o adresă de email validă." };
      }
      if (!password || password.length < 6) {
        return { ok: false, error: "Parola trebuie să aibă cel puțin 6 caractere." };
      }
      const users = readUsers();
      if (users.some((u) => u.email === cleanEmail)) {
        return { ok: false, error: "Există deja un cont demo cu acest email." };
      }
      const owner = isOwnerEmail(cleanEmail);
      const newUser = {
        name: (name || "").trim() || cleanEmail.split("@")[0],
        email: cleanEmail,
        password,
        vip: owner,
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      writeUsers(users);
      const session = {
        name: newUser.name,
        email: newUser.email,
        vip: owner,
        isOwner: owner,
      };
      setSession(session);
      return { ok: true, session };
    },
    login({ email, password }) {
      const cleanEmail = (email || "").trim().toLowerCase();
      const users = readUsers();
      const found = users.find((u) => u.email === cleanEmail && u.password === password);
      if (!found) {
        return { ok: false, error: "Email sau parolă incorectă (în modul demo local)." };
      }
      const owner = isOwnerEmail(found.email);
      const session = {
        name: found.name,
        email: found.email,
        vip: owner ? true : Boolean(found.vip),
        isOwner: owner,
      };
      setSession(session);
      return { ok: true, session };
    },
    logout() {
      setSession(null);
    },
  };

  window.HubVIP = {
    isVip: () => window.HubAuth.isVip(),
    setVip: (v) => window.HubAuth.setVip(v),
  };

  document.addEventListener("DOMContentLoaded", renderAuthStatus);
})();
