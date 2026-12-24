// =========================================================
// GOOGLE SHEETS CSV INTEGRATION (SkillConnect Backend)
// =========================================================
const ADMISSION_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSh1PeR-ikDCZx4K3dpap2ZD4lriY39hijfinscZ7VVjv9CYjq2yit82WUGpX6Mk5Bk9dqxmengF8ST/pub?gid=969622715&single=true&output=csv";

const VIDEO_LINKS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQPNPux_qVK3kGllnmGuyUrIsLsZQKgxloxHX2tE8W_VTekOTi6oRhxtN90HorggmYpiN23QinsyHwJ/pub?gid=0&single=true&output=csv";

const LIVE_CLASS_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vTUtKh7VA63yfsNBvGVd43mi_QTLK0HjVOn9J3GxOO5fbmvbdht0nsXYrBjosK1MBKDJju1h07koz51/pub?gid=0&single=true&output=csv";

const HOST_PASSCODE = "SC-HOST-26";

const COURSE_CATALOG = {
  BC: {
    code: "BC",
    name: "Basics of Computer",
    track: "computer",
    labType: "computer",
    duration: "4 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Identify computer parts (hardware & software)",
      "Organize files, folders & typing controls",
      "Follow safe online & password privacy habits"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Computer Parts & Logic Steps",
        prompt: "In your notebook, draw a computer and write 3 simple steps to organize your school folders cleanly.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Folder Naming & Typing Practice",
        prompt: "Write 3 clean folder names for your subjects and practice typing neat notes in the practice area.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Smart Safety Checklist",
        prompt: "Write 2 everyday safety habits for using computers and passwords, then upload your work!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  PE: {
    code: "PE",
    name: "Python Explorers",
    track: "python",
    labType: "python",
    duration: "6 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Write Python print, input & variable scripts",
      "Draw shapes & patterns using Python Turtle",
      "Read & fix simple SyntaxError/NameError clues"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Step-by-Step Code Recipe (Notebook)",
        prompt: "In your notebook, draw or write 4 simple step-by-step instructions to make a snack or trace a star for a friendly turtle.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Run & Tweak in Python Lab",
        prompt: "In the Lab beside you, run the starter Python code, change the printed text to your own greeting, and test it.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Creative Multi-Line Output",
        prompt: "Print 3 fun lines (your name, favorite shape or color, and a friendly message) in the Lab, then upload below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  PT: {
    code: "PT",
    name: "Python Thinkers",
    track: "python",
    labType: "python",
    duration: "6 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Use if/elif/else decisions, for & while loops",
      "Store data using lists and dictionaries",
      "Build reusable functions with parameters & return"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Decision & Loop Plan (Notebook)",
        prompt: "In your notebook, draw a simple decision flow and repeated step plan for a daily activity.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Loop & List Practice in Lab",
        prompt: "Run a repeated loop in the Lab beside you and change how many times the step runs.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Custom Output Challenge",
        prompt: "Create a custom output in the Lab showing multiple items clearly, then upload below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  PI: {
    code: "PI",
    name: "Python Innovators",
    track: "python",
    labType: "python",
    duration: "6 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Read/write files, CSV surveys & high scores",
      "Build interactive 2D games in Pygame Zero",
      "Debug step-by-step & present a capstone app"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Project Blueprint (Notebook)",
        prompt: "Sketch your mini-project screen and list the main actions your program should perform.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Build & Test in Lab",
        prompt: "Run and modify the code in the Lab beside you so it displays clear progress messages.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Polish & Summary",
        prompt: "Add a neat summary or win message in the Lab and upload your notes/photo below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  SS: {
    code: "SS",
    name: "Scratch Starters",
    track: "scratch",
    labType: "scratch",
    duration: "4 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Animate sprites using motion, looks & sound",
      "Use repeat & forever loops smoothly",
      "Build a 3-scene interactive story with broadcasts"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Storyboard Sketch (Notebook)",
        prompt: "Draw 2 story scenes in your notebook showing how your character moves and interacts.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Sprite Movement Lab",
        prompt: "Switch the Lab beside you to Scratch Simulator and test moving and resetting the sprite.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Scene Transition Idea",
        prompt: "Write how your next scene starts and what happens at the end, then upload below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  SI: {
    code: "SI",
    name: "Scratch Innovators",
    track: "scratch",
    labType: "scratch",
    duration: "4 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Add variables, scores, timers & lives to games",
      "Create clones, power-ups & multi-level mazes",
      "Build & showcase a complete capstone game"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Game Map & Rules (Notebook)",
        prompt: "Draw a game stage in your notebook with start, goal, and score/life rules.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Stage Motion Test",
        prompt: "Practice sprite movement and reset behavior in the Scratch Simulator beside you.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Extra Level Idea",
        prompt: "Plan a fun bonus challenge or level-up rule for your game and upload below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  PR: {
    code: "PR",
    name: "Prompt Engineering (AI Literacy)",
    track: "ai",
    labType: "ai",
    duration: "6 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Write clear prompts: Role, Task, Context, Format, Tone",
      "Fact-check AI answers, spot bias & hallucinations",
      "Protect privacy & build a safe AI helper playbook"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Clear Prompt Writing (Notebook)",
        prompt: "Write a clear prompt in your notebook with a clear role, task, and expected output format.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Accuracy & Clues Check",
        prompt: "Write how you verify facts and check for missing details before trusting an answer.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Responsible AI Guide",
        prompt: "Write 2 smart privacy and responsible-use rules and upload your work below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  IO: {
    code: "IO",
    name: "IoT Basics",
    track: "iot",
    labType: "iot",
    duration: "8 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Apply Sense, Think, Act & Communicate loop",
      "Read sensors & build if-then rules in simulators",
      "Connect devices & display live data on dashboards"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Smart Device Sketch (Notebook)",
        prompt: "Draw a connected sensor idea in your notebook showing what it senses and what action happens.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Sensor Trigger Steps",
        prompt: "Write the step-by-step trigger and response flow in your notes.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Live Dashboard View",
        prompt: "Sketch or describe what status card you would show on a live dashboard, then upload below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  RB: {
    code: "RB",
    name: "Robotics Basics",
    track: "robotics",
    labType: "robotics",
    duration: "10 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Program precise motion, turns & distance sensors",
      "Build obstacle-avoiding & line-following robots",
      "Prototype levers, gears & complete a mission pitch"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Robot Path Sketch (Notebook)",
        prompt: "Draw a robot path in your notebook with turns, stops, and sensor check points.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Motion & Turn Sequence",
        prompt: "Write out the movement and turning steps your robot follows to reach its target.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Mission Obstacle Twist",
        prompt: "Add an obstacle-handling step to your robot plan and upload your work below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  },
  EE: {
    code: "EE",
    name: "Everyday Electricity",
    track: "elec",
    labType: "elec",
    duration: "6 Weeks",
    hours: "26 Hrs",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    outcomes: [
      "Build series & parallel circuits in PhET safely",
      "Understand voltage, current, resistance & safety rules",
      "Audit home energy use & design a smart electric home"
    ],
    levels: [
      {
        level: 1,
        title: "Level 1 Assignment: Circuit Loop Drawing (Notebook)",
        prompt: "Draw a simple circuit loop in your notebook showing power source, switch, and load.",
        pushText: "💥 Blaster! Level 1 blasted — Upload box is now open! Upload your work to unlock Level 2!"
      },
      {
        level: 2,
        title: "Level 2 Assignment: Safe Circuit & Switch Check",
        prompt: "Write how a switch controls current safely and what to avoid around electricals.",
        pushText: "💥 Blaster! Level 2 blasted — Upload box is now open! Upload your work to unlock Level 3!"
      },
      {
        level: 3,
        title: "Level 3 Bonus Assignment: Energy-Smart Idea",
        prompt: "Write a practical way to save power at home and upload your work below!",
        pushText: "💥 Blaster! Level 3 blasted — upload your work below to earn Good Programmer!"
      }
    ]
  }
};

// Host-only 5-student batches per course (students never see batch labels)
const BATCH_CATALOG = [
  { batchId: "BC-B1", courseCode: "BC", label: "BC - Batch 1 (5 Students)", roomSlug: "bc-b1" },
  { batchId: "PE-B1", courseCode: "PE", label: "PE - Batch 1 (5 Students)", roomSlug: "pe-b1" },
  { batchId: "PE-B2", courseCode: "PE", label: "PE - Batch 2 (5 Students)", roomSlug: "pe-b2" },
  { batchId: "PT-B1", courseCode: "PT", label: "PT - Batch 1 (5 Students)", roomSlug: "pt-b1" },
  { batchId: "PI-B1", courseCode: "PI", label: "PI - Batch 1 (5 Students)", roomSlug: "pi-b1" },
  { batchId: "SS-B1", courseCode: "SS", label: "SS - Batch 1 (5 Students)", roomSlug: "ss-b1" },
  { batchId: "SI-B1", courseCode: "SI", label: "SI - Batch 1 (5 Students)", roomSlug: "si-b1" },
  { batchId: "PR-B1", courseCode: "PR", label: "PR - Batch 1 (5 Students)", roomSlug: "pr-b1" },
  { batchId: "IO-B1", courseCode: "IO", label: "IO - Batch 1 (5 Students)", roomSlug: "io-b1" },
  { batchId: "RB-B1", courseCode: "RB", label: "RB - Batch 1 (5 Students)", roomSlug: "rb-b1" },
  { batchId: "EE-B1", courseCode: "EE", label: "EE - Batch 1 (5 Students)", roomSlug: "ee-b1" }
];

// Each batch holds up to 5 students (fallback if offline)
const STUDENT_ROSTER = [
  { id: "PE001", regNo: "1", name: "Student A1", batchId: "PE-B1", enrolledIds: ["PE001"] },
  { id: "PE002", regNo: "2", name: "Student A2", batchId: "PE-B1", enrolledIds: ["PE002"] },
  { id: "PE003", regNo: "3", name: "Student A3", batchId: "PE-B1", enrolledIds: ["PE003"] },
  { id: "PE004", regNo: "4", name: "Student A4", batchId: "PE-B1", enrolledIds: ["PE004"] },
  { id: "PE005", regNo: "5", name: "Student A5", batchId: "PE-B1", enrolledIds: ["PE005"] },
  { id: "PE006", regNo: "6", name: "Student B1", batchId: "PE-B2", enrolledIds: ["PE006"] },
  { id: "PE007", regNo: "7", name: "Student B2", batchId: "PE-B2", enrolledIds: ["PE007"] },
  { id: "PT001", regNo: "8", name: "Student C1", batchId: "PT-B1", enrolledIds: ["PT001"] },
  { id: "PI001", regNo: "9", name: "Student D1", batchId: "PI-B1", enrolledIds: ["PI001"] },
  { id: "SS001", regNo: "10", name: "Student E1", batchId: "SS-B1", enrolledIds: ["SS001"] },
  { id: "SI001", regNo: "11", name: "Student F1", batchId: "SI-B1", enrolledIds: ["SI001"] }
];

const LAB_LABELS = {
  computer: "Digital Basics",
  python: "Python Compiler",
  scratch: "Scratch Simulator",
  ai: "AI Sandbox",
  iot: "IoT / Arduino Simulator",
  robotics: "Robotics Simulator",
  elec: "Circuit Simulator"
};

const appState = {
  role: null,
  student: null,
  hostName: "Keerthana",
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

const questState = {
  courseCode: "PE",
  levelOpened: false,
  currentLevel: 1,
  unlockedLevel: 1,
  completedLevels: [],
  uploadedLevels: [],
  justJumpedToLevel: null
};

const dogGreetings = [
  "Woof! Do your assignment!",
  "Try new code in the Lab!",
  "You've got this!"
];

const dogReplies = {
  assign: "🐶 Complete this level & blast to open the upload box!",
  code: "🐶 Run the code on the right and try a new line!",
  motivate: "🐶 One step at a time — you're doing great!"
};

let spokenOnceKeys = new Set();
let dogTapCount = 0;
let openHostWeekIndex = null;
let pyodidePromise = null;

// =========================================================
// CSV PARSING & GOOGLE SHEETS SYNC HELPERS
// =========================================================
function parseCSVRow(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') inQuotes = !inQuotes;
    else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else current += ch;
  }
  result.push(current.trim());
  return result;
}

async function fetchSheetObjects(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const text = await res.text();
    const lines = text.split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];
    const headers = parseCSVRow(lines[0]);
    return lines.slice(1).map((line) => {
      const cols = parseCSVRow(line);
      const obj = {};
      headers.forEach((h, i) => (obj[h || `col_${i}`] = cols[i] || ""));
      return obj;
    });
  } catch (err) {
    console.warn("Google Sheet fetch skipped:", err);
    return [];
  }
}

async function fetchStudentFromSheet(rawId) {
  const cleanId = String(rawId || "").trim().toUpperCase();
  try {
    const res = await fetch(ADMISSION_CSV_URL);
    if (!res.ok) return null;
    const csvText = await res.text();
    const rows = csvText.split(/\r?\n/).slice(1).filter(Boolean);

    for (const row of rows) {
      const cols = parseCSVRow(row);
      const regNo = cols[0] || "";
      const studentName = cols[1] || "Student";
      const studentId = (cols[2] || "").toUpperCase();
      const enrolledCourses = cols[4] || "";

      if (!studentId || studentId === "#N/A") continue;

      if (studentId === cleanId || regNo.toUpperCase() === cleanId) {
        const parsedCode = extractCourseCode(studentId) || "PE";
        const batch = inferBatchForCodeAndNumber(parsedCode, studentId);
        return {
          studentName,
          regNo: regNo || studentId,
          batchId: batch.batchId,
          allIds: enrolledCourses
            ? enrolledCourses.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean)
            : [studentId]
        };
      }
    }
    return null;
  } catch (err) {
    console.warn("Admission sheet unavailable, using local roster:", err);
    return null;
  }
}

async function syncVideoLinksFromSheet() {
  const rows = await fetchSheetObjects(VIDEO_LINKS_CSV_URL);
  if (!rows.length) return;
  const existing = getStoredRecordings();
  rows.forEach((r) => {
    const name = r["Topic"] || r["Link Name"] || r["Course"] || Object.values(r)[0] || "";
    const url = r["Video Link"] || r["Link"] || r["URL"] || Object.values(r)[1] || "";
    if (name && url && !existing.some((e) => e.driveUrl === url)) {
      addOrSaveRecordingLink({ linkName: name, driveUrl: url, days: 7 });
    }
  });
}

async function syncLiveClassInfoFromSheet(courseCode) {
  const rows = await fetchSheetObjects(LIVE_CLASS_CSV_URL);
  if (!rows.length) return;
  const match = rows.find((r) =>
    String(r["Course"] || r["Code"] || Object.values(r)[0] || "")
      .toUpperCase()
      .includes(String(courseCode || "").toUpperCase())
  );
  if (match) {
    const badge = document.getElementById("activeCourseLinkBadge");
    const statusText = match["Status"] || match["Timing"] || "Scheduled";
    if (badge) {
      badge.textContent = `Room: ${getBatchMeta(appState.activeBatchId).roomSlug} • ${statusText}`;
    }
  }
}

// =========================================================
// CORE HELPERS
// =========================================================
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
  return BATCH_CATALOG.find((b) => b.batchId === batchId) || BATCH_CATALOG[1];
}

function inferBatchForCodeAndNumber(code, idStr) {
  const numMatch = String(idStr || "").match(/(\d+)$/);
  const num = numMatch ? parseInt(numMatch[1], 10) : 1;
  const batchNumber = Math.max(1, Math.ceil(num / 5));
  const candidateId = `${code}-B${batchNumber}`;
  return (
    BATCH_CATALOG.find((b) => b.batchId === candidateId) ||
    BATCH_CATALOG.find((b) => b.courseCode === code) ||
    BATCH_CATALOG[1]
  );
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
      const color =
        evaluated.status === "Ab"
          ? "#dc2626"
          : evaluated.status === "In Class"
          ? "#0d47a1"
          : "#15803d";
      const leaveDisplay = r.inLive ? "In Live Class" : formatIstTimeOnly(r.leaveMs);

      return `
        <tr>
          <td>${r.studentId}</td>
          <td>${r.studentName}</td>
          <td>${r.batchId || "--"}</td>
          <td>${formatIstTimeOnly(r.joinMs)}</td>
          <td>${leaveDisplay}</td>
          <td>${evaluated.stayMins}m / ${evaluated.recMins}m</td>
          <td style="font-weight:700; color:${color}; cursor:pointer;" title="Click to manually toggle P / Ab" onclick="toggleAttendanceStatus('${r.studentId}', '${r.date}')">${evaluated.status}</td>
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
    v.classList.toggle("hidden", v.id !== viewId);
  });
  document.querySelectorAll("#publicNavMenu .nav-link-btn").forEach((btn) => {
    btn.classList.toggle("btn-primary", btn.dataset.view === viewId);
    btn.classList.toggle("btn-outline", btn.dataset.view !== viewId);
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
  document.getElementById("studentLoginPanel")?.classList.toggle("hidden", !isStudent);
  document.getElementById("hostLoginPanel")?.classList.toggle("hidden", isStudent);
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

async function handleStudentLogin() {
  const rawId = (document.getElementById("studentCourseIdInput")?.value || "").trim().toUpperCase();
  const msgEl = document.getElementById("loginStatusMsg");

  if (!rawId) {
    if (msgEl) {
      msgEl.style.color = "#dc2626";
      msgEl.textContent = "Please enter your Enrolled Course ID or Register Number.";
    }
    return;
  }

  if (msgEl) {
    msgEl.style.color = "#0d47a1";
    msgEl.textContent = "Verifying ID from SkillConnect Admission Sheet...";
  }

  const sheetStudent = await fetchStudentFromSheet(rawId);
  const verified = sheetStudent || resolveStudentFromInput(rawId);

  if (!verified) {
    if (msgEl) {
      msgEl.style.color = "#dc2626";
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
  syncVideoLinksFromSheet();
  enterWorkspace(initialCode, appState.activeBatchId);
}

function handleHostLogin() {
  const enteredName = (document.getElementById("hostNameInput")?.value || "").trim() || "Keerthana";
  const pass = (document.getElementById("hostPasscodeInput")?.value || "").trim();
  const msgEl = document.getElementById("loginStatusMsg");

  if (pass !== HOST_PASSCODE) {
    if (msgEl) {
      msgEl.style.color = "#dc2626";
      msgEl.textContent = "Invalid Host Passcode.";
    }
    return;
  }

  appState.role = "host";
  appState.hostName = enteredName;
  appState.student = null;
  appState.allowedCodes = Object.keys(COURSE_CATALOG);
  appState.activeBatchId = "PE-B1";
  syncVideoLinksFromSheet();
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

  document.getElementById("publicNavMenu")?.classList.remove("hidden");
  document.getElementById("topLoginBtn")?.classList.remove("hidden");
  document.getElementById("exitPortalBtn")?.classList.add("hidden");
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
    banner.classList.add("hidden");
    return;
  }

  banner.classList.remove("hidden");
  if (appState.recordingActive) {
    banner.style.background = "#dcfce7";
    banner.style.borderColor = "#15803d";
    banner.style.color = "#166534";
    textEl.textContent = "● Recording is active (720p compact stream). Click 'End Live Class' when finished.";
    btnEl.classList.add("hidden");
  } else {
    banner.style.background = "#fef3c7";
    banner.style.borderColor = "#f59e0b";
    banner.style.color = "#92400e";
    textEl.textContent = "⚠️ Reminder: Recording has not started yet. Click 'Start Recording Now' before beginning the class.";
    btnEl.classList.remove("hidden");
  }
}

function enterWorkspace(initialCode, initialBatchId) {
  showMainView("workspaceView");

  document.getElementById("publicNavMenu")?.classList.add("hidden");
  document.getElementById("topLoginBtn")?.classList.add("hidden");
  document.getElementById("exitPortalBtn")?.classList.remove("hidden");

  const studentChip = document.getElementById("studentProfileChip");
  const statusPill = document.getElementById("portalStatusPill");
  const summaryBadges = document.getElementById("workspaceSummaryBadges");
  const isHost = appState.role === "host";

  const firstTabBtn = document.getElementById("firstCourseTabBtn");
  if (firstTabBtn) {
    firstTabBtn.textContent = isHost ? "Courses" : "Enrolled Courses";
  }

  const liveLbl = document.getElementById("liveCourseSelectLabel");
  if (liveLbl) liveLbl.textContent = isHost ? "Course & Batch:" : "Enrolled Course:";

  document.querySelectorAll(".host-only-tab").forEach((btn) => {
    btn.classList.toggle("hidden", !isHost);
  });

  document.querySelectorAll(".host-only-ctrl").forEach((btn) => {
    btn.classList.toggle("hidden", !isHost);
  });

  closeLiveLabSplit();

  if (!isHost && appState.student) {
    if (studentChip) {
      studentChip.classList.remove("hidden");
      studentChip.textContent = `👤 ${appState.student.studentName} (${appState.student.allIds.join(", ")})`;
    }
    if (statusPill) statusPill.textContent = `🎓 Student • ${appState.student.regNo}`;
    document.getElementById("wsCoursesHeading").textContent = "Your Enrolled Courses";
    document.getElementById("wsCoursesSub").textContent =
      `Enrolled IDs: ${appState.student.allIds.join(", ")} — only your enrolled courses are shown.`;
    if (summaryBadges) {
      summaryBadges.innerHTML = `<span class="ws-stat-pill">${appState.allowedCodes.length} Enrolled Course(s)</span>`;
    }
  } else {
    if (studentChip) studentChip.classList.add("hidden");
    if (statusPill) statusPill.textContent = `👑 ${appState.hostName} • Host Mode`;
    document.getElementById("wsCoursesHeading").textContent = "All Courses & 5-Student Batches (Host View)";
    document.getElementById("wsCoursesSub").textContent = "Each batch runs in an isolated classroom so concurrent sessions never merge.";
    if (summaryBadges) {
      summaryBadges.innerHTML = `
        <span class="ws-stat-pill">${BATCH_CATALOG.length} Batches</span>
        <span class="ws-stat-pill">5 Seats / Batch</span>
        <span class="ws-stat-pill">Isolated Rooms</span>
      `;
    }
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

  pyBox.classList.add("hidden");
  scBox.classList.add("hidden");
  extraBox.classList.add("hidden");

  if (!allowed) {
    noAccessEl.classList.remove("hidden");
    return;
  }
  noAccessEl.classList.add("hidden");

  if (mode === "python") {
    pyBox.classList.remove("hidden");
  } else if (mode === "scratch") {
    scBox.classList.remove("hidden");
    drawCanvasSprite("scratchCanvas");
  } else {
    extraBox.classList.remove("hidden");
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

  const getTagClass = (track) => {
    if (track === "scratch") return "scratch-tag";
    if (track === "computer") return "tag-computer";
    if (track === "ai") return "tag-ai";
    if (track === "iot") return "tag-iot";
    if (track === "robotics") return "tag-robotics";
    if (track === "elec") return "tag-elec";
    return "";
  };

  if (appState.role === "host") {
    container.innerHTML = BATCH_CATALOG.map((b) => {
      const meta = COURSE_CATALOG[b.courseCode];
      const outcomesHtml = (meta.outcomes || [])
        .map((item) => `<li>${item}</li>`)
        .join("");

      return `
        <div class="batch-card track-${meta.track}">
          <img class="batch-card-bg" src="${meta.image}" alt="${meta.name}" />
          <div>
            <div class="batch-top-row">
              <span class="course-tag ${getTagClass(meta.track)}" style="margin-bottom:0;">${meta.code} • ${b.batchId}</span>
              <span class="duration-badge">${meta.hours || "26 Hrs"}</span>
            </div>
            <h4 style="margin-top:10px; font-size:17px;">${meta.name}</h4>
            <ul class="course-outcomes">${outcomesHtml}</ul>
          </div>

          <div class="batch-actions-row">
            <button type="button" class="btn btn-outline batch-launch-btn" onclick="goToBatchLive('${b.batchId}')">
              ▶ Enter Classroom
            </button>
          </div>
        </div>
      `;
    }).join("");
    return;
  }

  container.innerHTML = appState.allowedCodes
    .map((code) => {
      const meta = COURSE_CATALOG[code];
      if (!meta) return "";
      const outcomesHtml = (meta.outcomes || [])
        .map((item) => `<li>${item}</li>`)
        .join("");

      return `
        <div class="batch-card track-${meta.track}">
          <img class="batch-card-bg" src="${meta.image}" alt="${meta.name}" />
          <div>
            <div class="batch-top-row">
              <span class="course-tag ${getTagClass(meta.track)}" style="margin-bottom:0;">${meta.code}</span>
              <span class="duration-badge">${meta.hours || "26 Hrs"}</span>
            </div>
            <h4 style="margin-top:10px; font-size:17px;">${meta.name}</h4>
            <ul class="course-outcomes">${outcomesHtml}</ul>
          </div>

          <div class="batch-actions-row">
            <button type="button" class="btn btn-primary batch-launch-btn" onclick="goToCourseLive('${code}')">
              ▶ Enter Classroom
            </button>
            <button type="button" class="btn btn-outline batch-launch-btn" onclick="goToCourseAssignments('${code}')">
              📝 Assignments
            </button>
          </div>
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

window.goToCourseAssignments = function (code) {
  const assignCourseSel = document.getElementById("assignmentCourseDropdown");
  if (assignCourseSel) {
    assignCourseSel.value = code;
  }
  activateWorkspaceTab("assignmentsTab");
  renderAssignmentsForCourse(code);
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
    avatarEl.textContent = appState.hostName.charAt(0).toUpperCase() || "K";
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

  syncLiveClassInfoFromSheet(cleanCode);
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

  document.getElementById("classroomShell")?.classList.add("panel-open");
  document.getElementById("liveSplitLabPane")?.classList.remove("hidden");
  document.getElementById("liveLabBtn")?.classList.add("active-btn");

  document.getElementById("splitLabTitle").textContent = `Live Lab — ${LAB_LABELS[selectedLab] || "Lab"}`;

  const noAccess = document.getElementById("splitNoAccessBox");
  const pyArea = document.getElementById("splitPythonArea");
  const scArea = document.getElementById("splitScratchArea");
  const exArea = document.getElementById("splitExtraArea");

  pyArea.classList.add("hidden");
  scArea.classList.add("hidden");
  exArea.classList.add("hidden");

  if (!isLabAllowedForUser(selectedLab)) {
    noAccess.classList.remove("hidden");
    return;
  }
  noAccess.classList.add("hidden");

  if (selectedLab === "python") {
    pyArea.classList.remove("hidden");
  } else if (selectedLab === "scratch") {
    scArea.classList.remove("hidden");
    drawCanvasSprite("splitScratchCanvas");
  } else {
    exArea.classList.remove("hidden");
    document.getElementById("splitExtraTitle").textContent = LAB_LABELS[selectedLab];
    document.getElementById("splitExtraDesc").textContent = `${LAB_LABELS[selectedLab]} active.`;
  }
}

function closeLiveLabSplit() {
  appState.splitOpen = false;
  document.getElementById("classroomShell")?.classList.remove("panel-open");
  document.getElementById("liveSplitLabPane")?.classList.add("hidden");
  document.getElementById("liveLabBtn")?.classList.remove("active-btn");
}

function openDogChat(lineText) {
  const chatBox = document.getElementById("dogChatBox");
  const lineEl = document.getElementById("dogChatLine");
  if (!chatBox || !lineEl) return;

  lineEl.textContent = lineText;
  chatBox.classList.remove("hidden");
  chatBox.classList.remove("blaster-effect");
  void chatBox.offsetWidth;
  chatBox.classList.add("blaster-effect");
}

window.handleBubbleDogClick = function (ev, lvlNum) {
  if (ev) ev.stopPropagation();
  const greet = dogGreetings[dogTapCount % dogGreetings.length];
  dogTapCount += 1;
  openDogChat(greet);
  const dogEl = document.getElementById(`bubbleDog-${lvlNum}`);
  if (dogEl) {
    dogEl.classList.remove("jump-anim");
    void dogEl.offsetWidth;
    dogEl.classList.add("jump-anim");
  }
};

function showBuddyOnceOnOpen(lvlNum) {
  const key = `${questState.courseCode}-L${lvlNum}`;
  if (spokenOnceKeys.has(key)) return;
  spokenOnceKeys.add(key);
  openDogChat(dogGreetings[(lvlNum - 1) % dogGreetings.length]);
}

function syncUploadVisibilityForCurrentLevel() {
  const subBox = document.getElementById("studentSubmissionBox");
  const lockedNote = document.getElementById("levelUploadLockedNote");
  if (!subBox || !lockedNote) return;

  if (appState.role === "host") {
    subBox.classList.add("hidden");
    lockedNote.classList.add("hidden");
    return;
  }

  const currentDone = questState.completedLevels.includes(questState.currentLevel);
  if (currentDone) {
    subBox.classList.remove("hidden");
    lockedNote.classList.add("hidden");
  } else {
    subBox.classList.add("hidden");
    lockedNote.classList.remove("hidden");
    lockedNote.textContent = `🔒 Complete & blast Level ${questState.currentLevel} above to open the Upload box!`;
  }
}

function renderQuestMapAndLevel() {
  const meta = COURSE_CATALOG[questState.courseCode] || COURSE_CATALOG.PE;
  const levels = meta.levels || [];
  const pathEl = document.getElementById("questBubblesPath");
  const courseLabelEl = document.getElementById("questCourseLabel");
  const detailCard = document.getElementById("expandedAssignmentDetailCard");
  const titleEl = document.getElementById("expandedAssignTitle");
  const stepBadgeEl = document.getElementById("activeLevelStepBadge");
  const questionEl = document.getElementById("expandedAssignQuestion");
  const completeBtn = document.getElementById("completeCurrentLevelBtn");
  const goodProgEl = document.getElementById("goodProgrammerBanner");

  if (courseLabelEl) {
    courseLabelEl.textContent = `${meta.name} — Level Map`;
  }

  if (pathEl) {
    pathEl.innerHTML = levels
      .map((lvlObj, idx) => {
        const n = lvlObj.level;
        const isUploaded = questState.uploadedLevels.includes(n);
        const isUnlocked = n <= questState.unlockedLevel;
        const isActive = questState.levelOpened && n === questState.currentLevel;

        let stateClass = "locked";
        let statusIcon = "🔒";
        if (isUploaded) {
          stateClass = "completed";
          statusIcon = "✔";
        } else if (isActive) {
          stateClass = "active";
          statusIcon = `L${n}`;
        } else if (isUnlocked) {
          stateClass = "";
          statusIcon = `L${n}`;
        }

        const showDogHere = isActive || (!questState.levelOpened && n === 1);
        const jumpCls = questState.justJumpedToLevel === n ? "jumper-dog-btn jump-anim" : "jumper-dog-btn";
        const dogHtml = showDogHere
          ? `<button type="button" id="bubbleDog-${n}" class="${jumpCls}" title="Click dog to talk!" onclick="handleBubbleDogClick(event, ${n})">🐶</button>`
          : "";

        const connectorCls =
          idx < levels.length - 1
            ? `quest-dotted-connector ${questState.unlockedLevel > n ? "unlocked" : ""}`
            : "";
        const connectorHtml = idx < levels.length - 1 ? `<div class="${connectorCls}"></div>` : "";

        return `
          <div class="quest-node-wrap">
            ${dogHtml}
            <button
              type="button"
              class="quest-bubble-btn ${stateClass}"
              onclick="tryJumpToLevel(${n})"
              title="${isUnlocked ? `Open Level ${n}` : `Finish & upload Level ${n - 1} first`}"
            >
              <span>${statusIcon}</span>
            </button>
            <span class="quest-node-label">Level ${n}</span>
          </div>
          ${connectorHtml}
        `;
      })
      .join("");
  }

  questState.justJumpedToLevel = null;

  if (!questState.levelOpened) {
    detailCard?.classList.add("hidden");
    return;
  }

  detailCard?.classList.remove("hidden");
  const activeObj = levels.find((l) => l.level === questState.currentLevel) || levels[0];
  if (activeObj) {
    appState.selectedAssignment = {
      courseCode: meta.code,
      courseName: meta.name,
      label: `Level ${activeObj.level}`
    };
    if (titleEl) titleEl.textContent = activeObj.title;
    if (stepBadgeEl) stepBadgeEl.textContent = `Level ${activeObj.level} of 3`;
    if (questionEl) questionEl.textContent = activeObj.prompt;
  }

  if (completeBtn) {
    const alreadyDone = questState.completedLevels.includes(questState.currentLevel);
    completeBtn.textContent = alreadyDone
      ? `💥 Level ${questState.currentLevel} Blasted!`
      : `💥 Complete Level ${questState.currentLevel} & Blast!`;
  }

  syncUploadVisibilityForCurrentLevel();

  const allThreeUploaded = [1, 2, 3].every((n) => questState.uploadedLevels.includes(n));
  if (allThreeUploaded && goodProgEl) {
    goodProgEl.classList.remove("hidden");
  }
}

// Strict lock: next level never opens until current level is completed & uploaded
window.tryJumpToLevel = function (targetLvl) {
  const lockMsg = document.getElementById("questLockStatusMsg");
  if (targetLvl > questState.unlockedLevel) {
    if (lockMsg) {
      lockMsg.style.color = "#9a3412";
      lockMsg.textContent = `🔒 Finish & upload Level ${targetLvl - 1} first before opening Level ${targetLvl}!`;
    }
    return;
  }
  if (lockMsg) lockMsg.textContent = "";
  questState.levelOpened = true;
  questState.currentLevel = targetLvl;
  questState.justJumpedToLevel = targetLvl;
  document.getElementById("levelPushBanner")?.classList.add("hidden");
  showBuddyOnceOnOpen(targetLvl);
  renderQuestMapAndLevel();
};

function handleCompleteLevelBlast() {
  const meta = COURSE_CATALOG[questState.courseCode] || COURSE_CATALOG.PE;
  const levels = meta.levels || [];
  const cur = questState.currentLevel;
  const lvlObj = levels.find((l) => l.level === cur) || levels[0];
  const lockMsg = document.getElementById("questLockStatusMsg");
  if (lockMsg) lockMsg.textContent = "";

  if (!questState.completedLevels.includes(cur)) {
    questState.completedLevels.push(cur);
  }

  const panelEl = document.getElementById("expandedAssignmentDetailCard");
  if (panelEl) {
    panelEl.classList.remove("blaster-effect");
    void panelEl.offsetWidth;
    panelEl.classList.add("blaster-effect");
  }

  const pushBanner = document.getElementById("levelPushBanner");
  if (pushBanner) {
    pushBanner.classList.remove("hidden");
    pushBanner.classList.remove("blaster-effect");
    void pushBanner.offsetWidth;
    pushBanner.classList.add("blaster-effect");
    pushBanner.innerHTML = `<span>${lvlObj.pushText}</span>`;
  }

  renderQuestMapAndLevel();
}

// HOST INLINE ACCORDION WEEK ASSIGNMENTS + RESPONSE SUMMARY
function getWeekAssignmentsForCourse(code) {
  const meta = COURSE_CATALOG[code] || COURSE_CATALOG.PE;
  const l1 = meta.levels?.[0]?.prompt || "Notebook step-by-step task.";
  const l2 = meta.levels?.[1]?.prompt || "Lab try & run task.";
  const l3 = meta.levels?.[2]?.prompt || "Bonus challenge task.";

  return [
    {
      weekLabel: "Week 1 Assignment",
      summary: `${meta.name} — Foundation, step logic & lab start`,
      levelQuestions: [
        { levelName: "Level 1", question: l1 },
        { levelName: "Level 2", question: l2 },
        { levelName: "Level 3", question: l3 }
      ]
    },
    {
      weekLabel: "Week 2 Assignment",
      summary: `${meta.name} — Practice loop, conditions & creative twist`,
      levelQuestions: [
        { levelName: "Level 1", question: `Draw a flow/plan in your notebook for Week 2 (${meta.name}).` },
        { levelName: "Level 2", question: `Run and modify Week 2 practice code/activity in the Lab.` },
        { levelName: "Level 3", question: `Add a creative bonus feature and upload your result.` }
      ]
    }
  ];
}

function renderHostWeekList(code) {
  const cardsEl = document.getElementById("hostWeekCardsList");
  if (!cardsEl) return;

  const weeks = getWeekAssignmentsForCourse(code);
  cardsEl.innerHTML = weeks
    .map((w, idx) => {
      const isOpen = openHostWeekIndex === idx;
      const levelsHtml = isOpen
        ? `
          <div class="host-week-accordion-body">
            <p class="muted" style="margin-bottom:8px;">${w.summary}</p>
            ${w.levelQuestions
              .map(
                (lq) => `
                <div class="host-level-q-card">
                  <strong style="color:var(--primary); font-size:13.5px;">${lq.levelName}</strong>
                  <p style="margin-top:4px; font-size:14px; color:#0f172a; line-height:1.5;">${lq.question}</p>
                </div>
              `
              )
              .join("")}
          </div>
        `
        : "";

      return `
        <div class="host-week-item ${isOpen ? "open" : ""}">
          <div class="host-week-header" onclick="toggleHostWeekAccordion('${code}', ${idx})">
            <div>
              <strong style="font-size:15px; color:#0f172a;">📅 ${w.weekLabel}</strong>
              <p class="muted" style="margin-top:3px;">${w.summary}</p>
            </div>
            <span class="btn btn-outline">${isOpen ? "Hide Levels ↑" : "View Levels ↓"}</span>
          </div>
          ${levelsHtml}
        </div>
      `;
    })
    .join("");
}

window.toggleHostWeekAccordion = function (code, weekIdx) {
  openHostWeekIndex = openHostWeekIndex === weekIdx ? null : weekIdx;
  renderHostWeekList(code);
};

function renderHostResponseSummary(code) {
  const countEl = document.getElementById("hostResponseCountNum");
  const subEl = document.getElementById("hostResponseCountSub");
  const breakdownEl = document.getElementById("hostResponseBreakdown");
  if (!countEl) return;

  const allSubs = getStoredSubmissions();
  const courseSubs = allSubs.filter((s) => s.courseCode === code);
  const uniqueStudents = new Set(courseSubs.map((s) => s.regNo || s.studentName));

  countEl.textContent = `${uniqueStudents.size} Student${uniqueStudents.size === 1 ? "" : "s"}`;
  if (subEl) {
    subEl.textContent = `${courseSubs.length} total submission${courseSubs.length === 1 ? "" : "s"} in ${COURSE_CATALOG[code]?.name || code}`;
  }

  if (breakdownEl) {
    if (!courseSubs.length) {
      breakdownEl.innerHTML = `<span class="muted">No student responses received yet.</span>`;
    } else {
      breakdownEl.innerHTML = courseSubs
        .slice(0, 5)
        .map((s) => `<div style="padding:4px 0; border-bottom:1px solid #e2e8f0;">• <strong>${s.studentName}</strong> — ${s.task}</div>`)
        .join("");
    }
  }
}

function renderAssignmentsForCourse(code) {
  const clean = COURSE_CATALOG[code] ? code : appState.allowedCodes[0] || "PE";
  const meta = COURSE_CATALOG[clean] || COURSE_CATALOG.PE;

  const isCourseAllowed = appState.role === "host" || appState.allowedCodes.includes(clean);
  const noAccessBox = document.getElementById("assignmentNoAccessBox");
  const allowedArea = document.getElementById("assignmentAllowedArea");
  const tabHeading = document.getElementById("assignmentsTabHeading");

  if (!isCourseAllowed) {
    noAccessBox?.classList.remove("hidden");
    allowedArea?.classList.add("hidden");
    renderBesideAssignmentLab(meta.labType);
    return;
  }

  noAccessBox?.classList.add("hidden");
  allowedArea?.classList.remove("hidden");
  renderBesideAssignmentLab(meta.labType);

  if (appState.role === "host") {
    if (tabHeading) tabHeading.textContent = "Week Assignments";
    document.getElementById("questMapSection")?.classList.add("hidden");
    document.getElementById("expandedAssignmentDetailCard")?.classList.add("hidden");
    document.getElementById("hostAssignmentsView")?.classList.remove("hidden");

    openHostWeekIndex = null;
    renderHostWeekList(clean);
    renderHostResponseSummary(clean);
    return;
  }

  if (tabHeading) tabHeading.textContent = "Course Levels";
  document.getElementById("hostAssignmentsView")?.classList.add("hidden");
  document.getElementById("questMapSection")?.classList.remove("hidden");

  questState.courseCode = clean;
  questState.levelOpened = false;
  questState.currentLevel = 1;
  questState.unlockedLevel = 1;
  questState.completedLevels = [];
  questState.uploadedLevels = [];
  questState.justJumpedToLevel = 1;
  spokenOnceKeys.clear();

  document.getElementById("dogChatBox")?.classList.add("hidden");
  document.getElementById("levelPushBanner")?.classList.add("hidden");
  document.getElementById("goodProgrammerBanner")?.classList.add("hidden");
  const lockMsg = document.getElementById("questLockStatusMsg");
  if (lockMsg) lockMsg.textContent = "";

  renderQuestMapAndLevel();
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

  pyBox.classList.add("hidden");
  scBox.classList.add("hidden");
  exBox.classList.add("hidden");

  if (!isLabAllowedForUser(selectedLab)) {
    noAccess.classList.remove("hidden");
    return;
  }
  noAccess.classList.add("hidden");

  if (selectedLab === "scratch") {
    scBox.classList.remove("hidden");
    drawCanvasSprite("besideScratchCanvas");
  } else if (selectedLab === "python") {
    pyBox.classList.remove("hidden");
  } else {
    exBox.classList.remove("hidden");
    document.getElementById("besideExtraTitle").textContent = LAB_LABELS[selectedLab] || "Simulator";
    document.getElementById("besideExtraDesc").textContent = `${LAB_LABELS[selectedLab] || "Simulator"} active.`;
  }
}

function handleNotebookPhotoChange(e) {
  const file = e.target.files?.[0];
  const preview = document.getElementById("notebookPhotoPreview");
  if (!file) {
    appState.uploadedImageDataUrl = "";
    preview?.classList.add("hidden");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    appState.uploadedImageDataUrl = String(reader.result || "");
    if (preview) {
      preview.src = appState.uploadedImageDataUrl;
      preview.classList.remove("hidden");
    }
  };
  reader.readAsDataURL(file);
}

function handleAssignmentSubmit() {
  const msgEl = document.getElementById("assignmentSubmitMsg");
  if (appState.role !== "student" || !appState.student) {
    msgEl.style.color = "#dc2626";
    msgEl.textContent = "Login as a Student to submit assignments.";
    return;
  }

  const notesText = (document.getElementById("assignmentNotesInput")?.value || "").trim();
  if (!appState.uploadedImageDataUrl && !notesText) {
    msgEl.style.color = "#dc2626";
    msgEl.textContent = "Please upload a notebook photo or write answer notes.";
    return;
  }

  const meta = COURSE_CATALOG[questState.courseCode] || COURSE_CATALOG.PE;
  const curLvl = questState.currentLevel;

  if (!questState.uploadedLevels.includes(curLvl)) {
    questState.uploadedLevels.push(curLvl);
  }

  if (questState.completedLevels.includes(curLvl) && curLvl < 3 && questState.unlockedLevel < curLvl + 1) {
    questState.unlockedLevel = curLvl + 1;
  }

  const allThreeUploaded = [1, 2, 3].every((n) => questState.uploadedLevels.includes(n));
  const progressLabel = allThreeUploaded
    ? `🌟 Good Programmer (Levels 1–3 Uploaded)`
    : `Level ${curLvl} Uploaded`;

  const submissions = getStoredSubmissions();
  submissions.unshift({
    id: Date.now(),
    studentName: appState.student.studentName,
    regNo: appState.student.regNo,
    courseCode: meta.code,
    courseName: meta.name,
    task: progressLabel,
    notes: notesText || "Notebook photo attached",
    imageDataUrl: appState.uploadedImageDataUrl,
    hostResponse: allThreeUploaded ? "🌟 Good Programmer! All 3 Levels Completed" : "Pending Host Review",
    submittedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  });

  saveStoredSubmissions(submissions);

  document.getElementById("assignmentNotesInput").value = "";
  document.getElementById("notebookPhotoInput").value = "";
  document.getElementById("notebookPhotoPreview")?.classList.add("hidden");
  appState.uploadedImageDataUrl = "";

  msgEl.style.color = "#15803d";
  if (allThreeUploaded) {
    document.getElementById("goodProgrammerBanner")?.classList.remove("hidden");
    msgEl.textContent = "🌟 Good Programmer! All 3 levels completed & uploaded!";
  } else if (curLvl < 3) {
    msgEl.textContent = `Level ${curLvl} uploaded! Level ${curLvl + 1} is now unlocked on the map.`;
  } else {
    msgEl.textContent = "Uploaded! Sent to Host.";
  }

  renderSubmissionsTable();
  renderQuestMapAndLevel();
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
              <input type="text" id="resp-input-${s.id}" placeholder="Write response..." style="padding:5px 8px; border:1px solid #cbd5e1; border-radius:4px; font-size:12px; margin:0;" />
              <button type="button" class="btn btn-outline" onclick="updateHostResponse(${s.id})">Update</button>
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
    recBtn.classList.add("ctrl-on");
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
                ? `<a href="${r.driveUrl}" target="_blank" rel="noopener noreferrer" style="color:#0d47a1; font-weight:600;">▶ Open Recorded Session</a>`
                : `<span style="color:#94a3b8;">Link Expired</span>`
            }
          </td>
          <td>
            <div style="display:flex; align-items:center; gap:6px;">
              <input type="number" id="days-edit-${r.id}" min="1" max="365" value="${r.activeDays}" style="width:72px; padding:5px 8px; border:1px solid #cbd5e1; border-radius:4px; margin:0;" />
              <button type="button" class="btn btn-outline" onclick="updateRecordingDays(${r.id})">Change Days</button>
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

  document.querySelectorAll("#workspaceTabs .dash-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.wstab === tabId);
  });
  document.querySelectorAll(".ws-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== tabId);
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
  v.classList.remove("hidden");
  v.play().catch(() => {});
  ph.classList.add("hidden");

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
      sv.classList.remove("hidden");
      sv.play().catch(() => {});
      ph.classList.add("hidden");
    });
  });
}

function setMediaButtonColor(btnId, isOn, onLabel, offLabel) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.classList.remove("ctrl-on", "ctrl-off");
  if (isOn) {
    btn.textContent = onLabel;
    btn.classList.add("ctrl-on");
  } else {
    btn.textContent = offLabel;
    btn.classList.add("ctrl-off");
  }
}

async function toggleFullScreenStage() {
  const stageBox = document.getElementById("liveVideoStageBox");
  const videoEl =
    !document.getElementById("hostLiveVideo")?.classList.contains("hidden")
      ? document.getElementById("hostLiveVideo")
      : !document.getElementById("studentLiveVideo")?.classList.contains("hidden")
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
  ctx.fillStyle = "#ea580c";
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

// =========================================================
// LEGAL PAGES & FOOTER NAVIGATION
// =========================================================
function openLegalSection(legalKey = "privacy") {
  showMainView("legalView");
  document.querySelectorAll(".legal-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.legal === legalKey);
  });
  document.querySelectorAll(".legal-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== `legal-${legalKey}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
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

  // Footer & Legal page listeners
  document.querySelectorAll("[data-open-legal]").forEach((btn) => {
    btn.addEventListener("click", () => openLegalSection(btn.dataset.openLegal));
  });
  document.querySelectorAll(".legal-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => openLegalSection(btn.dataset.legal));
  });
  document.querySelectorAll(".legal-back-home").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (appState.role) showMainView("workspaceView");
      else showMainView("dashboardView");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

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

  document.querySelectorAll("#workspaceTabs .dash-tab").forEach((btn) => {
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

  document.getElementById("toggleParticipantsBtn")?.addEventListener("click", () => {
    const drawer = document.getElementById("participantsDrawer");
    const listEl = document.getElementById("participantsListContainer");
    if (!drawer) return;
    drawer.classList.toggle("hidden");
    if (listEl) {
      const batchStudents = STUDENT_ROSTER.filter((s) => s.batchId === appState.activeBatchId);
      listEl.innerHTML = batchStudents.length
        ? batchStudents
            .map(
              (s) => `
              <div class="participant-row">
                <span><strong>${s.name}</strong> <span class="reg-badge">${s.id}</span></span>
                <span class="muted">${appState.role === "host" ? s.batchId : "Connected"}</span>
              </div>
            `
            )
            .join("")
        : `<p class="muted">No active batch list.</p>`;
    }
  });
  document.getElementById("closeDrawerBtn")?.addEventListener("click", () => {
    document.getElementById("participantsDrawer")?.classList.add("hidden");
  });

  document.getElementById("assignmentCourseDropdown")?.addEventListener("change", (e) => {
    renderAssignmentsForCourse(e.target.value);
  });
  document.getElementById("closeDogChatBtn")?.addEventListener("click", () => {
    document.getElementById("dogChatBox")?.classList.add("hidden");
  });
  document.querySelectorAll(".dog-reply-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.reply;
      openDogChat(dogReplies[key] || dogGreetings[0]);
    });
  });
  document.getElementById("completeCurrentLevelBtn")?.addEventListener("click", handleCompleteLevelBlast);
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
        recBtn.classList.remove("ctrl-on");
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
      if (sv) sv.classList.add("hidden");
      if (ph) ph.classList.remove("hidden");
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
      recBtn.classList.remove("ctrl-on");
    }
    updateRecordingReminderBanner();

    const v = document.getElementById("hostLiveVideo");
    const ph = document.getElementById("stagePlaceholder");
    if (v) v.classList.add("hidden");
    if (ph) ph.classList.remove("hidden");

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
      statusEl.style.color = "#dc2626";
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