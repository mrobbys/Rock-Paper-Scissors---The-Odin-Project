function getComputerChoice() {
  let randNum = Math.random();

  if (randNum < 0.33) return "batu";
  if (randNum < 0.66) return "kertas";
  return "gunting";
}

function getHumanChoice() {
  let choice = prompt("Masukkan pilihan (gunting, batu, kertas):");
  if (choice !== "gunting" && choice !== "batu" && choice !== "kertas") {
    alert("Pilihan tidak valid! Silakan coba lagi.");
    return getHumanChoice();
  }
  return choice.toLowerCase();
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    let hc = humanChoice.toLowerCase();
    let com = computerChoice.toLowerCase();

    if (hc === computerChoice) {
      return "Seri!";
    } else if (
      (hc === "gunting" && com === "kertas") ||
      (hc === "batu" && com === "gunting") ||
      (hc === "kertas" && com === "batu")
    ) {
      humanScore++;
      return `Kamu Menang ! ${hc} mengalahkan ${com}`;
    } else {
      computerScore++;
      return `Kamu Kalah ! ${com} mengalahkan ${hc}`;
    }
  }

  for (let i = 0; i < 5; i++) {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    console.log(`--- Ronde ${i + 1}`);
    console.log(playRound(humanChoice, computerChoice));
  }

  if (humanScore > computerScore) {
    console.log("Kamu menang dalam permainan ini!");
    console.log(``);
  } else if (humanScore < computerScore) {
    console.log("Komputer menang dalam permainan ini!");
  } else {
    console.log("Permainan berakhir seri!");
  }

  console.log(`Skor Akhir - Kamu: ${humanScore}, Komputer: ${computerScore}`);
}

playGame();
