const greeting = document.querySelector("#greeting");
const time = document.querySelector("#time");

if (new Date().getHours() > 18) {
  greeting.innerText = "Boa noite!";
} else if (new Date().getHours() > 12) {
  greeting.innerText = "Boa tarde!";
} else {
  greeting.innerText = "Bom dia!";
}

setInterval(() => {
  const date = new Date();
  time.innerText = `${
    date.getHours() < 10 ? "0" + date.getHours() : date.getHours()
  }:${date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()}:${
    date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds()
  }`;
}, 1000);
