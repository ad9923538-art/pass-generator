const passwordBox = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");
const strengthText = document.getElementById("strength");
const message = document.getElementById("message");

const lowerBox = document.getElementById("lower");
const upperBox = document.getElementById("upper");
const numbersBox = document.getElementById("numbers");
const symbolsBox = document.getElementById("symbols");

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{}?";

function randomIndex(max) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

function generatePassword() {
  message.textContent = "";

  let pool = "";
  let typesUsed = 0;
  if (lowerBox.checked) { pool += LOWER; typesUsed++; }
  if (upperBox.checked) { pool += UPPER; typesUsed++; }
  if (numbersBox.checked) { pool += NUMBERS; typesUsed++; }
  if (symbolsBox.checked) { pool += SYMBOLS; typesUsed++; }

  if (pool === "") {
    message.textContent = "Tick at least one option!";
    return;
  }

  const length = Number(lengthSlider.value);
  let password = "";
  for (let i = 0; i < length; i++) {
    password += pool[randomIndex(pool.length)];
  }

  passwordBox.value = password;
  showStrength(length, typesUsed);
}

function showStrength(length, typesUsed) {
  let label, color;
  if (length >= 16 && typesUsed >= 3) {
    label = "Strong 💪"; color = "#27ae60";
  } else if (length >= 10 && typesUsed >= 2) {
    label = "Medium 🙂"; color = "#e67e22";
  } else {
    label = "Weak 😬"; color = "#c0392b";
  }
  strengthText.textContent = label;
  strengthText.style.color = color;
}

function copyPassword() {
  if (passwordBox.value === "") return;
  navigator.clipboard.writeText(passwordBox.value)
    .then(() => {
      copyBtn.textContent = "✅";
      setTimeout(() => (copyBtn.textContent = "📋"), 1200);
    })
    .catch(() => {
      passwordBox.select();
    });
}

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

generatePassword();
