# Experiment 1.1.2 -- Responsive Banking UI

## Aim

To build a responsive banking interface that allows users to perform
deposit and withdrawal operations using JavaScript, while implementing
responsive design using CSS Flexbox and media queries.

------------------------------------------------------------------------

## Objectives

-   To design a balance display using CSS Flexbox\
-   To implement a responsive layout using media queries\
-   To create deposit and withdrawal buttons using JavaScript event
    handlers\
-   To add input validation and user feedback\
-   To understand DOM manipulation and basic state management

------------------------------------------------------------------------

## Hardware / Software Requirements

-   Computer / Laptop\
-   Operating System: Windows / Linux / macOS\
-   Web Browser (Chrome / Edge)\
-   Code Editor (VS Code)\
-   GitHub account\
-   Vercel (for deployment)

------------------------------------------------------------------------

## About the Program

This experiment focuses on building a simple banking user interface
using HTML, CSS, and JavaScript.\
It helps in understanding responsive web design principles, DOM
manipulation, and state management by maintaining and updating the
account balance dynamically based on user interactions.

------------------------------------------------------------------------

## Procedure

1.  Create a project folder and add `index.html`, `style.css`, and
    `script.js`
2.  Design the structure of the banking interface using HTML
3.  Style the interface using CSS Flexbox
4.  Add responsiveness using media queries
5.  Implement deposit and withdrawal functionality using JavaScript
6.  Validate user input and display feedback messages
7.  Test the application locally
8.  Upload the project to GitHub
9.  Deploy the project using Vercel

------------------------------------------------------------------------

## Code Snippets

### HTML

``` html
<h2>₹ <span id="balance">5000</span></h2>
<input type="number" id="amount" placeholder="Enter amount">
<button onclick="deposit()">Deposit</button>
<button onclick="withdraw()">Withdraw</button>
```

### CSS

``` css
.buttons {
  display: flex;
  gap: 10px;
}

@media (max-width: 500px) {
  .buttons {
    flex-direction: column;
  }
}
```

### JavaScript

``` javascript
let balance = 5000;

function deposit() {
  balance += Number(amount.value);
  document.getElementById("balance").innerText = balance;
}
```

------------------------------------------------------------------------

## Output

A responsive banking interface that displays the current balance and
allows users to deposit and withdraw money with proper validation and
feedback messages.

------------------------------------------------------------------------

## Learning Outcomes

After completing this experiment, the learner will be able to: - Design
responsive layouts using CSS Flexbox\
- Apply media queries for responsive design\
- Manipulate the DOM using JavaScript\
- Handle events in JavaScript\
- Perform input validation\
- Manage application state using JavaScript\
- Deploy static web applications using Vercel

------------------------------------------------------------------------

## Deployment

-   GitHub Repository: *(Add your repository link here)*\
-   Live Project (Vercel): *(Add your deployed link here)*
