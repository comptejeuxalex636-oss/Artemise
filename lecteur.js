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
    #lecteur .texte { font-family: Georgia, 'Times New Roman', serif; font-size: 18px;
      line-height: 1.8; color: #e4e4ea; }
    #lecteur .texte p { margin: .8em 0; }
    #lecteur .texte h2, #lecteur .texte h3, #lecteur .texte h4 {
      font-family: 'Barlow Condensed', sans-serif; text-transform: uppercase;
      letter-spacing: .05em; color: #fff; margin: 1.4em 0 .5em; line-height: 1.2; }
    #lecteur .texte h2 { font-size: 26px; }
    #lecteur .texte h3 { font-size: 22px; }
    #lecteur .texte h4 { font-size: 19px; }
    #lecteur .texte ul, #lecteur .texte ol { margin: .8em 0 .8em 1.4em; }
    #lecteur .texte li { margin: .3em 0; }
    #lecteur .texte strong { color: #fff; }
    #lecteur .texte a { color: var(--red); }
    #lecteur .texte code { font-family: 'JetBrains Mono', monospace; font-size: .85em;
      background: #1d1d24; padding: 1px 6px; border: 1px solid var(--border); }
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

  // ---------- Markdown minimal, sûr (le HTML saisi est échappé) ----------
  function echapperHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function inline(s) {
    return s
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
               '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  function markdown(src) {
    const lignes = echapperHtml(src).split(/\r?\n/);
    let html = "";
    let liste = null;
    let paragraphe = [];

    const fermerParagraphe = () => {
      if (paragraphe.length) {
        html += `<p>${inline(paragraphe.join(" "))}</p>`;
        paragraphe = [];
      }
    };
    const fermerListe = () => {
      if (liste) { html += `</${liste}>`; liste = null; }
    };

    for (const ligne of lignes) {
      const t = ligne.trim();
      let m;

      if (!t) { fermerParagraphe(); fermerListe(); continue; }

      if ((m = t.match(/^(#{1,3})\s+(.*)$/))) {
        fermerParagraphe(); fermerListe();
        const n = m[1].length + 1; // # → h2, ## → h3, ### → h4
        html += `<h${n}>${inline(m[2])}</h${n}>`;
        continue;
      }

      if ((m = t.match(/^[-*]\s+(.*)$/))) {
        fermerParagraphe();
        if (liste !== "ul") { fermerListe(); html += "<ul>"; liste = "ul"; }
        html += `<li>${inline(m[1])}</li>`;
        continue;
      }

      if ((m = t.match(/^\d+\.\s+(.*)$/))) {
        fermerParagraphe();
        if (liste !== "ol") { fermerListe(); html += "<ol>"; liste = "ol"; }
        html += `<li>${inline(m[1])}</li>`;
        continue;
      }

      fermerListe();
      paragraphe.push(t);
    }

    fermerParagraphe();
    fermerListe();
    return html;
  }

  // ---------- Feuille de lecture ----------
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
    document.getElementById("lecteur-texte").innerHTML = markdown(doc.contenu || "");
    overlay.classList.add("ouvert");
    overlay.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };
})();
