# CV3 A–B · Ekvivalencia a hraničné hodnoty

Pravidlá z CV3, snímky 10 až 14, sú samostatná cvičná špecifikácia. Overujú ich [JUnit testy CV3](../../labs/unit/src/test/java/sk/zts/cv03/). Rozsah súm je v EUR a očakávania sa vzťahujú na cvičný model. ParaBank má vlastné formuláre a zobrazuje USD.

## A · Povinný vek pri registrácii

| Trieda | Reprezentant | Výsledok | Prečo |
| --- | --- | --- | --- |
| Prázdne pole | prázdny reťazec | odmietnuť | Povinnosť poľa |
| Celé číslo < 18 | 17 | odmietnuť | Vylúčenie príliš nízkeho veku |
| Celé číslo 18 až 65 | 30 | prijať | Typický platný vstup |
| Celé číslo > 65 | 66 | odmietnuť | Vylúčenie príliš vysokého veku |
| Desatinné číslo | `18,5` | odmietnuť | Porušenie celočíselného formátu |
| Nenúmerický text | `text` | odmietnuť | Neparsovateľný vstup |

Na hraniciach overujeme 17/18/19 a 64/65/66. [TC-031](test-records/TC-031.md)

## B · Suma prevodu

| Suma | Očakávané | Dôvod |
| --- | --- | --- |
| 0,99 € | odmietnuť | minimum − 0,01 |
| 1,00 € | prijať | minimum |
| 1,01 € | prijať | minimum + 0,01 |
| 9 999,99 € | prijať | maximum − 0,01 |
| 10 000,00 € | prijať | maximum |
| 10 000,01 € | odmietnuť | maximum + 0,01 |
| 1,001 € | odmietnuť pre formát | bonus, tri desatinné miesta |

Vstup modelu je bez medzier a používa desatinnú bodku. Tým sú rozsah a presnosť oddelené od lokalizácie UI. [TC-032](test-records/TC-032.md)
