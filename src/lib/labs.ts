export const labs = [
  {
    slug: "local-profile-audit",
    course: "local-seo", lesson: "business-profiles",
    title: ["Local listing audit", "Audit d’une fiche locale"],
    brief: [
      "A fictional bakery lists 8 a.m. as its Saturday opening time on its website and 9 a.m. in a directory. Its manager confirms 9 a.m. Prepare a correction record for both channels.",
      "Une boulangerie fictive annonce son ouverture du samedi à 8 h sur son site et à 9 h dans un annuaire. La gérante confirme 9 h. Préparez une fiche de correction pour les deux canaux.",
    ],
    rubric: [
      ["Record both observed values and the manager’s confirmation.", "Consignez les deux valeurs observées et la confirmation de la gérante."],
      ["Identify the exact field to correct and who can approve it.", "Identifiez le champ à corriger et la personne qui peut approuver la modification."],
      ["Describe how to verify the public result and what to do if the values still differ.", "Expliquez comment vérifier le résultat public et quoi faire si les heures diffèrent encore."],
    ],
  },
  {
    slug: "search-scorecard",
    course: "seo-aeo", lesson: "measurement",
    title: ["Search performance scorecard", "Tableau de suivi de la recherche"],
    brief: [
      "A fictional repair shop recorded 120 clicks from 3,000 impressions in April and 144 from 4,000 in May. Prepare a two-row scorecard and propose one page change to evaluate next month.",
      "Un atelier fictif a enregistré 120 clics sur 3 000 impressions en avril et 144 sur 4 000 en mai. Préparez un tableau de deux lignes et proposez une modification de page à évaluer le mois prochain.",
    ],
    rubric: [
      ["Show clicks, impressions and the calculated click-through rate for each month.", "Indiquez les clics, les impressions et le taux de clics calculé pour chaque mois."],
      ["Explain how the click count and rate changed in different directions.", "Expliquez pourquoi le nombre de clics et leur taux évoluent dans des directions différentes."],
      ["Name the change, the measure to watch and a review date.", "Précisez la modification, l’indicateur à suivre et la date de révision."],
    ],
  },
];
export const getLab = (slug: string) => labs.find(lab => lab.slug === slug);
