(function () {
  const css = `
    #lecteur { position: fixed; inset: 0; background: rgba(5,5,7,.92); display: none;
      z-index: 100; overflow-y: auto; padding: 40px 16px; }
    #lecteur.ouvert { display: block; }
    #lecteur .feuille { max-width: 760px; margin: 0 auto; background: #15151b;
      border: 1px solid var(--border); padding: 48px 56px; min-height: 60vh;
      box-shadow: 0 20px 60px rgba(0,0,0,.6); }
    #lecteur .entete { display: flex; justify-content: space-between; align-items: flex-start;
      gap: 16px; margin-bottom: 28px; padding-bottom: 16px; border-bottom: 1px solid var(--border); }
    #lecteur .cat { font-size: 10px; letter-spacing: .25em; color: var(--red); text-transform: uppercase; }
    #lecteur h1 { font-size: 34px; margin-top: 6px; line-height: 1.15; }
    #lecteur .texte { white-space: pre-wrap; font-family: Georgia, 'Times New Roman', serif;
      font-size: 18px; line-height: 1.8; color: #e4e4ea; }
    @media (max-width: 640px) {
      #lecteur .feuille { padding: 28px 22px; }
      #lecteur h1 { font-size: 26px; }
    }
  `;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  let overlay = null;

  function fermer() {
    if (!overlay) return;
    overlay.classList.remove("ouvert");
    document.body.style.overflow = "";
  }

  // Crée la feuille seulement quand la page est prête
  function creerFeuille() {
    if (overlay) return;
    overlay = document.createElement("div");
    overlay.id = "lecteur";
    overlay.innerHTML = `
      <div class="feuille" role="dialog" aria-modal="true">
        <div class="entete">
          <div>
            <div class="cat" id="lecteur-cat"></div>
            <h1 id="lecteur-titre"></h1>
          </div>
          <button class="btn" id="lecteur-fermer">Fermer ✕</button>
        </div>
        <div class="texte" id="lecteur-texte"></div>
      </div>`;
    document.body.appendChild(overlay);

    document.getElementById("lecteur-fermer").addEventListener("click", fermer);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) fermer(); });
  }

  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermer(); });

  window.ouvrirLecteur = function (doc) {
    if (!doc) return;
    creerFeuille();
    document.getElementById("lecteur-cat").textContent =
      doc.categorie || (doc.acces_libre ? "Accès libre" : "Réservé");
    document.getElementById("lecteur-titre").textContent = doc.titre || "";
    document.getElementById("lecteur-texte").textContent = doc.contenu || "";
    overlay.classList.add("ouvert");
    overlay.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };
})();
