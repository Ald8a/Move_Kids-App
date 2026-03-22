import { moods, videos, teacherAvatars } from "./data.js";

/* =========================================================
   Utilidades
   ========================================================= */

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatMonthYear(date) {
  return new Intl.DateTimeFormat("es-MX", {
    month: "long",
    year: "numeric"
  }).format(date);
}

export function getWeekDays() {
  return ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
}

export function findVideoById(videoId) {
  return videos.find((video) => video.id === Number(videoId));
}

export function findMoodById(moodId) {
  return moods.find((mood) => mood.id === moodId);
}

/* =========================================================
   Header de sección
   ========================================================= */

export function createSectionHeader({ themeClass, eyebrow, title, subtitle }) {
  return `
    <section class="section-header-card ${themeClass}">
      <div class="section-header-card__eyebrow">${eyebrow}</div>
      <h1 class="section-header-card__title">${title}</h1>
      <p class="section-header-card__subtitle">${subtitle}</p>
    </section>
  `;
}

/* =========================================================
   Modal base
   ========================================================= */

export function createBaseModal({ title, description, content, actions = "" }) {
  return `
    <div class="modal__handle"></div>
    <h2 class="modal__title" id="modalTitle">${title}</h2>
    <p class="modal__description">${description}</p>

    <div class="modal__content">
      ${content}
    </div>

    ${
      actions
        ? `
          <div class="modal__actions">
            ${actions}
          </div>
        `
        : ""
    }
  `;
}

/* =========================================================
   Items de configuración
   ========================================================= */

export function createSettingsItem({ icon, title, subtitle, id }) {
  return `
    <button class="settings-item" data-settings-item="${id}" type="button">
      <div class="settings-item__left">
        <div class="settings-item__icon">${icon}</div>

        <div>
          <div class="settings-item__title">${title}</div>
          <div class="settings-item__subtitle">${subtitle}</div>
        </div>
      </div>

      <span>›</span>
    </button>
  `;
}

/* =========================================================
   Calendario
   ========================================================= */

export function getCalendarDays(viewDate) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startOffset = (firstDay.getDay() + 6) % 7;
  const totalDays = lastDay.getDate();

  const days = [];

  for (let i = startOffset; i > 0; i -= 1) {
    days.push({
      date: new Date(year, month, 1 - i),
      isCurrentMonth: false
    });
  }

  for (let day = 1; day <= totalDays; day += 1) {
    days.push({
      date: new Date(year, month, day),
      isCurrentMonth: true
    });
  }

  while (days.length % 7 !== 0 || days.length < 35) {
    const nextIndex = days.length - (startOffset + totalDays) + 1;

    days.push({
      date: new Date(year, month + 1, nextIndex),
      isCurrentMonth: false
    });
  }

  return days;
}

export function createCalendar(viewDate, selectedDate, activities) {
  const todayKey = toDateKey(new Date());
  const selectedKey = toDateKey(selectedDate);
  const calendarDays = getCalendarDays(viewDate);
  const weekdays = getWeekDays();
  const activityKeys = new Set(activities.map((item) => item.dateKey));

  return `
    <section class="calendar-card">
      <div class="calendar-top">
        <h2 class="calendar-title">${formatMonthYear(viewDate)}</h2>

        <div class="calendar-nav">
          <button data-calendar-nav="prev" type="button" aria-label="Mes anterior">‹</button>
          <button data-calendar-nav="next" type="button" aria-label="Mes siguiente">›</button>
        </div>
      </div>

      <div class="calendar-weekdays">
        ${weekdays
          .map((day) => `<div class="calendar-weekday">${day}</div>`)
          .join("")}
      </div>

      <div class="calendar-days">
        ${calendarDays
          .map(({ date, isCurrentMonth }) => {
            const dateKey = toDateKey(date);
            const isToday = dateKey === todayKey;
            const isSelected = dateKey === selectedKey;
            const hasEvent = activityKeys.has(dateKey);

            return `
              <button
                class="calendar-day ${isCurrentMonth ? "" : "is-other-month"} ${isToday ? "is-today" : ""} ${isSelected ? "is-selected" : ""} ${hasEvent ? "has-event" : ""}"
                data-date="${dateKey}"
                type="button"
              >
                ${date.getDate()}
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

/* =========================================================
   Tarjeta de actividad
   ========================================================= */

export function createActivityCard(activity) {
  const video = findVideoById(activity.videoId);

  return `
    <article class="activity-card card--clickable" data-activity-id="${activity.id}" tabindex="0" role="button">
      <div class="card__row">
        <div class="activity-card__time">${activity.time}</div>
        <div class="activity-card__type">${activity.type}</div>
      </div>

      <h3 class="activity-card__title">${activity.title}</h3>

      <img
        class="activity-card__thumbnail"
        src="${video?.thumbnail || ""}"
        alt="${activity.title}"
      />

      <a
        class="secondary-button video-link-button"
        href="${video?.youtubeFallbackUrl || "#"}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ABRIR EN YOUTUBE
      </a>

      <div class="activity-card__group">
        <span>${activity.emoji}</span>
        <span>Grupo: ${activity.groupMood}</span>
      </div>
    </article>
  `;
}

/* =========================================================
   Tarjeta de video
   ========================================================= */

export function createVideoCard(video) {
  return `
    <article class="video-card">
      <div class="video-card__media">
        <img
          class="video-card__image"
          src="${video.thumbnail}"
          alt="${video.title}"
        />

        ${
          video.featured
            ? `<span class="video-card__badge">Destacado</span>`
            : ""
        }
      </div>

      <div class="video-card__content">
        <h3 class="video-card__title">${video.title}</h3>

        <div class="video-card__meta">
          ⏱ ${video.duration} • 👀 ${video.views}
        </div>

        <p class="muted-text">${video.description}</p>

        <a
          class="secondary-button video-link-button"
          href="${video.youtubeFallbackUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ABRIR EN YOUTUBE
        </a>
      </div>
    </article>
  `;
}

/* =========================================================
   Botones de estado de ánimo
   ========================================================= */

export function createMoodButtons(selectedMoodId) {
  return moods
    .map((mood) => {
      const selectedClass = mood.id === selectedMoodId ? "is-selected" : "";

      return `
        <button
          class="mood-button mood-button--${mood.className} ${selectedClass}"
          data-mood-id="${mood.id}"
          type="button"
        >
          <span class="mood-emoji">${mood.emoji}</span>
          <span>${mood.label}</span>
        </button>
      `;
    })
    .join("");
}

/* =========================================================
   Avatares de maestras
   ========================================================= */

export function createTeacherAvatarOptions(selectedAvatar) {
  return `
    <div class="avatar-options">
      ${teacherAvatars
        .map(
          (teacher) => `
            <button
              class="avatar-option ${selectedAvatar === teacher.image ? "is-selected" : ""}"
              data-avatar-url="${teacher.image}"
              type="button"
            >
              <img src="${teacher.image}" alt="${teacher.name}" />
            </button>
          `
        )
        .join("")}
    </div>
  `;
}