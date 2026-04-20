let balance = 5000;

function deposit() {
  const amount = Number(document.getElementById("amount").value);
  const message = document.getElementById("message");

  if (amount <= 0 || isNaN(amount)) {
    message.style.color = "red";
    message.innerText = "Please enter a valid amount.";
    return;
  }

  balance += amount;
  document.getElementById("balance").innerText = balance;
  message.style.color = "green";
  message.innerText = "Deposit successful!";
  document.getElementById("amount").value = "";
}

function withdraw() {
  const amount = Number(document.getElementById("amount").value);
  const message = document.getElementById("message");

  if (amount <= 0 || isNaN(amount)) {
    message.style.color = "red";
    message.innerText = "Please enter a valid amount.";
    return;
  }

  if (amount > balance) {
    message.style.color = "red";
    message.innerText = "Insufficient balance!";
    return;
  }

  balance -= amount;
  document.getElementById("balance").innerText = balance;
  message.style.color = "green";
  message.innerText = "Withdrawal successful!";
  document.getElementById("amount").value = "";
}