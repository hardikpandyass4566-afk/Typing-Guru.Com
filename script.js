const paragraphs = [
`Typing is an important skill for students and professionals. Regular typing practice improves speed and accuracy. When you type daily with focus, your finger movement becomes automatic and you make fewer mistakes. Always sit straight and keep your eyes on the screen instead of the keyboard. Practice slowly first and then increase speed.`,

`Computers are used in almost every field today including education, banking, health and business. Learning typing helps you finish your work faster and saves time. Good typing speed also helps in exams and office jobs. Consistent practice with long paragraphs builds confidence and control over the keyboard.`,

`Discipline and patience are the keys to mastering any skill. Typing is not learned in one day but through repeated effort. Try to type correctly instead of typing fast at the beginning. Accuracy creates speed later. Track your progress every day and try to beat your previous score in each typing test session.`
];

let timeLeft = 60;
let timer = null;
let currentText = "";

function startTest() {
  document.getElementById("inputBox").value = "";
  currentText = paragraphs[Math.floor(Math.random() * paragraphs.length)];
  document.getElementById("paragraph").innerText = currentText;

  timeLeft = 60;
  document.getElementById("time").innerText = timeLeft;
  document.getElementById("wpm").innerText = 0;
  document.getElementById("acc").innerText = 0;

  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;
    if (timeLeft === 0) clearInterval(timer);
  }, 1000);
}

function checkTyping() {
  const typed = document.getElementById("inputBox").value;

  let correct = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentText[i]) correct++;
  }

  const accuracy = typed.length
    ? Math.round((correct / typed.length) * 100)
    : 0;

  const words = typed.length / 5;
  const wpm = Math.round(words * (60 / (60 - timeLeft + 1)));

  document.getElementById("acc").innerText = accuracy;
  document.getElementById("wpm").innerText = wpm;
}
