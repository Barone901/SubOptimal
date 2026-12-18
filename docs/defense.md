# Obhajoba · 15 minút

| Čas | Obsah |
| --- | --- |
| 0–2 min | ClockClock meria čas pri zákazníkoch, vedie položky a exportuje reporty. Ukážte tok Tracker → Entries → Reports a miestnu SQLite. |
| 2–5 min | Vysvetlite R1 (pauza a obnova časovača), R3 (časové hranice) a R4 (súčet a export). OIDC, SMTP, PDF a záťaž ostali mimo vybraných tokov. |
| 5–8 min | Stavové prechody na TMR-02, hraničné hodnoty na ENT-02 a triedy ekvivalencie na AUTH-01/AUTH-02. Pri API-02 zdôvodnite inkluzívne hranice a samostatné konto. |
| 8–12 min | Spustite demo UI/E2E a API. Ukážte konkrétny PASS TMR-02 alebo API-02. Vysvetlite riadený čas v prehliadači, samostatné relácie a čerstvú databázu každého behu. |
| 12–15 min | Ukážte ZTS-01 na výreze a CSV. Zhrňte 19 PASS + 1 FAIL v každom z troch behov a samostatný manuálny stav. Obhájte GO WITH RISK vzhľadom na downstream vyúčtovanie. |

## Živé demo

Nainštalujte závislosti a nastavte premenné podľa [README](../README.md#spustenie-projektu-a-testov). Z koreňa spustite:

```powershell
npm.cmd --prefix automation test -- --grep TMR-02
npm.cmd --prefix automation test -- --grep API-02
npm.cmd --prefix automation test -- --grep RPT-03
npm.cmd --prefix automation run report
```

Príkaz pre RPT-03 reprodukuje potvrdený FAIL, kým chyba zostáva v aplikácii. Ak čas obhajoby neumožní ďalší beh, použite [skutočné výstupy](../evidence/automation/README.md) a [prehľad opakovaní](../evidence/reports/runs.md). Pripravte sa vysvetliť, prečo CSV má prenášať 0 aj pri otvorenej politike nulových záznamov a prečo automatický stav nezapočítavame medzi manuálne.
