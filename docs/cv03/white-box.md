# CV3 E · Pokrytie zloženého rozhodnutia

Metóda `TransferApproval.approve(balance, amount, active)` rozhoduje podľa `balance >= amount && active`.

| Prípad | Zostatok | Suma | Aktívny | Výsledok | Úloha |
| --- | ---: | ---: | --- | --- | --- |
| T1 | 1000 | 500 | true | true | Obidve podmienky sú pravdivé. |
| T2 | 1000 | 1500 | true | false | Prvá podmienka je nepravdivá. Druhá sa skratovo nevyhodnotí. |
| T3 | 1000 | 500 | false | false | Druhá podmienka sa vyhodnotí ako nepravdivá. |

Pred T3 JaCoCo zaznamenalo 3/4 vetvy bytekódu a 1/1 riadok. Po T3 má metóda 4/4 vetvy pri rovnakom pokrytí riadkov. T1 a T2 pokryli oba výsledky celého rozhodnutia, ale chýbalo odmietnutie výlučne pre neaktívny účet.

[Testy](../../labs/unit/src/test/java/sk/zts/cv03/TransferApprovalTest.java) · [Meranie pred T3](../../evidence/java/approval-baseline-coverage.csv) · [Meranie po T3](../../evidence/java/unit-coverage.csv)
