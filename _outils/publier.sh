#!/bin/bash
# Deux étapes, pour ne pas remettre le site en ligne à chaque petit changement.
#   bash _outils/publier.sh garder                   le travail fini et testé va dans pre-prod, rien n'est en ligne
#   bash _outils/publier.sh prod "Titre" corps.md    pre-prod va dans main, ce qui met le site en ligne
#   bash _outils/publier.sh urgence "Titre" corps.md pareil, sans attendre le lendemain
# prod n'accepte qu'une mise en ligne par jour, à partir de 5 h UTC (6 h à Luxembourg en hiver).
# urgence : site cassé, chiffre faux qui peut tromper quelqu'un, ou demande de l'utilisateur.
cd "$(dirname "$0")/.." || exit 1
R=repos/lux-guide/lux-guide.github.io
B=$(git branch --show-current)
non() { echo "Refusé : $1"; exit 1; }

[ -n "$B" ] && [ "$B" != main ] && [ "$B" != pre-prod ] || non "se placer sur une branche de travail"
git fetch -q origin main pre-prod || non "main et pre-prod illisibles"
# Seul un travail qui contient déjà tout le reste peut avancer pre-prod : rien n'est écrasé.
git merge-base --is-ancestor origin/main HEAD || non "fusionner d'abord origin/main dans la branche"
git merge-base --is-ancestor origin/pre-prod HEAD || non "fusionner d'abord origin/pre-prod dans la branche"

if [ "$1" = prod ]; then
  dernier=$(TZ=UTC git log origin/main -1 --format=%cd --date=format-local:%F)
  [ "$dernier" != "$(date -u +%F)" ] || non "déjà mis en ligne aujourd'hui"
  [ "$(date -u +%-H)" -ge 5 ] || non "attendre 5 h UTC"
fi
case "$1" in garder) ;; prod|urgence) [ -n "$2" ] && [ -f "$3" ] || non "il faut un titre et un fichier de texte" ;; *) non "garder, prod ou urgence" ;; esac

node _outils/questions.js | grep -q RATÉ && non "des questions ratées"
node _outils/questions_langues.js >/dev/null || non "des questions en anglais, portugais, allemand ou italien ratées (node _outils/questions_langues.js)"
node _outils/pages.js 2>&1 | grep -q "écrites" || non "les pages ne se refont pas"
[ -z "$(git status --porcelain)" ] || non "il reste des changements à commiter"
# Un fichier changé depuis la mise en ligne mais appelé avec le même ?v= : les navigateurs garderaient l'ancien.
numeros() { git grep -hoE "(^|[^a-z_])${1//./\\.}\?v=[0-9]+" "$2" -- '*.html' '*.js' '*.css' | grep -oE 'v=[0-9]+' | sort -u | tr '\n' ' '; }
for f in $(git diff --name-only --diff-filter=M origin/main HEAD -- '*.js' '*.css' '*.svg' | grep -vE '^(_outils|_tickets)/'); do
  n=$(numeros "$(basename "$f")" HEAD)
  [ -z "$n" ] || [ "$n" != "$(numeros "$(basename "$f")" origin/main)" ] || non "$f a changé, son numéro ?v= non"
done
git push -q -u origin "$B" && git push -q origin HEAD:pre-prod || non "envoi impossible"
echo "pre-prod : $(git rev-parse --short HEAD), $(git rev-list --count --no-merges origin/main..HEAD) commit(s) en attente"
[ "$1" = garder ] && exit 0

[ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ] || non "rien à mettre en ligne"
N=$(gh api -X POST $R/pulls -f title="$2" -f head=pre-prod -f base=main -F body=@"$3" --jq .number) || non "demande de fusion impossible"
sleep 4
gh api -X PUT $R/pulls/$N/merge -f merge_method=merge -f sha="$(git rev-parse HEAD)" --jq .merged || non "fusion impossible, demande $N ouverte"
git fetch -q origin main && git merge -q --ff-only origin/main && git push -q origin "$B" HEAD:pre-prod
echo "En ligne dans une minute : demande $N, main $(git rev-parse --short HEAD). Vérifier « pages build and deployment »."
