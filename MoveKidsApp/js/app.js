import {
  appState,
  moods,
  moodTimeline,
  videos,
  videoCategories,
  activities
} from "./data.js";

import {
  toDateKey,
  createSectionHeader,
  createActivityCard,
  createVideoCard,
  createMoodButtons,
  createCalendar,
  createBaseModal,
  createSettingsItem,
  createTeacherAvatarOptions,
  findVideoById,
  findMoodById
} from "./components.js";

const appMain = document.getElementById("appMain");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const bottomNavItems = document.querySelectorAll(".bottom-nav__item");
const settingsButton = document.getElementById("settingsButton");
const notificationsButton = document.getElementById("notificationsButton");

let calendarViewDate = new Date(appState.selectedDate);
let selectedVideoCategory = "all";

/* =========================================================
   Utilidades
   ========================================================= */

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSelectedMood() {
  return findMoodById(appState.selectedMoodId) || moods[0];
}

function getActivitiesBySelectedDate() {
  const selectedKey = toDateKey(appState.selectedDate);
  return activities.filter((activity) => activity.dateKey === selectedKey);
}

function getFilteredVideos() {
  if (selectedVideoCategory === "all") {
    return videos;
  }

  return videos.filter((video) => video.category === selectedVideoCategory);
}

function getSuggestedVideo() {
  const mood = getSelectedMood();
  return findVideoById(mood.suggestedVideoId);
}

function getAgendaEyebrowText() {
  return "🕒 Agenda del grupo";
}

/* =========================================================
   Render de secciones
   ========================================================= */

function renderAgendaSection() {
  const selectedActivities = getActivitiesBySelectedDate();
  const weekdayLabel = new Intl.DateTimeFormat("es-MX", {
    weekday: "long"
  }).format(appState.selectedDate);

  return `
    <section class="section ${appState.activeSection === "agenda" ? "is-visible" : ""}" id="section-agenda">
      ${createSectionHeader({
        themeClass: "section-header-card--purple",
        eyebrow: getAgendaEyebrowText(),
        title: "Agenda Semanal",
        subtitle: `${selectedActivities.length} actividades para ${weekdayLabel}`
      })}

      ${createCalendar(calendarViewDate, appState.selectedDate, activities)}

      <h2 class="activity-list-title">Actividades del día</h2>

      ${
        selectedActivities.length
          ? selectedActivities.map(createActivityCard).join("")
          : `
            <div class="card">
              <h3 class="card__title">Sin actividades programadas</h3>
              <p class="card__subtitle">Selecciona otro día del calendario para ver eventos.</p>
            </div>
          `
      }
    </section>
  `;
}

function renderVideosSection() {
  const filteredVideos = getFilteredVideos();

  return `
    <section class="section ${appState.activeSection === "videos" ? "is-visible" : ""}" id="section-videos">
      ${createSectionHeader({
        themeClass: "section-header-card--orange",
        eyebrow: "🎬 Contenido",
        title: "Videos y Actividades",
        subtitle: "Videos educativos y actividades divertidas"
      })}

      <div class="category-row">
        ${videoCategories
          .map((category) => {
            const isActive = selectedVideoCategory === category.id ? "is-active" : "";

            return `
              <button class="category-chip ${isActive}" data-category-id="${category.id}" type="button">
                <div>${category.emoji}</div>
                <div>${category.label}</div>
              </button>
            `;
          })
          .join("")}
      </div>

      ${
        filteredVideos.length
          ? filteredVideos.map(createVideoCard).join("")
          : `
            <div class="card">
              <h3 class="card__title">No hay videos en esta categoría</h3>
              <p class="card__subtitle">Prueba otra categoría.</p>
            </div>
          `
      }
    </section>
  `;
}

function renderMoodSection() {
  const selectedMood = getSelectedMood();
  const suggestedVideo = getSuggestedVideo();
  const timeline = moodTimeline[selectedMood.id] || [];

  return `
    <section class="section ${appState.activeSection === "mood" ? "is-visible" : ""}" id="section-mood">
      ${createSectionHeader({
        themeClass: "section-header-card--green",
        eyebrow: "♡ Bienestar Emocional",
        title: "Estado de Ánimo",
        subtitle: "¿Cómo se siente el grupo hoy?"
      })}

      <div class="card">
        <h3 class="card__title">Selecciona tu estado</h3>
        <p class="card__subtitle">Haz clic para actualizar el estado del grupo.</p>

        <div class="spacer-md"></div>

        <div class="mood-grid">
          ${createMoodButtons(appState.selectedMoodId)}
        </div>
      </div>

      <div class="card">
        <div class="card__row">
          <div>
            <h3 class="card__title">Estado del Grupo</h3>
            <p class="card__subtitle">${selectedMood.emoji} ${selectedMood.groupText}</p>
          </div>
          <div class="badge">${selectedMood.label}</div>
        </div>

        <div class="timeline-hours">
          ${timeline
            .map(
              (item) => `
                <div class="timeline-hour">
                  <div class="timeline-hour__emoji">${item.emoji}</div>
                  <div class="timeline-hour__time">${item.time}</div>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="card suggestion-card">
        <h3 class="card__title">Sugerencia según el estado del grupo</h3>
        <p class="card__subtitle">Actividad recomendada para este momento.</p>

        <div class="spacer-md"></div>

        <div class="suggestion-card__row">
          <img
            class="suggestion-card__thumb"
            src="${suggestedVideo?.thumbnail || ""}"
            alt="${suggestedVideo?.title || "Actividad sugerida"}"
          />
          <div>
            <h4 class="card__title">${suggestedVideo?.title || "Actividad sugerida"}</h4>
            <p class="muted-text">${suggestedVideo?.description || ""}</p>
          </div>
        </div>

        <div class="spacer-md"></div>

        <a
          class="secondary-button video-link-button"
          href="${suggestedVideo?.youtubeFallbackUrl || "#"}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ABRIR EN YOUTUBE
        </a>
      </div>
    </section>
  `;
}

function renderProfileSection() {
  const { profile } = appState;

  return `
    <section class="section ${appState.activeSection === "profile" ? "is-visible" : ""}" id="section-profile">
      ${createSectionHeader({
        themeClass: "section-header-card--purple",
        eyebrow: "👤 Perfil",
        title: "Tu Cuenta MoveKids",
        subtitle: "Administra datos, métricas y configuración"
      })}

      <div class="card profile-card">
        <div class="profile-main">
          <img
            id="profileAvatar"
            class="profile-avatar"
            src="${appState.selectedAvatar}"
            alt="Avatar de perfil"
            title="Cambiar avatar"
          />

          <div>
            <h2 class="profile-name">${escapeHtml(profile.name)}</h2>
            <p class="profile-email">${escapeHtml(profile.email)}</p>
          </div>
        </div>

        <div class="spacer-md"></div>

        <button id="editProfileButton" class="primary-button" type="button">EDITAR PERFIL</button>
      </div>

      <div class="grid-three">
        <button class="card metric-card card--clickable" data-metric="trainings" type="button">
          <div class="metric-card__value">${profile.metrics.trainings}</div>
          <div class="metric-card__label">Entrenamientos</div>
        </button>

        <button class="card metric-card card--clickable" data-metric="achievements" type="button">
          <div class="metric-card__value">${profile.metrics.achievements}</div>
          <div class="metric-card__label">Logros</div>
        </button>

        <button class="card metric-card card--clickable" data-metric="days" type="button">
          <div class="metric-card__value">${profile.metrics.days}</div>
          <div class="metric-card__label">Días</div>
        </button>
      </div>

      <div class="settings-list">
        ${createSettingsItem({
          icon: "🔔",
          title: "Notificaciones",
          subtitle: profile.settings.notifications ? "Activadas" : "Desactivadas",
          id: "notifications"
        })}

        ${createSettingsItem({
          icon: "🔒",
          title: "Privacidad",
          subtitle: profile.settings.privacy,
          id: "privacy"
        })}

        ${createSettingsItem({
          icon: "🆘",
          title: "Ayuda y Soporte",
          subtitle: profile.settings.support,
          id: "support"
        })}

        ${createSettingsItem({
          icon: "⚙️",
          title: "Configuración General",
          subtitle: "Preferencias de la app",
          id: "general"
        })}
      </div>

      <div class="spacer-md"></div>

      <button id="logoutButton" class="dark-button" type="button">CERRAR SESIÓN</button>
    </section>
  `;
}

function renderApp() {
  appMain.innerHTML = `
    ${renderAgendaSection()}
    ${renderVideosSection()}
    ${renderMoodSection()}
    ${renderProfileSection()}
  `;

  updateBottomNav();
  attachSectionEvents();
}

/* =========================================================
   Modales
   ========================================================= */

function openModal(htmlContent) {
  modalContent.innerHTML = htmlContent;
  modalOverlay.classList.add("is-open");
  modalOverlay.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalOverlay.classList.remove("is-open");
  modalOverlay.setAttribute("aria-hidden", "true");
  modalContent.innerHTML = "";
}

function openActivityDetails(activityId) {
  const activity = activities.find((item) => item.id === Number(activityId));
  if (!activity) return;

  const linkedVideo = findVideoById(activity.videoId);

  openModal(
    createBaseModal({
      title: activity.title,
      description: `${activity.time} • ${activity.type}`,
      content: `
        <img class="activity-card__thumbnail" src="${linkedVideo?.thumbnail || ""}" alt="${activity.title}" />
        <div class="confirm-box">
          <p><strong>Grupo:</strong> ${activity.emoji} ${activity.groupMood}</p>
          <p><strong>Fecha:</strong> ${activity.dateKey}</p>
          <p><strong>Descripción:</strong> ${linkedVideo?.description || "Actividad recreativa."}</p>
        </div>
      `,
      actions: `
        <a
          class="secondary-button video-link-button"
          href="${linkedVideo?.youtubeFallbackUrl || "#"}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ABRIR EN YOUTUBE
        </a>
        <button class="light-button" data-close-modal="true" type="button">CERRAR</button>
      `
    })
  );
}

function openMetricDetails(metricKey) {
  const metricMap = {
    trainings: {
      title: "Entrenamientos",
      description: "Sesiones registradas en la semana.",
      value: appState.profile.metrics.trainings
    },
    achievements: {
      title: "Logros",
      description: "Metas completadas por el grupo.",
      value: appState.profile.metrics.achievements
    },
    days: {
      title: "Días activos",
      description: "Días con actividad registrada.",
      value: appState.profile.metrics.days
    }
  };

  const metric = metricMap[metricKey];
  if (!metric) return;

  openModal(
    createBaseModal({
      title: metric.title,
      description: metric.description,
      content: `
        <div class="confirm-box">
          <div style="font-size: 2rem; font-weight: 800; color: var(--color-primary);">${metric.value}</div>
          <p class="muted-text">Este módulo está listo para conectarse a datos reales.</p>
        </div>
      `,
      actions: `
        <button class="primary-button" data-close-modal="true" type="button">ENTENDIDO</button>
      `
    })
  );
}

function openAvatarModal() {
  openModal(
    createBaseModal({
      title: "Cambiar foto de perfil",
      description: "Selecciona una maestra precargada.",
      content: createTeacherAvatarOptions(appState.selectedAvatar),
      actions: `
        <button class="primary-button" data-close-modal="true" type="button">LISTO</button>
      `
    })
  );
}

function openEditProfileModal() {
  openModal(
    createBaseModal({
      title: "Editar perfil",
      description: "Actualiza nombre y correo.",
      content: `
        <div class="form-field">
          <label class="form-label" for="profileNameInput">Nombre</label>
          <input class="form-input" id="profileNameInput" value="${escapeHtml(appState.profile.name)}" />
        </div>

        <div class="form-field">
          <label class="form-label" for="profileEmailInput">Correo</label>
          <input class="form-input" id="profileEmailInput" type="email" value="${escapeHtml(appState.profile.email)}" />
        </div>
      `,
      actions: `
        <button id="saveProfileButton" class="primary-button" type="button">GUARDAR CAMBIOS</button>
        <button class="light-button" data-close-modal="true" type="button">CANCELAR</button>
      `
    })
  );
}

function openSettingsModal(settingId) {
  const modalMap = {
    notifications: {
      title: "Notificaciones",
      description: "Activa o desactiva los recordatorios.",
      content: `
        <div class="form-checkbox-row">
          <label for="notificationsToggle"><strong>Recordatorios activos</strong></label>
          <input id="notificationsToggle" type="checkbox" ${appState.profile.settings.notifications ? "checked" : ""} />
        </div>
      `
    },
    privacy: {
      title: "Privacidad",
      description: "Configura quién puede ver la información.",
      content: `
        <div class="form-field">
          <label class="form-label" for="privacySelect">Visibilidad</label>
          <select id="privacySelect" class="form-select">
            <option ${appState.profile.settings.privacy === "Padres y tutores" ? "selected" : ""}>Padres y tutores</option>
            <option ${appState.profile.settings.privacy === "Solo yo" ? "selected" : ""}>Solo yo</option>
            <option ${appState.profile.settings.privacy === "Familia autorizada" ? "selected" : ""}>Familia autorizada</option>
          </select>
        </div>
      `
    },
    support: {
      title: "Ayuda y Soporte",
      description: "Canales disponibles de contacto.",
      content: `
        <div class="confirm-box">
          <p><strong>Email:</strong> ${appState.profile.settings.support}</p>
          <p><strong>Horario:</strong> Lunes a viernes, 9:00 AM - 6:00 PM</p>
        </div>
      `
    },
    general: {
      title: "Configuración General",
      description: "Preferencias generales de la app.",
      content: `
        <div class="confirm-box">
          <p>Puedes extender este bloque para idioma, accesibilidad o control parental.</p>
        </div>
      `
    }
  };

  const data = modalMap[settingId];
  if (!data) return;

  openModal(
    createBaseModal({
      title: data.title,
      description: data.description,
      content: data.content,
      actions: `
        <button class="primary-button" data-save-setting="${settingId}" type="button">GUARDAR</button>
        <button class="light-button" data-close-modal="true" type="button">CERRAR</button>
      `
    })
  );
}

function openLogoutModal() {
  openModal(
    createBaseModal({
      title: "Cerrar sesión",
      description: "¿Deseas salir de la cuenta actual?",
      content: `
        <div class="confirm-box">
          <p>Se cerrará la sesión actual de MoveKids.</p>
        </div>
      `,
      actions: `
        <button id="confirmLogoutButton" class="dark-button" type="button">SÍ, CERRAR SESIÓN</button>
        <button class="light-button" data-close-modal="true" type="button">CANCELAR</button>
      `
    })
  );
}

/* =========================================================
   Eventos
   ========================================================= */

function updateBottomNav() {
  bottomNavItems.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.section === appState.activeSection);
  });
}

function attachGlobalEvents() {
  bottomNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      appState.activeSection = item.dataset.section;
      renderApp();
    });
  });

  settingsButton.addEventListener("click", () => {
    appState.activeSection = "profile";
    renderApp();
    setTimeout(() => openSettingsModal("general"), 60);
  });

  notificationsButton.addEventListener("click", () => {
    openSettingsModal("notifications");
  });

  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  });

  modalContent.addEventListener("click", (event) => {
    const closeButton = event.target.closest("[data-close-modal='true']");
    if (closeButton) {
      closeModal();
      return;
    }

    const avatarButton = event.target.closest("[data-avatar-url]");
    if (avatarButton) {
      appState.selectedAvatar = avatarButton.dataset.avatarUrl;
      openAvatarModal();
      renderApp();
      return;
    }

    const saveSettingButton = event.target.closest("[data-save-setting]");
    if (saveSettingButton) {
      const settingId = saveSettingButton.dataset.saveSetting;

      if (settingId === "notifications") {
        const toggle = document.getElementById("notificationsToggle");
        appState.profile.settings.notifications = Boolean(toggle?.checked);
      }

      if (settingId === "privacy") {
        const select = document.getElementById("privacySelect");
        appState.profile.settings.privacy = select?.value || appState.profile.settings.privacy;
      }

      closeModal();
      renderApp();
      return;
    }

    const saveProfileButton = event.target.closest("#saveProfileButton");
    if (saveProfileButton) {
      const nameInput = document.getElementById("profileNameInput");
      const emailInput = document.getElementById("profileEmailInput");

      appState.profile.name = nameInput?.value?.trim() || appState.profile.name;
      appState.profile.email = emailInput?.value?.trim() || appState.profile.email;

      closeModal();
      renderApp();
      return;
    }

    const confirmLogoutButton = event.target.closest("#confirmLogoutButton");
    if (confirmLogoutButton) {
      closeModal();
      alert("Sesión cerrada correctamente.");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalOverlay.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function attachSectionEvents() {
  appMain.querySelectorAll("[data-calendar-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.calendarNav;
      const nextMonth =
        direction === "next"
          ? calendarViewDate.getMonth() + 1
          : calendarViewDate.getMonth() - 1;

      calendarViewDate = new Date(calendarViewDate.getFullYear(), nextMonth, 1);
      renderApp();
    });
  });

  appMain.querySelectorAll("[data-date]").forEach((button) => {
    button.addEventListener("click", () => {
      const [year, month, day] = button.dataset.date.split("-").map(Number);
      appState.selectedDate = new Date(year, month - 1, day);
      calendarViewDate = new Date(year, month - 1, 1);
      renderApp();
    });
  });

  appMain.querySelectorAll("[data-activity-id]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest(".video-link-button")) return;
      openActivityDetails(card.dataset.activityId);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openActivityDetails(card.dataset.activityId);
      }
    });
  });

  appMain.querySelectorAll("[data-category-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedVideoCategory = button.dataset.categoryId;
      renderApp();
    });
  });

  appMain.querySelectorAll("[data-mood-id]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedMoodId = button.dataset.moodId;
      renderApp();
    });
  });

  const profileAvatar = document.getElementById("profileAvatar");
  if (profileAvatar) {
    profileAvatar.addEventListener("click", openAvatarModal);
  }

  const editProfileButton = document.getElementById("editProfileButton");
  if (editProfileButton) {
    editProfileButton.addEventListener("click", openEditProfileModal);
  }

  appMain.querySelectorAll("[data-metric]").forEach((button) => {
    button.addEventListener("click", () => {
      openMetricDetails(button.dataset.metric);
    });
  });

  appMain.querySelectorAll("[data-settings-item]").forEach((button) => {
    button.addEventListener("click", () => {
      openSettingsModal(button.dataset.settingsItem);
    });
  });

  const logoutButton = document.getElementById("logoutButton");
  if (logoutButton) {
    logoutButton.addEventListener("click", openLogoutModal);
  }
}

/* =========================================================
   Inicio
   ========================================================= */

function initApp() {
  renderApp();
  attachGlobalEvents();
}

initApp();