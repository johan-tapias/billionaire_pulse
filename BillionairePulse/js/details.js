// Lógica específica de la página de detalle

(function (window, document) {
    function init() {
      if (!window.BillionairePulseData || !window.BillionairePulse) {
        return;
      }
  
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
  
      const data = id ? window.BillionairePulseData.getById(id) : null;
  
      if (!data) {
        window.location.href = "index.html";
        return;
      }
  
      const nameEl = document.getElementById("detail-name");
      const imgEl = document.getElementById("detail-image");
      const totalWealthEl = document.getElementById("detail-total-wealth");
      const sessionEarningsEl = document.getElementById("detail-session-earnings");
      const gainPerSecondEl = document.getElementById("detail-gain-per-second");
      const milestoneNameEl = document.getElementById("milestone-name");
      const milestonePriceEl = document.getElementById("milestone-price");
      const milestoneTextEl = document.getElementById("milestone-text");
  
      if (nameEl) {
        nameEl.textContent = data.nombre;
      }
  
      if (imgEl) {
        imgEl.src = data.imagen;
        imgEl.alt = "Retrato de " + data.nombre;
      }
  
      if (gainPerSecondEl) {
        const formatted = window.BillionairePulse.formatCurrency(data.gananciaSeg);
        gainPerSecondEl.textContent = "+" + formatted + " / s";
      }
  
      window.BillionairePulse.startBillionaireTicker({
        fortunaBase: data.fortunaBase,
        gananciaSeg: data.gananciaSeg,
        elements: {
          sessionCounterEl: sessionEarningsEl,
          totalCounterEl: totalWealthEl,
          milestoneTextEl: milestoneTextEl,
          milestoneNameEl: milestoneNameEl,
          milestonePriceEl: milestonePriceEl,
        },
        hitoNombre: data.hitoNombre,
        hitoCosto: data.hitoCosto,
      });
    }
  
    document.addEventListener("DOMContentLoaded", init);
  })(window, document);
  
  