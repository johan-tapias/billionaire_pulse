// Lógica central de sessionStorage, contadores y utilidades compartidas

(function (window) {
    const STORAGE_KEY = "bp_startTime";
  
    function getOrInitStartTime() {
      try {
        const existing = window.sessionStorage.getItem(STORAGE_KEY);
        if (existing) {
          const parsed = Number(existing);
          if (!Number.isNaN(parsed)) {
            return parsed;
          }
        }
        const now = Date.now();
        window.sessionStorage.setItem(STORAGE_KEY, String(now));
        return now;
      } catch (e) {
        return Date.now();
      }
    }
  
    function formatCurrency(value) {
      return value.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      });
    }
  
    /**
     * Inicia el ticker para un multimillonario concreto.
     * config: {
     *   fortunaBase: number,
     *   gananciaSeg: number,
     *   elements?: {
     *     sessionCounterEl?: HTMLElement,
     *     totalCounterEl?: HTMLElement,
     *     milestoneTextEl?: HTMLElement,
     *     milestoneNameEl?: HTMLElement,
     *     milestonePriceEl?: HTMLElement
     *   },
     *   hitoNombre?: string,
     *   hitoCosto?: number
     * }
     */
    function startBillionaireTicker(config) {
      if (!config) return;
  
      const startTime = getOrInitStartTime();
  
      const fortunaBase = Number(config.fortunaBase) || 0;
      const gananciaSeg = Number(config.gananciaSeg) || 0;
      const elements = config.elements || {};
      const hitoNombre = config.hitoNombre;
      const hitoCosto = typeof config.hitoCosto === "number" ? config.hitoCosto : undefined;
  
      function loop() {
        const now = Date.now();
        const elapsedSeconds = (now - startTime) / 1000;
  
        const earnings = elapsedSeconds * gananciaSeg;
        const totalWealth = fortunaBase + earnings;
  
        if (elements.sessionCounterEl) {
          elements.sessionCounterEl.textContent = formatCurrency(earnings);
        }
  
        if (elements.totalCounterEl) {
          elements.totalCounterEl.textContent = formatCurrency(totalWealth);
        }
  
        if (elements.milestoneNameEl && hitoNombre) {
          elements.milestoneNameEl.textContent = hitoNombre;
        }
  
        if (elements.milestonePriceEl && typeof hitoCosto === "number") {
          elements.milestonePriceEl.textContent = formatCurrency(hitoCosto);
        }
  
        if (elements.milestoneTextEl && hitoNombre && typeof hitoCosto === "number" && hitoCosto > 0) {
          const units = Math.floor(earnings / hitoCosto);
          const unitsLabel = units.toLocaleString("en-US");
          elements.milestoneTextEl.textContent =
            "Con lo ganado en esta sesión, podrías comprar: " +
            unitsLabel +
            " " +
            hitoNombre +
            (units === 1 ? "" : "s");
        }
  
        window.requestAnimationFrame(loop);
      }
  
      window.requestAnimationFrame(loop);
    }
  
    function renderDashboard() {
      const container = document.getElementById("billionaire-grid");
      // #region agent log
      fetch("http://127.0.0.1:7896/ingest/3093f376-7d3e-4164-9ad4-63e6eefc52be", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Debug-Session-Id": "806f7a",
        },
        body: JSON.stringify({
          sessionId: "806f7a",
          runId: "initial",
          hypothesisId: "H1",
          location: "js/core.js:99",
          message: "renderDashboard entry",
          data: {
            hasContainer: !!container,
            hasWindowData:
              typeof window !== "undefined" &&
              typeof window.BillionairePulseData !== "undefined",
          },
          timestamp: Date.now(),
        }),
      }).catch(function () {});
      // #endregion
  
      if (!container || !window.BillionairePulseData) return;
  
      const list = window.BillionairePulseData.getAll();
      // #region agent log
      fetch("http://127.0.0.1:7896/ingest/3093f376-7d3e-4164-9ad4-63e6eefc52be", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Debug-Session-Id": "806f7a",
        },
        body: JSON.stringify({
          sessionId: "806f7a",
          runId: "initial",
          hypothesisId: "H2",
          location: "js/core.js:103",
          message: "renderDashboard list loaded",
          data: {
            listLength: Array.isArray(list) ? list.length : null,
            listType: Object.prototype.toString.call(list),
          },
          timestamp: Date.now(),
        }),
      }).catch(function () {});
      // #endregion
      container.innerHTML = "";
  
      list.forEach(function (billionaire, index) {
        const article = document.createElement("article");
        article.className = "bp-card bp-card--glass bp-card--profile bp-animate-fade-up";
        article.style.animationDelay = (index * 60).toString() + "ms";
  
        const gainPerSecondFormatted = formatCurrency(billionaire.gananciaSeg).replace(
          /^\$/,
          "$"
        );
  
        article.innerHTML =
          '<div class="bp-card-media">' +
          '  <div class="bp-avatar-frame">' +
          '    <img class="bp-avatar" src="' +
          billionaire.imagen +
          '" alt="Retrato de ' +
          billionaire.nombre +
          '" />' +
          '    <div class="bp-avatar-glow" aria-hidden="true"></div>' +
          "  </div>" +
          "</div>" +
          '<div class="bp-card-body">' +
          '  <h2 class="bp-card-title">' +
          billionaire.nombre +
          "</h2>" +
          '  <div class="bp-pulse-row">' +
          '    <p class="bp-card-meta bp-card-meta--label">Pulso actual</p>' +
          '    <span class="bp-tag">+' +
          gainPerSecondFormatted +
          " / s</span>" +
          "  </div>" +
          '  <div class="bp-card-counter-group">' +
          '    <div class="bp-card-counter-box">' +
          '      <p class="bp-card-label">Fortuna total actualizada</p>' +
          '      <p class="bp-counter bp-counter--mono bp-counter--card bp-card-total-counter">$0.00</p>' +
          "    </div>" +
          '    <div class="bp-card-counter-box">' +
          '      <p class="bp-card-label">Ganado en esta sesión</p>' +
          '      <p class="bp-counter bp-counter--mono bp-counter--card bp-card-session-counter">$0.00</p>' +
          "    </div>" +
          "  </div>" +
          '  <p class="bp-card-description">Explora cuánto podría ganar mientras tienes esta pestaña abierta y qué hitos de lujo podrías alcanzar solo con tu sesión.</p>' +
          "</div>" +
          '<div class="bp-card-footer">' +
          '  <a class="bp-button" href="details.html?id=' +
          billionaire.id +
          '">Ver pulso financiero</a>' +
          "</div>";
  
        const totalCounterEl = article.querySelector(".bp-card-total-counter");
        const sessionCounterEl = article.querySelector(".bp-card-session-counter");
  
        startBillionaireTicker({
          fortunaBase: billionaire.fortunaBase,
          gananciaSeg: billionaire.gananciaSeg,
          elements: {
            sessionCounterEl: sessionCounterEl,
            totalCounterEl: totalCounterEl,
          },
        });
  
        container.appendChild(article);
      });
    }
  
    window.BillionairePulse = {
      getOrInitStartTime,
      formatCurrency,
      startBillionaireTicker,
      renderDashboard,
    };
  })(window);
  
  