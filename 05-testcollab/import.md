# CV5 – Import prípadov do TestCollabu

Súbory [OrangeHRM](test-cases.csv) a [ParaBank](../project/test-cases.csv) sú samostatné CSV v UTF-8 s čiarkou ako oddeľovačom stĺpcov. V prvom riadku prípadu sú údaje o teste aj prvý krok. V ďalších riadkoch sa vypĺňa už len krok a očakávaný výsledok. [Oficiálny postup importu](https://testcollab.com/help/article/importing-test-cases)

| Zdrojový stĺpec | Cieľ v TestCollab | Voľba |
| --- | --- | --- |
| Title | Title | ID je v názve prípadu, aby sa dal nájsť aj po importe. |
| Suite | Suite | Zapnúť mapovanie a priradiť tri existujúce sady príslušného projektu. |
| Priority | Priority | Mapovať High a Normal na zodpovedajúce hodnoty projektu. |
| Tags | Tags | Značky pomáhajú vyhľadať smoke, negatívne alebo stavové prípady. |
| Description | Description | Dôvod prípadu a prerekvizity sú pohromade. Bez vlastného poľa. |
| Steps | Steps | Jeden krok na riadok. |
| Expected Results | Expected Results | Výsledok v rovnakom riadku ako krok. |

V **Settings → Import** vyberte CSV, zapnite hlavičku a Unicode a použite viacriadkové kroky bez rozdeľovania podľa čiarok. V náhľade porovnajte aspoň **TC-OHR-AUTH-001** a **TC-OHR-PIM-001** s knižnicou. Po importe skontrolujte počet prípadov, poradie krokov, diakritiku, sady a priority. Lokálne bol overený formát a obsah oboch CSV.

V Exceli použite **Údaje → Z textu/CSV**, zvoľte **UTF-8 (65001)** a oddeľovač **čiarka**. V náhľade má byť sedem stĺpcov. [Návod Microsoftu](https://support.microsoft.com/en-us/excel/opening-csv-utf-8-files-correctly-in-excel)

Zo šablóny CV2 sa priamo mapuje názov, popis, kroky a očakávania. Tímové ID je v názve, aby sa nestratilo pri pridelení ID nástroja. Skutočný výsledok, stav, dôkaz a čas patria do histórie behu. V šablóne CV2 už boli očakávania oddelené od skutočných výsledkov. Pri príprave CSV pribudli samostatné stĺpce pre sadu a prioritu.

V tejto pracovnej kópii sú plány a výsledky lokálne. Prípadný import do tímového projektu použije priložené CSV a údaje z vykonaných behov.
