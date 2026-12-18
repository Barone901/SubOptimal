# Matica rizík

Pravdepodobnosť (P) a dopad (D) majú rozsah 1–3. Hodnota 1 znamená nízku, 2 strednú a 3 vysokú úroveň. Skóre P × D určuje poradie. 6–9 je vysoká priorita, 3–4 stredná a 1–2 nízka. Odhady vyjadrujú úsudok pri návrhu testov, nie zmeranú frekvenciu.

| ID | Riziko a oblasť | P | D | Skóre | Zdôvodnenie | Overenie a testy |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Nesprávne odmeraný čas v Trackeri | 3 | 3 | 9 · vysoká | Pozastavenie a obnova používajú čas prehliadača a stav uložený na zariadení. Chybný výpočet ovplyvní účtované minúty. | Stavové prechody, odpočet pauzy a obnova po načítaní. TMR-01 až TMR-03. |
| R2 | V zozname sa zobrazia údaje iného účtu alebo nevhodná voľba roly | 2 | 3 | 6 · vysoká | Rovnaká aplikácia pracuje s viacerými účtami a správcovským zobrazením. Dopadom by bolo sprístupnenie pracovných dát. | Dve samostatné prihlásené relácie a viditeľnosť správy používateľov. AUTH-04, API-03. |
| R3 | Záznam má chybnú dĺžku alebo zmizne pri úprave | 3 | 3 | 9 · vysoká | Ručný formulár umožňuje záznam cez polnoc a prepočet po úprave; údaje sú podkladom reportov. | Hraničné a neúplné vstupy, úprava po obnove stránky, zrušenie mazania. ENT-01 až ENT-05, API-01. |
| R4 | Report alebo CSV skreslí podklad na vyúčtovanie | 3 | 3 | 9 · vysoká | Zoskupovanie, filtrovanie a serializácia menia reprezentáciu rovnakých záznamov. Pri exporte hrozí zámena nuly za chýbajúcu hodnotu. | Nezávislý súčet, porovnanie s tabuľkou a presný obsah CSV. RPT-01 až RPT-03, API-02. |
| R5 | Zákazník a naviazaný záznam sa rozídu | 2 | 2 | 4 · stredná | Názov sa používa vo viacerých obrazovkách; zmazanie naviazaného zákazníka by narušilo históriu. | Pridanie/premenovanie a pokus o odstránenie zákazníka s vlastným záznamom. CUS-01, CUS-02. |
| R6 | Platné prihlásenie zlyhá alebo odhlásenie nezruší používateľský prístup | 2 | 3 | 6 · vysoká | Lokálna relácia je vstupom do evidencie a má sa ukončiť odhlásením. | Platné a neplatné údaje, odhlásenie s obnovením stránky. AUTH-01 až AUTH-03. |
