# DEF-PB-02 · Chránená adresa po odhlásení vracia HTTP 500

**Stav** · Reprodukované v TC-LOGIN-03 a TC-PB-AUTH-003 v dvoch samostatných reláciách.  
**Závažnosť** · MEDIUM. Pri bežnom návrate na uloženú adresu používateľ dostane internú chybu.  
**Priorita** · P2. Pre používateľa je dostupné nové prihlásenie, ale bežný prechod relácie sa má spracovať predvídateľne.  
**Prostredie** · ParaBank 6.0.0-SNAPSHOT `7bae8d0`, Tomcat 11.0.27, Chrome 157.0.8103.39, Windows, 10. 11. 2026. Lokálna URL `http://127.0.0.1:18080/parabank/overview.htm`.

1. Prihláste sa syntetickým zákazníkom podľa [F-PB-01](../tests/parabank-fixtures.md) a otvorte Accounts Overview.
2. Skopírujte URL. Kliknite na Log Out a počkajte na prihlasovací formulár.
3. Vložte pôvodnú adresu do adresného riadka a potvrďte novú navigáciu.

**Očakávané** · Prihlásenie alebo čitateľné odmietnutie prístupu bez internej chyby.  
**Skutočné** · HTTP 500 a správa „An internal error has occurred and has been logged.“ Prihlasovací formulár ostal v ľavom paneli. Prehľad účtov nebol zobrazený.  
**Overenie** · Rovnaký výsledok po dvoch odhláseniach. Pozorovaný dopad je chyba spracovania chýbajúcej relácie.

[Obrazovka chyby](../evidence/browser/TC-LOGIN-03-response.png) · [Záznam oboch prípadov](../evidence/browser/parabank-local.json)
