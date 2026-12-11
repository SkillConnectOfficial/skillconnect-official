// =====================================================
// 1. SKILLCONNECT CONFIGURATION (3 SHEETS + WEB APP)
// =====================================================
const PORTAL_BASE_URL = "https://skillconnectofficial.github.io/skillconnect-official/";

const SHEET_CONFIG = {
  admissionCsv:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSh1PeR-ikDCZx4K3dpap2ZD4lriY39hijfinscZ7VVjv9CYjq2yit82WUGpX6Mk5Bk9dqxmengF8ST/pub?gid=0&single=true&output=csv",
  liveLinksCsv:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTUtKh7VA63yfsNBvGVd43mi_QTLK0HjVOn9J3GxOO5fbmvbdht0nsXYrBjosK1MBKDJju1h07koz51/pub?gid=0&single=true&output=csv",
  recordingsCsv:
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQPNPux_qVK3kGllnmGuyUrIsLsZQKgxloxHX2tE8W_VTekOTi6oRhxtN90HorggmYpiN23QinsyHwJ/pub?gid=0&single=true&output=csv",
  recordingsWebAppUrl:
    "https://script.google.com/macros/s/AKfycbz6x5ZwXVzpHsWAX2hRAtYucAuAo8IJSKiHkQH3gQbXej_G7-LF26c8hhQcN0cmar6qNg/exec"
};

const COURSE_CATALOG = {
  PE: { code: "PE", name: "Python Explorers", room: "Batch-PE", mode: "python" },
  PG: { code: "PG", name: "Python Game Makers", room: "Batch-PG", mode: "python" },
  PB: { code: "PB", name: "Python Builders", room: "Batch-PB", mode: "python" },
  SS: { code: "SS", name: "Scratch Starters", room: "Batch-SS", mode: "scratch" },
  SC: { code: "SC", name: "Scratch Creators", room: "Batch-SC", mode: "scratch" }
};

const appState = {
  role: "host", // "host" or "student"
  student: null,
  lockedCourseCode: null,
  activeCourseCode: "PE",
  activeRoom: "Batch-PE",
  peer: null,
  localStream: null,
  micEnabled: false,
  cameraEnabled: false,
  mediaRecorder: null,
  recordedChunks: [],
  joinedStudentCount: 0,
  spriteX: 60,
  loggedAttendanceKeys: new Set()
};

// =====================================================
// 2. INDIAN TIME (IST) + AM / PM CLOCK (HOST & STUDENT)
// =====================================================
function getIndianDateTimeParts(dateObj = new Date()) {
  const datePart = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(dateObj);

  const timeParts = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).formatToParts(dateObj);

  let hour = "00";
  let minute = "00";
  let second = "00";
  let dayPeriod = "AM";

  timeParts.forEach((p) => {
    if (p.type === "hour") hour = p.value;
    if (p.type === "minute") minute = p.value;
    if (p.type === "second") second = p.value;
    if (p.type === "dayPeriod") dayPeriod = p.value.toUpperCase(); // AM or PM
  });

  const isoDateIst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(dateObj);

  const formattedTime12h = `${hour}:${minute}:${second} ${dayPeriod} IST`;

  return {
    datePart,
    timePart: formattedTime12h,
    dayPeriod,
    isoDateIst
  };
}

let clockTimerStarted = false;

function startLiveClassroomClock() {
  const clockEl = document.getElementById("liveClockBadge");
  if (!clockEl) return;

  const renderNow = () => {
    clockEl.style.display = "inline-block";
    const { datePart, timePart } = getIndianDateTimeParts(new Date());
    clockEl.textContent = `📅 ${datePart} • ⏰ ${timePart}`;
  };

  renderNow();
  if (!clockTimerStarted) {
    clockTimerStarted = true;
    setInterval(renderNow, 1000);
  }
}

// =====================================================
// 3. CSV PARSER & STRICT COURSE ISOLATION
// =====================================================
function parseCsvRows(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const splitLine = (row) => {
    const out = [];
    let cur = "";
    let quoted = false;
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '"') {
        quoted = !quoted;
      } else if (ch === "," && !quoted) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const headers = splitLine(lines[0]).map((h) => h.toLowerCase().replace(/\s+/g, "_"));
  return lines.slice(1).map((line) => {
    const vals = splitLine(line);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = vals[idx] || "";
    });
    return obj;
  });
}

async function fetchCsv(url) {
  const sep = url.includes("?") ? "&" : "?";
  const resp = await fetch(`${url}${sep}_cb=${Date.now()}`);
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return parseCsvRows(await resp.text());
}

function extractCourseCode(enrolledId) {
  const cleaned = String(enrolledId || "").trim().toUpperCase();
  const prefix = cleaned.slice(0, 2);
  return COURSE_CATALOG[prefix] ? prefix : null;
}

function applyCourseRoomUI(courseCode, lockToCourse = false) {
  const clean = COURSE_CATALOG[courseCode] ? courseCode : "PE";
  const meta = COURSE_CATALOG[clean];

  appState.activeCourseCode = clean;
  appState.activeRoom = meta.room;

  const selectEl = document.getElementById("batchRoomSelect");
  const spotlightEl = document.getElementById("spotlightBanner");
  const lockStatusEl = document.getElementById("roomLockStatus");

  if (selectEl) {
    selectEl.value = clean;
    selectEl.disabled = Boolean(lockToCourse);
  }

  if (spotlightEl) {
    spotlightEl.textContent = `● HOST SPOTLIGHT • ${meta.room}`;
  }

  if (lockStatusEl) {
    lockStatusEl.textContent = lockToCourse
      ? `Locked to ${meta.name} (${meta.room})`
      : `Course Room: ${meta.name} (${meta.room})`;
  }

  startLiveClassroomClock();
}

// =====================================================
// 4. SHEET 1: ADMISSION & JOINED STUDENTS TABLE
// =====================================================
async function loadStudentsFromSheet() {
  const tbody = document.getElementById("studentsTableBody");
  if (!tbody) return [];

  tbody.innerHTML = `<tr><td colspan="6">Loading students from Google Sheet...</td></tr>`;

  try {
    const rows = await fetchCsv(SHEET_CONFIG.admissionCsv);
    const filteredRows =
      appState.role === "student" && appState.lockedCourseCode
        ? rows.filter((r) => {
            const c = extractCourseCode(
              r.enrolled_course || r.enrolled_course_id || r.course_id || r.course || ""
            );
            return c === appState.lockedCourseCode;
          })
        : rows;

    if (!filteredRows.length) {
      tbody.innerHTML = `<tr><td colspan="6">No matching student rows found.</td></tr>`;
      return rows;
    }

    tbody.innerHTML = filteredRows
      .map((r, idx) => {
        const idVal = r["4-digit_id"] || r.id || `#${idx + 1}`;
        const nameVal = r.student_name || r.name || "Student";
        const courseVal = r.enrolled_course || r.enrolled_course_id || r.course || "PE001";
        const refVal = r.referral_code || r.referral || courseVal;
        const ptsVal = r.points || "0 pts";
        const worksVal = r.works_done || r.works || "0";

        return `
          <tr>
            <td>${idVal}</td>
            <td>${nameVal}</td>
            <td>${courseVal}</td>
            <td>${refVal}</td>
            <td>${ptsVal}</td>
            <td>${worksVal}</td>
          </tr>
        `;
      })
      .join("");

    return rows;
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="6">Error loading sheet: ${err.message}</td></tr>`;
    return [];
  }
}

// =====================================================
// 5. AUTOMATIC ATTENDANCE TO GOOGLE SHEET ("Attendance" TAB)
// =====================================================
async function recordAttendanceToSheet(studentInfo, status = "Present") {
  if (!studentInfo) return null;

  const courseCode =
    extractCourseCode(studentInfo.enrolledCourseId) || studentInfo.courseCode || "PE";
  const regNo = String(studentInfo.registerNumber || "").trim().toUpperCase();
  const studentName = String(studentInfo.studentName || studentInfo.name || "Student").trim();
  const enrolledCourseId = String(studentInfo.enrolledCourseId || courseCode).trim().toUpperCase();

  const { isoDateIst, timePart } = getIndianDateTimeParts(new Date());

  const dedupeKey = `${isoDateIst}_${regNo}_${courseCode}`;
  if (appState.loggedAttendanceKeys.has(dedupeKey)) {
    return { skippedDuplicate: true };
  }
  appState.loggedAttendanceKeys.add(dedupeKey);

  const payload = {
    type: "attendance",
    date: isoDateIst,
    time: timePart,
    register_number: regNo,
    student_name: studentName,
    enrolled_course_id: enrolledCourseId,
    course_code: courseCode,
    status: status
  };

  await fetch(SHEET_CONFIG.recordingsWebAppUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  appState.joinedStudentCount += 1;
  const countBtn = document.getElementById("studentsCountBtn");
  if (countBtn) {
    countBtn.textContent = `👥 Students ( ${appState.joinedStudentCount} )`;
  }

  return payload;
}

// =====================================================
// 6. STUDENT VERIFICATION & COURSE-ISOLATED LIVE ROOM (SHEET 2)
// =====================================================
async function getIsolatedLiveRoomUrl(courseCode) {
  const cleanCode = extractCourseCode(courseCode) || "PE";
  const meta = COURSE_CATALOG[cleanCode];

  try {
    const rows = await fetchCsv(SHEET_CONFIG.liveLinksCsv);
    const match = rows.find((r) => {
      const code = String(r.course_code || r.code || "").trim().toUpperCase();
      return code === cleanCode;
    });

    const sheetUrl = match ? String(match.live_link || match.link || "").trim() : "";
    if (sheetUrl.startsWith("http://") || sheetUrl.startsWith("https://")) {
      const url = new URL(sheetUrl);
      url.searchParams.set("course", cleanCode);
      url.searchParams.set("room", meta.room);
      return url.toString();
    }
  } catch (_) {
    // Fallback to portal URL with query params
  }

  const base = PORTAL_BASE_URL.endsWith("/") ? PORTAL_BASE_URL : `${PORTAL_BASE_URL}/`;
  return `${base}?course=${encodeURIComponent(cleanCode)}&room=${encodeURIComponent(meta.room)}`;
}

async function handleStudentJoinLiveClass() {
  const regInput = document.getElementById("studentRegInput");
  const nameInput = document.getElementById("studentNameInput");
  const courseInput = document.getElementById("studentCourseIdInput");
  const msgEl = document.getElementById("studentAuthMessage");
  const badgeEl = document.getElementById("userBadge");

  const regNumber = (regInput ? regInput.value : "").trim().toUpperCase();
  const studentName = (nameInput ? nameInput.value : "").trim() || "Student";
  const enrolledCourseId = (courseInput ? courseInput.value : "").trim().toUpperCase();
  const courseCode = extractCourseCode(enrolledCourseId);

  if (!regNumber || !courseCode) {
    if (msgEl) {
      msgEl.style.color = "#b91c1c";
      msgEl.textContent = "Please enter valid Register Number and Enrolled Course ID (PE001, PG001, PB001, SS001, SC001).";
    }
    return;
  }

  if (msgEl) {
    msgEl.style.color = "#1d4ed8";
    msgEl.textContent = "Verifying admission & marking attendance...";
  }

  let verified = false;
  try {
    const admissionRows = await fetchCsv(SHEET_CONFIG.admissionCsv);
    verified = admissionRows.some((r) => {
      const rowReg = String(
        r.register_number || r.reg_no || r.regno || r.register_no || r["4-digit_id"] || ""
      )
        .trim()
        .toUpperCase();
      const rowCourse = String(
        r.enrolled_course || r.enrolled_course_id || r.course_id || r.course || ""
      )
        .trim()
        .toUpperCase();

      return rowReg === regNumber && (rowCourse === enrolledCourseId || extractCourseCode(rowCourse) === courseCode);
    });
  } catch (_) {
    verified = false;
  }

  appState.role = "student";
  appState.lockedCourseCode = courseCode;
  appState.student = {
    registerNumber: regNumber,
    studentName,
    enrolledCourseId,
    courseCode,
    courseName: COURSE_CATALOG[courseCode].name,
    room: COURSE_CATALOG[courseCode].room
  };

  if (badgeEl) {
    badgeEl.textContent = `🎓 ${studentName} (Student • ${COURSE_CATALOG[courseCode].room})`;
  }

  applyCourseRoomUI(courseCode, true);

  await recordAttendanceToSheet(appState.student, "Present");
  connectStudentToCourseLiveStream(courseCode);

  if (msgEl) {
    msgEl.style.color = "#15803d";
    msgEl.textContent = `Attendance marked (${courseCode} • ${COURSE_CATALOG[courseCode].room})${
      verified ? " • Verified in Sheet 1." : " • Connected to isolated course room."
    }`;
  }

  const targetUrl = await getIsolatedLiveRoomUrl(courseCode);
  const currentUrl = new URL(window.location.href);
  if (
    currentUrl.searchParams.get("course") !== courseCode ||
    currentUrl.searchParams.get("room") !== COURSE_CATALOG[courseCode].room
  ) {
    window.location.href = targetUrl;
  }
}

// =====================================================
// 7. IN-WEBSITE LIVE CLASSROOM (CAMERA, MIC, SCREEN, PEERJS)
// =====================================================
function getRoomPeerId(courseCode, suffix = "host") {
  const clean = (extractCourseCode(courseCode) || appState.activeCourseCode || "PE").toLowerCase();
  return `skillconnect-${clean}-${suffix}`;
}

async function ensureMediaStream({ video = true, audio = true, screen = false }) {
  if (screen) {
    return await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
  }
  return await navigator.mediaDevices.getUserMedia({ video, audio });
}

function attachStreamToHost(stream, isScreenShare = false) {
  appState.localStream = stream;
  const hostVideo = document.getElementById("hostLiveVideo");
  const placeholder = document.getElementById("hostPlaceholder");

  if (hostVideo) {
    hostVideo.srcObject = stream;
    hostVideo.muted = true;
    hostVideo.style.display = "block";
    hostVideo.play().catch(() => {});
  }
  if (placeholder) {
    placeholder.style.display = "none";
  }

  if (typeof Peer !== "undefined") {
    if (appState.peer) appState.peer.destroy();
    const peer = new Peer(getRoomPeerId(appState.activeCourseCode, "host"));
    appState.peer = peer;

    peer.on("call", (call) => {
      call.answer(stream);
    });
  }

  const spotlight = document.getElementById("spotlightBanner");
  if (spotlight) {
    const modeLabel = isScreenShare ? "SCREEN SHARE" : "HOST SPOTLIGHT";
    spotlight.textContent = `● ${modeLabel} • ${appState.activeRoom}`;
  }
}

async function toggleHostCamera() {
  const camBtn = document.getElementById("toggleCameraBtn");
  if (!appState.cameraEnabled) {
    const stream = await ensureMediaStream({ video: true, audio: appState.micEnabled || true });
    appState.cameraEnabled = true;
    appState.micEnabled = true;
    attachStreamToHost(stream, false);
    if (camBtn) camBtn.textContent = "📷 Camera On";
  } else {
    if (appState.localStream) {
      appState.localStream.getVideoTracks().forEach((t) => (t.enabled = false));
    }
    appState.cameraEnabled = false;
    if (camBtn) camBtn.textContent = "📷 Camera Off";
  }
}

function toggleHostMic() {
  const micBtn = document.getElementById("toggleMicBtn");
  if (!appState.localStream) return;

  const audioTracks = appState.localStream.getAudioTracks();
  if (!audioTracks.length) return;

  appState.micEnabled = !appState.micEnabled;
  audioTracks.forEach((t) => (t.enabled = appState.micEnabled));
  if (micBtn) {
    micBtn.textContent = appState.micEnabled ? "🎤 Mic On" : "🎤 Mic Off";
  }
}

async function startHostScreenShare() {
  const screenStream = await ensureMediaStream({ screen: true });
  attachStreamToHost(screenStream, true);
}

function connectStudentToCourseLiveStream(courseCode) {
  const cleanCode = extractCourseCode(courseCode) || appState.activeCourseCode;
  if (typeof Peer === "undefined") return;

  if (appState.peer) appState.peer.destroy();
  const peer = new Peer();
  appState.peer = peer;

  peer.on("open", () => {
    const call = peer.call(getRoomPeerId(cleanCode, "host"), new MediaStream());
    call.on("stream", (remoteStream) => {
      const studentVideo = document.getElementById("studentLiveVideo");
      const placeholder = document.getElementById("hostPlaceholder");
      if (studentVideo) {
        studentVideo.srcObject = remoteStream;
        studentVideo.style.display = "block";
        studentVideo.play().catch(() => {});
      }
      if (placeholder) placeholder.style.display = "none";
    });
  });
}

// =====================================================
// 8. RECORD SESSION & AUTO-SAVE TO SHEET 3
// =====================================================
async function saveRecordingToSheet3({ courseCode, concept, videoLink, expiresAt }) {
  const code = extractCourseCode(courseCode) || appState.activeCourseCode || "PE";
  const meta = COURSE_CATALOG[code] || { name: code };
  const { isoDateIst, timePart } = getIndianDateTimeParts(new Date());

  const payload = {
    type: "recording",
    date: isoDateIst,
    time: timePart,
    course_code: code,
    course_title: meta.name,
    concept: concept || `${meta.name} Live Session`,
    video_link: videoLink || PORTAL_BASE_URL,
    expires_at: expiresAt || ""
  };

  await fetch(SHEET_CONFIG.recordingsWebAppUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  return payload;
}

async function toggleSessionRecording() {
  const recBtn = document.getElementById("recordSessionBtn");

  if (!appState.mediaRecorder || appState.mediaRecorder.state === "inactive") {
    const streamToRecord =
      appState.localStream || (await ensureMediaStream({ video: true, audio: true }));
    appState.recordedChunks = [];
    const recorder = new MediaRecorder(streamToRecord);

    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) {
        appState.recordedChunks.push(ev.data);
      }
    };

    recorder.onstop = async () => {
      const blob = new Blob(appState.recordedChunks, { type: "video/webm" });
      const localBlobUrl = URL.createObjectURL(blob);
      const conceptTitle = prompt("Enter topic / concept name for this recording:", `${appState.activeRoom} Class`);

      await saveRecordingToSheet3({
        courseCode: appState.activeCourseCode,
        concept: conceptTitle || appState.activeRoom,
        videoLink: localBlobUrl,
        expiresAt: "7 Days"
      });

      await loadCourseRecordings(appState.activeCourseCode);
      alert("Recording saved and synced to Google Sheet!");
    };

    recorder.start();
    appState.mediaRecorder = recorder;
    if (recBtn) recBtn.textContent = "⏹ Stop Recording";
  } else {
    appState.mediaRecorder.stop();
    if (recBtn) recBtn.textContent = "● Record Session";
  }
}

async function loadCourseRecordings(courseCode) {
  const listEl = document.getElementById("recordingsList");
  if (!listEl) return;

  listEl.innerHTML = "<p>Loading recordings...</p>";
  try {
    const rows = await fetchCsv(SHEET_CONFIG.recordingsCsv);
    const filterCode =
      appState.role === "student" && appState.lockedCourseCode
        ? appState.lockedCourseCode
        : extractCourseCode(courseCode) || appState.activeCourseCode;

    const matching = rows.filter((r) => {
      const rowCode = String(r.course_code || r.code || "").trim().toUpperCase();
      return !filterCode || rowCode === filterCode;
    });

    if (!matching.length) {
      listEl.innerHTML = `<p>No recordings found for ${filterCode || "this course"}.</p>`;
      return;
    }

    listEl.innerHTML = matching
      .map(
        (r) => `
          <div class="rec-card">
            <div><strong>${r.course_title || r.course_code || filterCode}</strong> (${r.course_code || filterCode})</div>
            <div>Concept: ${r.concept || "Live Session"}</div>
            <div>Date: ${r.date || "-"} • Time: ${r.time || "-"} • Expires: ${r.expires_at || "-"}</div>
            <div style="margin-top: 6px;">
              ${r.video_link ? `<a href="${r.video_link}" target="_blank" rel="noopener noreferrer">▶ Watch Recording</a>` : "Link pending"}
            </div>
          </div>
        `
      )
      .join("");
  } catch (err) {
    listEl.innerHTML = `<p>Unable to load recordings: ${err.message}</p>`;
  }
}

// =====================================================
// 9. IN-WEBSITE COMPILERS (PYTHON PYODIDE & SCRATCH)
// =====================================================
let pyodideReadyPromise = null;

async function runPythonInWebsite() {
  const codeEl = document.getElementById("pythonCodeInput");
  const outEl = document.getElementById("compilerOutput");
  const code = codeEl ? codeEl.value : "";

  if (outEl) outEl.textContent = "Running Python...";
  if (typeof loadPyodide === "undefined") {
    if (outEl) outEl.textContent = "Pyodide library not loaded.";
    return;
  }

  if (!pyodideReadyPromise) {
    pyodideReadyPromise = loadPyodide();
  }
  const pyodide = await pyodideReadyPromise;

  let stdoutText = "";
  pyodide.setStdout({
    batched: (msg) => {
      stdoutText += `${msg}\n`;
    }
  });
  pyodide.setStderr({
    batched: (errMsg) => {
      stdoutText += `Error: ${errMsg}\n`;
    }
  });

  try {
    const ret = await pyodide.runPythonAsync(code);
    const finalOutput =
      stdoutText.trim() || (ret !== undefined ? String(ret) : "Done (no print output).");
    if (outEl) outEl.textContent = finalOutput;
  } catch (err) {
    if (outEl) outEl.textContent = `Error: ${err.message}`;
  }
}

function drawScratchSprite() {
  const canvas = document.getElementById("scratchCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.arc(appState.spriteX, 130, 26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 14px Arial";
  ctx.fillText(`Sprite X: ${appState.spriteX}`, 16, 28);
}

// =====================================================
// 10. TABS & INITIALIZATION
// =====================================================
function setupTabs() {
  const tabButtons = document.querySelectorAll("#mainTabs button[data-tab]");
  const panels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab");
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      panels.forEach((panel) => {
        panel.style.display = panel.id === targetId ? "block" : "none";
      });

      startLiveClassroomClock();

      if (targetId === "studentsSection") {
        loadStudentsFromSheet();
      } else if (targetId === "recordingsSection") {
        loadCourseRecordings(appState.activeCourseCode);
      } else if (targetId === "compilerSection") {
        drawScratchSprite();
      }
    });
  });
}

function initSkillConnectApp() {
  startLiveClassroomClock();
  setupTabs();

  const params = new URLSearchParams(window.location.search);
  const urlCourse = extractCourseCode(params.get("course"));
  if (urlCourse) {
    appState.activeCourseCode = urlCourse;
    appState.activeRoom = COURSE_CATALOG[urlCourse].room;
  }
  applyCourseRoomUI(appState.activeCourseCode, false);

  const batchSelect = document.getElementById("batchRoomSelect");
  if (batchSelect) {
    batchSelect.addEventListener("change", (e) => {
      if (appState.role === "student" && appState.lockedCourseCode) {
        applyCourseRoomUI(appState.lockedCourseCode, true);
        return;
      }
      applyCourseRoomUI(e.target.value, false);
    });
  }

  document.getElementById("toggleCameraBtn")?.addEventListener("click", toggleHostCamera);
  document.getElementById("toggleMicBtn")?.addEventListener("click", toggleHostMic);
  document.getElementById("shareScreenBtn")?.addEventListener("click", startHostScreenShare);
  document.getElementById("recordSessionBtn")?.addEventListener("click", toggleSessionRecording);
  document.getElementById("joinLiveClassBtn")?.addEventListener("click", handleStudentJoinLiveClass);
  document.getElementById("refreshSheetBtn")?.addEventListener("click", loadStudentsFromSheet);
  document.getElementById("refreshRecordingsBtn")?.addEventListener("click", () => {
    loadCourseRecordings(appState.activeCourseCode);
  });

  document.getElementById("runPythonBtn")?.addEventListener("click", runPythonInWebsite);
  document.getElementById("modePythonBtn")?.addEventListener("click", () => {
    document.getElementById("pythonCompilerBox").style.display = "block";
    document.getElementById("scratchSimulatorBox").style.display = "none";
  });
  document.getElementById("modeScratchBtn")?.addEventListener("click", () => {
    document.getElementById("pythonCompilerBox").style.display = "none";
    document.getElementById("scratchSimulatorBox").style.display = "block";
    drawScratchSprite();
  });
  document.getElementById("scratchMoveBtn")?.addEventListener("click", () => {
    appState.spriteX = appState.spriteX + 25 > 470 ? 60 : appState.spriteX + 25;
    drawScratchSprite();
  });
  document.getElementById("scratchResetBtn")?.addEventListener("click", () => {
    appState.spriteX = 60;
    drawScratchSprite();
  });

  loadStudentsFromSheet();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSkillConnectApp);
} else {
  initSkillConnectApp();
}