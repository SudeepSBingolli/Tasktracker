const USERNAME = "admin";
const PASSWORD = "12345678";
const AUTH_KEY = "team_dashboard_auth";
const TASKS_KEY = "team_dashboard_tasks";
const DEFAULT_SEED_KEY = "team_dashboard_default_seed_v1";
const SUPABASE_TASKS_TABLE = "tasks";
const FIREBASE_TASKS_PATH = "team_dashboard/tasks_v1";
const FIREBASE_SEED_PATH = "team_dashboard/meta/default_seed_v1";

const DEFAULT_TASK_BLUEPRINT = [
  {
    title: "Week 1 - DB schema design",
    owner: "Backend Team",
    objective: "Design normalized tables for users, incidents, hospitals, wallets, and transactions.",
    output: "ER model and schema with keys, relations, and indexes.",
    criteria: "All required entities are linked correctly and supports future API queries.",
  },
  {
    title: "Week 1 - REST API skeleton + auth",
    owner: "Backend Team",
    objective: "Create base API structure with authentication and protected routes.",
    output: "Working route/controller/middleware architecture with login token flow.",
    criteria: "Protected endpoints reject invalid tokens and accept valid authenticated requests.",
  },
  {
    title: "Week 1 - Mobile app shell (React Native)",
    owner: "Frontend Team",
    objective: "Set up base app shell with navigation and reusable UI foundation.",
    output: "Connected screen flow with shared theme and component primitives.",
    criteria: "App launches on device and navigation across initial screens works smoothly.",
  },
  {
    title: "Week 1 - User registration + profile UI",
    owner: "Frontend Team",
    objective: "Build registration and profile forms with user-friendly validations.",
    output: "Functional signup/profile screens integrated with API payload format.",
    criteria: "Valid input submits successfully and invalid input shows clear error states.",
  },
  {
    title: "Week 1 - Wallet DB + balance logic",
    owner: "Financial Team",
    objective: "Create wallet model and core balance update rules.",
    output: "Wallet tables and server-side ledger update functions.",
    criteria: "Balance never goes negative unexpectedly and each operation creates a traceable record.",
  },
  {
    title: "Week 1 Milestone - User can register + create profile",
    owner: "Milestone",
    objective: "Confirm core onboarding flow works end-to-end.",
    output: "User can sign up, log in, and save profile details.",
    criteria: "No blocker errors in registration and profile creation journey.",
  },
  {
    title: "Week 2 - Accident detection logic (sensor mock)",
    owner: "Backend Team",
    objective: "Implement accident trigger detection using mock sensor patterns.",
    output: "Detection service producing emergency events for risk conditions.",
    criteria: "Given mock high-risk input, system consistently creates a valid alert case.",
  },
  {
    title: "Week 2 - Ambulance assignment algorithm",
    owner: "Backend Team",
    objective: "Assign closest available ambulance using location and availability.",
    output: "Selection algorithm with fallback handling when resources are busy.",
    criteria: "Returned assignment includes ETA logic and handles no-availability gracefully.",
  },
  {
    title: "Week 2 - SMS alert service (Twilio)",
    owner: "Backend Team",
    objective: "Integrate SMS notifications for emergency contacts and hospital staff.",
    output: "Twilio-enabled SMS dispatch with templated emergency messages.",
    criteria: "SMS is sent on alert trigger and failure paths are logged for retry.",
  },
  {
    title: "Week 2 - Live location map screen",
    owner: "Frontend Team",
    objective: "Display patient/incident location on interactive live map view.",
    output: "Map screen with marker updates and location context.",
    criteria: "Map loads reliably and location updates are reflected in near real time.",
  },
  {
    title: "Week 2 - Hospital dashboard (patient lookup)",
    owner: "Frontend Team",
    objective: "Provide hospital interface for searching and viewing patient incidents.",
    output: "Lookup dashboard with list view and patient incident detail panel.",
    criteria: "Hospital can find a patient case and view essential medical/event info quickly.",
  },
  {
    title: "Week 2 Milestone - End-to-end alert flow works",
    owner: "Milestone",
    objective: "Validate full emergency chain from detection to hospital visibility.",
    output: "Demonstrable flow: detect -> assign -> notify -> display.",
    criteria: "All linked modules run together without manual patching during demo run.",
  },
  {
    title: "Week 3 - Emergency wallet top-up + withdraw",
    owner: "Financial Team",
    objective: "Support safe wallet credit and debit operations for emergency payments.",
    output: "Top-up and withdraw APIs with balance checks and logs.",
    criteria: "All payment operations remain consistent under repeated test actions.",
  },
  {
    title: "Week 3 - Insurance recommendation engine",
    owner: "Financial Team",
    objective: "Generate insurance suggestions based on user profile and context.",
    output: "Rule-based recommendation module returning ranked plan options.",
    criteria: "Engine returns relevant recommendations and reason text for each suggestion.",
  },
  {
    title: "Week 3 - ESI card mock lookup",
    owner: "Financial Team",
    objective: "Build mock verification workflow for ESI card eligibility.",
    output: "Lookup endpoint and UI states for valid/invalid/unknown cards.",
    criteria: "Lookup returns deterministic eligibility outcome for test card inputs.",
  },
  {
    title: "Week 3 - AML transaction validator (basic rules)",
    owner: "Backend Team",
    objective: "Add basic AML checks before processing sensitive transactions.",
    output: "Validation rules for amount thresholds and unusual activity patterns.",
    criteria: "Suspicious patterns are flagged and logged before transaction completion.",
  },
  {
    title: "Week 3 - Wallet + payment UI screens",
    owner: "Frontend Team",
    objective: "Create user-facing wallet and payment journey screens.",
    output: "Balance, top-up, pay, and transaction-history UI flows.",
    criteria: "User can complete payment flow and see transaction state feedback clearly.",
  },
  {
    title: "Week 3 Milestone - Hospital can trigger payment from dashboard",
    owner: "Milestone",
    objective: "Enable hospital workflow to initiate emergency payment requests.",
    output: "Dashboard action to trigger payment and track status.",
    criteria: "Hospital-side trigger successfully creates and processes a payment event.",
  },
  {
    title: "Week 4 - Full flow integration test",
    owner: "QA Team",
    objective: "Run integration tests across complete app workflow.",
    output: "Test report covering backend, frontend, notifications, and payments.",
    criteria: "Critical paths pass and any failures are documented with reproduction steps.",
  },
  {
    title: "Week 4 - Bug bash + edge cases",
    owner: "QA Team",
    objective: "Stress-test edge scenarios and collect quality issues.",
    output: "Prioritized bug list with severity and owner mapping.",
    criteria: "High-priority defects are captured with clear fix-ready details.",
  },
  {
    title: "Week 4 - UI polish + loading states",
    owner: "Frontend Team",
    objective: "Refine visual quality and responsiveness of all key screens.",
    output: "Improved UI consistency, loading indicators, and empty/error states.",
    criteria: "UI handles slow network and transitional states without visual breakage.",
  },
  {
    title: "Week 4 - Demo script + prototype video",
    owner: "Frontend Team",
    objective: "Prepare storytelling script and walkthrough demo video.",
    output: "Structured demo flow and polished prototype recording.",
    criteria: "Audience can understand full solution in one guided narrative.",
  },
  {
    title: "Week 4 - Deploy to staging / TestFlight",
    owner: "Backend Team",
    objective: "Deploy stable build for stakeholder testing environment.",
    output: "Accessible staging URLs and mobile test distribution build.",
    criteria: "Team members can install/open build and verify core flows remotely.",
  },
  {
    title: "Week 4 Milestone - Working demo ready to present",
    owner: "Milestone",
    objective: "Consolidate all modules into presentation-ready product demo.",
    output: "Stable integrated build with polished UX and validated test run.",
    criteria: "Product is presentation-ready with no blocker defects in demo path.",
  },
];

const DEFAULT_TASKS = DEFAULT_TASK_BLUEPRINT.map((task, index) => ({
  id: `default-${String(index + 1).padStart(2, "0")}`,
  title: task.title,
  owner: task.owner,
  objective: task.objective,
  output: task.output,
  criteria: task.criteria,
  completed: false,
  createdAt: index + 1,
}));

const TASK_DETAILS_BY_DEFAULT_ID = new Map(DEFAULT_TASKS.map((task) => [task.id, task]));
const TASK_DETAILS_BY_TITLE_OWNER = new Map(
  DEFAULT_TASKS.map((task) => [getTaskLookupKey(task.title, task.owner), task])
);

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

const taskForm = document.getElementById("taskForm");
const taskTitleInput = document.getElementById("taskTitle");
const taskOwnerInput = document.getElementById("taskOwner");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

const totalCountEl = document.getElementById("totalCount");
const pendingCountEl = document.getElementById("pendingCount");
const completedCountEl = document.getElementById("completedCount");
const syncModeEl = document.getElementById("syncMode");
const taskDetailsEl = document.getElementById("taskDetails");
const closeDetailsBtn = document.getElementById("closeDetailsBtn");
const detailsTitleEl = document.getElementById("detailsTitle");
const detailsOwnerEl = document.getElementById("detailsOwner");
const detailsObjectiveEl = document.getElementById("detailsObjective");
const detailsOutputEl = document.getElementById("detailsOutput");
const detailsCriteriaEl = document.getElementById("detailsCriteria");

const filterButtons = Array.from(document.querySelectorAll(".btn-filter"));

let tasks = [];
let activeFilter = "all";
let isRealtimeEnabled = false;
let firebaseTasksRef = null;
let isSupabaseEnabled = false;
let supabaseClient = null;
let supabaseChannel = null;
let selectedTaskId = null;
let isDetailsOpen = false;

init().catch((error) => {
  console.error("Initialization failed:", error);
});

async function init() {
  setAuthView(isLoggedIn());
  setSyncModeLabel("checking");
  bindEvents();
  await initializeDataLayer();
  render();
}

function bindEvents() {
  loginForm.addEventListener("submit", onLogin);
  logoutBtn.addEventListener("click", onLogout);
  taskForm.addEventListener("submit", onAddTask);
  clearCompletedBtn.addEventListener("click", onClearCompleted);

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      updateFilterButtons();
      renderTasks();
      renderTaskDetails();
    });
  });

  if (closeDetailsBtn) {
    closeDetailsBtn.addEventListener("click", closeTaskDetails);
  }
}

function onLogin(event) {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (username === USERNAME && password === PASSWORD) {
    localStorage.setItem(AUTH_KEY, "true");
    loginError.textContent = "";
    loginForm.reset();
    setAuthView(true);
    return;
  }

  loginError.textContent = "Invalid ID or password.";
}

function onLogout() {
  localStorage.removeItem(AUTH_KEY);
  setAuthView(false);
}

async function onAddTask(event) {
  event.preventDefault();

  const title = taskTitleInput.value.trim();
  const owner = taskOwnerInput.value.trim();

  if (!title || !owner) {
    return;
  }

  await addTask(title, owner);
  taskForm.reset();
}

async function onClearCompleted() {
  const completedIds = tasks.filter((task) => task.completed).map((task) => task.id);
  await Promise.all(completedIds.map((taskId) => deleteTask(taskId)));
}

async function toggleTask(taskId) {
  const selected = tasks.find((task) => task.id === taskId);
  if (!selected) {
    return;
  }

  await updateTaskCompletion(taskId, !selected.completed);
}

async function deleteTask(taskId) {
  if (isSupabaseEnabled && supabaseClient) {
    const { error } = await supabaseClient
      .from(SUPABASE_TASKS_TABLE)
      .delete()
      .eq("id", taskId);

    if (error) {
      throw error;
    }

    if (selectedTaskId === taskId) {
      selectedTaskId = null;
    }
    return;
  }

  if (isRealtimeEnabled && firebaseTasksRef) {
    await firebaseTasksRef.child(taskId).remove();
    if (selectedTaskId === taskId) {
      selectedTaskId = null;
    }
    return;
  }

  tasks = tasks.filter((task) => task.id !== taskId);
  if (selectedTaskId === taskId) {
    selectedTaskId = null;
  }
  saveTasksLocal();
  render();
}

function render() {
  renderStats();
  renderTasks();
  renderTaskDetails();
}

function renderStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  totalCountEl.textContent = String(total);
  pendingCountEl.textContent = String(pending);
  completedCountEl.textContent = String(completed);
}

function renderTasks() {
  taskList.innerHTML = "";
  const filtered = getFilteredTasks();

  if (filtered.length === 0) {
    selectedTaskId = null;
  } else if (!selectedTaskId || !filtered.some((task) => task.id === selectedTaskId)) {
    selectedTaskId = filtered[0].id;
  }

  emptyState.classList.toggle("hidden", filtered.length !== 0);

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.completed ? " completed" : ""}`;

    const left = document.createElement("div");
    left.className = "task-meta";
    left.addEventListener("click", (event) => {
      if (event.target instanceof HTMLInputElement) {
        return;
      }
      selectedTaskId = task.id;
      renderTaskDetails();
    });

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} as complete`);
    checkbox.addEventListener("change", () => {
      toggleTask(task.id).catch((error) => {
        console.error("Unable to toggle task:", error);
      });
    });

    const textWrap = document.createElement("div");

    const title = document.createElement("p");
    title.className = "task-title";
    title.textContent = task.title;

    const owner = document.createElement("p");
    owner.className = "task-owner";
    owner.textContent = `Assigned to: ${task.owner}`;

    textWrap.appendChild(title);
    textWrap.appendChild(owner);

    left.appendChild(checkbox);
    left.appendChild(textWrap);

    const right = document.createElement("div");
    right.className = "task-actions";

    const status = document.createElement("span");
    status.className = `task-status ${task.completed ? "completed" : "pending"}`;
    status.textContent = task.completed ? "Completed" : "Pending";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "btn btn-outline";
    toggleBtn.textContent = task.completed ? "Undo" : "Complete";
    toggleBtn.addEventListener("click", () => {
      toggleTask(task.id).catch((error) => {
        console.error("Unable to update task status:", error);
      });
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-outline";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id).catch((error) => {
        console.error("Unable to delete task:", error);
      });
    });

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn btn-outline";
    detailsBtn.textContent = "View Details";
    detailsBtn.addEventListener("click", () => {
      selectedTaskId = task.id;
      isDetailsOpen = true;
      renderTaskDetails();
    });

    right.appendChild(status);
    right.appendChild(toggleBtn);
    right.appendChild(detailsBtn);
    right.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(right);
    taskList.appendChild(li);
  });
}

function renderTaskDetails() {
  if (!taskDetailsEl) {
    return;
  }

  if (!isDetailsOpen) {
    taskDetailsEl.classList.add("hidden");
    return;
  }

  const selected = tasks.find((task) => task.id === selectedTaskId);
  if (!selected) {
    taskDetailsEl.classList.add("hidden");
    return;
  }

  const details = enrichTaskDetails(selected);
  taskDetailsEl.classList.remove("hidden");
  detailsTitleEl.textContent = details.title;
  detailsOwnerEl.textContent = `Owner: ${details.owner}`;
  detailsObjectiveEl.textContent = `Objective: ${details.objective}`;
  detailsOutputEl.textContent = `Expected Output: ${details.output}`;
  detailsCriteriaEl.textContent = `Completion Criteria: ${details.criteria}`;
}

function closeTaskDetails() {
  isDetailsOpen = false;
  renderTaskDetails();
}

function getFilteredTasks() {
  if (activeFilter === "pending") {
    return tasks.filter((task) => !task.completed);
  }

  if (activeFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function updateFilterButtons() {
  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === activeFilter);
  });
}

function ensureDefaultTasksSeededLocal() {
  if (localStorage.getItem(DEFAULT_SEED_KEY) === "true") {
    return;
  }

  const existingKeys = new Set(
    tasks.map((task) => `${task.title.toLowerCase()}::${task.owner.toLowerCase()}`)
  );

  DEFAULT_TASKS.forEach((task, index) => {
    const key = `${task.title.toLowerCase()}::${task.owner.toLowerCase()}`;
    if (existingKeys.has(key)) {
      return;
    }

    tasks.push({
      id: task.id,
      title: task.title,
      owner: task.owner,
      objective: task.objective,
      output: task.output,
      criteria: task.criteria,
      completed: false,
      createdAt: task.createdAt || Date.now() + index,
    });
  });

  localStorage.setItem(DEFAULT_SEED_KEY, "true");
  saveTasksLocal();
}

function loadTasksLocal() {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to load tasks:", error);
    return [];
  }
}

function saveTasksLocal() {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function hasFirebaseConfig() {
  const config = window.FIREBASE_CONFIG;
  return Boolean(
    window.firebase &&
      window.ENABLE_REALTIME === true &&
      config &&
      config.apiKey &&
      config.databaseURL &&
      config.projectId
  );
}

function hasSupabaseConfig() {
  return Boolean(
    window.supabase &&
      window.ENABLE_SUPABASE === true &&
      window.SUPABASE_URL &&
      window.SUPABASE_ANON_KEY
  );
}

function normalizeSupabaseTasks(rows) {
  if (!Array.isArray(rows)) {
    return [];
  }

  return rows
    .map((row) => ({
      id: String(row.id),
      title: row.title || "Untitled Task",
      owner: row.owner_name || "Unassigned",
      objective: row.objective || "",
      output: row.expected_output || "",
      criteria: row.completion_criteria || "",
      completed: Boolean(row.completed),
      createdAt: Number(new Date(row.created_at || Date.now())),
    }))
    .sort((a, b) => a.createdAt - b.createdAt);
}

async function loadSupabaseTasks() {
  const { data, error } = await supabaseClient
    .from(SUPABASE_TASKS_TABLE)
    .select("id, title, owner_name, objective, expected_output, completion_criteria, completed, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    throw error;
  }

  tasks = normalizeSupabaseTasks(data || []);
  render();
}

async function ensureDefaultTasksSeededSupabase() {
  const { data, error } = await supabaseClient
    .from(SUPABASE_TASKS_TABLE)
    .select("title, owner_name");

  if (error) {
    throw error;
  }

  const existing = new Set(
    (data || []).map((row) => getTaskLookupKey(row.title, row.owner_name))
  );

  const missing = DEFAULT_TASKS.filter(
    (task) => !existing.has(getTaskLookupKey(task.title, task.owner))
  ).map((task) => ({
    title: task.title,
    owner_name: task.owner,
    objective: task.objective,
    expected_output: task.output,
    completion_criteria: task.criteria,
    completed: false,
  }));

  if (missing.length === 0) {
    return;
  }

  const { error: insertError } = await supabaseClient
    .from(SUPABASE_TASKS_TABLE)
    .insert(missing);

  if (insertError) {
    throw insertError;
  }
}

async function initializeDataLayer() {
  if (hasSupabaseConfig()) {
    try {
      supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
      isSupabaseEnabled = true;
      setSyncModeLabel("supabase");

      await ensureDefaultTasksSeededSupabase();
      await loadSupabaseTasks();

      supabaseChannel = supabaseClient
        .channel("tasks-live-channel")
        .on(
          "postgres_changes",
          { event: "*", schema: "public", table: SUPABASE_TASKS_TABLE },
          async () => {
            await loadSupabaseTasks();
          }
        )
        .subscribe();

      return;
    } catch (error) {
      console.error("Supabase mode failed, trying Firebase/local fallback:", error);
      isSupabaseEnabled = false;
      supabaseClient = null;
      supabaseChannel = null;
    }
  }

  if (hasFirebaseConfig()) {
    try {
      const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(window.FIREBASE_CONFIG);
      const database = firebase.database(app);

      firebaseTasksRef = database.ref(FIREBASE_TASKS_PATH);
      isRealtimeEnabled = true;
      setSyncModeLabel("realtime");

      firebaseTasksRef.on("value", (snapshot) => {
        tasks = normalizeRealtimeTasks(snapshot.val());
        render();
      });

      await ensureDefaultTasksSeededRealtime(database);
      return;
    } catch (error) {
      console.error("Realtime mode failed, falling back to local mode:", error);
    }
  }

  isRealtimeEnabled = false;
  isSupabaseEnabled = false;
  setSyncModeLabel("local");
  tasks = loadTasksLocal();
  ensureDefaultTasksSeededLocal();
  render();
}

function normalizeRealtimeTasks(rawValue) {
  if (!rawValue || typeof rawValue !== "object") {
    return [];
  }

  return Object.keys(rawValue)
    .map((id) => ({
      id,
      title: rawValue[id].title || "Untitled Task",
      owner: rawValue[id].owner || "Unassigned",
      objective: rawValue[id].objective || "",
      output: rawValue[id].output || "",
      criteria: rawValue[id].criteria || "",
      completed: Boolean(rawValue[id].completed),
      createdAt: Number(rawValue[id].createdAt || 0),
    }))
    .sort((a, b) => a.createdAt - b.createdAt);
}

async function ensureDefaultTasksSeededRealtime(database) {
  const seedRef = database.ref(FIREBASE_SEED_PATH);
  const seedSnap = await seedRef.once("value");
  if (seedSnap.val() === true) {
    return;
  }

  const updates = {};
  DEFAULT_TASKS.forEach((task) => {
    updates[`${FIREBASE_TASKS_PATH}/${task.id}`] = {
      title: task.title,
      owner: task.owner,
      objective: task.objective,
      output: task.output,
      criteria: task.criteria,
      completed: false,
      createdAt: task.createdAt,
    };
  });
  updates[FIREBASE_SEED_PATH] = true;

  await database.ref().update(updates);
}

async function addTask(title, owner) {
  const createdAt = Date.now();
  const objective = "Custom task added by team lead.";
  const output = "Task-specific deliverable to be defined by assigned owner.";
  const criteria = "Mark as completed when work is done and reviewed.";

  if (isSupabaseEnabled && supabaseClient) {
    const { error } = await supabaseClient
      .from(SUPABASE_TASKS_TABLE)
      .insert({
        title,
        owner_name: owner,
        objective,
        expected_output: output,
        completion_criteria: criteria,
        completed: false,
      });

    if (error) {
      throw error;
    }
    return;
  }

  if (isRealtimeEnabled && firebaseTasksRef) {
    const newTaskRef = firebaseTasksRef.push();
    await newTaskRef.set({
      title,
      owner,
      objective,
      output,
      criteria,
      completed: false,
      createdAt,
    });
    return;
  }

  tasks.push({
    id: crypto.randomUUID(),
    title,
    owner,
    objective,
    output,
    criteria,
    completed: false,
    createdAt,
  });
  saveTasksLocal();
  render();
}

function getTaskLookupKey(title, owner) {
  return `${String(title || "").toLowerCase()}::${String(owner || "").toLowerCase()}`;
}

function enrichTaskDetails(task) {
  if (task.objective && task.output && task.criteria) {
    return task;
  }

  const byId = TASK_DETAILS_BY_DEFAULT_ID.get(task.id);
  if (byId) {
    return { ...task, objective: byId.objective, output: byId.output, criteria: byId.criteria };
  }

  const byTitleOwner = TASK_DETAILS_BY_TITLE_OWNER.get(getTaskLookupKey(task.title, task.owner));
  if (byTitleOwner) {
    return {
      ...task,
      objective: byTitleOwner.objective,
      output: byTitleOwner.output,
      criteria: byTitleOwner.criteria,
    };
  }

  return {
    ...task,
    objective: "Custom task added by team lead.",
    output: "Task-specific deliverable to be defined by assigned owner.",
    criteria: "Mark as completed when work is done and reviewed.",
  };
}

async function updateTaskCompletion(taskId, completed) {
  if (isSupabaseEnabled && supabaseClient) {
    const { error } = await supabaseClient
      .from(SUPABASE_TASKS_TABLE)
      .update({ completed })
      .eq("id", taskId);

    if (error) {
      throw error;
    }
    return;
  }

  if (isRealtimeEnabled && firebaseTasksRef) {
    await firebaseTasksRef.child(taskId).update({ completed });
    return;
  }

  tasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed } : task
  );
  saveTasksLocal();
  render();
}

function isLoggedIn() {
  return localStorage.getItem(AUTH_KEY) === "true";
}

function setAuthView(loggedIn) {
  loginView.classList.toggle("hidden", loggedIn);
  dashboardView.classList.toggle("hidden", !loggedIn);
}

function setSyncModeLabel(mode) {
  if (!syncModeEl) {
    return;
  }

  if (mode === "realtime") {
    syncModeEl.textContent = "Sync: Realtime (shared for all users)";
    return;
  }

  if (mode === "supabase") {
    syncModeEl.textContent = "Sync: Supabase Realtime (shared for all users)";
    return;
  }

  if (mode === "local") {
    syncModeEl.textContent = "Sync: Local only (set Supabase/Firebase config for team realtime)";
    return;
  }

  syncModeEl.textContent = "Sync: Checking...";
}
