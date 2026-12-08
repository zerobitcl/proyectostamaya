(function () {
  "use strict";

  var cfg = window.TAMAYA_CONFIG;
  if (!cfg) return;

  /* ---------- Utilidades ---------- */
  function formatCLP(n) {
    return "$" + Math.round(n).toLocaleString("es-CL");
  }

  function qs(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function qsa(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  /* ---------- Menú móvil ---------- */
  function initNav() {
    var toggle = qs("[data-nav-toggle]");
    var panel = qs("[data-nav-panel]");
    if (!toggle || !panel) return;

    toggle.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });

    qsa("a", panel).forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  /* ---------- Pestañas comparador (contenido visible en HTML) ---------- */
  function initTabs() {
    qsa("[data-tabs]").forEach(function (root) {
      var buttons = qsa("[data-tab]", root);
      var panels = qsa("[data-tab-panel]", root);

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-tab");
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          panels.forEach(function (p) {
            var match = p.getAttribute("data-tab-panel") === id;
            p.classList.toggle("is-active", match);
          });
        });
      });
    });
  }

  /* ---------- Micro-estimador ---------- */
  function getLevelPricing(levelId) {
    var map = {
      base: cfg.pricing.base,
      estandar: cfg.pricing.estandar,
      premium: cfg.pricing.premium
    };
    return map[levelId] || cfg.pricing.base;
  }

  function updateEstimate(root) {
    var m2Input = qs("[data-est-m2]", root);
    var levelSelect = qs("[data-est-level]", root);
    var resultEl = qs("[data-est-result]", root);
    var waBtn = qs("[data-est-whatsapp]", root);
    if (!m2Input || !levelSelect || !resultEl) return;

    var m2 = parseFloat(m2Input.value);
    var level = getLevelPricing(levelSelect.value);
    var service =
      root.getAttribute("data-service") ||
      document.body.getAttribute("data-service") ||
      "consulta general";

    if (!m2 || m2 < 1) {
      resultEl.textContent = "Ingresa los m² aproximados para ver el rango referencial.";
      if (waBtn) waBtn.setAttribute("href", buildWhatsAppUrl("Hola, quiero cotizar un proyecto con Ingeniería y Construcción Tamaya."));
      return;
    }

    var min = m2 * level.from;
    var max = m2 * level.to;
    resultEl.innerHTML =
      "<strong>Rango estimado:</strong> " +
      formatCLP(min) +
      " – " +
      formatCLP(max) +
      " CLP<br><span class=\"estimate-note\">Valor referencial sujeto a visita técnica en terreno y especificaciones del proyecto. Nivel: " +
      level.label +
      " (" +
      formatCLP(level.from) +
      " – " +
      formatCLP(level.to) +
      " " +
      level.unit +
      ").</span>";

    if (waBtn) {
      var msg =
        "Hola, soy cliente de la IV Región. Quiero cotizar *" +
        service +
        "* con Ingeniería y Construcción Tamaya.\n" +
        "• Superficie aproximada: " +
        m2 +
        " m²\n" +
        "• Nivel de terminación: " +
        level.label +
        "\n" +
        "• Rango referencial estimado: " +
        formatCLP(min) +
        " – " +
        formatCLP(max) +
        " CLP\n" +
        "¿Pueden agendar visita técnica?";
      waBtn.setAttribute("href", buildWhatsAppUrl(msg));
    }
  }

  function initEstimators() {
    qsa("[data-estimator]").forEach(function (root) {
      var m2Input = qs("[data-est-m2]", root);
      var levelSelect = qs("[data-est-level]", root);
      if (m2Input) {
        m2Input.addEventListener("input", function () {
          updateEstimate(root);
        });
      }
      if (levelSelect) {
        /* Sincroniza labels desde config */
        qsa("option", levelSelect).forEach(function (opt) {
          var p = getLevelPricing(opt.value);
          if (p && opt.value === "base") {
            opt.textContent = p.label + " (desde " + formatCLP(p.from) + ")";
          } else if (p && opt.value === "estandar") {
            opt.textContent = p.label + " (" + formatCLP(p.from) + " – " + formatCLP(p.to) + ")";
          } else if (p && opt.value === "premium") {
            opt.textContent = p.label + " (desde " + formatCLP(p.from) + ")";
          }
        });
        levelSelect.addEventListener("change", function () {
          updateEstimate(root);
        });
      }
      updateEstimate(root);
    });
  }

  /* ---------- WhatsApp ---------- */
  function buildWhatsAppUrl(message) {
    var phone = String(cfg.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message || "");
  }

  function initWhatsAppLinks() {
    qsa("[data-whatsapp]").forEach(function (el) {
      var preset = el.getAttribute("data-whatsapp") || "";
      var service =
        el.getAttribute("data-wa-service") ||
        document.body.getAttribute("data-service") ||
        "consulta";
      var msg =
        preset ||
        "Hola, quiero información sobre *" +
          service +
          "* con Ingeniería y Construcción Tamaya en la IV Región.";
      el.setAttribute("href", buildWhatsAppUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* ---------- Formulario corto ---------- */
  function initForms() {
    qsa("[data-contact-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = qs("[name='nombre']", form);
        var comuna = qs("[name='comuna']", form);
        var desc = qs("[name='descripcion']", form);
        var err = qs("[data-form-error]", form);
        var ok = true;
        var messages = [];

        qsa(".is-invalid", form).forEach(function (n) {
          n.classList.remove("is-invalid");
        });

        if (!name || !name.value.trim() || name.value.trim().length < 2) {
          ok = false;
          if (name) name.classList.add("is-invalid");
          messages.push("Indica tu nombre.");
        }
        if (!comuna || !comuna.value) {
          ok = false;
          if (comuna) comuna.classList.add("is-invalid");
          messages.push("Selecciona tu comuna de la IV Región.");
        }
        if (!desc || !desc.value.trim() || desc.value.trim().length < 10) {
          ok = false;
          if (desc) desc.classList.add("is-invalid");
          messages.push("Describe brevemente el proyecto (mín. 10 caracteres).");
        }

        if (!ok) {
          if (err) {
            err.hidden = false;
            err.textContent = messages.join(" ");
          }
          return;
        }

        if (err) {
          err.hidden = true;
          err.textContent = "";
        }

        var service =
          form.getAttribute("data-service") ||
          document.body.getAttribute("data-service") ||
          "consulta general";

        var msg =
          "Hola, soy *" +
          name.value.trim() +
          "* de *" +
          comuna.value +
          "*.\n" +
          "Quiero cotizar: *" +
          service +
          "* con Ingeniería y Construcción Tamaya.\n" +
          "Proyecto: " +
          desc.value.trim();

        window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      });
    });
  }

  /* ---------- Rellenar selects de comunas ---------- */
  function fillComunas() {
    qsa("[data-comunas]").forEach(function (sel) {
      if (sel.options.length > 1) return;
      cfg.comunas.forEach(function (c) {
        var opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        sel.appendChild(opt);
      });
    });
  }

  /* ---------- Sync precios visibles desde config ---------- */
  function syncPriceLabels() {
    qsa("[data-price-from]").forEach(function (el) {
      var key = el.getAttribute("data-price-from");
      var p = cfg.pricing[key];
      if (p) el.textContent = formatCLP(p.from);
    });
    qsa("[data-price-range]").forEach(function (el) {
      var key = el.getAttribute("data-price-range");
      var p = cfg.pricing[key];
      if (p) el.textContent = formatCLP(p.from) + " – " + formatCLP(p.to);
    });
  }

  /* ---------- Año footer ---------- */
  function setYear() {
    qsa("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  document.documentElement.classList.add("js");

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initTabs();
    fillComunas();
    syncPriceLabels();
    initEstimators();
    initWhatsAppLinks();
    initForms();
    setYear();
  });
})();
