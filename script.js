const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const summaryInput = document.getElementById("summary");

const previewName = document.getElementById("previewName");
const previewContact = document.getElementById("previewContact");
const previewSummary = document.getElementById("previewSummary");
const previewEducation = document.getElementById("previewEducation");
const previewSkills = document.getElementById("previewSkills");
const previewExperience = document.getElementById("previewExperience");
const progress = document.getElementById("progress");

function updateProgress() {
  let filled = document.querySelectorAll("input:not([type=checkbox]):valid, textarea:valid").length;
  progress.style.width = Math.min((filled / 4) * 100, 100) + "%";
}

nameInput.addEventListener("input", () => {
  previewName.textContent = nameInput.value || "Your Name";
  updateProgress();
});

emailInput.addEventListener("input", updateContact);
phoneInput.addEventListener("input", updateContact);

function updateContact() {
  previewContact.textContent = `${emailInput.value} | ${phoneInput.value}`;
  updateProgress();
}

summaryInput.addEventListener("input", () => {
  previewSummary.textContent = summaryInput.value;
  updateProgress();
});

function addEducation() {
  const input = document.createElement("input");
  input.placeholder = "Degree / Institution";
  input.oninput = updateEducation;
  document.getElementById("educationContainer").appendChild(input);
}

function updateEducation() {
  previewEducation.innerHTML = "";
  document.querySelectorAll("#educationContainer input").forEach(i => {
    if (i.value) {
      const li = document.createElement("li");
      li.textContent = i.value;
      previewEducation.appendChild(li);
    }
  });
}

function addExperience() {
  const input = document.createElement("input");
  input.placeholder = "Role / Company";
  input.oninput = updateExperience;
  document.getElementById("experienceContainer").appendChild(input);
}

function updateExperience() {
  previewExperience.innerHTML = "";
  document.querySelectorAll("#experienceContainer input").forEach(i => {
    if (i.value) {
      const li = document.createElement("li");
      li.textContent = i.value;
      previewExperience.appendChild(li);
    }
  });
}

document.querySelectorAll(".skills-section input").forEach(skill => {
  skill.addEventListener("change", () => {
    previewSkills.innerHTML = "";
    document.querySelectorAll(".skills-section input:checked").forEach(s => {
      const li = document.createElement("li");
      li.textContent = s.value;
      previewSkills.appendChild(li);
    });
  });
});

document.getElementById("resumeForm").addEventListener("reset", () => {
  setTimeout(() => {
    previewName.textContent = "Your Name";
    previewContact.textContent = "Email | Phone";
    previewSummary.textContent = "";
    previewEducation.innerHTML = "";
    previewSkills.innerHTML = "";
    previewExperience.innerHTML = "";
    progress.style.width = "0%";
  }, 100);
});

function downloadPDF() {
  html2pdf().from(document.getElementById("resumePreview")).set({
    margin: 0.5,
    filename: "My_Resume.pdf",
    html2canvas: { scale: 2 },
    jsPDF: { format: "a4", orientation: "portrait" }
  }).save();
}
