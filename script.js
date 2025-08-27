const movies = [
  {
    title: "Movie 1",
    img: "assets/img/svg/Rectangle 2.svg",
    status: "countdown",
  },
  {
    title: "Movie 2",
    img: "assets/img/svg/Rectangle 2.svg",
    status: "released",
  },
  {
    title: "Movie 3",
    img: "assets/img/svg/Rectangle 2.svg",
    status: "released",
  },
  {
    title: "Movie 4",
    img: "assets/img/svg/Rectangle 2.svg",
    status: "released",
  },
  {
    title: "Movie 5",
    img: "assets/img/svg/Rectangle 2.svg",
    status: "released",
  },
];

const moviesContainer = document.getElementById("movies");

// cards
movies.forEach((movie, index) => {
  const card = document.createElement("div");
  card.className = "card";

  const img = document.createElement("img");
  img.src = movie.img;
  card.appendChild(img);

  const title = document.createElement("p");
  title.textContent = movie.title;
  card.appendChild(title);

  const status = document.createElement("p");

  if (movie.status === "released") {
    status.textContent = "Released";
    status.className = "released";
  } else if (movie.status === "countdown") {
    status.id = "timer";
    status.textContent = "Release in: 00:15";
    status.className = "countdown";
  }

  card.appendChild(status);
  moviesContainer.appendChild(card);
});

// --- timer ---
let timeLeft = 15;
const timerElement = document.getElementById("timer");

if (timerElement) {
  const countdown = setInterval(() => {
    if (timeLeft > 0) {
      timerElement.textContent =
        "Release in: 00:" + (timeLeft < 10 ? "0" + timeLeft : timeLeft);
      timeLeft--;
    } else {
      clearInterval(countdown);
      timerElement.textContent = "Released";
      timerElement.className = "released";
    }
  }, 1000);
}
