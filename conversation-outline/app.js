const sections = [
  {
    id: "ai-landscape",
    title: "Current AI Landscape",
    summary: "Tools, pain points, success, budget, SDLC, adoption",
    questions: [
      {
        id: "tools-today",
        badge: "Opener",
        prompt: "Walk me through how AI coding tools are being used today.",
        probe:
          "You mentioned the team is using <strong>Copilot</strong> and <strong>Claude Code</strong>—where does each show up in real workflows?",
      },
      {
        id: "pain-points",
        badge: "Creative Cloud",
        prompt: "What pain points are these tools addressing for folks in the Creative Cloud business unit?",
        probe:
          "Think shipping velocity, legacy complexity, onboarding, test coverage, design-to-code handoff, or something else?",
      },
      {
        id: "success",
        badge: "Outcomes",
        prompt: "What does success look like?",
        probe:
          "Is it measured in PR throughput, developer satisfaction, defect reduction, time-to-merge, or more qualitative signals?",
      },
      {
        id: "budget",
        badge: "Economics",
        prompt: "What about budget?",
        probe:
          "Is spend centralized, team-owned, seat-based, usage-based? Are there constraints that shape which tools stick?",
      },
      {
        id: "sdlc",
        badge: "Workflow",
        prompt: "Where in the SDLC do these tools plug in?",
        probe:
          "Ideation, coding, review, testing, docs, CI, incident response—where’s the real concentration of value?",
      },
      {
        id: "choice-model",
        badge: "Adoption",
        prompt:
          "I know there’s an open policy—are developers choosing individually, or is it team-based? What typically drives teams toward a tool?",
        probe:
          "Peer influence, manager recommendation, model quality, IDE fit, compliance comfort, internal champions?",
      },
    ],
  },
  {
    id: "legacy-code",
    title: "Legacy Code",
    summary: "Monorepos, context limits, practical impact",
    questions: [
      {
        id: "monorepos",
        badge: "Scale",
        prompt:
          "Adobe has some incredibly large monorepos. How does that impact AI-assisted development today?",
        probe:
          "What breaks first—context windows, indexing, permissions, eval loops, code navigation, or trust?",
      },
      {
        id: "workarounds",
        badge: "Practice",
        prompt: "What workarounds are teams using to make AI useful anyway?",
        probe:
          "Repo subsets, rules files, scaffolding patterns, specialized agents, human-in-the-loop review norms?",
      },
      {
        id: "where-it-helps",
        badge: "Fit",
        prompt: "Where does AI help most vs. least in legacy-heavy codebases?",
        probe:
          "Greenfield vs. brownfield, refactors vs. feature work, docs vs. production changes?",
      },
    ],
  },
  {
    id: "organization",
    title: "Organization",
    summary: "Decision-making, stakeholders, security",
    questions: [
      {
        id: "standardization",
        badge: "Governance",
        prompt:
          "If Adobe eventually standardized—or at least recommended—one AI coding workflow, how would those decisions typically get made?",
        probe:
          "Pilot results, developer councils, platform engineering, procurement, security review, exec sponsorship?",
      },
      {
        id: "teams-involved",
        badge: "Stakeholders",
        prompt: "What teams are involved?",
        probe:
          "Engineering productivity, security, legal/privacy, IT, Creative Cloud leadership, developer experience?",
      },
      {
        id: "security",
        badge: "Risk",
        prompt: "What’s the security process?",
        probe:
          "Data residency, source code egress, approved model providers, red-team reviews, exception paths for early adopters?",
      },
    ],
  },
  {
    id: "day-to-day",
    title: "More Effective Day-to-Day Use",
    summary: "Model selection & context management",
    questions: [
      {
        id: "model-selection",
        badge: "Models",
        prompt: "How do you think about model selection day to day?",
        probe:
          "When do you reach for a faster model vs. a stronger one? Does the task type change the answer—debug, design, refactor, review?",
      },
      {
        id: "context-management",
        badge: "Context",
        prompt: "How do you manage context effectively?",
        probe:
          "What do you include, exclude, pin, or regenerate? Any patterns for monorepos, PR diffs, or long-running threads?",
      },
      {
        id: "habits",
        badge: "Craft",
        prompt: "What habits separate effective AI use from noisy AI use on your team?",
        probe:
          "Prompt structure, verification loops, test-first assists, pairing norms, knowing when not to use AI?",
      },
    ],
  },
];

const state = {
  activeSectionId: sections[0].id,
};

const els = {
  sectionNav: document.getElementById("section-nav"),
  questionsPanel: document.getElementById("questions-panel"),
  activeTitle: document.getElementById("active-section-title"),
  prevBtn: document.getElementById("prev-btn"),
  nextBtn: document.getElementById("next-btn"),
};

function getActiveSection() {
  return sections.find((section) => section.id === state.activeSectionId) || sections[0];
}

function renderNav() {
  els.sectionNav.innerHTML = sections
    .map((section, index) => {
      const active = section.id === state.activeSectionId ? "active" : "";
      return `
        <button class="nav-item ${active}" type="button" data-section="${section.id}">
          <span class="index">${index + 1}</span>
          <strong>${section.title}</strong>
          <span>${section.summary}</span>
        </button>
      `;
    })
    .join("");
}

function renderQuestions() {
  const section = getActiveSection();
  els.activeTitle.textContent = section.title;

  els.questionsPanel.innerHTML = section.questions
    .map(
      (question, index) => `
        <article class="question-card">
          <span class="badge">Q${index + 1} · ${question.badge}</span>
          <h3>${question.prompt}</h3>
          <p class="probe">${question.probe}</p>
        </article>
      `
    )
    .join("");
}

function updateNavButtons() {
  const index = sections.findIndex((section) => section.id === state.activeSectionId);
  els.prevBtn.disabled = index <= 0;
  els.nextBtn.disabled = index >= sections.length - 1;
  els.nextBtn.textContent = index >= sections.length - 1 ? "Last section" : "Next section";
}

function render() {
  renderNav();
  renderQuestions();
  updateNavButtons();
}

function setActiveSection(sectionId) {
  state.activeSectionId = sectionId;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.sectionNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-section]");
  if (!button) return;
  setActiveSection(button.dataset.section);
});

els.prevBtn.addEventListener("click", () => {
  const index = sections.findIndex((section) => section.id === state.activeSectionId);
  if (index > 0) setActiveSection(sections[index - 1].id);
});

els.nextBtn.addEventListener("click", () => {
  const index = sections.findIndex((section) => section.id === state.activeSectionId);
  if (index < sections.length - 1) setActiveSection(sections[index + 1].id);
});

render();
