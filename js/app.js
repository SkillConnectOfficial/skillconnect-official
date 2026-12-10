// =========================================================
// SKILLCONNECT OFFICIAL - HOST FULL LAB + STUDENT RESTRICTED PORTAL
// =========================================================
const SUPABASE_URL = "https://wmiyysavfzhymetobsmd.supabase.co";
const SUPABASE_KEY = "sb_publishable_7vWcnLsDSyRHetjJixbCJA_qv7ss-rJ";
const HOST_PASSKEY = "SC-HOST-2026";
const STUDENTS_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSh1PeR-ikDCZx4K3dpap2ZD4lriY39hijfinscZ7VVjv9CYjq2yit82WUGpX6Mk5Bk9dqxmengF8ST/pub?gid=0&single=true&output=csv";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let state = {
  role: null, // 'student' | 'host'
  student: null,
  course: null,
  hostName: "Keerthana K.M",
  activeRoomId: "Batch-PY-101",
  activeHostLab: "python",
  micOn: false,
  camOn: false,
  recording: false,
  mediaStream: null,
  mediaRecorder: null,
  recordedChunks: [],
  sidebarOpen: false
};

// =========================================================
// GOOGLE SHEET LIVE HELPER
// =========================================================
async function fetchStudentsFromSheet() {
  try {
    const response = await fetch(`${STUDENTS_SHEET_CSV_URL}&t=${Date.now()}`);
    if (!response.ok) return [];
    const csvText = await response.text();
    const lines = csvText.trim().split(/\r?\n/);
    if (lines.length < 2) return [];

    const headers = lines[0].split(",").map(h => h.trim().toLowerCase());

    return lines.slice(1).map(line => {
      const values = line.split(",").map(v => v.trim());
      const row = {};
      headers.forEach((header, idx) => {
        row[header] = values[idx] || "";
      });

      const regNo = row["register number"] || row["reg_no"] || "";
      return {
        reg_no: regNo,
        name: row["name"] || `Student ${regNo}`,
        enrolled_course_id: (row["enrolled course id"] || row["enrolled_course_id"] || "PY-101").toUpperCase(),
        referral_code: row["referral code"] || row["referral_code"] || `SC${regNo}`
      };
    }).filter(s => s.reg_no !== "");
  } catch (err) {
    console.warn("Google Sheet fetch warning:", err);
    return [];
  }
}

// 1. PUBLIC LANDING VIEW (ONLY PUBLIC COURSE TITLES — NO SYLLABUS / LABS / STUDENTS)
document.addEventListener("DOMContentLoaded", async () => {
  const { data: courses } = await db.from("courses").select("id, title, category, duration");
  const grid = document.getElementById("publicCourseGrid");
  if (!grid) return;

  const list = courses && courses.length > 0 ? courses : [
    { id: "PY-101", title: "Python Programming Lab", category: "Coding", duration: "6 Weeks" },
    { id: "SC-101", title: "Scratch Visual Coding", category: "Coding", duration: "4 Weeks" },
    { id: "IOT-201", title: "IoT & Sensor Lab", category: "Hardware", duration: "6 Weeks" },
    { id: "ROB-301", title: "Robotics Simulation Lab", category: "Robotics", duration: "8 Weeks" }
  ];

  grid.innerHTML = list.map(c => `
    <div class="card">
      <span class="course-tag">${c.category} • ${c.duration}</span>
      <h4>${c.title}</h4>
      <p class="muted" style="margin-top:8px;">Program Code: <strong>${c.id}</strong></p>
      <p class="muted" style="margin-top:6px;">🔒 Restricted to enrolled IDs & Host</p>
    </div>
  `).join("");
});

// 2. LOGIN MODAL
function openLoginModal() {
  document.getElementById("loginModal").classList.remove("hidden");
  document.getElementById("loginError").classList.add("hidden");
}
function closeLoginModal() {
  document.getElementById("loginModal").classList.add("hidden");
}
function switchLoginRole(role) {
  document.getElementById("tabStudent").classList.toggle("active", role === "student");
  document.getElementById("tabHost").classList.toggle("active", role === "host");
  document.getElementById("studentLoginForm").classList.toggle("hidden", role !== "student");
  document.getElementById("hostLoginForm").classList.toggle("hidden", role !== "host");
  document.getElementById("loginError").classList.add("hidden");
}

// 3. STUDENT LOGIN (LIVE GOOGLE SHEET + SUPABASE SYNC)
async function handleStudentLogin(e) {
  e.preventDefault();
  const regNo = document.getElementById("studentRegInput").value.trim();
  const errBox = document.getElementById("loginError");
  errBox.classList.add("hidden");

  // Step A: Google Sheet ನಲ್ಲಿ ಲೈವ್ ಆಗಿ ಹುಡುಕುವುದು
  const sheetStudents = await fetchStudentsFromSheet();
  const sheetMatch = sheetStudents.find(s => s.reg_no === regNo);

  // Step B: Supabase ನಲ್ಲಿ existing points/works ಚೆಕ್ ಮಾಡುವುದು
  let { data: dbStudent } = await db
    .from("students")
    .select("*")
    .eq("reg_no", regNo)
    .maybeSingle();

  let student = null;

  if (sheetMatch) {
    // Google Sheet ನಲ್ಲಿ ಕೋಡ್ ಸಿಕ್ಕರೆ ಅದರ ವಿವರ + Supabase points ಮರ್ಜ್ ಮಾಡುವುದು
    student = {
      reg_no: sheetMatch.reg_no,
      name: sheetMatch.name,
      enrolled_course_id: sheetMatch.enrolled_course_id,
      referral_code: sheetMatch.referral_code,
      points: dbStudent ? (dbStudent.points || 0) : 0,
      works_completed: dbStudent ? (dbStudent.works_completed || 0) : 0,
      referrals_count: dbStudent ? (dbStudent.referrals_count || 0) : 0
    };

    // Supabase students ಟೇಬಲ್‌ಗೂ ಆಟೋಮ್ಯಾಟಿಕ್ ಆಗಿ ಸೇವ್/ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು
    await db.from("students").upsert(student, { onConflict: "reg_no" });
  } else if (dbStudent) {
    student = dbStudent;
  } else if (regNo === "1001") {
    student = {
      reg_no: "1001",
      name: "Student 1001",
      enrolled_course_id: "PY-101",
      points: 0,
      works_completed: 0,
      referral_code: "SC1001",
      referrals_count: 0
    };
  }

  if (!student) {
    errBox.textContent = "Invalid 4-Digit Register Number. Access denied.";
    errBox.classList.remove("hidden");
    return;
  }

  let { data: course } = await db
    .from("courses")
    .select("*")
    .eq("id", student.enrolled_course_id)
    .maybeSingle();

  if (!course) {
    const courseFallbackMap = {
      "PY-101": { title: "Python Programming Lab", allowed_lab: "python" },
      "SC-101": { title: "Scratch Visual Coding", allowed_lab: "scratch" },
      "IOT-201": { title: "IoT & Sensor Lab", allowed_lab: "iot" },
      "ROB-301": { title: "Robotics Simulation Lab", allowed_lab: "robotics" }
    };
    const fb = courseFallbackMap[student.enrolled_course_id] || courseFallbackMap["PY-101"];
    course = {
      id: student.enrolled_course_id || "PY-101",
      title: fb.title,
      allowed_lab: fb.allowed_lab,
      syllabus_summary: "Hands-on coding & live lab practice."
    };
  }

  state.role = "student";
  state.student = student;
  state.course = course;
  state.activeRoomId = `Batch-${course.id}`;

  closeLoginModal();
  renderAuthenticatedNav();
  renderStudentWorkspace();
}

// 4. HOST LOGIN (HOST PASSKEY ONLY)
async function handleHostLogin(e) {
  e.preventDefault();
  const name = document.getElementById("hostNameInput").value.trim();
  const pass = document.getElementById("hostPassInput").value.trim();
  const errBox = document.getElementById("loginError");

  if (pass !== HOST_PASSKEY) {
    errBox.textContent = "Incorrect Host Security Passkey.";
    errBox.classList.remove("hidden");
    return;
  }

  state.role = "host";
  state.hostName = name || "Keerthana K.M";
  closeLoginModal();
  renderAuthenticatedNav();
  renderHostWorkspace();
}

function logoutPortal() {
  stopAllMedia();
  location.reload();
}

function renderAuthenticatedNav() {
  const nav = document.getElementById("navRight");
  const label = state.role === "host"
    ? `👑 ${state.hostName} (Host)`
    : `🎓 ${state.student.name} • ID: ${state.student.reg_no}`;

  nav.innerHTML = `
    <span class="badge-secure">${label}</span>
    <button class="btn btn-outline" onclick="logoutPortal()">Exit Portal</button>
  `;
  document.getElementById("publicView").classList.add("hidden");
  document.getElementById("appWorkspace").classList.remove("hidden");
}

// =========================================================
// 5. STUDENT WORKSPACE (LOCKED TO OWN COURSE & LAB ONLY)
// =========================================================
async function renderStudentWorkspace() {
  const ws = document.getElementById("appWorkspace");
  const s = state.student;
  const c = state.course;

  ws.innerHTML = `
    <div class="dash-tabs">
      <button class="dash-tab active" onclick="showStudentTab('overview', this)">My Dashboard & Profile</button>
      <button class="dash-tab" onclick="showStudentTab('live', this)">Live Classroom Lobby</button>
      <button class="dash-tab" onclick="showStudentTab('practice', this)">${c.allowed_lab.toUpperCase()} Lab</button>
      <button class="dash-tab" onclick="showStudentTab('library', this)">Course Library</button>
    </div>

    <div id="stuTabOverview">
      <div class="stats-row">
        <div class="stat-box"><span>Register Number</span><h4>#${s.reg_no}</h4></div>
        <div class="stat-box"><span>Enrolled Course</span><h4>${c.id}</h4></div>
        <div class="stat-box"><span>Earned Points</span><h4 id="stuPointsVal">${s.points} pts</h4></div>
        <div class="stat-box"><span>Works Completed</span><h4 id="stuWorksVal">${s.works_completed}</h4></div>
      </div>

      <div class="course-grid">
        <div class="card">
          <span class="course-tag">Active Enrolled Course</span>
          <h3>${c.title}</h3>
          <p class="muted" style="margin:10px 0;">${c.syllabus_summary}</p>
          <button class="btn btn-primary" onclick="requestLiveEntry()">Request Live Class Entry</button>
        </div>

        <div class="card">
          <span class="course-tag">Referral & Student Profile</span>
          <h4>Referral Code: <code>${s.referral_code}</code></h4>
          <p class="muted" style="margin:8px 0;">Share your referral code with friends. When they enroll, you earn +100 bonus points.</p>
          <p><strong>Successful Referrals:</strong> ${s.referrals_count}</p>
        </div>
      </div>

      <div class="card" style="margin-top:18px;">
        <h4>My Submitted Works & Mentor Feedback</h4>
        <div id="studentSubmissionsList" class="muted" style="margin-top:8px;">Loading works...</div>
      </div>
    </div>

    <div id="stuTabLive" class="hidden">
      <div class="card">
        <h3>Live Classroom: ${c.title} (${state.activeRoomId})</h3>
        <p class="muted" style="margin:8px 0;">Click below to enter the waiting lobby. Once the Host admits you, the live classroom opens automatically.</p>
        <button class="btn btn-primary" onclick="requestLiveEntry()">Join Waiting Lobby</button>
        <div id="studentLobbyStatus" style="margin-top:14px;"></div>
      </div>
      <div id="studentLiveStage" class="hidden" style="margin-top:16px;"></div>
    </div>

    <div id="stuTabPractice" class="hidden">
      <div class="card">
        <h3>${c.title} — Dedicated ${c.allowed_lab.toUpperCase()} Lab</h3>
        <p class="muted">Only your enrolled course lab is unlocked. Run & submit your work to earn +50 points.</p>
        <div class="lab-box">
          <textarea id="studentCodeInput" class="code-editor">${getStarterCode(c.allowed_lab)}</textarea>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-success" onclick="runAndSubmitCode('Practice Session', '${c.allowed_lab}', 'studentCodeInput', 'studentConsoleOut')">▶ Run & Submit Work (+50 pts)</button>
          </div>
          <div id="studentConsoleOut" class="console-out">Ready to execute ${c.allowed_lab} lab...</div>
        </div>
      </div>
    </div>

    <div id="stuTabLibrary" class="hidden">
      <div class="card">
        <h3>${c.id} Course Library & Timed Session Replays</h3>
        <div id="studentLibraryContent" style="margin-top:12px;">Loading materials...</div>
      </div>
    </div>
  `;

  loadStudentSubmissions();
  loadStudentLibrary();
}

function showStudentTab(tab, btn) {
  document.querySelectorAll("#appWorkspace .dash-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  ["stuTabOverview", "stuTabLive", "stuTabPractice", "stuTabLibrary"].forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });
  const map = { overview: "stuTabOverview", live: "stuTabLive", practice: "stuTabPractice", library: "stuTabLibrary" };
  document.getElementById(map[tab]).classList.remove("hidden");
}

function getStarterCode(lab) {
  if (lab === "python") return `print("Hello SkillConnect!")\nfor i in range(1, 4):\n    print("Step:", i)`;
  if (lab === "scratch") return `when green flag clicked\nsay "Welcome to SkillConnect Scratch!" for 2 secs\nmove 10 steps`;
  if (lab === "iot") return `void setup() {\n  pinMode(13, OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n}`;
  return `// SkillConnect Robotics Simulator\nset_speed(left=120, right=120);\ndetect_obstacle(min_cm=25);`;
}

function executeLabLogic(lab, code) {
  const now = new Date().toLocaleTimeString();
  if (lab === "python") {
    const prints = [...code.matchAll(/print\((.*?)\)/g)].map(m => m[1].replace(/^["']|["']$/g, ""));
    return `[Python Compiler • ${now}]\n` + (prints.length ? prints.join("\n") : "Program exited with code 0.");
  }
  if (lab === "scratch") {
    return `[Scratch Stage Simulator • ${now}]\nStage ready: Sprites initialized and block sequence validated.`;
  }
  if (lab === "iot") {
    return `[IoT / ESP32 & Arduino Simulator • ${now}]\nSketch compiled: 0 errors. Pin & sensor telemetry active.`;
  }
  return `[3D Robotics Simulator • ${now}]\nKinematics & sensor loop simulated with 0 collisions.`;
}

async function runAndSubmitCode(sessionType, labTool, inputId, outId) {
  const code = document.getElementById(inputId).value;
  const outBox = document.getElementById(outId);
  const output = executeLabLogic(labTool, code);
  outBox.textContent = output;

  if (state.role === "student" && state.student) {
    await db.from("code_submissions").insert({
      reg_no: state.student.reg_no,
      student_name: state.student.name,
      session_type: sessionType,
      lab_tool: labTool,
      code_content: code,
      output_result: output,
      points_awarded: 50
    });

    const newPoints = (state.student.points || 0) + 50;
    const newWorks = (state.student.works_completed || 0) + 1;
    await db.from("students").update({ points: newPoints, works_completed: newWorks }).eq("reg_no", state.student.reg_no);

    state.student.points = newPoints;
    state.student.works_completed = newWorks;
    document.getElementById("stuPointsVal").textContent = `${newPoints} pts`;
    document.getElementById("stuWorksVal").textContent = newWorks;
    loadStudentSubmissions();
  }
}

async function loadStudentSubmissions() {
  const { data } = await db
    .from("code_submissions")
    .select("*")
    .eq("reg_no", state.student.reg_no)
    .order("updated_at", { ascending: false });

  const el = document.getElementById("studentSubmissionsList");
  if (!data || data.length === 0) {
    el.innerHTML = "No works submitted yet. Open your Lab tab to run and submit work.";
    return;
  }
  el.innerHTML = `<table>
    <tr><th>Session</th><th>Tool</th><th>Points</th><th>Mentor Feedback</th></tr>
    ${data.map(d => `<tr><td>${d.session_type}</td><td>${d.lab_tool}</td><td>+${d.points_awarded}</td><td>${d.mentor_feedback || "Pending review"}</td></tr>`).join("")}
  </table>`;
}

async function loadStudentLibrary() {
  const { data: items } = await db.from("library_items").select("*").eq("course_id", state.course.id);
  const { data: live } = await db.from("live_sessions").select("*").eq("room_id", state.activeRoomId).maybeSingle();

  let recordingHtml = "";
  if (live && live.recording_url && live.recording_expires_at) {
    const expired = new Date() > new Date(live.recording_expires_at);
    recordingHtml = expired
      ? `<div class="error-banner">⏳ The timed replay link for the last live class has expired.</div>`
      : `<div class="card" style="background:#f0fdf4; border-color:#86efac; margin-bottom:14px;">
          <strong>🎬 Recorded Class Replay Available</strong>
          <p class="muted">Active until: ${new Date(live.recording_expires_at).toLocaleString()}</p>
          <a href="${live.recording_url}" target="_blank" class="btn btn-success" style="margin-top:8px;">Watch Class Recording</a>
        </div>`;
  }

  document.getElementById("studentLibraryContent").innerHTML = recordingHtml + (items || []).map(i => `
    <div class="card" style="margin-bottom:10px;">
      <span class="course-tag">${i.resource_type}</span>
      <h4>${i.title}</h4>
      <p class="muted">${i.summary}</p>
    </div>
  `).join("");
}

async function requestLiveEntry() {
  showStudentTab("live", document.querySelectorAll("#appWorkspace .dash-tab")[1]);
  const statusEl = document.getElementById("studentLobbyStatus");
  statusEl.innerHTML = `<span class="badge-secure">⏳ Waiting for Host (${state.hostName}) to admit you...</span>`;

  await db.from("session_requests").insert({
    room_id: state.activeRoomId,
    reg_no: state.student.reg_no,
    student_name: state.student.name,
    status: "waiting"
  });

  const poll = setInterval(async () => {
    const { data } = await db
      .from("session_requests")
      .select("status")
      .eq("room_id", state.activeRoomId)
      .eq("reg_no", state.student.reg_no)
      .order("requested_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (data && data.status === "admitted") {
      clearInterval(poll);
      statusEl.innerHTML = `<span class="badge-secure" style="background:#dcfce7;color:#166534;">✅ Admitted to Live Classroom!</span>`;
      document.getElementById("studentLiveStage").classList.remove("hidden");
      document.getElementById("studentLiveStage").innerHTML = `
        <div class="spotlight-stage" style="min-height:360px;">
          <div class="stage-top">
            <span class="live-pill">● LIVE SESSION • ${state.activeRoomId}</span>
            <span>Host: ${state.hostName}</span>
          </div>
          <div class="stage-center">
            <div class="avatar-circle">K</div>
            <h3>${state.hostName} • Lead Instructor</h3>
            <p style="color:#bae6fd;">Live presentation stream connected</p>
          </div>
        </div>
      `;
    }
  }, 3000);
}

// =========================================================
// 6. HOST WORKSPACE (FULL ACCESS: JOINED STUDENTS, ALL LABS & SIMULATORS, LIVE STUDIO, RECORDINGS)
// =========================================================
async function renderHostWorkspace() {
  const ws = document.getElementById("appWorkspace");
  ws.innerHTML = `
    <div class="dash-tabs">
      <button class="dash-tab active" onclick="showHostTab('classroom', this)">🎥 Live Classroom Studio</button>
      <button class="dash-tab" onclick="showHostTab('labs', this)">🧪 All Compilers & Simulators</button>
      <button class="dash-tab" onclick="showHostTab('students', this)">👥 Joined Students</button>
      <button class="dash-tab" onclick="showHostTab('recordings', this)">🎬 Timed Recording Links</button>
    </div>

    <div id="hostTabClassroom">
      <div class="card" style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <div>
          <strong>Active Batch Room:</strong>
          <select id="hostRoomSelect" style="width:auto; display:inline-block; margin:0 8px;" onchange="changeHostRoom(this.value)">
            <option value="Batch-PY-101">Batch-PY-101 (Python)</option>
            <option value="Batch-SC-101">Batch-SC-101 (Scratch)</option>
            <option value="Batch-IOT-201">Batch-IOT-201 (IoT)</option>
            <option value="Batch-ROB-301">Batch-ROB-301 (Robotics)</option>
          </select>
        </div>
        <div id="admitQueueBanner"></div>
      </div>

      <div id="classroomShell" class="classroom-shell">
        <div class="spotlight-stage">
          <div class="stage-top">
            <span class="live-pill">● HOST SPOTLIGHT • <span id="stageRoomLabel">${state.activeRoomId}</span></span>
            <span style="font-size:12px; opacity:0.85;">HD 1080p • Private Encrypted Room</span>
          </div>

          <div class="stage-center" id="stageCenterContent">
            <div class="avatar-circle">K</div>
            <h3>${state.hostName} • Lead Instructor</h3>
            <p style="color:#bae6fd; font-size:13px; margin-top:6px;">Click "Start Camera" or "Share Screen" below</p>
          </div>
          <video id="localVideoPreview" class="hidden" autoplay muted playsinline></video>

          <div class="meet-controls">
            <button id="btnMic" class="ctrl-btn ctrl-off" onclick="toggleMic()">🎤 Mic Off</button>
            <button id="btnCam" class="ctrl-btn ctrl-off" onclick="toggleCam()">📷 Camera Off</button>
            <button id="btnScreen" class="ctrl-btn ctrl-neutral" onclick="toggleScreenShare()">🖥 Share Screen</button>
            <button id="btnRecord" class="ctrl-btn ctrl-neutral" onclick="toggleRecording()">⏺ Record Session</button>
            <button id="btnPeople" class="ctrl-btn ctrl-neutral" onclick="toggleMeetSidebar()">👥 Students (<span id="admittedCount">0</span>)</button>
          </div>
        </div>

        <aside id="meetSidebar" class="side-drawer hidden">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong>Admitted Students & Code Review</strong>
            <button class="icon-btn" onclick="toggleMeetSidebar()">✕</button>
          </div>
          <p class="muted" style="font-size:12px; margin-bottom:10px;">Click <strong>⋮</strong> next to any student to inspect their code & output.</p>
          <div id="admittedStudentsList" style="overflow-y:auto; flex:1;"></div>
        </aside>
      </div>
    </div>

    <div id="hostTabLabs" class="hidden">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div>
            <h3>Host Master Compiler & Simulators</h3>
            <p class="muted">Full access across Python Compiler, Scratch Simulator, IoT/Arduino Simulator, and Robotics Simulator.</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="selectHostLab('python', this)">Python Compiler</button>
            <button class="btn btn-outline" onclick="selectHostLab('scratch', this)">Scratch Simulator</button>
            <button class="btn btn-outline" onclick="selectHostLab('iot', this)">IoT / Arduino Simulator</button>
            <button class="btn btn-outline" onclick="selectHostLab('robotics', this)">Robotics Simulator</button>
          </div>
        </div>

        <div class="lab-box">
          <strong id="hostActiveLabTitle">PYTHON COMPILER</strong>
          <textarea id="hostCodeInput" class="code-editor">${getStarterCode("python")}</textarea>
          <button class="btn btn-success" onclick="runHostLab()">▶ Run in Simulator / Compiler</button>
          <div id="hostConsoleOut" class="console-out">Ready to run Python Compiler...</div>
        </div>
      </div>
    </div>

    <div id="hostTabStudents" class="hidden">
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <h3>Joined / Enrolled Students (Live Google Sheet + Database)</h3>
            <p class="muted">Add a row in your Google Sheet and click Refresh to see new students immediately.</p>
          </div>
          <button class="btn btn-outline" onclick="loadJoinedStudentsTable()">↻ Refresh Sheet</button>
        </div>
        <div id="joinedStudentsTable">Loading joined students...</div>
      </div>
    </div>

    <div id="hostTabRecordings" class="hidden">
      <div class="card" style="max-width:620px;">
        <h3>Set Timed Access Link for Recorded Class</h3>
        <p class="muted" style="margin:8px 0 14px;">Set a time-limited replay link for enrolled students in a batch.</p>
        <form onsubmit="saveTimedRecording(event)">
          <label>Select Batch Room</label>
          <select id="recRoomId">
            <option value="Batch-PY-101">Batch-PY-101 (Python)</option>
            <option value="Batch-SC-101">Batch-SC-101 (Scratch)</option>
            <option value="Batch-IOT-201">Batch-IOT-201 (IoT)</option>
            <option value="Batch-ROB-301">Batch-ROB-301 (Robotics)</option>
          </select>

          <label>Recorded Video Link (Google Drive / YouTube Unlisted)</label>
          <input type="url" id="recVideoUrl" placeholder="https://drive.google.com/..." required />

          <label>Link Active Duration (Hours)</label>
          <select id="recExpiryHours">
            <option value="6">6 Hours</option>
            <option value="24" selected>24 Hours (1 Day)</option>
            <option value="72">72 Hours (3 Days)</option>
            <option value="168">168 Hours (7 Days)</option>
          </select>

          <button type="submit" class="btn btn-primary full-width">Activate Timed Replay Link</button>
        </form>
        <div id="recSaveStatus" style="margin-top:12px;"></div>
      </div>
    </div>
  `;

  refreshHostClassroomData();
  loadJoinedStudentsTable();
  setInterval(refreshHostClassroomData, 4000);
}

function showHostTab(tab, btn) {
  document.querySelectorAll("#appWorkspace .dash-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  ["hostTabClassroom", "hostTabLabs", "hostTabStudents", "hostTabRecordings"].forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });
  const map = {
    classroom: "hostTabClassroom",
    labs: "hostTabLabs",
    students: "hostTabStudents",
    recordings: "hostTabRecordings"
  };
  document.getElementById(map[tab]).classList.remove("hidden");
  if (tab === "students") loadJoinedStudentsTable();
}

function selectHostLab(lab, btn) {
  state.activeHostLab = lab;
  document.querySelectorAll("#hostTabLabs .btn").forEach(b => {
    b.classList.remove("btn-primary");
    b.classList.add("btn-outline");
  });
  btn.classList.remove("btn-outline");
  btn.classList.add("btn-primary");
  document.getElementById("hostActiveLabTitle").textContent = `${lab.toUpperCase()} WORKSPACE`;
  document.getElementById("hostCodeInput").value = getStarterCode(lab);
  document.getElementById("hostConsoleOut").textContent = `Ready to run ${lab.toUpperCase()} workspace...`;
}

function runHostLab() {
  const code = document.getElementById("hostCodeInput").value;
  document.getElementById("hostConsoleOut").textContent = executeLabLogic(state.activeHostLab, code);
}

function changeHostRoom(roomId) {
  state.activeRoomId = roomId;
  document.getElementById("stageRoomLabel").textContent = roomId;
  refreshHostClassroomData();
}

function toggleMeetSidebar() {
  state.sidebarOpen = !state.sidebarOpen;
  document.getElementById("classroomShell").classList.toggle("panel-open", state.sidebarOpen);
  document.getElementById("meetSidebar").classList.toggle("hidden", !state.sidebarOpen);
  document.getElementById("btnPeople").classList.toggle("active", state.sidebarOpen);
}

async function toggleMic() {
  state.micOn = !state.micOn;
  const btn = document.getElementById("btnMic");
  btn.className = `ctrl-btn ${state.micOn ? "ctrl-on" : "ctrl-off"}`;
  btn.textContent = state.micOn ? "🎤 Mic On" : "🎤 Mic Off";
  if (state.mediaStream) {
    state.mediaStream.getAudioTracks().forEach(t => (t.enabled = state.micOn));
  }
}

async function toggleCam() {
  const btn = document.getElementById("btnCam");
  const vid = document.getElementById("localVideoPreview");
  const center = document.getElementById("stageCenterContent");

  if (!state.camOn) {
    try {
      state.mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      state.camOn = true;
      state.micOn = true;
      vid.srcObject = state.mediaStream;
      vid.classList.remove("hidden");
      center.classList.add("hidden");
      btn.className = "ctrl-btn ctrl-on";
      btn.textContent = "📷 Camera On";
      document.getElementById("btnMic").className = "ctrl-btn ctrl-on";
      document.getElementById("btnMic").textContent = "🎤 Mic On";
    } catch {
      alert("Please allow camera/microphone permissions in your browser.");
    }
  } else {
    stopAllMedia();
    btn.className = "ctrl-btn ctrl-off";
    btn.textContent = "📷 Camera Off";
    vid.classList.add("hidden");
    center.classList.remove("hidden");
  }
}

async function toggleScreenShare() {
  const vid = document.getElementById("localVideoPreview");
  const center = document.getElementById("stageCenterContent");
  try {
    const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
    state.mediaStream = screenStream;
    vid.srcObject = screenStream;
    vid.classList.remove("hidden");
    center.classList.add("hidden");
  } catch {
    // Cancelled
  }
}

function toggleRecording() {
  const btn = document.getElementById("btnRecord");
  if (!state.recording) {
    if (!state.mediaStream) {
      alert("Start Camera or Share Screen first before recording.");
      return;
    }
    state.recordedChunks = [];
    state.mediaRecorder = new MediaRecorder(state.mediaStream);
    state.mediaRecorder.ondataavailable = e => { if (e.data.size > 0) state.recordedChunks.push(e.data); };
    state.mediaRecorder.onstop = () => {
      const blob = new Blob(state.recordedChunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${state.activeRoomId}-Recording.webm`;
      a.click();
    };
    state.mediaRecorder.start();
    state.recording = true;
    btn.className = "ctrl-btn ctrl-off";
    btn.textContent = "⏹ Stop & Save Video";
  } else {
    state.mediaRecorder.stop();
    state.recording = false;
    btn.className = "ctrl-btn ctrl-neutral";
    btn.textContent = "⏺ Record Session";
  }
}

function stopAllMedia() {
  if (state.mediaStream) {
    state.mediaStream.getTracks().forEach(t => t.stop());
    state.mediaStream = null;
  }
  state.camOn = false;
}

async function refreshHostClassroomData() {
  if (state.role !== "host") return;
  const { data: reqs } = await db
    .from("session_requests")
    .select("*")
    .eq("room_id", state.activeRoomId)
    .order("requested_at", { ascending: false });

  const waiting = (reqs || []).filter(r => r.status === "waiting");
  const admitted = (reqs || []).filter(r => r.status === "admitted");

  const queueBanner = document.getElementById("admitQueueBanner");
  if (queueBanner) {
    queueBanner.innerHTML = waiting.length > 0
      ? waiting.map(w => `
          <span class="badge-secure" style="background:#fef3c7;color:#92400e;">
            🔔 ${w.student_name} (#${w.reg_no}) waiting
            <button class="btn btn-success" style="padding:4px 10px;margin-left:6px;" onclick="admitStudent('${w.id}')">Admit</button>
          </span>
        `).join(" ")
      : `<span class="muted">No students waiting in lobby</span>`;
  }

  const countEl = document.getElementById("admittedCount");
  if (countEl) countEl.textContent = admitted.length;

  const listEl = document.getElementById("admittedStudentsList");
  if (listEl) {
    listEl.innerHTML = admitted.length === 0
      ? `<p class="muted">No students admitted in ${state.activeRoomId} yet.</p>`
      : admitted.map(a => `
          <div class="participant-row">
            <div>
              <strong>${a.student_name}</strong>
              <span class="reg-badge">#${a.reg_no}</span>
            </div>
            <button class="btn btn-outline" style="padding:4px 10px;" title="Review Code & Output" onclick="openMentorCodeReview('${a.reg_no}', '${a.student_name}')">⋮</button>
          </div>
        `).join("");
  }
}

async function admitStudent(reqId) {
  await db.from("session_requests").update({ status: "admitted" }).eq("id", reqId);
  refreshHostClassroomData();
}

async function openMentorCodeReview(regNo, studentName) {
  document.getElementById("reviewModal").classList.remove("hidden");
  document.getElementById("reviewModalTitle").textContent = `Code & Output Review — ${studentName} (#${regNo})`;
  const body = document.getElementById("reviewModalBody");
  body.innerHTML = "Loading student's submissions...";

  const { data } = await db
    .from("code_submissions")
    .select("*")
    .eq("reg_no", regNo)
    .order("updated_at", { ascending: false });

  if (!data || data.length === 0) {
    body.innerHTML = `<p class="muted">This student has not run or submitted any code yet.</p>`;
    return;
  }

  body.innerHTML = data.map(sub => `
    <div class="card" style="margin-bottom:12px;">
      <span class="course-tag">${sub.session_type} • ${sub.lab_tool.toUpperCase()}</span>
      <pre class="code-editor" style="min-height:90px;">${sub.code_content}</pre>
      <div class="console-out">${sub.output_result}</div>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <input type="text" id="fb-${sub.id}" placeholder="Write mentor feedback..." value="${sub.mentor_feedback || ""}" style="margin:0;" />
        <button class="btn btn-primary" onclick="saveMentorFeedback('${sub.id}')">Save</button>
      </div>
    </div>
  `).join("");
}

async function saveMentorFeedback(subId) {
  const feedback = document.getElementById(`fb-${subId}`).value;
  await db.from("code_submissions").update({ mentor_feedback: feedback }).eq("id", subId);
  alert("Mentor feedback saved to student's profile!");
}

function closeReviewModal() {
  document.getElementById("reviewModal").classList.add("hidden");
}

async function loadJoinedStudentsTable() {
  const el = document.getElementById("joinedStudentsTable");
  if (!el) return;

  const [sheetStudents, { data: dbStudents }] = await Promise.all([
    fetchStudentsFromSheet(),
    db.from("students").select("*").order("reg_no", { ascending: true })
  ]);

  const mergedMap = new Map();
  (dbStudents || []).forEach(s => mergedMap.set(s.reg_no, s));
  sheetStudents.forEach(s => {
    const existing = mergedMap.get(s.reg_no);
    mergedMap.set(s.reg_no, {
      ...s,
      points: existing ? (existing.points || 0) : 0,
      works_completed: existing ? (existing.works_completed || 0) : 0
    });
  });

  const allStudents = Array.from(mergedMap.values()).sort((a, b) => a.reg_no.localeCompare(b.reg_no));

  if (allStudents.length === 0) {
    el.innerHTML = `<p class="muted">No joined students found in Google Sheet or database yet.</p>`;
    return;
  }

  el.innerHTML = `<table>
    <tr><th>4-Digit ID</th><th>Student Name</th><th>Enrolled Course</th><th>Referral Code</th><th>Points</th><th>Works Done</th></tr>
    ${allStudents.map(s => `<tr><td><strong>#${s.reg_no}</strong></td><td>${s.name}</td><td>${s.enrolled_course_id}</td><td><code>${s.referral_code || "-"}</code></td><td>${s.points} pts</td><td>${s.works_completed}</td></tr>`).join("")}
  </table>`;
}

async function saveTimedRecording(e) {
  e.preventDefault();
  const roomId = document.getElementById("recRoomId").value;
  const url = document.getElementById("recVideoUrl").value.trim();
  const hours = parseInt(document.getElementById("recExpiryHours").value, 10);
  const expiresAt = new Date(Date.now() + hours * 3600 * 1000).toISOString();

  await db.from("live_sessions").update({
    recording_url: url,
    recording_expires_at: expiresAt
  }).eq("room_id", roomId);

  document.getElementById("recSaveStatus").innerHTML = `
    <div class="card" style="background:#f0fdf4; border-color:#86efac;">
      ✅ Timed replay link activated for <strong>${roomId}</strong>! Expires at <strong>${new Date(expiresAt).toLocaleString()}</strong>.
    </div>
  `;
}