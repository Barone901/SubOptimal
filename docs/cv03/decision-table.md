# CV3 C · Rozhodovacia tabuľka prevodu

| Podmienka a akcia | R1 | R2 | R3 | R4 |
| --- | --- | --- | --- | --- |
| Suma je platná | áno | nie | áno | áno |
| Cieľový účet existuje | áno | ľubovoľné | nie | áno |
| Disponibilný zostatok stačí | áno | ľubovoľné | ľubovoľné | nie |
| Rozhodnutie | vykonať | odmietnuť sumu | odmietnuť účet | odmietnuť pre zostatok |
| Suma / existuje / zostatok | 50,00 / áno / 50,00 | 0,99 / áno / 50,00 | 50,00 / nie / 60,00 | 50,00 / áno / 49,99 |

R1 kontroluje aj rovnosť zostatku so sumou. R4 oddeľuje nedostatok jedného centu od úplne prázdneho účtu. Pri súbehu chýb má v modeli prednosť suma, potom účet, potom zostatok. Toto poradie je pracovný predpoklad pre typ chyby a je pokryté dvomi kombináciami navyše. Cvičné pravidlá určujú zamietnutie, poradie správ je voľba modelu. [TC-033](test-records/TC-033.md)
