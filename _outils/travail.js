// Le contenu de la page travail/ : concours, institutions, fonction publique, secteurs. Lu par _outils/pages.js.
// Les nombres d'offres viennent de travail/metiers.json (_outils/emploi.py), les annonces de travail/offres.json (_outils/offres.js).
// Toutes les pages citées ont été lues le 28 décembre 2026. Une date de concours passée disparaît seule de la page.
"use strict";
var S = "https://selection.eu-careers.europa.eu/en/", G = "https://govjobs.public.lu/fr/", A = "https://adem.public.lu/fr/";
var U = "https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/";
// Les noms de l'ADEM, dits plus simplement.
exports.FAMILLES = { M: "Bureau, comptabilité, informatique, gestion", K: "Social, nettoyage, droit, services aux personnes", F: "Construction", G: "Restauration, hôtellerie, loisirs", N: "Transport et logistique", D: "Commerce et vente", C: "Banque, assurance, immobilier", I: "Entretien et réparation", H: "Industrie", J: "Santé", A: "Espaces verts, agriculture, animaux", E: "Communication et médias", L: "Spectacle", B: "Artisanat d'art" };
// ---- Concours européens ----
// [fin de la candidature, ce qu'on peut faire, qui, lien]
exports.OUVERTS = [
  { fin: "2027-01-20", t: "Juristes linguistes (grade AD 7), 203 places", d: "Huit langues : espagnol, finnois, irlandais, italien, letton, maltais, portugais, suédois. Il faut des études de droit et trois langues officielles de l'Union, dont l'anglais.", u: S + "apply-lawyer-linguists-legal-revisers-competitions-ad7" }
];
// [mois prévu, métier, niveau]. « mois » sert à retirer la ligne une fois le mois passé.
exports.CALENDRIER = [
  ["2027-02", "Assistants parlementaires administratifs", "Assistant (AST)"],
  ["2027-03", "Juristes, huit domaines en deux concours", "Administrateur (AD 7)"],
  ["2027-04", "Sécurité, défense et affaires internationales", "Administrateur (AD 7)"],
  ["2027-05", "Correcteurs d'épreuves, à Luxembourg, huit langues", "Assistant (AST)"],
  ["2027-06", "Traducteurs : bulgare, allemand, finnois, irlandais, croate, portugais, slovène, suédois", "Administrateur (AD)"],
  ["2027-07", "Juristes linguistes, Parlement, Conseil et Commission", "Administrateur (AD)"],
  ["2027-09", "Gestion financière", "Administrateur (AD)"],
  ["2027-11", "Informatique", "Assistant (AST)"]
];
exports.INSTITUTIONS = [
  ["Commission européenne", "Plusieurs directions, dont Eurostat (les statistiques) et l'Office des publications", U + "institutions-and-bodies-profiles/european-commission_fr"],
  ["Parlement européen", "Le secrétariat général", U + "institutions-and-bodies-profiles/european-parliament_fr"],
  ["Cour de justice de l'Union européenne", "Juristes, traducteurs, interprètes, administration", U + "search-all-eu-institutions-and-bodies/court-justice-european-union-cjeu_fr"],
  ["Cour des comptes européenne", "Contrôle des dépenses de l'Union", "https://www.eca.europa.eu/fr"],
  ["Parquet européen", "Enquêtes sur la fraude au budget de l'Union", "https://www.eppo.europa.eu/fr"],
  ["Banque européenne d'investissement et Fonds européen d'investissement", "Finance, projets, risques. Ils ont leur propre site d'offres, sans concours EPSO", "https://www.eib.org/en/about/careers/index"],
  ["Mécanisme européen de stabilité", "Finance, aide aux États de la zone euro", "https://www.esm.europa.eu/"],
  ["Centre de traduction", "Traduction pour les agences de l'Union", "https://cdt.europa.eu/fr"],
  ["EuroHPC", "Les supercalculateurs européens", "https://eurohpc-ju.europa.eu/index_en"],
  ["Agence d'approvisionnement d'Euratom", "Combustible nucléaire", U + "search-all-eu-institutions-and-bodies/euratom-supply-agency-esa_fr"]
];
exports.CONTRATS = { "Temporary staff": "Agent temporaire", "Contract staff": "Agent contractuel", "Permanent official": "Fonctionnaire", "Seconded national experts": "Expert national détaché", "Call for expression of interest": "Appel à candidatures", "Other contracts": "Autre contrat" };
exports.EMPLOYEURS = { "European Commission": "Commission européenne", "Court of Justice of the European Union (CJEU)": "Cour de justice de l'Union", "European Public Prosecutor's Office (EPPO)": "Parquet européen", "Translation Centre for the Bodies of the European Union (CdT)": "Centre de traduction", "European Parliament": "Parlement européen", "European Court of Auditors (ECA)": "Cour des comptes européenne", "Council of the European Union": "Conseil de l'Union européenne" };
// ---- Selon le diplôme ----
exports.DIPLOMES = [
  ["Sans diplôme", "Salarié de l'État, groupe A : aucune formation demandée", "Agent contractuel, groupe I : scolarité obligatoire"],
  ["Diplôme professionnel (DAP, CAP)", "Groupe C1, ou salarié de l'État, groupe C", "Agent contractuel, groupe I"],
  ["Bac", "Groupe B1", "Agent contractuel, groupes II et III, avec trois ans d'expérience ; concours d'assistant (AST)"],
  ["Bachelor, licence", "Groupe A2", "Agent contractuel, groupe IV ; concours d'administrateur (AD 5)"],
  ["Master", "Groupe A1", "Les mêmes, et les concours de spécialiste (AD 6 et plus) avec de l'expérience"]
];
exports.OU = [
  ["Le JobBoard de l'ADEM", "Les offres déclarées par les employeurs du pays.", A + "demandeurs-demploi/consulter-offres-demploi/adem-jobboard.html"],
  ["Work in Luxembourg", "Seulement les métiers en pénurie, ouvert aux candidats du monde entier.", A + "demandeurs-demploi/consulter-offres-demploi/wil.html"],
  ["GovJobs", "Les postes de l'État et des communes.", G + "postuler/postes-ouverts.html"],
  ["EU Careers", "Toutes les offres des institutions européennes.", "https://eu-careers.europa.eu/jobs_en"],
  ["EURES", "Les offres de 31 pays d'Europe, dont le Luxembourg.", A + "demandeurs-demploi/consulter-offres-demploi/offres-europe.html"],
  ["Les sites privés et la presse", "L'ADEM en donne la liste : généralistes, finance, informatique, santé, étudiants.", A + "demandeurs-demploi/consulter-offres-demploi/consultez-journaux.html"]
];
// STATEC, Le Luxembourg en chiffres 2026 : principaux employeurs au 1er janvier 2026 ; emploi par branche (Lustat E2309).
exports.PATRONS = [["État", "38 912"], ["Groupe Dussmann (nettoyage)", "5 340"], ["CFL (trains)", "5 320"], ["Ville de Luxembourg", "4 666"], ["Amazon", "4 550"], ["Post", "4 480"], ["Cactus (supermarchés)", "4 340"], ["BGL BNP Paribas", "3 880"], ["ArcelorMittal", "3 570"], ["Goodyear", "3 460"], ["PwC", "3 330"], ["Cargolux", "3 310"], ["Université du Luxembourg", "3 080"], ["Crédit Agricole", "3 030"], ["Centre hospitalier de Luxembourg", "3 020"]];
exports.QUESTIONS = ["Comment travailler pour les institutions européennes à Luxembourg ?", "Faut-il être luxembourgeois pour travailler dans la fonction publique ?", "Quels métiers recrutent le plus au Luxembourg ?", "Quel CV faire pour le Luxembourg ?", "Peut-on trouver un travail sans parler français ?", "Mon diplôme étranger est-il reconnu au Luxembourg ?"];
exports.SOURCES = [
  ["EPSO, les concours prévus en 2027", S + "upcoming-selection-procedures"],
  ["EPSO, les concours ouverts", S + "open-competition-permanent-staff"],
  ["EPSO, comment se passe la sélection", S + "selection-process"],
  ["EPSO, conditions pour postuler", S + "selection-procedure/general-and-specific-eligibility-requirements"],
  ["EPSO, agents contractuels, inscription permanente", S + "contract-staff-selection-procedures-always-open-registration"],
  ["EU Careers, les offres d'emploi", "https://eu-careers.europa.eu/jobs_en"],
  ["GovJobs, langues et nationalité", G + "nous-rejoindre/conditions-admission/langues-et-nationalite.html"],
  ["GovJobs, niveaux d'études", G + "nous-rejoindre/conditions-admission/niveaux-etudes-formation.html"],
  ["GovJobs, épreuve d'aptitude générale", G + "nous-rejoindre/epreuve-aptitude-generale/modalites-eag.html"],
  ["Fonction publique, le parcours de recrutement", "https://fonction-publique.public.lu/fr/carriere/recrutement/conditions-acces-procedure-recrutement.html"],
  ["ADEM, chiffres-clés, données publiques", "https://data.public.lu/fr/datasets/chiffres-cles-de-ladem/"],
  ["ADEM, liste 2026 des métiers très en pénurie (PDF)", "https://adem.public.lu/dam-assets/fr/publications/adem/metiers-penurie.pdf"],
  ["STATEC, Le Luxembourg en chiffres 2026 (PDF)", "https://statistiques.public.lu/dam-assets/catalogue-publications/luxembourg-en-chiffres/2026/luxembourg-en-chiffres-2026.pdf"],
  ["Portail du Luxembourg, les institutions européennes", "https://luxembourg.public.lu/fr/societe-et-culture/ouverture-internationale/institutions.html"]
];
