function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function displayNumbers() {
  const r1 = getRandomInt(1, 100);
  const r2 = getRandomInt(1, 100);
  const r3 = getRandomInt(1, 100);

  document.getElementById("out1").innerHTML = r1;
  document.getElementById("out2").innerHTML = r2;
  document.getElementById("out3").innerHTML = r3;
  document.getElementById("out_final").innerHTML = "Make your guess!";
  document.getElementById("in").value = "";
}

function logic() {
  const r1 = parseInt(document.getElementById("out1").innerHTML);
  const r2 = parseInt(document.getElementById("out2").innerHTML);
  const r3 = parseInt(document.getElementById("out3").innerHTML);

  const choices = [r1, r2, r3];
  const final = choices[Math.floor(Math.random() * choices.length)];

  let value = parseInt(document.getElementById("in").value);
  if (value === final) {
    document.getElementById("out_final").innerHTML = "You are correct! 🎉";
  }
  else {
    document.getElementById("out_final").innerHTML = `You are wrong, the answer was ${final}`;
  }
  //displayNumbers()
  setTimeout(displayNumbers, 2400);
}

window.onload = function () {
  displayNumbers();
};