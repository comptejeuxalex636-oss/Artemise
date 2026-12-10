// Tout ce qui est ici est PUBLIC : visible par tout le monde dans le code source.
// La FAQ n'est plus ici : elle est gérée dans la console (table faq de Supabase).
const SITE = {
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
