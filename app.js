document.addEventListener("DOMContentLoaded", () => {
  // Initialize Stats and state
  dashboard.init();
  
  // Elements Reference
  const appState = {
    currentChapterIndex: 0,
    theme: localStorage.getItem("js_hub_theme") || "dark"
  };

  const elements = {
    html: document.documentElement,
    bgCanvas: document.getElementById("bg-canvas"),
    themeToggle: document.getElementById("theme-toggle"),
    navXpCount: document.getElementById("nav-xp-count"),
    navItems: document.querySelectorAll(".nav-item"),
    sections: document.querySelectorAll(".section-container"),
    
    // Path Elements
    pathNodesList: document.getElementById("path-nodes-list"),
    
    // Dashboard Elements
    dashProgressCircle: document.getElementById("dash-progress-circle"),
    dashCompletedFraction: document.getElementById("dash-completed-fraction"),
    dashXpValue: document.getElementById("dash-xp-value"),
    dashStreakValue: document.getElementById("dash-streak-value"),
    dashBadgesGrid: document.getElementById("dash-badges-grid"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    
    // Chapters Elements
    chapterListNav: document.getElementById("chapter-list-nav"),
    chapterTitle: document.getElementById("chapter-title"),
    chapterDesc: document.getElementById("chapter-desc"),
    chapterTextContent: document.getElementById("chapter-text-content"),
    playgroundTaskDesc: document.getElementById("playground-task-desc"),
    codeEditor: document.getElementById("code-editor"),
    resetCodeBtn: document.getElementById("reset-code-btn"),
    runCodeBtn: document.getElementById("run-code-btn"),
    consoleOutput: document.getElementById("console-output"),
    clearConsoleBtn: document.getElementById("clear-console-btn"),
    editorLineNumbers: document.getElementById("editor-line-numbers"),
    
    // Quiz Elements
    quizBlock: document.getElementById("quiz-block"),
    quizQuestionsContainer: document.getElementById("quiz-questions-container"),
    submitQuizBtn: document.getElementById("submit-quiz-btn"),
    quizResultFeedback: document.getElementById("quiz-result-feedback"),
    
    // Nav Buttons
    prevChapterBtn: document.getElementById("prev-chapter-btn"),
    nextChapterBtn: document.getElementById("next-chapter-btn"),
    
    // Contact Elements
    contactForm: document.getElementById("contact-form-el"),
    contactSuccess: document.getElementById("contact-success-msg")
  };

  /* ==========================================
     THEME CONTROLLER
     ========================================== */
  function applyTheme(themeName) {
    elements.html.setAttribute("data-theme", themeName);
    localStorage.setItem("js_hub_theme", themeName);
    appState.theme = themeName;
  }

  elements.themeToggle.addEventListener("click", () => {
    const nextTheme = appState.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });

  applyTheme(appState.theme);

  /* ==========================================
     CANVAS PARTICLE BACKGROUND
     ========================================== */
  let particles = [];
  const ctx = elements.bgCanvas.getContext("2d");

  function resizeCanvas() {
    elements.bgCanvas.width = window.innerWidth;
    elements.bgCanvas.height = window.innerHeight;
  }
  
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.x = Math.random() * elements.bgCanvas.width;
      this.y = Math.random() * elements.bgCanvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > elements.bgCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > elements.bgCanvas.height) this.speedY *= -1;
    }
    draw() {
      const pColor = appState.theme === "dark" ? "rgba(168, 85, 247, 0.25)" : "rgba(168, 85, 247, 0.15)";
      ctx.fillStyle = pColor;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor(window.innerWidth / 20), 75);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, elements.bgCanvas.width, elements.bgCanvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // Connect particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          const alpha = (1 - dist / 120) * (appState.theme === "dark" ? 0.08 : 0.04);
          ctx.strokeStyle = `rgba(168, 85, 247, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();

  /* ==========================================
     SPA ROUTING CONTROLLER
     ========================================== */
  function navigateTo(sectionId) {
    if (!sectionId) sectionId = "home";
    
    // Toggle Section visibility
    elements.sections.forEach(sec => {
      if (sec.id === sectionId) {
        sec.classList.add("active-section");
      } else {
        sec.classList.remove("active-section");
      }
    });

    // Toggle Nav Link focus
    elements.navItems.forEach(item => {
      if (item.getAttribute("data-section") === sectionId) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
    
    // Route-specific tasks
    if (sectionId === "path") {
      renderPathRoadmap();
    } else if (sectionId === "dashboard") {
      updateDashboardUI();
    } else if (sectionId === "chapters") {
      renderChaptersUI();
    }
  }

  // Hash router listener
  window.addEventListener("hashchange", () => {
    const section = window.location.hash.substring(1);
    navigateTo(section);
  });

  // Handle Initial Route
  const initialSection = window.location.hash.substring(1);
  navigateTo(initialSection || "home");

  // Nav clicks
  elements.navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      const target = item.getAttribute("data-section");
      window.location.hash = target;
    });
  });

  /* ==========================================
     SCROLL ANIMATION ENGINE
     ========================================== */
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  function attachScrollObservers() {
    document.querySelectorAll(".reveal").forEach(el => {
      revealObserver.observe(el);
    });
  }
  attachScrollObservers();

  /* ==========================================
     DASHBOARD CONTROLLER
     ========================================== */
  function updateDashboardUI() {
    const state = dashboard.state;
    elements.navXpCount.innerText = state.xp;
    elements.dashXpValue.innerText = state.xp;
    elements.dashStreakValue.innerText = state.streak;
    
    // Fraction stats
    elements.dashCompletedFraction.innerText = `${state.completedChapters.length}/${chapters.length}`;
    
    // Radial progress ring calculation
    const radius = 70;
    const circumference = radius * 2 * Math.PI;
    elements.dashProgressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    
    const percentage = state.completedChapters.length / chapters.length;
    const offset = circumference - (percentage * circumference);
    elements.dashProgressCircle.style.strokeDashoffset = offset;

    // Load badges grid
    elements.dashBadgesGrid.innerHTML = "";
    BADGES.forEach(badge => {
      const isUnlocked = state.badges.includes(badge.id);
      const badgeCard = document.createElement("div");
      badgeCard.className = `badge-card ${isUnlocked ? "" : "locked"}`;
      badgeCard.innerHTML = `
        <div class="badge-icon">${badge.icon}</div>
        <h4>${badge.name}</h4>
        <p>${badge.desc}</p>
      `;
      elements.dashBadgesGrid.appendChild(badgeCard);
    });
  }

  // Handle updates global listener
  window.addEventListener("userStatsUpdated", (e) => {
    updateDashboardUI();
  });

  // Initial stats render
  updateDashboardUI();

  // Reset stats logic
  elements.resetProgressBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset all your learning achievements, XP, and badges? This cannot be undone.")) {
      dashboard.resetProgress();
      alert("Progress successfully reset!");
      location.reload();
    }
  });

  /* ==========================================
     LEARNING PATH ROADMAP
     ========================================== */
  function renderPathRoadmap() {
    elements.pathNodesList.innerHTML = "";
    
    chapters.forEach((chap, idx) => {
      const completed = dashboard.state.completedChapters.includes(chap.id);
      const isNextAvailable = idx === 0 || dashboard.state.completedChapters.includes(chapters[idx - 1].id);
      
      let statusClass = "locked";
      let statusLabel = `<span class="node-status status-locked"><i class="fa-solid fa-lock"></i> Locked</span>`;
      
      if (completed) {
        statusClass = "completed";
        statusLabel = `<span class="node-status status-completed"><i class="fa-solid fa-circle-check"></i> Completed</span>`;
      } else if (isNextAvailable) {
        statusClass = "active-node";
        statusLabel = `<span class="node-status status-active"><i class="fa-solid fa-circle-play"></i> Unlockable</span>`;
      }

      const node = document.createElement("div");
      node.className = `path-node ${statusClass}`;
      node.innerHTML = `
        <div class="node-marker">${idx + 1}</div>
        <div class="node-card">
          <h3>${chap.title} ${statusLabel}</h3>
          <p>${chap.description}</p>
        </div>
      `;

      // Clicking node opens chapter
      node.addEventListener("click", () => {
        if (isNextAvailable || completed) {
          appState.currentChapterIndex = idx;
          window.location.hash = "chapters";
        } else {
          alert("Please complete the preceding chapters first to unlock this node!");
        }
      });

      elements.pathNodesList.appendChild(node);
    });
  }

  /* ==========================================
     CHAPTERS CONTROLLER
     ========================================== */
  function renderChaptersUI() {
    // Generate Sidebar list
    elements.chapterListNav.innerHTML = "";
    chapters.forEach((chap, idx) => {
      const completed = dashboard.state.completedChapters.includes(chap.id);
      const isAccessible = idx === 0 || dashboard.state.completedChapters.includes(chapters[idx - 1].id);
      
      const item = document.createElement("li");
      
      const btn = document.createElement("button");
      btn.className = `chapter-nav-btn ${idx === appState.currentChapterIndex ? "active" : ""} ${completed ? "completed" : ""}`;
      btn.innerHTML = `
        <span>${idx + 1}. ${chap.title}</span>
        <span class="chapter-nav-check"><i class="fa-solid fa-circle-check"></i></span>
      `;
      
      btn.addEventListener("click", () => {
        if (isAccessible || completed) {
          appState.currentChapterIndex = idx;
          renderActiveChapter();
        } else {
          alert("Please complete the preceding chapters first to unlock this section.");
        }
      });

      item.appendChild(btn);
      elements.chapterListNav.appendChild(item);
    });

    renderActiveChapter();
  }

  function renderActiveChapter() {
    const chapter = chapters[appState.currentChapterIndex];
    if (!chapter) return;

    // Load general details
    elements.chapterTitle.innerText = `${appState.currentChapterIndex + 1}. ${chapter.title}`;
    elements.chapterDesc.innerText = chapter.description;
    elements.chapterTextContent.innerHTML = chapter.content;

    // Load playground elements
    elements.playgroundTaskDesc.innerText = `Task: ${chapter.exercise.instruction}`;
    
    // Check if code was already edited, otherwise load standard template
    const storedCodeKey = `js_hub_chapter_code_${chapter.id}`;
    elements.codeEditor.value = localStorage.getItem(storedCodeKey) || chapter.exercise.initialCode;
    
    updateLineNumbers();
    clearConsole();

    // Load chapter navigation elements
    elements.prevChapterBtn.disabled = appState.currentChapterIndex === 0;
    elements.nextChapterBtn.disabled = appState.currentChapterIndex === chapters.length - 1;

    // Populate quiz
    renderQuizBlock(chapter);

    // Refresh active state in sidebar nav items
    const navButtons = elements.chapterListNav.querySelectorAll(".chapter-nav-btn");
    navButtons.forEach((btn, idx) => {
      if (idx === appState.currentChapterIndex) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  // Code editor lines counter handler
  function updateLineNumbers() {
    const lineCount = elements.codeEditor.value.split("\n").length;
    elements.editorLineNumbers.innerHTML = "";
    for (let i = 1; i <= Math.max(lineCount, 5); i++) {
      const span = document.createElement("span");
      span.innerText = i;
      elements.editorLineNumbers.appendChild(span);
    }
  }

  elements.codeEditor.addEventListener("input", () => {
    updateLineNumbers();
    const chapter = chapters[appState.currentChapterIndex];
    localStorage.setItem(`js_hub_chapter_code_${chapter.id}`, elements.codeEditor.value);
  });

  elements.codeEditor.addEventListener("keydown", (e) => {
    // Tab support inside editor
    if (e.key === "Tab") {
      e.preventDefault();
      const start = elements.codeEditor.selectionStart;
      const end = elements.codeEditor.selectionEnd;
      elements.codeEditor.value = elements.codeEditor.value.substring(0, start) + "  " + elements.codeEditor.value.substring(end);
      elements.codeEditor.selectionStart = elements.codeEditor.selectionEnd = start + 2;
      updateLineNumbers();
    }
  });

  // Playground button controls
  elements.resetCodeBtn.addEventListener("click", () => {
    const chapter = chapters[appState.currentChapterIndex];
    if (confirm("Reset current playground to starting instructions?")) {
      elements.codeEditor.value = chapter.exercise.initialCode;
      localStorage.removeItem(`js_hub_chapter_code_${chapter.id}`);
      updateLineNumbers();
      clearConsole();
    }
  });

  elements.runCodeBtn.addEventListener("click", () => {
    const chapter = chapters[appState.currentChapterIndex];
    const codeVal = elements.codeEditor.value;

    elements.consoleOutput.innerHTML = ""; // Clear output first

    const runResult = playground.runCode(codeVal, chapter.exercise.validate);

    if (runResult.logs.length === 0 && !runResult.error && runResult.returnValue === undefined) {
      const placeholder = document.createElement("span");
      placeholder.className = "terminal-placeholder";
      placeholder.innerText = "Code ran successfully with no printed output.";
      elements.consoleOutput.appendChild(placeholder);
    }

    runResult.logs.forEach(log => {
      const logLine = document.createElement("span");
      logLine.className = "terminal-log";
      logLine.innerText = `> ${log}`;
      elements.consoleOutput.appendChild(logLine);
    });

    if (runResult.success) {
      if (runResult.passedExercise) {
        const check = document.createElement("span");
        check.className = "terminal-success";
        check.innerHTML = `<i class="fa-solid fa-circle-check"></i> Challenge Completed! +100 XP unlocked.`;
        elements.consoleOutput.appendChild(check);
        
        // Trigger completion logic
        dashboard.completeChapter(chapter.id);
        renderChaptersUI(); // Update sidebar indicators
      } else {
        const warn = document.createElement("span");
        warn.className = "terminal-error";
        warn.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> Code ran successfully, but did not meet exercise requirements.`;
        elements.consoleOutput.appendChild(warn);
      }
    } else {
      const errorLine = document.createElement("span");
      errorLine.className = "terminal-error";
      errorLine.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Execution Error: ${runResult.error}`;
      elements.consoleOutput.appendChild(errorLine);
    }
    
    // Auto-scroll console to bottom
    elements.consoleOutput.scrollTop = elements.consoleOutput.scrollHeight;
  });

  function clearConsole() {
    elements.consoleOutput.innerHTML = `<span class="terminal-placeholder">Run code to see output...</span>`;
  }

  elements.clearConsoleBtn.addEventListener("click", clearConsole);

  // Chapter buttons navigators
  elements.prevChapterBtn.addEventListener("click", () => {
    if (appState.currentChapterIndex > 0) {
      appState.currentChapterIndex--;
      renderActiveChapter();
    }
  });

  elements.nextChapterBtn.addEventListener("click", () => {
    const currentCompleted = dashboard.state.completedChapters.includes(chapters[appState.currentChapterIndex].id);
    if (!currentCompleted) {
      alert("Please solve the current code exercise to unlock the next chapter.");
      return;
    }

    if (appState.currentChapterIndex < chapters.length - 1) {
      appState.currentChapterIndex++;
      renderActiveChapter();
    }
  });

  /* ==========================================
     QUIZ BLOCK ENGINE
     ========================================== */
  function renderQuizBlock(chapter) {
    elements.quizQuestionsContainer.innerHTML = "";
    elements.quizResultFeedback.style.display = "none";
    
    const quizList = chapter.quiz;
    
    quizList.forEach((q, qIdx) => {
      const qBox = document.createElement("div");
      qBox.className = "quiz-question-item";
      
      const qText = document.createElement("div");
      qText.className = "quiz-question-text";
      qText.innerText = `${qIdx + 1}. ${q.question}`;
      qBox.appendChild(qText);
      
      const optionsBox = document.createElement("div");
      optionsBox.className = "quiz-options-list";
      
      q.options.forEach((opt, oIdx) => {
        const label = document.createElement("label");
        label.className = "quiz-option-label";
        label.innerHTML = `
          <input type="radio" name="chapter-${chapter.id}-q-${qIdx}" value="${oIdx}">
          <span>${opt}</span>
        `;
        optionsBox.appendChild(label);
      });
      
      qBox.appendChild(optionsBox);
      
      const explanation = document.createElement("div");
      explanation.className = "quiz-option-explanation";
      explanation.id = `explanation-${chapter.id}-${qIdx}`;
      explanation.innerText = q.explanation;
      qBox.appendChild(explanation);

      elements.quizQuestionsContainer.appendChild(qBox);
    });
  }

  elements.submitQuizBtn.addEventListener("click", () => {
    const chapter = chapters[appState.currentChapterIndex];
    const quizList = chapter.quiz;
    let correctCount = 0;
    
    quizList.forEach((q, qIdx) => {
      const radioGroupName = `chapter-${chapter.id}-q-${qIdx}`;
      const checkedOption = document.querySelector(`input[name="${radioGroupName}"]:checked`);
      const explanationBox = document.getElementById(`explanation-${chapter.id}-${qIdx}`);
      const options = document.querySelectorAll(`input[name="${radioGroupName}"]`);
      
      // Clean previous styles
      options.forEach(radio => {
        const parent = radio.parentElement;
        parent.className = "quiz-option-label";
      });

      explanationBox.style.display = "block"; // Show explanations on submit

      if (checkedOption) {
        const selectedVal = parseInt(checkedOption.value);
        if (selectedVal === q.answer) {
          correctCount++;
          checkedOption.parentElement.classList.add("correct");
        } else {
          checkedOption.parentElement.classList.add("incorrect");
          // Highlight correct option too
          options[q.answer].parentElement.classList.add("correct");
        }
      } else {
        // Highlight correct option as helper
        options[q.answer].parentElement.classList.add("correct");
      }
    });

    // Provide feedback message
    elements.quizResultFeedback.className = "quiz-summary-alert";
    if (correctCount === quizList.length) {
      elements.quizResultFeedback.classList.add("success");
      elements.quizResultFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Perfect Score! ${correctCount}/${quizList.length} correct answers. Bonus XP added.`;
    } else {
      elements.quizResultFeedback.classList.add("warning");
      elements.quizResultFeedback.innerHTML = `<i class="fa-solid fa-circle-info"></i> You scored ${correctCount}/${quizList.length}. Review explanations and retry if needed.`;
    }
    
    // Save quiz details inside dashboard
    dashboard.saveQuizScore(chapter.id, correctCount, quizList.length);
  });

  /* ==========================================
     CONTACT FORM CONTROLLER
     ========================================== */
  if (elements.contactForm) {
    elements.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Form submit success flow simulation
      elements.contactForm.style.opacity = "0";
      elements.contactForm.style.transform = "scale(0.95)";
      
      setTimeout(() => {
        elements.contactForm.style.display = "none";
        elements.contactSuccess.classList.add("show");
      }, 300);
    });
  }
});
