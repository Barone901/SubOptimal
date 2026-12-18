# CV3 D · Zamknutie účtu v cvičnom modeli

**Prerekvizita** · Čerstvý účet bez neúspešných pokusov. Test odovzdáva modelu iba informáciu, či bolo heslo správne.

| Krok | Vstup | Stav po kroku | Prihlásenie |
| --- | --- | --- | --- |
| 0 | inicializácia | ACTIVE | bez relácie |
| 1 | nesprávne heslo | WARNING | zamietnuté |
| 2 | nesprávne heslo | WARNING | zamietnuté |
| 3 | nesprávne heslo | LOCKED | zamietnuté |
| 4 | správne heslo | LOCKED | zamietnuté |
| 5 | odomknutie administrátorom | ACTIVE | bez relácie |
| 6 | správne heslo | ACTIVE | úspešné |

Krok 4 overuje, že správne heslo nedokáže obísť zámok. Model predpokladá, že úspešný login v stave WARNING vynuluje počítadlo. Samostatný test túto voľbu zachytáva. Pozorované správanie ParaBanku je zachytené osobitne. [TC-034](test-records/TC-034.md) · [EX-PB-01](exploratory-notes.md)
