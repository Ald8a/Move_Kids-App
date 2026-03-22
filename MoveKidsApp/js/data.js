/* =========================================================
   DATOS BASE DE MOVEKIDS
   Este archivo concentra el contenido editable.
   Puedes modificar textos, videos, maestras y actividades.
   ========================================================= */

const today = new Date();

/* =========================================================
   ESTADO GLOBAL
   ========================================================= */

export const appState = {
  activeSection: "agenda",
  selectedDate: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
  selectedMoodId: "happy",
  selectedAvatar:
    "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80",
  profile: {
    name: "Miss Sofía Martínez",
    email: "sofia@movekids.app",
    metrics: {
      trainings: 24,
      achievements: 9,
      days: 18
    },
    settings: {
      notifications: true,
      privacy: "Padres y tutores",
      support: "soporte@movekids.app"
    }
  }
};

/* =========================================================
   AVATARES DE MAESTRAS
   ========================================================= */

export const teacherAvatars = [
  {
    id: 1,
    name: "Miss Sofía",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Miss Andrea",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Miss Laura",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Miss Daniela",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Miss Fernanda",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Mr Camilo",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  }
];

/* =========================================================
   ESTADOS DE ÁNIMO
   ========================================================= */

export const moods = [
  {
    id: "happy",
    label: "Feliz",
    emoji: "😊",
    className: "happy",
    groupText: "El grupo está alegre y participativo.",
    suggestedVideoId: 1
  },
  {
    id: "excited",
    label: "Emocionado",
    emoji: "🤩",
    className: "excited",
    groupText: "El grupo está con mucha energía.",
    suggestedVideoId: 5
  },
  {
    id: "calm",
    label: "Calmado",
    emoji: "😌",
    className: "calm",
    groupText: "El grupo está tranquilo y enfocado.",
    suggestedVideoId: 2
  },
  {
    id: "tired",
    label: "Cansado",
    emoji: "😴",
    className: "tired",
    groupText: "El grupo necesita una actividad suave.",
    suggestedVideoId: 2
  },
  {
    id: "frustrated",
    label: "Frustrado",
    emoji: "😣",
    className: "frustrated",
    groupText: "El grupo necesita motivación y refuerzo positivo.",
    suggestedVideoId: 4
  },
  {
    id: "sad",
    label: "Triste",
    emoji: "😢",
    className: "sad",
    groupText: "El grupo requiere apoyo emocional y calma.",
    suggestedVideoId: 2
  }
];

export const moodTimeline = {
  happy: [
    { time: "9:00", emoji: "😊", text: "Inicio alegre" },
    { time: "10:00", emoji: "😄", text: "Muy activos" },
    { time: "11:00", emoji: "😊", text: "Buen ánimo" },
    { time: "12:00", emoji: "🤩", text: "Juego favorito" },
    { time: "13:00", emoji: "😊", text: "Cierre positivo" }
  ],
  excited: [
    { time: "9:00", emoji: "🤩", text: "Alta energía" },
    { time: "10:00", emoji: "😆", text: "Movimiento intenso" },
    { time: "11:00", emoji: "🤩", text: "Muy motivados" },
    { time: "12:00", emoji: "😄", text: "Participación total" },
    { time: "13:00", emoji: "🤩", text: "Siguen activos" }
  ],
  calm: [
    { time: "9:00", emoji: "😌", text: "Inicio sereno" },
    { time: "10:00", emoji: "🙂", text: "Buen enfoque" },
    { time: "11:00", emoji: "😌", text: "Atención estable" },
    { time: "12:00", emoji: "😊", text: "Participación tranquila" },
    { time: "13:00", emoji: "😌", text: "Cierre relajado" }
  ],
  tired: [
    { time: "9:00", emoji: "😴", text: "Poca energía" },
    { time: "10:00", emoji: "🙂", text: "Mejorando" },
    { time: "11:00", emoji: "😌", text: "Actividad suave" },
    { time: "12:00", emoji: "😊", text: "Más activos" },
    { time: "13:00", emoji: "🙂", text: "Recuperados" }
  ],
  frustrated: [
    { time: "9:00", emoji: "😣", text: "Inicio sensible" },
    { time: "10:00", emoji: "🙂", text: "Bajó la tensión" },
    { time: "11:00", emoji: "😌", text: "Mejor enfoque" },
    { time: "12:00", emoji: "😊", text: "Más tranquilos" },
    { time: "13:00", emoji: "🙂", text: "Cierre estable" }
  ],
  sad: [
    { time: "9:00", emoji: "😢", text: "Inicio sensible" },
    { time: "10:00", emoji: "🙂", text: "Contención" },
    { time: "11:00", emoji: "😌", text: "Actividad calmante" },
    { time: "12:00", emoji: "😊", text: "Mejor ánimo" },
    { time: "13:00", emoji: "🙂", text: "Más tranquilos" }
  ]
};

/* =========================================================
   CATEGORÍAS Y VIDEOS
   ========================================================= */

export const videoCategories = [
  { id: "all", label: "Todos", emoji: "✨" },
  { id: "dance", label: "Baile", emoji: "💃" },
  { id: "yoga", label: "Yoga", emoji: "🧘" },
  { id: "games", label: "Juegos", emoji: "🎮" },
  { id: "sports", label: "Deportes", emoji: "⚽" }
];

export const videos = [
  {
    id: 1,
    title: "El Baile de los Animales",
    category: "dance",
    duration: "15 min",
    views: "2.4K vistas",
    featured: true,
    thumbnail: "https://img.youtube.com/vi/ymigWt5TOV8/hqdefault.jpg",
    youtubeFallbackUrl: "https://www.youtube.com/results?search_query=baile+de+los+animales+para+ni%C3%B1os",
    description: "Actividad divertida para moverse imitando animales."
  },
  {
    id: 2,
    title: "Yoga para Niños",
    category: "yoga",
    duration: "12 min",
    views: "1.8K vistas",
    featured: false,
    thumbnail: "https://img.youtube.com/vi/X655B4ISakg/hqdefault.jpg",
    youtubeFallbackUrl: "https://www.youtube.com/results?search_query=yoga+para+ni%C3%B1os",
    description: "Rutina suave para respirar, estirar y relajarse."
  },
  {
    id: 3,
    title: "Carrera de Obstáculos en Casa",
    category: "sports",
    duration: "10 min",
    views: "3.1K vistas",
    featured: false,
    thumbnail: "https://img.youtube.com/vi/q8e3V7TuL6k/hqdefault.jpg",
    youtubeFallbackUrl: "https://www.youtube.com/results?search_query=carrera+de+obst%C3%A1culos+para+ni%C3%B1os",
    description: "Circuito físico para saltar, correr y divertirse."
  },
  {
    id: 4,
    title: "Juego de Coordinación y Ritmo",
    category: "games",
    duration: "9 min",
    views: "1.2K vistas",
    featured: false,
    thumbnail: "https://img.youtube.com/vi/m2-dp6-qx5Q/hqdefault.jpg",
    youtubeFallbackUrl: "https://www.youtube.com/results?search_query=juegos+de+coordinaci%C3%B3n+para+ni%C3%B1os",
    description: "Mejora la coordinación y la atención a través del ritmo."
  },
  {
    id: 5,
    title: "Zumba Kids",
    category: "dance",
    duration: "14 min",
    views: "2.9K vistas",
    featured: false,
    thumbnail: "https://img.youtube.com/vi/ymigWt5TOV8/hqdefault.jpg",
    youtubeFallbackUrl: "https://www.youtube.com/results?search_query=zumba+kids+para+ni%C3%B1os",
    description: "Sesión de baile activa y divertida para niños."
  }
];

/* =========================================================
   UTILIDADES DE FECHA
   ========================================================= */

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function addDays(baseDate, daysToAdd) {
  return new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate() + daysToAdd
  );
}

function isWeekday(date) {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

function getNextBusinessDays(startDate, count) {
  const businessDays = [];
  let offset = 0;

  while (businessDays.length < count) {
    const candidate = addDays(startDate, offset);

    if (isWeekday(candidate)) {
      businessDays.push(candidate);
    }

    offset += 1;
  }

  return businessDays;
}

/* =========================================================
   GENERADOR AUTOMÁTICO DE ACTIVIDADES
   
   ========================================================= */

const activityPool = [
  {
    time: "09:00 AM",
    type: "Calentamiento",
    title: "Estiramiento Divertido",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Activo",
    emoji: "🤸",
    videoId: 2
  },
  {
    time: "09:40 AM",
    type: "Juego",
    title: "Salta como un Canguro",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Divertido",
    emoji: "🦘",
    videoId: 3
  },
  {
    time: "10:20 AM",
    type: "Juego",
    title: "Atrapa la Pelota",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Entusiasmado",
    emoji: "⚽",
    videoId: 3
  },
  {
    time: "11:00 AM",
    type: "Yoga",
    title: "Posturas de Animales",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Calmado",
    emoji: "🧘",
    videoId: 2
  },
  {
    time: "12:00 PM",
    type: "Baile",
    title: "Baile del Dinosaurio",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Feliz",
    emoji: "🦖",
    videoId: 1
  },
  {
    time: "01:00 PM",
    type: "Baile",
    title: "Baile de los Colores",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Feliz",
    emoji: "🌈",
    videoId: 1
  },
  {
    time: "01:00 PM",
    type: "Respiración",
    title: "Respiración de Dragón",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Relajado",
    emoji: "🐉",
    videoId: 2
  },
  {
    time: "01:20 PM",
    type: "Deporte",
    title: "Mini Carrera",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Energético",
    emoji: "🏃",
    videoId: 3
  },
  {
    time: "01:00 PM",
    type: "Juego",
    title: "Sigue el Ritmo",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Motivado",
    emoji: "🥁",
    videoId: 4
  },
  {
    time: "10:00 AM",
    type: "Juego",
    title: "Juego de Coordinación",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Concentrado",
    emoji: "🎯",
    videoId: 4
  },
  {
    time: "08:40 AM",
    type: "Baile",
    title: "Zumba Kids",
    buttonLabel: "Abrir en YouTube",
    groupMood: "Feliz",
    emoji: "💃",
    videoId: 5
  }
];

const businessDays = getNextBusinessDays(today, 14);

export const activities = businessDays.flatMap((date, dayIndex) => {
  const dateKey = formatDateKey(date);
  const activitiesPerDay = 4;
  const startIndex = (dayIndex * 2) % activityPool.length;

  return Array.from({ length: activitiesPerDay }, (_, activityIndex) => {
    const poolIndex = (startIndex + activityIndex) % activityPool.length;
    const activity = activityPool[poolIndex];

    return {
      id: dayIndex * 100 + activityIndex + 1,
      dateKey,
      time: activity.time,
      type: activity.type,
      title: activity.title,
      buttonLabel: activity.buttonLabel,
      groupMood: activity.groupMood,
      emoji: activity.emoji,
      videoId: activity.videoId
    };
  });
});