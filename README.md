# Site nou – IP Școala Profesională nr. 6, Chișinău

Propunere de site nou pentru Școala Profesională nr. 6 (filialele Buiucani și Centru), pregătită de AI în Acțiune.

## Pagini

| Rută | Pagina |
|---|---|
| `/` | Acasă |
| `/despre` | Despre noi: istoric, misiune, organigramă, catedre, posturi vacante |
| `/meserii` | Meserii de 3 ani, 2 ani și învățământ dual |
| `/admitere` | Pașii de admitere, actele, comisia, documente, întrebări frecvente |
| `/elevi` | Orar, Moodle, consiliul elevilor, practică, psiholog, bibliotecă, cămin |
| `/noutati` | Noutăți, cu filtru pe categorii |
| `/transparenta` | Documente publice, cu căutare și categorii |
| `/contacte` | Telefoane, e-mail, cele două filiale cu link la Google Maps |

Butonul „Aplică acum” apare doar pe pagina Admitere.

## Tehnologie

Vite + React + TypeScript + Tailwind CSS (același stack ca Lovable).

```bash
npm install
npm run dev      # http://localhost:8080
npm run build    # rezultatul în dist/
```

## Unde se schimbă conținutul

- Textele comune (contacte, filiale, meserii, știri, documente): `src/data/continut.ts`
- Fiecare pagină: `src/pages/*.tsx`
- Antetul, subsolul și meniul: `src/components/Layout.tsx`
- Pozele: `public/img/`
- Culorile și fontul: `tailwind.config.ts`

## De completat de școală

- Mesajul și fotografia directorului (pagina Despre)
- Linkurile reale la PDF-uri (Admitere, Transparență, Elevi), orarul și Moodle
- Componența Consiliului de etică, programul psihologului
- Confirmarea datelor din FAQ (finanțare, bursă)

## Date personale

Site-ul nu publică liste cu nume de candidați sau elevi. Rezultatele admiterii se văd pe e-Admitere sau la comisia de admitere.
