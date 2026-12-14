const HOST_PASSCODE = "SC-HOST-26";

const COURSE_CATALOG = {
  PE: {
    code: "PE",
    name: "Python Explorers",
    labType: "python",
    assignments: [
      { id: "PE-A1", label: "Assignment 1", question: "Write a Python loop to print multiplication tables from 2 to 10." },
      { id: "PE-A2", label: "Assignment 2", question: "Write a Python program to check whether a number is even or odd." }
    ]
  },
  PG: {
    code: "PG",
    name: "Python Game Makers",
    labType: "python",
    assignments: [
      { id: "PG-A1", label: "Assignment 1", question: "Create a score counter variable and update it in a game loop." },
      { id: "PG-A2", label: "Assignment 2", question: "Build a 3-question interactive quiz game in Python." }
    ]
  },
  PB: {
    code: "PB",
    name: "Python Builders",
    labType: "python",
    assignments: [
      { id: "PB-A1", label: "Assignment 1", question: "Store 5 subject marks in a Python list and print the average." },
      { id: "PB-A2", label: "Assignment 2", question: "Write a Python function that reverses a given word." }
    ]
  },
  SS: {
    code: "SS",
    name: "Scratch Starters",
    labType: "scratch",
    assignments: [
      { id: "SS-A1", label: "Assignment 1", question: "Move the sprite across the stage and reset its position." },
      { id: "SS-A2", label: "Assignment 2", question: "Create a step-by-step sprite movement sequence in Scratch Lab." }
    ]
  },
  SC: {
    code: "SC",
    name: "Scratch Creators",
    labType: "scratch",
    assignments: [
      { id: "SC-A1", label: "Assignment 1", question: "Animate sprite motion smoothly across the canvas." },
      { id: "SC-A2", label: "Assignment 2", question: "Design a sprite boundary reset interaction." }
    ]
  }
};

// Host-only 5-student batches per course (students never see batch labels)
const BATCH_CATALOG = [
  { batchId: "PE-B1", courseCode: "PE", label: "PE - Batch 1 (5 Students)", roomSlug: "pe-b1" },
  { batchId: "PE-B2", courseCode: "PE", label: "PE - Batch 2 (5 Students)", roomSlug: "pe-b2" },
  { batchId: "PG-B1", courseCode: "PG", label: "PG - Batch 1 (5 Students)", roomSlug: "pg-b1" },
  { batchId: "PG-B2", courseCode: "PG", label: "PG - Batch 2 (5 Students)", roomSlug: "pg-b2" },
  { batchId: "PB-B1", courseCode: "PB", label: "PB - Batch 1 (5 Students)", roomSlug: "pb-b1" },
  { batchId: "SS-B1", courseCode: "SS", label: "SS - Batch 1 (5 Students)", roomSlug: "ss-b1" },
  { batchId: "SC-B1", courseCode: "SC", label: "SC - Batch 1 (5 Students)", roomSlug: "sc-b1" }
];

// Each batch holds up to 5 students
const STUDENT_ROSTER = [
  { id: "PE001", regNo: "1", name: "Student A1", batchId: "PE-B1", enrolledIds: ["PE001"] },
  { id: "PE002", regNo: "2", name: "Student A2", batchId: "PE-B1", enrolledIds: ["PE002"] },
  { id: "PE003", regNo: "3", name: "Student A3", batchId: "PE-B1", enrolledIds: ["PE003"] },
  { id: "PE004", regNo: "4", name: "Student A4", batchId: "PE-B1", enrolledIds: ["PE004"] },
  { id: "PE005", regNo: "5", name: "Student A5", batchId: "PE-B1", enrolledIds: ["PE005"] },
  { id: "PE006", regNo: "6", name: "Student B1", batchId: "PE-B2", enrolledIds: ["PE006"] },
  { id: "PE007", regNo: "7", name: "Student B2", batchId: "PE-B2", enrolledIds: ["PE007"] },
  { id: "PG001", regNo: "8", name: "Student C1", batchId: "PG-B1", enrolledIds: ["PG001"] },
  { id: "PB001", regNo: "9", name: "Student D1", batchId: "PB-B1", enrolledIds: ["PB001"] },
  { id: "SS001", regNo: "10", name: "Student E1", batchId: "SS-B1", enrolledIds: ["SS001"] },
  { id: "SC001", regNo: "11", name: "Student F1", batchId: "SC-B1", enrolledIds: ["SC001"] }
];

const LAB_LABELS = {
  python: "Python Compiler",
  scratch: "Scratch Simulator",
  iot: "IoT / Arduino Simulator",
  robotics: "Robotics Simulator"
};

const appState = {
  role: null,
  student: null,
  hostName: "Gemini",
  allowedCodes: [],
  activeCode: "PE",
  activeBatchId: "PE-B1",
  currentView: "dashboardView",
  viewHistory: [],
  splitOpen: false,
  selectedAssignment: null,
  peer: null,
  localStream: null,
  micEnabled: false,
  cameraEnabled: false,
  recordingActive: false,
  mediaRecorder: null,
  recordedChunks: [],
  recordingStartMs: null,
  recordingEndMs: null,
  hostLiveStartMs: null,
  inLiveClass: false,
  heartbeatTimer: null,
  spriteX: 60,
  uploadedImageDataUrl: ""
};

let pyodidePromise = null;

function getTodayDateStr() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date());
}

function formatIstTimeOnly(tsMs) {
  if (!tsMs) return "--";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(new Date(tsMs));
}

function getBatchMeta(batchId) {
  return BATCH_CATALOG.find((b) => b.batchId === batchId) || BATCH_CATALOG[0];
}

function inferBatchForCodeAndNumber(code, idStr) {
  const numMatch = String(idStr || "").match(/(\d+)$/);
  const num = numMatch ? parseInt(numMatch[1], 10) : 1;
  const batchNumber = Math.max(1, Math.ceil(num / 5));
  const candidateId = `${code}-B${batchNumber}`;
  return BATCH_CATALOG.find((b) => b.batchId === candidateId) || BATCH_CATALOG.find((b) => b.courseCode === code) || BATCH_CATALOG[0];
}

function getStoredSubmissions() {
  try {
    return JSON.parse(localStorage.getItem("skillconnect_submissions") || "[]");
  } catch (_) {
    return [];
  }
}

function saveStoredSubmissions(list) {
  localStorage.setItem("skillconnect_submissions", JSON.stringify(list));
}

function getStoredAttendance() {
  try {
    return JSON.parse(localStorage.getItem("skillconnect_attendance") || "[]");
  } catch (_) {
    return [];
  }
}

function saveStoredAttendance(list) {
  localStorage.setItem("skillconnect_attendance", JSON.stringify(list));
}

function getStoredRecordings() {
  try {
    return JSON.parse(localStorage.getItem("skillconnect_recordings") || "[]");
  } catch (_) {
    return [];
  }
}

function saveStoredRecordings(list) {
  localStorage.setItem("skillconnect_recordings", JSON.stringify(list));
}

function getBatchRecordingMeta(batchId) {
  try {
    const map = JSON.parse(localStorage.getItem("skillconnect_batch_rec_meta") || "{}");
    return map[batchId] || null;
  } catch (_) {
    return null;
  }
}

function saveBatchRecordingMeta(batchId, metaObj) {
  try {
    const map = JSON.parse(localStorage.getItem("skillconnect_batch_rec_meta") || "{}");
    map[batchId] = metaObj;
    localStorage.setItem("skillconnect_batch_rec_meta", JSON.stringify(map));
  } catch (_) {}
}

// Attendance tracking with Join Time, Leave Time, and ±10 min recording rule
function recordStudentJoinLive(student) {
  if (!student) return;
  const today = getTodayDateStr();
  const now = Date.now();
  const list = getStoredAttendance();
  const idx = list.findIndex((r) => r.studentId === student.regNo && r.date === today);

  if (idx >= 0) {
    if (!list[idx].joinMs) list[idx].joinMs = now;
    list[idx].lastPingMs = now;
    list[idx].leaveMs = null;
    list[idx].inLive = true;
  } else {
    list.unshift({
      studentId: student.regNo,
      studentName: student.studentName,
      batchId: student.batchId,
      date: today,
      joinMs: now,
      lastPingMs: now,
      leaveMs: null,
      accumulatedMs: 0,
      inLive: true,
      manualStatus: null
    });
  }
  saveStoredAttendance(list);
}

function pingStudentPresence(student) {
  if (!student || !appState.inLiveClass) return;
  const today = getTodayDateStr();
  const now = Date.now();
  const list = getStoredAttendance();
  const idx = list.findIndex((r) => r.studentId === student.regNo && r.date === today);
  if (idx >= 0 && list[idx].inLive) {
    const delta = Math.max(0, now - (list[idx].lastPingMs || now));
    list[idx].accumulatedMs = (list[idx].accumulatedMs || 0) + delta;
    list[idx].lastPingMs = now;
    saveStoredAttendance(list);
  }
}

function recordStudentLeaveLive(student) {
  if (!student) return;
  const today = getTodayDateStr();
  const now = Date.now();
  const list = getStoredAttendance();
  const idx = list.findIndex((r) => r.studentId === student.regNo && r.date === today);
  if (idx >= 0 && list[idx].inLive) {
    const delta = Math.max(0, now - (list[idx].lastPingMs || now));
    list[idx].accumulatedMs = (list[idx].accumulatedMs || 0) + delta;
    list[idx].lastPingMs = now;
    list[idx].leaveMs = now;
    list[idx].inLive = false;
    saveStoredAttendance(list);
  }
}

function ensureStudentLoginRow(student) {
  if (!student) return;
  const today = getTodayDateStr();
  const list = getStoredAttendance();
  const exists = list.some((r) => r.studentId === student.regNo && r.date === today);
  if (!exists) {
    list.unshift({
      studentId: student.regNo,
      studentName: student.studentName,
      batchId: student.batchId,
      date: today,
      joinMs: null,
      lastPingMs: null,
      leaveMs: null,
      accumulatedMs: 0,
      inLive: false,
      manualStatus: null
    });
    saveStoredAttendance(list);
  }
}

function evaluateAttendanceRow(row) {
  if (row.manualStatus === "P" || row.manualStatus === "Ab") {
    return { status: row.manualStatus, stayMins: Math.round((row.accumulatedMs || 0) / 60000), recMins: "--" };
  }
  if (!row.joinMs) {
    return { status: "Ab", stayMins: 0, recMins: "--" };
  }

  const now = Date.now();
  const liveExtra = row.inLive && row.lastPingMs ? Math.max(0, now - row.lastPingMs) : 0;
  const totalStayMs = (row.accumulatedMs || 0) + liveExtra;
  const stayMins = Math.round(totalStayMs / 60000);

  const recMeta = getBatchRecordingMeta(row.batchId);
  let benchmarkMs = 0;
  if (recMeta && recMeta.startMs) {
    const endPoint = recMeta.endMs || now;
    benchmarkMs = Math.max(0, endPoint - recMeta.startMs);
  } else if (appState.hostLiveStartMs) {
    benchmarkMs = Math.max(0, now - appState.hostLiveStartMs);
  }

  const recMins = benchmarkMs > 0 ? Math.round(benchmarkMs / 60000) : stayMins;

  if (row.inLive) {
    return { status: "In Class", stayMins, recMins };
  }

  // ±10 minutes buffer against recorded session duration
  const graceMs = 10 * 60 * 1000;
  const requiredStayMs = Math.max(0, benchmarkMs - graceMs);
  const isPresent = totalStayMs >= requiredStayMs;

  return {
    status: isPresent ? "P" : "Ab",
    stayMins,
    recMins
  };
}

window.toggleAttendanceStatus = function (studentId, dateStr) {
  if (appState.role !== "host") return;
  const updated = getStoredAttendance().map((row) => {
    if (row.studentId === studentId && row.date === dateStr) {
      const currentEval = evaluateAttendanceRow(row).status;
      const nextStatus = currentEval === "P" ? "Ab" : "P";
      return { ...row, manualStatus: nextStatus };
    }
    return row;
  });
  saveStoredAttendance(updated);
  renderAttendanceSheet();
};

function renderAttendanceSheet() {
  const tbody = document.getElementById("attendanceTableBody");
  const dateBadge = document.getElementById("attendanceDateBadge");
  const today = getTodayDateStr();

  if (dateBadge) dateBadge.textContent = `📅 ${today}`;
  if (!tbody) return;

  const list = getStoredAttendance();
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="7">No student attendance records yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = list
    .map((r) => {
      const evaluated = evaluateAttendanceRow(r);
      const cls =
        evaluated.status === "Ab"
          ? "att-ab"
          : evaluated.status === "In Class"
          ? "att-live"
          : "att-p";
      const leaveDisplay = r.inLive ? "In Live Class" : formatIstTimeOnly(r.leaveMs);

      return `
        <tr>
          <td>${r.studentId}</td>
          <td>${r.studentName}</td>
          <td>${r.batchId || "--"}</td>
          <td>${formatIstTimeOnly(r.joinMs)}</td>
          <td>${leaveDisplay}</td>
          <td>${evaluated.stayMins}m / ${evaluated.recMins}m</td>
          <td class="${cls}" style="cursor:pointer;" title="Click to manually toggle P / Ab" onclick="toggleAttendanceStatus('${r.studentId}', '${r.date}')">${evaluated.status}</td>
        </tr>
      `;
    })
    .join("");
}

function showMainView(viewId, pushHistory = true) {
  if (pushHistory && appState.currentView && appState.currentView !== viewId) {
    appState.viewHistory.push(appState.currentView);
  }
  appState.currentView = viewId;

  document.querySelectorAll(".page-view").forEach((v) => {
    v.style.display = v.id === viewId ? "block" : "none";
  });
  document.querySelectorAll("#publicNavMenu .nav-link-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewId);
  });
}

function handleGlobalBack() {
  if (appState.viewHistory.length > 0) {
    const prev = appState.viewHistory.pop();
    if (prev === "workspaceView" && !appState.role) {
      showMainView("dashboardView", false);
      return;
    }
    showMainView(prev, false);
    return;
  }
  if (appState.role) {
    handleExitPortal();
  } else {
    showMainView("dashboardView", false);
  }
}

function switchLoginRoleTab(role) {
  const isStudent = role === "student";
  document.getElementById("chooseStudentBtn")?.classList.toggle("active", isStudent);
  document.getElementById("chooseHostBtn")?.classList.toggle("active", !isStudent);
  const sPanel = document.getElementById("studentLoginPanel");
  const hPanel = document.getElementById("hostLoginPanel");
  if (sPanel) sPanel.style.display = isStudent ? "block" : "none";
  if (hPanel) hPanel.style.display = isStudent ? "none" : "block";
  const msg = document.getElementById("loginStatusMsg");
  if (msg) msg.textContent = "";
}

function extractCourseCode(idStr) {
  const clean = String(idStr || "").trim().toUpperCase();
  const prefix = clean.slice(0, 2);
  return COURSE_CATALOG[prefix] ? prefix : null;
}

function resolveStudentFromInput(rawInput) {
  const cleaned = String(rawInput || "").trim().toUpperCase();
  if (!cleaned) return null;

  const parts = cleaned.split(",").map((s) => s.trim()).filter(Boolean);
  const firstToken = parts[0];

  const matchedRoster = STUDENT_ROSTER.find(
    (s) =>
      s.id === firstToken ||
      s.regNo === firstToken ||
      s.enrolledIds.some((eid) => parts.includes(eid))
  );

  if (matchedRoster) {
    const mergedIds = [...new Set([...matchedRoster.enrolledIds, ...parts])];
    return {
      studentName: matchedRoster.name,
      regNo: matchedRoster.regNo,
      batchId: matchedRoster.batchId,
      allIds: mergedIds
    };
  }

  const parsedCode = extractCourseCode(firstToken);
  if (parsedCode) {
    const inferredBatch = inferBatchForCodeAndNumber(parsedCode, firstToken);
    return {
      studentName: "Student",
      regNo: firstToken,
      batchId: inferredBatch.batchId,
      allIds: parts
    };
  }

  return null;
}

function handleStudentLogin() {
  const rawId = (document.getElementById("studentCourseIdInput")?.value || "").trim().toUpperCase();
  const msgEl = document.getElementById("loginStatusMsg");

  if (!rawId) {
    if (msgEl) {
      msgEl.style.color = "#b91c1c";
      msgEl.textContent = "Please enter your Enrolled Course ID or Register Number.";
    }
    return;
  }

  const verified = resolveStudentFromInput(rawId);
  if (!verified) {
    if (msgEl) {
      msgEl.style.color = "#b91c1c";
      msgEl.textContent = `ID "${rawId}" not recognized.`;
    }
    return;
  }

  const firstId = verified.allIds[0] || rawId;
  const allowedCodes = [...new Set(verified.allIds.map(extractCourseCode).filter(Boolean))];
  const initialCode = extractCourseCode(firstId) || allowedCodes[0] || "PE";

  appState.role = "student";
  appState.student = verified;
  appState.allowedCodes = allowedCodes.length ? allowedCodes : ["PE"];
  appState.activeBatchId = verified.batchId || inferBatchForCodeAndNumber(initialCode, firstId).batchId;

  ensureStudentLoginRow(appState.student);
  enterWorkspace(initialCode, appState.activeBatchId);
}

function handleHostLogin() {
  const enteredName = (document.getElementById("hostNameInput")?.value || "").trim() || "Gemini";
  const pass = (document.getElementById("hostPasscodeInput")?.value || "").trim();
  const msgEl = document.getElementById("loginStatusMsg");

  if (pass !== HOST_PASSCODE) {
    if (msgEl) {
      msgEl.style.color = "#b91c1c";
      msgEl.textContent = "Invalid Host Passcode.";
    }
    return;
  }

  appState.role = "host";
  appState.hostName = enteredName;
  appState.student = null;
  appState.allowedCodes = Object.keys(COURSE_CATALOG);
  appState.activeBatchId = "PE-B1";
  enterWorkspace("PE", "PE-B1");
}

function handleExitPortal() {
  if (appState.role === "student" && appState.student && appState.inLiveClass) {
    recordStudentLeaveLive(appState.student);
  }
  appState.inLiveClass = false;
  if (appState.heartbeatTimer) {
    clearInterval(appState.heartbeatTimer);
    appState.heartbeatTimer = null;
  }

  appState.role = null;
  appState.student = null;
  appState.allowedCodes = [];
  closeLiveLabSplit();

  if (appState.localStream) {
    appState.localStream.getTracks().forEach((t) => t.stop());
    appState.localStream = null;
  }
  if (appState.peer) {
    appState.peer.destroy();
    appState.peer = null;
  }

  document.getElementById("publicNavMenu").style.display = "flex";
  document.getElementById("topLoginBtn").style.display = "inline-block";
  document.getElementById("exitPortalBtn").style.display = "none";
  document.getElementById("portalStatusPill").textContent = "🔒 Private Access Portal";
  document.getElementById("hostNameInput").value = "";
  document.getElementById("hostPasscodeInput").value = "";
  document.getElementById("studentCourseIdInput").value = "";

  switchLoginRoleTab("host");
  showMainView("loginView");
}

function isLabAllowedForUser(labType) {
  if (appState.role === "host") return true;
  const enrolledLabs = new Set(appState.allowedCodes.map((c) => COURSE_CATALOG[c]?.labType));
  return enrolledLabs.has(labType);
}

function updateRecordingReminderBanner() {
  const banner = document.getElementById("hostRecordingReminder");
  const textEl = document.getElementById("recordingReminderText");
  const btnEl = document.getElementById("bannerStartRecBtn");
  if (!banner) return;

  if (appState.role !== "host") {
    banner.style.display = "none";
    return;
  }

  banner.style.display = "flex";
  if (appState.recordingActive) {
    banner.classList.add("recording-on");
    textEl.textContent = "● Recording is active (720p compact stream). Click 'End Live Class' when finished.";
    btnEl.style.display = "none";
  } else {
    banner.classList.remove("recording-on");
    textEl.textContent = "⚠️ Reminder: Recording has not started yet. Click 'Start Recording Now' before beginning the class.";
    btnEl.style.display = "inline-block";
  }
}

function enterWorkspace(initialCode, initialBatchId) {
  showMainView("workspaceView");

  const pubNav = document.getElementById("publicNavMenu");
  const topLogin = document.getElementById("topLoginBtn");
  const exitBtn = document.getElementById("exitPortalBtn");
  if (pubNav) pubNav.style.display = "none";
  if (topLogin) topLogin.style.display = "none";
  if (exitBtn) exitBtn.style.display = "inline-block";

  const studentChip = document.getElementById("studentProfileChip");
  const statusPill = document.getElementById("portalStatusPill");
  const subBox = document.getElementById("studentSubmissionBox");
  const isHost = appState.role === "host";

  const firstTabBtn = document.getElementById("firstCourseTabBtn");
  if (firstTabBtn) {
    firstTabBtn.textContent = isHost ? "Courses" : "Enrolled Courses";
  }

  const liveLbl = document.getElementById("liveCourseSelectLabel");
  if (liveLbl) liveLbl.textContent = isHost ? "Course & Batch:" : "Enrolled Course:";

  document.querySelectorAll(".host-only-tab").forEach((btn) => {
    btn.style.display = isHost ? "inline-block" : "none";
  });

  document.querySelectorAll(".host-only-ctrl").forEach((btn) => {
    btn.style.display = isHost ? "inline-block" : "none";
  });

  closeLiveLabSplit();
  closeExpandedAssignment();

  if (!isHost && appState.student) {
    if (studentChip) {
      studentChip.style.display = "inline-flex";
      studentChip.textContent = `👤 ${appState.student.studentName} (${appState.student.allIds.join(", ")})`;
    }
    if (statusPill) statusPill.textContent = `🎓 Student • ${appState.student.regNo}`;
    if (subBox) subBox.style.display = "block";
    document.getElementById("wsCoursesHeading").textContent = "Your Enrolled Courses";
    document.getElementById("wsCoursesSub").textContent =
      `Enrolled IDs: ${appState.student.allIds.join(", ")} — only your enrolled courses are shown.`;
  } else {
    if (studentChip) studentChip.style.display = "none";
    if (statusPill) statusPill.textContent = `👑 ${appState.hostName} • Host Mode`;
    if (subBox) subBox.style.display = "none";
    document.getElementById("wsCoursesHeading").textContent = "All Courses & 5-Student Batches (Host View)";
    document.getElementById("wsCoursesSub").textContent = "Each batch runs in an isolated classroom so concurrent sessions never merge.";
  }

  populateDropdowns(initialCode, initialBatchId);
  renderEnrolledCourseCards();
  updateLiveRoomDisplay(initialCode, initialBatchId);
  updateRecordingReminderBanner();
  renderAssignmentsForCourse(initialCode);
  renderBesideAssignmentLab(COURSE_CATALOG[initialCode]?.labType || "python");
  switchMainLab(COURSE_CATALOG[initialCode]?.labType || "python");
  renderAttendanceSheet();
  renderRecordingsTable();
  renderSubmissionsTable();

  activateWorkspaceTab("enrolledCoursesTab");
}

function switchMainLab(mode) {
  const labDropdown = document.getElementById("labModeDropdown");
  if (labDropdown && labDropdown.value !== mode) {
    labDropdown.value = mode;
  }

  document.getElementById("labAccessHeading").textContent =
    appState.role === "host" ? `Course Lab — ${LAB_LABELS[mode] || mode}` : `Course Lab`;

  const allowed = isLabAllowedForUser(mode);
  const noAccessEl = document.getElementById("labNoAccessBox");
  const pyBox = document.getElementById("mainPythonLab");
  const scBox = document.getElementById("mainScratchLab");
  const extraBox = document.getElementById("hostExtraLabNote");

  pyBox.style.display = "none";
  scBox.style.display = "none";
  extraBox.style.display = "none";

  if (!allowed) {
    noAccessEl.style.display = "block";
    return;
  }
  noAccessEl.style.display = "none";

  if (mode === "python") {
    pyBox.style.display = "block";
  } else if (mode === "scratch") {
    scBox.style.display = "block";
    drawCanvasSprite("scratchCanvas");
  } else {
    extraBox.style.display = "block";
    document.getElementById("extraLabTitle").textContent = LAB_LABELS[mode];
    document.getElementById("extraLabDesc").textContent = `${LAB_LABELS[mode]} workspace active.`;
  }
}

function populateDropdowns(selectedCode, selectedBatchId) {
  const liveCourseSel = document.getElementById("liveCourseDropdown");
  const assignCourseSel = document.getElementById("assignmentCourseDropdown");

  const active = appState.allowedCodes.includes(selectedCode) ? selectedCode : appState.allowedCodes[0];

  if (liveCourseSel) {
    if (appState.role === "host") {
      liveCourseSel.innerHTML = BATCH_CATALOG.map(
        (b) => `<option value="${b.batchId}">${b.label}</option>`
      ).join("");
      liveCourseSel.value = selectedBatchId || appState.activeBatchId || "PE-B1";
    } else {
      // Student sees only their course names (no batch labels)
      liveCourseSel.innerHTML = appState.allowedCodes
        .map((c) => `<option value="${c}">${COURSE_CATALOG[c].name}</option>`)
        .join("");
      liveCourseSel.value = active;
    }
  }

  if (assignCourseSel) {
    assignCourseSel.innerHTML = Object.keys(COURSE_CATALOG)
      .map((c) => `<option value="${c}">${COURSE_CATALOG[c].name}</option>`)
      .join("");
    assignCourseSel.value = active;
  }

  const liveLabSel = document.getElementById("liveLabDropdown");
  if (liveLabSel && COURSE_CATALOG[active]) {
    liveLabSel.value = COURSE_CATALOG[active].labType;
  }
}

function renderEnrolledCourseCards() {
  const container = document.getElementById("enrolledCourseCards");
  if (!container) return;

  if (appState.role === "host") {
    container.innerHTML = BATCH_CATALOG.map((b) => {
      const meta = COURSE_CATALOG[b.courseCode];
      return `
        <div class="card">
          <span class="card-badge">${b.batchId} • Max 5 Students</span>
          <h3>${meta.name}</h3>
          <p><strong>Batch:</strong> ${b.label}</p>
          <p><strong>Course Lab:</strong> ${LAB_LABELS[meta.labType]}</p>
          <button type="button" class="ctrl-btn" onclick="goToBatchLive('${b.batchId}')">Open Batch Live Class →</button>
        </div>
      `;
    }).join("");
    return;
  }

  // Student view: clean course cards without batch clutter
  container.innerHTML = appState.allowedCodes
    .map((code) => {
      const meta = COURSE_CATALOG[code];
      const matchedIds =
        appState.student
          ? appState.student.allIds.filter((id) => extractCourseCode(id) === code).join(", ")
          : meta.code;

      return `
        <div class="card">
          <span class="card-badge">${meta.code}</span>
          <h3>${meta.name}</h3>
          <p><strong>Enrolled ID:</strong> ${matchedIds || meta.code}</p>
          <p><strong>Course Lab:</strong> ${LAB_LABELS[meta.labType]}</p>
          <button type="button" class="ctrl-btn" onclick="goToCourseLive('${code}')">Open Live Class →</button>
        </div>
      `;
    })
    .join("");
}

window.goToBatchLive = function (batchId) {
  const bMeta = getBatchMeta(batchId);
  populateDropdowns(bMeta.courseCode, bMeta.batchId);
  activateWorkspaceTab("liveClassTab");
  openSelectedCourseLiveClass();
};

window.goToCourseLive = function (code) {
  populateDropdowns(code, appState.activeBatchId);
  activateWorkspaceTab("liveClassTab");
  openSelectedCourseLiveClass();
};

function updateLiveRoomDisplay(code, batchId) {
  const cleanCode = COURSE_CATALOG[code] ? code : appState.allowedCodes[0] || "PE";
  const meta = COURSE_CATALOG[cleanCode];
  const resolvedBatch =
    appState.role === "host"
      ? getBatchMeta(batchId || appState.activeBatchId)
      : getBatchMeta(appState.student?.batchId || inferBatchForCodeAndNumber(cleanCode, appState.student?.regNo));

  appState.activeCode = cleanCode;
  appState.activeBatchId = resolvedBatch.batchId;

  const liveLabSel = document.getElementById("liveLabDropdown");
  if (liveLabSel) liveLabSel.value = meta.labType;

  const avatarEl = document.getElementById("stageAvatar");
  const instEl = document.getElementById("stageInstructorName");
  const hintEl = document.getElementById("stageHintText");

  if (appState.role === "host") {
    document.getElementById("liveRoomTitle").textContent = `Active Classroom: ${resolvedBatch.label}`;
    document.getElementById("activeCourseLinkBadge").textContent = `Isolated Room: ${resolvedBatch.roomSlug}`;
    document.getElementById("spotlightBadge").textContent = `● HOST SPOTLIGHT • ${resolvedBatch.batchId}`;
    document.getElementById("liveCourseCodeTag").textContent = resolvedBatch.batchId;
    avatarEl.textContent = appState.hostName.charAt(0).toUpperCase() || "G";
    instEl.textContent = `${appState.hostName} • ${resolvedBatch.label}`;
    hintEl.textContent = `Isolated room for ${resolvedBatch.label}. Other batches will not merge here.`;
  } else {
    document.getElementById("liveRoomTitle").textContent = `Active Classroom: ${meta.name}`;
    document.getElementById("activeCourseLinkBadge").textContent = `Status: Connected to ${meta.name}`;
    document.getElementById("spotlightBadge").textContent = `● LIVE CLASS • ${meta.name}`;
    document.getElementById("liveCourseCodeTag").textContent = meta.code;
    avatarEl.textContent = meta.code;
    instEl.textContent = `${meta.name} Live Classroom`;
    hintEl.textContent = `Joined ${meta.name}. Click "Lab" to open lab beside live class.`;
  }
}

function openSelectedCourseLiveClass() {
  const selVal = document.getElementById("liveCourseDropdown")?.value;

  if (appState.role === "host") {
    const bMeta = getBatchMeta(selVal || appState.activeBatchId);
    appState.hostLiveStartMs = Date.now();
    updateLiveRoomDisplay(bMeta.courseCode, bMeta.batchId);
    updateRecordingReminderBanner();
  } else {
    const courseCode = selVal || appState.allowedCodes[0] || "PE";
    const matchedId = appState.student?.allIds.find((id) => extractCourseCode(id) === courseCode) || appState.student?.regNo;
    const studentBatch = inferBatchForCodeAndNumber(courseCode, matchedId);
    if (appState.student) appState.student.batchId = studentBatch.batchId;

    updateLiveRoomDisplay(courseCode, studentBatch.batchId);

    if (appState.student) {
      appState.inLiveClass = true;
      recordStudentJoinLive(appState.student);
      if (appState.heartbeatTimer) clearInterval(appState.heartbeatTimer);
      appState.heartbeatTimer = setInterval(() => pingStudentPresence(appState.student), 30000);
      connectStudentPeer(studentBatch.roomSlug);
    }
  }

  if (appState.splitOpen) {
    openLiveLabSplit(document.getElementById("liveLabDropdown")?.value || COURSE_CATALOG[appState.activeCode]?.labType || "python");
  }
}

function openLiveLabSplit(labType) {
  const selectedLab = labType || document.getElementById("liveLabDropdown")?.value || "python";
  appState.splitOpen = true;

  document.getElementById("liveStageContainer").classList.add("split-active");
  document.getElementById("liveSplitLabPane").style.display = "block";
  document.getElementById("liveLabBtn").classList.add("active-btn");

  document.getElementById("splitLabTitle").textContent = `Live Lab — ${LAB_LABELS[selectedLab] || "Lab"} (60%)`;

  const noAccess = document.getElementById("splitNoAccessBox");
  const pyArea = document.getElementById("splitPythonArea");
  const scArea = document.getElementById("splitScratchArea");
  const exArea = document.getElementById("splitExtraArea");

  pyArea.style.display = "none";
  scArea.style.display = "none";
  exArea.style.display = "none";

  if (!isLabAllowedForUser(selectedLab)) {
    noAccess.style.display = "block";
    return;
  }
  noAccess.style.display = "none";

  if (selectedLab === "python") {
    pyArea.style.display = "block";
  } else if (selectedLab === "scratch") {
    scArea.style.display = "block";
    drawCanvasSprite("splitScratchCanvas");
  } else {
    exArea.style.display = "block";
    document.getElementById("splitExtraTitle").textContent = LAB_LABELS[selectedLab];
    document.getElementById("splitExtraDesc").textContent = `${LAB_LABELS[selectedLab]} active.`;
  }
}

function closeLiveLabSplit() {
  appState.splitOpen = false;
  document.getElementById("liveStageContainer")?.classList.remove("split-active");
  const pane = document.getElementById("liveSplitLabPane");
  if (pane) pane.style.display = "none";
  document.getElementById("liveLabBtn")?.classList.remove("active-btn");
}

function renderAssignmentsForCourse(code) {
  const clean = COURSE_CATALOG[code] ? code : appState.allowedCodes[0] || "PE";
  const meta = COURSE_CATALOG[clean] || COURSE_CATALOG.PE;

  closeExpandedAssignment();

  const isCourseAllowed = appState.role === "host" || appState.allowedCodes.includes(clean);
  const noAccessBox = document.getElementById("assignmentNoAccessBox");
  const allowedArea = document.getElementById("assignmentAllowedArea");

  if (!isCourseAllowed) {
    if (noAccessBox) noAccessBox.style.display = "block";
    if (allowedArea) allowedArea.style.display = "none";
    renderBesideAssignmentLab(meta.labType);
    return;
  }

  if (noAccessBox) noAccessBox.style.display = "none";
  if (allowedArea) allowedArea.style.display = "block";
  renderBesideAssignmentLab(meta.labType);

  const hintEl = document.getElementById("assignmentSelectHint");
  if (hintEl) {
    hintEl.innerHTML = `<strong>${meta.name}</strong> — Click an assignment below to open full details:`;
  }

  const listContainer = document.getElementById("assignmentButtonsList");
  if (!listContainer) return;

  listContainer.innerHTML = meta.assignments
    .map(
      (a, idx) => `
      <button type="button" class="assign-item-pill" onclick="openSingleAssignment('${clean}', ${idx})">
        <span>📝 ${a.label}</span>
        <span>Open →</span>
      </button>
    `
    )
    .join("");
}

window.openSingleAssignment = function (courseCode, assignIndex) {
  const meta = COURSE_CATALOG[courseCode] || COURSE_CATALOG.PE;
  const assignObj = meta.assignments[assignIndex];
  if (!assignObj) return;

  appState.selectedAssignment = {
    courseCode: meta.code,
    courseName: meta.name,
    label: assignObj.label,
    question: assignObj.question
  };

  document.getElementById("expandedAssignTitle").textContent = `${meta.name} — ${assignObj.label}`;
  document.getElementById("expandedAssignQuestion").textContent = assignObj.question;
  document.getElementById("expandedAssignmentDetailCard").style.display = "block";
};

function closeExpandedAssignment() {
  appState.selectedAssignment = null;
  const card = document.getElementById("expandedAssignmentDetailCard");
  if (card) card.style.display = "none";
}

function renderBesideAssignmentLab(labMode) {
  const besideSel = document.getElementById("besideLabDropdown");
  const activeCourse = document.getElementById("assignmentCourseDropdown")?.value || appState.allowedCodes[0] || "PE";
  const fallbackLab = COURSE_CATALOG[activeCourse]?.labType || "python";
  const selectedLab = labMode || besideSel?.value || fallbackLab;

  if (besideSel && besideSel.value !== selectedLab) {
    besideSel.value = selectedLab;
  }

  const noAccess = document.getElementById("besideNoAccessBox");
  const pyBox = document.getElementById("besidePythonLab");
  const scBox = document.getElementById("besideScratchLab");
  const exBox = document.getElementById("besideExtraLab");

  pyBox.style.display = "none";
  scBox.style.display = "none";
  exBox.style.display = "none";

  if (!isLabAllowedForUser(selectedLab)) {
    noAccess.style.display = "block";
    return;
  }
  noAccess.style.display = "none";

  if (selectedLab === "scratch") {
    scBox.style.display = "block";
    drawCanvasSprite("besideScratchCanvas");
  } else if (selectedLab === "python") {
    pyBox.style.display = "block";
  } else {
    exBox.style.display = "block";
    document.getElementById("besideExtraTitle").textContent = LAB_LABELS[selectedLab] || "Simulator";
    document.getElementById("besideExtraDesc").textContent = `${LAB_LABELS[selectedLab] || "Simulator"} active.`;
  }
}

function handleNotebookPhotoChange(e) {
  const file = e.target.files?.[0];
  const preview = document.getElementById("notebookPhotoPreview");
  if (!file) {
    appState.uploadedImageDataUrl = "";
    if (preview) preview.style.display = "none";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    appState.uploadedImageDataUrl = String(reader.result || "");
    if (preview) {
      preview.src = appState.uploadedImageDataUrl;
      preview.style.display = "block";
    }
  };
  reader.readAsDataURL(file);
}

function handleAssignmentSubmit() {
  const msgEl = document.getElementById("assignmentSubmitMsg");
  if (appState.role !== "student" || !appState.student) {
    msgEl.style.color = "#b91c1c";
    msgEl.textContent = "Login as a Student to submit assignments.";
    return;
  }
  if (!appState.selectedAssignment) {
    msgEl.style.color = "#b91c1c";
    msgEl.textContent = "Please click Assignment 1 or 2 first.";
    return;
  }

  const notesText = (document.getElementById("assignmentNotesInput")?.value || "").trim();
  if (!appState.uploadedImageDataUrl && !notesText) {
    msgEl.style.color = "#b91c1c";
    msgEl.textContent = "Please upload a notebook photo or write answer notes.";
    return;
  }

  const submissions = getStoredSubmissions();
  submissions.unshift({
    id: Date.now(),
    studentName: appState.student.studentName,
    regNo: appState.student.regNo,
    courseCode: appState.selectedAssignment.courseCode,
    courseName: appState.selectedAssignment.courseName,
    task: `${appState.selectedAssignment.label}: ${appState.selectedAssignment.question}`,
    notes: notesText || "Notebook photo attached",
    imageDataUrl: appState.uploadedImageDataUrl,
    hostResponse: "Pending Host Review",
    submittedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  });

  saveStoredSubmissions(submissions);

  document.getElementById("assignmentNotesInput").value = "";
  document.getElementById("notebookPhotoInput").value = "";
  document.getElementById("notebookPhotoPreview").style.display = "none";
  appState.uploadedImageDataUrl = "";

  msgEl.style.color = "#15803d";
  msgEl.textContent = "Submitted! Sent to Host.";
  renderSubmissionsTable();
}

window.updateHostResponse = function (submissionId) {
  if (appState.role !== "host") return;
  const inputEl = document.getElementById(`resp-input-${submissionId}`);
  const replyText = (inputEl?.value || "").trim();
  if (!replyText) return;

  const list = getStoredSubmissions().map((item) =>
    item.id === submissionId ? { ...item, hostResponse: replyText } : item
  );
  saveStoredSubmissions(list);
  renderSubmissionsTable();
};

function renderSubmissionsTable() {
  const tbody = document.getElementById("submissionsTableBody");
  if (!tbody) return;

  const all = getStoredSubmissions();
  const visible =
    appState.role === "student" && appState.student
      ? all.filter((s) => s.regNo === appState.student.regNo || s.studentName === appState.student.studentName)
      : all;

  if (!visible.length) {
    tbody.innerHTML = `<tr><td colspan="5">No assignment submissions yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = visible
    .map((s) => {
      const imgHtml = s.imageDataUrl
        ? `<div><img src="${s.imageDataUrl}" alt="Notebook" style="max-width:110px; max-height:80px; border-radius:4px; margin-top:4px;" /></div>`
        : "";

      const hostCell =
        appState.role === "host"
          ? `
            <div><strong>${s.hostResponse}</strong></div>
            <div style="display:flex; gap:6px; margin-top:6px;">
              <input type="text" id="resp-input-${s.id}" placeholder="Write response..." style="padding:5px 8px; border:1px solid #cbd5e1; border-radius:4px; font-size:12px;" />
              <button type="button" class="ctrl-btn" onclick="updateHostResponse(${s.id})">Update</button>
            </div>
          `
          : `<span>${s.hostResponse}</span>`;

      return `
        <tr>
          <td><strong>${s.studentName}</strong><br><small>${s.submittedAt}</small></td>
          <td>${s.courseName} (${s.courseCode})</td>
          <td>${s.task}</td>
          <td>${s.notes}${imgHtml}</td>
          <td>${hostCell}</td>
        </tr>
      `;
    })
    .join("");
}

// Compact 720p Browser Recording (Auto-save to Drive deferred; downloads locally when stopped)
function startCompactSessionRecording() {
  if (appState.role !== "host" || appState.recordingActive) return;

  appState.recordingActive = true;
  appState.recordingStartMs = Date.now();
  appState.recordingEndMs = null;
  appState.recordedChunks = [];

  saveBatchRecordingMeta(appState.activeBatchId, {
    startMs: appState.recordingStartMs,
    endMs: null
  });

  const recBtn = document.getElementById("recordSessionBtn");
  if (recBtn) {
    recBtn.textContent = "■ Recording...";
    recBtn.classList.add("active-btn");
  }
  updateRecordingReminderBanner();

  if (appState.localStream && typeof MediaRecorder !== "undefined") {
    try {
      const options = MediaRecorder.isTypeSupported("video/webm;codecs=vp8,opus")
        ? { mimeType: "video/webm;codecs=vp8,opus", videoBitsPerSecond: 1000000 }
        : { videoBitsPerSecond: 1000000 };

      const recorder = new MediaRecorder(appState.localStream, options);
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) appState.recordedChunks.push(e.data);
      };
      recorder.start(3000);
      appState.mediaRecorder = recorder;
    } catch (_) {
      appState.mediaRecorder = null;
    }
  }
}

async function finalizeRecordingLocal(batchMeta, linkName) {
  appState.recordingEndMs = Date.now();
  saveBatchRecordingMeta(batchMeta.batchId, {
    startMs: appState.recordingStartMs || appState.hostLiveStartMs || appState.recordingEndMs,
    endMs: appState.recordingEndMs
  });

  const statusMsg = document.getElementById("liveUploadStatusMsg");

  if (appState.mediaRecorder && appState.mediaRecorder.state !== "inactive") {
    await new Promise((resolve) => {
      appState.mediaRecorder.onstop = resolve;
      appState.mediaRecorder.stop();
    });
  }

  const blob =
    appState.recordedChunks.length > 0
      ? new Blob(appState.recordedChunks, { type: "video/webm" })
      : null;

  appState.recordedChunks = [];
  appState.mediaRecorder = null;

  if (blob) {
    const tempUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = tempUrl;
    a.download = `${linkName.replace(/[^a-zA-Z0-9_-]/g, "_")}.webm`;
    a.click();
    if (statusMsg) statusMsg.textContent = "Recording downloaded locally (Drive auto-save will be added later).";
  }

  return `https://drive.google.com/drive/folders/SkillConnect-${batchMeta.batchId}-${Date.now()}`;
}

function addOrSaveRecordingLink({ linkName, driveUrl, days }) {
  const cleanName = String(linkName || "").trim();
  const cleanUrl = String(driveUrl || "").trim();
  const activeDays = Math.max(1, parseInt(days, 10) || 1);
  if (!cleanName || !cleanUrl) return;

  const now = Date.now();
  const expiresAt = now + activeDays * 24 * 60 * 60 * 1000;

  const list = getStoredRecordings();
  list.unshift({
    id: now,
    linkName: cleanName,
    driveUrl: cleanUrl,
    activeDays,
    createdAt: now,
    expiresAt
  });
  saveStoredRecordings(list);
  renderRecordingsTable();
}

window.updateRecordingDays = function (recId) {
  if (appState.role !== "host") return;
  const input = document.getElementById(`days-edit-${recId}`);
  const newDays = Math.max(1, parseInt(input?.value, 10) || 1);

  const updated = getStoredRecordings().map((item) => {
    if (item.id === recId) {
      const base = item.createdAt || Date.now();
      return {
        ...item,
        activeDays: newDays,
        expiresAt: base + newDays * 24 * 60 * 60 * 1000
      };
    }
    return item;
  });
  saveStoredRecordings(updated);
  renderRecordingsTable();
};

function renderRecordingsTable() {
  const tbody = document.getElementById("recordingsTableBody");
  if (!tbody) return;
  const list = getStoredRecordings();

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="4">No recorded class links yet. End a live class or activate a link above.</td></tr>`;
    return;
  }

  const now = Date.now();
  tbody.innerHTML = list
    .map((r) => {
      const isActive = now <= r.expiresAt;
      const expiryDate = new Date(r.expiresAt).toLocaleDateString("en-GB", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric"
      });

      return `
        <tr>
          <td><strong>${r.linkName}</strong></td>
          <td>
            ${
              isActive
                ? `<a href="${r.driveUrl}" target="_blank" rel="noopener noreferrer" style="color:#0b4a8b; font-weight:600;">▶ Open Recorded Session</a>`
                : `<span style="color:#94a3b8;">Link Expired</span>`
            }
          </td>
          <td>
            <div style="display:flex; align-items:center; gap:6px;">
              <input type="number" id="days-edit-${r.id}" min="1" max="365" value="${r.activeDays}" style="width:72px; padding:5px 8px; border:1px solid #cbd5e1; border-radius:4px;" />
              <button type="button" class="ctrl-btn" onclick="updateRecordingDays(${r.id})">Change Days</button>
            </div>
            <small style="color:#64748b;">Valid till: ${expiryDate}</small>
          </td>
          <td>
            <span style="font-weight:700; color:${isActive ? "#15803d" : "#dc2626"};">
              ${isActive ? "Active" : "Expired"}
            </span>
          </td>
        </tr>
      `;
    })
    .join("");
}

function activateWorkspaceTab(tabId) {
  if (appState.role === "student" && appState.inLiveClass && tabId !== "liveClassTab") {
    recordStudentLeaveLive(appState.student);
    appState.inLiveClass = false;
  }

  document.querySelectorAll("#workspaceTabs .ws-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.wstab === tabId);
  });
  document.querySelectorAll(".ws-panel").forEach((panel) => {
    panel.style.display = panel.id === tabId ? "block" : "none";
  });

  if (tabId === "liveClassTab") {
    updateRecordingReminderBanner();
  }
  if (tabId === "assignmentsTab") {
    const curAssignCourse = document.getElementById("assignmentCourseDropdown")?.value || appState.allowedCodes[0];
    renderAssignmentsForCourse(curAssignCourse);
    renderSubmissionsTable();
  }
  if (tabId === "labTab") {
    const curLabMode = document.getElementById("labModeDropdown")?.value || "python";
    switchMainLab(curLabMode);
  }
  if (tabId === "attendanceTab") {
    renderAttendanceSheet();
  }
  if (tabId === "recordingTab") {
    renderRecordingsTable();
  }
}

function getPeerRoomId(roomSlug) {
  return `skillconnect-${String(roomSlug || "pe-b1").toLowerCase()}-host`;
}

function attachHostStream(stream, isScreen = false) {
  appState.localStream = stream;
  const v = document.getElementById("hostLiveVideo");
  const ph = document.getElementById("stagePlaceholder");
  v.srcObject = stream;
  v.muted = true;
  v.style.display = "block";
  v.play().catch(() => {});
  ph.style.display = "none";

  const bMeta = getBatchMeta(appState.activeBatchId);

  if (typeof Peer !== "undefined") {
    if (appState.peer) appState.peer.destroy();
    const peer = new Peer(getPeerRoomId(bMeta.roomSlug));
    appState.peer = peer;
    peer.on("call", (call) => call.answer(stream));
  }

  document.getElementById("spotlightBadge").textContent =
    `● ${isScreen ? "SCREEN SHARE" : "HOST SPOTLIGHT"} • ${bMeta.batchId}`;
}

function connectStudentPeer(roomSlug) {
  if (typeof Peer === "undefined") return;
  if (appState.peer) appState.peer.destroy();
  const peer = new Peer();
  appState.peer = peer;

  peer.on("open", () => {
    const call = peer.call(getPeerRoomId(roomSlug), new MediaStream());
    call.on("stream", (remoteStream) => {
      const sv = document.getElementById("studentLiveVideo");
      const ph = document.getElementById("stagePlaceholder");
      sv.srcObject = remoteStream;
      sv.style.display = "block";
      sv.play().catch(() => {});
      ph.style.display = "none";
    });
  });
}

function setMediaButtonColor(btnId, isOn, onLabel, offLabel) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.classList.remove("media-on-btn", "media-off-btn");
  if (isOn) {
    btn.textContent = onLabel;
    btn.classList.add("media-on-btn");
  } else {
    btn.textContent = offLabel;
    btn.classList.add("media-off-btn");
  }
}

async function toggleFullScreenStage() {
  const stageBox = document.getElementById("liveVideoStageBox");
  const videoEl =
    document.getElementById("hostLiveVideo")?.style.display === "block"
      ? document.getElementById("hostLiveVideo")
      : document.getElementById("studentLiveVideo")?.style.display === "block"
      ? document.getElementById("studentLiveVideo")
      : stageBox;

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (videoEl && videoEl.requestFullscreen) {
      await videoEl.requestFullscreen();
    } else if (stageBox && stageBox.requestFullscreen) {
      await stageBox.requestFullscreen();
    }
  } catch (_) {}
}

async function executePython(code, outputElementId) {
  const out = document.getElementById(outputElementId);
  if (!out) return;
  if (typeof loadPyodide === "undefined") {
    out.textContent = "Pyodide not loaded.";
    return;
  }
  out.textContent = "Running Python...";
  if (!pyodidePromise) pyodidePromise = loadPyodide();
  const pyodide = await pyodidePromise;

  let stdout = "";
  pyodide.setStdout({ batched: (m) => (stdout += `${m}\n`) });
  pyodide.setStderr({ batched: (e) => (stdout += `Error: ${e}\n`) });
  try {
    const res = await pyodide.runPythonAsync(code);
    out.textContent = stdout.trim() || (res !== undefined ? String(res) : "Done.");
  } catch (err) {
    out.textContent = `Error: ${err.message}`;
  }
}

function drawCanvasSprite(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  const yPos = Math.floor(canvas.height / 2);
  const safeX = Math.min(appState.spriteX, canvas.width - 36);
  ctx.arc(safeX, yPos, 22, 0, Math.PI * 2);
  ctx.fill();
}

function startIstClock() {
  const el = document.getElementById("liveClockBadge");
  if (!el) return;
  const tick = () => {
    const now = new Date();
    const dateStr = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(now);
    const timeStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);
    el.textContent = `📅 ${dateStr} • ⏰ ${timeStr} IST`;
  };
  tick();
  setInterval(tick, 1000);
}

window.addEventListener("beforeunload", () => {
  if (appState.role === "student" && appState.student && appState.inLiveClass) {
    recordStudentLeaveLive(appState.student);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  startIstClock();
  setMediaButtonColor("toggleMicBtn", false, "🎤 Mic On", "🎤 Mic Off");
  setMediaButtonColor("toggleCameraBtn", false, "📷 Camera On", "📷 Camera Off");

  document.getElementById("globalBackBtn")?.addEventListener("click", handleGlobalBack);

  document.querySelectorAll("#publicNavMenu .nav-link-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetView = btn.dataset.view;
      if (targetView === "loginView") switchLoginRoleTab("student");
      showMainView(targetView);
    });
  });

  document.getElementById("brandHomeBtn")?.addEventListener("click", () => {
    if (!appState.role) showMainView("dashboardView");
  });

  ["topLoginBtn", "heroLoginBtn", "coursesEnrollLoginBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      switchLoginRoleTab("student");
      showMainView("loginView");
    });
  });

  document.getElementById("chooseStudentBtn")?.addEventListener("click", () => switchLoginRoleTab("student"));
  document.getElementById("chooseHostBtn")?.addEventListener("click", () => switchLoginRoleTab("host"));

  document.getElementById("studentLoginSubmitBtn")?.addEventListener("click", handleStudentLogin);
  document.getElementById("studentCourseIdInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleStudentLogin();
  });

  document.getElementById("hostLoginSubmitBtn")?.addEventListener("click", handleHostLogin);
  document.getElementById("hostPasscodeInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleHostLogin();
  });

  document.getElementById("exitPortalBtn")?.addEventListener("click", handleExitPortal);

  document.querySelectorAll("#workspaceTabs .ws-tab").forEach((btn) => {
    btn.addEventListener("click", () => activateWorkspaceTab(btn.dataset.wstab));
  });

  document.getElementById("openSelectedLiveBtn")?.addEventListener("click", openSelectedCourseLiveClass);
  document.getElementById("liveLabBtn")?.addEventListener("click", () => {
    if (appState.splitOpen) closeLiveLabSplit();
    else openLiveLabSplit(document.getElementById("liveLabDropdown")?.value || "python");
  });
  document.getElementById("liveLabDropdown")?.addEventListener("change", () => {
    if (appState.splitOpen) openLiveLabSplit(document.getElementById("liveLabDropdown")?.value || "python");
  });
  document.getElementById("closeSplitLabBtn")?.addEventListener("click", closeLiveLabSplit);
  document.getElementById("fullscreenVideoBtn")?.addEventListener("click", toggleFullScreenStage);

  document.getElementById("assignmentCourseDropdown")?.addEventListener("change", (e) => {
    renderAssignmentsForCourse(e.target.value);
  });
  document.getElementById("closeExpandedAssignBtn")?.addEventListener("click", closeExpandedAssignment);
  document.getElementById("besideLabDropdown")?.addEventListener("change", (e) => {
    renderBesideAssignmentLab(e.target.value);
  });

  document.getElementById("notebookPhotoInput")?.addEventListener("change", handleNotebookPhotoChange);
  document.getElementById("submitAssignmentBtn")?.addEventListener("click", handleAssignmentSubmit);

  document.getElementById("toggleCameraBtn")?.addEventListener("click", async () => {
    if (!appState.cameraEnabled) {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, frameRate: 20 },
        audio: true
      });
      appState.cameraEnabled = true;
      appState.micEnabled = true;
      attachHostStream(stream, false);
      setMediaButtonColor("toggleCameraBtn", true, "📷 Camera On", "📷 Camera Off");
      setMediaButtonColor("toggleMicBtn", true, "🎤 Mic On", "🎤 Mic Off");
      updateRecordingReminderBanner();
    } else {
      appState.localStream?.getVideoTracks().forEach((t) => (t.enabled = false));
      appState.cameraEnabled = false;
      setMediaButtonColor("toggleCameraBtn", false, "📷 Camera On", "📷 Camera Off");
    }
  });

  document.getElementById("toggleMicBtn")?.addEventListener("click", async () => {
    if (!appState.localStream) {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      appState.localStream = stream;
      appState.micEnabled = true;
      setMediaButtonColor("toggleMicBtn", true, "🎤 Mic On", "🎤 Mic Off");
      return;
    }
    const tracks = appState.localStream.getAudioTracks();
    appState.micEnabled = !appState.micEnabled;
    tracks.forEach((t) => (t.enabled = appState.micEnabled));
    setMediaButtonColor("toggleMicBtn", appState.micEnabled, "🎤 Mic On", "🎤 Mic Off");
  });

  document.getElementById("shareScreenBtn")?.addEventListener("click", async () => {
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { width: 1280, height: 720, frameRate: 20 },
      audio: true
    });
    attachHostStream(stream, true);
    updateRecordingReminderBanner();
  });

  document.getElementById("bannerStartRecBtn")?.addEventListener("click", startCompactSessionRecording);

  document.getElementById("recordSessionBtn")?.addEventListener("click", () => {
    if (!appState.recordingActive) {
      startCompactSessionRecording();
    } else {
      appState.recordingActive = false;
      appState.recordingEndMs = Date.now();
      const recBtn = document.getElementById("recordSessionBtn");
      if (recBtn) {
        recBtn.textContent = "● Record Session";
        recBtn.classList.remove("active-btn");
      }
      updateRecordingReminderBanner();
    }
  });

  document.getElementById("endLiveClassBtn")?.addEventListener("click", async () => {
    if (appState.role === "student" && appState.student && appState.inLiveClass) {
      recordStudentLeaveLive(appState.student);
      appState.inLiveClass = false;
      if (appState.heartbeatTimer) {
        clearInterval(appState.heartbeatTimer);
        appState.heartbeatTimer = null;
      }
      const sv = document.getElementById("studentLiveVideo");
      const ph = document.getElementById("stagePlaceholder");
      if (sv) sv.style.display = "none";
      if (ph) ph.style.display = "block";
      return;
    }

    const wasRecording = appState.recordingActive;
    const bMeta = getBatchMeta(appState.activeBatchId);
    const cMeta = COURSE_CATALOG[bMeta.courseCode] || COURSE_CATALOG.PE;
    const defaultName = `${cMeta.name} (${bMeta.batchId}) — ${getTodayDateStr()}`;

    let finalDriveLink = `https://drive.google.com/drive/folders/SkillConnect-${bMeta.batchId}-${Date.now()}`;
    if (wasRecording) {
      finalDriveLink = await finalizeRecordingLocal(bMeta, defaultName);
    }

    if (appState.localStream) {
      appState.localStream.getTracks().forEach((t) => t.stop());
      appState.localStream = null;
    }
    appState.cameraEnabled = false;
    appState.micEnabled = false;
    appState.recordingActive = false;
    setMediaButtonColor("toggleCameraBtn", false, "📷 Camera On", "📷 Camera Off");
    setMediaButtonColor("toggleMicBtn", false, "🎤 Mic On", "🎤 Mic Off");
    const recBtn = document.getElementById("recordSessionBtn");
    if (recBtn) {
      recBtn.textContent = "● Record Session";
      recBtn.classList.remove("active-btn");
    }
    updateRecordingReminderBanner();

    const v = document.getElementById("hostLiveVideo");
    const ph = document.getElementById("stagePlaceholder");
    if (v) v.style.display = "none";
    if (ph) ph.style.display = "block";

    if (appState.role === "host") {
      addOrSaveRecordingLink({ linkName: defaultName, driveUrl: finalDriveLink, days: 7 });
      document.getElementById("recLinkNameInput").value = defaultName;
      document.getElementById("recDriveUrlInput").value = finalDriveLink;
      activateWorkspaceTab("recordingTab");
    }
  });

  document.getElementById("recActiveDaysPreset")?.addEventListener("change", (e) => {
    document.getElementById("recCustomDaysInput").value = e.target.value;
  });

  document.getElementById("activateRecordingLinkBtn")?.addEventListener("click", () => {
    const name = document.getElementById("recLinkNameInput")?.value || "";
    const url = document.getElementById("recDriveUrlInput")?.value || "";
    const days = document.getElementById("recCustomDaysInput")?.value || "7";
    const statusEl = document.getElementById("recStatusMsg");

    if (!name.trim() || !url.trim()) {
      statusEl.style.color = "#b91c1c";
      statusEl.textContent = "Please enter both Link Name and Google Drive video link.";
      return;
    }
    addOrSaveRecordingLink({ linkName: name, driveUrl: url, days });
    statusEl.style.color = "#15803d";
    statusEl.textContent = `Activated "${name.trim()}" for ${days} day(s).`;
  });

  document.getElementById("runSplitPythonBtn")?.addEventListener("click", () => {
    executePython(document.getElementById("splitPythonInput")?.value || "", "splitPythonOutput");
  });
  document.getElementById("splitScratchMoveBtn")?.addEventListener("click", () => {
    appState.spriteX = appState.spriteX + 25 > 420 ? 50 : appState.spriteX + 25;
    drawCanvasSprite("splitScratchCanvas");
  });
  document.getElementById("splitScratchResetBtn")?.addEventListener("click", () => {
    appState.spriteX = 50;
    drawCanvasSprite("splitScratchCanvas");
  });

  document.getElementById("runBesidePythonBtn")?.addEventListener("click", () => {
    executePython(document.getElementById("besidePythonInput")?.value || "", "besidePythonOutput");
  });
  document.getElementById("besideScratchMoveBtn")?.addEventListener("click", () => {
    appState.spriteX = appState.spriteX + 25 > 360 ? 50 : appState.spriteX + 25;
    drawCanvasSprite("besideScratchCanvas");
  });
  document.getElementById("besideScratchResetBtn")?.addEventListener("click", () => {
    appState.spriteX = 50;
    drawCanvasSprite("besideScratchCanvas");
  });

  document.getElementById("labModeDropdown")?.addEventListener("change", (e) => {
    switchMainLab(e.target.value);
  });

  document.getElementById("runPythonBtn")?.addEventListener("click", () => {
    executePython(document.getElementById("pythonCodeInput")?.value || "", "pythonOutput");
  });
  document.getElementById("scratchMoveBtn")?.addEventListener("click", () => {
    appState.spriteX = appState.spriteX + 25 > 470 ? 60 : appState.spriteX + 25;
    drawCanvasSprite("scratchCanvas");
  });
  document.getElementById("scratchResetBtn")?.addEventListener("click", () => {
    appState.spriteX = 60;
    drawCanvasSprite("scratchCanvas");
  });
});