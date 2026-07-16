const BADGES = [
  { id: "first_step", name: "First Step", desc: "Complete the first JS chapter.", icon: "🚀" },
  { id: "quiz_master", name: "Quiz Master", desc: "Get a perfect score on any quiz.", icon: "🎯" },
  { id: "code_ninja", name: "Code Ninja", desc: "Solve 3 coding exercises successfully.", icon: "🥷" },
  { id: "js_expert", name: "JS Expert", desc: "Complete all tutorial chapters.", icon: "👑" },
  { id: "streak_3", name: "On Fire", desc: "Log in or learn multiple days (simulation).", icon: "🔥" }
];

const dashboard = {
  state: {
    xp: 0,
    completedChapters: [],
    quizScores: {}, // chapterId: score
    badges: [], // list of badge IDs
    streak: 1,
    lastActive: ""
  },

  init: function() {
    const data = localStorage.getItem("js_hub_user_data");
    if (data) {
      try {
        this.state = JSON.parse(data);
      } catch (e) {
        this.save();
      }
    } else {
      this.state.lastActive = new Date().toDateString();
      this.save();
    }
    this.checkStreak();
  },

  save: function() {
    localStorage.setItem("js_hub_user_data", JSON.stringify(this.state));
  },

  checkStreak: function() {
    const today = new Date().toDateString();
    const lastActive = this.state.lastActive;

    if (lastActive && lastActive !== today) {
      const diffTime = Math.abs(new Date(today) - new Date(lastActive));
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        this.state.streak += 1;
        if (this.state.streak >= 3) {
          this.unlockBadge("streak_3");
        }
      } else if (diffDays > 1) {
        this.state.streak = 1;
      }
      this.state.lastActive = today;
      this.save();
    }
  },

  addXP: function(amount) {
    this.state.xp += amount;
    this.save();
    this.triggerStatsUpdate();
  },

  completeChapter: function(chapterId) {
    if (!this.state.completedChapters.includes(chapterId)) {
      this.state.completedChapters.push(chapterId);
      this.addXP(100); // 100 XP per chapter completion

      // Badges check
      if (chapterId === 1) {
        this.unlockBadge("first_step");
      }
      if (this.state.completedChapters.length === 6) {
        this.unlockBadge("js_expert");
      }
      
      this.save();
      this.triggerStatsUpdate();
      return true;
    }
    return false;
  },

  saveQuizScore: function(chapterId, score, maxScore) {
    const previousScore = this.state.quizScores[chapterId] || 0;
    if (score > previousScore) {
      this.state.quizScores[chapterId] = score;
      const newXP = (score - previousScore) * 20; // 20 XP per new correct answer
      this.addXP(newXP);
    }
    
    if (score === maxScore) {
      this.unlockBadge("quiz_master");
    }

    // Check code ninja badge (represented by solving exercises)
    if (this.state.completedChapters.length >= 3) {
      this.unlockBadge("code_ninja");
    }

    this.save();
    this.triggerStatsUpdate();
  },

  unlockBadge: function(badgeId) {
    if (!this.state.badges.includes(badgeId)) {
      this.state.badges.push(badgeId);
      this.addXP(150); // 150 XP per badge unlock
      this.save();
      
      // Visual notification
      const badge = BADGES.find(b => b.id === badgeId);
      if (badge) {
        this.showBadgeNotification(badge);
      }
    }
  },

  showBadgeNotification: function(badge) {
    const container = document.getElementById("notification-container");
    if (!container) return;

    const notif = document.createElement("div");
    notif.className = "badge-notification";
    notif.innerHTML = `
      <div class="badge-icon-bubble">${badge.icon}</div>
      <div class="badge-notif-details">
        <h4>Badge Unlocked!</h4>
        <p>${badge.name}</p>
      </div>
    `;

    container.appendChild(notif);
    setTimeout(() => {
      notif.classList.add("show");
    }, 100);

    setTimeout(() => {
      notif.classList.remove("show");
      setTimeout(() => notif.remove(), 500);
    }, 4000);
  },

  triggerStatsUpdate: function() {
    // Custom event to update views
    const event = new CustomEvent("userStatsUpdated", { detail: this.state });
    window.dispatchEvent(event);
  },

  resetProgress: function() {
    this.state = {
      xp: 0,
      completedChapters: [],
      quizScores: {},
      badges: [],
      streak: 1,
      lastActive: new Date().toDateString()
    };
    this.save();
    this.triggerStatsUpdate();
  }
};

window.dashboard = dashboard;
window.BADGES = BADGES;
