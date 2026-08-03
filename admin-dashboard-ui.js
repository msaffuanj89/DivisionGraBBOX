(() => {
  const USERS_STORAGE_KEY = "division-grabbox-users";
  const ACTIVE_WINDOW_DAYS = 7;

  const css = `
    .auth-shell.is-admin-view {
      width: 100% !important;
      grid-template-columns: minmax(0, min(1680px, calc(100vw - 96px))) !important;
      justify-content: center !important;
      align-items: start !important;
    }

    .auth-card.is-admin-view {
      width: 100% !important;
      max-width: none !important;
      overflow: hidden !important;
      padding: clamp(28px, 3vw, 44px) !important;
      border-radius: 28px !important;
      font-family: Arial, Helvetica, sans-serif !important;
    }

    .auth-card.is-admin-view * {
      font-family: Arial, Helvetica, sans-serif !important;
    }

    .auth-card.is-admin-view .auth-tabs,
    .admin-tools .whatsapp-link {
      display: none !important;
    }

    .admin-dashboard {
      display: grid !important;
      gap: 20px !important;
    }

    .admin-header {
      display: grid !important;
      grid-template-columns: 140px minmax(0, 1fr) 140px !important;
      align-items: center !important;
      gap: 16px !important;
    }

    .admin-header h2 {
      grid-column: 2 !important;
      margin: 0 !important;
      color: #111827 !important;
      text-align: center !important;
      font-size: clamp(2.2rem, 3vw, 3.7rem) !important;
      line-height: 1 !important;
      font-weight: 700 !important;
      letter-spacing: 0 !important;
      white-space: nowrap !important;
    }

    .admin-header .auth-light {
      grid-column: 3 !important;
      justify-self: end !important;
      width: 96px !important;
      min-height: 46px !important;
      padding: 0 14px !important;
      font-size: 0.95rem !important;
    }

    .admin-stats {
      display: grid !important;
      grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
      gap: 14px !important;
    }

    .admin-stats div {
      min-height: 108px !important;
      border: 1px solid #d7dce5 !important;
      border-radius: 18px !important;
      padding: 16px 18px !important;
      background: #f7f8fb !important;
      display: grid !important;
      align-content: center !important;
      justify-items: center !important;
      text-align: center !important;
      gap: 8px !important;
    }

    .admin-stats span,
    .admin-note {
      color: #111827 !important;
      font-size: 0.96rem !important;
      font-weight: 750 !important;
    }

    .admin-stats strong {
      color: #2358d2 !important;
      font-size: 2.35rem !important;
      line-height: 1 !important;
      font-weight: 750 !important;
    }

    .admin-tools {
      display: grid !important;
      grid-template-columns: 1fr !important;
      gap: 10px !important;
    }

    .admin-tools input {
      width: 100% !important;
      min-height: 58px !important;
      border: 2px solid #d7dce5 !important;
      border-radius: 16px !important;
      padding: 0 18px !important;
      color: #111827 !important;
      background: #ffffff !important;
      font-size: 1.05rem !important;
      font-weight: 650 !important;
    }

    .admin-list {
      display: block !important;
      min-height: 150px !important;
    }

    .admin-table-wrap {
      width: 100% !important;
      max-width: 100% !important;
      max-height: min(52vh, 560px) !important;
      overflow-x: auto !important;
      overflow-y: auto !important;
      border: 1px solid #d7dce5 !important;
      border-radius: 20px !important;
      background: #ffffff !important;
      box-shadow: 0 14px 38px rgba(15, 23, 42, 0.08) !important;
    }

    .admin-table {
      width: 100% !important;
      min-width: 1500px !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
    }

    .admin-table th,
    .admin-table td {
      padding: 15px 16px !important;
      text-align: center !important;
      vertical-align: middle !important;
      border-bottom: 1px solid #e5e7eb !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      overflow-wrap: normal !important;
      word-break: normal !important;
    }

    .admin-table th {
      position: sticky !important;
      top: 0 !important;
      z-index: 1 !important;
      color: #111827 !important;
      background: #eef2f7 !important;
      font-size: 0.78rem !important;
      font-weight: 700 !important;
      text-transform: uppercase !important;
      white-space: nowrap !important;
    }

    .admin-table td {
      color: #1f2937 !important;
      font-size: 0.95rem !important;
      font-weight: 600 !important;
    }

    .admin-table tr:last-child td {
      border-bottom: 0 !important;
    }

    .admin-name,
    .admin-email {
      display: inline-block !important;
      width: 100% !important;
      max-width: none !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      overflow-wrap: normal !important;
      word-break: normal !important;
    }

    .admin-name {
      color: #111827 !important;
      font-weight: 700 !important;
    }

    .admin-email {
      color: #2358d2 !important;
      font-weight: 700 !important;
    }

    .admin-muted {
      color: #475467 !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }

    .admin-frequency,
    .admin-survey,
    .admin-status {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      min-height: 34px !important;
      border-radius: 999px !important;
      padding: 5px 11px !important;
      font-size: 0.86rem !important;
      font-weight: 800 !important;
      white-space: nowrap !important;
    }

    .admin-frequency,
    .admin-survey {
      color: #2358d2 !important;
      background: #edf2ff !important;
    }

    .admin-status.is-verified {
      color: #166534 !important;
      background: #dcfce7 !important;
    }

    .admin-status.is-pending {
      color: #92400e !important;
      background: #fef3c7 !important;
    }

    .admin-action-button {
      min-height: 42px !important;
      border: 1px solid #d7dce5 !important;
      border-radius: 12px !important;
      padding: 0 16px !important;
      font-size: 0.92rem !important;
      font-weight: 700 !important;
      white-space: nowrap !important;
      cursor: pointer !important;
    }

    .admin-action-button.is-primary {
      border-color: #15803d !important;
      color: #ffffff !important;
      background: #15803d !important;
    }

    .admin-action-button.is-danger {
      border-color: #dc2626 !important;
      color: #ffffff !important;
      background: #dc2626 !important;
    }

    .admin-empty {
      margin: 0 !important;
      border: 1px dashed #cbd5e1 !important;
      border-radius: 18px !important;
      padding: 28px !important;
      color: #475467 !important;
      background: #f8fafc !important;
      font-weight: 750 !important;
    }

    @media (max-width: 760px) {
      .auth-shell.is-admin-view,
      .auth-card.is-admin-view {
        width: min(100vw - 20px, 1440px) !important;
        grid-template-columns: 1fr !important;
      }

      .admin-stats {
        grid-template-columns: 1fr !important;
      }
    }
  `;

  const style = document.createElement("style");
  style.setAttribute("data-admin-dashboard-ui", "true");
  style.textContent = css;
  document.head.append(style);

  function text(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  }

  function setupLabels() {
    text(".admin-header h2", "Pengurusan Pengguna");
    const statLabels = document.querySelectorAll(".admin-stats span");
    if (statLabels[0]) statLabels[0].textContent = "Pengguna";
    if (statLabels[1]) statLabels[1].textContent = "Sesi penggunaan";
    if (statLabels[2]) statLabels[2].textContent = "Aktif 7 hari";
    text(".admin-note", "Data pengguna dikemas kini daripada Firebase.");
  }

  function normalizeUppercaseText(value) {
    return String(value || "").trim().replace(/\s+/g, " ").toLocaleUpperCase("ms-MY");
  }

  function formatUppercaseDisplay(value) {
    return normalizeUppercaseText(value) || "-";
  }

  function formatEmailDisplay(value) {
    const email = String(value || "").trim().toLowerCase();
    return email || "-";
  }

  function normalizeDate(value) {
    if (!value) return "";
    if (typeof value.toDate === "function") return value.toDate().toISOString();
    if (typeof value.seconds === "number") return new Date(value.seconds * 1000).toISOString();
    return value;
  }

  function getDateTime(value) {
    if (!value) return 0;
    if (typeof value.toDate === "function") return value.toDate().getTime();
    if (typeof value.seconds === "number") return value.seconds * 1000;
    const time = new Date(value).getTime();
    return Number.isNaN(time) ? 0 : time;
  }

  function formatDate(value) {
    const time = getDateTime(value);
    if (!time) return "Belum pernah";

    return new Intl.DateTimeFormat("ms-MY", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(time));
  }

  function normalizeUser(id, data) {
    return {
      id,
      fullName: data.fullName || data.name || "-",
      institution: data.institution || "-",
      email: formatEmailDisplay(data.email),
      status: data.status || "pending",
      loginCount: Number(data.loginCount || 0),
      registeredAt: normalizeDate(data.registeredAt || data.createdAt || ""),
      lastLoginAt: normalizeDate(data.lastLoginAt || data.lastLoginAtIso || ""),
      survey: data.survey ?? data.surveyStatus ?? data.questionnaire ?? data.feedback ?? data.surveyCompleted ?? "",
    };
  }

  function loadLocalUsers() {
    try {
      const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
      return Array.isArray(users)
        ? users.map((user) => normalizeUser(user.id || user.email, user))
        : [];
    } catch {
      return [];
    }
  }

  async function loadUsers() {
    if (window.firebase && window.firebase.apps && window.firebase.apps.length) {
      const db = window.firebase.firestore();
      let snapshot;
      try {
        snapshot = await db.collection("users").orderBy("registeredAt", "desc").get();
      } catch {
        snapshot = await db.collection("users").get();
      }
      return snapshot.docs.map((doc) => normalizeUser(doc.id, doc.data()));
    }

    return loadLocalUsers();
  }

  function getSurveyLabel(user) {
    if (user.survey === true) return "Selesai";
    if (user.survey === false) return "Belum";
    return user.survey ? String(user.survey) : "-";
  }

  function isActiveWithinDays(user, days) {
    const lastLoginTime = getDateTime(user.lastLoginAt);
    if (!lastLoginTime) return false;
    return Date.now() - lastLoginTime <= days * 24 * 60 * 60 * 1000;
  }

  function makeCell(content, className = "") {
    const cell = document.createElement("td");
    if (className) cell.className = className;
    if (content instanceof Node) {
      cell.append(content);
    } else {
      cell.textContent = content;
    }
    return cell;
  }

  function makePill(label, className) {
    const pill = document.createElement("span");
    pill.className = className;
    pill.textContent = label;
    return pill;
  }

  function makeTable(users) {
    const wrap = document.createElement("div");
    wrap.className = "admin-table-wrap";

    const table = document.createElement("table");
    table.className = "admin-table";

    const colgroup = document.createElement("colgroup");
    [
      "285px",
      "250px",
      "260px",
      "125px",
      "220px",
      "130px",
      "160px",
      "130px",
    ].forEach((width) => {
      const col = document.createElement("col");
      col.style.width = width;
      colgroup.append(col);
    });

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    [
      "Nama",
      "Institusi",
      "E-mel",
      "Kekerapan",
      "Penggunaan terakhir",
      "Soal selidik",
      "Status",
      "Tindakan",
    ].forEach((label) => {
      const header = document.createElement("th");
      header.scope = "col";
      header.textContent = label;
      headerRow.append(header);
    });
    thead.append(headerRow);

    const tbody = document.createElement("tbody");
    users.forEach((user) => tbody.append(makeRow(user)));

    table.append(colgroup, thead, tbody);
    wrap.append(table);
    return wrap;
  }

  function makeRow(user) {
    const row = document.createElement("tr");
    const name = document.createElement("strong");
    name.className = "admin-name";
    name.textContent = formatUppercaseDisplay(user.fullName);

    const email = document.createElement("span");
    email.className = "admin-email";
    email.textContent = formatEmailDisplay(user.email);

    const statusClass = user.status === "verified"
      ? "admin-status is-verified"
      : "admin-status is-pending";
    const statusText = user.status === "verified" ? "Disahkan" : "Menunggu Pengesahan";

    const action = document.createElement("button");
    action.type = "button";
    action.className = user.status === "verified"
      ? "admin-action-button is-danger"
      : "admin-action-button is-primary";
    action.textContent = user.status === "verified" ? "Nyahaktif" : "Sahkan";
    action.addEventListener("click", () => updateUserStatus(user));

    row.append(
      makeCell(name),
      makeCell(formatUppercaseDisplay(user.institution), "admin-muted"),
      makeCell(email),
      makeCell(makePill(`${user.loginCount || 0} kali`, "admin-frequency")),
      makeCell(formatDate(user.lastLoginAt), "admin-muted"),
      makeCell(makePill(getSurveyLabel(user), "admin-survey")),
      makeCell(makePill(statusText, statusClass)),
      makeCell(action),
    );

    return row;
  }

  async function updateUserStatus(user) {
    const nextStatus = user.status === "verified" ? "pending" : "verified";

    if (window.firebase && window.firebase.apps && window.firebase.apps.length) {
      const db = window.firebase.firestore();
      const update = {
        status: nextStatus,
        verifiedAtIso: nextStatus === "verified" ? new Date().toISOString() : "",
      };
      if (window.firebase.firestore.FieldValue) {
        update.verifiedAt = nextStatus === "verified"
          ? window.firebase.firestore.FieldValue.serverTimestamp()
          : null;
      }
      await db.collection("users").doc(user.id).update(update);
      window.renderAdminDashboard();
      return;
    }

    const users = loadLocalUsers();
    const target = users.find((item) => item.id === user.id);
    if (target) {
      target.status = nextStatus;
      target.verifiedAt = nextStatus === "verified" ? new Date().toISOString() : "";
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      window.renderAdminDashboard();
    }
  }

  window.renderAdminDashboard = async function renderAdminDashboardOverride() {
    setupLabels();

    const dashboard = document.querySelector("#adminDashboard");
    const list = document.querySelector("#adminUsersList");
    const search = document.querySelector("#adminSearch");
    if (!dashboard || dashboard.hidden || !list) return;

    list.innerHTML = "";
    const loading = document.createElement("p");
    loading.className = "admin-empty";
    loading.textContent = "Memuatkan maklumat pengguna...";
    list.append(loading);

    try {
      const users = await loadUsers();
      const query = (search?.value || "").trim().toLowerCase();
      const filteredUsers = users
        .filter((user) => [user.fullName, user.institution, user.email].join(" ").toLowerCase().includes(query))
        .sort((first, second) => getDateTime(second.registeredAt) - getDateTime(first.registeredAt));

      text("#adminTotalUsers", String(users.length));
      text("#adminPendingUsers", String(users.reduce((total, user) => total + Number(user.loginCount || 0), 0)));
      text("#adminVerifiedUsers", String(users.filter((user) => isActiveWithinDays(user, ACTIVE_WINDOW_DAYS)).length));

      list.innerHTML = "";
      if (filteredUsers.length === 0) {
        const empty = document.createElement("p");
        empty.className = "admin-empty";
        empty.textContent = users.length === 0
          ? "Belum ada pendaftaran pengguna."
          : "Tiada pengguna sepadan dengan carian.";
        list.append(empty);
        return;
      }

      list.append(makeTable(filteredUsers));
    } catch (error) {
      list.innerHTML = "";
      const message = document.createElement("p");
      message.className = "admin-empty";
      message.textContent = window.getFirebaseErrorMessage
        ? window.getFirebaseErrorMessage(error)
        : "Ralat Firebase berlaku. Semak config dan sambungan internet.";
      list.append(message);
    }
  };

  function boot() {
    setupLabels();
    const search = document.querySelector("#adminSearch");
    if (search) {
      search.addEventListener("input", () => window.renderAdminDashboard());
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
