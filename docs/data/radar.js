// docs/data/radar.js
radar_visualization({
  // ссылка на репо можно настроить на ваш GitHub
  repo_url: "https://github.com/your-org/tech-radar",
  svg_id: "radar",
  width: 1400,
  height: 1150,
  scale: 1.0,
  colors: {
    background: "#ffffff",
    grid: "#bbbbbb",
    inactive: "#dddddd"
  },
  font_family: "Arial, Helvetica",
  title: "TechRadar (2025-10)",

  // Квадранты (порядок важен: 0 — нижний правый и далее по часовой)
  quadrants: [
    { name: "Инфраструктура" },     // 0 — Bottom Right
    { name: "CI/CD/Автоматизация" },     // 1 — Bottom Left
    { name: "Observability" }, // 2 — Top Left
    { name: "Практики/Подходы" }  // 3 — Top Right
  ],

  // Кольца
  rings: [
    { name: "ADOPT",  color: "#5ba300" }, // 0 — внутреннее, активно используем
    { name: "TRIAL",  color: "#009eb0" }, // 1 - пилоты, эксперименты
    { name: "ASSESS", color: "#c7ba00" }, // 2 - оценка, изучение
    { name: "HOLD",   color: "#e09b96" }  // 3 — выводим из эксплуатации, либо выведено целиком
  ],

  print_layout: true,
  links_in_new_tabs: true,

  // Точки на радаре
  entries: [
    // 0: Инфраструктура"
    { label: "Kubernetes", quadrant: 0, ring: 0, moved: 0, active: true },

    // 1: CI/CD/Автоматизация
    { label: "GitLab CI", quadrant: 1, ring: 0, moved: 0, active: true },

    // 2: Observability
    { label: "VictoriaMetrics Stack", quadrant: 2, ring: 0, moved: 0, active: true },

    // 3: Практики/Подходы
    { label: "CI/CD", quadrant: 3, ring: 0, moved: 0, active: true },

  ]
});