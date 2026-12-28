// Les fiches en anglais, publiées dans en/ par _outils/pages.js.
//
// Le texte français fait foi. « empreinte » est celle du français au moment de la
// traduction : dès que la fiche française bouge, pages.js échoue en nommant la fiche.
// Relire alors le français, corriger ici, puis reporter la nouvelle empreinte
// (node _outils/pages.js --empreintes). Ne jamais la reporter sans avoir relu : elle
// n'existe que pour empêcher un montant de vieillir dans une seule langue.
//
// corps : un paragraphe, { h: intertitre } ou { l: [liste] }. faq : dans l'ordre du
// français, une par question. sources : les noms, dans l'ordre ; les adresses et les
// dates de lecture viennent du français.
"use strict";
module.exports = {
  arrivee: {
    fichier: "arrival", titre: "Your first eight days", seo: "Moving to Luxembourg: what to do in your first eight days", theme: "Settling in",
    resume: "Everything starts at your commune (town hall). Without this registration: no national ID number, no social security, no bank account, no school.",
    corps: [
      "Your first step after moving in is neither the bank nor your employer: it is the commune, the local authority. You have eight days to declare your arrival at the population office, often called the Biergercenter. It takes about twenty minutes, and the rest of your move depends on it.",
      "You leave with two documents you will be asked for everywhere: the certificate of residence (certificat de résidence) and, for EU nationals staying more than three months, the registration certificate (attestation d'enregistrement).",
      { h: "Three deadlines, not one" },
      "The eight-day deadline applies to the declaration of arrival at the population office. Two other deadlines come on top, and missing them costs more than missing the first.",
      "A non-EU national has three days, not eight, from the day of arrival in the country to make this same declaration. It is short, and it runs from the day you enter Luxembourg, not from the day you move in.",
      "The declaration of arrival is not enough on its own. An EU citizen staying more than three months must also complete a registration declaration at the same commune within ninety days of arrival. A non-EU national must apply for a residence permit at least three months before their D visa expires. Both are separate from the first step and have their own deadline.",
      { h: "The matricule, the key to everything else" },
      "The certificate shows your national identification number, known as the matricule. It has thirteen digits: your date of birth as year, month, day, followed by five digits. Social security, the tax office, your bank, the school and the commune will all ask for it. Write it down as soon as you have it.",
      { h: "What to bring" },
      "Bring the original identity documents of everyone in the household, the signed lease or the deed of purchase and, depending on your family situation, birth and marriage certificates. Some communes want recent or translated documents: check before you go, it can save you a second appointment.",
      "Most communes now work by appointment, booked online. Slots go quickly around the start of the school year, which can be enough to make you miss the eight days. Book before you even have the keys."
    ],
    aRetenir: ["Eight days after you move in, not after you sign the lease. Only three days for a non-EU national.", "Your matricule comes from the commune, not from social security.", "Book your appointment online before you arrive."],
    faq: [["In what order should I do things when I arrive?", "Start with the commune: its residence certificate will be asked for everywhere else. Then come the bank, and the nursery or school. Your employer registers you for health insurance. If you bring your car, you have 6 months to register it here."],
      ["I am staying at someone's place, can I register with the commune?", "Yes. You must prove that you really live there, for example with written agreement from the owner or the occupant. The papers asked for vary from one commune to another: call before you go."],
      ["Are the deadlines the same for people from outside the EU?", "No, the deadline is shorter. You must declare your arrival at the commune within three days of entering the country, not eight. You must then apply for a residence permit at least three months before your D visa expires."],
      ["Is the declaration at the commune enough?", "No, a second step follows. An EU citizen staying more than three months must complete a registration declaration at the commune within ninety days of arrival. A non-EU national must apply for a residence permit at least three months before their D visa expires. These are separate from the declaration of arrival and have their own deadline."],
      ["How long do I have to register with the commune?", "Eight days after moving in. The declaration gives you the certificate of residence and the matricule, which you need for everything that follows. Book an appointment online before you even have the keys."],
      ["How do I get a matricule?", "It is assigned when you register at the commune and is printed on the certificate of residence as the identification number. It has thirteen digits: your date of birth as year, month, day, followed by five digits."]],
    sources: ["Luxembourg.lu, moving to Luxembourg", "Guichet.lu, declaring arrival and departure at the commune", "Legilux, law of 19 June 2013 on the register of natural persons, article 21"],
    empreinte: "243777af566e"
  },
  titre_sejour: {
    fichier: "residence-permit", titre: "Coming from outside the EU", seo: "Luxembourg visa and residence permit for non-EU nationals: the steps", theme: "Settling in",
    resume: "The visa before you leave, the residence permit after you arrive, then changing employer, bringing your family and renewing.",
    corps: [
      "This guide is for people who are not nationals of an EU country, Iceland, Liechtenstein, Norway or Switzerland, and who are coming for more than 90 days. There are two stages, and the order matters: a visa application made from inside Luxembourg is refused, except in exceptional cases, for example if you already hold a residence permit there.",
      { h: "Before you leave: the D visa" },
      "Apply for a long-stay visa, the D visa, at the embassy of Luxembourg or of Belgium. State which permit you want: employee, student, family member. You need, among other things, a passport, a criminal record extract less than three months old and, for a job, the signed contract and your diplomas. Often allow several months. Your employer must first declare the position to ADEM, the employment agency, and obtain a certificate allowing them to recruit outside the EU.",
      { h: "When you arrive: three steps" },
      "Declare your arrival at the commune within 3 days. Then have the medical check: an examination by a doctor and a tuberculosis screening. Finally, apply for the residence permit, online on MyGuichet or by post, at least three months before your D visa expires. The permit costs 80 euros.",
      { h: "The EU Blue Card" },
      "This is the permit for highly qualified jobs. The contract must last at least six months and provide a gross annual salary of at least 65,652 euros. You must also prove your qualifications.",
      { h: "Changing employer, or losing your job" },
      "With a first employee permit, you cannot change employer during the first six months, except where working conditions have been seriously breached. After that, notify the immigration authority (Direction générale de l'immigration) before you change: it has 30 days to object, and you must wait for that period. Once the permit has been renewed, this step is no longer needed.",
      "If you lose your job, tell the immigration authority too. Failing to do so can cost you the permit.",
      { h: "Bringing your family" },
      "Your spouse or registered partner, aged over 18, and unmarried children under 18 can join you. You must show a stable income and suitable housing, with a lease that states the floor area. This application is also made at the embassy, before they leave. For dependent parents, you generally need 12 months of legal residence.",
      "If you are a family member of an EU citizen, different rules apply.",
      { h: "Renewing, then staying" },
      "Apply for renewal at least two months before the permit expires. The new employee permit lasts up to four years. If it expires while your file is being examined, you may stay and keep working while you wait for the answer. After five years of uninterrupted legal residence, you can apply for long-term resident status.",
      { h: "Deadlines to note" },
      { l: ["D visa: before you leave, several months ahead", "Declaration of arrival at the commune: within 3 days", "Residence permit application: at least 3 months before the D visa expires", "Change of employer: notify, then wait 30 days", "Renewal (employee): at least 2 months before expiry", "Long-term resident: after 5 years"] }
    ],
    aRetenir: ["Apply for the D visa before you leave, not from Luxembourg.", "Commune within 3 days, then the medical check, then the residence permit.", "New employer or unemployment: tell the immigration authority."],
    faq: [["I come from Ukraine. How can I be protected in Luxembourg?", "Apply for temporary protection. Book an appointment online on MyGuichet, then come with your identity papers to the Guichet unique Ukraine, 12-14 avenue Emile Reuter in Luxembourg, open on Thursday mornings. It is mainly for people who lived in Ukraine before 24 February 2022. If you work, you can then apply for an employee residence permit."],
      ["How long does it take to get a residence permit?", "Several months in most cases. The time depends on your reason for coming: work, studies or family. Send a complete file, before you come to Luxembourg."],
      ["Can I move to Luxembourg without a work contract?", "To work as an employee when you come from outside the EU, no: the visa application requires a signed contract. Other permits exist, for studies or family. An EU citizen can come freely, but beyond 90 days must work, study, or have sufficient resources and health insurance."],
      ["Can I work in Luxembourg with a residence permit from another EU country?", "Not directly, as a general rule. You need a contract and a Luxembourg D visa, applied for before your current permit ends: the file often takes several months. If the permit expires before the answer, you have to wait in your home country."],
      ["Can my spouse work with a \"family member\" residence permit?", "Yes, as an employee or self-employed, without applying for a separate work permit. The public employment service says so."],
      ["I came on a tourist visa, can I look for work and stay?", "A short-stay visa allows 90 days at most out of 180, for a visit, without working. Even a job of less than three months needs a work authorisation obtained beforehand. To live and work here, a non-European normally asks for the authorisation to stay from their own country, before coming."],
      ["How do I invite someone who needs a visa?", "You sign a commitment to take charge of them: you promise to pay for their stay, their care and their return. It is done online on MyGuichet, or on paper with a certified signature, with your last three payslips. Once approved, it is valid for six months. It helps the visa application but does not guarantee it: your guest must also show travel insurance covering 30,000 euros."],
      ["Which medical checks do I need for my residence permit?", "A visit to a doctor established in Luxembourg and a tuberculosis screening, at your own cost. There is no HIV test. If the screening is positive, a lung X-ray follows. Make the appointments quickly: the permit application does not move forward without the certificate. Family members of an EU citizen are not concerned."],
      ["My partner is not European and we are not married, can they come?", "Yes, if you are a citizen of the European Union or of Luxembourg and your relationship is proven to be lasting. The strongest proofs: having lived together legally for at least one year without a break, or having a child together. Other proofs can be examined. Neither of you may be married, in a registered partnership or in a lasting relationship with someone else."],
      ["My visa was refused, how do I appeal?", "You have three months after receiving the decision to go to the Administrative Court (Tribunal administratif). The application must be filed by a lawyer entitled to plead there (avocat à la Cour). Read the refusal letter carefully: it gives the reasons and explains how to contest them. If the problem is a missing document, filing a new complete application may be simpler."],
      ["After five years here, how do I get a long-term residence permit?", "You need five years of legal residence without a break. Absences must stay under six months in a row and ten months in total. You also show stable income without REVIS (the state benefit), decent housing and proof of integration. This status cannot be requested on a student permit: you must change permits first."],
      ["I am not an EU national. How do I get a residence permit?", "In two stages. First apply for a D visa at the embassy of Luxembourg or of Belgium, before you leave. Once here: commune within 3 days, medical check, then the permit application at least three months before the visa expires. The permit costs 80 euros."],
      ["How can I bring my family to Luxembourg?", "If you come from outside the EU, your spouse and your children under 18 can apply for a family reunification visa before they leave. You need a stable income and suitable housing. If you are an EU citizen, different rules apply."],
      ["What is the EU Blue Card?", "The residence permit for highly qualified jobs, for people from outside the EU. You need a contract of at least six months, a gross annual salary of at least 65,652 euros and proof of your qualifications."],
      ["Can I change employer on a residence permit?", "With a first employee permit, not during the first six months. After that, notify the immigration authority and wait 30 days: if there is no objection, you can change. Once the permit has been renewed, this step is no longer needed. The Blue Card has its own rules."],
      ["When should I renew my residence permit?", "At least two months before it expires, online on MyGuichet or by post. For an employee, the new permit lasts up to four years. If it expires while your file is being examined, you may stay and keep working."]],
    sources: ["Guichet.lu, visa to enter Luxembourg", "Guichet.lu, family member of an EU citizen", "Guichet.lu, request to recognise a lasting relationship", "Guichet.lu, medical check for non-EU nationals", "Infectious diseases council, tuberculosis screening, 2023", "Guichet.lu, online commitment to take charge, January 2026", "Guichet.lu, short stay of less than 90 days", "ADEM, working when you come from outside the EU", "Guichet.lu, stay of more than 90 days for EU citizens", "Guichet.lu, temporary protection, Ukraine", "Guichet.lu, D visa for an employee", "Guichet.lu, first residence permit", "Guichet.lu, EU Blue Card", "Guichet.lu, family reunification", "Guichet.lu, renewing an employee permit", "Guichet.lu, long-term resident"],
    empreinte: "523724166bfa"
  },
  matricule: {
    fichier: "social-security", titre: "Social security and refunds", seo: "Social security and healthcare refunds in Luxembourg", theme: "Health",
    resume: "Employees are registered automatically. In most cases you pay first and are refunded afterwards.",
    corps: [
      "Once you have a matricule, you do not need to do anything to join social security if you are an employee: your employer declares you to the Joint Social Security Centre (Centre commun de la sécurité sociale, CCSS). Your card then arrives by post, and doctors and pharmacies will ask for it. Self-employed people must declare their activity themselves, within eight days.",
      { h: "Pay first, get refunded later" },
      "This often surprises newcomers: as a rule you pay the full price of the consultation, then the National Health Fund (Caisse nationale de santé, CNS) refunds 88% of the official rate for an adult, 80% for a home visit by a doctor, and 100% for a child under 18. If the doctor uses direct immediate payment (paiement immédiat direct), you only pay your own share on the spot. To be refunded, the CNS needs your bank details, which you give with your first claim. Any change of account must then be reported in writing, quoting your matricule.",
      "In practice, keep some cash aside for the first weeks, until refunds start to flow. A family with several medical visits on arrival may have to advance several hundred euros before the first refund.",
      { h: "Do you need top-up insurance?" },
      "Compulsory cover leaves part of the bill to you for a private hospital room, major dental work and glasses. Private top-up insurance is therefore common, sold by local insurers and by some mutual societies. Compare the yearly limits rather than the premiums alone: that is where policies really differ."
    ],
    aRetenir: ["Employee: nothing to do, your employer takes care of it.", "Self-employed: declare to the CCSS within eight days.", "Keep some cash aside: you pay first."],
    faq: [["Who registers me with social security?", "Your employer, if you are an employee: they declare you to the Joint Social Security Centre and you have nothing to do. Your card then arrives by post. Self-employed people declare their activity themselves, within eight days."]],
    sources: ["Joint Social Security Centre (CCSS)", "CNS, refund of medical care"],
    empreinte: "79e37551cb66"
  },
  banque: {
    fichier: "bank-account", titre: "Bank account and payments", seo: "Opening a bank account in Luxembourg", theme: "Settling in",
    resume: "A local account is not compulsory, but it unlocks the rental guarantee and your digital identity.",
    corps: [
      "By law, a European IBAN is enough to receive a salary and pay rent: refusing an account from another SEPA country is forbidden. In practice, two obstacles still make a Luxembourg account worthwhile. The first is the rental guarantee, which foreign banks generally do not issue. The second is LuxTrust, the digital identity used to sign in and sign online: local banks often include it for their customers, and it is paid for if you order it directly.",
      "To open an account you need an identity document, proof of address and, most of the time, your employment contract. The main high-street banks are Spuerkeess, the state savings bank, as well as BIL, BGL BNP Paribas, ING and Banque Raiffeisen.",
      "Compare price lists before you choose, because they vary widely from one bank to another. Look beyond the account fee: check the cost of cards and transfers, and whether fees are waived when your salary is paid in."
    ],
    aRetenir: ["A foreign SEPA IBAN cannot be refused for your salary.", "In practice you need a local account for the rental guarantee.", "Open the account before you sign a lease."],
    faq: [
      ["Can I receive my salary in a foreign bank account?", "Yes, an IBAN from the SEPA area cannot be refused for a salary or for rent. In practice, two things still push people to open a local account: the rental guarantee, which foreign banks generally do not issue, and LuxTrust, which Luxembourg banks often include for their customers."],
      ["What do I need to open a bank account?", "An identity document, proof of address and, most of the time, your employment contract. Compare price lists before you choose: account fees, cards and transfers vary widely from one bank to another."],
      ["Do I have to have a Luxembourg bank account?", "Not by law: a European IBAN is enough for salary and rent. In practice, a local account is still needed to issue a rental guarantee, and it often makes LuxTrust free."]
    ],
    sources: ["luxembourg.public.lu, living in Luxembourg"],
    empreinte: "41a47e717f00"
  },
  recherche_logement: {
    fichier: "finding-a-home", titre: "Finding a home to rent", seo: "Finding a flat to rent in Luxembourg", theme: "Housing",
    resume: "The market is tight: a complete file and a guarantee that is ready to go make the difference.",
    corps: [
      "The rental market is tight, especially in the capital and the communes around it. Good homes go within days, and the person chosen is not always the one who pays most: it is often the one whose file is complete and ready to use.",
      { h: "Prepare your file before you visit" },
      "Put together a single file in advance: identity documents, employment contract or job offer, last three payslips and bank details. If you already have it, add confirmation that your bank can issue the rental guarantee. This is precisely where foreign applicants get stuck, and what will set you apart.",
      { h: "Where to look" },
      "General property websites hold most of the listings, but part of the market moves through estate agents, expat groups and word of mouth among employers. Large companies and institutions often have a relocation service or provider: ask for it, it is frequently part of the hiring package.",
      { h: "Look beyond the capital" },
      "Prices drop clearly as you move away from Luxembourg City, but what matters is not distance: it is transport. A commune twenty kilometres away on a railway line can be quicker to reach than a poorly connected one ten kilometres away. Check real timetables from the nearest stop, at the times you will travel, before you decide.",
      "Finally, plan for the chain of steps: bank account, then guarantee, then signature, then inventory of fixtures. Between the first visit and the keys, it rarely takes less than three to four weeks."
    ],
    aRetenir: ["Have a complete file ready before the first visit.", "The bank guarantee is where foreign applicants get stuck.", "Judge a commune by its transport links, not by its distance."],
    faq: [["How do I spot a fake housing ad?", "A price that is too good, a home you cannot visit and money to pay to reserve it: the police describe exactly this scam, and it mostly targets people who are still abroad. Pay nothing before you have visited and signed, and cut contact at the slightest doubt."],
      ["How much do tenants really pay?", "More than half of flat rents are between 1,000 and 1,750 € a month. In Luxembourg City, the median rent is 25.56 € per m². The east and the north of the country are much cheaper. Be careful before you move: recent leases cost clearly more than old ones."],
      ["Where can I find a flat share in Luxembourg?", "The official portal Luxembourg.lu suggests Appartager.lu, a listings website. Please note that some listings may charge a fee. Visit before you pay anything. Before you sign, ask whether there is one lease for everyone or one lease per room: with a single lease, each person may have to pay the others' share."],
      ["How do you find a home in Luxembourg?", "By having your complete file ready before the first visit and, above all, by already being able to provide a bank guarantee. That, more than the rent you offer, is what separates applicants."]],
    sources: ["Luxembourg.lu, finding a home", "Gouvernement.lu, rent register, June 2026", "Police, fake sales and fake rentals", "Logement.lu, finding a home"],
    empreinte: "e7cf471c831b"
  },
  bail: {
    fichier: "signing-a-lease", titre: "Signing a lease", seo: "Signing a lease in Luxembourg: deposit, agency fees, inventory", theme: "Housing",
    resume: "Since the reform of 1 August 2024, the deposit is capped at two months' rent and agency fees are shared.",
    corps: [
      "The law has become clearly better for tenants. The lease reform in force since 1 August 2024 caps the rental guarantee at two months' rent, down from three, and splits agency fees equally between landlord and tenant, when the tenant used to pay all of them. On a rent of 2,000 euros, the combined saving easily exceeds 3,000 euros when you move in.",
      { h: "The bank guarantee: a timing trap" },
      "The guarantee is usually a bank guarantee, which in practice only a Luxembourg bank will issue. A foreign IBAN, even a European one, is generally not enough. And opening an account itself takes time and paperwork. Plan for this chain of steps, or you will lose the home to someone better prepared.",
      { h: "The inventory decides what happens to your deposit" },
      "An inventory of fixtures (état des lieux) signed by both parties is compulsory when you move in, as soon as the landlord asks for a guarantee. Compared with the one made when you leave, it decides whether you get your guarantee back two or three years later. Photograph every room, including what looks trivial, and keep the meter readings. Those fifteen minutes can be worth several thousand euros when you leave.",
      { h: "Read what is forbidden before you buy furniture" },
      "Many leases forbid drilling and alterations, subletting and pets without the landlord's written consent. Reading them first avoids buying wall-mounted furniture you cannot install. These clauses rarely ban drilling as such: they require written consent, and an email is often enough to get it.",
      "If you disagree about the rent or charges, write to the landlord first: you can bring the matter to the commune's rent commission (commission des loyers) one month later, and no earlier than six months after the lease began. Other disputes go to the justice of the peace (juge de paix) up to 10,000 euros, and to the district court above that."
    ],
    aRetenir: ["Deposit: two months' rent at most since 1 August 2024.", "Agency fees are split equally.", "Photograph the move-in inventory, without exception."],
    faq: [["My rent is too high for me, can the state help?", "Yes, from 10 to 520 € a month. The rent without charges must exceed 25% of the household's net income. That income must not exceed 45,473.65 € a year for a single person, or 86,396.09 € with one child. You can apply at any time, and you must apply again if you move."],
      ["I do not have the money for the deposit, what can I do?", "The state can act as guarantor for you with the landlord. In exchange, you save the amount over 3 years. Ask for the certificate before signing: it is valid for 3 months and reassures the landlord. You need regular income for at least 3 months."],
      ["In a shared flat, do I have to pay if a flatmate stops paying?", "Yes, if you all signed the same lease: the landlord can claim the whole rent from just one of you. With a separate lease per room, each person only owes their share. Write a flat-sharing agreement between you, and draw up an inventory when someone leaves."],
      ["Can a furnished home cost much more?", "No, the extra is limited to 1.5% of the price of the furniture per month. For example, 10,000 € of furniture gives at most 150 € a month. Only invoices less than 10 years old count, and the amount must be written separately in the lease."],
      ["Can my landlord forbid a pet?", "Yes, if it is written in the lease. In that case, ignoring it can cost you your home. If the lease says nothing about it, the animal is generally accepted, as long as it does not disturb the neighbours."],
      ["Can I pay my rent in cash?", "We found no official rule that forbids it. But it is risky: without a record, you cannot prove that you paid. A bank transfer is better. If you pay in cash, ask every time for a dated and signed receipt, with the month and the amount. A landlord who refuses to give one is a bad sign."],
      ["Can the landlord ask for several months of rent in advance?", "The law forbids making the lease depend on paying anything other than the rent. Only two things can be added: the deposit, two months' rent at most, and half of the agency fees if there is an agency. It says nothing precise about rent paid in advance: if in doubt, get advice before you pay. This is article 5 of the law on residential leases."],
      ["Is my rent too high under the law?", "A year's rent cannot exceed 5% of the capital the owner has invested, revalued and then reduced for wear. It is up to the owner to prove that amount. A page on this site, in French, does the calculation and explains how to challenge the rent."],
      ["The landlord will not return my deposit. What can I do?", "The first half is due within one month of handing back the keys, if the exit inventory matches and no rent is owed. After that, send a formal notice by registered post: a ready letter is available on the site, in French. If there is still no reply, the justice of the peace decides."],
      ["My landlord is raising the rent. Is that allowed?", "Yes, but an increase cannot exceed 10%. If it seems too high, write to the landlord first. Without an agreement after one month, you can turn to the commune's rent commission, at the earliest six months after the lease began."],
      ["Who pays the agency fees for a rental?", "The landlord and the tenant pay half each, since 1 August 2024."],
      ["How much deposit can a landlord ask for?", "Two months' rent at most since the reform of 1 August 2024, down from three. Agency fees are also split equally between landlord and tenant."]],
    sources: ["Logement.lu, questions about residential leases", "Guichet.lu, help with the rental deposit", "Logement.lu, rent subsidy", "Guichet.lu, rent subsidy", "Logement.lu, residential leases", "Guichet.lu, signing a lease", "Guichet.lu, inventory of fixtures", "Guichet.lu, disputes over the rent"],
    empreinte: "c0b85cc28c67"
  },
  impots_classes: {
    fichier: "tax-classes", titre: "Tax classes", seo: "Luxembourg tax classes 1, 1a and 2 explained", theme: "Money and tax",
    resume: "There are only three classes: 1, 1a and 2. There is no class 1b. On the same income, the gap between class 1 and class 2 is often more than a thousand euros a month.",
    corps: [
      "There are three tax classes, and only three: class 1b does not exist, nor do sub-classes such as 1a/1 or 2/2, which disappeared in 2008. Your class weighs more on your take-home pay than many salary negotiations.",
      "Class 2 applies to spouses and partners who are taxed jointly, with a splitting method that greatly reduces the tax. It also applies, for a transition period of three years, to people whose marriage has ended through death, divorce or separation.",
      "Class 1a covers three situations, provided class 2 does not apply: widowed people, people who receive a tax reduction for children, and people who were already 64 at the start of the tax year. It uses an intermediate scale whose advantage shrinks as income rises. Note the second case: it is not limited to single parents, it covers anyone who receives the reduction for a child in their household.",
      "Class 1 is everyone else: people who belong to neither class 1a nor class 2. It is the class of most single people without children, and of a couple when one spouse still lives abroad.",
      { h: "When both spouses work" },
      "This is the most common case, and the least understood. A household taxed jointly receives only one main tax card, usually attached to the higher and more stable salary. The second salary gets an additional card, on which the tax office writes a fixed rate: 15% in class 2, 21% in class 1a, 33% in class 1.",
      "The key point: this rate depends only on the tax class, never on the household's real income. Your employer therefore does not know your spouse's salary and cannot work it out from the rate. They simply apply what the tax office sends them, now electronically.",
      "The direct result: this flat rate often takes too little, sometimes by several thousand euros a year. The gap shows up in the joint tax return, which recalculates the tax really due on the combined income.",
      { h: "Do not leave everything to the final settlement" },
      "Two mechanisms spare you from waiting for the tax return. If too much is withheld, you can ask for a reduced rate: apply in writing, enclosing both spouses' payslips for the last three months. If too little is withheld, a higher rate cannot be written on an additional card: the difference is then collected as quarterly advance payments set by the tax office.",
      "In other words, the first year is generally settled in one go, then advance payments smooth things out. Plan for that first bill: it is the most common bad surprise for households with two incomes.",
      { h: "When one spouse does not live in Luxembourg" },
      "A couple in which one spouse still lives abroad falls into class 1 by default, which is clearly less favourable. You can apply together for joint taxation, provided the resident spouse earns at least 90% of the household's professional income in Luxembourg during the year. Do the maths first: depending on each income, it can be worth several thousand euros a year, one way or the other.",
      { h: "Two mechanisms that surprise people" },
      "A contribution to the employment fund (fonds pour l'emploi) is added to the tax: 7%, rising to 9% above 150,000 euros of taxable income in classes 1 and 1a, or 300,000 euros in class 2. Also, foreign income that is exempt in Luxembourg still counts when setting the rate applied to your Luxembourg income: this worldwide average rate often explains the gap between a simulation and your first tax return.",
      "Finally, check that your tax card (fiche de retenue d'impôt) really exists. It is issued automatically within about thirty working days and sent electronically to your employer: if nothing arrives, contact the RTS office. Without a card, your employer withholds tax as class 1, never below 33%, and the correction comes later.",
      { h: "The 2027 scale, then a single class in 2028" },
      "Until 31 December 2026, the scale is the one in force since 2025. From 1 January 2027, the budget law of 18 December 2026 raises the income bands by about 2.5% without changing the rates: in class 1, the untaxed part goes from 13,230 to 13,565 euros a year. On the same salary, tax therefore falls slightly. The simulator on this site knows both scales and applies the one for the year you choose.",
      "The three classes remain in place throughout 2027. A law of 18 November 2026 replaces them with a single class from 1 January 2028. Couples married before that date can keep the class 2 scale for twenty-five years, or choose individual taxation, permanently."
    ],
    aRetenir: ["On a high income, class 2 changes everything.", "No tax card after thirty working days: contact the RTS office.", "Exempt foreign income still affects your rate."],
    faq: [["What is the tax withholding card?", "It tells your employer your tax class and the rate to withhold from your salary. It is sent by itself when you start a job, and arrives within about thirty working days, by post or on MyGuichet. Nothing after that time? Contact the RTS office for your commune and tell your employer."], ["Why is my net salary lower than my gross salary?", "Your employer withholds contributions for health, pension and long-term care, then the tax. Your tax class makes a big difference: check it on your tax card. Our net salary calculator shows each line."], ["Which tax class applies to a single parent?", "Class 1a, if the child is part of your household. The single-parent tax credit can be added, on request. A cross-border worker must first ask to be treated as a resident to qualify."], 
      ["How is tax withheld when both of us work?", "The household's class applies to the first salary and a fixed rate to the second. The rate written on the additional card depends only on the tax class: 15% in class 2, 21% in class 1a, 33% in class 1. It says nothing about the household's income."],
      ["Why does the tax return often end with a bill?", "Because the flat rate on the second salary often takes too little. The joint return recalculates the tax really due on the combined income. In later years, the tax office smooths the gap through quarterly advance payments."],
      ["Is there a tax class 1b?", "No. There are only three classes: 1, 1a and 2. Sub-classes such as 1a/1, 1a/2 or 2/3 disappeared in 2008, when the tax reduction for children stopped acting directly on the class."],
      ["Who is in class 1a?", "Three situations, provided class 2 does not apply: widowed people, people who receive a tax reduction for children, and people who were already 64 at the start of the tax year. The second case is not limited to single parents."],
      ["Does my tax class change straight away after a divorce or a death?", "No. For a transition period of three years, people who are divorced or separated, or whose spouse has died, stay in class 2. The move to class 1 or 1a comes afterwards, depending on the situation."],
      ["What is the difference between class 1 and class 2?", "Class 2 applies splitting to couples taxed jointly, which greatly reduces the tax on the same income. On a high income, the gap is often more than a thousand euros a month. The simulator gives the exact figure."]
    ],
    sources: ["Guichet.lu, tax withholding card", "Luxembourg Inland Revenue (ACD), tax scales", "ACD, tax classes for resident taxpayers", "Legilux, law of 18 December 2026, 2027 budget", "Chamber of Deputies, bill 8800, 2027 scale", "Legilux, law of 18 November 2026, single tax class", "Luxembourg Government, single tax class from 2028"],
    empreinte: "2f2cf16c0599"
  },
  ecole: {
    fichier: "schools", titre: "School for your children", seo: "Schools in Luxembourg: public, European and international", theme: "Family",
    resume: "Three possible routes, and a choice to prepare well before the move.",
    corps: [
      "This is the longest and most constrained step of the whole move, and the one to start first, even before looking for a home. There are three very different routes.",
      { h: "Public school: free and multilingual" },
      "Luxembourgish is the language spoken in cycle 1, from the age of four. In cycles 2 to 4, children learn to read and write in German; French starts orally in cycle 2, then in writing in cycle 3. A reform called ALPHA now lets parents choose German or French for learning to read and write. It starts in cycle 1.2 in 2026/2027, reaches cycle 2.1 in 2027/2028 and extends to all primary education by 2032/2033.",
      "Public schools integrate children who arrive young remarkably well. For a later arrival, however, the language barrier is real and must be weighed honestly, according to the child's age and schooling so far.",
      { h: "European and international schools" },
      "European Schools teach by language section and lead to the European Baccalaureate. Children of EU institution staff have priority; other families are admitted if places are available, and pay school fees. There are also six public European schools, free of charge, with English, French or German sections, which are in high demand. Finally, private schools offer the International Baccalaureate or foreign programmes, with substantial fees.",
      { h: "Plan ahead, and bring the right papers" },
      "Registering with the commune generally comes before registering at school, and places in the most popular sections sometimes go a year in advance. For a child over four arriving from abroad, book an appointment with the school integration and reception service (Service de l'intégration et de l'accueil scolaires, SIA): it informs and guides pupils up to the age of 22, and the meeting can take place by video call before you even arrive.",
      "Check that the language section you want has places, not just the school. Before you leave your country, ask the current school for a leaving certificate and the reports of the last few years, which are harder to get once you have left. From the age of twelve, the ministry asks for the reports of the last two years. School starts in mid-September: on 15 September in both 2026 and 2027."
    ],
    aRetenir: ["Start with school, even before housing.", "Check the language section, not just the school.", "Get the leaving certificate and school reports before you move."],
    faq: [["When are the school holidays?", "For 2026-2027: Christmas from 19 December to 3 January, carnival from 6 to 14 February, Easter from 27 March to 11 April, Whitsun from 29 May to 6 June, summer from 16 July to 14 September 2027. The next autumn break runs from 30 October to 7 November 2027."],
      ["Which school should I choose: state, European or private?", "State school is free and taught in Luxembourgish, German and French: it suits children who arrive young. Six public European schools, also free, have sections in French, English or German, but they are in high demand. Private schools charge high fees."],
      ["At what age is school compulsory?", "At 4, if your child turns 4 before 1 September, and until 18. From 3, a child can go to early education (éducation précoce), which is not compulsory. The commune writes to you before 15 April: then go to its office to finish the registration."],
      ["Can my child go to school in another commune?", "Yes, if the school's commune agrees. Write to it before 1 May and explain why: care by a relative, a nursery or childminder there, or your place of work. Please note that Luxembourg City does not accept the place of work as a reason."],
      ["Is it easy to get a place in a public European school?", "No: only about one application in four is accepted. So plan for another school. To enter secondary school in autumn 2027, you apply online from 1 to 15 March 2027, on each school's website."],
      ["My teenager is arriving in Luxembourg, which class will they join?", "From the age of 12, a school service, the SIA, tests what they know and suggests a class. There are reception classes with a lot of French, and classes in French or in English. Call 247-76570 and bring the school reports of the last two years."],
      ["I do not understand my child's teacher, who can translate?", "Ask for an intercultural mediator: it is free. They translate during meetings with the school, in about forty languages, including Arabic, Portuguese, Ukrainian and Tigrinya. Apply online at least 7 working days before the meeting."],
      ["My child is being bullied at school, what can I do?", "Listen and tell your child it is not their fault. Then talk to the teacher or, in secondary school, to the SePAS, the school's team of psychologists. The CePAS also sees families, free of charge and in confidence. Children can call 116 111 without giving their name. In immediate danger, call the police."],
      ["My child speaks neither French nor Luxembourgish. How does school work?", "Book a meeting with the school integration and reception service, the SIA. It guides pupils arriving from abroad, even by video call before you move. Luxembourgish dominates from the age of four, followed by German and French. Public European schools exist too."],
      ["How do I register my child at school?", "Start there, even before housing. Registering with the commune comes before registering at school, and the most popular sections sometimes fill up a year in advance."]],
    sources: ["Ministry of Education, bullying at school", "Ministry of Education, intercultural mediators", "Ministry of Education, foreign pupils in secondary school", "Ministry of Education, European school in Redange", "Ministry of Education, calendar for moving to secondary school (PDF)", "Guichet.lu, registering for primary school", "Guichet.lu, registering a child aged 12 or over", "Ministry of Education, languages at school", "Ministry of Education, ALPHA reform", "Ministry of Education, registering your child at school", "Guichet.lu, school integration and reception service", "Ministry of Education, international schools", "Ministry of Education, school holidays", "European Schools"],
    empreinte: "500b8b026497"
  },
  transport: {
    fichier: "public-transport", titre: "Free public transport", seo: "Free public transport in Luxembourg: what is free, what is not", theme: "Getting around",
    resume: "Free across the country since March 2020, but services vary a lot from one commune to another.",
    corps: [
      "Since 1 March 2020, public transport has been free for everyone across the whole country: buses, trams and second-class trains, with no ticket to buy. Cross-border commuters benefit too, but only on the Luxembourg part of their journey. Two things still cost money: first class on trains, and travel beyond the border.",
      "First class costs 3 euros for two hours, 6 euros a day, 60 euros a month or 500 euros a year. RegioZone cross-border buses cost 3 euros for two hours, 5 euros a day, 40 euros a month or 360 euros a year. Buy the ticket before you board, in the CFL go app or at CFL machines. By train, second class stays free as far as Athus, Audun-le-Tiche and Volmerange-les-Mines.",
      "Free transport matters more than you might think in a family budget, and can be a good reason not to buy a second car. The service has to be there, though: the network is dense around the capital and along the railway lines, but much thinner in rural areas, where a car is often still essential.",
      "Before you choose a commune, check the actual timetable from the nearest stop, at the times you will travel, and not only that a line exists. Park-and-ride sites on the outskirts, free for the first 24 hours at Bouillon and Kockelscheuer, also let you combine car and train, and avoid parking in the city, which is expensive and limited."
    ],
    aRetenir: ["Free across the country in second class, no ticket needed.", "You pay for first class and for travel beyond the border.", "Check the real service before you choose a commune.", "It may save you a second car."],
    faq: [["Can you live in Luxembourg without a car?", "Yes, in the capital, around it and along the railway lines: buses, trams and trains are free in second class. In the countryside it is harder. Before choosing a home, check the timetable at the nearest stop, at the times you need it."],
      ["Where can I park cheaply in Luxembourg City?", "Leave the car in a park and ride at the edge of the city, then take the bus or the tram, which are free. At the Bouillon P+R, the first 24 hours are free, then it is 10 € a day. In the centre, a day can cost up to 28 €."],
      ["Does my electric bike need a plate or insurance?", "No plate if the motor cuts out at 25 km/h: it is a bicycle like any other. The official page says nothing about insurance: ask whether your personal liability insurance covers a cycling accident. A bike that assists up to 45 km/h is a motorised two-wheeler: number plate, technical inspection, mirror, and roads only."],
      ["My train is late, can I get a refund?", "In part, if you arrive at least 60 minutes late: 25% of the ticket price, and 50% from two hours. Nothing is due if you knew about the delay before buying, or if its cause is outside the railway. Write to the company within a year. Some countries exclude regional trains: ask about a cross-border commute."],
      ["Is the train free from Thionville, Arlon or Trier?", "Only on the Luxembourg part of the journey, in second class. You pay for the part outside the country. Second-class trains stay free as far as Athus, Audun-le-Tiche and Volmerange-les-Mines."],
      ["Is public transport really free?", "Yes, since March 2020, across the whole country and for everyone, including cross-border commuters on the Luxembourg part of the journey. First class on trains and travel beyond the border still cost money."]],
    sources: ["Transports.lu, bicycles and electric bicycles", "Guichet.lu, rail passengers' rights", "Luxembourg.lu, where to live", "City of Luxembourg, Bouillon park and ride", "City of Luxembourg, Kockelscheuer park and ride", "mobiliteit.lu, free travel and fares", "mobiliteit.lu, cross-border commuters", "Ministerial regulation of 18 December 2025, public transport fares"],
    empreinte: "caba583ce451"
  },
  permis: {
    fichier: "driving-licence", titre: "Driving licence", seo: "Using or exchanging a foreign driving licence in Luxembourg", theme: "Getting around",
    resume: "A European licence is recognised as long as it is valid, and registering it is optional and free. A licence from another country must be converted within twelve months.",
    corps: [
      "A licence issued by a country of the European Economic Area is recognised in Luxembourg as long as it is valid. Registering it is optional, and so is exchanging it, except in three cases: adding a category, a restriction written on the licence, or getting it back after a driving ban or withdrawal. Both are possible after 185 days of residence.",
      "A licence issued outside the European Economic Area must be converted into a Luxembourg licence. You apply after 185 days of residence and within twelve months of settling here. After that, the foreign licence is no longer valid in Luxembourg and you must pass a theory and practical test.",
      "Registering your licence with the national road traffic company (Société nationale de circulation automobile, SNCA) still has a practical benefit: if it is lost or stolen, the authorities already have its details and can quickly issue a duplicate. Without it, you must go back to the authority that issued the licence, often from abroad, which can take weeks.",
      { h: "How to apply" },
      "Send your application by post to the driving licence department, or hand it in at the Guichet.lu reception desk. It cannot be done by email or through MyGuichet: the only licence procedure available online is booking the theory test.",
      { l: ["For registration: the form for conversion, exchange or registration, a legible copy of both sides of the licence, and a copy of a valid identity document.", "For an exchange or a conversion, add: an ID photo and a Luxembourg criminal record extract no. 4 (bulletin n° 4) less than three months old.", "For a conversion, also add: a medical certificate and a criminal record extract from your country of origin, both less than three months old. The licence must still be valid."] },
      "Registration is free. An exchange or a conversion costs 30 euros."
    ],
    aRetenir: ["A European licence is recognised as long as it is valid, with no duty to register it.", "Registration is free, by post or at the desk.", "Licence from outside the European Economic Area: conversion is compulsory within twelve months."],
    faq: [["My licence comes from outside Europe. Is it valid?", "Yes, for the first twelve months. Within that time, and after 185 days of residence, have it converted into a Luxembourg licence: 30 euros, with no test for a car or a motorcycle. After twelve months it is no longer valid here and you must pass a test."],
      ["How much does a driving licence cost?", "A 30 euro tax stamp, plus the driving school, which sets its own prices: ask for several quotes. For a car you need at least 12 theory lessons and 16 driving lessons, one hour each. If you fail the driving test you must take 8 more: ask for the price of a single lesson too."],
      ["How do I pay a speed camera fine?", "Online, with Payconiq, by bank transfer or at a police station, within 45 days. The amount is between 49 and 145 euros. You can also contest it within that time, for example if someone else was driving. If you do not answer, a registered letter gives you another 45 days."],
      ["How do I contest a road fine?", "For a speed camera you have 45 days, plus one month if you live abroad. Contest it on MyGuichet or with the attached form, giving a serious reason: another driver, a car that was sold, rented or stolen. For a paper on your windscreen, go to the police station or write to the service shown on it. If you pay, the case is closed."],
      ["Is my European driving licence still valid?", "Yes, as long as it has not expired, and you do not have to register it. An exchange is compulsory only in a few cases, such as adding a category. Registration, which is free and possible after 185 days of residence, helps you get a duplicate quickly. A licence issued outside the European Economic Area, however, must be converted within twelve months of settling here."]],
    sources: ["Guichet.lu, on-the-spot fines (avertissement taxé)", "Guichet.lu, fine after a speed camera", "Guichet.lu, taking the driving test", "Guichet.lu, foreign driving licences"],
    empreinte: "cb2af24b4320"
  },
  vehicule: {
    fichier: "registering-a-car", titre: "Registering your car", seo: "Registering a foreign car in Luxembourg, step by step", theme: "Getting around",
    resume: "A set order, one document to obtain at each step, and six months after your declaration of arrival to finish.",
    corps: [
      { l: ["Deadline: 6 months after declaring your arrival at the commune.", "Cost: €50 registration duty (droit de chancellerie), not counting plates and inspection.", "Where: the SNCA, by appointment, with your plates already made."] },
      { h: "Your situation" },
      { l: ["My car comes from an EU country: follow the full procedure below.", "I am buying a used car already registered in Luxembourg: the seller gives you both parts of the registration certificate and a document that serves as an invoice. You insure the car, then register it in your name at the SNCA with an appointment, the €50 stamp and a valid roadworthiness test.", "I am buying new from a dealer: the dealer registers it for you. You only need insurance."] },
      { h: "The five steps" },
      "In this order: each step gives you a document the next one requires, and the SNCA refuses an incomplete file.",
      { h: "1. Reserve a number, then have the plates made" },
      "Choose a number from the current series or a personalised one. As soon as it is confirmed, have the plates made by an approved manufacturer in Luxembourg: you need them at the appointment. Reserve online on MyGuichet.lu, or contact nplaques@snca.lu, (+352) 26 62 64 00. No extra cost for the current series, €200 for a personalised number.",
      { h: "2. Insure the car" },
      "You need third-party liability cover from an insurer approved in Luxembourg. The insurance certificate is part of the file, so insurance comes before the appointment.",
      { h: "3. Pay the registration duty" },
      "Pay €50 at a counter of the Registration Duties, Estates and VAT Authority (AED) or by bank transfer to AED-GUICHET UNIQUE-TIMBRES, IBAN LU76 0019 5955 4404 7000, BIC BCEELULL. The stamp is also sold at the SNCA, with a €3 fee.",
      "The transfer reference must carry five items: surname, first name, reason, registration number and chassis number. Many banks cut this field at around fifty characters, so leave out unnecessary words, for example SURNAME FIRSTNAME TIMBRE IMMAT followed by the registration number and the chassis number.",
      { h: "4. Get the 705 sticker from customs" },
      "The vignette 705 is required for any vehicle coming from another Member State, even when no VAT is due. You must bring the vehicle itself if it is more than six months old and has done more than 6,000 km. Bring the foreign registration certificate, the invoice or contract of sale, and an identity document.",
      { l: ["Customs centre Luxembourg-Howald, 1 rue in Bouler (Croix de Gasperich), L-1350 Luxembourg, (+352) 281 84 499", "Guichet Accises Nord, 67 avenue des Alliés, L-9012 Ettelbruck, (+352) 28 18 44 11", "Monday to Friday, 8 am to 5 pm"] },
      { h: "5. Hand in your file at the SNCA" },
      "By appointment, at the centre of your choice. First check that your roadworthiness test is still valid under Luxembourg rules. Bring the complete file and the plates. You leave with a registration certificate in your name and a provisional 30-day tax sticker. Customs then bill you for the vehicle tax; the provisional sticker covers the wait.",
      { l: ["Sandweiler, 11 rue de Luxembourg, L-5230 Sandweiler", "Esch-sur-Alzette, 22 rue Jos Kieffer, L-4176 Esch-sur-Alzette", "Fridhaff, 8 rue Fridhaff, L-9379 Diekirch", "(+352) 26 62 64 00, Monday to Friday, 7.30 am to 4.30 pm"] },
      { h: "Your file" },
      "One document decides what your certificate will say: the invoice or the contract of sale. Without it, you are recorded as the holder (titulaire), not as the owner (propriétaire).",
      { l: ["Form « Demande en obtention d'un certificat d'immatriculation », signed", "Registration duty: the stamp or proof of transfer", "Valid insurance certificate", "705 sticker", "Complete foreign registration certificate: in the EU, it generally has two parts", "European certificate of conformity, if the car was first registered after 1 February 2016", "Valid roadworthiness certificate, if the vehicle needs one", "Invoice or contract of sale", "Identity document. If someone goes for you: a written authorisation and a copy of your identity document", "Luxembourg plates, made before the appointment"] },
      { h: "What the seller must give you" },
      "The Luxembourg procedure is the same everywhere. What changes is which documents the seller gives you and what they must do in their own country. If they forget, your file is incomplete, or they keep receiving the fines.",
      { l: ["France. You receive: the registration certificate (carte grise) crossed out and marked « vendu le », with date, time and signature; the transfer certificate, Cerfa 15776, in two copies; the transfer code; an administrative status certificate less than 15 days old; the roadworthiness test, less than 6 months old, if the car is over 4 years old. The seller declares the transfer online within 15 days, which produces the transfer code.", "Belgium. You receive: both parts of the registration certificate; the certificate of conformity; the compulsory Car-Pass, which records the mileage; the roadworthiness test for sale. The seller keeps the plate, which is personal, and has it cancelled by the DIV.", "Germany. You receive: both parts of the certificate, Zulassungsbescheinigung Teil I and Teil II; the report of the last roadworthiness test. The seller hands in the German plates, or applies for an export plate to drive here, with no prior deregistration."] },
      { h: "What it costs" },
      { l: ["Registration duty: €50", "Stamp bought at the SNCA: + €3", "Number from the current series: no extra cost", "Personalised number: + €200", "Transfer of a personalised number: + €24", "Plates: manufacturer's price", "Roadworthiness test in Luxembourg, if needed: €98.50, that is €77 for a car plus a €21.50 administrative fee for an imported vehicle (SNCT, prices at 2 May 2025)", "VAT: 17%, only if the car is new for tax purposes: no more than six months old, or no more than 6,000 km", "Vehicle tax: depends on the car, billed by customs"] },
      { h: "Special cases" },
      "The certificate is not in the seller's name. A contract of sale signed by both parties, dated and showing the chassis number, establishes ownership. So does an invoice from a dealer. If the certificate carries someone else's name, ask for the full chain: the contract between the registered person and your seller, then yours. Without any of these, the SNCA records you as the holder, and the certificate states that you are not identified as the owner. You can drive, insure and pay the tax, but resale and disputes become harder.",
      "A roadworthiness test passed abroad. A certificate from another Member State or Switzerland remains valid, but for the period set by Luxembourg law: first test 4 years after first registration, the next 2 years later, then every year. For example, a car over six years old tested in France more than a year ago must be tested again. The easiest way is to do it in the country of origin before you hand in the file. A Luxembourg centre may refuse a car still on foreign plates: one such refusal was recorded in September 2026.",
      "Driving before registration. With plates carrying your future number and third-party insurance, you may drive the car to the place of registration, and to a garage or a roadworthiness test."
    ],
    aRetenir: ["The order: number and plates, insurance, registration duty, 705 sticker, SNCA.", "Have the plates made before the SNCA appointment.", "The 705 sticker is required even when there is no VAT to pay.", "Without a contract of sale, you are the holder, not the owner.", "Six months after your declaration of arrival."],
    faq: [
      ["How do I sell my car in Luxembourg?", "Sign a sales contract with the buyer, then inform the SNCA within five working days, online at MyGuichet.lu, by registered letter or at the counter. If the buyer will register it abroad, ask for an export certificate: 19.80 euros."],
      ["Do I need a sticker to drive in Germany?", "Not to enter the country, but to drive in some cities, yes. A sign marked « Umwelt Zone » shows where: you then need a coloured sticker on the windscreen, or the fine is 80 euros. It costs 5 to 10 euros at a German garage or test centre, with your registration document, and is valid all over Germany."],
      ["The registration certificate is not in the seller's name. Is that a problem?", "Not necessarily: a contract of sale settles it. A contract signed by both parties, dated and identifying the car by its chassis number, establishes ownership; when the certificate is in a third person's name, ask for the full chain of contracts, from the registered person to you. Without any proof, the SNCA records you as the holder, but the certificate states that the holder is not identified as the owner."],
      ["Do I need a new roadworthiness test when I arrive in Luxembourg?", "Not if the foreign test is still valid. A certificate from another Member State or Switzerland remains valid, but for the period set by Luxembourg law: first test four years after first registration, the second two years later, then every year."],
      ["How long do I have to register a car I bring with me?", "Six months from your declaration of arrival at the commune. Before the SNCA, you need the registration number, Luxembourg insurance and the 705 sticker from customs, which is required even when no VAT is due."],
      ["How do I register an imported car?", "It depends on your situation. Import: number and plates, insurance, €50 registration duty, 705 sticker from customs, then an appointment at the SNCA with a valid roadworthiness test. Buying from a dealer: they take care of it. Buying from a private seller: it is up to you, with both parts of the certificate."]
    ],
    sources: ["German Ministry for the Environment, low-emission zone sticker", "Guichet.lu, selling a vehicle registered in Luxembourg", "Guichet.lu, registering a vehicle when you move", "SNCA, used vehicle registered in the EU", "Customs, issuing the 705 sticker", "Customs, new address in the north", "Guichet.lu, VAT on a vehicle bought in the EU", "Customs, questions about vehicles", "Guichet.lu, buying a vehicle registered in Luxembourg", "Guichet.lu, vehicle conformity", "Guichet.lu, roadworthiness test", "SNCT, price of the roadworthiness test", "Service-Public.gouv.fr, selling your vehicle", "France, declaring the transfer of a vehicle", "France, transfer certificate Cerfa 15776", "Belgium, exporting a vehicle", "Belgium, Car-Pass", "Germany, export plate, Berlin service"],
    empreinte: "bef3ca68aebe"
  },
  violences: {
    fichier: "violence-help", titre: "Violence: getting help", seo: "Violence at home or elsewhere: who to call in Luxembourg", theme: "When things go wrong",
    resume: "A helpline open day and night, a support centre, and what the police can do.",
    corps: [
      "In immediate danger, call the police on 113.",
      "If someone checks your phone or computer, open this page in a private window, or delete it from the browser history afterwards.",
      { h: "Talk to someone, day or night" },
      "20 60 10 60 is the national helpline for victims of all forms of violence. It answers 24 hours a day, 7 days a week, for victims and the people around them.",
      { h: "Go somewhere safe for help" },
      "The national centre for victims of violence (Centre national pour victimes de violences) has been open day and night since May 2026, at 3A, Val Sainte-Croix in Luxembourg City. It receives everyone, whatever their age or gender. It offers medical, psychological and legal help, and the police if you ask for them. Free legal consultations are held there every week.",
      { h: "Leaving or keeping the home" },
      "With the public prosecutor's agreement, the police can remove the violent person from the home. In a divorce, the court can also decide at any time who keeps the home and where the children live.",
      "If you cannot afford a lawyer, legal aid (assistance judiciaire) can pay for one. When the case is against your spouse, their income is not counted."
    ],
    aRetenir: ["Immediate danger: 113.", "Helpline, day and night: 20 60 10 60.", "Support centre, day and night: Centre national pour victimes de violences, in Luxembourg City."],
    faq: [["I am facing violence at home. Who can I call?", "In danger, the police on 113. To talk and get guidance, 20 60 10 60 answers day and night, for victims and the people around them. The national centre for victims of violence, in Luxembourg City, is also open day and night."]],
    sources: ["Government, national centre for victims of violence, 4 May 2026", "Government, domestic violence: phone numbers, 2020", "Government, 2025 report on violence (PDF)", "Guichet.lu, legal aid"],
    empreinte: "3ea115f297ef"
  },
  probleme_travail: {
    fichier: "problem-at-work", titre: "A problem at work", seo: "Harassment, pregnancy, accident, Sunday work: your rights at work in Luxembourg", theme: "When things go wrong",
    resume: "Harassment, pregnancy, accident, Sunday work, missing payslip: your rights and who to talk to.",
    corps: [
      "Keep a written record of everything, with dates. Your first support is the staff delegation (délégation du personnel), then the labour inspectorate (Inspection du travail et des mines, ITM).",
      { h: "Bullying at work" },
      "This means behaviour which, by being repeated, harms your dignity or your health. Tell the employer in writing: they must stop it at once, and the measures must not be at your expense. If they do nothing, you or the staff delegation can turn to the ITM.",
      "A dismissal in retaliation is void. You have 15 days to ask the president of the labour court to declare it so.",
      { h: "Pregnant" },
      "The employer may not dismiss you from the moment a doctor has confirmed the pregnancy until twelve weeks after the birth. If the letter arrives before that confirmation, you have eight days to send a certificate by registered letter. You then have 15 days to ask the labour court to cancel the dismissal.",
      { h: "Accident at work or on the way" },
      "Tell the employer straight away. They are the one who reports the accident to the accident insurance (Association d'assurance accident). If they do not, you can file a claim with it yourself, within a year. The normal route between home and work is covered, including the detour to drop off a child or for regular car sharing. This also applies to a cross-border worker insured in Luxembourg.",
      { h: "Sunday work" },
      "Every hour worked on a Sunday is paid 70% more. You also get time off: a full day if you worked more than four hours, otherwise half a day. Exception: in hotels, restaurants and cafés, and in farming, the law replaces the extra pay with two more days of leave, from twenty Sundays worked in the year. Your collective agreement may be more generous.",
      { h: "No payslip" },
      "Every month the employer must give you an exact, detailed statement: hours, rates and amounts. At the end of the contract, they have five days to hand over the last one and pay what is still owed."
    ],
    aRetenir: ["Pregnant and dismissed: 8 days to send the certificate, 15 days to go to court.", "Accident, even on the way to work: tell the employer straight away.", "Sundays: 70% more and time off, except in hotels, restaurants and farming."],
    faq: [
      ["Am I protected against dismissal if I am pregnant?", "Yes, from the moment a doctor has confirmed the pregnancy until twelve weeks after the birth. If the letter arrived before that, send a certificate by registered letter within eight days. You then have 15 days to ask the labour court to cancel the dismissal."],
      ["What should I do after an accident at work or on the way there?", "Tell your employer straight away: they report the accident to the accident insurance (Association d'assurance accident). If they do not, you can file a claim yourself within a year. The normal route between home and work is covered, for cross-border workers too."],
      ["How much am I paid if I work on a Sunday?", "70% more for each hour. You also get time off: a day if you worked more than four hours, otherwise half a day. In hotels, restaurants, cafés and farming it works differently: two more days of leave, from twenty Sundays in the year."],
      ["I am being bullied at work. What can I do?", "Write down the facts and dates, and tell the employer in writing: they must stop the bullying immediately. Talk to the staff delegation. If nothing changes, turn to the labour inspectorate (ITM)."],
      ["My employer does not give me a payslip", "The law requires them to give you a detailed statement every month: hours, rates and amounts. Ask for it in writing. If they refuse, contact the labour inspectorate (ITM)."]
    ],
    sources: ["Legilux, Labour Code, articles L. 125-7, L. 231-6, L. 231-7, L. 246-2 to L. 246-7 and L. 337-1", "Guichet.lu, reporting an accident at work or on the way to work", "Guichet.lu, legal aid"],
    empreinte: "863aa350c96c"
  },
  probleme_logement: {
    fichier: "problem-with-my-home", titre: "A problem with my home", seo: "Repairs, mould, sale, end of lease: tenants' rights in Luxembourg", theme: "When things go wrong",
    resume: "Repairs refused, mould, home put up for sale, end of lease, subletting: what the law says for tenants.",
    corps: [
      "You rent, and something is wrong. The law protects tenants fairly well, as long as you put things in writing and keep paying the rent: failing to meet your obligations can end the lease.",
      { h: "Repairs, damp, heating" },
      "The landlord must hand over a home in good condition and carry out all necessary repairs during the lease. Only minor everyday upkeep is yours. They are also liable for defects that prevent you from using the home, even if they did not know about them.",
      "Take photos, then send a registered letter with a clear deadline. If nothing happens, the justice of the peace (juge de paix) for the place where the home is located can decide. If urgent works last more than forty days, the rent is reduced in proportion.",
      { h: "The home is sold" },
      "The sale does not end your lease. The new owner can only ask you to leave if they, or a close relative, want to live there. They must write to you by registered letter within three months of the purchase, with six months' notice. You can ask the justice of the peace to extend it, with departure no later than twelve months after the letter.",
      { h: "The lease comes to an end" },
      "You do not have to leave. The lease continues by itself, with no time limit. The landlord can only end it to live there themselves or house a close relative, if you do not meet your obligations, or for another serious reason that they must prove.",
      { h: "Subletting, sharing" },
      "Subletting is allowed unless your lease forbids it, which is common: read it again. A formal flat share (colocation) needs the landlord's agreement and a written pact between the flatmates. All of them are jointly liable for the rent. Anyone leaving gives three months' notice and looks for a replacement."
    ],
    aRetenir: ["Write by registered letter, keep the evidence, keep paying the rent.", "Sale or end of the lease: you do not have to leave straight away.", "If you are stuck: the justice of the peace for the place where the home is located."],
    faq: [["Heating breakdown or water leak: who pays for the repair?", "The landlord, for the roof, the heating, the bathroom fittings, the pipes and anything worn out by age. The tenant pays for small repairs and everyday upkeep. Tell the landlord in writing at once, with photos. If there is damage, tell your insurer too."],
      ["I am refused a home because of my origin. What can I do?", "It is forbidden: the law of 28 November 2006 also covers housing. Keep the adverts and messages. The centre for equal treatment (Centre pour l'égalité de traitement) informs and advises victims."],
      ["My neighbour is noisy at night. What can I do?", "Talk to them first, then tell the landlord or the building manager (syndic). If it goes on, call the police while the noise is happening: disturbance at night is punished with a fine under the Criminal Code. Write down the dates and times. Your commune's rules may set further hours."],
      ["Can my landlord enter my home without warning?", "No. The landlord may keep a spare set of keys, but only for an emergency, such as a fire or a serious leak, and must tell you as soon as possible. For a viewing or for works, they make an appointment with you. Nor can they cut off your water, electricity or heating without risking being held liable."],
      ["My neighbour's smoke or smells bother me, what can I do?", "Talk to them first, simply. In a block of flats, read the co-ownership rules and tell the managing agent (syndic). The law protects against a disturbance that goes beyond the normal inconveniences of living next to others, but a judge decides, case by case. Write down the dates and keep evidence. Your social office or a lawyer can advise you."],
      ["The landlord refuses to do repairs. What can I do?", "The law requires them to do all necessary repairs, except minor upkeep. Send a registered letter with photos and a deadline. Keep paying the rent. If they do not act, go to the justice of the peace for the place where the home is located."],
      ["My home has been sold. Do I have to leave?", "No, the sale does not end the lease. The new owner can only terminate it to live there themselves, or for a close relative. They must do so by registered letter within three months of the purchase, with six months' notice."],
      ["My lease is coming to an end. Do I have to leave?", "No. It continues by itself, with no time limit. The landlord can only end it to live there themselves or house a close relative, if you do not meet your obligations, or for a serious reason that they prove."],
      ["Can I sublet my home or a room?", "Yes, unless your lease forbids it, which is common. Read it again and ask for the landlord's agreement in writing."]],
    sources: ["Logement.lu, questions about residential leases", "Civil Code, article 544, disturbance between neighbours", "Ministry of Housing, questions about leases", "Legilux, law of 28 November 2006 on equal treatment", "Government, Centre for Equal Treatment", "Legilux, Criminal Code, article 561", "Legilux, law on residential leases, articles 2 to 2sexies, 12 and 19", "Legilux, Civil Code, articles 1717 to 1724", "Guichet.lu, legal aid"],
    empreinte: "217d83989d65"
  }
};
