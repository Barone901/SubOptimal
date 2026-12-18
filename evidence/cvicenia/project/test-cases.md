# ParaBank · Knižnica projektu

Stabilné definície, verzie výsledkov sú v behu. [Testovacie údaje F-PB-01 a F-PB-02](../tests/parabank-fixtures.md) · [Plán](test-plan.md) · [CSV](test-cases.csv)

## TC-PB-AUTH-001 · Platný login zobrazí prehľad s účtom

**Sada** · Prístup a relácia  
**Priorita** · HIGH  
**Riziko** · PB-R3 · dostupnosť účtov oprávnenému zákazníkovi.  
**Vstupné podmienky a dáta** · F-PB-01 a potom Log Out.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | V Customer Login zadajte platné údaje zákazníka a kliknite na Log In. | Otvorí sa Accounts Overview na overview.htm. |
| 2 | Počkajte na načítanie tabuľky. | Obsahuje aspoň jeden účet syntetického zákazníka. |

## TC-PB-AUTH-002 · Zlé heslo odmietne prihlásenie

**Sada** · Prístup a relácia  
**Priorita** · HIGH  
**Riziko** · PB-R3 · zlé heslo nesmie vytvoriť reláciu.  
**Vstupné podmienky a dáta** · F-PB-01, Log Out, platné meno a úmyselne nezhodné heslo.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Zadajte platné meno a nesprávne heslo. Potvrďte Log In. | Zobrazí sa chyba overenia. Prihlasovací formulár zostane viditeľný a prehľad účtov sa neotvorí. |

## TC-PB-AUTH-003 · Chránená URL po odhlásení nezobrazí účty

**Sada** · Prístup a relácia  
**Priorita** · HIGH  
**Riziko** · PB-R2 · ukončenie relácie chráni účty.  
**Vstupné podmienky a dáta** · Prihlásený zákazník z F-PB-01 s dostupným Accounts Overview.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte Accounts Overview a skopírujte adresu stránky. | Prehľad zobrazuje účet a jeho zostatok. |
| 2 | Kliknite na Log Out. | Zobrazí sa Customer Login. |
| 3 | Zadajte skopírovanú adresu do adresného riadka. | Viditeľný je login, bez údajov o účtoch a bez internej chyby. |

## TC-PB-AUTH-004 · Platná registrácia vytvorí prvý účet

**Sada** · Prístup a relácia  
**Priorita** · NORMAL  
**Riziko** · PB-R4 · registrácia musí zákazníkovi vytvoriť použiteľný účet.  
**Vstupné podmienky a dáta** · Nová relácia. Jedinečné syntetické údaje podľa F-PB-01.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte Register, vyplňte F-PB-01 a kliknite na Register. | Zobrazí sa správa Your account was created successfully. |
| 2 | Otvorte Accounts Overview. | Zobrazí sa jeden východiskový účet. |

## TC-PB-ACC-001 · Odkaz v prehľade otvorí detail rovnakého účtu

**Sada** · Účty  
**Priorita** · NORMAL  
**Riziko** · PB-R5 · používateľ musí vidieť údaje o vybranom účte.  
**Vstupné podmienky a dáta** · Prihlásený zákazník z F-PB-01.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte Accounts Overview a zaznamenajte číslo účtu a zobrazený zostatok. | Účet má číselný zostatok a odkaz na detail. |
| 2 | Kliknite na číslo účtu. | Account Details zobrazuje rovnaké číslo účtu. |

## TC-PB-ACC-002 · Nový SAVINGS účet sa objaví v prehľade

**Sada** · Účty  
**Priorita** · NORMAL  
**Riziko** · PB-R4 · nový účet musí byť jednoznačný a viditeľný.  
**Vstupné podmienky a dáta** · Prihlásený nový zákazník z F-PB-01, jeden zdrojový účet s vkladom podľa formulára.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Zapíšte číslo zdrojového účtu a počet účtov. V Open New Account vyberte SAVINGS a zdroj. | Formulár obsahuje vybraný typ a zdrojový účet. |
| 2 | Potvrďte otvorenie a zapíšte číslo nového účtu. | Zobrazí sa Account Opened a nové číslo, odlišné od zdrojového. |
| 3 | Vráťte sa do Accounts Overview. | Nový účet je v tabuľke, počet sa zvýšil o jeden. |

## TC-PB-TRF-001 · Prevod $25 upraví oba zostatky o rovnakú sumu

**Sada** · Prevody  
**Priorita** · HIGH  
**Riziko** · PB-R1 · kontrola správneho debetu aj kreditu.  
**Vstupné podmienky a dáta** · Dva účty A a B z F-PB-02. Zdroj má aspoň $25. Zapísané zostatky.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte Transfer Funds, zadajte 25.00, vyberte A → B a potvrďte Transfer. | Transfer Complete s potvrdením $25, zdrojom A a cieľom B. |
| 2 | V Accounts Overview porovnajte oba zostatky s pôvodnými. | A klesol o $25, B stúpol o $25 a ich súčet sa nezmenil. |

## TC-PB-TRF-002 · Záporný prevod nezmení žiadny zostatok

**Sada** · Prevody  
**Priorita** · HIGH  
**Riziko** · PB-R1 · záporná suma nesmie otočiť pohyb peňazí.  
**Vstupné podmienky a dáta** · Dva rôzne účty A a B z F-PB-02. Zapísané zostatky.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte Transfer Funds, zadajte -1.00, vyberte A → B a potvrďte Transfer. | Systém sumu zamietne a nevypíše Transfer Complete. |
| 2 | Porovnajte oba účty v Accounts Overview s pôvodnými zostatkami. | A aj B majú rovnaký zostatok ako pred pokusom. |
