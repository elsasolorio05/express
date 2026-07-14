const STORAGE_KEY = "adobe-principal-engineer-conversation-notes-v1";

const sections = [
  {
    id: "ai-landscape",
    title: "Current AI Landscape",
    lede: "Establish how AI coding tools are used today inside Creative Cloud—and what pain, success, budget, and adoption actually look like.",
    summary: "Tools, pain points, success, budget, SDLC, adoption",
    questions: [
      {
        id: "tools-today",
        badge: "Opener",
        prompt: "Walk me through how AI coding tools are being used today.",
        probe:
          "You mentioned the team is using <strong>Copilot</strong> and <strong>Claude Code</strong>—where does each show up in real workflows?",
        why: "Sets the baseline before going deeper on org decisions or tooling recommendations.",
      },
      {
        id: "pain-points",
        badge: "Creative Cloud",
        prompt: "What pain points are these tools addressing for folks in the Creative Cloud business unit?",
        probe:
          "Think shipping velocity, legacy complexity, onboarding, test coverage, design-to-code handoff, or something else?",
        why: "Keeps the conversation grounded in CC reality instead of generic AI hype.",
      },
      {
        id: "success",
        badge: "Outcomes",
        prompt: "What does success look like?",
        probe:
          "Is it measured in PR throughput, developer satisfaction, defect reduction, time-to-merge, or more qualitative signals?",
        why: "Reveals whether Adobe is optimizing for speed, quality, or developer experience.",
      },
      {
        id: "budget",
        badge: "Economics",
        prompt: "What about budget?",
        probe:
          "Is spend centralized, team-owned, seat-based, usage-based? Are there constraints that shape which tools stick?",
        why: "Budget often explains adoption patterns better than preference alone.",
      },
      {
        id: "sdlc",
        badge: "Workflow",
        prompt: "Where in the SDLC do these tools plug in?",
        probe:
          "Ideation, coding, review, testing, docs, CI, incident response—where’s the real concentration of value?",
        why: "Helps map tooling to the full development lifecycle, not just autocomplete.",
      },
      {
        id: "choice-model",
        badge: "Adoption",
        prompt:
          "I know there’s an open policy—are developers choosing individually, or is it team-based? What typically drives teams toward a tool?",
        probe:
          "Peer influence, manager recommendation, model quality, IDE fit, compliance comfort, internal champions?",
        why: "Clarifies whether standardization is bottom-up, top-down, or opportunistic.",
      },
    ],
  },
  {
    id: "legacy-code",
    title: "Legacy Code",
    lede: "Dig into how Adobe’s large monorepos shape what AI-assisted development can (and can’t) do today.",
    summary: "Monorepos, context limits, practical impact",
    questions: [
      {
        id: "monorepos",
        badge: "Scale",
        prompt:
          "Adobe has some incredibly large monorepos. How does that impact AI-assisted development today?",
        probe:
          "What breaks first—context windows, indexing, permissions, eval loops, code navigation, or trust?",
        why: "Legacy + monorepo complexity is often the real differentiator at Adobe scale.",
      },
      {
        id: "workarounds",
        badge: "Practice",
        prompt: "What workarounds are teams using to make AI useful anyway?",
        probe:
          "Repo subsets, rules files, scaffolding patterns, specialized agents, human-in-the-loop review norms?",
        why: "Surfaces repeatable tactics you can learn from—not just the limitations.",
      },
      {
        id: "where-it-helps",
        badge: "Fit",
        prompt: "Where does AI help most vs. least in legacy-heavy codebases?",
        probe:
          "Greenfield vs. brownfield, refactors vs. feature work, docs vs. production changes?",
        why: "Useful for calibrating expectations and recommended workflows.",
      },
    ],
  },
  {
    id: "organization",
    title: "Organization",
    lede: "Understand how Adobe would evaluate, recommend, or standardize an AI coding workflow—and who owns security.",
    summary: "Decision-making, stakeholders, security",
    questions: [
      {
        id: "standardization",
        badge: "Governance",
        prompt:
          "If Adobe eventually standardized—or at least recommended—one AI coding workflow, how would those decisions typically get made?",
        probe:
          "Pilot results, developer councils, platform engineering, procurement, security review, exec sponsorship?",
        why: "Maps the path from experimentation to recommendation.",
      },
      {
        id: "teams-involved",
        badge: "Stakeholders",
        prompt: "What teams are involved?",
        probe:
          "Engineering productivity, security, legal/privacy, IT, Creative Cloud leadership, developer experience?",
        why: "Identifies who actually needs to be brought along.",
      },
      {
        id: "security",
        badge: "Risk",
        prompt: "What’s the security process?",
        probe:
          "Data residency, source code egress, approved model providers, red-team reviews, exception paths for early adopters?",
        why: "Security is usually the gating function for enterprise AI coding tools.",
      },
    ],
  },
  {
    id: "day-to-day",
    title: "More Effective Day-to-Day Use",
    lede: "Get practical: how strong engineers choose models and manage context so AI stays useful instead of noisy.",
    summary: "Model selection & context management",
    questions: [
      {
        id: "model-selection",
        badge: "Models",
        prompt: "How do you think about model selection day to day?",
        probe:
          "When do you reach for a faster model vs. a stronger one? Does the task type change the answer—debug, design, refactor, review?",
        why: "Separates power-user habits from default IDE settings.",
      },
      {
        id: "context-management",
        badge: "Context",
        prompt: "How do you manage context effectively?",
        probe:
          "What do you include, exclude, pin, or regenerate? Any patterns for monorepos, PR diffs, or long-running threads?",
        why: "Context quality usually matters more than raw model cleverness.",
      },
      {
        id: "habits",
        badge: "Craft",
        prompt: "What habits separate effective AI use from noisy AI use on your team?",
        probe:
          "Prompt structure, verification loops, test-first assists, pairing norms, knowing when not to use AI?",
        why: "Turns the conversation into actionable personal practice.",
      },
    ],
  },
];

const state = {
  activeSectionId: sections[0].id,
  notes: loadNotes(),
};

const els = {
  sectionNav: document.getElementById("section-nav"),
  questionsPanel: document.getElementById("questions-panel"),
  activeTitle: document.getElementById("active-section-title"),
  activeLede: document.getElementById("active-section-lede"),
  progressCount: document.getElementById("progress-count"),
  progressFill: document.getElementById("progress-fill"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
  exportBtn: document.getElementById("export-btn"),
  clearBtn: document.getElementById("clear-btn"),
  focusMode: document.getElementById("focus-mode"),
};

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.notes));
}

function allQuestions() {
  return sections.flatMap((section) =>
    section.questions.map((question) => ({ sectionId: section.id, ...question }))
  );
}

function getActiveSection() {
  return sections.find((section) => section.id === state.activeSectionId) || sections[0];
}

function getNote(questionId) {
  return state.notes[questionId] || { text: "", flagged: false };
}

function updateProgress() {
  const questions = allQuestions();
  const filled = questions.filter((q) => getNote(q.id).text.trim().length > 0).length;
  const total = questions.length;
  const pct = total === 0 ? 0 : Math.round((filled / total) * 100);

  els.progressCount.textContent = `${filled} / ${total}`;
  els.progressFill.style.width = `${pct}%`;
}

function renderNav() {
  els.sectionNav.innerHTML = sections
    .map((section, index) => {
      const answered = section.questions.filter((q) => getNote(q.id).text.trim()).length;
      const active = section.id === state.activeSectionId ? "active" : "";
      return `
        <button class="nav-item ${active}" type="button" data-section="${section.id}">
          <span class="index">${index + 1}</span>
          <strong>${section.title}</strong>
          <span>${section.summary} · ${answered}/${section.questions.length} notes</span>
        </button>
      `;
    })
    .join("");
}

function renderQuestions() {
  const section = getActiveSection();
  els.activeTitle.textContent = section.title;
  els.activeLede.textContent = section.lede;

  els.questionsPanel.innerHTML = section.questions
    .map((question, index) => {
      const note = getNote(question.id);
      const filled = note.text.trim().length > 0;
      return `
        <article class="question-card" data-question-id="${question.id}">
          <div class="question-top">
            <span class="badge ${filled ? "filled" : ""}">
              ${filled ? "Noted" : `Q${index + 1}`} · ${question.badge}
            </span>
          </div>
          <h3>${question.prompt}</h3>
          <p class="probe">${question.probe}</p>
          <p class="why"><strong>Why ask:</strong> ${question.why}</p>
          <div class="notes-label">
            <span>Your notes</span>
            <span>${note.text.trim().length ? `${note.text.trim().length} chars` : "Autosaves"}</span>
          </div>
          <textarea
            data-note-for="${question.id}"
            placeholder="Capture the answer, names, caveats, follow-ups…"
          >${escapeHtml(note.text)}</textarea>
          <div class="question-actions">
            <button class="mark-btn" type="button" data-flag="${question.id}">
              ${note.flagged ? "★ Flagged for follow-up" : "☆ Flag for follow-up"}
            </button>
            <span>${note.flagged ? "Come back to this later" : ""}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function render() {
  renderNav();
  renderQuestions();
  updateProgress();
  updateNavButtons();
}

function updateNavButtons() {
  const index = sections.findIndex((section) => section.id === state.activeSectionId);
  els.prevBtn.disabled = index <= 0;
  els.nextBtn.textContent = index >= sections.length - 1 ? "Done" : "Next section";
  els.prevBtn.style.opacity = index <= 0 ? "0.5" : "1";
}

function setActiveSection(sectionId) {
  state.activeSectionId = sectionId;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function exportNotes() {
  const lines = [
    "# Adobe Principal Engineer Conversation Notes",
    "",
    `Exported: ${new Date().toLocaleString()}`,
    "",
  ];

  for (const section of sections) {
    lines.push(`## ${section.title}`, "");
    for (const question of section.questions) {
      const note = getNote(question.id);
      lines.push(`### ${question.prompt}`);
      if (note.flagged) lines.push("_Flagged for follow-up_");
      lines.push(note.text.trim() || "_No notes yet_");
      lines.push("");
    }
  }

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "adobe-principal-engineer-conversation-notes.md";
  a.click();
  URL.revokeObjectURL(url);
}

els.sectionNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-section]");
  if (!button) return;
  setActiveSection(button.dataset.section);
});

els.questionsPanel.addEventListener("input", (event) => {
  const textarea = event.target.closest("textarea[data-note-for]");
  if (!textarea) return;
  const id = textarea.dataset.noteFor;
  const existing = getNote(id);
  state.notes[id] = { ...existing, text: textarea.value };
  saveNotes();
  updateProgress();
  renderNav();

  const badge = textarea.closest(".question-card")?.querySelector(".badge");
  if (badge) {
    const filled = textarea.value.trim().length > 0;
    const question = allQuestions().find((q) => q.id === id);
    const index = getActiveSection().questions.findIndex((q) => q.id === id);
    badge.classList.toggle("filled", filled);
    badge.textContent = `${filled ? "Noted" : `Q${index + 1}`} · ${question.badge}`;
  }

  const countLabel = textarea
    .closest(".question-card")
    ?.querySelector(".notes-label span:last-child");
  if (countLabel) {
    countLabel.textContent = textarea.value.trim().length
      ? `${textarea.value.trim().length} chars`
      : "Autosaves";
  }
});

els.questionsPanel.addEventListener("click", (event) => {
  const button = event.target.closest("[data-flag]");
  if (!button) return;
  const id = button.dataset.flag;
  const existing = getNote(id);
  state.notes[id] = { ...existing, flagged: !existing.flagged };
  saveNotes();
  renderQuestions();
});

els.prevBtn.addEventListener("click", () => {
  const index = sections.findIndex((section) => section.id === state.activeSectionId);
  if (index > 0) setActiveSection(sections[index - 1].id);
});

els.nextBtn.addEventListener("click", () => {
  const index = sections.findIndex((section) => section.id === state.activeSectionId);
  if (index < sections.length - 1) {
    setActiveSection(sections[index + 1].id);
  } else {
    exportNotes();
  }
});

els.exportBtn.addEventListener("click", exportNotes);

els.clearBtn.addEventListener("click", () => {
  const confirmed = window.confirm("Clear all saved notes for this conversation outline?");
  if (!confirmed) return;
  state.notes = {};
  saveNotes();
  render();
});

els.focusMode.addEventListener("change", () => {
  document.body.classList.toggle("focus-mode", els.focusMode.checked);
});

render();
