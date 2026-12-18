const players = document.querySelectorAll(".demos__element");

// formata segundos em m:ss
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

players.forEach((player) => {
  const audio = player.querySelector("audio");
  const button = player.querySelector(".play-button");
  const icon = button.querySelector("img");
  const time = player.querySelector(".demos__time");
  const bar = player.querySelector(".demos__bar");
  const progress = player.querySelector(".demos__progress");
  const volume = player.querySelector(".demos__volume input");

  // mostra a duração total quando os dados carregam
  audio.addEventListener("loadedmetadata", () => {
    time.textContent = `0:00/${formatTime(audio.duration)}`;
  });

  // play / pause
  button.addEventListener("click", () => {
    if (audio.paused) {
      // pausa os outros antes de tocar este
      players.forEach((other) => {
        const otherAudio = other.querySelector("audio");
        if (otherAudio !== audio) otherAudio.pause();
      });
      audio.play();
    } else {
      audio.pause();
    }
  });

  // troca o ícone conforme o estado real do áudio
  audio.addEventListener("play", () => {
    icon.src = "./assets/images/pause-icon.svg";
  });
  audio.addEventListener("pause", () => {
    icon.src = "./assets/images/play-icon.svg";
  });

  // atualiza barra e tempo enquanto toca
  audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = `${percent}%`;
    time.textContent = `${formatTime(audio.currentTime)}/${formatTime(audio.duration)}`;
  });

  // quando termina volta ao início
  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    progress.style.width = "0%";
  });

  // clique na barra pula pra aquele ponto
  bar.addEventListener("click", (e) => {
    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    audio.currentTime = (clickX / rect.width) * audio.duration;
  });

  // volume
  volume.addEventListener("input", () => {
    audio.volume = volume.value;
  });
});

// menu hambúrguer (mobile)
const toggle = document.querySelector(".navbar__toggle");
const navbar = document.querySelector(".navbar");
const menuLinks = document.querySelectorAll(".navbar__menu a");

function setMenu(open) {
  navbar.classList.toggle("navbar--open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

toggle.addEventListener("click", () => {
  setMenu(!navbar.classList.contains("navbar--open"));
});

// fecha ao clicar em um link
menuLinks.forEach((link) =>
  link.addEventListener("click", () => setMenu(false)),
);

// fecha com Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// garante menu fechado ao voltar para desktop
window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});
