// Datos base de multimillonarios para Billionaire Pulse
// Estructura expuesta en window.BillionairePulseData

const BillionairePulseData = (function () {
    const billionaires = {
      elon: {
        id: "elon",
        nombre: "Elon Musk",
        fortunaBase: 310000000000, // 310B
        gananciaSeg: 4500,
        imagen: "assets/elon.jpg",
        hitoNombre: "Tesla Model 3",
        hitoCosto: 40000,
      },
      zuck: {
        id: "zuck",
        nombre: "Mark Zuckerberg",
        fortunaBase: 250000000000, // 250B
        gananciaSeg: 1800,
        imagen: "assets/zuck.jpg",
        hitoNombre: "Meta Quest 3S",
        hitoCosto: 300,
      },
      bezos: {
        id: "bezos",
        nombre: "Jeff Bezos",
        fortunaBase: 215000000000, // 215B
        gananciaSeg: 1500,
        imagen: "assets/bezos.jpg",
        hitoNombre: "Suscripciones Prime Anuales",
        hitoCosto: 139,
      },
    };
  
    function getAll() {
      return Object.values(billionaires);
    }
  
    function getById(id) {
      return billionaires[id] || null;
    }
  
    const api = {
      billionaires,
      getAll,
      getById,
    };
  
    if (typeof window !== "undefined") {
      window.BillionairePulseData = api;
    }
  
    return api;
  })();
  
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
      location: "js/data.js:52",
      message: "BillionairePulseData module initialized",
      data: {
        typeOfModule: typeof BillionairePulseData,
        hasWindow: typeof window !== "undefined",
        typeOnWindow:
          typeof window !== "undefined"
            ? typeof window.BillionairePulseData
            : "no-window",
      },
      timestamp: Date.now(),
    }),
  }).catch(function () {});
  // #endregion
  
  
  