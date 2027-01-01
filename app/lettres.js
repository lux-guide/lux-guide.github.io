// Des lettres prêtes : le catalogue, et la page lettres/ qui le rend vivant.
//
// Le même texte sert deux fois. _outils/pages.js charge ce fichier pour écrire
// lettres/index.html avec les modèles à trous : la page se lit sans script, et les
// moteurs la trouvent. Dans le navigateur, une lettre choisie reçoit son
// formulaire, et le modèle se remplit à mesure.
//
// Rien n'est envoyé ni gardé : un nom et une adresse ne vont même pas dans le
// stockage du navigateur. Fermer la page efface tout.
//
// Chaque règle (délai, forme, mentions) vient de la page citée dans `sources`, lue
// le 27 décembre 2026. Une lettre ne cite un article que si la loi a été lue.

(function (racine) {
  "use strict";
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var G = "https://guichet.public.lu/fr/citoyens/";
  var S = {
    finbail: { t: "Logement.lu, questions sur le bail à loyer (page lue le 28 décembre 2026)", u: "https://logement.public.lu/fr/proprietaire/logement-location/faq-bail-a-loyer.html" },
    bail: { t: "Guichet.lu, résilier ou céder un bail (page lue le 27 décembre 2026)", u: G + "logement/location/contrat-litige/resiliation-bail.html" },
    loi: { t: "Loi modifiée du 21 septembre 2006 sur le bail à usage d'habitation (texte lu le 27 décembre 2026)", u: "https://logement.public.lu/dam-assets/documents/legislation/lois/bl-loi-modifiee-du-21-09-2006.pdf" },
    loyers: { t: "Guichet.lu, litige sur le loyer ou les charges (page lue le 27 décembre 2026)", u: G + "logement/location/contrat-litige/regler-litige-fixation-loyer.html" },
    salaire: { t: "ITM, réagir à un salaire non payé (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/remuneration/a/a11.html" },
    paie: { t: "ITM, date de paiement du salaire (page lue le 27 décembre 2026)", u: "https://itm.public.lu/fr/questions-reponses/droit-travail/remuneration/a/a9.html" },
    demission: { t: "Guichet.lu, démissionner avec préavis (page lue le 27 décembre 2026)", u: G + "travail/fin-contrat/demission/resiliation-contrat-preavis.html" },
    motifs: { t: "Guichet.lu, demander les motifs d'un licenciement (page lue le 27 décembre 2026)", u: G + "travail/fin-contrat/licenciement/motifs-licenciement.html" },
    certificat: { t: "Guichet.lu, demander un certificat de travail (page lue le 27 décembre 2026)", u: G + "travail/fin-contrat/demission/certificat-travail.html" },
    parental: { t: "Guichet.lu, congé parental (page lue le 27 décembre 2026)", u: G + "travail/conges-jours-feries/situation-personnelle/conge-parental.html" },
    ilr: { t: "ILR, service de médiation (page lue le 27 décembre 2026)", u: "https://www.ilr.lu/mediation/" },
    caa: { t: "Commissariat aux assurances, résolution des litiges (page lue le 27 décembre 2026)", u: "https://www.caa.lu/fr/consommateurs/resolution-extrajudiciaire-des-litiges" },
    assurance: { t: "Loi modifiée du 27 juillet 1997 sur le contrat d'assurance, articles 38 et 39 (texte lu le 27 décembre 2026)", u: "https://www.caa.lu/uploads/documents/files/Loi_ContratAssurance_1997-07-27_coord_2025-11-25.pdf" },
    conso: { t: "Code de la consommation, article L. 211-3 (texte lu le 1er janvier 2027)", u: "https://legilux.public.lu/eli/etat/leg/code/consommation/20251125" }
  };

  // ---------- Dates ----------
  // Une date de formulaire est « 2027-01-31 ». Tout se calcule en jours civils,
  // sans fuseau.
  function lire(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ""); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function dit(d) { return (d.getDate() === 1 ? "1er" : d.getDate()) + " " + MOIS[d.getMonth()] + " " + d.getFullYear(); }
  // Le 31 mai moins trois mois est le 28 février, pas le 3 mars.
  function mois(d, n) {
    var r = new Date(d.getFullYear(), d.getMonth() + n, 1), fin = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(d.getDate(), fin)); return r;
  }
  function jours(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  // « 1 650 », « 1.650 » et « 1,650 » valent 1650 ; « 1650,50 » et « 1,650.50 », non.
  function nombre(t) {
    var x = String(t || "").replace(/[\s\u00a0\u202f'€]/g, ""), d = Math.max(x.lastIndexOf(","), x.lastIndexOf("."));
    if (/^\d{1,3}(\.\d{3})+$|^\d{1,3}(,\d{3})+$/.test(x)) x = x.replace(/[.,]/g, "");
    else if (d >= 0) x = x.slice(0, d).replace(/[.,]/g, "") + "." + x.slice(d + 1);
    var n = parseFloat(x); return isFinite(n) ? n : null;
  }
  function euros(n) { var p = n.toFixed(2).split("."); return p[0].replace(/\B(?=(\d{3})+$)/g, "\u00a0") + (p[1] === "00" ? "" : "," + p[1]) + "\u00a0€"; }

  // Un trou du modèle : \u0001libellé\u0002. La page le surligne, la copie met des
  // crochets.
  function trou(t) { return "\u0001" + t + "\u0002"; }

  var RECOMMANDE = "En recommandé avec avis de réception. Gardez une copie de la lettre, le reçu et l'avis.";
  var ADRESSE = ["logement", "Adresse du logement loué", "texte"];

  // champs : [clé, libellé, type, options ou aide]. v(clé) rend la valeur ou le trou.
  // delai(lire, auj) rend { t: phrase, alerte: vrai si c'est trop tard ou trop tôt }, avec
  // k et p, le cas et ses valeurs : la même phrase s'écrit ainsi dans les autres langues
  // (_outils/lettres_langues.js, « dl »).
  var LETTRES = [
    { id: "conge-bail", groupe: "Logement", titre: "Quitter son logement", court: "Donner congé à la fin du bail",
      a: "Le propriétaire", quand: "Votre bail arrive à son terme et vous ne voulez pas le renouveler.",
      champs: [ADRESSE, ["fin", "Date de fin écrite dans le bail", "date"], ["preavis", "Préavis écrit dans le bail", "choix", [["3", "3 mois"], ["4", "4 mois"], ["6", "6 mois"]]]],
      delai: function (g, auj) {
        var f = lire(g("fin")); if (!f) return null;
        var l = mois(f, -g("preavis"));
        return l < auj ? { k: "tard", p: [f, l], alerte: true, t: "Pour un bail qui finit le " + dit(f) + ", le congé devait être donné avant le " + dit(l) + ". Une fois cette date passée, le bail continue sans date de fin et vous pouvez partir avec trois mois de préavis. Pour partir plus vite, proposez un accord." }
          : { k: "ok", p: [l], t: "Votre propriétaire doit avoir la lettre au plus tard le " + dit(l) + ". Postez-la au moins une semaine avant." };
      },
      objet: function () { return "Congé du bail à son échéance"; },
      corps: function (v) {
        return ["Je loue le logement situé " + v("logement") + ".",
          "Je vous informe que je ne souhaite pas renouveler ce bail. Je vous donne congé pour son échéance, le " + v("fin") + ", en respectant le préavis de " + v("preavis") + " mois.",
          "Je vous propose de fixer ensemble la date de l'état des lieux de sortie et de la remise des clés. Je vous communiquerai ma nouvelle adresse pour la restitution de la garantie locative.",
          "Merci de me confirmer la bonne réception de ce congé."];
      },
      regles: ["Le préavis est de trois mois, davantage si le contrat le prévoit.", "Cette lettre sert pour la première période du bail, qui se termine à la date écrite. Ensuite le bail continue sans date de fin : vous pouvez partir quand vous voulez, avec trois mois de préavis. Indiquez alors votre date de départ à la place de la date de fin.", "En colocation, si tout le monde part, tous les colocataires signent."],
      envoi: RECOMMANDE, sources: [S.bail, S.finbail], fiche: ["demenager", "Changer de logement"] },

    { id: "depart-accord", groupe: "Logement", titre: "Partir avant la fin du bail", court: "Proposer un accord et un remplaçant",
      a: "Le propriétaire", quand: "Vous devez partir plus tôt que prévu et vous cherchez un accord.",
      champs: [ADRESSE, ["depart", "Date de départ souhaitée", "date"]],
      objet: function () { return "Demande de fin de bail d'un commun accord"; },
      corps: function (v) {
        return ["Je loue le logement situé " + v("logement") + ".",
          "Je souhaite quitter ce logement le " + v("depart") + ", avant le terme du bail. Je vous propose d'y mettre fin d'un commun accord.",
          "Pour que vous n'ayez pas de loyer perdu, je peux chercher un locataire remplaçant et organiser les visites.",
          "Si vous êtes d'accord, nous pourrions fixer par écrit la date de libération du logement, celle de l'état des lieux de sortie et celle de la remise des clés, puis signer ce document tous les deux.",
          "Je vous remercie de me donner votre réponse par écrit."];
      },
      regles: ["Le propriétaire n'est pas obligé d'accepter. Tant que rien n'est signé, le bail continue.", "L'accord se met par écrit, signé par les deux.", "Relisez le bail : il peut interdire de céder le contrat."],
      envoi: "Un courriel suffit pour ouvrir la discussion. L'accord final, lui, se signe.", sources: [S.bail], fiche: ["demenager", "Changer de logement"] },

    { id: "quitter-colocation", groupe: "Logement", titre: "Quitter une colocation", court: "Partir seul, les autres restent",
      a: "Le propriétaire et chaque colocataire", quand: "Vous partez avant la fin du bail et les autres colocataires restent.",
      champs: [ADRESSE, ["envoi", "Date d'envoi", "date"]],
      delai: function (g) { var d = lire(g("envoi")); return d && { k: "ok", p: [mois(d, 3)], t: "Votre préavis de trois mois se termine autour du " + dit(mois(d, 3)) + ". Lancez la recherche d'un remplaçant dans les 15 jours." }; },
      objet: function () { return "Départ d'un colocataire, préavis de trois mois"; },
      corps: function (v) {
        return ["Je suis colocataire du logement situé " + v("logement") + ".",
          "Je vous informe de mon départ de la colocation, avec un préavis de trois mois à partir de la notification de cette lettre.",
          "Je recherche un colocataire remplaçant et je vous présenterai les candidats. Je garderai la preuve des annonces publiées.",
          "Si tout le monde accepte le nouveau colocataire, je vous propose de signer un avenant au bail.",
          "Cette lettre est adressée le même jour au propriétaire et à tous les colocataires."];
      },
      regles: ["Le propriétaire et les colocataires sont prévenus en même temps.", "Il faut trouver un remplaçant, ou prouver une recherche active : par exemple une annonce dans deux médias immobiliers luxembourgeois dans les 15 jours.", "Sans remplaçant ni preuve de recherche, vous restez engagé jusqu'à trois mois après la fin du préavis."],
      envoi: "Au propriétaire, en recommandé avec avis de réception. Faites signer un double aux colocataires.", sources: [S.bail, S.loi], fiche: ["demenager", "Changer de logement"] },

    { id: "garantie", groupe: "Logement", titre: "Récupérer sa garantie", court: "Mise en demeure du propriétaire",
      a: "Le propriétaire", quand: "Vous avez rendu les clés et la garantie ne revient pas.",
      champs: [ADRESSE, ["cles", "Date de remise des clés", "date"], ["part", "Ce que vous réclamez", "choix", [["moitie", "La première moitié"], ["solde", "Le solde"]]], ["montant", "Montant réclamé, en euros", "nombre"], ["iban", "Votre IBAN (facultatif)", "option"]],
      delai: function (g, auj) {
        var c = lire(g("cles")); if (!c) return null;
        if (g("part") === "solde") return { k: "solde", t: "Le solde est dû un mois après les décomptes de charges, ou après l'approbation des comptes de l'immeuble en copropriété. Demandez où ils en sont avant d'envoyer." };
        var l = mois(c, 1);
        return l > auj ? { k: "tot", p: [l], alerte: true, t: "Il est encore tôt : la première moitié est due au plus tard le " + dit(l) + "." } : { k: "ok", p: [l], t: "La première moitié était due au plus tard le " + dit(l) + ". Vous pouvez envoyer la mise en demeure." };
      },
      objet: function () { return "Mise en demeure, restitution de la garantie locative"; },
      corps: function (v, g) {
        var solde = g("part") === "solde", iban = g("iban");
        return ["J'ai loué le logement situé " + v("logement") + " et je vous ai remis les clés le " + v("cles") + ".",
          solde ? "Le solde de ma garantie locative, soit " + v("montant") + ", ne m'a pas été restitué dans le délai prévu par la loi."
            : "L'état des lieux de sortie est conforme à celui d'entrée et aucun loyer n'est dû. La moitié de la garantie locative, soit " + v("montant") + ", devait m'être restituée au plus tard un mois après la remise des clés. Je ne l'ai pas reçue.",
          "Par la présente, je vous mets en demeure de me restituer cette somme" + (iban ? " sur le compte " + iban : "") + ".",
          "Je vous rappelle que, selon l'article 5 de la loi modifiée du 21 septembre 2006 sur le bail à usage d'habitation, la somme due est majorée de 10 % du loyer mensuel pour chaque période mensuelle commencée en retard à partir de cette mise en demeure.",
          "Si vous retenez une partie de la garantie, merci de m'envoyer les pièces qui la justifient. À défaut de paiement, je saisirai la justice de paix."];
      },
      regles: ["La moitié revient dans le mois qui suit la remise des clés, si l'état des lieux est conforme et qu'aucun loyer n'est dû.", "La majoration de 10 % du loyer par mois commencé ne court qu'à partir de cette lettre recommandée.", "Le propriétaire doit justifier par des pièces tout ce qu'il retient."],
      envoi: "Obligatoirement en recommandé avec avis de réception : c'est lui qui fait courir la majoration.", sources: [S.loi], fiche: ["demenager", "Changer de logement"] },

    { id: "hausse-loyer", groupe: "Logement", titre: "Refuser une hausse de plus de 10 %", court: "Réclamation sur le nouveau loyer",
      a: "Le propriétaire", quand: "Votre loyer vient d'augmenter de plus de 10 %.",
      champs: [ADRESSE, ["ancien", "Ancien loyer hors charges, en euros", "nombre"], ["nouveau", "Nouveau loyer demandé, en euros", "nombre"], ["effet", "La hausse s'applique à partir du", "date"]],
      delai: function (g) {
        var a = nombre(g("ancien")), n = nombre(g("nouveau")); if (!a || !n) return null;
        var m = a * 1.1;
        return n > m + 0.005 ? { k: "ok", p: [{ pct: Math.round((n / a - 1) * 1000) / 10 }, m, n - m], t: "La hausse est de " + String(Math.round((n / a - 1) * 1000) / 10).replace(".", ",") + " %. Le loyer ne peut pas dépasser " + euros(m) + " : " + euros(n - m) + " par mois ne sont pas dus après votre réclamation." }
          : { k: "non", alerte: true, t: "La hausse ne dépasse pas 10 %. Cette lettre ne s'applique pas, mais vous pouvez contester le loyer lui-même." };
      },
      objet: function () { return "Réclamation sur une hausse de loyer supérieure à 10 %"; },
      corps: function (v, g) {
        var a = nombre(g("ancien"));
        return ["Je loue le logement situé " + v("logement") + ". Mon loyer est passé de " + v("ancien") + " à " + v("nouveau") + " par mois à partir du " + v("effet") + ".",
          "Selon l'article 3 de la loi modifiée du 21 septembre 2006 sur le bail à usage d'habitation, la hausse du loyer ne peut pas dépasser 10 %.",
          "Par cette réclamation, je vous informe que la part qui dépasse cette limite n'est plus due à partir du prochain loyer. Je paierai donc au plus " + (a ? euros(a * 1.1) : trou("ancien loyer plus 10 %")) + " par mois, hors charges.",
          "Cette lettre ne vaut pas accord sur le reste de l'augmentation."];
      },
      regles: ["La hausse ne peut pas dépasser 10 %.", "Le loyer ne s'adapte que tous les deux ans.", "La part en trop n'est plus due à partir du premier loyer qui suit la réclamation : elle ne revient pas en arrière."],
      envoi: RECOMMANDE, sources: [S.loi], fiche: ["bail", "Louer un logement"] },

    { id: "contester-loyer", groupe: "Logement", titre: "Contester son loyer ou ses charges", court: "La lettre avant la commission des loyers",
      a: "Le propriétaire", quand: "Le loyer ou les charges vous semblent trop élevés et la discussion n'aboutit pas.",
      champs: [ADRESSE, ["debut", "Début de la location", "date"], ["quoi", "Vous contestez", "choix", [["le loyer", "Le loyer"], ["les charges", "Les charges"], ["le loyer et les charges", "Les deux"]]], ["montant", "Montant actuel par mois, en euros", "nombre"], ["raison", "Pourquoi, en une phrase", "texte"], ["envoi", "Date d'envoi", "date"]],
      delai: function (g) {
        var d = lire(g("debut")), e = lire(g("envoi")); if (!d || !e) return null;
        var six = mois(d, 6), un = mois(e, 1), l = six > un ? six : un;
        return { k: six > un ? "six" : "un", p: [l], t: "Sans accord, vous pourrez saisir la commission des loyers à partir du " + dit(l) + (six > un ? ", six mois après le début de la location." : ", un mois après cette lettre.") };
      },
      objet: function (g) { return "Contestation : " + g("quoi"); },
      corps: function (v, g) {
        return ["Je loue le logement situé " + v("logement") + " depuis le " + v("debut") + ". Je paie actuellement " + v("montant") + " par mois.",
          "Je conteste " + g("quoi") + " pour la raison suivante : " + v("raison") + ".",
          "Je vous propose de trouver un arrangement. Merci de m'envoyer le détail du calcul du loyer et, pour les charges, le décompte et ses pièces.",
          "Sans accord dans un délai d'un mois, j'ai l'intention de saisir la commission des loyers de la commune d'une demande en réduction."];
      },
      regles: ["Cette lettre est obligatoire : sans elle, la commission refuse la demande.", "Il faut ensuite attendre un mois, et que la location ait commencé depuis au moins six mois.", "La demande se dépose au collège des bourgmestre et échevins, avec le bail et une copie de cette lettre."],
      envoi: "De préférence en recommandé avec avis de réception. Vous joindrez la copie à votre dossier.", sources: [S.loyers], fiche: ["bail", "Louer un logement"] },

    { id: "salaire-impaye", groupe: "Travail", titre: "Réclamer un salaire non payé", court: "Mise en demeure de l'employeur",
      a: "L'employeur", quand: "Le dernier jour du mois est passé et votre salaire n'est pas arrivé.",
      champs: [["mois", "Salaire de quel mois", "texte"], ["montant", "Somme due, en euros", "nombre"], ["jours", "Délai laissé à l'employeur", "choix", [["8", "8 jours"], ["15", "15 jours"]]], ["envoi", "Date d'envoi", "date"]],
      delai: function (g) {
        var e = lire(g("envoi")); if (!e) return null;
        return { k: "ok", p: [jours(e, Number(g("jours")) || 8)], t: "Sans paiement le " + dit(jours(e, Number(g("jours")) || 8)) + ", vous pourrez porter plainte à l'ITM ou saisir le tribunal du travail." };
      },
      objet: function () { return "Mise en demeure : salaire non payé"; },
      corps: function (v, g) {
        return ["Je n'ai pas reçu mon salaire de " + v("mois") + ", soit " + v("montant") + ". Selon l'article L. 221-1 du Code du travail, il devait être payé au plus tard le dernier jour du mois.",
          "Je vous mets en demeure de me verser cette somme dans un délai de " + (Number(g("jours")) || 8) + " jours à partir de la date de cette lettre.",
          "Sans paiement dans ce délai, je porterai plainte à l'Inspection du travail et des mines ou je saisirai le tribunal du travail."];
      },
      regles: ["Le salaire est dû chaque mois, au plus tard le dernier jour du mois. À la fin du contrat, le solde est dû dans les 5 jours.", "Laissez un délai de 8 ou 15 jours avant d'aller plus loin.", "Vous avez trois ans pour réclamer un salaire. La lettre n'arrête pas ce délai : seule une action en justice le fait."],
      envoi: RECOMMANDE, sources: [S.salaire, S.paie], fiche: ["contrat_travail", "Contrat, essai et préavis"] },

    { id: "demission", groupe: "Travail", titre: "Démissionner", court: "CDI, avec préavis",
      a: "L'employeur", quand: "Vous quittez un contrat à durée indéterminée, après la période d'essai.",
      champs: [["poste", "Votre poste", "texte"], ["anciennete", "Votre ancienneté", "choix", [["1", "Moins de 5 ans"], ["2", "De 5 à moins de 10 ans"], ["3", "10 ans ou plus"]]], ["envoi", "Date d'envoi", "date"]],
      delai: function (g) {
        var p = preavis(g); if (!p) return null;
        return { k: p.debut.getDate() === 1 ? "apres" : "ok", p: [p.debut, p.fin], t: "Le préavis commence le " + dit(p.debut) + " et se termine le " + dit(p.fin) + "." + (p.debut.getDate() === 1 ? " Une lettre postée avant le 15 du mois l'aurait fait commencer le 15." : "") };
      },
      objet: function () { return "Démission avec préavis"; },
      corps: function (v, g) {
        var p = preavis(g);
        return ["Je vous informe de ma décision de démissionner de mon poste de " + v("poste") + ", avec préavis.",
          "Compte tenu de mon ancienneté, le préavis est de " + v("anciennete") + " mois. Il commence le " + (p ? dit(p.debut) : trou("début du préavis")) + " et mon contrat prend fin le " + (p ? dit(p.fin) : trou("fin du préavis")) + ".",
          "À la fin du contrat, merci de me remettre un certificat de travail, ma dernière fiche de salaire et le solde de mes congés non pris."];
      },
      regles: ["Préavis : un mois avant 5 ans d'ancienneté, deux mois de 5 à 10 ans, trois mois à partir de 10 ans.", "Postée avant le 15, la lettre fait commencer le préavis le 15. Postée à partir du 15, il commence le 1er du mois suivant.", "Vous n'avez pas à donner de raison. Une démission ne se reprend pas sans l'accord de l'employeur.", "En CDD ou pendant l'essai, les règles sont différentes : lisez la source avant d'écrire."],
      envoi: "En recommandé, ou en mains propres avec un double signé par l'employeur.", sources: [S.demission], fiche: ["contrat_travail", "Contrat, essai et préavis"] },

    { id: "motifs-licenciement", groupe: "Travail", titre: "Demander les motifs d'un licenciement", court: "Dans le mois qui suit",
      a: "L'employeur", quand: "Vous avez été licencié avec préavis, avec ou sans explication.",
      champs: [["recue", "Lettre de licenciement reçue le", "date"]],
      delai: function (g, auj) {
        var r = lire(g("recue")); if (!r) return null; var l = mois(r, 1);
        return l < auj ? { k: "tard", p: [l], alerte: true, t: "Le délai d'un mois s'est terminé le " + dit(l) + ". Demandez conseil sans attendre : le délai pour aller au tribunal est court lui aussi." } : { k: "ok", p: [l], t: "À envoyer au plus tard le " + dit(l) + "." };
      },
      objet: function () { return "Demande des motifs de mon licenciement"; },
      corps: function (v) {
        return ["J'ai reçu le " + v("recue") + " la lettre par laquelle vous mettez fin à mon contrat de travail avec préavis.",
          "Je vous demande de m'indiquer, par lettre recommandée et dans le délai légal d'un mois, les motifs exacts et concrets de ce licenciement.",
          "Je réserve tous mes droits."];
      },
      regles: ["Vous avez un mois à partir de la réception du licenciement.", "Demandez-les même si la lettre en donne déjà : c'est alors à l'employeur de prouver qu'ils sont réels.", "L'employeur a un mois pour répondre. Sans réponse, le licenciement est abusif.", "Cette demande ne vaut pas pour une rupture pendant la période d'essai."],
      envoi: "En recommandé, sans attendre la fin du mois.", sources: [S.motifs], fiche: ["contrat_travail", "Contrat, essai et préavis"] },

    { id: "certificat-travail", groupe: "Travail", titre: "Demander un certificat de travail", court: "À la fin d'un contrat",
      a: "L'employeur", quand: "Votre contrat se termine, quelle qu'en soit la raison.",
      champs: [["entree", "Entrée en service", "date"], ["sortie", "Fin du contrat", "date"], ["poste", "Poste ou postes occupés", "texte"]],
      objet: function () { return "Demande de certificat de travail"; },
      corps: function (v) {
        return ["J'ai travaillé dans votre entreprise du " + v("entree") + " au " + v("sortie") + " comme " + v("poste") + ".",
          "Je vous demande de me délivrer un certificat de travail qui indique la date de mon entrée en service, celle de ma sortie, la nature des emplois occupés et leurs périodes.",
          "Je vous remercie de me l'envoyer à l'adresse ci-dessus."];
      },
      regles: ["L'employeur doit le délivrer, mais seulement si vous le demandez.", "Aucune mention défavorable ne peut y figurer.", "Pour un CDD, il est délivré au moins huit jours avant la fin du contrat."],
      envoi: "Un courriel ou une lettre simple suffit. En cas de silence, passez au recommandé.", sources: [S.certificat], fiche: ["contrat_travail", "Contrat, essai et préavis"] },

    { id: "conge-parental", groupe: "Travail", titre: "Demander un congé parental", court: "Premier ou second congé, à plein temps",
      a: "L'employeur", quand: "Vous attendez un enfant, ou le vôtre a moins de six ans.",
      champs: [["rang", "Quel congé", "choix", [["1", "Le premier, après la maternité"], ["2", "Le second, avant les 6 ans"]]], ["enfant", "Prénom de l'enfant, ou « à naître »", "texte"], ["maternite", "Début du congé de maternité", "date", "1"], ["debut", "Début souhaité du congé parental", "date"], ["duree", "Durée", "choix", [["4", "4 mois"], ["6", "6 mois"]]]],
      delai: function (g, auj) {
        var un = g("rang") === "1", d = lire(g(un ? "maternite" : "debut")); if (!d) return null;
        var l = mois(d, un ? -2 : -4);
        return { k: l < auj ? "tard" : un ? "un" : "deux", p: [l], alerte: l < auj, t: (l < auj ? "Le délai est dépassé : la demande devait partir avant le " + dit(l) + ". Contactez l'employeur et la Caisse pour l'avenir des enfants." : "À envoyer au plus tard le " + dit(l) + ", " + (un ? "deux mois avant le congé de maternité." : "quatre mois avant le début du congé.")) };
      },
      objet: function (g) { return "Demande de " + (g("rang") === "1" ? "premier" : "second") + " congé parental à plein temps"; },
      corps: function (v, g) {
        var un = g("rang") === "1";
        return ["Je vous demande un congé parental à plein temps de " + v("duree") + " mois pour mon enfant (" + v("enfant") + "), à partir du " + v("debut") + ".",
          un ? "Il s'agit du congé parental consécutif au congé de maternité (1er congé parental). Le congé de maternité commence le " + v("maternite") + "."
            : "Il s'agit du congé parental à prendre avant le 6e anniversaire de l'enfant (2e congé parental).",
          "Merci de me confirmer votre accord par écrit et de compléter la partie du formulaire réservée à l'employeur, à remettre à la Caisse pour l'avenir des enfants."];
      },
      regles: ["Premier congé : la demande part deux mois avant le congé de maternité. L'employeur ne peut ni le refuser ni le reporter.", "Second congé : quatre mois avant le début souhaité. L'employeur peut le reporter dans certains cas.", "Un congé à mi-temps ou fractionné demande l'accord de l'employeur : adaptez alors la lettre.", "Un des deux parents prend le premier congé après la maternité, sinon il est perdu."],
      envoi: RECOMMANDE, sources: [S.parental], fiche: ["conge_parental", "Congé parental"] },

    { id: "contester-facture", groupe: "Quotidien", titre: "Contester une facture", court: "Énergie, internet, assurance, achat",
      a: "Le professionnel", quand: "Une facture est fausse ou un service n'a pas été rendu.",
      champs: [["type", "De qui vient la facture", "choix", [["ilr", "Énergie, télécom ou poste"], ["caa", "Assurance"], ["cssf", "Banque"], ["autre", "Un autre professionnel"]]], ["reference", "Numéro de client ou de facture", "texte"], ["dateFacture", "Date de la facture", "date"], ["montant", "Montant contesté, en euros", "nombre"], ["raison", "Pourquoi, en une phrase", "texte"]],
      delai: function (g) {
        return { k: g("type"), t: { ilr: "Sans réponse après environ deux semaines, la médiation de l'ILR est gratuite.", caa: "Sans réponse satisfaisante dans les 90 jours, le Commissariat aux assurances examine le litige gratuitement.", cssf: "Sans réponse satisfaisante, l'organisme à saisir est la CSSF.", autre: "Sans accord, le Médiateur de la consommation est gratuit." }[g("type")] };
      },
      objet: function (g) { return "Réclamation, " + (g("reference") ? "référence " + g("reference") : "facture contestée"); },
      corps: function (v, g) {
        var m = { ilr: "le service de médiation de l'Institut luxembourgeois de régulation", caa: "le Commissariat aux assurances", cssf: "la Commission de surveillance du secteur financier", autre: "le Médiateur de la consommation" }[g("type")];
        return ["Je conteste la facture du " + v("dateFacture") + " (référence " + v("reference") + "), pour un montant de " + v("montant") + ".",
          "La raison est la suivante : " + v("raison") + ".",
          "Je vous demande de corriger cette facture, ou de m'expliquer par écrit comment elle a été calculée.",
          "Sans réponse satisfaisante de votre part, je m'adresserai à " + m + "."];
      },
      regles: ["Un appel ne compte pas comme une réclamation : il faut un écrit.", "Joignez la facture et les preuves : relevé de compteur, contrat, photos.", "Tous les médiateurs demandent d'abord cette réclamation écrite."],
      envoi: "Un courriel daté convient pour l'énergie, les télécoms et la poste. Gardez la preuve d'envoi.", sources: [S.ilr, S.caa], fiche: ["reclamation", "Contester une facture ou un service"] },

    { id: "resilier-assurance", groupe: "Quotidien", titre: "Résilier une assurance", court: "Auto, habitation, à l'échéance",
      a: "L'assureur", quand: "Vous changez d'assureur ou vous n'avez plus besoin du contrat.",
      champs: [["contrat", "Assurance concernée", "texte"], ["numero", "Numéro de contrat", "texte"], ["echeance", "Prochaine échéance de la prime", "date"]],
      delai: function (g, auj) {
        var e = lire(g("echeance")); if (!e) return null; var l = jours(e, -30);
        return l < auj ? { k: "tard", p: [l], alerte: true, t: "Le préavis de trente jours est dépassé depuis le " + dit(l) + " : le contrat repart en général pour un an." } : { k: "ok", p: [l], t: "À envoyer avant le " + dit(l) + ", trente jours avant l'échéance." };
      },
      objet: function (g) { return "Résiliation du contrat" + (g("numero") ? " n° " + g("numero") : ""); },
      corps: function (v) {
        return ["Je souhaite résilier mon contrat d'assurance " + v("contrat") + ", numéro " + v("numero") + ", à sa prochaine échéance, le " + v("echeance") + ".",
          "Je respecte pour cela le préavis de trente jours avant l'échéance de la prime.",
          "Merci de me confirmer par écrit la date de fin du contrat, et de m'envoyer mon relevé de sinistres s'il s'agit d'une assurance automobile."];
      },
      regles: ["Le contrat se résilie chaque année, trente jours avant l'échéance de la prime.", "Pour une voiture, signez le nouveau contrat avant de quitter l'ancien : l'assurance est obligatoire.", "Une assurance vie ou maladie suit d'autres règles."],
      envoi: "En recommandé, ou remise contre récépissé.", sources: [S.assurance], fiche: ["assurance_auto", "Assurer sa voiture"] },

    { id: "resilier-abonnement", groupe: "Quotidien", titre: "Résilier un abonnement", court: "Salle de sport, magazine, service en ligne",
      a: "Le club ou l'entreprise", quand: "Vous ne voulez pas que l'abonnement continue après la période en cours.",
      champs: [["service", "Abonnement concerné", "texte"], ["numero", "Numéro de membre ou de contrat", "texte"], ["fin", "Fin de la période en cours", "date"], ["preavis", "Préavis écrit dans le contrat", "choix", [["1", "1 mois"], ["2", "2 mois"], ["3", "3 mois"]]]],
      delai: function (g, auj) {
        var e = lire(g("fin")); if (!e) return null; var l = mois(e, -g("preavis"));
        return l < auj ? { k: "tard", p: [l], alerte: true, t: "Le préavis est dépassé depuis le " + dit(l) + " : l'abonnement peut repartir, mais pas pour plus d'un an." } : { k: "ok", p: [l], t: "À envoyer pour que la lettre arrive avant le " + dit(l) + "." };
      },
      objet: function (g) { return "Résiliation de mon abonnement" + (g("numero") ? " n° " + g("numero") : ""); },
      corps: function (v) {
        return ["Je résilie mon abonnement " + v("service") + ", numéro " + v("numero") + ", pour la fin de la période en cours, le " + v("fin") + ".",
          "Je vous demande de ne pas le renouveler et de ne plus rien prélever pour la période qui suit cette date.",
          "Merci de me confirmer par écrit la date de fin de l'abonnement."];
      },
      regles: ["Le contrat dit jusqu'à quand vous êtes engagé et combien de temps avant il faut prévenir.", "Une clause qui renouvelle le contrat pour plus d'un an est abusive : elle ne compte pas.", "Pour internet ou le téléphone, d'autres règles s'appliquent."],
      envoi: "En recommandé avec avis de réception, sauf si le contrat prévoit plus simple.", sources: [S.conso], fiche: ["cout_vie", "Salaire, coût de la vie et indexation"] }
  ];

  function preavis(g) {
    var e = lire(g("envoi")); if (!e) return null;
    var debut = e.getDate() < 15 ? new Date(e.getFullYear(), e.getMonth(), 15) : new Date(e.getFullYear(), e.getMonth() + 1, 1);
    return { debut: debut, fin: jours(mois(debut, +g("anciennete")), -1) };
  }

  // Compose la lettre : des lignes de texte, avec les trous marqués.
  function composer(l, vals) {
    function g(k) { var c = l.champs.filter(function (x) { return x[0] === k; })[0]; return vals[k] || (c && c[2] === "choix" ? c[3][0][0] : ""); }
    function champ(k) { return l.champs.filter(function (x) { return x[0] === k; })[0]; }
    function v(k) {
      var c = champ(k), x = g(k);
      if (!x) return trou(c[1].charAt(0).toLowerCase() + c[1].slice(1));
      if (c[2] === "date") return dit(lire(x));
      if (c[2] === "nombre") return nombre(x) === null ? x : euros(nombre(x));
      return String(x).trim().replace(/[.\s]+$/, "");
    }
    function commun(k, t) { return vals[k] ? String(vals[k]).trim() : trou(t); }
    return {
      de: [commun("nom", "votre nom"), commun("adresse", "votre adresse")],
      vers: [commun("dest", l.a.toLowerCase()), commun("destAdresse", "son adresse")],
      lieu: commun("ville", "ville") + ", le " + (vals.envoi || vals.jour ? dit(lire(vals.envoi || vals.jour)) : trou("date")),
      objet: l.objet(g), corps: l.corps(v, g), signature: commun("nom", "votre nom"), g: g
    };
  }

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function riche(t) { return esc(t).replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>").replace(/\n/g, "<br>"); }
  function papier(l, vals) {
    var c = composer(l, vals);
    return '<p class="lt-de">' + c.de.map(riche).join("<br>") + '</p><p class="lt-vers">' + c.vers.map(riche).join("<br>") + '</p><p class="lt-lieu">' + riche(c.lieu) +
      '</p><p class="lt-objet"><b>Objet : ' + riche(c.objet) + "</b></p><p>Madame, Monsieur,</p>" + c.corps.map(function (p) { return "<p>" + riche(p) + "</p>"; }).join("") +
      '<p>Je vous prie d\'agréer, Madame, Monsieur, mes salutations distinguées.</p><p class="lt-signe">' + riche(c.signature) + "<br><small>(signature)</small></p>";
  }
  function brut(l, vals) {
    var c = composer(l, vals);
    return [c.de.join("\n"), c.vers.join("\n"), c.lieu, "Objet : " + c.objet, "Madame, Monsieur,"].concat(c.corps, ["Je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.", c.signature]).join("\n\n").replace(/\u0001/g, "[").replace(/\u0002/g, "]");
  }

  racine.LETTRES = { liste: LETTRES, papier: papier, brut: brut, composer: composer, esc: esc };
  if (typeof document === "undefined" || !document.getElementById || !document.getElementById("lettres")) return;

  // ---------- La page ----------
  var auj = new Date(); auj = new Date(auj.getFullYear(), auj.getMonth(), auj.getDate());
  var VALS = { jour: iso(auj), envoi: iso(auj) }, zone = document.getElementById("lettres"), actif = null;
  // Dans une autre langue, la page porte ses mots : la lettre reste en français, le
  // formulaire et le délai se lisent dans la langue.
  var autre = document.getElementById("lettres-l"), X = autre && JSON.parse(autre.textContent), LA = document.documentElement.lang;
  function ui(k, fr) { return X ? X.ui[k] : fr; }
  function valeur(x) {
    if (x instanceof Date) return x.toLocaleDateString({ en: "en-GB", pt: "pt-PT" }[LA] || LA, { day: "numeric", month: "long", year: "numeric" });
    if (x.pct) return LA === "en" ? x.pct + "%" : String(x.pct).replace(".", ",") + "\u00a0%";
    var p = x.toFixed(2).split("."), e = p[0].replace(/\B(?=(\d{3})+$)/g, LA === "en" ? "," : LA === "pt" ? "\u00a0" : ".") + (p[1] === "00" ? "" : (LA === "en" ? "." : ",") + p[1]);
    return LA === "en" ? "€" + e : e + "\u00a0€";
  }
  function phrase(l, d) { return X ? X.l[l.id].dl[d.k].replace(/\{(\d)\}/g, function (_, i) { return valeur(d.p[i]); }) : d.t; }
  var COMMUNS = [["nom", "Votre nom", "texte", "name"], ["adresse", "Votre adresse", "texte", "street-address"], ["ville", "Ville où vous signez", "texte", "address-level2"], ["dest", "", "texte", "off"], ["destAdresse", "Son adresse", "texte", "off"]];

  function champ(l, c) {
    var id = "lt-" + l.id + "-" + c[0], val = VALS[c[0]] || "", lib = c[0] === "dest" ? "Nom du destinataire (" + l.a.charAt(0).toLowerCase() + l.a.slice(1) + ")" : c[1], choix = c[3];
    if (X) {
      var m = X.l[l.id].ch[c[0]] || X.ui[c[0]]; lib = typeof m === "string" ? m.replace("{0}", X.l[l.id].a) : m[0];
      if (c[2] === "choix") choix = c[3].map(function (o, i) { return [o[0], m[i + 1]]; });
    }
    var h = '<div class="lt-champ' + (c[2] === "texte" || c[2] === "option" ? " large" : "") + '" data-champ="' + c[0] + '"><label for="' + id + '">' + esc(lib) + "</label>";
    if (c[2] === "choix") h += '<select id="' + id + '" data-k="' + c[0] + '">' + choix.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (val === o[0] ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
    else h += '<input id="' + id + '" data-k="' + c[0] + '" type="' + (c[2] === "date" ? "date" : "text") + '"' + (c[2] === "nombre" ? ' inputmode="decimal"' : "") + (typeof c[3] === "string" && c[2] === "texte" ? ' autocomplete="' + c[3] + '"' : ' autocomplete="off"') + ' value="' + esc(val) + '">';
    return h + "</div>";
  }

  function peindre() {
    if (!actif) return;
    var l = actif.l, s = actif.s, g = composer(l, VALS).g, d = l.delai && l.delai(g, auj), z = s.querySelector(".lt-delai");
    s.querySelector(".lt-papier").innerHTML = papier(l, VALS);
    z.hidden = !d; z.className = "lt-delai" + (d && d.alerte ? " alerte" : "");
    var t = d ? phrase(l, d) : "";
    if (z.textContent !== t) z.textContent = t; // une phrase inchangée n'est pas relue à voix haute
    // Le début de la maternité ne concerne que le premier congé parental.
    var m = s.querySelector('[data-champ="maternite"]'); if (m) m.hidden = g("rang") !== "1";
  }

  function ouvrir(id, focus) {
    var l = LETTRES.filter(function (x) { return x.id === id; })[0];
    zone.classList.toggle("choisie", !!l);
    [].forEach.call(zone.querySelectorAll(".lt"), function (s) { s.hidden = !l || s.id !== id; });
    [].forEach.call(document.querySelectorAll(".lt-choix a"), function (a) { if (a.hash === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    if (!l) { actif = null; return; }
    var s = document.getElementById(id), f = s.querySelector(".lt-form");
    actif = { l: l, s: s };
    f.innerHTML = '<p class="lt-delai" role="status" hidden></p><div class="lt-champs">' + l.champs.map(function (c) { return champ(l, c); }).join("") + '</div><details class="lt-qui"' + (VALS.nom ? "" : " open") + "><summary>" + ui("qui", "Vos coordonnées et le destinataire") + "</summary><div class=\"lt-champs\">" + COMMUNS.map(function (c) { return champ(l, c); }).join("") +
      '</div></details><p class="lt-actions"><button type="button" class="btn" data-a="copier">' + ui("copier", "Copier") + '</button><button type="button" class="btn ghost" data-a="imprimer">' + ui("imprimer", "Imprimer ou PDF") + '</button><button type="button" class="btn ghost" data-a="word">' + ui("word", "Ouvrir dans Word") + '</button></p><p class="lt-dit" role="status"></p><p class="hint">' + ui("garde", "Rien n'est envoyé ni gardé. Fermer la page efface tout.") + "</p>";
    peindre();
    if (focus) { var h = s.querySelector("h2"); h.focus({ preventScroll: true }); s.scrollIntoView({ block: "start" }); }
  }

  // Un document Word minimal : du RTF, lu par Word, Pages et LibreOffice.
  function rtf(t) {
    return "{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Calibri;}}\\fs22\\paperw11906\\paperh16838\\margl1417\\margr1417\n" + t.replace(/[\\{}]/g, "\\$&").replace(/[^\x00-\x7f]/g, function (c) { var n = c.charCodeAt(0); return "\\u" + (n > 32767 ? n - 65536 : n) + "?"; }).replace(/\n/g, "\\par\n") + "}";
  }

  zone.addEventListener("input", function (e) { var k = e.target.getAttribute("data-k"); if (k) { VALS[k] = e.target.value; peindre(); } });
  zone.addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]"); if (!b || !actif) return;
    var texte = brut(actif.l, VALS), dit2 = actif.s.querySelector(".lt-dit"), reste = (texte.match(/\[[^\]]+\]/g) || []).length;
    var note = reste ? X ? " " + X.ui.reste.replace("{0}", reste) : " Il reste " + reste + (reste > 1 ? " passages" : " passage") + " entre crochets à compléter." : "";
    if (b.getAttribute("data-a") === "imprimer") { window.print(); return; }
    if (b.getAttribute("data-a") === "word") {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([rtf(texte)], { type: "application/rtf" })); a.download = "lettre-" + actif.l.id + ".rtf";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      dit2.textContent = ui("telecharge", "Document téléchargé.") + note; return;
    }
    (navigator.clipboard ? navigator.clipboard.writeText(texte) : Promise.reject()).then(function () { dit2.textContent = ui("copiee", "Lettre copiée.") + note; }, function () { dit2.textContent = ui("echec", "La copie a échoué : sélectionnez la lettre à la main."); });
  });
  document.documentElement.classList.add("lt-vif");
  window.addEventListener("hashchange", function () { ouvrir(location.hash.slice(1), true); });
  ouvrir(location.hash.slice(1), !!location.hash);
})(typeof window !== "undefined" ? window : this);
