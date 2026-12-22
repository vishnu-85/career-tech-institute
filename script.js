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
  ["pc-display", "Computer Fundamentals", "Build confidence using computers, folders and essential software. Learn internet basics for safe and productive everyday work."],
  ["file-earmark-text", "MS Office", "Practise Word, Excel and PowerPoint through useful, practical tasks. Develop office-ready skills for study, work and everyday documents."],
  ["calculator", "Tally & Accounting", "Learn core accounting concepts and the basics of Tally entry. Gain hands-on practice with transactions, records and reports."],
  ["code-slash", "Programming & Web Development", "Start with programming logic and create simple, useful applications. Build responsive web pages using essential coding tools."],
  ["palette", "Graphic Design", "Explore the principles of colour, typography and layout. Create posters, banners and digital artwork using design tools."],
  ["phone", "Digital Skills", "Use email, online services and digital tools confidently and safely. Improve your communication and productivity in the digital world."],
  ["mortarboard", "Professional Computer Courses", "Join longer, career-focused programmes built around practical skills. Prepare for workplace tools and advance with guided training."]
];
const features = [
  ["tools", "Practical Learning", "Learn by doing, with hands-on exercises."],
  ["people", "Student-Focused Teaching", "Teaching that keeps the learner at the centre."],
  ["graph-up-arrow", "Skill Development", "Build abilities step by step."],
  ["house-heart", "Supportive Learning Environment", "A place where questions are welcome."],
  ["briefcase", "Career-Oriented Education", "Skills chosen with work in mind."],
  ["compass", "Professional Guidance", "Help in choosing your next step."]
];
const gallery = ["Computer Laboratory", "Classroom Learning", "Student Activities", "Training Sessions", "Institute Events", "Learning Environment"];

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
