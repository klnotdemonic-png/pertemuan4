const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close-modal");
const form = document.getElementById("data-form");
const result = document.getElementById("result");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");

let currentFunction = null;

// Pertanyaan untuk setiap tombol F
const questions = {
  1: ["Masukkan nama kamu:", "Masukkan umur kamu:"],
  2: ["Apa hobi kamu?", "Berapa kali seminggu kamu melakukannya?"],
  3: ["Apa cita-cita kamu?", "Kenapa kamu memilih itu?"],
  4: ["Apa warna favorit kamu?", "Kenapa suka warna itu?"],
  5: ["Film apa yang paling kamu suka?", "Kenapa film itu spesial?"],
  6: ["Makanan favorit kamu apa?", "Siapa yang pertama kali buatkan itu untukmu?"],
  7: ["Tempat liburan impian kamu?", "Dengan siapa kamu ingin ke sana?"],
  8: ["Siapa orang yang menginspirasimu?", "Apa hal yang kamu pelajari darinya?"],
  9: ["Apa hal tersulit yang pernah kamu lewati?", "Apa yang kamu pelajari dari itu?"],
  10: ["Jika punya kekuatan super, kamu ingin apa?", "Untuk apa kamu gunakan kekuatan itu?"]
};

// Buka modal
document.querySelectorAll(".func-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const num = btn.dataset.func;
    currentFunction = num;
    const [q1, q2] = questions[num];
    label1.textContent = q1;
    label2.textContent = q2;
    input1.value = "";
    input2.value = "";
    modal.classList.remove("hidden");
  });
});

// Tutup modal
closeBtn.addEventListener("click", () => modal.classList.add("hidden"));

// Submit jawaban
form.addEventListener("submit", e => {
  e.preventDefault();
  const ans1 = input1.value.trim();
  const ans2 = input2.value.trim();
  result.innerHTML += `<p><b>F${currentFunction}:</b> ${ans1} ${ans2 ? "— " + ans2 : ""}</p>`;
  modal.classList.add("hidden");
});

// Tombol clear hasil
document.getElementById("clear").addEventListener("click", () => {
  result.innerHTML = "";
});
