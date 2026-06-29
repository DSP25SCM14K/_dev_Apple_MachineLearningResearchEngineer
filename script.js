const focusPhrases = [
  "making evaluation expose the failures that average scores hide",
  "turning multimodal signals into durable representations",
  "tuning PyTorch training loops until evidence replaces intuition",
  "keeping model quality visible after optimization and deployment",
  "building retrieval paths that can be measured, audited, and improved",
  "feeding production signals back into the next research question"
];

const projects = [
  {
    title: "AskMyStore",
    type: "Agentic RAG",
    category: "ml product",
    tags: ["RAG", "Embeddings", "LLM"],
    summary: "A deployed agentic retrieval application with embedding-based lookup, LLM inference, serverless data access, and production-style artifact thinking.",
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/",
    featured: true
  },
  {
    title: "LangChain Chat With Search",
    type: "Open-domain QA",
    category: "ml product",
    tags: ["LangChain", "Search", "Agents"],
    summary: "An LLM agent with search tooling and prompt orchestration for grounded, multi-step answers over live and reference sources.",
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    featured: true
  },
  {
    title: "Comparative Movie Recommendation Study",
    type: "Recommendation research",
    category: "ml",
    tags: ["Features", "Metrics", "IEEE"],
    summary: "A research notebook comparing recommendation approaches through feature engineering, model behavior, and measurable outcomes.",
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    paper: "https://ieeexplore.ieee.org/document/10094480",
    featured: true
  },
  {
    title: "TradeSentinel",
    type: "AI decision product",
    category: "ml product",
    tags: ["AI", "Markets", "Analytics"],
    summary: "A deployed financial analysis product connecting market context, analytical signals, and AI-assisted decision support.",
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/",
    featured: true
  },
  {
    title: "AgentFlow",
    type: "Agent orchestration",
    category: "ml systems",
    tags: ["Agents", "Tools", "Python"],
    summary: "Multi-agent orchestration, tool calling, and structured execution using the OpenAI Agents SDK.",
    source: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    title: "MCP",
    type: "AI tool protocol",
    category: "ml systems",
    tags: ["MCP", "Protocol", "Tools"],
    summary: "Model Context Protocol experiments for connecting intelligent systems to external tools, data, and services.",
    source: "https://github.com/devthedevil/MCP"
  },
  {
    title: "Real-Time Stock Market Analysis Pipeline",
    type: "Streaming analytics",
    category: "systems",
    tags: ["Streaming", "Data", "Analytics"],
    summary: "A real-time market data ingestion and analysis pipeline for event-driven processing and analytical workflows.",
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    title: "CME MDP 3.0 Multicast Feed Handler",
    type: "Low-latency parser",
    category: "systems",
    tags: ["C++", "Multicast", "Market data"],
    summary: "A multicast feed handler focused on binary protocol parsing, sequencing, and latency-aware system design.",
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    title: "EXPOS",
    type: "Experimental operating system",
    category: "systems",
    tags: ["OS", "C", "Kernel"],
    summary: "A from-scratch operating system project covering scheduling, memory, interrupts, system calls, and filesystem fundamentals.",
    source: "https://github.com/devthedevil/EXPOS"
  },
  {
    title: "Character Device Driver",
    type: "Linux kernel module",
    category: "systems",
    tags: ["Linux", "C", "Driver"],
    summary: "A Linux character driver exploring device lifecycle, file operations, synchronization, and kernel/user boundaries.",
    source: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    title: "16-Bit RISC Processor",
    type: "Computer architecture",
    category: "systems",
    tags: ["RISC", "Hardware", "Datapath"],
    summary: "A compact processor design project exploring instruction execution, datapath organization, and digital logic behavior.",
    source: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    title: "Voting App",
    type: "Kubernetes deployment",
    category: "systems product",
    tags: ["Kubernetes", "Docker", "Services"],
    summary: "A distributed containerized app showing service composition, deployment boundaries, and orchestration fundamentals.",
    source: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    title: "STRANGERS",
    type: "React product",
    category: "product",
    tags: ["React", "Vercel", "UI"],
    summary: "A deployed React application demonstrating responsive interaction, component state, and front-end delivery.",
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    title: "HireLoop",
    type: "Hiring workflow",
    category: "product ml",
    tags: ["Full stack", "Hiring", "AI"],
    summary: "A modern recruiting workflow product with intelligent candidate and hiring-process experiences.",
    source: "https://github.com/devthedevil/hireloop"
  },
  {
    title: "Pitch Perfect",
    type: "iOS audio app",
    category: "product",
    tags: ["iOS", "Audio", "Mobile"],
    summary: "An iOS app for recording, playback, and voice transformation with clear interaction states.",
    source: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    title: "Tic Tac Toe",
    type: "Android game",
    category: "product",
    tags: ["Android", "Game", "State"],
    summary: "A compact Android game built around deterministic state transitions and responsive user feedback.",
    source: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

const dynamicFocus = document.querySelector("#dynamic-focus");
let focusIndex = 0;

window.setInterval(() => {
  focusIndex = (focusIndex + 1) % focusPhrases.length;
  dynamicFocus.classList.add("swap");
  window.setTimeout(() => {
    dynamicFocus.textContent = focusPhrases[focusIndex];
    dynamicFocus.classList.remove("swap");
  }, 180);
}, 2850);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const countObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      }
      const element = entry.target;
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || "";
      const decimals = Number.isInteger(target) ? 0 : 2;
      const start = performance.now();
      const duration = 1150;

      const update = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          element.textContent = `${target.toFixed(decimals).replace(/\.00$/, "")}${suffix}`;
        }
      };

      requestAnimationFrame(update);
      countObserver.unobserve(element);
    });
  },
  { threshold: 0.45 }
);

document.querySelectorAll("[data-count]").forEach(element => countObserver.observe(element));

const projectGrid = document.querySelector("#project-grid");

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter(project => filter === "all" || project.category.includes(filter));
  projectGrid.innerHTML = visibleProjects
    .map(project => {
      const demoLink = project.demo
        ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo</a>`
        : "";
      const paperLink = project.paper
        ? `<a href="${project.paper}" target="_blank" rel="noreferrer">Paper</a>`
        : "";
      return `
        <article class="project-card${project.featured ? " featured" : ""}" data-category="${project.category}">
          <span class="project-type">${project.type}</span>
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
          <div class="project-links">
            ${demoLink}
            ${paperLink}
            <a href="${project.source}" target="_blank" rel="noreferrer">Source code</a>
          </div>
        </article>
      `;
    })
    .join("");
}

renderProjects();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

const accuracyScore = document.querySelector("#accuracy-score");
const latencyScore = document.querySelector("#latency-score");
let evalTick = 0;

window.setInterval(() => {
  evalTick += 0.47;
  accuracyScore.textContent = `${(34.5 + Math.abs(Math.sin(evalTick)) * 1.2).toFixed(1)}%`;
  latencyScore.textContent = `${172 + Math.round(Math.abs(Math.cos(evalTick * 0.73)) * 42)} ms`;
}, 780);

const canvas = document.querySelector("#signal-canvas");
const context = canvas.getContext("2d");
let canvasWidth = 0;
let canvasHeight = 0;
const particles = [];

function resizeCanvas() {
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvasWidth = canvas.clientWidth;
  canvasHeight = canvas.clientHeight;
  canvas.width = canvasWidth * scale;
  canvas.height = canvasHeight * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);

  particles.length = 0;
  const count = canvasWidth < 720 ? 34 : 58;
  for (let index = 0; index < count; index += 1) {
    particles.push({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      radius: 1 + Math.random() * 2.3,
      tone: Math.random()
    });
  }
}

function drawCanvas() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  context.lineWidth = 1;

  particles.forEach((particle, index) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > canvasWidth) {
      particle.vx *= -1;
    }
    if (particle.y < 0 || particle.y > canvasHeight) {
      particle.vy *= -1;
    }

    for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
      const other = particles[otherIndex];
      const dx = particle.x - other.x;
      const dy = particle.y - other.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 150) {
        context.strokeStyle = `rgba(108, 231, 241, ${0.13 * (1 - distance / 150)})`;
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(other.x, other.y);
        context.stroke();
      }
    }

    const color = particle.tone > 0.72 ? "239, 191, 112" : particle.tone > 0.42 ? "131, 228, 167" : "108, 231, 241";
    context.fillStyle = `rgba(${color}, 0.72)`;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  });

  requestAnimationFrame(drawCanvas);
}

resizeCanvas();
drawCanvas();
window.addEventListener("resize", resizeCanvas);
