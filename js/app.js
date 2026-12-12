const HOST_PASSCODE = "SC-HOST-26";

const COURSE_CATALOG = {
  PE: {
    code: "PE",
    name: "Python Explorers",
    room: "Batch-PE",
    labType: "python",
    classLink: "#room-batch-pe",
    assignments: [
      { id: "PE-A1", label: "Assignment 1", question: "Write a Python loop to print multiplication tables from 2 to 10." },
      { id: "PE-A2", label: "Assignment 2", question: "Write a Python program to check whether a number is even or odd." }
    ]
  },
  PG: {
    code: "PG",
    name: "Python Game Makers",
    room: "Batch-PG",
    labType: "python",
    classLink: "#room-batch-pg",
    assignments: [
      { id: "PG-A1", label: "Assignment 1", question: "Create a score counter variable and update it in a game loop." },
      { id: "PG-A2", label: "Assignment 2", question: "Build a 3-question interactive quiz game in Python." }
    ]
  },
  PB: {
    code: "PB",
    name: "Python Builders",
    room: "Batch-PB",
    labType: "python",
    classLink: "#room-batch-pb",
    assignments: [
      { id: "PB-A1", label: "Assignment 1", question: "Store 5 subject marks in a Python list and print the average." },
      { id: "PB-A2", label: "Assignment 2", question: "Write a Python function that reverses a given word." }
    ]
  },
  SS: {
    code: "SS",
    name: "Scratch Starters",
    room: "Batch-SS",
    labType: "scratch",
    classLink: "#room-batch-ss",
    assignments: [
      { id: "SS-A1", label: "Assignment 1", question: "Move the sprite across the stage and reset its position." },
      { id: "SS-A2", label: "Assignment 2", question: "Create a step-by-step sprite movement sequence in Scratch Lab." }
    ]
  },
  SC: {
    code: "SC",
    name: "Scratch Creators",
    room: "Batch-SC",
    labType: "scratch",
    classLink: "#room-batch-sc",
    assignments: [
      { id: "SC-A1", label: "Assignment 1", question: "Animate sprite motion smoothly across the canvas." },
      { id: "SC-A2", label: "Assignment 2", question: "Design a sprite boundary reset interaction." }
    ]
  }
};

const STUDENT_ROSTER = [
  { id: "PE001", regNo: "1", name: "Student A", enrolledIds: ["PE001"] },
  { id: "PG001", regNo: "2", name: "Student B", enrolledIds: ["PG001"] },
  { id: "PB001", regNo: "3", name: "Student C", enrolledIds: ["PB001"] },
  { id: "SS001", regNo: "4", name: "Student D", enrolledIds: ["SS001"] },
  { id: "SC001", regNo: "5", name: "Student E", enrolledIds: ["SC001"] }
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
  currentView: "dashboardView",
  viewHistory: [],
  splitOpen: false,
  selectedAssignment: null,
  peer: null,
  localStream: null,
  micEnabled: false,
  cameraEnabled: false,
  recordingActive: false,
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

function syncStudentAttendance(student, joinedLiveClass) {
  if (!student) return;
  const today = getTodayDateStr();
  const list = getStoredAttendance();
  const idx = list.findIndex((r) => r.studentId === student.regNo && r.date === today);

  if (idx >= 0) {
    if (joinedLiveClass) {
      list[idx].status = "P";
    }
  } else {
    list.unshift({
      studentId: student.regNo,
      studentName: student.studentName,
      date: today,
      status: joinedLiveClass ? "P" : "Ab"
    });
  }
  saveStoredAttendance(list);
}

window.toggleAttendanceStatus = function (studentId, dateStr) {
  if (appState.role !== "host") return;
  const updated = getStoredAttendance().map((row) => {
    if (row.studentId === studentId && row.date === dateStr) {
      return { ...row, status: row.status === "P" ? "Ab" : "P" };
    }
    return row;
  });
  saveStoredAttendance(updated);
  renderAttendanceSheet();
};

function renderAttendanceSheet() {
  const tbody = document.getElementById("attendanceTableBody");
  const dateBadge = document.getElementById("attendanceDateBadge");
  const dateColTh = document.getElementById("attendanceDateColTh");
  const today = getTodayDateStr();

  if (dateBadge) dateBadge.textContent = `📅 ${today}`;
  if (dateColTh) dateColTh.textContent = today;
  if (!tbody) return;

  const list = getStoredAttendance();
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="3">No student attendance records yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = list
    .map((r) => {
      const isAb = r.status === "Ab";
      const cls = isAb ? "att-ab" : "att-p";
      return `
        <tr>
          <td>${r.studentId}</td>
          <td>${r.studentName}</td>
          <td class="${cls}" style="cursor:pointer;" title="Click to toggle P / Ab" onclick="toggleAttendanceStatus('${r.studentId}', '${r.date}')">${r.status}</td>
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
      allIds: mergedIds
    };
  }

  const parsedCode = extractCourseCode(firstToken);
  if (parsedCode) {
    return {
      studentName: "Student",
      regNo: firstToken,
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

  syncStudentAttendance(appState.student, false);
  enterWorkspace(initialCode);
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
  enterWorkspace("PE");
}

function handleExitPortal() {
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

function enterWorkspace(initialCode) {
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
  const assignLbl = document.getElementById("assignCourseSelectLabel");
  if (liveLbl) liveLbl.textContent = isHost ? "Course:" : "Enrolled Course:";
  if (assignLbl) assignLbl.textContent = isHost ? "Course:" : "Course:";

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
    document.getElementById("wsCoursesHeading").textContent = "All Courses (Host View)";
    document.getElementById("wsCoursesSub").textContent = "Manage live classes, assignments, labs, attendance, and recordings.";
  }

  populateDropdowns(initialCode);
  renderEnrolledCourseCards();
  updateLiveRoomDisplay(initialCode);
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

function populateDropdowns(selectedCode) {
  const enrolledOpts = appState.allowedCodes
    .map((c) => `<option value="${c}">${COURSE_CATALOG[c].name} (${COURSE_CATALOG[c].room})</option>`)
    .join("");

  const allCourseOpts = Object.keys(COURSE_CATALOG)
    .map((c) => `<option value="${c}">${COURSE_CATALOG[c].name} (${COURSE_CATALOG[c].room})</option>`)
    .join("");

  const active = appState.allowedCodes.includes(selectedCode) ? selectedCode : appState.allowedCodes[0];

  const liveCourseSel = document.getElementById("liveCourseDropdown");
  const assignCourseSel = document.getElementById("assignmentCourseDropdown");

  if (liveCourseSel) {
    liveCourseSel.innerHTML = enrolledOpts;
    liveCourseSel.value = active;
  }
  if (assignCourseSel) {
    assignCourseSel.innerHTML = allCourseOpts;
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

  container.innerHTML = appState.allowedCodes
    .map((code) => {
      const meta = COURSE_CATALOG[code];
      const matchedIds =
        appState.role === "student" && appState.student
          ? appState.student.allIds.filter((id) => extractCourseCode(id) === code).join(", ")
          : meta.code;

      return `
        <div class="card">
          <span class="card-badge">${meta.room}</span>
          <h3>${meta.name}</h3>
          <p><strong>${appState.role === "host" ? "Course Code:" : "Enrolled ID:"}</strong> ${matchedIds || meta.code}</p>
          <p><strong>Course Lab:</strong> ${LAB_LABELS[meta.labType]}</p>
          <button type="button" class="ctrl-btn" onclick="goToCourseLive('${code}')">Open Live Class →</button>
        </div>
      `;
    })
    .join("");
}

window.goToCourseLive = function (code) {
  populateDropdowns(code);
  activateWorkspaceTab("liveClassTab");
  openSelectedCourseLiveClass();
};

function updateLiveRoomDisplay(code) {
  const clean = COURSE_CATALOG[code] ? code : appState.allowedCodes[0] || "PE";
  const meta = COURSE_CATALOG[clean];
  appState.activeCode = clean;

  const liveLabSel = document.getElementById("liveLabDropdown");
  if (liveLabSel) liveLabSel.value = meta.labType;

  document.getElementById("liveRoomTitle").textContent = `Active Classroom: ${meta.name} (${meta.room})`;
  document.getElementById("activeCourseLinkBadge").textContent = `Course Link: ${meta.classLink}`;
  document.getElementById("spotlightBadge").textContent =
    `● ${appState.role === "host" ? "HOST SPOTLIGHT" : "LIVE CLASS"} • ${meta.room}`;
  document.getElementById("liveCourseCodeTag").textContent = `${meta.code} • ${meta.room}`;

  const avatarEl = document.getElementById("stageAvatar");
  const instEl = document.getElementById("stageInstructorName");
  const hintEl = document.getElementById("stageHintText");

  if (appState.role === "host") {
    avatarEl.textContent = appState.hostName.charAt(0).toUpperCase() || "G";
    instEl.textContent = `${appState.hostName} • Lead Instructor`;
    hintEl.textContent = `Live classroom for ${meta.name} (${meta.room}). Click "Lab" to split 40:60.`;
  } else {
    avatarEl.textContent = meta.code;
    instEl.textContent = `${meta.name} Live Classroom`;
    hintEl.textContent = `Joined ${meta.room}. Click "Lab" to open lab beside live class.`;
  }
}

function openSelectedCourseLiveClass() {
  const selCode = document.getElementById("liveCourseDropdown")?.value || appState.allowedCodes[0] || "PE";
  updateLiveRoomDisplay(selCode);

  if (appState.role === "student" && appState.student) {
    syncStudentAttendance(appState.student, true);
    connectStudentPeer(selCode);
  }

  if (appState.splitOpen) {
    openLiveLabSplit(document.getElementById("liveLabDropdown")?.value || COURSE_CATALOG[selCode]?.labType || "python");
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
    hintEl.innerHTML = `<strong>${meta.name} (${meta.room})</strong> — Click an assignment below to open full details:`;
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
  document.querySelectorAll("#workspaceTabs .ws-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.wstab === tabId);
  });
  document.querySelectorAll(".ws-panel").forEach((panel) => {
    panel.style.display = panel.id === tabId ? "block" : "none";
  });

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

function getPeerRoomId(code) {
  return `skillconnect-${String(code || "pe").toLowerCase()}-host`;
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

  if (typeof Peer !== "undefined") {
    if (appState.peer) appState.peer.destroy();
    const peer = new Peer(getPeerRoomId(appState.activeCode));
    appState.peer = peer;
    peer.on("call", (call) => call.answer(stream));
  }

  document.getElementById("spotlightBadge").textContent =
    `● ${isScreen ? "SCREEN SHARE" : "HOST SPOTLIGHT"} • ${COURSE_CATALOG[appState.activeCode].room}`;
}

function connectStudentPeer(code) {
  if (typeof Peer === "undefined") return;
  if (appState.peer) appState.peer.destroy();
  const peer = new Peer();
  appState.peer = peer;

  peer.on("open", () => {
    const call = peer.call(getPeerRoomId(code), new MediaStream());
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
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      appState.cameraEnabled = true;
      appState.micEnabled = true;
      attachHostStream(stream, false);
      setMediaButtonColor("toggleCameraBtn", true, "📷 Camera On", "📷 Camera Off");
      setMediaButtonColor("toggleMicBtn", true, "🎤 Mic On", "🎤 Mic Off");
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
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
    attachHostStream(stream, true);
  });

  document.getElementById("recordSessionBtn")?.addEventListener("click", (e) => {
    appState.recordingActive = !appState.recordingActive;
    e.target.textContent = appState.recordingActive ? "■ Recording..." : "● Record Session";
    e.target.classList.toggle("active-btn", appState.recordingActive);
  });

  document.getElementById("endLiveClassBtn")?.addEventListener("click", () => {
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

    const v = document.getElementById("hostLiveVideo");
    const ph = document.getElementById("stagePlaceholder");
    if (v) v.style.display = "none";
    if (ph) ph.style.display = "block";

    if (appState.role === "host") {
      const meta = COURSE_CATALOG[appState.activeCode] || COURSE_CATALOG.PE;
      const defaultName = `${meta.name} (${meta.room}) — ${getTodayDateStr()}`;
      const generatedDriveLink = `https://drive.google.com/drive/folders/SkillConnect-${meta.room}-${Date.now()}`;
      addOrSaveRecordingLink({ linkName: defaultName, driveUrl: generatedDriveLink, days: 7 });
      document.getElementById("recLinkNameInput").value = defaultName;
      document.getElementById("recDriveUrlInput").value = generatedDriveLink;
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