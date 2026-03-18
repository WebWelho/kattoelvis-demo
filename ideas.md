# Katto Elvis – Sivuston uudelleensuunnittelu: Designideat

## Lähtökohta
Katto Elvis on kuopiolainen katto- ja julkisivuremonttialan yritys, jolla on kolmen vuosikymmenen kokemus. Nykyinen sivusto on tumma (musta/punainen), visuaalisesti raskas ja SEO-optimoimaton. Tavoitteena on raikas, ammattimainen ja luotettava ilme, joka säilyttää alkuperäisen sisällön.

---

<response>
<text>

## Idea 1: "Nordic Industrial" – Pohjoismainen teollisuusromantiikka

**Design Movement:** Scandinavian Industrial – yhdistää pohjoismaisen minimalismin rakennusalan rouheaan autenttisuuteen.

**Core Principles:**
1. Materiaalien rehellisyys – betoni, teräs ja puu näkyvät tekstuureina
2. Toiminnallinen selkeys – jokainen elementti palvelee tarkoitusta
3. Kontrastinen harmonia – vaalea pohja, tummat aksentit, lämmin metalliväri
4. Luotettavuuden viestintä – vakaa, järkkymätön visuaalinen kieli

**Color Philosophy:**
- Pohja: Lämmin valkoinen (oklch(0.98 0.005 80)) – puhdas mutta ei kliininen
- Primääri: Teräksenharmaa (oklch(0.35 0.01 250)) – ammattimainen, vakaa
- Aksentti: Kuparinen oranssi (oklch(0.65 0.14 55)) – lämpö, energia, katto-teema
- Tuki: Vaaleanharmaa (oklch(0.93 0.005 250)) – sektioiden tausta

**Layout Paradigm:** Asymmetrinen masonry-grid, jossa kuvat ja tekstilohkot lomittuvat luonnollisesti. Hero-osio on full-bleed kuva, jonka päällä on diagonaalinen leikkaus (clip-path) tuomassa dynaamisuutta.

**Signature Elements:**
1. Diagonaaliset sektioiden väliset leikkaukset (viittaus kattokulmiin)
2. Kuparinen viiva-aksentti otsikoiden alla ja korttien reunoissa
3. Betonitekstuuri taustana avainosioissa

**Interaction Philosophy:** Tarkoituksenmukainen ja hillitty – hover-efektit paljastavat lisätietoa, scrollaus tuo elementit näkyviin luonnollisesti. Ei turhaa liikettä.

**Animation:** Fade-up scroll-animaatiot (200ms ease-out), korttien hienovarainen scale-hover (1.02), kuparisen viivan liukuva piirto otsikoiden alle.

**Typography System:** 
- Otsikot: Outfit (semi-bold/bold) – moderni, geometrinen, ammattimainen
- Leipäteksti: Source Sans 3 – erinomainen luettavuus, neutraali

</text>
<probability>0.08</probability>
</response>

---

<response>
<text>

## Idea 2: "Architectural Blueprint" – Arkkitehtuurinen piirustusmaailma

**Design Movement:** Technical Drafting Aesthetic – inspiraatio rakennuspiirustuksista ja teknisestä dokumentaatiosta, modernisoituna digitaaliseen muotoon.

**Core Principles:**
1. Tarkkuus ja järjestys – grid-pohjainen, mittakaavallinen asettelu
2. Informatiivinen eleganssi – data ja tieto esitetään kauniisti
3. Käsityöläisyys – viittaukset käsin piirrettyyn ja tekniseen osaamiseen
4. Avoimuus – läpinäkyvä, luotettava kommunikaatio

**Color Philosophy:**
- Pohja: Piirustuspaperinvalkoinen (oklch(0.97 0.008 85)) – lämmin, paperinen
- Primääri: Syvä siniharmaa (oklch(0.30 0.04 250)) – tekninen, luotettava
- Aksentti: Punainen merkintäväri (oklch(0.55 0.20 25)) – huomio, CTA, Katto Elviksen brändi
- Viiva: Ohut harmaa (oklch(0.80 0.005 250)) – grid-viivat, rajaukset

**Layout Paradigm:** Näkyvä grid-järjestelmä, jossa ohuet viivat jakavat sisällön lohkoihin kuin arkkitehtuuripiirustuksessa. Epäsymmetrinen 8-kolumninen grid, jossa sisältö asettuu eri levyisiin lohkoihin.

**Signature Elements:**
1. Ohut grid-viivaverkko, joka näkyy taustalla hienovaraisesti
2. "Mittaviiva"-elementit osioiden välissä
3. Punaiset ympyrämerkit (kuin piirustuksen huomautukset) korostamassa avainlukuja

**Interaction Philosophy:** Piirustuksen "paljastuminen" – elementit piirtyvät näkyviin kuin kynällä vedettynä. Hover paljastaa lisäkerroksia tiedosta.

**Animation:** SVG path draw -animaatiot viivoille, fade-in teksteille, counter-animaatiot avainluvuille (kokemusvuodet, projektit).

**Typography System:**
- Otsikot: Space Grotesk – tekninen, geometrinen, moderni
- Leipäteksti: IBM Plex Sans – selkeä, tekninen luettavuus
- Aksentti: IBM Plex Mono – lukuarvot ja tekniset tiedot

</text>
<probability>0.05</probability>
</response>

---

<response>
<text>

## Idea 3: "Clean Craft" – Puhdas käsityöläisyys

**Design Movement:** Modern Craft – yhdistää käsityöläisperinteen moderniin web-designiin. Korostaa luotettavuutta, ammattitaitoa ja suomalaista suoraviivaisuutta.

**Core Principles:**
1. Selkeys ennen kaikkea – viesti välittyy sekunneissa
2. Lämmin ammattimaisuus – ei kylmä, ei liian leikkisä
3. Visuaalinen hierarkia – silmä ohjautuu luonnollisesti
4. Toimintaan ohjaava – jokainen osio johtaa yhteydenottoon

**Color Philosophy:**
- Pohja: Puhdas valkoinen (oklch(1 0 0)) – raikas, avoin
- Primääri: Tumma liuskekivi (oklch(0.25 0.02 240)) – vakaa, ammattimainen
- Aksentti: Elävä punainen (oklch(0.55 0.22 25)) – energia, brändiväri, CTA
- Lämmin tausta: Hiekan sävy (oklch(0.96 0.01 80)) – lämmin kontrasti valkoiselle
- Tukiväri: Teräksen harmaa (oklch(0.60 0.01 250)) – sekundäärinen teksti

**Layout Paradigm:** Selkeä, leveä single-column hero, jota seuraa vuorotteleva 2-kolumninen layout (kuva + teksti, teksti + kuva). Palvelukortit 3-kolumnisessa gridissä. Runsas whitespace.

**Signature Elements:**
1. Punaiset aksenttiviivat ja -palkit (viittaus Katto Elviksen brändiin)
2. Suuret, korkealaatuiset kuvat kattotöistä – luottamusta herättävät
3. Luottamusmerkit-palkki (kumppanilogot) horisontaalisena nauhana

**Interaction Philosophy:** Suoraviivainen ja luotettava – selkeät hover-tilat, painikkeet reagoivat välittömästi, scroll-animaatiot ovat hillittyjä mutta ammattimaisia.

**Animation:** Elementit liukuvat sisään alhaalta (fade-up, 300ms), palvelukortit saavat hienovaraisen varjon hoverin yhteydessä, CTA-painikkeet pulssoivat kevyesti huomion kiinnittämiseksi.

**Typography System:**
- Otsikot: Plus Jakarta Sans (bold) – moderni, lämmin, erottuva
- Leipäteksti: Inter (regular/medium) – universaali luettavuus
- Korostus: Plus Jakarta Sans (semi-bold) – väliotsikot

</text>
<probability>0.07</probability>
</response>

---

## Valinta: Idea 1 – "Nordic Industrial"

Valitsen Nordic Industrial -lähestymistavan, koska se:
1. Viestii parhaiten rakennusalan ammattitaidosta ja luotettavuudesta
2. Erottuu kilpailijoista pohjoismaisen teollisuusromantiikan kautta
3. Luo raikasta mutta lämmintä tunnelmaa (ohje: "raikas ja vaalea")
4. Diagonaaliset leikkaukset viittaavat kattokulmiin – brändin mukainen
5. Kuparinen aksenttiväri tuo lämpöä ja energiaa ilman aggressiivista punaista
