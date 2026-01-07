// Deklarasi Variabel DOM
const buttons = document.querySelectorAll(".btn");
const pilihanManusia = document.getElementById("human-choice");
const pilihanKomputer = document.getElementById("computer-choice");
const roundResult = document.getElementById("round-result");
const scoreDisplay = document.getElementById("score");
const finalWinner = document.getElementById("final-winner");
const resetButton = document.getElementById("main-lagi");

// Variabel Skor (State)
let humanScore = 0;
let computerScore = 0;

// Fungsi pilihan komputer
function getComputerChoice() {
  const choices = ["batu", "kertas", "gunting"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Fungsi utama satu ronde
function playRound(humanChoice, computerChoice) {
  // 1. Sinkronisasi input
  let hc = humanChoice.toLowerCase();
  let com = computerChoice.toLowerCase();

  // 2. Update tampilan pilihan di layar
  pilihanManusia.textContent = `Pilihan Kamu: ${hc}`;
  pilihanKomputer.textContent = `Pilihan Komputer: ${com}`;

  // 3. Logika penentuan pemenang ronde
  if (hc === com) {
    roundResult.textContent = "Hasilnya Seri!";
  } else if (
    (hc === "gunting" && com === "kertas") ||
    (hc === "batu" && com === "gunting") ||
    (hc === "kertas" && com === "batu")
  ) {
    humanScore++;
    roundResult.textContent = `Kamu Menang! ${hc} mengalahkan ${com}`;
  } else {
    computerScore++;
    roundResult.textContent = `Kamu Kalah! ${com} mengalahkan ${hc}`;
  }

  // 4. Update tampilan skor (setiap ronde)
  scoreDisplay.textContent = `Skor Akhir - Kamu: ${humanScore}, Komputer: ${computerScore}`;

  // 5. Cek jika sudah ada yang mencapai skor 5
  checkWinner();
}

function checkWinner() {
  if (humanScore === 5 || computerScore === 5) {
    // Tampilkan pemenang akhir
    if (humanScore === 5) {
      finalWinner.textContent = "SELAMAT! Kamu adalah pemenang utama!";
    } else {
      finalWinner.textContent = "KOMPUTER MENANG! Coba lagi lain kali.";
    }

    // Matikan tombol game agar tidak bisa lanjut
    buttons.forEach((btn) => {
      if (btn.id !== "main-lagi") btn.disabled = true;
    });

    // Tampilkan tombol reset
    resetButton.hidden = false;
  }
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  // Klik tombol Batu/Kertas/Gunting
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      // Kita hanya jalankan playRound jika game belum selesai
      if (humanScore < 5 && computerScore < 5) {
        const humanSelection = button.id;
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
      }
    });
  });

  // Klik tombol Main Lagi (Reset)
  resetButton.addEventListener("click", () => {
    // Reset skor
    humanScore = 0;
    computerScore = 0;

    // Reset tampilan
    pilihanManusia.textContent = "Pilihan Kamu: -";
    pilihanKomputer.textContent = "Pilihan Komputer: -";
    roundResult.textContent = "Klik tombol untuk mulai bermain!";
    scoreDisplay.textContent = "Skor Akhir - Kamu: 0, Komputer: 0";
    finalWinner.textContent = "";

    // Aktifkan kembali tombol
    buttons.forEach((btn) => (btn.disabled = false));
    resetButton.hidden = true;
  });
});
