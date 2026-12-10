// Tout ce qui est ici est PUBLIC : visible par tout le monde dans le code source.
const SITE = {
  faq: [
    { cat: "Général", q: "Qu'est-ce que la Fondation ARTEMISE ?", r: "Réponse à compléter." },
    { cat: "Accès", q: "Comment obtenir un accès au site ?", r: "Réponse à compléter." },
    { cat: "Recrutement", q: "Comment fonctionne le recrutement du personnel ?", r: "Réponse à compléter." },
    { cat: "Documents", q: "Pourquoi un document m'est-il inaccessible ?", r: "Réponse à compléter." }
  ],

    postesRP: [
    {
      titre: "Cadet de sécurité",
      dept: "Sécurité du département Artémise",
      places: 99,
      ouvert: true,
      desc: "Assurer la surveillance des zones sensibles du site et le contrôle des accès au personnel.",
      lien: "postuler.html?pole=rp"
    },
    {
      titre: "Analyste",
      dept: "Département administratif - [Site Artemise]",
      places: 0,
      ouvert: false,
      desc: "Description du poste à compléter.",
      lien: "postuler.html?pole=rp"
    }
  ],
    {
      titre: "Analyste",
      dept: "Département administratif - [Site Artemise]",
      places: 0,
      ouvert: false,
      desc: "Description du poste à compléter.",
      lien: "#"
    }
  ],

  candidatures: [
    {
      nom: "Build",
      tag: "Construction & architecture",
      ouvert: true,
      desc: "Conception, construction et aménagement des projets du serveur.",
      lien: "postuler.html?pole=build"
    },
    {
      nom: "Modération",
      tag: "Sécurité & respect des règles",
      ouvert: true,
      desc: "Accompagnement de la communauté, application des règles et gestion des signalements.",
      lien: "postuler.html?pole=moderation"
    },
    {
      nom: "Animation",
      tag: "Événements & vie du serveur",
      ouvert: false,
      desc: "Création d'événements, animations communautaires et dynamisation du serveur.",
      lien: "postuler.html?pole=animation"
    }
  ],

  documents: [
    { titre: "Présentation générale", cat: "Public", texte: "Texte du document à compléter." }
  ]
};
