const participants = [];

const form = document.getElementById("registration-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const levelSelect = document.getElementById("level");
const waCheckbox = document.getElementById("join-wa");
const participantsList = document.getElementById("participants-list");
const errorEl = document.getElementById("error-message");
const successEl = document.getElementById("success-message");
const darkModeToggle = document.getElementById("dark-mode-toggle");

function renderParticipants() {
    participantsList.innerHTML = "";
    for (const p of participants) {
        const li = document.createElement("li");
        li.textContent = `${p.name} – ${p.level} ${p.joinWA ? "(Join WA group)" : ""}`;
        participantsList.appendChild(li);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const level = levelSelect.value;
    const joinWA = waCheckbox.checked;

    // VALIDASI: Cek Email Duplikat
    const isDuplicate = participants.some(p => p.email === email);
    if (isDuplicate) {
        errorEl.textContent = "Error: Email sudah terdaftar!";
        successEl.textContent = "";
        return;
    }

    if (!name || !email || !email.includes("@")) {
        errorEl.textContent = "Masukkan nama dan email yang valid!";
        successEl.textContent = "";
        return;
    }

    errorEl.textContent = "";
    participants.push({ name, email, level, joinWA });
    renderParticipants();

    form.reset();
    successEl.textContent = "Pendaftaran berhasil!";
    setTimeout(() => { successEl.textContent = ""; }, 3000);
});

// LOGIK: Toggle Dark Mode
darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    darkModeToggle.textContent = document.body.classList.contains("dark-theme") 
        ? "Light Mode" 
        : "Dark Mode";
});