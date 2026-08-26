document.addEventListener("DOMContentLoaded", function () {
	initMobileNav();
	initSmoothScroll();
	initAccordions();
	initTabs();
	initCounters();
	initInsuranceCarousel();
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

// Contadores animados: cada elemento con la clase .js-counter arranca en 0
// y sube de forma progresiva (con desaceleración) hasta su data-target la
// primera vez que entra en pantalla. data-decimals y data-suffix son
// opcionales (por ejemplo data-decimals="1" para "5.0" o data-suffix="+").
function initCounters() {
	var counters = document.querySelectorAll(".js-counter");
	if (!counters.length) return;

	function formatValue(value, decimals, suffix) {
		var fixed = value.toFixed(decimals);
		var parts = fixed.split(".");
		parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
		return parts.join(".") + suffix;
	}

	function animateCounter(el) {
		var target = parseFloat(el.getAttribute("data-target")) || 0;
		var decimals = parseInt(el.getAttribute("data-decimals"), 10) || 0;
		var suffix = el.getAttribute("data-suffix") || "";
		var duration = 1600;
		var start = null;

		function step(timestamp) {
			if (start === null) start = timestamp;
			var progress = Math.min((timestamp - start) / duration, 1);
			var eased = 1 - Math.pow(1 - progress, 3); // desaceleración progresiva
			el.textContent = formatValue(target * eased, decimals, suffix);
			if (progress < 1) {
				requestAnimationFrame(step);
			} else {
				el.textContent = formatValue(target, decimals, suffix);
			}
		}
		requestAnimationFrame(step);
	}

	if ("IntersectionObserver" in window) {
		var observer = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					animateCounter(entry.target);
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: 0.4 });

		counters.forEach(function (el) { observer.observe(el); });
	} else {
		counters.forEach(animateCounter);
	}
}

// Carrusel de logos de aseguradoras (librería Swiper, cargada por CDN
// solo en las páginas que la necesitan). Si Swiper no está disponible
// no rompe nada: la franja de logos sigue viéndose como una fila estática.
function initInsuranceCarousel() {
	var el = document.querySelector(".insurance-swiper");
	if (!el || typeof Swiper === "undefined") return;

	// Swiper puede avisar en consola que faltan slides para el modo loop con
	// autoplay continuo (delay: 0); es una advertencia informativa y el
	// desplazamiento infinito funciona correctamente con los 12 logos.
	new Swiper(el, {
		loop: true,
		slidesPerView: 2,
		spaceBetween: 28,
		speed: 4000,
		autoplay: {
			delay: 0,
			disableOnInteraction: false,
		},
		allowTouchMove: true,
		breakpoints: {
			480: { slidesPerView: 3 },
			768: { slidesPerView: 4 },
			1024: { slidesPerView: 6 },
		},
	});
}

function setFooterYear() {
	var el = document.getElementById("footer-year");
	if (!el) return;
	el.textContent = "© " + new Date().getFullYear() + " Dr. Rafael González Sánchez. Todos los derechos reservados.";
}
