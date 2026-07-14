const sections = [
  {
    id: "model-selection",
    nav: "Model selection",
    kicker: "01 · Routing",
    title: "Model selection",
    intro:
      "Default to the first-party pool for daily work. Save third-party frontier models for the moments that truly need them.",
    blocks: [
      {
        title: "Two usage pools",
        html: `
          <p>Cursor usage splits into two pools. Volume work should stay on Auto / Composer unless a task truly needs a specific third-party model.</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Pool</th>
                  <th>Models</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>First-party</strong></td>
                  <td>Auto, Composer, Grok</td>
                  <td>Everyday agent work; more included usage; no Cursor Token Rate</td>
                </tr>
                <tr>
                  <td><strong>API (third-party)</strong></td>
                  <td>OpenAI / Anthropic / Google / etc.</td>
                  <td>When you need a specific frontier model’s strengths</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="callout">
            On Teams/Enterprise, <strong>non-Auto third-party requests add a Cursor Token Rate</strong>.
            Auto and first-party models are exempt.
          </div>
        `,
      },
      {
        title: "Practical routing for engineers",
        html: `
          <div class="route-grid">
            <article class="route-card">
              <h4>Auto</h4>
              <p>Best org default for routine work. Cursor balances intelligence, cost, and reliability.</p>
            </article>
            <article class="route-card">
              <h4>Composer</h4>
              <p>Strong default for agentic edits, tool use, and multi-step implementation.</p>
            </article>
            <article class="route-card">
              <h4>Faster / cheaper models</h4>
              <p>Quick edits, boilerplate, and narrow Q&amp;A.</p>
            </article>
            <article class="route-card">
              <h4>More capable third-party</h4>
              <p>Hard multi-file refactors, architecture decisions, and deep reviews.</p>
            </article>
            <article class="route-card">
              <h4>Switch mid-chat <span class="chip">Cmd+/</span></h4>
              <p>Explore cheap → implement expensive when the task proves it needs it.</p>
            </article>
            <article class="route-card">
              <h4>Max Mode</h4>
              <p>Use selectively for large-context accuracy. Burns budget fast—overkill for most coding tasks.</p>
            </article>
          </div>
        `,
      },
      {
        title: "Enterprise controls that make this stick",
        html: `
          <ul>
            <li>Set a team default (<strong>Auto</strong> or <strong>Composer</strong>) in Settings → Models.</li>
            <li>Use <strong>Model Access Control</strong> (Enterprise) so people can’t freely burn premium models.</li>
            <li>Don’t auto-enable every new model—review first.</li>
            <li>Cap spend at the team or individual level.</li>
          </ul>
        `,
      },
    ],
  },
  {
    id: "context-management",
    nav: "Context management",
    kicker: "02 · Context",
    title: "Context management",
    intro:
      "Pick the right mode before the right model. Wrong mode wastes tokens and quality faster than wrong model.",
    blocks: [
      {
        title: "Pick the right mode",
        html: `
          <div class="mode-list">
            <div class="mode-item">
              <div class="mode-name">Ask</div>
              <p class="mode-desc">Read-only understanding (“how does auth work?”)</p>
            </div>
            <div class="mode-item">
              <div class="mode-name">Plan</div>
              <p class="mode-desc">Multi-file features, unclear scope—save the plan to the repo</p>
            </div>
            <div class="mode-item">
              <div class="mode-name">Agent</div>
              <p class="mode-desc">Implement, edit, run commands</p>
            </div>
            <div class="mode-item">
              <div class="mode-name">Debug</div>
              <p class="mode-desc">Reproducible but unclear bugs</p>
            </div>
          </div>
        `,
      },
      {
        title: "Make org knowledge durable",
        html: `
          <p>Don’t rely on chat history. Put durable guidance where every agent can find it.</p>
          <ul>
            <li><strong>Enforced Team Rules</strong> — security, compliance, naming, PR/test expectations.</li>
            <li><strong>Repo <code>.cursor/rules/*.mdc</code></strong> — architecture, patterns, “how we build here” (version-controlled).</li>
            <li><strong>AGENTS.md</strong> (root + nested) — always-on repo instructions; more specific nested files win.</li>
            <li><strong>Skills / commands / team marketplace</strong> — package repeatable workflows (<code>/ship</code>, <code>/review</code>, <code>/migrate-x</code>) as Required or Default On plugins.</li>
          </ul>
        `,
      },
      {
        title: "Rule hygiene that actually works",
        html: `
          <ul>
            <li>Keep rules focused and under ~500 lines; split by concern.</li>
            <li>Prefer concrete examples and <code>@file</code> references over pasted style guides.</li>
            <li>Don’t duplicate what linters already enforce.</li>
            <li>Add a rule only when the agent repeats the same mistake.</li>
            <li><strong>Precedence:</strong> Team → Project → User.</li>
          </ul>
        `,
      },
      {
        title: "Keep the context window clean",
        html: `
          <ul>
            <li>Use <code>@</code> when you know the files/docs/diffs matter (<code>@auth.ts</code>, <code>@Branch</code>, <code>@Docs</code>, <code>@Past Chats</code>).</li>
            <li>If unsure, let Agent search—don’t dump the whole monorepo into the prompt.</li>
            <li>Watch the context ring; near-full chats get summarized and degrade.</li>
            <li>Use subagents for noisy research so the main thread stays lean.</li>
            <li>Disable unused MCP servers—extra tools inflate context and cost.</li>
          </ul>
        `,
      },
      {
        title: "Indexing and ignore files",
        html: `
          <p>Especially important in monorepos.</p>
          <ul>
            <li>Respect <code>.gitignore</code>; add <code>.cursorignore</code> for secrets and huge generated trees.</li>
            <li>Use <code>.cursorindexingignore</code> when something should stay usable by AI but not pollute search/index.</li>
            <li>Reindex after large structural changes.</li>
            <li><strong>Enterprise:</strong> repository blocklists and <code>.cursor</code> directory protection for sensitive repos.</li>
          </ul>
        `,
      },
      {
        title: "MCP as controlled external context",
        html: `
          <p>Connect tickets, internal docs, and APIs via approved MCP—not ad-hoc copy/paste into every chat.</p>
          <div class="chip-row">
            <span class="chip">Tickets</span>
            <span class="chip">Internal docs</span>
            <span class="chip">Approved APIs</span>
          </div>
        `,
      },
    ],
  },
];

function renderNav() {
  const nav = document.getElementById("section-nav");
  nav.innerHTML = sections
    .map(
      (section, index) => `
      <a class="nav-link${index === 0 ? " active" : ""}" href="#${section.id}" data-section="${section.id}">
        ${section.nav}
      </a>`
    )
    .join("");
}

function renderContent() {
  const main = document.getElementById("content");
  main.innerHTML = sections
    .map(
      (section, index) => `
      <section class="section" id="${section.id}" style="animation-delay: ${0.05 * index}s">
        <p class="section-kicker">${section.kicker}</p>
        <h2>${section.title}</h2>
        <p class="section-intro">${section.intro}</p>
        ${section.blocks
          .map(
            (block) => `
          <div class="block">
            <h3>${block.title}</h3>
            ${block.html}
          </div>`
          )
          .join("")}
      </section>`
    )
    .join("");
}

function setupActiveNav() {
  const links = [...document.querySelectorAll(".nav-link")];
  const sectionEls = sections
    .map((section) => document.getElementById(section.id))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === id);
    });
  };

  links.forEach((link) => {
    link.addEventListener("click", () => setActive(link.dataset.section));
  });

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setActive(visible.target.id);
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0.2, 0.5, 0.8] }
  );

  sectionEls.forEach((el) => observer.observe(el));
}

renderNav();
renderContent();
setupActiveNav();
