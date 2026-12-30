# Après janvier_2027.py : les traductions sont à jour, on enregistre leurs empreintes (depuis le dépôt).
F="impots_classes vehicule coup_dur allocations contrat_travail conge_parental pension independant handicap etudes"
for l in pt de it es; do node _outils/pages.js --relu $l $F >/dev/null; done
EMP=$(node _outils/pages.js --empreintes) python3 - $F <<'P'
import os,sys,re
e=dict(l.split()[:2] for l in os.environ['EMP'].split('\n') if len(l.split())>=2)
p='_outils/traductions_en.js'; t=open(p,encoding='utf-8',newline='').read()
for f in sys.argv[1:]:
    m=re.search(r'(?m)^\s*"?%s"?: \{'%f,t); i=t.index('empreinte: "',m.start())+12; j=t.index('"',i); t=t[:i]+e[f]+t[j:]
open(p,'w',encoding='utf-8',newline='').write(t)
P
node _outils/pages.js | tail -2
