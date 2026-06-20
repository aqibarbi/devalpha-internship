function switchTab(btn, id) {
document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
document
    .querySelectorAll(".tab-panel")
    .forEach((p) => p.classList.remove("active"));
btn.classList.add("active");
document.getElementById(id).classList.add("active");
}
function addTodo() {
const inp = document.getElementById("todo-input");
const val = inp.value.trim();
if (!val) return;
const list = document.getElementById("todo-list");
const item = document.createElement("div");
item.className = "todo-item";
item.innerHTML =
    '<input type="checkbox" onchange="toggleTodo(this)"><span>' +
    val +
    '</span><button class="todo-del" onclick="deleteTodo(this)" aria-label="Delete">&#128465;</button>';
list.appendChild(item);
inp.value = "";
inp.focus();
updateStats();
}
function toggleTodo(cb) {
cb.nextElementSibling.classList.toggle("done", cb.checked);
updateStats();
}
function deleteTodo(btn) {
btn.closest(".todo-item").remove();
updateStats();
}
function clearCompleted() {
document
    .querySelectorAll(".todo-item input:checked")
    .forEach((cb) => cb.closest(".todo-item").remove());
updateStats();
}
function updateStats() {
const all = document.querySelectorAll(".todo-item").length;
const done = document.querySelectorAll(".todo-item input:checked").length;
document.getElementById("todo-stats").textContent =
    done + " of " + all + " tasks completed";
}
function openModal(id) {
document.getElementById(id).classList.add("show");
}
function closeModal(id) {
document.getElementById(id).classList.remove("show");
}
function closeModalBg(e, id) {
if (e.target === document.getElementById(id)) closeModal(id);
}
document.addEventListener("keydown", (e) => {
if (e.key === "Escape")
    document
    .querySelectorAll(".modal-overlay.show")
    .forEach((m) => m.classList.remove("show"));
});
let sliderIdx = 0,
sliderTimer = null;
function moveSlider(dir) {
sliderIdx = (sliderIdx + dir + 3) % 3;
goToSlide(sliderIdx);
resetSliderTimer();
}
function goToSlide(i) {
sliderIdx = i;
document.getElementById("slider-track").style.transform =
    "translateX(-" + i * 100 + "%)";
document
    .querySelectorAll(".dot")
    .forEach((d, idx) => d.classList.toggle("active", idx === i));
}
function resetSliderTimer() {
clearInterval(sliderTimer);
sliderTimer = setInterval(() => moveSlider(1), 3500);
}
resetSliderTimer();
function toggleAcc(btn) {
const item = btn.closest(".acc-item");
const wasOpen = item.classList.contains("open");
document.querySelectorAll(".acc-item").forEach((i) => {
    i.classList.remove("open");
    i.querySelector(".acc-header").setAttribute("aria-expanded", "false");
});
if (!wasOpen) {
    item.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
}
}
let count = 0;
function changeCount(n) {
count = Math.max(0, count + n);
document.getElementById("counter-val").textContent = count;
document.getElementById("counter-info").textContent =
    count === 0
    ? "Click + or - to change the count"
    : count === 1
        ? "1 item selected"
        : count + " items selected";
}
function resetCount() {
count = 0;
document.getElementById("counter-val").textContent = 0;
document.getElementById("counter-info").textContent =
    "Click + or - to change the count";
}
function toggleDropdown() {
const dd = document.getElementById("dropdown");
const isOpen = dd.classList.toggle("open");
dd.querySelector(".dropdown-trigger").setAttribute("aria-expanded", isOpen);
}
function selectOption(val) {
document.getElementById("dropdown-selected").textContent = val;
document.getElementById("dropdown-result").textContent = "Selected: " + val;
const dd = document.getElementById("dropdown");
dd.classList.remove("open");
dd.querySelector(".dropdown-trigger").setAttribute("aria-expanded", "false");
dd.querySelectorAll(".dropdown-item").forEach((item) =>
    item.classList.toggle("selected", item.textContent.trim().includes(val)),
);
}
document.addEventListener("click", (e) => {
const dd = document.getElementById("dropdown");
if (!dd.contains(e.target)) {
    dd.classList.remove("open");
    dd.querySelector(".dropdown-trigger").setAttribute(
    "aria-expanded",
    "false",
    );
}
});
function setProgress(id, val) {
document.getElementById(id).style.width = val + "%";
document.getElementById(id + "-val").textContent = val + "%";
}
function animateProgress() {
setProgress("p1", 85);
setProgress("p2", 72);
setProgress("p3", 55);
}
function resetProgress() {
setProgress("p1", 75);
setProgress("p2", 60);
setProgress("p3", 40);
}
function validateField(el, type) {
const val = el.value.trim();
const msgEl = document.getElementById("msg-" + el.id);
let ok = false,
    msg = "";
if (type === "name") {
    ok = val.length >= 2;
    msg = ok ? "Looks good!" : "Name must be at least 2 characters";
} else if (type === "email") {
    ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    msg = ok ? "Valid email!" : "Please enter a valid email address";
} else if (type === "phone") {
    ok = /^\+?[\d\s\-]{7,15}$/.test(val);
    msg = ok ? "Valid number!" : "Enter a valid phone number";
} else if (type === "select") {
    ok = val !== "";
    msg = ok ? "Great choice!" : "Please select a skill";
} else if (type === "message") {
    ok = val.length >= 10;
    msg = ok ? "Message looks good!" : "Message must be at least 10 characters";
}
el.className = val === "" ? "" : ok ? "success" : "error";
msgEl.className = "field-msg " + (val === "" ? "" : ok ? "success" : "error");
msgEl.textContent = val === "" ? "" : (ok ? "✅ " : "❌ ") + msg;
return ok && val !== "";
}
function submitForm() {
const fields = [
    { el: document.getElementById("f-name"), type: "name" },
    { el: document.getElementById("f-email"), type: "email" },
    { el: document.getElementById("f-phone"), type: "phone" },
    { el: document.getElementById("f-skill"), type: "select" },
    { el: document.getElementById("f-msg"), type: "message" },
];
const allValid = fields.every((f) => validateField(f.el, f.type));
const result = document.getElementById("form-result");
if (allValid) {
    result.className = "form-result success";
    result.textContent =
    "✅ Application submitted successfully! We will get back to you soon.";
    fields.forEach((f) => {
    f.el.value = "";
    f.el.className = "";
    document.getElementById("msg-" + f.el.id).textContent = "";
    });
    document.getElementById("f-skill").selectedIndex = 0;
} else {
    result.className = "form-result error";
    result.textContent = "❌ Please fix the errors above before submitting.";
}
result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
updateStats();
