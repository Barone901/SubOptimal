# ClockClock · protokol testovania

17. december 2026 · Windows · Chrome 158.0.8127.108 · PowerShell 7 · Node.js 22.17.1

**19 prípadov prešlo, jeden zlyhal.** Jediný rozdiel sa objavil pri prenose nulového trvania do CSV. Všetkých 20 prípadov bolo možné vyhodnotiť.

[Chyba exportu](#export) · [Dátumový filter](#filter) · [Snímky](snimky/README.md) · [Kroky a očakávania](../../docs/test-cases.md) · [Metóda overenia](../../AI_USAGE.md)

| Oblasť | PASS | FAIL | Spolu |
| --- | ---: | ---: | ---: |
| Rozhranie v Chrome | 16 | 1 | 17 |
| HTTP požiadavky | 3 | 0 | 3 |

## Výsledky jednotlivých skúšok

Odkaz pri ID vedie na pôvodné pozorovanie alebo vybrané polia HTTP komunikácie. Čas v prílohe označuje zápis pozorovania v miestnom čase.

| Prípad | Stav | Čo sa stalo |
| --- | --- | --- |
| [AUTH-01](prilohy/AUTH-01.txt) | **PASS** | Po prihlásení sa otvoril Tracker. V hlavičke bolo správne meno účtu a rola user. |
| [AUTH-02](prilohy/AUTH-02.txt) | **PASS** | Pri nesprávnom hesle sa zobrazilo „Invalid credentials“. Pracovné karty sa neotvorili. |
| [AUTH-03](prilohy/AUTH-03.txt) | **PASS** | Po Logout a obnovení stránky zostal zobrazený prihlasovací formulár. |
| [AUTH-04](prilohy/AUTH-04.txt) | **PASS** | Bežný používateľ mal k dispozícii Account. Karta Users bola skrytá. |
| [TMR-01](prilohy/TMR-01.txt) | **PASS** | Start bez zákazníka zobrazil „Please select a customer“. Čas zostal na 00:00:00. |
| [TMR-02](prilohy/TMR-02.txt) | **PASS** | Po minúte práce a dvoch minútach pauzy svietilo 00:01:00. Po ďalšej minúte práce sa uložil jediný záznam Paused work s 2 minútami. |
| [TMR-03](prilohy/TMR-03.txt) | **PASS** | Po F5 ostali Resume, 00:01:00 aj popis Reload checkpoint. Po Discard sa čas vynuloval a zoznam zostal prázdny. |
| [ENT-01](prilohy/ENT-01.txt) | **PASS** | Pri intervale 09:00–09:01 ukázal náhľad aj uložený riadok 1 minútu. |
| [ENT-02](prilohy/ENT-02.txt) | **PASS** | Od 23:55 do 00:05 uplynulo 10 minút. V riadku zostal dátum 10. 3. 2026. |
| [ENT-03](prilohy/ENT-03.txt) | **PASS** | Bez času ukončenia zostal formulár po Save otvorený. Po Cancel v tabuľke nepribudol riadok. |
| [ENT-04](prilohy/ENT-04.txt) | **PASS** | Po zmene konca z 09:30 na 09:45 sa trvanie zvýšilo z 30 na 45 minút. Hodnota zostala aj po F5. |
| [ENT-05](prilohy/ENT-05.txt) | **PASS** | Po zrušení mazania cez Cancel a obnovení stránky zostala práca Design review s 30 minútami. |
| [CUS-01](prilohy/CUS-01.txt) | **PASS** | V Customers aj vo výbere v Trackeri zostal iba nový názov ZTS Atlas North. |
| [CUS-02](prilohy/CUS-02.txt) | **PASS** | Aplikácia odmietla vymazať ZTS Orion. Po obnovení zostal zákazník aj jeho 30-minútová práca Linked appointment. |
| [RPT-01](prilohy/RPT-01.txt) | **PASS** | Spolu boli vo výkaze dve práce za 105 minút. Po výbere ZTS Vega zostala iba Planning so 75 minútami. |
| [RPT-02](prilohy/RPT-02.txt) | **PASS** | CSV zachovalo 30 minút aj celý popis Review, "handover" v jednom poli. Riadok mal šesť stĺpcov. |
| [RPT-03](prilohy/RPT-03.txt) | **FAIL** | V tabuľke bolo aj po obnovení 0 minút. V súbore zostalo pole Minutes prázdne. |
| [API-01](prilohy/API-01.json) | **PASS** | Bez času ukončenia server vrátil 400 a „Missing required fields“. Zoznam prác zostal prázdny. |
| [API-02](prilohy/API-02.json) | **PASS** | Filter od 10. do 11. marca vrátil obe hranice. Prvý bol 11. marec, druhý 10. marec. Ostatné dni sa nezobrazili. |
| [API-03](prilohy/API-03.json) | **PASS** | Účet A videl iba ZTS Orion a Orion work. Účet B videl iba ZTS Vega a Vega work. |

<a id="export"></a>
## RPT-03 · Čo sa stalo s nulou v CSV

Pre ZTS Orion sa uložila práca Zero-minute checkpoint od 09:00 do 09:00. V náhľade aj po obnovení stránky bolo 0 minút. Rovnaká hodnota mala byť aj v piatom stĺpci exportu.

![Pôvodná snímka po obnovení stránky s nulou v stĺpci Minutes](RPT-03.png)

| Práca | Minutes v aplikácii | Minutes v súbore |
| --- | ---: | --- |
| [Zero-minute checkpoint](RPT-03.csv) | 0 | prázdne pole `""` |
| [Review, "handover"](RPT-02.csv) | 30 | `"30"` |

Porovnanie samotného súčtu by túto chybu neodhalilo. Oba súbory sú pôvodné exporty v UTF-8 s BOM. [Rozbor ZTS-01](../../docs/defects.md)

<a id="filter"></a>
## API-02 · Započítali sa oba krajné dni?

Pre zákazníka ZTS Orion vznikol na každý deň od 9. do 12. marca jeden 30-minútový záznam. Požiadavka na výpis prác za 10. a 11. marec mala vrátiť presne tieto dva dni, od najnovšieho.

`GET /api/entries?dateFrom=2026-03-10&dateTo=2026-03-11`

| Dátum práce | Očakávanie | Výsledok v odpovedi HTTP 200 |
| --- | --- | --- |
| 9. marca | mimo rozsahu | bez riadka |
| 10. marca | zahrnúť | druhý riadok, ID 2 |
| 11. marca | zahrnúť | prvý riadok, ID 3 |
| 12. marca | mimo rozsahu | bez riadka |

**PASS.** Filter zahrnul oba krajné dni a dodržal zostupné poradie. [Pôvodné volania a odpovede](prilohy/API-02.json)

Nasledujúce dve snímky ukazujú rovnaký výber pri neskoršom zopakovaní v Entries. Dátumy v poliach sú vo formáte mesiac/deň/rok. Identifikátory v tabuľke vyššie pochádzajú z pôvodnej HTTP odpovede.

![Pred filtrovaním boli viditeľné štyri dni](snimky/API-02-pred.png)

![Po filtrovaní zostali 11. a 10. marec](snimky/API-02-po.png)

## Priebeh skúšok

V Chrome sa použili formuláre a dialógy aplikácie. Časovač sa porovnával s nezávislými stopkami v reálnom čase. Pri TMR-02 sa správne uložili dve aktívne minúty, no začiatok intervalu sa posunul o dĺžku pauzy. [Vysvetlenie výpočtu](../../docs/defects.md#čas-začiatku-pri-pauze)

V PowerShelli sa požiadavky posielali jednotlivo. Prihlásenie platilo pre ďalšie požiadavky jednej relácie. Prílohy obsahujú iba vybrané polia bez hesiel a údajov relácie.

Východiskové účty a údaje vznikli cez lokálne HTTP rozhranie. Po prerušení servera sa CUS-02 zopakoval od začiatku v novej databáze. V nej prebehli aj ENT-01 až ENT-03 a RPT-03. Do počtov sa pri každom ID zahrnul jeden dokončený výsledok. [Rozdelenie výsledkov podľa spôsobu vykonania](../../docs/test-report.md#výsledky)
