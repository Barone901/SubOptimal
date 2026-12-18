# CV2 · Záznamy z testovania ParaBanku

**Beh CV2-PB-01** · 10. 11. 2026, 10:30–10:31 CET, Windows, Chrome 157.0.8103.39, vykonanie cez lokálny Playwright. ParaBank 6.0.0-SNAPSHOT (`7bae8d0`), `http://127.0.0.1:18080/parabank/`. Každý prípad používa vlastného syntetického zákazníka. [Podmienky](test-conditions.md) · [Dáta](parabank-fixtures.md) · [Surový záznam](../evidence/browser/parabank-local.json)

## TC-LOGIN-01 · Platné prihlásenie

**Prerekvizity a dáta** · Pripravte F-PB-01. Odhláste sa cez Log Out. Použite meno a správne heslo vytvoreného zákazníka.

1. Do Customer Login zadajte meno a správne heslo.
2. Kliknite na Log In a počkajte na načítanie tabuľky účtov.

**Očakávané** · URL končí na `overview.htm` a Accounts Overview zobrazí aspoň jeden účet.  
**Aktuálne** · Otvoril sa Accounts Overview a načítal sa jeden účet.  
**Stav** · PASS.  
**Dôkaz** · Položka TC-LOGIN-01 v [zázname prehliadača](../evidence/browser/parabank-local.json).

## TC-LOGIN-02 · Nesprávne heslo existujúceho používateľa

**Prerekvizity a dáta** · Nový zákazník F-PB-01, po registrácii odhlásený. Použite jeho skutočné meno a odlišné neprázdne heslo.

1. Do Customer Login zadajte platné meno.
2. Do Password zadajte neplatnú hodnotu a kliknite na Log In.
3. Skontrolujte panel chyby, prítomnosť prihlasovacieho formulára a neprítomnosť Accounts Overview.

**Očakávané** · Aplikácia hlási chybu overenia údajov, login ostane dostupný a nevytvorí sa prihlásená relácia.  
**Aktuálne** · Zobrazila sa chyba overenia a prihlasovací formulár. Accounts Overview sa nezobrazil.  
**Stav** · PASS.  
**Dôkaz** · Položka TC-LOGIN-02 v [zázname prehliadača](../evidence/browser/parabank-local.json).

## TC-LOGIN-03 · Priama návšteva účtov po odhlásení

**Prerekvizity a dáta** · Prihlásený zákazník F-PB-01 s prístupným prehľadom.

1. Otvorte Accounts Overview a skopírujte jeho URL.
2. Kliknite na Log Out. Počkajte na Customer Login.
3. Vložte uloženú URL do adresného riadka a odošlite novú požiadavku.

**Očakávané** · Aplikácia vyžiada nové prihlásenie alebo zobrazí čitateľné odmietnutie. Údaje účtov sa nezobrazia a odpoveď nemá internú chybu.  
**Aktuálne** · Po odhlásení sa zobrazil login. Nová požiadavka na `overview.htm` vrátila HTTP 500 a internú chybu. Login zostal viditeľný, tabuľka účtov chýbala.  
**Stav** · FAIL pre spôsob odmietnutia.  
**Dôkaz** · [Obrazovka chyby](../evidence/browser/TC-LOGIN-03-response.png) · [DEF-PB-02](../defects/DEF-PB-02.md).

## Kontrola vykonateľnosti TC-LOGIN-02

Pri lokálnej kontrole podľa časti prerekvizity až očakávanie sa spresnilo, že meno patrí existujúcemu zákazníkovi a stav odhlásenia vznikne explicitne po Log Out. Nezávislá statická kontrola potvrdila, že kroky a orákulum sú zrozumiteľné, a doplnila požiadavku na neprázdne nesprávne heslo. Tým sa test odlišuje od CON-LOGIN-03. Asercie overujú aj neprítomnosť prehľadu. Ide o lokálnu kontrolu vykonateľnosti pre neskoršiu výmenu prípadu s iným školským tímom.

## TC-SIM-01 · Zámerne simulovaný FAIL pri uložení telefónu

**Prerekvizity a dáta** · Prihlásený testovací zákazník, pôvodná hodnota `555-1234`. Nová hodnota `555-9999`. Orákulum je očakávanie zo snímky CV2/27, že potvrdená zmena pretrvá.

1. V Update Contact Info zmeňte Phone na `555-9999`.
2. Kliknite na Update Profile a skontrolujte potvrdenie.
3. Odhláste sa, prihláste sa tým istým účtom a znova otvorte Update Contact Info.

**Očakávané** · Po opätovnom načítaní je Phone `555-9999`.  
**Aktuálne v simulovanom scenári** · Potvrdenie úspechu sa zobrazilo, po prihlásení je Phone `555-1234`.  
**Stav simulácie** · FAIL. Dôkazom zadanej simulácie je scenár na snímke 27.  
**Kontrolné vykonanie na ParaBanku** · Dva pokusy TC-PROFILE-CHECK o 10:27 a 10:31 CET použili rozdielnych syntetických zákazníkov. V oboch sa zobrazilo potvrdenie a po novom prihlásení hodnota `555-9999`. Oba pokusy majú stav PASS. Simulovaný problém sa v tomto prostredí nepotvrdil. [Oba záznamy](../evidence/browser/profile-verification.json)
