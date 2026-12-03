const state = {
  activeTab: "explorar",   // 'explorar' | 'salvas' | 'candidaturas'
  viewMode: "grid",        // 'grid' | 'list'
  activeCategory: "Todas",
  searchQuery: "",
  savedIds: [1],
  appliedIds: [],
  selectedJobId: null
};

function getFilteredJobs() {
  if (state.activeTab === "salvas") {
    return JOBS_DATA.filter((job) => state.savedIds.includes(job.id));
  }
  if (state.activeTab === "candidaturas") {
    return JOBS_DATA.filter((job) => state.appliedIds.includes(job.id));
  }

  return JOBS_DATA.filter((job) => {
    const matchesCategory =
      state.activeCategory === "Todas" || job.category === state.activeCategory;
    const term = state.searchQuery.toLowerCase().trim();
    const matchesSearch =
      !term ||
      job.title.toLowerCase().includes(term) ||
      job.company.toLowerCase().includes(term);

    return matchesCategory && matchesSearch;
  });
}

function render() {
  // 1. Header
  const headerEl = document.getElementById("app-header");
  headerEl.innerHTML = Components.Header(state);

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderContentOnly();
    });
  }

  // 2. Conteúdo Principal
  renderContentOnly();

  // 3. Bottom Nav
  const navEl = document.getElementById("app-bottom-nav");
  navEl.innerHTML = Components.BottomNav({
    activeTab: state.activeTab,
    savedCount: state.savedIds.length,
    appliedCount: state.appliedIds.length
  });

  // 4. Modal / Bottom Sheet
  const modalEl = document.getElementById("app-modal");
  if (state.selectedJobId) {
    const job = JOBS_DATA.find((j) => j.id === state.selectedJobId);
    modalEl.innerHTML = Components.JobModal(job, {
      isApplied: state.appliedIds.includes(job.id)
    });
    modalEl.classList.remove("hidden");
  } else {
    modalEl.classList.add("hidden");
    modalEl.innerHTML = "";
  }
}

function renderContentOnly() {
  const contentEl = document.getElementById("app-content");
  const jobs = getFilteredJobs();

  const titles = {
    explorar: `${jobs.length} vaga(s) encontrada(s)`,
    salvas: `Vagas Salvas (${jobs.length})`,
    candidaturas: `Minhas Candidaturas (${jobs.length})`
  };

  const viewClass =
    state.activeTab === "explorar" && state.viewMode === "grid"
      ? "grid-view"
      : "list-view";

  contentEl.innerHTML = `
    <div class="section-header">
      <span>${titles[state.activeTab]}</span>
      ${state.activeTab === "explorar" ? `<span>Modo: <strong>${state.viewMode.toUpperCase()}</strong></span>` : ""}
    </div>

    ${
      jobs.length === 0
        ? `<div class="empty-state">Nenhuma vaga nesta visualização.<br/>Explore oportunidades na aba inicial.</div>`
        : `<div class="jobs-container ${viewClass}">
            ${jobs
              .map((job) =>
                Components.JobCard(job, {
                  isSaved: state.savedIds.includes(job.id),
                  viewMode: state.activeTab === "explorar" ? state.viewMode : "list"
                })
              )
              .join("")}
          </div>`
    }
  `;
}

// Delegação global de eventos de clique
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");

  if (!target) {
    if (e.target.id === "app-modal") {
      state.selectedJobId = null;
      render();
    }
    return;
  }

  const action = target.dataset.action;

  if (action === "set-view") {
    state.viewMode = target.dataset.view;
    render();
  }

  if (action === "set-category") {
    state.activeCategory = target.dataset.category;
    render();
  }

  if (action === "set-tab") {
    state.activeTab = target.dataset.tab;
    render();
  }

  if (action === "toggle-save") {
    e.stopPropagation();
    const id = Number(target.dataset.id);
    state.savedIds = state.savedIds.includes(id)
      ? state.savedIds.filter((item) => item !== id)
      : [...state.savedIds, id];
    render();
  }

  if (action === "open-job") {
    state.selectedJobId = Number(target.dataset.id);
    render();
  }

  if (action === "close-modal") {
    state.selectedJobId = null;
    render();
  }

  if (action === "apply-job") {
    const id = Number(target.dataset.id);
    if (!state.appliedIds.includes(id)) {
      state.appliedIds.push(id);
    }
    render();
  }
});

// Inicializa o protótipo
render();