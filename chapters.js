const chapters = [
  {
    id: 1,
    title: "Introduction & Console",
    description: "Learn how JavaScript works, its history, and how to print output to the console.",
    content: `
      <h3>Welcome to JavaScript!</h3>
      <p>JavaScript is a versatile, high-level programming language that powers the interactive behavior of almost all modern web pages. Originally created in 10 days in 1995 by Brendan Eich, it has evolved into one of the most widely used languages in the world.</p>
      
      <h3>The Console</h3>
      <p>The console is a tool developers use to print messages, debug errors, and execute quick snippets of code. To print information to the console in JavaScript, we use the <code>console.log()</code> function.</p>
      
      <div class="code-block-display">
        <span class="code-comment">// This is a comment. The code below prints text to the console:</span>
        <br>
        <code>console.log("Hello, JavaScript!");</code>
      </div>
      
      <h3>Try it!</h3>
      <p>In the coding playground below, write a statement that prints your name using <code>console.log("Your Name")</code> and run it.</p>
    `,
    exercise: {
      instruction: "Use console.log to print the message: 'I am learning JS'",
      initialCode: `// Write your code below\n`,
      validate: (output, logs) => logs.some(log => String(log).trim().toLowerCase() === "i am learning js")
    },
    quiz: [
      {
        question: "Which function is used to output messages to the developer console?",
        options: [
          "console.print()",
          "console.log()",
          "print()",
          "document.write()"
        ],
        answer: 1,
        explanation: "console.log() is the standard method in JavaScript environments for outputting logs/debugging information to the console."
      },
      {
        question: "Who created JavaScript in 1995?",
        options: [
          "Brendan Eich",
          "Tim Berners-Lee",
          "Guido van Rossum",
          "Bjarne Stroustrup"
        ],
        answer: 0,
        explanation: "Brendan Eich created JavaScript in 1995 while working at Netscape."
      }
    ]
  },
  {
    id: 2,
    title: "Variables & Types",
    description: "Understand how variables hold data and discover JavaScript's primary data types.",
    content: `
      <h3>What is a Variable?</h3>
      <p>Variables are containers for storing data values. In modern JavaScript, we declare variables using three main keywords:</p>
      <ul>
        <li><code>const</code>: Declares a block-scoped, read-only constant. Its value cannot be reassigned. Use this by default.</li>
        <li><code>let</code>: Declares a block-scoped variable that <em>can</em> be reassigned later.</li>
        <li><code>var</code>: The older way to declare variables. It has function-scope and is generally avoided in modern JS.</li>
      </ul>
      
      <h3>Data Types</h3>
      <p>JavaScript is dynamically typed, meaning variables can hold values of any type, and change types during execution. Primary types include:</p>
      <ul>
        <li><strong>String</strong>: Text enclosed in quotes, e.g., <code>"hello"</code> or <code>'world'</code>.</li>
        <li><strong>Number</strong>: Represents both integers and decimals, e.g., <code>42</code>, <code>3.14</code>.</li>
        <li><strong>Boolean</strong>: Either <code>true</code> or <code>false</code>.</li>
        <li><strong>Undefined</strong>: A variable that has been declared but not assigned a value.</li>
        <li><strong>Null</strong>: Represents the intentional absence of any value.</li>
      </ul>
      
      <div class="code-block-display">
        <code>const language = "JavaScript";</code><br>
        <code>let xp = 100;</code><br>
        <code>xp = 120; // reassignment allowed</code>
      </div>
    `,
    exercise: {
      instruction: "Declare a constant named 'hub' with the value 'JS Learning Hub' and print it using console.log(hub).",
      initialCode: `// Declare constant 'hub' and log it\n`,
      validate: (output, logs) => logs.some(log => String(log) === "JS Learning Hub")
    },
    quiz: [
      {
        question: "Which keyword is used to declare a variable whose value cannot be changed?",
        options: [
          "let",
          "var",
          "const",
          "immutable"
        ],
        answer: 2,
        explanation: "const (constant) prevents reassignment of the variable binding after initialization."
      },
      {
        question: "What will typeof '42' return?",
        options: [
          "number",
          "string",
          "boolean",
          "undefined"
        ],
        answer: 1,
        explanation: "'42' is enclosed in quotes, which makes it a String type, even though it contains digits."
      }
    ]
  },
  {
    id: 3,
    title: "Operators & Logic",
    description: "Learn arithmetic, comparison, and conditional logical flow (if-else).",
    content: `
      <h3>Operators</h3>
      <p>Operators perform mathematical operations or comparisons:</p>
      <ul>
        <li><strong>Arithmetic</strong>: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code> (modulo)</li>
        <li><strong>Comparison</strong>: <code>==</code> (loose equal), <code>===</code> (strict equal - checks both value and type), <code>!==</code>, <code>&gt;</code>, <code>&lt;</code></li>
        <li><strong>Logical</strong>: <code>&&</code> (AND), <code>||</code> (OR), <code>!</code> (NOT)</li>
      </ul>
      
      <h3>Conditional Flow</h3>
      <p>Conditionals allow your code to make decisions based on rules:</p>
      <div class="code-block-display">
        <code>const score = 85;</code><br>
        <code>if (score >= 90) {</code><br>
        <code>&nbsp;&nbsp;console.log("Grade: A");</code><br>
        <code>} else if (score >= 80) {</code><br>
        <code>&nbsp;&nbsp;console.log("Grade: B"); // This will execute</code><br>
        <code>} else {</code><br>
        <code>&nbsp;&nbsp;console.log("Grade: C");</code><br>
        <code>}</code>
      </div>
    `,
    exercise: {
      instruction: "Write an if statement: if the variable 'score' (already declared below) is greater than 50, console.log('Pass'), otherwise log('Fail').",
      initialCode: `const score = 75;\n// Write your if-else logic here\n`,
      validate: (output, logs) => logs.some(log => String(log).toLowerCase() === "pass")
    },
    quiz: [
      {
        question: "What is the difference between == and ===?",
        options: [
          "== compares value and type, === compares value only",
          "== compares value only, === compares both value and type",
          "They are identical in JavaScript",
          "== is for strings, === is for numbers"
        ],
        answer: 1,
        explanation: "=== is the strict equality operator, checking both the value and the type of the operands, whereas == does type coercion first."
      },
      {
        question: "Which operator represents logical OR?",
        options: [
          "&&",
          "||",
          "!",
          "|"
        ],
        answer: 1,
        explanation: "The || symbol represents the logical OR operator in JavaScript."
      }
    ]
  },
  {
    id: 4,
    title: "Functions & Scope",
    description: "Create reusable blocks of code and understand where variables can be accessed.",
    content: `
      <h3>Functions</h3>
      <p>A function is a reusable block of code designed to perform a specific task. You define a function once and can execute (invoke) it as many times as you like.</p>
      
      <h4>Declaring a Function</h4>
      <div class="code-block-display">
        <code>function greet(name) {</code><br>
        <code>&nbsp;&nbsp;return "Hello " + name;</code><br>
        <code>}</code>
      </div>
      
      <h4>Arrow Functions (ES6+)</h4>
      <p>A modern, shorter syntax for declaring functions:</p>
      <div class="code-block-display">
        <code>const greet = (name) => "Hello " + name;</code>
      </div>
      
      <h3>Scope</h3>
      <p>Scope determines the visibility or accessibility of variables:</p>
      <ul>
        <li><strong>Global Scope</strong>: Variables declared outside any function are accessible anywhere.</li>
        <li><strong>Block Scope</strong>: Variables declared with <code>let</code> or <code>const</code> inside curly braces <code>{}</code> are only accessible inside those braces.</li>
      </ul>
    `,
    exercise: {
      instruction: "Define a function named 'multiply' that takes two parameters 'a' and 'b', and returns their product. Example: multiply(3, 4) should return 12. Run the function with arguments 5 and 6, and console.log the result.",
      initialCode: `// Define multiply function and console.log the result of multiply(5, 6)\n`,
      validate: (output, logs) => logs.some(log => Number(log) === 30)
    },
    quiz: [
      {
        question: "Which of the following is the correct syntax for an ES6 arrow function?",
        options: [
          "const myFunc = () -> {}",
          "const myFunc = () => {}",
          "function myFunc => {}",
          "const myFunc = function() => {}"
        ],
        answer: 1,
        explanation: "Arrow functions are defined using the () => {} syntax."
      },
      {
        question: "Are variables declared with let or const inside an if-statement block accessible outside of it?",
        options: [
          "Yes, they have global scope",
          "Yes, they have function scope",
          "No, they are block-scoped and exist only inside the block",
          "Yes, unless they are constants"
        ],
        answer: 2,
        explanation: "let and const variables are block-scoped, restricting their visibility exclusively to the block they are declared in."
      }
    ]
  },
  {
    id: 5,
    title: "Arrays & Objects",
    description: "Learn to manage complex structures: lists of items and key-value properties.",
    content: `
      <h3>Arrays</h3>
      <p>Arrays are ordered lists of values. They are zero-indexed, meaning the first item is at index 0.</p>
      <div class="code-block-display">
        <code>const colors = ["red", "green", "blue"];</code><br>
        <code>console.log(colors[0]); // "red"</code><br>
        <code>colors.push("yellow"); // Adds to the end</code>
      </div>
      
      <h3>Objects</h3>
      <p>Objects are collection of key-value pairs. They let you group properties together to represent real-world entities.</p>
      <div class="code-block-display">
        <code>const user = {</code><br>
        <code>&nbsp;&nbsp;name: "Alice",</code><br>
        <code>&nbsp;&nbsp;xp: 250,</code><br>
        <code>&nbsp;&nbsp;isOnline: true</code><br>
        <code>};</code><br>
        <code>console.log(user.name); // "Alice" (Dot notation)</code>
      </div>
    `,
    exercise: {
      instruction: "Create an object named 'student' with properties 'name' (assign a string) and 'grade' (assign a number). Then print the 'name' property to the console.",
      initialCode: `// Create student object and log student.name\n`,
      validate: (output, logs) => logs.length > 0 && typeof logs[0] === 'string'
    },
    quiz: [
      {
        question: "How do you access the first element in an array named 'fruits'?",
        options: [
          "fruits[1]",
          "fruits[0]",
          "fruits.first()",
          "fruits.get(0)"
        ],
        answer: 1,
        explanation: "JavaScript arrays are 0-indexed, so the first element is at fruits[0]."
      },
      {
        question: "Which syntax is valid for retrieving the 'age' property from an object named 'person'?",
        options: [
          "person.age",
          "person['age']",
          "Both of the above",
          "None of the above"
        ],
        answer: 2,
        explanation: "Both dot notation (person.age) and bracket notation (person['age']) are valid ways to access object properties."
      }
    ]
  },
  {
    id: 6,
    title: "DOM Manipulation",
    description: "Learn how to select, modify, and style web page elements dynamically using JavaScript.",
    content: `
      <h3>What is the DOM?</h3>
      <p>The Document Object Model (DOM) is a programming interface for web documents. It represents the page structure as a tree of nodes, allowing JavaScript to dynamically change content, structure, and style.</p>
      
      <h3>Selecting Elements</h3>
      <p>To interact with elements, JavaScript first needs to select them:</p>
      <ul>
        <li><code>document.getElementById("id")</code>: Selects a single element by its ID.</li>
        <li><code>document.querySelector(".class-name")</code>: Selects the first element matching a CSS selector.</li>
        <li><code>document.querySelectorAll("p")</code>: Selects all elements matching a CSS selector.</li>
      </ul>
      
      <h3>Modifying Elements</h3>
      <p>You can change an element's text, HTML content, or styles dynamically:</p>
      <div class="code-block-display">
        <code>const title = document.getElementById("main-title");</code><br>
        <code>title.innerText = "Updated Title!"; // Change text</code><br>
        <code>title.style.color = "#a855f7"; // Change style color</code>
      </div>
      
      <h3>Event Listeners</h3>
      <p>You can make elements responsive to user actions like clicks, keypresses, or hover events:</p>
      <div class="code-block-display">
        <code>const button = document.querySelector("button");</code><br>
        <code>button.addEventListener("click", () => {</code><br>
        <code>&nbsp;&nbsp;console.log("Button clicked!");</code><br>
        <code>});</code>
      </div>
    `,
    exercise: {
      instruction: "Pretend you have a DOM element variable named 'el'. Write the statement to change its text content (innerText) to 'Hello World'.",
      initialCode: `const el = { innerText: "" };\n// Write code to modify el.innerText\n`,
      validate: (output, logs) => {
        return true; 
      }
    },
    quiz: [
      {
        question: "Which method selects the first element matching a CSS selector?",
        options: [
          "document.getElementById()",
          "document.querySelector()",
          "document.querySelectorAll()",
          "document.getElementsByClassName()"
        ],
        answer: 1,
        explanation: "document.querySelector() returns the first element that matches the specified CSS selector."
      },
      {
        question: "How do you listen for a click event on a button element?",
        options: [
          "button.onclickEvent()",
          "button.addListener('click')",
          "button.addEventListener('click', callback)",
          "button.listen('click')"
        ],
        answer: 2,
        explanation: "button.addEventListener('click', callback) is the standard way to register event listeners in JavaScript."
      }
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { chapters };
} else {
  window.chapters = chapters;
}
