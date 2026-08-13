# desco — web stranica

Statična, višestranična web stranica (bez potrebe za posebnim serverom/bazom).
Stranice: `index.html`, `usluge.html`, `o-nama.html`, `nacin-rada.html`,
`projekti.html`, `kontakt.html`, `hvala.html` (stranica zahvale nakon slanja
forme). Zajednički stilovi u `styles.css`, interakcije u `script.js`, logo i
favicon u `assets/`.

## 1. Hosting + domena (preporuka: Netlify)

Najjednostavniji način da stranica bude dostupna na domeni, uključujući
besplatan SSL i automatsko primanje kontakt-forme na e-mail:

1. Napravite besplatan račun na [netlify.com](https://www.netlify.com).
2. Odaberite "Deploy manually" i povucite cijelu mapu sa svim datotekama
   (`index.html`, `styles.css`, `script.js`, `assets/`, itd.) na Netlify —
   ili povežite GitHub repozitorij za automatski deploy pri svakoj promjeni.
3. Netlify sam prepozna formu u `kontakt.html` (zbog `data-netlify="true"`)
   i počinje primati prijave — vidljive u Site settings → Forms.
4. U Site settings → Forms → Form notifications dodajte "Email notification"
   i unesite e-mail adresu na koju želite primati upite. Gotovo — svaka
   ispunjena forma stiže na taj mail.
5. U Site settings → Domain management dodajte svoju domenu (ili kupite
   novu izravno kroz Netlify) i slijedite upute za DNS/nameservere.

Ako se stranica hostira negdje drugdje (Vercel, GitHub Pages, cPanel,
vlastiti VPS), Netlify Forms neće raditi — u tom slučaju formu je potrebno
spojiti na vanjski servis poput [Formspree](https://formspree.io) ili
[Web3Forms](https://web3forms.com) (obojica imaju besplatan plan, rade bez
vlastitog backenda — samo se promijeni `action` atribut forme u
`kontakt.html` na URL koji dobijete od servisa), ili na vlastiti backend
endpoint koji šalje e-mail (npr. preko Node.js + Nodemailer).

## 2. Prije objave — obavezno zamijeniti

Sljedeći placeholderi (u uglatim zagradama) nalaze se u `kontakt.html`,
`index.html` (JSON-LD) i footeru svake stranice — treba ih zamijeniti
stvarnim podacima tvrtke:

- `[ADRESA]`, `[GRAD]`, `[POŠTANSKI BROJ]`
- `[E-MAIL]`, `[TELEFON]`, `[RADNO VRIJEME]`
- `[OIB]`
- `https://www.desco.hr/` — zamijeniti stvarnom domenom u `<link rel="canonical">`,
  Open Graph oznakama i JSON-LD podacima na svakoj stranici.
- `assets/og-image.jpg` — treba dodati stvarnu sliku za dijeljenje na
  društvenim mrežama (trenutno je referencirana, ali ne postoji kao datoteka).

## 3. Lokalni pregled

Bez posebne instalacije — dovoljno je otvoriti `index.html` u browseru.
Za pregled s ispravnim relativnim putanjama (preporučeno), pokrenite lokalni
server iz mape sa stranicom, npr.:

```
python3 -m http.server 8000
```

i otvorite `http://localhost:8000` u browseru.
