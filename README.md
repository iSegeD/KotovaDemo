# KotovaDemo – Siivousvuorojen hallinta

## Ratkaistava ongelma

Siivousyrityksen päivittäisessä työnjohdossa työntekijöiden poissaolot voivat aiheuttaa äkillisiä muutoksia työvuoroihin. Työnjohdon on tällöin löydettävä sopiva sijainen huomioiden työntekijöiden työajat, muut työvuorot ja poissaolot.

KotovaDemo helpottaa tätä prosessia näyttämällä vapautuvat siivousvuorot ja ehdottamalla niihin sopivia työntekijöitä.

## Keskeiset toiminnallisuudet

- Päivittäisten siivousvuorojen ja työntekijöiden työmäärän tarkastelu.
- Työntekijän poissaolon merkitseminen ja siihen liittyvien vuorojen automaattinen vapauttaminen.
- Vapautuvien vuorojen esikatselu ennen poissaolon vahvistamista.
- Sijaisten etsiminen työntekijöiden saatavuuden ja suunnitellun työmäärän perusteella.
- Sijaisen valitseminen ja vahvistaminen.
- Poissaolon peruuttaminen.
- Alkuperäisten demotietojen palauttaminen.

Jos sopivaa sijaista ei löydy, vuoro jää avoimeksi. Käyttäjälle näytetään myös syyt, joiden vuoksi muut työntekijät eivät ole käytettävissä.

## Teknologiat ja tärkeimmät valinnat

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, TanStack Query ja Axios.
- **Backend:** Node.js, Express, TypeScript ja Zod.
- **Tietokanta:** PostgreSQL (Neon) ja Drizzle ORM.
- **Julkaisuympäristö:** Docker ja Render.

Frontend ja backend on erotettu toisistaan selkeän rakenteen ja ylläpidettävyyden vuoksi.

Sijaisen valinnassa huomioidaan työntekijän aktiivisuus, työajat, poissaolot ja päällekkäiset siivousvuorot. Saatavilla olevista työntekijöistä suositellaan henkilöä, jolla on vähiten suunniteltua siivousaikaa kyseisenä päivänä.

Tietokantatransaktioita ja lukituksia käytetään tietojen eheyden varmistamiseen sekä ristiriitaisten varausten ehkäisemiseen.

## Testaus

Sovelluksen toiminnallisuutta on testattu manuaalisesti seuraavissa tilanteissa:

- Poissaolon merkitseminen ja siihen liittyvien vuorojen vapautuminen.
- Sopivan sijaisen etsiminen ja vahvistaminen.
- Tilanne, jossa sopivaa sijaista ei ole saatavilla.
- Virheellisen poissaoloajan käsittely.
- Poissaolon peruuttaminen.
- Demotietojen palauttaminen.

## Rajaukset ja jatkokehitys

Demon toteutuksessa keskityttiin poissaolojen hallintaan ja sijaisten löytämiseen. Käyttäjähallintaa, työntekijöiden ja asiakkaiden ylläpitoa sekä uusien siivousvuorojen luomista ei toteutettu.

Mahdollisia jatkokehityskohteita ovat:

- Siirtymäaikojen ja asiakaskohteiden sijaintien huomioiminen sijaisen valinnassa.
- Käyttäjätunnistus ja käyttöoikeudet.
- Automaattiset ilmoitukset työntekijöille.
- Automaattiset testit.

Kaikki sovelluksessa käytettävät tiedot ovat kuvitteellisia, eikä demo ole yhteydessä oikeisiin yritysjärjestelmiin.