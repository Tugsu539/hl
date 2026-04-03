const usersKey = "iet_users";

function getUsers() {
  return JSON.parse(localStorage.getItem(usersKey) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(usersKey, JSON.stringify(users));
}

function logout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value.trim();
    const role = document.getElementById("signupRole").value;
    const error = document.getElementById("signupError");

    if (!name || !email || !password) {
      error.textContent = "Бүх талбарыг бөглөнө үү.";
      return;
    }

    const users = getUsers();
    const exists = users.find((u) => u.email === email);

    if (exists) {
      error.textContent = "Энэ Gmail өмнө нь бүртгэлтэй байна.";
      return;
    }

    users.push({ name, email, password, role });
    saveUsers(users);

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify({ name, email, role }));
    window.location.href = "login.html"; 
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value.trim();
    const error = document.getElementById("loginError");

    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      error.textContent = "Gmail эсвэл нууц үг буруу байна.";
      return;
    }

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify({
      name: user.name,
      email: user.email,
      role: user.role
    }));

    window.location.href = "login.html"; 
  });
}

const userBadge = document.getElementById("userBadge");
if (userBadge) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (currentUser) {
    userBadge.textContent = currentUser.name;
  }
}

const subjects = [
  { name: "Монгол хэл", score: 78, teacher: "Б. Саруул" },
  { name: "Англи хэл", score: 95, teacher: "О. Тэмүүлэн" },
  { name: "Математик", score: 87, teacher: "Д. Номин" },
  { name: "Хими", score: 89, teacher: "П. Анхбаяр" },
  { name: "Биологи", score: 100, teacher: "Ч. Энхжин" },
  { name: "Үндэсний бичиг", score: 95, teacher: "Г. Марал" },
  { name: "Физик", score: 90, teacher: "С. Баттөр" },
  { name: "Уран зохиол", score: 98, teacher: "Л. Оюун" },
  { name: "Соёл урлаг", score: 80, teacher: "Т. Хүслэн" }
];

const teacherRows = [
  { student: "Төгсүү", subject: "Монгол хэл", score: 78 },
  { student: "Аюуш", subject: "Англи хэл", score: 95 },
  { student: "Анар", subject: "Математик", score: 87 }
];

const studentAverage = document.getElementById("studentAverage");
const studentSubjectList = document.getElementById("studentSubjectList");
const teacherTableBody = document.getElementById("teacherTableBody");
const gradeGrid = document.getElementById("gradeGrid");
const gradeForm = document.getElementById("gradeForm");
const showAddFormBtn = document.getElementById("showAddFormBtn");
const subjectName = document.getElementById("subjectName");
const downloadCsvBtn = document.getElementById("downloadCsvBtn");

function scoreClass(score) {
  if (score >= 95) return "good";
  if (score >= 85) return "mid";
  return "warn";
}

function scoreLabel(score) {
  if (score >= 90) return "Маш сайн";
  if (score >= 80) return "Сайн";
  return "Дунд";
}

function calculateAverage() {
  if (!studentAverage) return;
  const average = Math.round(subjects.reduce((sum, subject) => sum + subject.score, 0) / subjects.length);
  studentAverage.textContent = `${average}%`;
}

function renderSubjectOptions() {
  if (!subjectName) return;
  subjectName.innerHTML = '<option value="">Хичээл сонгох</option>';
  subjects.forEach((subject) => {
    const option = document.createElement("option");
    option.value = subject.name;
    option.textContent = subject.name;
    subjectName.appendChild(option);
  });
}

function renderStudentSubjects() {
  if (!studentSubjectList) return;
  studentSubjectList.innerHTML = "";
  subjects.forEach((subject) => {
    const item = document.createElement("div");
    item.className = "subject-item";
    item.innerHTML = `<div><strong>${subject.name}</strong><small>Багш: ${subject.teacher}</small></div><span class="score-badge ${scoreClass(subject.score)}">${subject.score}%</span>`;
    studentSubjectList.appendChild(item);
  });
}

function renderGradeCards() {
  if (!gradeGrid) return;
  gradeGrid.innerHTML = "";
  subjects.forEach((subject) => {
    const card = document.createElement("div");
    card.className = "grade-card";
    card.innerHTML = `<h4>${subject.name}</h4><span class="teacher-name">${subject.teacher}</span><div class="grade-bottom"><span class="grade-value">${subject.score}%</span><span class="score-badge ${scoreClass(subject.score)}">${scoreLabel(subject.score)}</span></div>`;
    gradeGrid.appendChild(card);
  });
}

function renderTeacherTable() {
  if (!teacherTableBody) return;
  teacherTableBody.innerHTML = "";
  teacherRows.forEach((row, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${row.student}</td><td>${row.subject}</td><td>${row.score}%</td><td><button class="table-action-btn" data-index="${index}">Засах</button></td>`;
    teacherTableBody.appendChild(tr);
  });
}

function renderAll() {
  calculateAverage();
  renderSubjectOptions();
  renderStudentSubjects();
  renderGradeCards();
  renderTeacherTable();
}

if (teacherTableBody) {
  teacherTableBody.addEventListener("click", (event) => {
    const btn = event.target.closest(".table-action-btn");
    if (!btn || !gradeForm) return;
    const row = teacherRows[Number(btn.dataset.index)];
    gradeForm.classList.remove("hidden");
    gradeForm.dataset.editIndex = btn.dataset.index;
    document.getElementById("studentName").value = row.student;
    document.getElementById("subjectName").value = row.subject;
    document.getElementById("scoreInput").value = row.score;
  });
}

if (showAddFormBtn && gradeForm) {
  showAddFormBtn.addEventListener("click", () => {
    gradeForm.classList.toggle("hidden");
    if (!gradeForm.classList.contains("hidden")) {
      gradeForm.reset();
      delete gradeForm.dataset.editIndex;
    }
  });
}

if (gradeForm) {
  gradeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const student = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("subjectName").value;
    const score = Number(document.getElementById("scoreInput").value);

    if (!student || !subject || Number.isNaN(score) || score < 0 || score > 100) {
      return;
    }

    const subjectRef = subjects.find((item) => item.name === subject);
    if (subjectRef) subjectRef.score = score;

    if (gradeForm.dataset.editIndex !== undefined) {
      teacherRows[gradeForm.dataset.editIndex] = { student, subject, score };
    } else {
      teacherRows.push({ student, subject, score });
    }

    gradeForm.reset();
    gradeForm.classList.add("hidden");
    delete gradeForm.dataset.editIndex;
    renderAll();
  });
}

if (downloadCsvBtn) {
  downloadCsvBtn.addEventListener("click", () => {
    const headers = ["Сурагч", "Хичээл", "Дүн"];
    const rows = teacherRows.map((row) => [row.student, row.subject, `${row.score}%`]);
    const csvContent = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dun-tailan.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
}

renderAll();