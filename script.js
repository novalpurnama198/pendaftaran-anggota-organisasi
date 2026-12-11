const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const fields = ["nama", "nim", "email", "prodi", "alasan"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showMessage(text, type) {
  message.textContent = text;
  message.className = `form-message ${type}`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  message.className = "form-message";
  message.textContent = "";

  let firstInvalid = null;
  fields.forEach(id => {
    const field = document.getElementById(id);
    const empty = field.value.trim() === "";
    const invalidEmail = id === "email" && !empty && !emailPattern.test(field.value.trim());
    field.classList.toggle("invalid", empty || invalidEmail);
    field.setAttribute("aria-invalid", String(empty || invalidEmail));
    if ((empty || invalidEmail) && !firstInvalid) firstInvalid = field;
  });

  const consent = document.getElementById("consent");
  if (firstInvalid) {
    showMessage(
      firstInvalid.id === "email" && firstInvalid.value.trim() !== ""
        ? "Format email belum benar. Periksa kembali alamat email Anda."
        : "Masih ada kolom wajib yang belum diisi. Lengkapi formulir terlebih dahulu.",
      "error"
    );
    firstInvalid.focus();
    return;
  }

  if (!consent.checked) {
    showMessage("Centang persetujuan data sebelum mengirim pendaftaran.", "error");
    consent.focus();
    return;
  }

  const registration = {
    nama: document.getElementById("nama").value.trim(),
    nim: document.getElementById("nim").value.trim(),
    email: document.getElementById("email").value.trim(),
    prodi: document.getElementById("prodi").value.trim(),
    alasan: document.getElementById("alasan").value.trim(),
    tanggal: new Date().toISOString()
  };

  // Penyimpanan demo di browser yang digunakan; bukan database pusat.
  const saved = JSON.parse(localStorage.getItem("himaRegistrations") || "[]");
  saved.push(registration);
  localStorage.setItem("himaRegistrations", JSON.stringify(saved));

  showMessage(`Pendaftaran berhasil dikirim, ${registration.nama}! Data tersimpan pada browser ini.`, "success");
  form.reset();
  fields.forEach(id => {
    const field = document.getElementById(id);
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
  });
});

fields.forEach(id => {
  const field = document.getElementById(id);
  field.addEventListener("input", () => {
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
  });
});
