# KotovaDemo – Siivousvuorojen hallinta

Demolinkki : https://kotovademosergeydolzhenko.onrender.com/

Demon kokeileminen

Aloita demon kokeilu painamalla Palauta demo -painiketta. Toiminto palauttaa alkuperäiset demotiedot ja luo esimerkkivuorot kuluvalle päivälle.

Julkaistu demo käyttää yhteistä demotietokantaa, joten tietojen palauttaminen vaikuttaa kaikkiin demon käyttäjiin.

## Ratkaistava ongelma

Demo helpottaa siivousyrityksen päivittäistä työnjohtoa työntekijöiden poissaolotilanteissa. Poissaolon merkitseminen vapauttaa työntekijän poissaoloajalle osuvat siivousvuorot, joihin voidaan etsiä sijainen.

## Keskeiset toiminnallisuudet

- Päivittäisten siivousvuorojen ja työntekijöiden työmäärän tarkastelu.
- Työntekijän poissaolon merkitseminen ja siihen liittyvien vuorojen automaattinen vapauttaminen.
- Vapautuvien vuorojen esikatselu ennen poissaolon vahvistamista.
- Sijaisten etsiminen ja suositteleminen.
- Sijaisen valitseminen ja vahvistaminen.
- Poissaolon peruuttaminen.
- Alkuperäisten demotietojen palauttaminen.

## Sijaisen valintaperusteet

Sijaisen saatavuutta arvioitaessa tarkistetaan työntekijän aktiivisuus, työajat, poissaolot ja mahdolliset päällekkäiset siivousvuorot.

Työntekijät järjestetään seuraavassa järjestyksessä:

1. Saatavuus – käytettävissä olevat työntekijät ensin.
2. Päivän suunniteltu siivousaika – vähiten siivousaikaa ensin.
3. Nimi – aakkosjärjestyksessä.
4. Tunniste – jos muut vertailuperusteet ovat samat.

Sijaiseksi suositellaan järjestyksessä ensimmäistä käytettävissä olevaa työntekijää. Käyttäjä voi kuitenkin valita myös muun käytettävissä olevan työntekijän.

Jos sopivaa sijaista ei löydy, vuoro jää avoimeksi. Käyttäjälle näytetään myös syyt, joiden vuoksi työntekijät eivät ole käytettävissä.

## Teknologiat ja tärkeimmät valinnat

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, TanStack Query ja Axios.
- **Backend:** Node.js, Express, TypeScript ja Zod.
- **Tietokanta:** PostgreSQL (Neon) ja Drizzle ORM.
- **Julkaisuympäristö:** Docker ja Render.


## Testaus

Toiminnallisuutta on testattu manuaalisesti seuraavissa tilanteissa:

- Poissaolon merkitseminen ja siihen liittyvien vuorojen vapautuminen.
- Sijaisen etsiminen ja vahvistaminen.
- Tilanne, jossa sopivaa sijaista ei löydy.
- Virheellisen poissaoloajan käsittely.
- Poissaolon peruuttaminen.
- Demotietojen palauttaminen.

## Rajaukset ja jatkokehitys

Demon toteutuksessa keskityttiin poissaolojen hallintaan ja sijaisten löytämiseen. Käyttäjähallintaa, työntekijöiden ja asiakkaiden ylläpitoa sekä uusien siivousvuorojen luomista ei toteutettu.

Poissaolon peruuttaminen ei automaattisesti palauta aiemmin vapautettuja vuoroja työntekijälle.

Mahdollisia jatkokehityskohteita ovat:

- Siirtymäaikojen ja asiakaskohteiden sijaintien huomioiminen sijaisen valinnassa.
- Käyttäjätunnistus ja käyttöoikeudet.
- Automaattiset ilmoitukset työntekijöille.
- Automaattiset testit.

Kaikki sovelluksessa käytettävät tiedot ovat kuvitteellisia, eikä demo ole yhteydessä oikeisiin yritysjärjestelmiin.

## Käynnistysohje

### Vaatimukset

- Node.js 24
- npm
- PostgreSQL-tietokanta

### Backend

Siirry `server`-kansioon ja asenna riippuvuudet:

```bash
cd server
npm ci
```

Luo `server`-kansioon `.env`-tiedosto:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=your_database_connection_string
DEMO_RESET_ENABLED=true
```

Suorita tietokantamigraatiot ja lisää demotiedot tyhjään tietokantaan:

```bash
npm run db:migrate
npm run db:seed
```

Käynnistä backend:

```bash
npm run dev
```

### Frontend

Avaa uusi terminaali projektin juurikansiossa:

```bash
cd client
npm ci
npm run dev
```

Sovellus on käytettävissä osoitteessa `http://localhost:5173`.

### Demon käyttäminen

Demotietojen palauttaminen onnistuu käyttöliittymän **Palauta demo** -painikkeella. Toiminto poistaa aiemmat demotiedot ja luo uudet esimerkkitiedot kuluvalle päivälle.

Julkaistu demo käyttää yhteistä demotietokantaa, joten tietojen palauttaminen vaikuttaa kaikkiin demon käyttäjiin.
