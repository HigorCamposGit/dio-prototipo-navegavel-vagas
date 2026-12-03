const Components = {
  Header({ searchQuery, viewMode, activeCategory, activeTab }) {
    const showControls = activeTab === "explorar";

    return `
      <header class="header">
        <div class="header-top">
          <div class="brand">
            <div class="logo-placeholder">HF</div>
            <span>HireFlow</span>
          </div>
          <div class="avatar-placeholder" title="Perfil do Candidato">HC</div>
        </div>

        ${
          showControls
            ? `
          <div class="controls-row">
            <input
              type="search"
              id="search-input"
              class="search-input"
              placeholder="Buscar cargo ou empresa..."
              value="${searchQuery}"
            />
            <div class="view-toggle" role="group" aria-label="Modo de exibição">
              <button
                class="view-btn ${viewMode === "grid" ? "active" : ""}"
                data-action="set-view"
                data-view="grid"
              >Grid</button>
              <button
                class="view-btn ${viewMode === "list" ? "active" : ""}"
                data-action="set-view"
                data-view="list"
              >Lista</button>
            </div>
          </div>

          <div class="chips-bar">
            ${CATEGORIES.map(
              (cat) => `
              <button
                class="chip ${activeCategory === cat ? "active" : ""}"
                data-action="set-category"
                data-category="${cat}"
              >${cat}</button>
            `
            ).join("")}
          </div>
        `
            : ""
        }
      </header>
    `;
  },

  JobCard(job, { isSaved, viewMode }) {
    if (viewMode === "list") {
      return `
        <article class="job-card" data-action="open-job" data-id="${job.id}">
          <div class="company-box">${job.initials}</div>
          <div class="job-main">
            <h3 class="job-title">${job.title}</h3>
            <p class="job-company">${job.company} • ${job.salary}</p>
            <div class="job-tags">
              <span class="tag">${job.location}</span>
              <span class="tag">${job.category}</span>
            </div>
          </div>
          <button
            class="bookmark-btn ${isSaved ? "saved" : ""}"
            data-action="toggle-save"
            data-id="${job.id}"
            aria-label="Salvar vaga"
          >${isSaved ? "Salva" : "Salvar"}</button>
        </article>
      `;
    }

    return `
      <article class="job-card" data-action="open-job" data-id="${job.id}">
        <div class="card-top">
          <div class="company-box">${job.initials}</div>
          <button
            class="bookmark-btn ${isSaved ? "saved" : ""}"
            data-action="toggle-save"
            data-id="${job.id}"
            aria-label="Salvar vaga"
          >${isSaved ? "★" : "☆"}</button>
        </div>
        <div>
          <h3 class="job-title">${job.title}</h3>
          <p class="job-company">${job.company}</p>
          <div class="job-tags">
            <span class="tag">${job.location}</span>
            <span class="tag">${job.salary}</span>
          </div>
        </div>
      </article>
    `;
  },

  BottomNav({ activeTab, savedCount, appliedCount }) {
    return `
      <div class="bottom-nav">
        <button class="nav-item ${activeTab === "explorar" ? "active" : ""}" data-action="set-tab" data-tab="explorar">
          <span>⌂</span>
          <span>Explorar</span>
        </button>
        <button class="nav-item ${activeTab === "salvas" ? "active" : ""}" data-action="set-tab" data-tab="salvas">
          <span>★</span>
          <span>Salvas (${savedCount})</span>
        </button>
        <button class="nav-item ${activeTab === "candidaturas" ? "active" : ""}" data-action="set-tab" data-tab="candidaturas">
          <span>✓</span>
          <span>Envios (${appliedCount})</span>
        </button>
      </div>
    `;
  },

  JobModal(job, { isApplied }) {
    return `
      <div class="bottom-sheet">
        <div class="sheet-handle"></div>
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="company-box">${job.initials}</div>
          <div>
            <h2 style="font-size:17px;">${job.title}</h2>
            <p style="font-size:13px; color:var(--text-secondary);">${job.company} • ${job.location} • ${job.contract}</p>
          </div>
        </div>

        <div class="job-tags">
          <span class="tag">${job.category}</span>
          <span class="tag">Faixa: ${job.salary}</span>
        </div>

        <div>
          <h4 style="font-size:13px; margin-bottom:4px;">Sobre a oportunidade</h4>
          <p style="font-size:13px; color:var(--text-secondary); line-height:1.45;">${job.description}</p>
        </div>

        <div>
          <h4 style="font-size:13px; margin-bottom:4px;">Requisitos principais</h4>
          <ul style="padding-left:18px; font-size:13px; color:var(--text-secondary); line-height:1.5;">
            ${job.requirements.map((req) => `<li>${req}</li>`).join("")}
          </ul>
        </div>

        <div class="sheet-actions">
          <button class="btn-secondary" data-action="close-modal">Fechar</button>
          <button
            class="btn-primary"
            data-action="apply-job"
            data-id="${job.id}"
            ${isApplied ? "disabled" : ""}
          >
            ${isApplied ? "Candidatura Enviada ✓" : "Candidatar-se agora"}
          </button>
        </div>
      </div>
    `;
  }
};