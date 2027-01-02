// Poser une question : une recherche dans les fiches, pas un chatbot. Le site publie
// est statique, seul le mode local y existe.
// Deux modes :
//   - local  : recherche dans la base de connaissances, aucune dependance reseau.
//   - api    : appel au serveur local (server/server.js), qui relaie vers Azure OpenAI.
// Le mode api est detecte automatiquement ; a defaut, le mode local prend le relais.

window.CHAT = (function () {

  var API_BASE = "http://localhost:8787";
  var apiDisponible = null; // null = pas encore teste

  // ---------- Profil progressif ----------

  var CHAMPS = [
    { cle: "situation", question: "Vous venez seul, en couple, ou en famille ?",
      options: ["Seul", "En couple", "En famille"] },
    { cle: "enfants", question: "Combien d'enfants vous accompagnent ?",
      options: ["Aucun", "1", "2", "3 ou plus"] },
    { cle: "statut", question: "Quel sera votre statut au Luxembourg ?",
      options: ["Salarie", "Independant", "Les deux", "Pas encore d'emploi"] },
    { cle: "logement", question: "Vous comptez louer ou acheter ?",
      options: ["Louer", "Acheter", "Pas encore decide"] },
    { cle: "vehicule", question: "Vous amenez un véhicule ?",
      options: ["Oui", "Non"] },
    { cle: "horizon", question: "Où en êtes-vous ?",
      options: ["Je prepare mon depart", "Je viens d'arriver", "Je suis installe"] },
    // D'ou vous venez change ce qui surprend : l'echange du permis, le titre
    // de sejour, et les usages qui different d'un pays voisin a l'autre.
    { cle: "origine", question: "Vous arrivez depuis quel pays ?",
      options: ["France", "Belgique", "Allemagne", "Autre pays de l'UE", "Hors UE"] }
  ];

  // Les valeurs de profil restent sans accent : elles servent d'identifiants
  // (conditions du parcours, profils deja enregistres dans les navigateurs).
  // Cette table ne sert qu'a l'affichage.
  var AFFICHAGE = {
    "Salarie": "Salarié",
    "Independant": "Indépendant",
    "Pas encore decide": "Pas encore décidé",
    "Je prepare mon depart": "Je prépare mon départ",
    "Je suis installe": "Je suis installé"
  };
  function afficher(v) { return AFFICHAGE[v] || v; }

  function profilVide() { return {}; }

  function prochainChamp(profil) {
    for (var i = 0; i < CHAMPS.length; i++) {
      if (profil[CHAMPS[i].cle] === undefined) return CHAMPS[i];
    }
    return null;
  }

  function profilComplet(profil) { return prochainChamp(profil) === null; }

  function decrireProfil(profil) {
    var p = [];
    if (profil.situation) p.push(afficher(profil.situation).toLowerCase());
    if (profil.enfants && profil.enfants !== "Aucun") p.push(profil.enfants + " enfant(s)");
    if (profil.statut) p.push(afficher(profil.statut).toLowerCase());
    if (profil.logement) p.push(afficher(profil.logement).toLowerCase());
    if (profil.vehicule === "Oui") p.push("avec véhicule");
    if (profil.horizon) p.push(afficher(profil.horizon).toLowerCase());
    return p.length ? p.join(", ") : "profil non renseigné";
  }

  // Fiches prioritaires selon le profil.
  function fichesPourProfil(profil) {
    var ids = ["arrivee", "matricule", "luxtrust", "banque"];
    if (profil.logement === "Louer" || profil.logement === "Pas encore decide") ids.push("bail");
    if (profil.logement === "Acheter") { ids.push("achat", "interets", "logement_abordable"); }
    if (profil.enfants && profil.enfants !== "Aucun") { ids.push("ecole", "garde"); }
    if (profil.statut === "Independant" || profil.statut === "Les deux") ids.push("independant");
    if (profil.statut === "Salarie" || profil.statut === "Les deux") { ids.push("impots_classes", "conseil_fiscal", "impatries"); }
    if (profil.vehicule === "Oui") { ids.push("vehicule", "permis"); }
    ids.push("transport", "telecom", "cout_vie");
    var vus = {}, out = [];
    ids.forEach(function (id) {
      if (vus[id]) return; vus[id] = 1;
      var f = window.KB.fiches.filter(function (x) { return x.id === id; })[0];
      if (f) out.push(f);
    });
    return out;
  }

  // ---------- Recherche locale ----------

  function normaliser(s) {
    return String(s || "").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  var VIDES = ["le","la","les","un","une","des","de","du","au","aux","et","ou","a","en","pour",
    "dans","sur","par","avec","est","sont","il","elle","je","tu","nous","vous","ils","que","qui",
    "quoi","comment","quand","combien","dois","doit","puis","peux","peut","mon","ma","mes","mais",
    "ce","cette","ces","son","sa","ses","y","d","l","n","s","faut","etre","avoir"];

  // Coupe un texte a la fin d'une phrase, au plus pres de la longueur cible.
  function resumer(texte, max) {
    var t = String(texte || "").trim();
    if (t.length <= max) return t;
    var coupe = t.slice(0, max);
    var point = coupe.lastIndexOf(". ");
    if (point > max * 0.5) return coupe.slice(0, point + 1);
    return coupe.slice(0, coupe.lastIndexOf(" ")) + "…";
  }

  function mots(s) {
    return normaliser(s).split(" ").filter(function (m) {
      return m.length > 2 && VIDES.indexOf(m) === -1;
    });
  }

  // ---------- Retrouver la bonne page ----------
  // Trois regles, apres cinquante questions reelles dont la moitie tombait a cote :
  // un mot se compare entier, ramene a sa racine (« passeport » n'est pas « port ») ;
  // un mot rare compte plus qu'un mot present partout ; et une question dont les
  // mots importants restent sans echo recoit « je ne sais pas », pas la moins
  // mauvaise fiche.

  // Le mot du visiteur, puis celui du guide. Remplaces des deux cotes : la question
  // et les textes. L'ordre compte, les expressions longues d'abord.
  var PROCHES = [
    [/^.{0,20}(barbier|coiffeur|coiffeuse|estheticienne) (a|en|dans) (mon compte|independant|independante)$/, "comment ouvrir un salon de coiffure ou un institut de beaute"],
    [/^.{0,20}charges (locatives )?(trop |tres )?(elevees|cheres|abusives).{0,15}$/, "mes charges ont beaucoup augmente puis je les contester"],
    [/^(je veux|je voudrais|j aimerais)? ?(faire|suivre|reprendre) (une|des) (formation|formations|etudes en travaillant)$/, "puis je avoir un conge pour suivre une formation"],
    [/^(payer|je dois payer|frontalier)? ?(travail|travailler|je travaille) (le )?(1er mai|un jour ferie).{0,15}$/, "mon patron peut il me faire travailler un jour ferie"],
    [/^.{0,20}ecoles? (en |internationales? |qui parlent? |ou on parle )?(anglais|anglaise|anglophone|internationale)s?.{0,12}$/, "quelle ecole choisir publique europeenne ou privee"],
    [/^(prix|loyer|cout|combien coute)( de location)? (d un|pour un|un) (studio|appartement a louer|petit appartement|studio a louer)$/, "combien paient vraiment les locataires"],
    [/^.{0,25}(pas|plus|trouve|trouver|cherche|liste).{0,15}(place|attente).{0,15}creche.{0,15}$|^.{0,10}creche.{0,15}(pas de place|plus de place|complete?|pleine|liste d attente).{0,10}$|^.{0,35}creche.{0,10}quand.{0,15}$/, "je ne trouve pas de place en creche que faire"],
    [/^.{0,35}frontaliere? .{0,25}(paye|payer|paie) .{0,10}impots?.{0,15}$/, "ou un frontalier paie t il ses impots"],
    [/^.{0,15}enfants? malade.{0,10}(combien|conge|jours).{0,15}$/, "mon enfant est malade puis je rester a la maison"],
    [/^.{0,12}(vais etre|deviens|futur|bientot) (papa|pere).{0,15}$/, "combien de jours de conge de paternite au luxembourg"],
    [/^.{0,20}(refuse|refus|rejete|rejet).{0,12}(titre|carte|permis|demande) de sejour.{0,15}$/, "on me refuse mon titre de sejour que puis je faire"],
    [/^.{0,30}fourriere.{0,20}$/, "ma voiture est a la fourriere comment la recuperer"],
    [/^.{0,15}(perdu|vole|volee) (ma |la )?carte (de |d )?(secu|securite sociale|cns|assurance maladie).{0,10}$/, "j ai perdu ma carte de securite sociale comment en avoir une autre"],
    [/^.{0,20}aides?.{0,15}(gagne peu|petits? salaires?|petits? revenus?|revenus? modestes?|bas salaires?).{0,10}$/, "je gagne peu a quelles aides ai je droit"],
    [/^.{0,25}(pas|plus) (d argent|les moyens|de quoi) .{0,15}(medecins?|me soigner|soigner|docteur|dentiste)$/, "je n ai pas assez d argent pour le medecin qui peut m aider"],
    [/^.{0,10}(chat|chien|chienne|animal) .{0,15}(empoisonne|mange du poison|avale).{0,20}$/, "mon animal est malade la nuit ou le dimanche ou aller"],
    [/^.{0,35}(mal|douleur|douleurs) (a|dans|au) (la )?(poitrine|coeur).{0,20}$|^.{0,40}(bouche|visage).{0,12}travers.{0,15}$|^.{0,20}(fait|fais) un (avc|infarctus).{0,15}$/, "douleur dans la poitrine visage de travers parole confuse que faire"],
    [/^.{0,30}(ne bouge plus|ne respire plus|est inconscient|est inconsciente|ne se reveille pas|ne se reveille plus|perdu connaissance).{0,15}$|^.{0,15}enceinte.{0,10}(saigne|saignements?|perds du sang).{0,15}$|^.{0,30}(entrer chez moi|dans ma maison|forcer ma porte|forcer la porte)$/, "quel numero d urgence appeler"],
    [/^.{0,8}(fils|fille|enfant|bebe) a (pris|avale|mange|bu) .{0,15}(medicaments?|cachets?|pilules?|javel|produit|pile).{0,15}$/, "mon enfant a avale un produit dangereux que faire"],
    [/^(un homme|quelqu un|une personne|on|un type|un inconnu) me (suit|harcele|surveille).{0,20}$/, "quelqu un me suit ou me harcele au telephone ou sur internet que faire"],
    [/^.{0,40}(menace|menacent|chantage).{0,25}(photos?|videos?|nudes?).{0,15}$/, "on me menace de publier des photos intimes que faire"],
    [/^.{0,25}(pris|confisque|rend pas|rend plus) (mon passeport|mes papiers).{0,15}(travail|patron|employeur|chef)$|^.{0,8}patron .{0,15}(passeport|mes papiers|enferme|force a travailler).{0,15}$/, "mon patron garde mon passeport ou me force a travailler qui peut m aider"],
    [/^.{0,15}arretee? par la police.{0,15}$|^(je suis|on m a|la police m a|mon (fils|mari|ami) est) arretee?$|^.{0,20}garde a vue.{0,15}$/, "je suis arrete par la police quels sont mes droits"],
    [/^.{0,15}(clique|ouvert|appuye).{0,12}(lien|sms|mail).{0,20}$|^.{0,15}donne (mes|mon) codes?.{0,20}$/, "j ai clique sur un faux lien ou donne mes codes que faire"],
    [/^.{0,12}(fais|fait|vais etre|suis|ete|va) (expulser|expulse|expulsee|m expulser).{0,20}$|^avis d expulsion.{0,15}$/, "le juge m ordonne de quitter mon logement puis je avoir plus de temps"],
    [/^.{0,12}(plus|pas) (de |d )(courant|electricite|lumiere)( .{0,15})?$/, "une panne de courant qui appeler"],
    [/^.{0,12}(^| )(accro|dependant|dependante|addict)( .{0,25})?$/, "alcool drogue jeux ou trouver de l aide"],
    [/^.{0,8}(ne veux plus vivre|n en peux plus|veux en finir|envie d en finir|pense au suicide|pensees suicidaires)( .{0,15})?$|^.{0,6}(fils|fille|enfant|ado) (se fait du mal|se scarifie|parle de suicide|veut mourir)$/, "je ne vais pas bien a qui parler tout de suite"],
    [/^.{0,8}(enfant|enfants|fils|fille|bebe) (est|sont|se fait) (battue?s?|frappee?s?|battre|frapper|maltraitee?s?)( .{0,30})?$|^.{0,15}violee?$/, "je subis des violences a la maison qui appeler"],
    [/^.{0,8}(mon|ma|mes) (mari|femme|copain|copine|conjoint|conjointe|compagnon|compagne|ex|pere|mere|parents|beau pere|belle mere|frere) m?.{0,3}(frappe|frappent|tape|tapent|bat|battent|cogne|gifle|violente).{0,15}$/, "je subis des violences a la maison qui appeler"],
    [/^.{0,25}luxembourg (est il )?(est |un pays )*(dangereux|sur|tranquille).{0,10}$|^.{0,15}quartiers? (surs?|dangereux|tranquilles?).{0,20}$|^.{0,25}(est on|se sent on) en securite.{0,20}$/, "le luxembourg est il dangereux y a t il beaucoup de vols"],
    [/^.{0,20}(deux|2) (jobs|emplois|boulots|travails|salaires) impots?$/, "j ai un deuxieme emploi combien d impot sur ce salaire"],
    [/^.{0,20}(chauffeur|conducteur|travailler|rouler) (uber|bolt|vtc|pour uber|chez uber)$/, "comment devenir chauffeur de taxi"],
    [/^.{0,10}peur de mon (mari|conjoint|copain|ex|compagnon|pere)$|^.{0,10}peur de ma (femme|compagne|copine|mere)$/, "je subis des violences a la maison qui appeler"],
    [/^.{0,20}(attends|attendre|attente).{0,10}(aux |les |des )?urgences.{0,25}$|^urgences attente.{0,15}$/, "quel medecin voir le soir ou le dimanche"],
    [/^.{0,12}a (15|16|17) ans.{0,12}(peut il|peut elle|peut on|a t il le droit de) travailler$/, "quel est le salaire d un job d ete"],
    [/^.{0,12}(nouveau|nouvelle|nouveaux) (au|a|ici).{0,30}(commencer|faire)$|^.{0,10}arriver? au luxembourg par ou commencer$/, "dans quel ordre faire les demarches en arrivant"],
    [/^.{0,20}(enfant|bebe|fils|fille) (est )?malade (la|cette|en pleine) nuit.{0,15}$/, "mon bebe ou mon enfant est malade en pleine nuit ou aller"],
    [/^.{0,10}(enfant|fils|fille|gamin).{0,15}(embete|embeter|insulte|frappe|moque|tape).{0,15} (ecole|lycee|classe).{0,15}$/, "mon enfant est harcele a l ecole que faire"],
    [/^.{0,25}pension (de |du |d )?(france|belgique|allemagne|francaise|belge|allemande).{0,10}impots?.{0,10}$/, "je vis au luxembourg avec une pension francaise belge ou allemande ou payer l impot"],
    [/^.{0,15}(fermer|cloturer|supprimer) mon compte( en banque| bancaire)?$/, "comment fermer mon compte bancaire"],
    [/^.{0,10}voisins? (fait|font) (trop |beaucoup )?(de |du )bruit.{0,25}$/, "mon voisin fait du bruit la nuit que faire"],
    [/^.{0,12}changer de medecin( traitant| referent)?$/, "comment trouver un medecin ou un pediatre"],
    [/^.{0,20}passeport.{0,20}(combien de temps|delai|prix|cout).{0,15}$/, "comment faire un passeport"],
    [/^.{0,20}(proprietaire|proprio|bailleur) (veut|peut|peut il|voudrait) (visiter|entrer|venir).{0,40}$/, "mon proprietaire peut il entrer chez moi sans prevenir"],
    [/^.{0,10}chauffage (est )?(en panne|casse|ne marche (pas|plus)).{0,20}$/, "le chauffage ou une fuite d eau qui paie la reparation"],
    [/^.{0,25}(garder|garde de|suspendre) (mon|le|du) courrier.{0,25}$/, "j ai rate le facteur combien de temps la poste garde t elle ma lettre ou mon colis"],
    [/^.{0,20}mordre par un chien$|^un chien m a mordue?$/, "un chien a mordu quelqu un que faire"],
    [/^.{0,12}(perdu|perdue|oublie) (mes|mon trousseau de|les) cles?.{0,20}$/, "j ai trouve un portefeuille ou un telephone que faire"],
    [/^.{0,10}enfermee? dehors.{0,15}$/, "serrure vitre ou frigo du logement en panne qui paie"],
    [/^.{0,10}carte europeenne (de |d )(sante|assurance maladie|maladie)$/, "suis je couvert si je tombe malade en vacances a l etranger"],
    [/^.{0,20}(recois|touche|percois|ai) (un |des |mes )?loyers? (en|au) (france|belgique|allemagne|portugal|italie|espagne).{0,10}$/, "je loue mon logement de france a quelqu un ou declarer le loyer"],
    [/^.{0,6}travaille au luxembourg et (j |je )?habite en (france|belgique|allemagne) ou.{0,14}impots?$/, "ou un frontalier paie t il ses impots"],
    [/^(je |j )bois (trop|beaucoup)( d alcool)?$/, "alcool drogue jeux ou trouver de l aide"],
    [/^.{0,15}fumer (dans|en|a l interieur).{0,15}(bar|bars|cafe|cafes|terrasse|terrasses|restaurant|restaurants)$/, "ou est il interdit de fumer"],
    [/^.{0,10}(coupure|panne) (d electricite|de courant|d electricite chez moi)$/, "une panne de courant qui appeler"],
    [/^.{0,6}(voisin|voisine|voisins) (crie|crient|hurle|hurlent).{0,20}$/, "mon voisin fait du bruit la nuit que faire"],
    [/^.{0,6}(employeur|patron|entreprise) (me |m )?(propose|offre|donne) une voiture.{0,15}$/, "comment est imposee une voiture de societe"],
    [/^.{0,6}(medecin|docteur|generaliste) est (en vacances|absent|ferme|en conge).{0,15}$/, "quel medecin voir le soir ou le dimanche"],
    [/^.{0,10}(recois|recu) de l argent de (mes|ma|mon) (parents|mere|pere|famille).{0,25}$/, "puis je donner de l argent a mon enfant sans passer chez le notaire"],
    [/^.{0,4}(suis |ete )?licencie.{0,8}combien de temps.{0,10}chomage.{0,10}$/, "combien de temps dure le chomage"],
    [/^.{0,6}contrat (de travail )?(n est |est )?pas (encore )?signe.{0,15}$/, "je travaille sans contrat ecrit est ce que j ai des droits"],
    [/^.{0,8}(tombe|tombee) malade$/, "je suis malade et je ne peux pas aller travailler que faire"],
    [/^.{0,20}independant (a cote|en plus).{0,25}(travail|emploi|salaire|boulot).{0,5}$/, "peut on exercer une activite independante en plus d un emploi salarie"],
    [/^(mon|ma|mes) (mari|femme|conjoint|conjointe|pere|mere|parent) (est|vient de) (mort|morte|mourir|decede|decedee).{0,10}que (faire|faut il faire).{0,15}$/, "un proche est decede que faut il faire"],
    [/^.{0,25}(tombe|tombee|glisse|glissee|chute).{0,15}(verglas|trottoir|neige).{0,15}$/, "qui doit enlever la neige du trottoir"],
    [/^.{0,8}(patron|chef|employeur|boss).{0,20}teletravail.{0,10}$/, "mon employeur peut il refuser le teletravail"],
    [/^.{0,10}(enfant|bebe|fils|fille).{0,15}fievre.{0,30}(creche|ecole).{0,15}$/, "mon enfant est malade puis je rester a la maison"],
    [/^.{0,25}contrat (d |en )?interim.{0,10}$/, "je travaille en interim quels sont mes droits"],
    [/^.{0,4}travaille le soir.{0,20}prime.{0,10}$/, "le travail de nuit est il paye plus cher"],
    [/^(j |je )?attends un (bebe|enfant).{0,15}cdd.{0,10}$/, "je suis enceinte et en cdd que se passe t il"],
    [/^.{0,6}passeport( luxembourgeois)? (est |a )?(perime|expire).{0,10}$/, "comment faire un passeport"],
    [/^.{0,12}facture d ?eau.{0,25}(enorme|elevee|trop|explose|double).{0,15}$/, "ma facture d eau est trop elevee que faire"],
    [/^.{0,10}diplome etranger.{0,40}$/, "mon diplome etranger est il reconnu au luxembourg"],
    [/^.{0,35}(un|de) garants?\b.{0,15}$/, "je n ai pas l argent pour la garantie locative que faire"],
    [/^.{0,15}rendre (l |mon |un )?(appartement|logement|maison).{0,10}(nettoyer|menage|propre).{0,10}$/, "dois je repeindre l appartement avant de partir"],
    [/^.{0,25}touch\w*( je)? (ma |la |une )?(retraite|pension).{0,70}(france|belgique|allemagne|pays).{0,30}$/, "j ai travaille dans plusieurs pays qui paie ma pension"],
    [/^.{0,6}arrive.{0,25}par quoi.{0,20}commenc.{0,6}$/, "dans quel ordre faire les demarches en arrivant"],
    [/^(?=.*\b(deduire|deductible|deductibles|reduisent ils mes impots|reduit il mes impots)\b).{0,25}\b(frais kilometriques|essence|frais de creche|creche|frais de deplacement)\b.{0,30}$/, "qu est ce qui se deduit des impots"],
    [/^combien (d impots?|vais je payer d impots?|je vais payer d impots?)( vais je| dois je| je vais| sur mon salaire)?( payer)?( sur mon salaire)?$/, "pourquoi mon salaire net est il plus bas que le brut"],
    [/(lettre recommandee|recommande|colis).{0,20}(pas|non|jamais) (recuperee?|retiree?|reclamee?|alle chercher)/, "j ai rate le facteur combien de temps la poste garde t elle ma lettre ou mon colis"],
    [/^(comment|ou) (m inscrire|me declarer|s inscrire|se declarer|m enregistrer|faire ma declaration d arrivee) (a|aupres de) (la|ma) commune$/, "dans quel delai faut il se declarer a la commune"],
    [/^(quels|quel) (papiers|documents|pieces|papier|document).{0,25}(m inscrire|me declarer|s inscrire|inscription|declaration d arrivee).{0,12}commune/, "quels papiers apporter pour se declarer a la commune"],
    [/^(comment|ou) (trouver|chercher|louer) (un |mon premier )(logement|appartement|studio)( au| a| au luxembourg| a luxembourg)?$/, "comment se cherche un logement au luxembourg"],
    [/^(frontalier |ancien frontalier |je suis frontalier )?(comment|ou) (obtenir|demander|toucher|avoir) (ma|une|la) (pension|retraite)( luxembourgeoise| de vieillesse| du luxembourg)?$/, "je pars bientot a la retraite quelles demarches faire"],
    [/^comment (bien )?(preparer|anticiper) (ma|sa|notre|la) (retraite|pension)$/, "je pars bientot a la retraite quelles demarches faire"],
    [/(je vis|j habite|je reside|je suis) (ici|au luxembourg|au pays|la) depuis (20|vingt|25|30|trente|plus de 20|plus de vingt) ans.{0,40}(luxembourgeois|nationalite)/, "peut on devenir luxembourgeois sans reussir l examen de langue"],
    [/(travailler|me mettre|m installer|une activite) (comme |en |a mon compte|d )?(independant|freelance|auto entrepreneur)?.{0,12}(a cote de|en plus de|en parallele de|en gardant) (mon|un) (emploi|travail|cdi|salaire|poste)/, "peut on exercer une activite independante en plus d un emploi salarie"],
    [/^(je suis|nous sommes|on est) (surendette|surendettee|surendettes|crible de dettes|criblee de dettes)/, "j ai trop de dettes existe t il une procedure"],
    [/^(comment |ou |faut il |dois je )?(inscrire|declarer|assurer|affilier|ajouter) (mon|notre|un) (bebe|nouveau ne|enfant qui vient de naitre) (a|aupres de|sur) (la cns|la caisse de maladie|ma carte cns|mon assurance maladie)/, "mon bebe vient de naitre quelles demarches"],
    [/^(qui (me )?paie|suis je (encore )?paye|qui paie mon salaire).{0,25}malad.{0,25}(plus de|depuis|pendant) (\d+|deux|trois|quatre|six|plusieurs) (mois|semaines)/, "combien suis je paye quand je suis en arret maladie"],
    [/^(?!.*dividende).{0,20}(mes |les |des )?(actions|cryptomonnaies?|cryptos?|bitcoins?|etf)\b.{0,35}(impose|imposes|imposees|imposition|impots?|taxe|taxes|taxees)\b.{0,25}$/, "mes gains en crypto ou en bourse sont ils imposes"],
    [/^.{0,25}imposition des (actions|cryptomonnaies?|cryptos?|plus values).{0,10}$/, "mes gains en crypto ou en bourse sont ils imposes"],
    [/^(quand|jusqu a quand|avant quand) (dois je|faut il|doit on|puis je) (rendre|remettre|envoyer|deposer|faire|remplir) (ma|sa|la|une) declaration( d impots?| fiscale)?$/, "quelle est la date limite pour la declaration d impot"],
    [/^.{0,30}(rends|rendre|remets|envoie|depose|deposer) (ma|sa|la) declaration( d impots?| fiscale)? en retard.{0,6}$/, "quelle est la date limite pour la declaration d impot"],
    [/^.{0,20}(ne peux pas|n arrive pas a|ne peux plus|impossible de) payer (mon|mes|l|les) ?impots?.{0,10}$/, "je ne peux pas payer mes impots d un coup que faire"],
    [/^(comment|ou) (trouver|chercher) (un |du )(emploi|job|boulot|travail)( au| a| au luxembourg| a luxembourg)?( depuis (l etranger|mon pays|la france|la belgique|le portugal|l italie|l espagne))?$/, "comment trouver un travail au luxembourg"],
    [/^je (viens d arriver|suis nouveau|suis nouvelle)( au luxembourg| ici)? (?=(comment|ou|puis je|peut on|faut il) )/, ""],
    [/^.{0,25}(venir|aller) (vivre|habiter|m installer) au luxembourg sans (emploi|travail|contrat)( de travail)?.{0,6}$/, "citoyen de l union europeenne puis je m installer au luxembourg sans emploi"],
    [/^.{0,8}frontalier.{0,25}(inscrire|mettre) (mon|ma|mes) (enfants?|fils|fille|bebe) (dans une|en|a la) creche( au luxembourg)?.{0,6}$/, "je suis frontalier ai je droit au cheque service pour la creche"],
    [/^.{0,25}(frais|cout|coute|prix|tarif).{0,15}notaire.{0,45}(achat|acheter|achete|immobilier|maison|appartement|logement).{0,6}$/, "quels frais s ajoutent au prix d achat d un logement"],
    [/^.{0,12}(veux|vais|souhaite|voudrais) (louer|mettre en location) (mon|ma|un|une) (appartement|maison|logement|studio)\b.{0,15}(regle|loyer|combien|plafond).{0,25}$/, "mon loyer est il trop cher selon la loi"],
    [/^.{0,30}travailler (tout )?(en etant |quand on est |si je suis |pendant )?(a |en )?(la |ma )?(retraite|pensionne)e?.{0,6}$/, "puis je travailler en touchant ma pension"],
    [/^.{0,10}(fils|fille|enfant|ado|adolescente?).{0,25}(veut|voudrait|souhaite|aimerait) (faire|commencer|suivre) un apprentissage.{0,25}$/, "comment faire un apprentissage au luxembourg"],
    [/^.{0,10}(fils|fille|enfant|ado|adolescente?).{0,12}ne veut plus (aller|retourner) (a l ecole|au lycee|en cours).{0,15}$/, "mon ado peut il quitter l ecole a 16 ans"],
    [/^.{0,25}\b(m abonner|abonnement|souscrire|ouvrir|avoir|mettre)\b.{0,25}\b(electricite|courant|compteur( electrique)?|contrat d electricite)\b.{0,30}$/, "que faire avec le compteur d electricite quand on demenage"],
    [/^.{0,25}\b(frontaliere?|non resident|non residente)\b.{0,30}\b(declaration d impots?|modele 100|declarer mes revenus au luxembourg)\b(?!.{0,15}\ben france\b).{0,25}$/, "frontalier ou non resident la declaration d impot au luxembourg est elle obligatoire"],
    [/^.{0,6}comment (faire|remplir|envoyer) (ma|la|une|sa) declaration d impots?.{0,12}$/, "comment remplir et envoyer ma declaration d impot"],
    [/^.{0,25}\bfrontalier\b.{0,15}\bou\b.{0,15}\b(impose|imposable|paie|payer|paye)\b.{0,25}$/, "ou un frontalier paie t il ses impots"],
    [/^.{0,25}\bfrontalier\b.{0,30}\bbourse\b.{0,30}$/, "mon enfant a t il droit a la bourse luxembourgeoise si je suis frontalier"],
    [/^.{0,25}\bfrontalier\b.{0,30}\b(retraite|pension)\b.{0,10}$/, "j ai travaille dans plusieurs pays qui paie ma pension"],
    [/^.{0,25}\bfrontalier\b.{0,30}\bnationalite\b.{0,20}$/, "combien de temps faut il pour obtenir la nationalite"],
    [/^.{0,25}\b(cambriolage|cambriole|cambriolee|cambrioles)\b.{0,25}$/, "on a cambriole mon logement que faire"],
    [/^.{0,25}\b(garder|occuper)\b.{0,15}\b(enfant|enfants|fils|fille)\b.{0,12}\bpendant les vacances\b.{0,15}$/, "ou trouver une colonie de vacances pour mon enfant"],
    [/^.{0,25}\b(dentiste)\b.{0,20}\brembourse[es]?\b.{0,6}$/, "les soins chez le dentiste sont ils rembourses"],
    [/^.{0,12}\b(comment|ou)\b.{0,25}\b(rembourser|remboursement)\b.{0,10}\b(facture|note|honoraires|memoire d honoraires)\b.{0,25}$/, "comment envoyer une facture de medecin a la cns pour etre rembourse"],
    [/^.{0,12}\bcomment\b.{0,8}\b(obtenir|avoir|demander)\b.{0,6}\barret (de )?(maladie|travail)\b.{0,6}$/, "faut il un certificat medical pour un seul jour de maladie"],
    [/^.{0,20}\b(faire|donner|etablir|rediger|ecrire) (une )?procuration.{0,4}$/, "un proche peut il faire mes demarches a ma place"],
    [/^.{0,25}\b(les|des|aux) soldes\b(?! de tout compte).{0,25}$/, "quand sont les soldes en 2027"],
    [/^.{0,25}\b(perds|perdu|perdre)\b.{0,6}\b(mon|son) (emploi|travail|boulot|job)\b( a \d\d ans)?.{0,15}$/, "je viens d etre licencie que faire en premier"],
    [/^.{0,8}combien de jours de conges?( payes?)?( ai je| a t on| par an| ai je par an| a t on par an| ai je droit)?.{0,6}$/, "combien de jours de conge donne la loi"],
    [/^.{0,6}(mon|ma) (conjoint|conjointe|mari|femme|epouse|partenaire) (peut|pourra) (il|elle|t il|t elle) travailler.{0,20}$/, "mon conjoint peut il travailler avec un titre de sejour membre de famille"],
    [/^.{0,25}\b(besoin|obligatoire|oblige|faut il)\b.{0,20}\bassurance habitation\b.{0,25}$|^.{0,10}\bassurance habitation\b.{0,12}\b(obligatoire|necessaire)\b.{0,6}$/, "a quel moment souscrire l assurance habitation"],
    [/^.{0,12}\b(avoir|installer|prendre|obtenir)\b.{0,6}\binternet\b.{0,6}\b(a la maison|chez moi|dans mon logement|dans mon appartement)\b.{0,6}$/, "combien de temps pour avoir internet"],
    [/^.{0,10}\bquand\b.{0,20}\b(recevoir|recevrai|recois|arrive)\b.{0,12}\b(carte|fiche)( de retenue)? d impots?\b.{0,6}$/, "comment obtient on sa fiche de retenue d impot"],
    [/^.{0,12}\b(dois je|faut il|suis je oblige)\b.{0,12}\bdeclaration d impots?\b.{0,8}\b(premiere annee|des la premiere annee|en arrivant|quand on arrive)\b.{0,6}$/, "suis je oblige de faire une declaration d impot au luxembourg"],
    [/^.{0,12}\bpermis\b.{0,12}\b(non europeen|pas europeen|hors union|hors ue|extra europeen)\b.{0,25}$/, "mon permis vient d un pays hors d europe est il valable"],
    [/^.{0,12}\bdeclarer (son|mon) depart\b.{0,30}$|^.{0,25}\bquitte (le pays|le luxembourg)\b.{0,12}\bdeclarer\b.{0,20}$/, "je pars vivre dans un autre pays que faire avant de quitter le luxembourg"],
    [/^.{0,6}(quelle est|combien (de temps )?dure|c est quoi)( la)? (duree de la )?periode d essai.{0,6}$/, "quelle est la duree de la periode d essai au luxembourg"],
    [/^.{0,20}\b(employeur|patron|chef|boss)\b.{0,6}\bne me paie (pas|plus)\b.{0,15}$/, "mon salaire n est pas arrive ou est paye en retard que faire"],
    [/^.{0,15}\bdeduire\b.{0,15}\b(frais de garde|creche|nounou|femme de menage|aide menagere)\b.{0,20}$/, "qu est ce qui se deduit des impots"],
    [/^.{0,12}comment (demissionner|donner ma demission|poser ma demission).{0,6}$/, "je veux changer de travail comment demissionner"],
    [/^.{0,20}\benceinte\b.{0,25}\b(prevenir|dire|annoncer|informer)\b.{0,25}\b(employeur|patron|chef|travail)\b.{0,10}$/, "je suis enceinte que dois je faire"],
    [/^.{0,20}\b(recuperer|rendre|rend pas|restituer)\b.{0,12}\b(depot de garantie|caution|garantie locative)\b.{0,20}$/, "le proprietaire ne me rend pas ma garantie locative que faire"],
    [/^.{0,30}\b(garantie des depots|fonds de garantie des depots|fgdl)\b.{0,30}$/, "mon argent est il protege si ma banque fait faillite"],
    [/^.{0,25}\b(conjoint|conjointe|mari|femme|epouse|partenaire)\b.{0,20}\b(couvert|couverte|assure|assuree)\b.{0,20}\b(cns|caisse de maladie|assurance maladie)\b.{0,10}$/, "mon conjoint ne travaille pas a t il l assurance maladie avec moi"],
    [/^.{0,30}\b(medecin|dentiste|specialiste|consulter|consultation)\b.{0,25}\b(pays d origine|a l etranger|dans mon pays|dans un autre pays)\b.{0,25}$/, "puis je me faire operer dans un autre pays et etre rembourse"],
    [/^.{0,25}\btrier\b.{0,12}\b(dechets|poubelles?|ordures)\b.{0,6}$/, "comment fonctionne le tri des dechets"],
    [/^.{0,12}\b(rediger|ecrire)\b.{0,8}\btestament\b.{0,6}$/, "comment faire un testament"],
    [/^.{0,6}(c est quoi|qu est ce qu|comment (marche|fonctionne)).{0,12}\bmaisons? relais\b.{0,6}$/, "qu est ce qu une maison relais et comment y inscrire mon enfant"],
    [/^.{0,10}frontali\w+.{0,30}\b(payer|paie|cotis\w*)\b.{0,20}\bassurance dependance\b.{0,20}$/, "pourquoi mon salaire net est il plus bas que le brut"],
    [/^.{0,10}frontali\w+.{0,30}\bouvrir un compte\b.{0,40}$/, "que faut il pour ouvrir un compte bancaire"],
    [/^.{0,10}frontali\w+.{0,30}\bcheques?[ -]repas\b.{0,30}$/, "combien vaut un cheque repas"],
    [/^.{0,10}frontali\w+.{0,30}\bconge (de )?maternite\b.{0,30}$/, "combien dure le conge de maternite"],
    [/^.{0,40}\bcontrole technique\b.{0,15}\b(quand|quelle date|tous les combien|a quelle frequence)\b.{0,10}$/, "tous les combien faut il passer le controle technique"],
    [/^.{0,40}\b(changer|garder|refaire|nouvelle)\b.{0,25}\bassurance (voiture|auto|automobile)\b.{0,25}\b(en arrivant|a l arrivee|en m installant|au luxembourg)\b.{0,20}$/, "dans quel delai immatriculer un vehicule qu on amene avec soi"],
    [/^(?!.*\bcarte\b).{0,40}\b(comment|droit|demander|fonctionne|marche)\b.{0,30}\binvalidite\b.{0,20}$/, "comment obtenir une pension d invalidite"],
    [/^.{0,10}\b(peux|peut|pourrai) plus (jamais )?travailler\b.{0,40}\b(sante|malad\w*|dos|accident)\b.{0,40}$/, "comment obtenir une pension d invalidite"],
    [/^.{0,40}\b(perd\w*|vol\w*)\b.{0,20}\b(carte d identite|passeport)\b.{0,30}$/, "j ai perdu mon portefeuille ou mes papiers que faire"],
    [/^.{0,40}\b(conduire|rouler|circuler|garder)\b.{0,30}\bplaques? (d immatriculation )?(francaises?|belges?|allemandes?|etrangeres?|portugaises?|italiennes?|espagnoles?|d origine)\b.{0,40}$/, "dans quel delai immatriculer un vehicule qu on amene avec soi"],
    [/^.{0,50}\b(creche|garderie|maison relais)\b.{0,40}\b(j habite|on habite|nous habitons|je vis|en habitant) en (france|belgique|allemagne)\b.{0,20}$/, "je suis frontalier ai je droit au cheque service pour la creche"],
    [/^(?!.*\b(mariee?|conjointe?|epoux|epouse|mari|femme|copain|copine|partenaire|famille|mere|pere|enfants?|titre de sejour)\b).{0,50}\b(francaise?|belge|allemande?|portugaise?|italien(ne)?|espagnole?|neerlandaise?|polonaise?|roumaine?|europeen(ne)?|citoyen(ne)? de l union)\b.{0,40}\b(visa|permis de travail|autorisation de travail)\b.{0,20}$/, "je suis citoyen de l union europeenne ai je besoin d une autorisation pour venir travailler"],
    [/^(?!.*\b(mariee?|conjointe?|epoux|epouse|mari|femme|copain|copine|partenaire|famille|mere|pere|enfants?|titre de sejour)\b).{0,30}\b(visa|permis de travail|autorisation de travail)\b.{0,40}\b(francaise?|belge|allemande?|portugaise?|italien(ne)?|espagnole?|neerlandaise?|polonaise?|roumaine?|europeen(ne)?|citoyen(ne)? de l union)\b.{0,20}$/, "je suis citoyen de l union europeenne ai je besoin d une autorisation pour venir travailler"],
    [/^.{0,20}(vacances|voyage|partir|voyager).{0,25}(arret|conge) (de )?maladie.{0,15}$/, "ai je le droit de sortir ou de partir a l etranger pendant un arret maladie"],
    [/^.{0,15}vendre (ma|sa|une) voiture (en|a l) ?(france|belgique|allemagne|etranger).{0,10}$/, "comment vendre ma voiture au luxembourg"],
    [/^(mon |ma )?(enfant|bebe|fils|fille) (est )?malade.{0,30}$/, "mon enfant est malade puis je rester a la maison"],
    [/^(travailler|je travaille|dois je travailler) (le )?(1er|premier|1) (janvier|mai|novembre).{0,20}$/, "mon patron peut il me faire travailler un jour ferie"],
    [/^.{0,20}(combien de temps|quel delai|delai).{0,20}passeport.{0,15}$/, "comment faire un passeport"],
    [/^(je (veux|voudrais) |comment )?changer (de |mon )(nom|prenom)( de famille)?$/, "peut on changer de nom ou de prenom"],
    [/^.{0,15}(deneiger|deblayer|enlever la neige).{0,30}$/, "qui doit enlever la neige du trottoir"],
    [/^(?:mon |ma |notre )?(?:bebe|enfant|fille|fils).{0,20}premature.{0,30}$/, "combien dure le conge de maternite"],
    [/^organiser une fete dans (?:la|ma) rue$/, "comment organiser une fete dans ma rue"],
    [/^(mes |les |mon |un )?dons? .{0,15}(deductibles?|deduire|impots?)$/, "un don a une association reduit il mes impots"],
    [/^(j ai )?(recu|eu|pris) (une|un) (amende|pv|contravention)$/, "comment payer une amende de radar"],
    [/^.{0,25}refaire (ma|la) (fiche|carte) d impots?.{0,20}$/, "comment obtient on sa fiche de retenue d impot"],
    [/^.{0,25}job (etudiant|d ete|de vacances) (a )?1\d ans$/, "quel est le salaire d un job d ete"],
    [/^(je |ma femme |mon mari )(gagne|touche) plus que (ma femme|mon mari|moi|mon conjoint).{0,20}classe.{0,15}$/, "quelle difference entre classe 1 et classe 2"],
    [/^mes impots .{0,15}pas (encore )?(calcules|faits|arrives).{0,15}$/, "quand vais je recevoir mon remboursement d impot"],
    [/^.{0,35}dimanche.{0,12}combien.{0,15}$/, "combien suis je paye si je travaille le dimanche"],
    [/^.{0,25}reprendre le travail apres (\d+|plusieurs|des|dix|cinq) ans.{0,25}$/, "comment trouver un travail"],
    [/^(mon )?(contrat|contrat de travail) (est )?en (anglais|allemand|francais).{0,30}$/, "dans quelle langue doit etre mon contrat de travail"],
    [/^.{0,25}\bavenant\b.{0,30}$/, "mon employeur peut il me changer de lieu de travail ou baisser mon salaire"],
    [/^.{0,25}(coupure|panne) (de|du) (courant|lumiere).{0,25}$/, "une panne de courant qui appeler"],
    [/^(mon )?salaire (de )?janvier .{0,25}(plus bas|moins|baisse).{0,20}$/, "pourquoi mon salaire net est il plus bas que le brut"],
    [/^(je veux |je voudrais )?changer de (boulot|travail|job) en 20\d\d$/, "comment trouver un travail"],
    [/^.{0,15}ferie.{0,6} (le )?\d{1,2}(er)? \w+( 20\d\d)?$/, "quels sont les jours feries au luxembourg"],
    [/^(quand|a quelle date|quel jour).{0,20}(recoi|verse|vers\w+|paye|pay\w+|tombe).{0,25}allocations?( familiales?)?.{0,15}$/, "quel jour les allocations familiales sont elles versees"],
    [/^.{0,20}(acheter ou louer|louer ou acheter).{0,20}$/, "acheter un logement"],
    [/^(une |des |quelles? )?aides? .{0,12}(petits|bas|faibles) (revenus|salaires)( 2027)?$/, "comment demander le complement de vie chere"],
    [/^(je veux |puis je |comment )?donner (ma|notre) maison a (mes|nos|mon|ma) (enfants?|fils|fille)$/, "combien coute une donation de sa maison a ses enfants"],
    [/^(j ai )?(deux|2|plusieurs) (employeurs|patrons|salaires) .{0,20}impots?$/, "j ai un deuxieme emploi combien d impot sur ce salaire"],
    [/^harcelement (au|dans mon|dans le) (bureau|travail|boulot|service)$/, "je subis un harcelement au travail que faire"],
    [/^augmenter ma (pension|retraite)$/, "puis je racheter des annees de retraite"],
    [/^travailler apres (la retraite|6\d ans)$/, "puis je travailler en touchant ma pension"],
    [/^louer (un appartement |un logement )?sans cdi$/, "comment se cherche un logement au luxembourg"],
    [/^(l )?(eau chaude|chaudiere|chauffage) (coupee?|en panne|ne marche plus)$/, "le proprietaire refuse de faire des reparations que faire"],
    [/^(renegocier mon (credit|pret)( immobilier)?|je veux changer de banque pour mon (credit|pret)( immobilier)?)$/, "puis je rembourser mon pret immobilier plus tot"],
    [/^(s occuper d un|conge pour( aider)?( un| mon| ma)?|aider (un|mon|ma)) (parent|pere|mere|proche)( age| agee)? malade( conge)?$/, "mon pere ou ma mere est malade puis je prendre un conge pour l aider"],
    [/^certificat de composition (de )?(menage|familiale)$/, "comment obtenir un certificat de residence sans aller a la commune"],
    [/^((je veux |comment )?(louer|mettre) mon (appartement|logement)( en location)?|je veux louer ma maison)( comment faire)?$/, "je veux louer mon appartement quelles sont mes obligations"],
    [/^frontalier (belge|francais|allemand) (perte d emploi|licencie|chomage)$/, "je suis frontalier et je viens d etre licencie au luxembourg qui me verse le chomage"],
    [/^burn ?out arret .{0,30}$/, "combien de temps puis je rester en arret maladie"],
    [/^mon (patron|chef|employeur) (veut|exige) que je (vienne|travaille) le dimanche$/, "puis je refuser de travailler le dimanche"],
    [/^(mon mari|ma femme|mon conjoint|ma conjointe|mon copain|ma copine) (a trouve|va|commence) .{2,40} et moi( .{0,20})?$/, "mon conjoint a trouve un travail au luxembourg et moi"],
    [/^(la )?(vignette|taxe) (de |pour )?(la |ma )?(voiture|auto) .{0,15}$/, "combien coute la taxe auto chaque annee"],
    [/^mon trajet (domicile travail|au travail) .{0,12}deductible$/, "qu est ce qui se deduit des impots"],
    [/^(on |je |nous )?(vient|viens|venons) d arriver( .{0,20})?( par ou commencer)?$/, "dans quel ordre faire les demarches en arrivant"],
    [/^(se |me )?faire operer combien .{0,20}$/, "combien coute un sejour a l hopital"],
    [/^(quelle )?aides? (quand|si) (on|je) (ne )?gagne (pas|peu)( assez)?$/, "qu est ce que le revis et qui y a droit"],
    [/^j habite .{2,25} (et )?je travaille .{4,25} ou (je |dois je )?paie(r)? (mes|les) impots$/, "ou un frontalier paie t il ses impots"],
    [/^(quelle )?assurance (auto|voiture) (chez )?(foyer|lalux|baloise|axa)( .{0,30})?$/, "au tiers ou tous risques que choisir pour ma voiture"],
    [/^(peut on |on peut |mon patron peut il )?(me )?changer mes horaires\b.{0,30}$/, "mon employeur peut il changer mes horaires sans mon accord"],
    [/^(ma )?fiche de (paie|paye|salaire) je (ne )?comprends (pas|rien)$/, "que doit contenir ma fiche de paie"],
    [/^(je veux |puis je )?sous louer( .{0,30})?$/, "puis je sous louer mon logement ou une chambre"],
    [/^le syndic me (reclame|demande) .{0,20}$/, "comment sont partagees les charges de copropriete"],
    [/^combien de jours de conges? par an$/, "combien de jours de conge donne la loi"],
    [/^j ai (trop )?bu et j ai conduit$/, "combien d alcool peut on boire avant de conduire"],
    [/^(mon fils|ma fille|mon enfant|mon ado) veut (arreter|quitter) l ecole$/, "a quel age l ecole est elle obligatoire"],
    [/^changer (de |d )(fournisseur|operateur|abonnement) (d )?internet$/, "comment resilier mon contrat internet ou de telephone"],
    [/^(retraite|pension|partir) (anticipee )?(a )?5[789] ans$/, "a quel age peut on partir a la retraite"],
    [/^(validation|reconnaissance|equivalence|valider|faire reconnaitre) (de |du )?(mon |un )?diplome( etranger)?$/, "mon diplome etranger est il reconnu"],
    [/^harcelement (scolaire|a l ecole)$/, "mon enfant est harcele a l ecole"],
    [/^(mes parents sont|mon pere est|ma mere est|mon mari est|ma femme est) (morte?s?|decedee?s?) que faire$/, "un proche est decede que faut il faire"],
    [/^(pacs|partenariat) (avantages? )?impots?$/, "on vient de se pacser est ce qu on passe tout de suite en classe 2"],
    [/^je (pars|quitte|veux partir) avant la fin (du|de mon) bail$/, "puis je partir avant la fin de mon bail"],
    [/^(animaux|animal|chiens?|chats?) (interdits?|autorises?) (dans|par) (le |mon )?(bail|appartement|contrat)$/, "mon proprietaire peut il interdire un animal"],
    [/^stationnement (residents?|residentiel|riverains?)$/, "ou garer ma voiture pres de chez moi"],
    [/^medecin sans (rendez vous|rdv)$/, "quel medecin voir le soir ou le dimanche"],
    [/^(plus d )?eau chaude( en panne)?$/, "le chauffage ou une fuite d eau qui paie la reparation"],
    [/^(le |un )?notaire (coute combien|combien ca coute|prix)$/, "quels frais s ajoutent au prix d achat d un logement"],
    [/^(j ai besoin d un|il me faut un|quel|faut il un) visa (pour|de) travail(ler)?( au( luxembourg)?)?$/, "je ne suis pas europeen comment obtenir un titre de sejour"],
    [/^je suis (marocaine?|tunisienne?|tunisien|algerienne?|algerien|senegalaise?|camerounaise?|bresilienne?|bresilien|indienne?|indien|turque?|turc) (et )?j ai (trouve )?un (travail|emploi|contrat|job).{0,20}$/, "je ne suis pas europeen comment obtenir un titre de sejour"],
    [/^la cns ne m a (toujours )?(pas|rien) (encore )?rembourse$/, "combien de temps la cns met elle a me rembourser"],
    [/^(mon |le )?permis( de conduire)? (expire|arrive a expiration|se termine|n est plus valable)( bientot| en \d{4})?$/, "mon permis est perime comment le renouveler"],
    [/^(devenir|etre|me mettre) independant (a cote|en plus) (de |d )(mon |un )?(travail|emploi|job)$/, "activite independante en plus d un emploi salarie"],
    [/^(mon )?controle technique (est )?(perime|depasse|expire)( amende)?$/, "tous les combien faut il passer le controle technique"],
    [/^(mon|ma) (fils|fille|enfant) est (autiste|handicapee?)$/, "mon enfant a un handicap quelle aide financiere"],
    [/^(ma |mon )?(mere|pere|mari|femme|grand mere|grand pere|maman|papa) (perd la (memoire|tete)|a (alzheimer|la maladie d alzheimer)|oublie tout)$/, "ma mere ou mon pere perd la memoire"],
    [/^(les )?aboiements?\b.*|^(le )?chien (du|de mon|de ma|des) (voisine?s?|voisins) aboie.*/, "mon voisin fait du bruit la nuit"],
    [/^.{0,60}\brecuperer (mes|ses|les) cotisations?\b.{0,40}$|^remboursement (de |des )?(mes )?cotisations.{0,30}$/, "recuperer mes cotisations de retraite avant 65 ans"],
    [/^(transferer|toucher|recevoir|verser) (ma|sa) (pension|retraite) (a l |vers l )etranger$/, "toucher ma pension luxembourgeoise a l etranger"],
    [/^mon enfant (a un handicap|est handicape|est autiste) quelle ecole$|^(quelle )?ecole (pour|d) (un |une |les )?(enfants? |eleves? )?(autistes?|handicapee?s?|dyslexiques?|hyperactifs?)$/, "mon enfant est handicape ou autiste dans quelle ecole ira t il"],
    [/^je (suis nouve(au|lle)|viens d arriver|debarque)( au| au luxembourg| ici| dans le pays)?$/, "dans quel ordre faire les demarches en arrivant"],
    [/^ou (habiter|vivre|se loger|louer|acheter) (avec un |pour un |a )?(petit budget|pas cher|moins cher)\b.*$/, "dans quelles communes le logement est il moins cher"],
    [/^(quelle|meilleure|une bonne) commune (pour|avec) (une |les |des |ma )?(famille|enfant)s?$/, "sur quels criteres choisir sa commune"],
    // Un entretien pour être engagé, ou un rendez-vous à l'ADEM : rien à voir avec un licenciement.
    [/^.{0,30}\bentretien d embauche$/, "quel cv faire"],
    [/^(l )?adem (me |m a )convoque.{0,40}$|^convocation.{0,20}\badem$/, "rendez vous adem obligations"],
    [/^.{0,20}\bconvo(cation|quee?)\b.{0,20}\b(entretien|rh|patron|employeur|direction)$|^.{0,12}\b(patron|employeur|rh|chef) (me |m a )convoquee?\b.{0,40}$/, "je suis convoque a un entretien prealable"],
    [/\bacomptes? (d |sur l |sur les )?impots?\b/g, "avances impot demandent"],
    [/\bbus (de l ecole|du lycee)\b/g, "bus scolaire"],
    [/\baccrochage\b/g, "accident de voiture"],
    [/\b(fait mal|blessee?|tombee?|accident) (en allant|en venant|sur le chemin|en rentrant)\b.*/g, "accident du travail ou de trajet"],
    [/\b(ma |mon )?(voiture|auto) (ne |n )?(demarre|marche|roule) (plus|pas)\b/g, "voiture en panne"],
    [/\b(test|examen) de (langue )?luxembourgeois\b/g, "reussir l examen de langue sproochentest"],
    [/\bnom de famille des deux parents\b|\bprenom du bebe nom\b/g, "quel nom de famille donner a notre bebe"],
    [/\bdeclarer la naissance\b.*/g, "mon enfant nait au luxembourg ou et quand le declarer"],
    [/\bma copine (americaine|bresilienne|marocaine|anglaise|indienne|turque|russe|chinoise|canadienne)\b|\bmon copain (americain|bresilien|marocain|anglais|indien|turc|russe|chinois|canadien)\b/g, "mon partenaire n est pas europeen et nous ne sommes pas maries"],
    [/\b(mari|femme) (me quitte|m a quittee?|veut (me quitter|divorcer))\b/g, "comment divorcer"],
    [/\b(mon|ma|mes) locataires? (ne |n )?(paie|paient|a|ont|refuse|doit|est)\b.*\b(retard|loyers?|pas|plus|paye|payer)\b.*/g, "mon locataire ne paie plus que faire"],
    [/\b(amener|emmener|ramener|demenager?|venir|viens|arrive)\b.*\b(mon|mes|un) (chats?|chiens?|animal|animaux)\b.*/g, function (m) { return /hors|maroc|turquie|ukraine|bresil|angleterre|royaume|serbie|bosnie|usa|etats/.test(m) ? "mon chien ou mon chat vient d un pays hors de l union europeenne" : /vacances|bus|train|tram|restaurant/.test(m) ? m : "j arrive d un pays de l union avec mon chien ou mon chat"; }],
    [/^(mon |le )?contrat commence\b.*\bpas (encore )?(de |trouve )(logement|appartement)\b.*/g, "ou se loger les premieres semaines en arrivant"],
    [/^formation (payee|gratuite|financee)\b.*|\bchanger de metier\b.*\bformation\b.*/g, "conge pour suivre une formation"],
    [/\b(mon|ma|notre|mes) (fils|fille|enfants?|petit|petite|gamin|gamine) (a|ont) (casse|cassee?|abime|raye|brise)\b.*/g, "mon enfant a casse quelque chose dois je payer"],
    [/\b(mon |la |le |ma )?(voisin|voisine) (a|m a) (casse|abime|raye|brise|endommage|detruit)\b.*/g, "mon voisin a abime quelque chose chez moi qui paie"],
    [/\brefuse (un|une|l) (emploi|travail|poste|offre)\b.*\b(chomage|adem|indemnites?)\b.*/g, "au chomage refuser un emploi propose par l adem"],
    [/\b(mari|femme|conjointe?) est frontaliere? et moi resident\w*\b.*|\b(mari|femme|conjointe?) ne travaille pas\b.*\b(secu|securite sociale|assurance|assuree?|couverte?|cns)\b.*/g, function (m) { return /classe|impot/.test(m) ? "quand passe t on en classe d impot 2 apres un mariage" : "conjoint ne travaille pas assurance maladie avec moi"; }],
    [/\benfant (doit etre |va etre |est |se fait )(opere|operee|hospitalise|hospitalisee|operer)\b.*/g, "mon enfant est malade puis je rester a la maison"],
    [/\bj arrive (en|le|au) .*\bpar (quoi|ou) (je )?commence[rz]?\b/g, "dans quel ordre faire les demarches en arrivant"],
    [/\b(qui garde|chez qui vont|avec qui restent) (les|mes|nos) enfants\b/g, "garde des enfants separation"],
    [/\bp ?r (gratuits?|prix|tarif|ou)\b|\b(ou sont les )p ?r\b/g, "garer ma voiture sans payer cher parking relais"],
    [/\b(vendre|vends) (ma|une) voiture( a un particulier)?\b/g, "comment vendre ma voiture"],
    [/\b(combien coute|prix) (un |le |chez le )?dentiste\b/g, "soins chez le dentiste rembourses"],
    [/\b(quand|comment) (prevenir|dire a|annoncer a) (mon |ma )?(employeur|patronne?|chef|cheffe)( que)?( je suis)? enceinte\b|\bgrossesse quand prevenir\b.*/g, "je suis enceinte que dois je faire"],
    [/\bnotaire (combien|prix|cout)\b.*|\bfrais de notaire\b/g, "frais s ajoutent au prix d achat honoraires du notaire"],
    [/\b(deuxieme|second|2e|2eme) (emploi|travail|boulot|job|salaire)\b.*\b(impots?|taxe|retien\w*|taux)\b.*|\b(impots?|retien\w*|taux)\b.*\b(deuxieme|second|2e|2eme) (emploi|travail|boulot|job|salaire)\b.*/g, "deuxieme emploi combien impot sur ce salaire"],
    [/\b(allergique|asthmatique|epileptique|diabetique|allergie|asthme|diabete|epilepsie)\b.*\b(ecole|creche|cantine|maison relais|instituteur|institutrice)\b.*/g, "enfant maladie ecole s en occuper pai"],
    [/\b(pere|mere|papa|maman|frere|soeur|fils|fille|mari|femme|grand pere|grand mere) (est |vient de )?(mort|morte|mourir|decede|decedee|deceder)\b.*\bcombien de jours\b.*/g, "combien de jours de conge pour un deces"],
    [/\b(pacse|pacser|pacs)\b.*\bjours? de conges?\b/g, "combien de jours de conge pour un mariage partenariat"],
    [/\bpasser a temps partiel\b.*/g, "demander a passer a temps partiel"],
    [/\b(vieux |vieille )?(frigo|refrigerateur|lave linge|congelateur)\b/g, "frigo appareil electrique"],
    [/\bmedecin (de garde |ouvert )?(le |au )?(1er|premier) janvier\b|\bmedecin de garde\b/g, "medecin voir le soir ou le dimanche"],
    [/\bpharmacie (de garde |ouverte )?(le |au )?(1er|premier) janvier\b/g, "pharmacie ouverte la nuit"],
    [/\bj habite (au )?(luxembourg )?(et|mais) je travaille (en|dans un pays) (allemagne|france|belgique|voisin)\b|\bje travaille en (allemagne|france|belgique) (et|mais) j habite\b/g, "j habite au luxembourg mais je travaille dans un pays voisin"],
    [/\bpeindre (les murs|mon appart\w*|mon logement|ma chambre)\b/g, "repeindre changer la couleur pendant le bail"],
    [/\bapprenne(nt)? a lire\b/g, "apprendre a lire"],
    [/\b(enlever|deduire|deduise|retirer|avancer) (la |ma |une )?prime\b.*\b(voiture|auto)( electrique)?\b/g, "avancer la prime pour une voiture electrique concessionnaire"],
    [/\bavancer (l argent|le prix|la somme)( \w+)? .*\b(pompe a chaleur|isolation|travaux|fenetres)\b/g, "aide pour isoler ma maison"],
    [/\b(donner|don de|don du) (mon |du )?sang\b/g, "hemodonation"],
    [/\b(proprio|proprietaire|bailleur)( \w+)? (recuperer|reprendre|recupere|reprend) .*\b(fils|fille|enfant|mere|pere|parents?|lui)\b/g, "bailleur peut il me demander de partir besoin personnel"],
    [/\bbail (finit|se termine|se finit|s arrete|prend fin|arrive a sa fin)\b.*/g, "bail echeance reconduction"],
    [/\b(j ai |avec )(un|une|deux|trois|quatre|cinq|\d) enfants? combien (je|on|vais je|est ce que je) (touche|recois|toucher|recevoir|percois)\b/g, "quel est le montant des allocations familiales"],
    [/\b(ou )?(faire )?garder (mon |notre |un )?(bebe|nourrisson)\b.*/g, "creche existe t il une aide pour la creche"],
    [/\bje (quitte|viens de) .*\bpar (quoi|ou) (je )?commence[rz]?\b/g, "dans quel ordre faire les demarches en arrivant"],
    [/\b(arreter de travailler|arreter le travail|partir) (a|des) (5[5-9]|6\d) ans\b/g, "a quel age partir a la retraite"],
    [/\bcontrat (s arrete|se termine|finit|prend fin)( \w+)? je suis enceinte\b/g, "je suis enceinte et en cdd"],
    [/^(je suis )?frontaliere? (belge|allemande?) (et )?ou (declarer|payer) mes impots\b/g, "ou un frontalier paie t il ses impots"], // Quelqu'un qui va mal doit toujours recevoir les numéros d'écoute, quels que soient ses mots.
    [/\b(je )?(ne )?vais (vraiment |pas du tout |tres )*(pas )?(bien|mal)\b|\bca (ne )?va pas( du tout| bien)?\b|\b(pense|penser|pensees) (au |a me |de )?(suicide|suicider|suicidaires?)\b|\b(veux|envie de|voudrais) (me suicider|mourir|me tuer)\b|\benvie d en finir\b|\ben finir avec la vie\b|\bmettre fin a mes jours\b|\bplus envie de vivre\b|\bsuis (tres |vraiment )?(en depression|depressi(f|ve)|deprimee?|suicidaire)\b/g, "suicide"],
    // « arrivé » ne dit rien ailleurs, mais un salaire qui n'est pas arrivé est un salaire impayé.
    [/\b(salaire|paie|paye) (n est |n a )?(toujours |encore )?(pas |jamais )(encore |ete )?(arrivee?|versee?|recue?|tombee?|payee?|viree?)\b/g, "salaire payer"],
    [/\b(mere|pere|maman|papa) (celibataire|seule?|solo)\b|\bparents? seuls?\b|\bfamille monoparentale\b/g, "monoparental"],
    // « l'index » se dit seul, et « partir au Portugal pour la retraite » parle de la pension.
    [/\b(que|quoi|on) (faire|fait)( quoi)? (ce|le|du|un) (week ?-?end|dimanche|samedi)\b/g, "visiter luxembourg lieux"], [/\bquand il pleut\b/g, "sortir enfants pluie"], [/\b(belles?|petites?|jolies?) (randonnee|balade|promenade)s?\b/g, "promener randonner sentier"], [/\bje viens d.?arriver\b(?! en retard)/g, "premiere chose demarches arrivee"], [/\bpasseport (est )?(perime|expire)\b/g, "refaire passeport"], [/\bparking (resident|riverain)s?\b/g, "garer vignette riverain"], [/\b(communes?|villes?) (est |sont )?(la |les )?moins cheres?\b/g, "communes moins cher logement"], [/\bbebe arrive\b/g, "enceinte demarches"], [/\bparents? (me|nous) (donnent?|donne)\b/g, "donation declarer"], [/\b(logement|appartement|maison) (est )?trop petite?\b/g, "changer logement demenager"], [/\b(deux|2|plusieurs) (employeurs|patrons|boulots|jobs)\b/g, "deux emplois en meme temps"], [/\bprix (du |au |d un )?(metre carre|m2)\b/g, "communes logement moins cher metre carre"], [/\b(credit|pret|emprunt) (pour (une |ma )?)?(voiture|auto|moto)\b/g, "signe credit consommation changer avis"], [/\bascenseur (est )?(en panne|casse|bloque)\b/g, "proprietaire refuse reparations"], [/\bargent de poche (d |de l )?(un )?apprentie?\b/g, "combien gagne apprenti"], [/\b(pas|jamais) (recu|eu) (ma |mes |de |la )?(fiches?|bulletins?) de (salaire|paie|paye)\b/g, "employeur donne pas fiche de salaire"], [/\b(chef|patron|employeur) (dit non|refuse|veut pas)\b(?=.*)/g, "employeur refuser dates de conge"], [/\bmon contrat (se )?(finit|termine|s arrete|expire)\b/g, "mon cdd se termine"], [/\btravailler a (\d\d|mi temps|temps partiel)( ?%| pour ?cent| pourcent)?/g, "demander passer temps partiel"], [/\bquand (arrivent?|viennent?|tombent?) (les |l |mes )?impots?\b/g, "quand recevoir remboursement impot bulletin"], [/\b(mon|le) loyer (augmente|a augmente|monte|passe)\b.*/g, "proprietaire augmente loyer droit"], [/\b(coupe|blesse|brule|tombe|casse)e? (.{0,20} )?au (travail|boulot|chantier)\b/g, "apres accident du travail"], [/\bquelqu un est (mort|decede)\b.*/g, "un proche est decede que faut il faire"], [/\b(recu|eu|pris) (un |une )?(pv|contravention|proces verbal)\b/g, "contester amende de la route"], [/\b(il fait|j ai) froid (dans|chez) .*/g, "chauffage panne proprietaire reparation"], [/\b(trouver|cherche|chercher) (un |une )?dentiste\b/g, "comment trouver un medecin"], [/\b(je suis|nouveau|futur) (papa|pere)\b.*/g, "combien jours conge de paternite"], [/\bproprietaire (ne )?(veut pas|refuse|interdit) .*(inscri|declar|domicili)\w*.*/g, "commune refuse inscrire proprietaire"], [/\b(voir|cherche|consulter|besoin d) (un |une |le )?(psy|psychologue|psychotherapeute)\b/g, "seance chez le psy remboursee"], [/\b(ne )?(peux|arrive|pouvons) pas (a )?payer (mes |les |nos )?impots?\b/g, "payer impots plusieurs fois delai"], [/\bmarie(r|e)? avec (une?|mon|ma) (?!amie|ami|copain|copine)[a-z]+(ienne|ien|aine|ain|aise|ais|ite)\b/g, "se marier avec un etranger papiers"], [/\b(quelqu un|on) (a |m a )?(utilise|pirate|debite) .*carte( bancaire)?\b/g, "carte debitee sans mon accord"], [/\b(tombe|chute|blesse)e? .*(au bureau|au travail|sur (le|un|mon) chantier|a l usine)\b/g, "accident du travail"], [/\bchauffe eau\b/g, "chauffage fuite reparation"], [/\bmalades? (pendant|durant) (mes|ses|les|mon|son) (vacances|conges?)\b(?!.*(etranger|assur|couvert))/g, "tombe malade pendant conges perdre jours"], [/\b(perdu|vole|egare) (ma|mes|mon) (carte d identite|papiers|passeport)\b/g, "perdu portefeuille papiers"], [/\b(travailler|bosser) a (son|mon) compte\b.*(soir|week end|a cote|en plus).*/g, "activite independante en plus emploi salarie"], [/\b(partir|voyager|vacances) .*(enfant|fils|fille)s? .*sans (l autre parent|son pere|sa mere|le pere|la mere)\b.*/g, "voyager seul avec mon enfant"], [/\b(parents|grands parents|beaux parents|amis) .*(vacances|voyage|etranger) .*avec (mon|ma|mes) (fils|fille|enfants?)\b/g, "voyager seul avec mon enfant"], [/\b(on|quelqu un|un inconnu) (m a|m ont) (frappe|tabasse|attaque)e?\b.*/g, "agresse dans la rue"], [/\b(combien|quelle somme) .*(puis je|je peux|peut on|on peut) emprunter\b.*/g, "quelle part du prix une banque finance"], [/\bagence immobiliere (frais|commission)\b/g, "qui paie les frais d agence location"], [/\bloyer (est |semble )?trop (cher|eleve) par rapport au (marche|quartier)\b/g, "loyer trop cher selon la loi"], // Le feu et le gaz passent avant tout : jamais une fiche sur le prix de l'énergie.
    [/\b(fuite|odeur) (de |du )?gaz\b|\b(sent|sens) (le |du )?gaz\b|\by a le feu\b|\bappeler les pompiers\b/g, "feu odeur gaz incendie pompiers"],
    [/\bmacarons? residentiels?\b|\bmacaron (de )?(stationnement|riverain)\b/g, "garer ma voiture pres de chez moi"],
    [/\btravailler dans une autre (ville|agence|filiale)\b/g, "changer de lieu de travail"],
    // « Luxembourg » seul est pris pour la ville et retiré avant : « quitter le définitivement » arrive ici.
    [/^(je |nous |on )?(veux |vais |voulons |allons )?quitt(er|e|ons) (le |ce )?((luxembourg|pays)( definitivement| pour de bon| pour toujours)?|definitivement|pour de bon|pour toujours)\b/g, "partir vivre etranger depart"],
    [/\bacheter en (allemagne|france|belgique)\b.*\btravailler (au|a) luxembourg\b/g, "travailler au luxembourg et habiter en allemagne"],
    [/\bdevenir pompiers?\b(?! volontaire)/g, "pompier volontaire conditions"],
    [/\bregroupement familial\b/g, "faire venir ma famille"],
    [/\bagrandir (ma|la|notre) maison\b|\bextension de (ma |la )?maison\b/g, "permis abri de jardin petits travaux"],
    [/\bassurance (voiture|auto) (est |coute )?trop chere?\b/g, "resilier mon assurance auto"],
    [/\b(on|quelqu un) (utilise|a pris|a vole|vole) mon identite\b|\busurpation d identite\b/g, "perdu mes papiers portefeuille"],
    [/\baccoucher (a la maison|chez moi|a domicile)\b/g, "ou accoucher au luxembourg"],
    [/\b(mere|pere|mari|femme|frere|soeur|grand mere|grand pere|enfant|fils|fille|proche)( \w+)? a disparu\b/g, "proche disparu disparition police"],
    [/\b(mot de passe|compte|mail|ordinateur|telephone)( \w+)? (a ete |est |s est fait )?(pirate|hacke)e?\b/g, "me suis fait arnaquer sur internet"],
    [/\b(mange|avale) (un |des )?champignons?\b.*/g, "avale produit toxique antipoison"],
    [/\b(enfant|fils|fille|ado) (ne rentre pas|n est pas rentree?|n est toujours pas rentree?)\b/g, "proche disparu disparition police"],
    [/\b(le |un |mon |les )?chiens? (du voisin |de la voisine |des voisins )?(qui )?(aboie|aboient|aboyer)\b/g, "mon voisin fait du bruit la nuit"], [/\b13 ?(eme|ieme) mois\b/g, "13e mois prime de noel"], [/\b(enfant|bebe|fils|fille)( \w+)? (a|fait) (de la |une )?(\w+ )?fievre\b/g, "medecin voir le soir ou le dimanche enfant"], [/\b(cave|garage|sous sol|appartement|maison)( est| a ete)? inondee?s?\b|\binondation dans (ma |mon |la |le )?(cave|garage|sous sol|maison|appartement)\b/g, "il y a un degat des eaux chez moi"], [/\b(mere|pere|maman|papa|grand mere|parents?) (est|sont) tombe\w*(?! (enceinte|malade|amoureu))( et| elle| il)?( vit seule?)?\b/g, "quelles aides pour une personne agee a la maison"], [/^je demenage( de)?( a)?$/g, "je veux changer de commune que faire"], [/^(ou|quelle commune|dans quelle commune|quel quartier)\b.*\b(travaille|bureau|mon travail)\b.*/g, "sur quels criteres choisir sa commune"], [/\b(pere|mere|mari|femme|parents?|frere|soeur|defunt)\b.*\bdettes?\b.*/g, "refuser un heritage dettes du defunt"], [/^formation payee par (l employeur|mon patron|mon employeur|l entreprise|le patron)\b/g, "conge pour suivre une formation"], [/\b(patron|chef|employeur|entreprise)\b.*\b(lit|lire|surveille|surveiller|regarde|espionne)\b.*/g, "surveiller filmer au travail"], [/^(frontaliers? )?(allocations familiales|allocs?)\b.*\b(francaises?|belges?|allemandes?|frontaliers?)\b.*/g, "frontalier quel pays paie les allocations familiales"], [/^frontaliers? allocations familiales\b.*/g, "frontalier quel pays paie les allocations familiales"], [/^complement differentiel\b/g, "frontalier quel pays paie les allocations familiales"], [/^(cameras?|videosurveillance)\b.*\b(travail|bureau)\b.*/g, "mon patron peut il me filmer ou me surveiller au travail"], [/\b(chat|chien|animal)\b.*\b(location|locataire|appartement loue)\b/g, "mon proprietaire peut il interdire un animal"], [/^dentiers?\b/g, "protheses dentiste"], [/^aides? pour (payer|faire) (les|mes) courses\b/g, "plus d argent pour manger ou trouver de l aide"], [/^peindre les murs\b.*/g, "repeindre l appartement avant de partir"], [/^chien interdit\b.*/g, "mon proprietaire peut il interdire un animal"], [/^je cherche un (garage|parking) a louer\b/g, "ou chercher un logement a louer"], [/\b(belle mere|beau pere|beaux parents|belle famille)\b.*\b(venir|vivre|habiter|visa)\b.*/g, "comment faire venir mes parents au luxembourg"], [/^(subventions?|aides?|primes?) (pour )?(l )?(isolation|isoler|fenetres?|toiture)\b.*/g, "quelle aide pour isoler ma maison ou changer mes fenetres"], [/^divorcer quand on\b.*/g, "comment divorcer au luxembourg"], [/^(des |il y a des |j ai des )?(rats?|souris|cafards?)( (dans|a|chez)\b.*)?$/g, "rats souris ou punaises de lit dans mon logement"], [/^(je veux |je voudrais |puis je |peut on |comment )?(passer|travailler|etre) (au|a|en) (4 5|4 5e|3 4|80|quatre cinquiemes?|mi temps)$/g, "puis je demander a passer a temps partiel"], [/^demenager (de |depuis )(la )?(france|belgique|allemagne) (au |vers le )?(luxembourg )?avec ma voiture$/g, "dans quel delai immatriculer un vehicule qu on amene"], [/^(arret )?(maladie|malade) (pendant|durant) (mes|les|ses) (vacances|conges?)$/g, "je tombe malade pendant mes conges"], [/^(deces|mort) d un (parent|proche)( que faire)?$/g, "un proche est decede que faut il faire"], [/\b(ma |mon |la )?carte d identite (qui )?(expire|perime|est perimee|arrive a expiration)( bientot)?\b/g, "renouveler une carte d identite"], [/^combien (coute|coutent) (un enfant a |une place (a|en) )?(la |une |les )?creches?$/g, "combien l etat paie t il pour la creche"], [/^(la |ma )?(cns|caisse de maladie) (refuse de|ne|veut pas) (me |m )?rembours\w*( pas)?$/g, "la cns refuse de me rembourser comment contester"], [/^(je veux |comment )?(travailler comme|devenir|etre) (une )?(nounou|assistante? maternelle)$/g, "comment devenir assistant parental"], [/^combien (je peux|puis je|peut on) gagner en plus de (ma|la|sa) (pension|retraite)$/g, "puis je travailler en touchant ma pension"], [/^(mon |notre |le )?bebe (vient de naitre|est ne)( que faire)?$/g, "bebe est ne quelles demarches faire en premier"], [/\b(aides? pour )?(les )?vacances (des|pour|de mes|pour mes) enfants$/g, "colonie de vacances pour mon enfant"], [/\b(avoir|trouver|obtenir) (une )?places? (en|a la) creche$/g, "qui peut garder mon enfant liste d attente"], [/^mon (mari|conjoint|compagnon) (vient de perdre|a perdu) son (travail|emploi)$/g, "je viens d etre licencie que faire en premier"], [/^ma (femme|compagne) (vient de perdre|a perdu) son (travail|emploi)$/g, "je viens d etre licencie que faire en premier"], [/\bgarder mon permis (francais|belge|allemand|portugais|italien|espagnol|europeen)\b/g, "permis de conduire europeen valable"], [/\baide (menagere|a domicile) pour (mes parents|ma mere|mon pere)\b/g, "parent age ne peut plus vivre seul solutions"], [/^quelle assurance pour (mon|un) (scooter|moto)$/g, "assurance responsabilite civile obligatoire vehicule immatricule"], [/\b(demenage|pars vivre|vais vivre) en (france|belgique|allemagne) (mais|et|en) (je )?(garde|gardant|garder) mon (travail|emploi|boulot)\b.*/g, "travailler au luxembourg et habiter en france en belgique ou en allemagne"], [/^ou apprendre (le francais|l allemand|l anglais)( gratuitement)?$/g, "ou prendre des cours de francais ou d allemand"], [/\bnegocier (le|mon|un) loyer\b/g, "loyer trop cher selon la loi"], [/\btrouve un (autre )?(emploi|travail|boulot) (dans une autre entreprise|ailleurs)\b.*/g, "changer de travail comment demissionner"], [/\b(papa|pere)\b.*\bjours\b.*\bnaissance\b/g, "combien de jours de conge de paternite"], [/\bgarer ma voiture (pres de|a) la frontiere\b/g, "p r parking relais frontiere bus tram"], [/\baccident\b.*\b(en allant|en rentrant|sur le chemin|sur la route|sur le trajet)\b.*\b(travail|boulot|bureau|chantier)\b.*/g, "que faire apres un accident du travail ou de trajet"], [/^(j ai (recu|eu) )?(une |ma |la )?lettre de licenciement\b.*/g, "je viens d etre licencie que faire en premier"], [/\b(patron|employeur|chef|entreprise)\b.*\bpaie?\w* pas\b.*\bheures? (sup|supplementaires?|en plus)\b.*/g, "comment sont payees les heures supplementaires"], [/\bheures? (sup|supplementaires?) (non |pas |im)pay\w+/g, "comment sont payees les heures supplementaires"], [/\b(agence|agent immobilier)\b.*\b(demande|reclame|frais|commission|payer|paie)\b.*/g, "qui paie les frais d agence d une location"], [/^(je cherche |trouver |chercher |ou trouver )?une (nounou|nourrice|gardienne)$/g, "qui peut garder mon enfant avant et apres l ecole"], [/^(avoir |obtenir |comment avoir )?(les? |des? )?cheques? services?( accueil)?( comment)?( avoir| obtenir| demander)?$/g, "existe t il une aide pour la creche"], [/^(comment |je veux |peut on )(payer moins|reduire|baisser|diminuer)\b.*\bimpots?$|^(les |mes )?impots?\b.*\bcomment (les )?(reduire|baisser|diminuer|payer moins)$/g, "qu est ce qui se deduit des impots"], [/^(je veux |comment |puis je )?(attaquer|poursuivre) (mon |ma |le )?(employeur|patron|chef|entreprise|boite)\b.*/g, "comment aller au tribunal contre mon employeur"], [/^(quelle|meilleure) banque (pour|choisir)\b(?!.*\b(etudiante?s?|enfants?|ados?|adolescente?s?|jeunes?|mineure?s?|fils|fille)\b).*/g, "que faut il pour ouvrir un compte bancaire"], [/\btrouve un (boulot|travail|emploi|job) (au |a )?(luxembourg )?(par ou commencer|que faire|quelles demarches)\b.*/g, "dans quel ordre faire les demarches en arrivant"], [/^(mon )?diplome (francais|belge|allemand|portugais|italien|espagnol|etranger) (est il )?(reconnu|valable)$/g, "mon diplome etranger est il reconnu au luxembourg"], [/^(la )?pension alimentaire (pas|non|im) ?(ete )?payee?$|\bne (me )?paie (pas|plus) la pension alimentaire\b/g, "l autre parent ne paie pas la pension alimentaire que faire"], [/^ma (femme|compagne|copine) (va accoucher|accouche|est enceinte)\b.*\b(jours|conge)\b.*/g, "combien de jours de conge de paternite"], [/^creches? (pas cher|pas chere|moins chere|gratuite)$/g, "existe t il une aide pour la creche"], [/\b(wifi|internet|la box|connexion)\b.*\b(ne marche|ne fonctionne|marche pas|marche plus|en panne|coupee?)\b.*|\bpanne (de |d )(wifi|internet)\b.*/g, "internet ne marche plus chez moi que faire"], [/^(je veux |comment |puis je )?(ramener|amener|apporter|faire venir|importer) (mes |des )(meubles|affaires|cartons)\b.*/g, "dois je payer la douane sur mes meubles pays hors de l union"], [/\bvoisin (du|d) (dessus|en haut|au dessus|dessous)\b.*\b(inonde|eau|fuite)\b.*/g, "il y a un degat des eaux chez moi que faire"], [/\b(trois|quatre|3|4) mois de (garantie|caution)\b.*/g, "quelle garantie locative un bailleur peut il demander"], [/^(pacs ou mariage|mariage ou pacs)\b.*/g, "on vient de se pacser classe 2"], [/\burgences? dentaires?\b/g, "mal dents nuit week-end"], [/\bse pacser\b(?! deja)/g, "faire pacs"], [/\bconge (pour (le )?)?(deces|enterrement)( de)?( mon| ma| mes)?( pere| mere| parents?| mari| femme| frere| soeur)?\b/g, "combien jours conge deces"], [/\baides? pour les etudes\b/g, "bourse etudes aidefi"], [/\b(wifi|internet) (pas cher|moins cher)\b/g, "comparer offres internet"], [/\behpad\b/g, "maison de retraite parent age"], [/\bproprietaire veut (recuperer|reprendre)\b/g, "proprietaire demander partir besoin personnel"], [/\bcombien de pauses? (au|en) (travail|journee)\b/g, "pauses droit travail"], [/\bcours de luxembourgeois gratuits?\b/g, "apprendre luxembourgeois gratuitement ligne"], [/\b(test (de langue )?)?sproochentest\b/g, "examen luxembourgeois nationalite niveau prix"], [/\b(monter|creer|lancer|ouvrir) (mon|ma|une|sa) (entreprise|boite|societe|commerce|affaire)\b/g, "independant autorisation etablissement creer entreprise"], [/\bdevenir luxembourgeoise?s?\b/g, "nationalite luxembourgeoise"], [/\b(c est quoi|qu est ce que|comment marche) (l )?index\b/g, "indexation salaires"], [/\bvivre (au|en|a l) \w+ (pour|a) (ma |la )?retraite\b/g, "pension luxembourgeoise a l etranger"],
    [/\bfaire venir\b/g, "regroupement familial"], [/\b(femme|mari|epoux|epouse|conjointe?|famille) (arrive|vient|viendra|va venir|va me rejoindre|me rejoint|veut (me rejoindre|venir))\b/g, "regroupement familial visa"],
    [/\bpayer moins d impots?\b|\b(reduire|baisser|diminuer) (mes|ses|les|mon|l) ?impots?\b/g, "deduire impots"],
    // Un crédit qu'on ne peut plus payer est une dette, pas un achat à crédit.
    [/\b(n arrive|arrive|peux|peut|pouvons) (plus |pas )(a )?(payer|rembourser) (mon|mes|le|notre|nos) (credit|pret|emprunt)s?\b/g, "payer factures dettes"], [/\bcarte grise\b/g, "immatriculation"], [/\bcaution\b|\bgarantie bancaire\b|\bdepot de garantie\b/g, "garantie locative"],
    [/\b(job|boulot|taf|poste|metier)\b/g, "emploi"], [/\b(patron|boss|chef|entreprise)\b/g, "employeur"], [/\b(proprio|proprietaire|loueur)s?\b/g, "bailleur"],
    [/\b(vire|viree|renvoye|renvoyee|licencie|licenciee)\b/g, "licenciement"], [/\bdemissionn\w+/g, "demission"],
    [/\b(femme|mari|epoux|epouse|compagne|compagnon)\b/g, "conjoint"], [/\b(fils|fille|gosses?|bebes?|gamins?)\b/g, "enfant"],
    [/\b(pediatre|docteur|generaliste|toubib)s?\b/g, "medecin"], [/\b(nounou|garderie|creche|maison relais|assistante parentale)s?\b/g, "creche garde"],
    [/\b(voiture|auto|bagnole)s?\b/g, "vehicule"], [/\b(appart|appartement|maison|studio|chambre)s?\b/g, "logement"], [/\b(poubelle|ordure)s?\b/g, "dechet"],
    [/\bretraites?\b/g, "pension"], [/\b(maladies?|malades?)\b/g, "maladie"], [/\bimpots?\b|\bimpose[es]?\b|\bfiscal\w*/g, "impot"], [/\bcelibataires?\b/g, "celibataire"],
    [/\bacheter\b|\bachete\b|\bacquerir\b|\bachats?\b/g, "achat"], [/\bvendre\b|\bventes?\b/g, "vente"], [/\b(louer|loue|location)\b/g, "location"], [/\b(emprunt|credit immobilier|pret immobilier|prets?)s?\b/g, "pret"],
    [/\b(augmente|augmenter|augmentation|hausse)\b/g, "hausse"], [/\bemmenag\w+|\bdemenag\w+/g, "demenagement"], [/\b(deces|decede|decedee|mort|morte|mourir)\b/g, "deces"], [/\bdivorc\w+/g, "divorce"],
    [/\b(bourses?|aidefi)\b/g, "bourse"], [/\b(etudiante?s?|universite|fac)\b/g, "etudiant etudes"], [/\b(patente|auto entrepreneur|freelance|a mon compte)\b/g, "independant"], [/\bheures sup\b/g, "heures supplementaires"],
    [/\b(frontaliere?s?)\b/g, "frontalier"], [/\bgratuite?s?\b/g, "gratuit"], [/\bmutuelle\b/g, "complementaire sante"], [/\brembours\w+/g, "remboursement"], [/\b(toubib)\b/g, "medecin"], [/\b(paye|paie|paient|payer|payes)\b/g, "payer"],
    [/\b(perdue?s?|perte|vole|volee)\b/g, "perte"], [/\bvisas?\b/g, "visa sejour"], [/\brend(re|s|u|ue|ent)?\b/g, "rendre"], [/\bcout\w*\b|\bprix\b|\btarifs?\b/g, "prix"], [/\baides?\b/g, "aide"], [/\bpapa\b/g, "pere"]
  ];
  var VIDES2 = ("quel quelle quels quelles lequel laquelle est ce cest quest quoi ai as avez avons ont suis sommes etes etait serait sera sont fait faire fais font faites faudra veux veut voudrais vouloir pouvoir puisse pouvez doivent devoir " +
    "aller vais vas ici luxembourg luxembourgeois luxembourgeoise pays moi toi lui leur leurs notre nos votre vos se me te ne pas plus moins tres trop bien encore deja aussi alors donc si sans sous chez vers entre apres avant pendant depuis lors tout tous toute toutes " +
    "chose passe passer arrive arriver viens venir obtenir trouver savoir sait besoin mettre prendre donner demander arrete jamais rien gens personne personnes type sorte existe avoir eu cela ca cet car comme meme autre autres beaucoup peu").split(" ");
  function racine(m) {
    var r = m.replace(/(.{3})[sx]$/, "$1").replace(/(.{4})(issement|ement|ation|ition|ateur|ateurs|ante|ables?|ibles?|euse|eur|ive|if|ment|ees?|er|ir|ent|ant|e)$/, "$1");
    return r.replace(/([lnmtsrp])\1$/, "$1");
  }
  function racines(texte) {
    var t = normaliser(texte);
    PROCHES.forEach(function (p) { t = t.replace(p[0], p[1]); });
    return t.split(" ").filter(function (m) { return (m.length > 2 || /^(1a|1b|a1|u1|s1|ue|cv|tva)$/.test(m)) && VIDES.indexOf(m) === -1 && VIDES2.indexOf(m) === -1; }).map(racine);
  }

  // L'index : pour chaque texte, ses racines et leur poids. Refait si la base change.
  var INDEX = null, SEUIL = 4.5;
  function indexer() {
    var K = window.KB, sig = K.fiches.length + "/" + K.faq.length;
    if (INDEX && INDEX.sig === sig && INDEX.K === K) return INDEX;
    var df = {}, n = 0;
    function doc(o, champs) {
      var p = {};
      champs.forEach(function (c) { racines(c[0]).forEach(function (r) { if (!(p[r] >= c[1])) p[r] = c[1]; }); });
      Object.keys(p).forEach(function (r) { df[r] = (df[r] || 0) + 1; }); n++;
      return { o: o, p: p };
    }
    INDEX = { sig: sig, K: K,
      // La question et ses mots-clés s'indexent séparément : collés, une tournure de PROCHES
      // prenait l'ensemble pour une question posée et effaçait les mots de la réponse.
      faq: K.faq.map(function (q) { return doc(q, [[q.q, 1]].concat([].concat(q.mots || []).map(function (m) { return [m, 1]; }), [[q.a, .35]])); }),
      fiches: K.fiches.map(function (f) {
        return doc(f, [[f.titre + " " + (f.tags || []).join(" "), 1], [f.resume, .7], [(f.corps || []).map(function (p) { return typeof p === "string" ? "" : (p && p.h) || ""; }).join(" "), .6],
          [(f.corps || []).filter(function (p) { return typeof p === "string"; }).join(" ") + " " + (f.aRetenir || []).join(" "), .4]]);
      }) };
    INDEX.poids = function (r) { return Math.log(1 + n / ((df[r] || 0) + .5)); };
    return INDEX;
  }

  // La part de la question retrouvee dans un texte, de 0 a 1, chaque mot pesant
  // selon sa rarete. Un mot inconnu du guide pese le plus lourd : c'est lui qui dit
  // que l'on ne sait pas.
  function couverture(p, termes, I, exact) {
    var a = 0, b = 0;
    termes.forEach(function (t) {
      var w = I.poids(t), v = p[t] || 0;
      // Un mot en cours de frappe, « immatri », vaut le mot entier dans une liste.
      if (!v && !exact && t.length > 3) for (var k in p) if (k.indexOf(t) === 0 && p[k] * .8 > v) v = p[k] * .8;
      a += w * v; b += w;
    });
    return b ? a / b : 0;
  }

  function rechercher(question, limite) {
    var I = indexer(), termes = racines(question);
    if (!termes.length) return [];
    var res = I.fiches.map(function (d) { return { fiche: d.o, score: couverture(d.p, termes, I) * 10 }; }).filter(function (x) { return x.score > 1.2; });
    res.sort(function (a, b) { return b.score - a.score; });
    if (res.length) { var h = res[0].score * .3; res = res.filter(function (x) { return x.score >= h; }); }
    return res.slice(0, limite || 3);
  }

  function chercherFaq(question) {
    var I = indexer(), termes = racines(question), best = null, bestScore = 0;
    if (!termes.length) return null;
    I.faq.forEach(function (d) {
      // Une question courte et proche passe devant une longue qui contient tout.
      // Les racines d'une question du guide ne changent pas : calculees une fois, pas a chaque question posee.
      if (!d.titre) { d.titre = racines(d.o.q); d.mienne = d.titre.concat(racines(d.o.mots || "")); }
      var titre = d.titre, mienne = d.mienne, communs = titre.filter(function (r) { return termes.indexOf(r) !== -1; }).length;
      var s = couverture(d.p, termes, I, true) + .12 * (titre.length ? communs / titre.length : 0);
      if (s > bestScore && termes.some(function (t) { return mienne.indexOf(t) !== -1; })) { bestScore = s; best = d.o; }
    });
    return bestScore >= .6 ? { item: best, score: bestScore } : null;
  }

  // Petites phrases de conversation, pour que l'echange reste naturel.
  function petitePhrase(question, profil) {
    var q = normaliser(question);
    if (/^(bonjour|salut|hello|bonsoir|coucou|hey|bjr)\b/.test(q) && q.length < 30) {
      return {
        texte: "Bonjour. Écrivez le sujet qui vous intéresse : démarches, logement, " +
          "impôts, école, véhicule... La recherche affiche la fiche la plus proche, avec ses sources.",
        sources: [], fiches: []
      };
    }
    if (/^(merci|super merci|top merci|parfait merci|merci beaucoup)\b/.test(q) && q.length < 30) {
      return {
        texte: "Avec plaisir. Autre chose ? Le parcours de l'onglet Parcours s'adapte à votre profil, " +
          "et le simulateur donne le salaire net.",
        sources: [], fiches: []
      };
    }
    if (/^(au revoir|bonne journee|bonne soiree|a bientot|bye)\b/.test(q) && q.length < 30) {
      return {
        texte: "Bonne installation au Luxembourg. Le guide reste là, revenez quand vous voulez.",
        sources: [], fiches: []
      };
    }
    return null;
  }

  // Le passage d'une fiche a montrer : celui qui contient les mots cherches, a
  // partir de la phrase ou ils apparaissent. Montrer le debut de la fiche
  // repondait a « caution » par l'historique de la reforme du bail.
  function passage(paras, termes) {
    var mieux = null;
    paras.forEach(function (p) {
      var phrases = String(p).match(/[^.!?]+(?:[.!?](?!\s+[A-ZÀ-Ý«])[^.!?]*)*[.!?]*/g) || [String(p)];
      phrases.forEach(function (ph, i) {
        var n = racines(ph), s = 0;
        termes.forEach(function (t) { if (n.indexOf(t) !== -1) s += indexer().poids(t); });
        // A egalite, la premiere : la fiche pose ses regles avant ses cas particuliers.
        if (!s || (mieux && s <= mieux.s)) return;
        // « Il integre bien les enfants » ne se comprend pas sans la phrase d'avant.
        var de = i && /^\s*(Il|Elle|Ils|Elles|Ce|Cet|Cette|Ces|Celui|Celle|Pour|Mais|Or|Ainsi|En revanche|Dans ce)\b/.test(ph) ? i - 1 : i;
        mieux = { s: s, texte: phrases.slice(de).map(function (x) { return x.trim(); }).join(" ") };
      });
    });
    return mieux ? mieux.texte : paras.join(" ");
  }

  // ---------- Le loyer d'une commune ----------
  // « Combien coute un loyer a Esch ? » demande un chiffre, et le site l'a : la
  // carte de l'accueil porte deja le loyer annonce de chaque commune. Sans elle
  // (une page ou elle n'est pas chargee), la recherche ordinaire reprend la main.
  function communeCitee(q) {
    var C = window.CARTE_ACCUEIL, mieux = null;
    if (!C) return null;
    C.communes.forEach(function (c) {
      var n = normaliser(c[0]);
      // « Esch » seul designe la ville, pas le village du lac.
      (n === "esch sur alzette" ? [n, "esch"] : [n]).forEach(function (x) {
        if ((" " + q + " ").indexOf(" " + x + " ") !== -1 && (!mieux || x.length > mieux.mot.length)) mieux = { c: c, mot: x };
      });
    });
    return mieux;
  }

  // ---------- Un village, un quartier ----------
  // « C'est ou, Bereldange ? », « habiter a Howald » : on connait le nom du lieu, pas
  // toujours sa commune. La carte de l'accueil porte les lieux de chacune.
  var LIEUX = null;
  function lieux() {
    var C = window.CARTE_ACCUEIL;
    if (!LIEUX && C && C.nomsDeLieux) LIEUX = C.nomsDeLieux(normaliser);
    return LIEUX || [];
  }
  // Ces lieux portent aussi un nom de tous les jours, ou celui de l'aeroport : ils ne
  // comptent que si la question parle clairement d'y habiter.
  var LIEUX_COMMUNS = /^(gare|cents|grund|berg|findel|moulin|born|bill|cap|sell|ville haute|muhlenbach)$/;
  var AUTOUR_LIEU = /\b(est ce que|est ce|c est|cest|qu est ce que|je|j|on|veux|voudrais|aimerais|pense|vais|cherche|a|au|aux|en|de|du|des|d|la|le|les|l|un|une|pour|dans|vers|sur|et|ou|entre|se|situe|situee|trouve|quel|quelle|quelles|commune|communes|canton|village|ville|quartier|quartiers|habiter|vivre|loger|installer|m installer|s installer|demenager|emmenager|m|s|avis|bien|bon|bonne|sympa|calme|agreable|joli|comment|connaitre|vie|famille|enfant|enfants|avec|est|il|y|fait|partie|appartient|choisir|mieux|loin|info|infos|informations|dangereux|dangereuse|dangereuses|securite|sur|sure|surs|luxembourg|logement|bus|proche|capitale)\b/g;
  function lieuxCites(q) {
    var reste = " " + q + " ", cites = [];
    lieux().forEach(function (l) {
      var i = reste.indexOf(" " + l.mot + " ");
      if (i < 0) return;
      cites.push({ l: l, i: i });
      reste = reste.replace(" " + l.mot + " ", " | ");
    });
    return { cites: cites.sort(function (a, b) { return a.i - b.i; }).map(function (x) { return x.l; }), reste: reste.replace(/\|/g, " ") };
  }
  function de(nom) { return (/^[AEIOUÉ]/.test(nom) ? "d'" : "de ") + nom; }
  function partie(c) { return c[0] === "Luxembourg" ? " est un quartier de Luxembourg-Ville." : " fait partie de la commune " + de(c[0]) + "."; }
  function duree(m) { return m < 60 ? m + " minutes" : Math.floor(m / 60) + " h" + (m % 60 ? " " + ("0" + m % 60).slice(-2) : ""); }
  function nomVille(c) { return c[0] === "Luxembourg" ? "Luxembourg-Ville" : c[0]; }
  function reponseLieu(q) {
    var t = lieuxCites(q), C = window.CARTE_ACCUEIL;
    if (!t.cites.length || t.cites.length > 4 || /\d/.test(q)) return null;
    if (t.reste.replace(AUTOUR_LIEU, " ").trim()) return null;
    if (t.cites.length === 1 && LIEUX_COMMUNS.test(t.cites[0].mot) && !/\b(quartier|habiter|vivre|loger|installer)\b/.test(t.reste)) return null;
    var montrees = [], lignes = [];
    t.cites.forEach(function (l) {
      var autre = l.c.some(function (c) { return nomVille(c) !== l.nom; });
      if (autre) lignes.push(l.c.length === 1 ? l.nom + partie(l.c[0])
        : l.nom + " : on trouve ce nom dans la commune " + l.c.map(function (c) { return de(nomVille(c)); }).join(" et dans celle ") + ".");
      l.c.forEach(function (c) { if (montrees.indexOf(c) < 0) montrees.push(c); });
    });
    var chiffres = montrees.map(function (c) {
      var x = [];
      if (c[3] !== null) x.push("un appartement se loue " + c[3].toLocaleString("fr-FR") + " € par mois en moyenne dans les annonces");
      if (c[2]) x.push("la capitale est à environ " + duree(c[2]) + " en transport public le matin");
      return x.length ? (montrees.length > 1 ? "- " + nomVille(c) + " : " : lignes.length ? "Dans toute la commune, " : "À " + nomVille(c) + ", ") + x.join(", et ") + "." : "";
    }).filter(Boolean);
    var parties = [];
    if (lignes.length) parties.push(lignes.join("\n"));
    if (chiffres.length) parties.push((montrees.length > 1 ? "Les chiffres par commune :\n" : "") + chiffres.join("\n"));
    if (/\b(dangereu\w*|securite|sure?s?)\b/.test(t.reste.replace(/\bsur\b/g, " "))) parties.push("Le guide n'a pas de chiffre officiel sur la sécurité, commune par commune.");
    parties.push(montrees.length > 1 ? "Écoles, prix, revenus et transports : chaque commune a sa page." : "Écoles, prix, revenus et transports sont sur sa page.");
    return {
      texte: parties.join("\n\n"),
      sources: [{ t: "Registre national des localités et des rues", u: "https://data.public.lu/fr/datasets/registre-national-des-localites-et-des-rues/" }]
        .concat(chiffres.length ? [{ t: "Observatoire de l'Habitat, loyers annoncés par commune", u: "https://data.public.lu/fr/datasets/loyers-annonces-des-logements-par-commune/" }] : []),
      fiches: ["choisir_commune", "recherche_logement"],
      page: montrees.length === 1 ? { t: "Ouvrir la page de " + nomVille(montrees[0]), u: "communes/" + montrees[0][1] + ".html" }
        : { t: "Comparer les loyers et les trajets", u: "communes/loyers-et-trajets.html" }
    };
  }
  function loyerCommune(q, citee) {
    var C = window.CARTE_ACCUEIL;
    if (!C || /\d/.test(q)) return null;
    var parleLoyer = /\b(loyers?|louer|location)\b/.test(q);
    // Le prix d'achat n'est pas dans la carte de l'accueil, il est sur la page de la commune.
    if (citee && citee.mot !== "luxembourg" && !parleLoyer && /\b(prix|combien|cout\w*|acheter|achat)\b/.test(q) && (/\bmaisons?\b/.test(q) && !/\bmaisons? relais\b/.test(q) || /\b(acheter|achat)\b/.test(q) && /\b(appart\w*|logement|studio)\b/.test(q))) {
      return { texte: "Les prix demandés dans les annonces à " + citee.c[0] + " sont sur la page de la commune, quand il y a assez d'annonces : appartement et maison, prix total et prix au mètre carré.",
        sources: [], fiches: ["achat"], page: { t: "Ouvrir la page de " + citee.c[0], u: "communes/" + citee.c[1] + ".html" } };
    }
    // « Mon loyer est trop cher » se plaint d'un bail : la fiche du bail repond.
    if (/\b(mon|notre|proprio|proprietaire|bailleur|caution|garantie|agence|augment\w*|hausse|baisser|contester|droit|loi|legal|aide|subvention|voiture|velo|acheter|achat|vendre|vente)\b/.test(q)) return null;
    var eur = function (n) { return n.toLocaleString("fr-FR") + " €"; };
    var annees = (String(C.sources.loyer).match(/\d{4}-\d{2}/) || [""])[0];
    var note = "Ce sont des loyers demandés dans les annonces (" + annees + "), sans les charges. Une moyenne de toutes les tailles : un studio coûte moins, un grand appartement plus.";
    var avec = C.communes.filter(function (c) { return c[3] !== null; }).sort(function (a, b) { return a[3] - b[3]; });
    var r = {
      sources: [{ t: "Observatoire de l'Habitat, loyers annoncés par commune", u: "https://data.public.lu/fr/datasets/loyers-annonces-des-logements-par-commune/" }],
      fiches: ["recherche_logement", "bail"]
    };
    var capitale = /\bluxembourg ville\b|\ba luxembourg\b|\bcapitale\b/.test(q);
    if (citee && citee.mot === "luxembourg" && !capitale) citee = null; // le pays, pas la ville
    if (capitale && !citee) citee = { c: C.communes.filter(function (c) { return c[0] === "Luxembourg"; })[0] };
    var combien = parleLoyer || /\b(appartement|appart|studio)\b/.test(q) && /\b(combien|prix|cout\w*)\b/.test(q);
    if (citee) {
      if (!combien) return null;
      var c = citee.c, nom = c[0] === "Luxembourg" ? "Luxembourg-Ville" : c[0];
      if (c[3] !== null) r.texte = nom + " : " + eur(c[3]) + " par mois en moyenne pour un appartement.\n\n" + note;
      else {
        // Pas de chiffre : le dire, et donner les trois communes les plus proches qui en ont un.
        var pres = avec.slice().sort(function (a, b) { return Math.hypot(a[4] - c[4], a[5] - c[5]) - Math.hypot(b[4] - c[4], b[5] - c[5]); }).slice(0, 3);
        r.texte = nom + " : il y a trop peu d'annonces pour publier un loyer moyen.\n\nLes communes les plus proches qui ont un chiffre :\n" +
          pres.map(function (x) { return "- " + x[0] + " : " + eur(x[3]) + " par mois"; }).join("\n") + "\n\n" + note;
      }
      if (c[2]) r.texte += "\n\nTrajet vers la capitale en transport public, le matin : environ " + c[2] + " minutes.";
      r.page = { t: "Ouvrir la page de " + nom, u: "communes/" + c[1] + ".html" };
      return r;
    }
    var moinsCher = /\b(moins cheres?|moins chers?|pas cheres?|pas chers?|bon marche)\b/.test(q) && (parleLoyer || /\b(habiter|vivre|loger)\b/.test(q)) && /\b(ou|communes?|villes?|villages?|quelles?)\b/.test(q);
    var moyen = /\bloyers?\b/.test(q) && /\b(combien|moyens?|prix|cout\w*)\b/.test(q);
    if (!moinsCher && !moyen) return null;
    var ligne = function (x) { return "- " + x[0] + " : " + eur(x[3]) + " par mois" + (x[2] ? ", capitale à environ " + x[2] + " minutes en transport public" : ""); };
    var ville = avec.filter(function (x) { return x[0] === "Luxembourg"; })[0];
    r.texte = (moinsCher ? "Les loyers moyens les plus bas pour un appartement :\n" + avec.slice(0, 5).map(ligne).join("\n")
      : "Tout dépend de la commune. Pour un appartement, la moyenne va de " + eur(avec[0][3]) + " par mois (" + avec[0][0] + ") à " + eur(avec[avec.length - 1][3]) + " (" + avec[avec.length - 1][0] + ").") +
      "\n\nÀ Luxembourg-Ville : " + eur(ville[3]) + ". Un chiffre existe pour " + avec.length + " communes sur " + C.communes.length + ". " + note +
      (moinsCher ? " Une moyenne basse vient souvent de logements plus petits." : "");
    r.page = { t: "Voir les loyers et les trajets de toutes les communes", u: "communes/loyers-et-trajets.html" };
    return r;
  }

  // Reponse locale, avec sources.
  function reponseLocale(question, profil) {
    var q = normaliser(question);

    var pp = petitePhrase(question, profil);
    if (pp) return pp;

    var ici = reponseLieu(q);
    if (ici) return ici;
    // « Loyer a Bonnevoie » : le chiffre publie est celui de la commune, on le dit.
    var citee = communeCitee(q), dedans = lieuxCites(q).cites.filter(function (l) { return !LIEUX_COMMUNS.test(l.mot); })[0];
    var lieu = dedans && dedans.c.length === 1 && nomVille(dedans.c[0]) !== dedans.nom && dedans.nom;
    if (dedans && dedans.c.length === 1 && (!citee || lieu && citee.mot === "luxembourg" || dedans.mot.length > citee.mot.length)) citee = { c: dedans.c[0], mot: dedans.mot, lieu: lieu };
    var loyer = loyerCommune(q, citee);
    if (loyer && citee && citee.lieu) loyer.texte = citee.lieu + partie(citee.c) + " Le chiffre est celui de toute la commune.\n\n" + loyer.texte;
    if (loyer) return loyer;
    // Le nom de la commune ne dit rien du sujet : « mon loyer a Esch est trop
    // cher » se cherche comme « mon loyer est trop cher ».
    if (citee) question = (" " + q + " ").replace(" " + citee.mot + " ", " ").trim() || question;
    // Un deuxieme lieu ne dit rien du sujet non plus : « je demenage de Belair a Esch ».
    if (citee && citee.lieu) lieuxCites(normaliser(question)).cites.forEach(function (l) {
      if (!LIEUX_COMMUNS.test(l.mot)) question = (" " + normaliser(question) + " ").replace(" " + l.mot + " ", " ").trim() || question;
    });

    // Intentions chiffrees renvoyees vers le simulateur.
    if (/(salaire|net|brut|combien.*gagne|paie)/.test(q) && /\d/.test(question)) {
      var nu = question.replace(/\s/g, "").replace(/(\d)[.'’](\d{3})(?!\d)/g, "$1$2"), m = nu.match(/(\d{4,7})/);
      if (m) {
        var brut = parseInt(m[1], 10);
        // On parle le plus souvent de son salaire par mois. « brut » est exigé : « 3 000 net » demande
        // le calcul inverse. Et 2027 est une année, sauf suivi de « brut » ou d'euros.
        var annee = brut >= 2020 && brut <= 2039 && (!/^(brut|euro|€)/i.test(nu.slice(m.index + 4)) || /en$/i.test(nu.slice(0, m.index)));
        var parMois = /\bbrut/.test(q) && !annee && (brut < 10000 || /\b(par mois|mensuel)/.test(q)) && !/\b(par an|annuel|loyer|bien|bon|correct|suffi\w*|assez|vivre)\b/.test(q);
        if (parMois) brut *= 12;
        if (brut >= 10000 && brut <= 2000000) {
          var comp = window.SIM.comparatif(brut, 12);
          var lignes = comp.map(function (c) {
            return c.label + " : " + Math.round(c.res.netMensuel).toLocaleString("fr-FR") + " € net par mois";
          });
          return {
            texte: "Pour " + (parMois ? (brut / 12).toLocaleString("fr-FR") + " € brut par mois" : brut.toLocaleString("fr-FR") + " € brut par an, sur 12 mois") + ", avec les règles de " + window.SIM.annee() + " :\n\n" +
              lignes.join("\n") + "\n\nCes montants correspondent à la retenue sur le seul salaire. " +
              "L'onglet Simulateur permet d'ajuster le nombre de mois, le régime des impatriés et les forfaits.",
            sources: [{ t: "Barème officiel ACD", u: "https://impotsdirects.public.lu/fr/baremes.html" }],
            fiches: ["impots_classes", "impatries"]
          };
        }
      }
    }

    var trouvee = chercherFaq(question), faq = trouvee && trouvee.item;
    var hits = rechercher(question, 3);
    var pertinent = hits.length && hits[0].score >= SEUIL;
    // La fiche couvre toute la question, la question voisine la moitie : la fiche.
    if (faq && pertinent && hits[0].score > trouvee.score * 10 + 2) faq = null;

    var toucheContrats = window.CONTRATS_KB &&
      /(assur|contrat|couvert|couverture|sinistre|franchise|indemnis|vole?\b|degat)/.test(q);

    if (!faq && !pertinent) {
      // Dire que l'on ne sait pas, et donner ou chercher, plutot qu'une reponse a cote.
      return {
        texte: "Le guide n'a pas de réponse sûre à cette question.\n\n" +
          (hits.length ? "Les fiches les plus proches sont proposées ci-dessous. " : "Essayez avec un ou deux mots simples. ") +
          "Pour une démarche officielle, le moteur de recherche de Guichet.lu couvre tous les sujets.",
        sources: [{ t: "Guichet.lu, toutes les démarches", u: "https://guichet.public.lu/fr/citoyens.html" }],
        fiches: hits.map(function (h) { return h.fiche.id; }),
        comparateur: toucheContrats
      };
    }

    var parts = [];
    // La question retrouvee est montree : la reponse est ecrite pour elle, et le
    // visiteur juge lui-meme si elle ressemble a la sienne.
    if (faq) parts.push("Question la plus proche : « " + faq.q + " »\n" + faq.a);

    var principale = pertinent ? hits[0].fiche : null;
    // La question retrouvee renvoie a sa propre fiche : c'est elle qui porte ses
    // sources, pas la fiche la mieux notee, qui peut parler d'autre chose.
    if (faq) {
      var sienne = window.KB.fiches.filter(function (f) { return f.id === faq.fiche; })[0];
      if (sienne) {
        principale = sienne;
        hits = [{ fiche: sienne }].concat(hits.filter(function (h) { return h.fiche !== sienne && h.score >= SEUIL; }));
        pertinent = true;
      }
    }
    if (principale && (!faq || faq.fiche !== principale.id)) {
      // Le corps peut contenir des sous-titres { h: ... } : on ne garde que les paragraphes.
      // Reponse courte : l'essentiel tient dans une bulle, la fiche donne le detail.
      var paras = (principale.corps || []).filter(function (p) { return typeof p === "string"; });
      parts.push("D'après la fiche « " + principale.titre + " » : " + resumer(passage(paras, racines(question)), 420));
    }
    if (principale && principale.aRetenir && principale.aRetenir.length) {
      parts.push("À retenir :\n" + principale.aRetenir.slice(0, 2)
        .map(function (x) { return "- " + x; }).join("\n"));
    }

    var srcs = [];
    if (principale && principale.sources) srcs = principale.sources.slice(0, 4); // les autres sont sur la fiche, ouverte par le bouton

    var r = {
      texte: parts.join("\n\n"),
      sources: srcs,
      fiches: pertinent ? hits.map(function (h) { return h.fiche.id; }) : []
    };
    // Question qui touche aux contrats d'assurance : proposer le comparateur.
    if (toucheContrats) r.comparateur = true;
    return r;
  }

  // ---------- Mode API ----------

  function contexteRag(question, profil) {
    var hits = rechercher(question, 4);
    if (!hits.length) hits = fichesPourProfil(profil).slice(0, 3).map(function (f) { return { fiche: f }; });
    return hits.map(function (h) {
      var f = h.fiche;
      return "### " + f.titre + " (" + f.cat + ")\n" + f.resume + "\n" +
        (f.corps || []).map(function (p) {
          return typeof p === "string" ? p : (p && p.h) || "";
        }).join("\n") +
        (f.aRetenir ? "\nA retenir : " + f.aRetenir.join(" ") : "") +
        (f.sources ? "\nSources : " + f.sources.map(function (s) { return s.t + " " + s.u; }).join(" | ") : "");
    }).join("\n\n");
  }

  function testerApi() {
    if (apiDisponible !== null) return Promise.resolve(apiDisponible);
    // Le relais tourne en local : hors localhost (site publie en statique),
    // inutile d'essayer, on reste en mode local sans bruit dans la console.
    var h = window.location.hostname;
    if (API_BASE.indexOf("localhost") !== -1 &&
        h !== "localhost" && h !== "127.0.0.1" && h !== "") {
      apiDisponible = false;
      return Promise.resolve(false);
    }
    return fetch(API_BASE + "/sante", { method: "GET" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { apiDisponible = !!(j && j.ok); return apiDisponible; })
      .catch(function () { apiDisponible = false; return false; });
  }

  function reponseApi(question, profil, historique) {
    var ctx = contexteRag(question, profil);
    return fetch(API_BASE + "/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: question,
        profil: decrireProfil(profil),
        contexte: ctx,
        historique: (historique || []).slice(-6)
      })
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (j) {
      var hits = rechercher(question, 3);
      return {
        texte: j.reponse,
        sources: hits.length && hits[0].fiche.sources ? hits[0].fiche.sources : [],
        fiches: hits.map(function (h) { return h.fiche.id; }),
        via: "api"
      };
    });
  }

  // ---------- Point d'entree unique ----------

  function repondre(question, profil, historique) {
    // Une question en anglais, en portugais, en allemand ou en italien reçoit sa réponse
    // dans cette langue, tirée des fiches traduites. En cas de panne, le français répond.
    var l = window.LANGUES && window.LANGUES.detecter(question);
    if (l) return window.LANGUES.repondre(question, l, "").then(function (r) { r.via = "local"; return r; }, function () { return reponseLocale(question, profil); });
    return testerApi().then(function (ok) {
      if (!ok) {
        var r = reponseLocale(question, profil);
        r.via = "local";
        return r;
      }
      return reponseApi(question, profil, historique).catch(function () {
        var r = reponseLocale(question, profil);
        r.via = "local (api indisponible)";
        return r;
      });
    });
  }

  return {
    CHAMPS: CHAMPS,
    afficher: afficher,
    // Les mots porteurs de sens d'une question, sans accents : servent au
    // surlignage du passage correspondant dans la fiche ouverte.
    termesUtiles: function (q) { return mots(q); },
    champs: function () { return CHAMPS; },
    afficher: afficher,
    profilVide: profilVide,
    prochainChamp: prochainChamp,
    profilComplet: profilComplet,
    decrireProfil: decrireProfil,
    fichesPourProfil: fichesPourProfil,
    rechercher: rechercher,
    repondre: repondre,
    reponseLocale: reponseLocale,
    testerApi: testerApi,
    setApiBase: function (u) { API_BASE = u; apiDisponible = null; }
  };
})();
