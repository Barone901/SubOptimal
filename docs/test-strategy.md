# Testovacia stratégia

## Projekt a rozsah

ClockClock je samostatne prevádzkovaný nástroj na evidenciu pracovného času. Prehliadač používa HTML a čistý JavaScript, server Express sprístupňuje rozhrania `/auth` a `/api`. SQLite ukladá používateľov, relácie, zákazníkov a časové záznamy. Rozpracovaný časovač sa obnovuje z lokálneho úložiska prehliadača. Podľa sprievodnej dokumentácie má pôvodný archív `ClockClock-main.zip` v komentári commit `37655b3c330e1a75f06341f172cf620bc1e7aed2`; aplikačný `package.json` uvádza verziu `1.0.0`.

| V rozsahu | Hranica rozsahu |
| --- | --- |
| Lokálne prihlásenie a odhlásenie, používateľská rola | Viditeľnosť používateľských funkcií a bežný výpis vlastných dát; posúdenie bezpečnosti mimo rozsahu. |
| Tracker a ručné záznamy | Spustenie, pauza, obnova po načítaní, uloženie, úprava, čas cez polnoc, zrušenie mazania. |
| Zákazníci a referenčná integrita | Pridanie, premenovanie, výber v trackeri a zachovanie zákazníka s existujúcim záznamom. |
| Reporty a CSV | Súčet, filter podľa zákazníka a export vrátane zápisu úvodzoviek a číselnej nuly. |

OIDC a obnova hesla cez SMTP vyžadujú ďalšie služby. Tlač PDF, mini časovač, systémové notifikácie, jazykové mutácie, prevádzkové zaťaženie a obnova po páde servera zostávajú mimo rozsahu. Obnova po načítaní stránky a trvácnosť úpravy po načítaní sú pokryté samostatne.

## Ciele a prístupy

- **UI/E2E** overuje kroky, ktoré používateľ vidí, vrátane prechodu stavov časovača, tabuľky, dialógov a stiahnutého súboru. Playwright používa skutočný prehliadač, server a SQLite.
- **HTTP/API** overuje odpovede a uložený stav pri práci so záznamami, hranice dátumov a bežné výpisy dvoch samostatných účtov. Playwright používa samostatné relácie a rovnaký lokálny server.
- **Manuálne vykonanie** umožňuje členom tímu prejsť kroky v skutočnom tempe, posúdiť zrozumiteľnosť rozhrania a otvoriť export ako používateľ. Manuálny stav sa zaznamenáva oddelene. Postup je v [pláne](test-plan.md).
- **Orákulá** vychádzajú z [funkčných pravidiel](../README.md#funkčné-pravidlá), z ovládacích prvkov a kontrol vstupu v [HTML](../public/index.html) a [serveri](../server.js), z nezávislého súčtu minút a porovnania exportu s uloženou hodnotou. Pozorované správanie a otvorené produktové otázky sú označené v [prípadoch](test-cases.md) a [zisteniach](defects.md).

## Prostredie a podmienky

Na vstupe musí byť dostupná identifikovaná snímka, lokálny server, prehliadač, samostatná SQLite a syntetické dáta. Testy používajú čerstvú databázu pri každom behu a samostatný bežný účet pre každý prípad; prístup správcu slúži na prípravu účtov. Pre časovač používa automatizácia riadený čas a zónu Europe/Bratislava. Tým sa dá presne opakovať rovnaká pauza bez čakania na skutočné minúty. Pri interaktívnom overení sa na porovnanie použili nezávislé stopky.

Na vyhodnotenie musí mať každý prípad stav alebo dôvod nevykonania, relevantné zlyhania dôkaz a aspoň šesť automatizovaných prípadov musí mať konzistentný výsledok v dvoch pokrytých oblastiach. Pripravenosť na používanie závisí od zvyškových rizík a dopadu nájdených chýb. Výber scenárov vychádza z [matice rizík](risk-matrix.md).
