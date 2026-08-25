document.addEventListener("DOMContentLoaded", function () {
	initMobileNav();
	initSmoothScroll();
	initAccordions();
	initTabs();
	setFooterYear();
	highlightActiveNav();
});

// Resalta en el menú la página actual
function highlightActiveNav() {
	var path = window.location.pathname.replace(/\/+$/, "");
	var current = path.split("/").pop() || "index.html";

	document.querySelectorAll(".nav a[data-nav]").forEach(function (link) {
		var key = link.getAttribute("data-nav");
		var isActive =
			(key === "index" && (current === "" || current === "index.html")) ||
			current === key + ".html";
		if (isActive) {
			link.classList.add("is-active");
		}
	});
}

// Menú de navegación con hamburguesa en móvil
function initMobileNav() {
	var toggle = document.getElementById("nav-toggle");
	var nav = document.getElementById("main-nav");
	if (!toggle || !nav) return;

	toggle.addEventListener("click", function () {
		var isOpen = nav.classList.toggle("is-open");
		toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
		toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
	});

	nav.querySelectorAll("a").forEach(function (link) {
		link.addEventListener("click", function () {
			nav.classList.remove("is-open");
			toggle.setAttribute("aria-expanded", "false");
			toggle.setAttribute("aria-label", "Abrir menú");
		});
	});
}

// Scroll suave al hacer clic en enlaces internos, compensando el header fijo
function initSmoothScroll() {
	var header = document.getElementById("site-header");

	document.querySelectorAll('a[href^="#"]').forEach(function (link) {
		link.addEventListener("click", function (event) {
			var targetId = link.getAttribute("href");
			if (!targetId || targetId === "#") return;

			var target = document.querySelector(targetId);
			if (!target) return;

			event.preventDefault();
			var headerHeight = header ? header.offsetHeight : 0;
			var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12;

			window.scrollTo({ top: top, behavior: "smooth" });
		});
	});
}

// Acordeones de currículum y preguntas frecuentes
function initAccordions() {
	document.querySelectorAll(".accordion").forEach(function (accordion) {
		var items = accordion.querySelectorAll(".accordion__item");

		items.forEach(function (item) {
			var trigger = item.querySelector(".accordion__trigger");
			if (!trigger) return;

			trigger.addEventListener("click", function () {
				var wasOpen = item.classList.contains("is-open");
				items.forEach(function (other) {
					other.classList.remove("is-open");
				});
				if (!wasOpen) {
					item.classList.add("is-open");
				}
			});
		});
	});
}

// Pestañas de Síntomas / Enfermedades / Procedimientos
function initTabs() {
	document.querySelectorAll(".tabs").forEach(function (tabs) {
		var triggers = tabs.querySelectorAll(".tabs__trigger");
		var panels = tabs.querySelectorAll(".tabs__panel");

		triggers.forEach(function (trigger) {
			trigger.addEventListener("click", function () {
				var targetId = trigger.getAttribute("data-tab-target");

				triggers.forEach(function (t) { t.classList.remove("is-active"); });
				panels.forEach(function (p) { p.classList.remove("is-active"); });

				trigger.classList.add("is-active");
				var panel = tabs.querySelector('[data-tab-panel="' + targetId + '"]');
				if (panel) panel.classList.add("is-active");
			});
		});
	});
}

function setFooterYear() {
	var el = document.getElementById("footer-year");
	if (!el) return;
	el.textContent = "© " + new Date().getFullYear() + " Dr. Rafael González Sánchez. Todos los derechos reservados.";
}
