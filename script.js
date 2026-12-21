const instituteConfig = {
  name: "Career Tech Institute",
  whatsappNumber: "917388267730", // country code + number, e.g. 91XXXXXXXXXX
  phone: "07388267730",
  email: "info@careertechinstitute.com",
  address: "CARERR TECH INSTITUTE, Atrra Road, Baberu, Banda, Uttar Pradesh 210121",
  social: { facebook: "", instagram: "", youtube: "" }
};

// [icon, name, description]
const courses = [
  ["pc-display","Computer Fundamentals","Learn to use a computer, files and the internet with confidence."],
  ["file-earmark-text","MS Office","Practise Word, Excel and PowerPoint for study and office work."],
  ["calculator","Tally & Accounting","Understand accounting basics and record entries in Tally."],
  ["code-slash","Programming & Web Development","Start writing programs and building web pages."],
  ["palette","Graphic Design","Create posters, banners and other visual designs."],
  ["phone","Digital Skills","Use email, online services and digital tools safely."],
  ["mortarboard","Professional Computer Courses","Longer programmes for career-focused learners."]
];
const features = [
  ["tools","Practical Learning","Learn by doing, with hands-on exercises."],
  ["people","Student-Focused Teaching","Teaching that keeps the learner at the centre."],
  ["graph-up-arrow","Skill Development","Build abilities step by step."],
  ["house-heart","Supportive Learning Environment","A place where questions are welcome."],
  ["briefcase","Career-Oriented Education","Skills chosen with work in mind."],
  ["compass","Professional Guidance","Help in choosing your next step."]
];
const gallery = ["Computer Laboratory","Classroom Learning","Student Activities","Training Sessions","Institute Events","Learning Environment"];

const $ = s => document.querySelector(s);
const card = ([icon, name, text], extra = "") => `<div class="col-sm-6 col-lg-4 reveal"><article class="card h-100"><div class="card-body p-4 d-flex flex-column"><i class="bi bi-${icon}" aria-hidden="true"></i><h3 class="mt-3">${name}</h3><p>${text}</p>${extra}</div></article></div>`;

$("#courseList").innerHTML = courses.map(c => card(c, `<button class="btn btn-primary mt-auto" data-wa="Hello, I am interested in the ${c[1]} course. Please share the details.">Enquire Now</button>`)).join("");
$("#featureList").innerHTML = features.map(f => card(f)).join("");
$("#footerCourses").innerHTML = courses.map(c => `<a href="#courses">${c[1]}</a>`).join("");
// To use real photos, change the path below (for example to .webp)
$("#galleryList").innerHTML = gallery.map((t, i) => `<div class="col-12 col-sm-6 col-lg-4"><button class="tile" data-title="${t}" data-bs-toggle="modal" data-bs-target="#lightbox"><img src="assets/images/gallery-${i + 1}.png" width="800" height="600" loading="lazy" alt="${t}"></button></div>`).join("");

$("#lightbox").addEventListener("show.bs.modal", e => {
  const img = e.relatedTarget.querySelector("img");
  $("#lbImg").src = img.src;
  $("#lbImg").alt = img.alt;
  $("#lbTitle").textContent = e.relatedTarget.dataset.title;
});

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-wa]");
  if (!btn) return;
  const number = instituteConfig.whatsappNumber.replace(/\D/g, "");
  if (!number) return alert("Our WhatsApp number is being updated. Please visit the institute to enquire.");
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(btn.dataset.wa)}`, "_blank", "noopener");
});

// Fill in contact details that have been configured
const labels = { address: "", phone: "Phone: ", email: "Email: ", whatsappNumber: "WhatsApp: " };
document.querySelectorAll("[data-info]").forEach(el => {
  const key = el.dataset.info, value = instituteConfig[key];
  if (value && !value.startsWith("REPLACE")) el.textContent = labels[key] + value;
});
$("#social").innerHTML = Object.entries(instituteConfig.social).filter(([, url]) => url)
  .map(([n, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${n}"><i class="bi bi-${n}"></i></a>`).join("");
$("#year").textContent = new Date().getFullYear();

// Close the mobile menu after choosing a link
document.querySelectorAll("#menu a, #menu button").forEach(el => el.addEventListener("click", () => {
  if ($("#menu").classList.contains("show")) bootstrap.Collapse.getOrCreateInstance($("#menu")).hide();
}));

function onScroll() {
  let current = "home";
  document.querySelectorAll("main section[id]").forEach(s => { if (s.getBoundingClientRect().top <= 120) current = s.id; });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll(".nav-link").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $(".top").hidden = scrollY < 500;
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("show"); io.unobserve(x.target); }
  }), { threshold: .1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
