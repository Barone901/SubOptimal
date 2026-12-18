# Plán testovania

Cieľom je zistiť, či údaje od prihlásenia až po výstup v CSV ostanú úplné a správne. Rozsah určuje [stratégia](test-strategy.md), poradie rizík [matica](risk-matrix.md). [Katalóg](test-cases.md) obsahuje postupy a očakávania pre všetkých 20 prípadov.

## Príprava a vyhodnotenie

1. Overte verziu projektu a spustite samostatné prostredie podľa [README](../README.md). Použite anglické rozhranie a syntetické údaje. V Entries a Reports nechajte All Time a All Customers, pokiaľ prípad neurčuje inak.
2. Prejdite prihlásenie, Tracker, záznamy, zákazníkov, reporty a HTTP rozhranie. Každý prípad začnite s čistým účtom. Vytvorte len zákazníkov a položky uvedené v predpokladoch. Pri TMR-02 a TMR-03 použite nezávislé stopky. Pri odčítaní displeja je prípustná odchýlka ±2 s. Uložené minúty porovnajte presne.
3. Zaznamenajte ID, dátum, prostredie, pozorovanie a stav. Pri nesúlade uchovajte vstup aj výsledok, napríklad riadok Entries a jeho CSV. Nezverejňujte údaje relácie. [Protokol s dôkazmi](../evidence/manual/README.md)
4. Automatizáciu spustite trikrát bez zmien kódu. Každý beh vytvorí vlastnú databázu. Pred ďalším behom zaznamenajte výsledky z `automation/.qa/results.json`, pretože nasledujúci beh súbor nahradí.
5. Porovnajte stavy podľa ID. Opakovaním toho istého prípadu sa počet navrhnutých testov nezvyšuje. Pred rozhodnutím o nasadení posúďte dopad zlyhaní a zvyškové riziká v [QA správe](test-report.md).

| Stav | Kedy sa použije |
| --- | --- |
| PASS | Pozorovanie spĺňa všetky očakávania prípadu. |
| FAIL | Aspoň jedno očakávanie sa nesplnilo. Uvádza sa rozdiel a dôkaz. |
| BLOCKED | Konkrétna prekážka bráni vyhodnoteniu. Uvádza sa prekážka a posledný dosiahnutý krok. |
| NOT RUN | Pre daný spôsob overenia nie je k dispozícii vykonanie. Uvádza sa dôvod. |

## Ručné vykonanie HTTP prípadov

Príkazy sú určené pre PowerShell 7.1 alebo novší s podporou `Read-Host -MaskInput`. Spustite aplikáciu na porte 4330 podľa README. Každý z troch prípadov začnite spoločným blokom s novým účtom A bez zákazníkov a prác. Pri API-03 potrebujete aj druhý čistý účet B. Prihlasovacie údaje zadávajte iba do výzvy v termináli.

### Príprava účtu A

```powershell
$ccBase = 'http://127.0.0.1:4330'
$ccLogin = @{ username = Read-Host 'Účet A'; password = Read-Host 'Heslo A' -MaskInput }
Invoke-RestMethod -Method Post "$ccBase/auth/login" -SessionVariable ccA -ContentType 'application/json' -Body ($ccLogin | ConvertTo-Json) | Select-Object role
Remove-Variable ccLogin
$ccCustomerA = Invoke-RestMethod -Method Post "$ccBase/api/customers" -WebSession $ccA -ContentType 'application/json' -Body (@{ name = 'ZTS Orion' } | ConvertTo-Json)
$ccEntry = @{ customer_id = $ccCustomerA.id; date = '2026-03-10'; time_from = '09:00'; time_to = '09:30'; minutes = 30; description = 'Orion work' }
```

### API-01 · Chýbajúci koniec

```powershell
$ccEntry.Remove('time_to')
$response = Invoke-WebRequest -Method Post "$ccBase/api/entries" -WebSession $ccA -ContentType 'application/json' -Body ($ccEntry | ConvertTo-Json) -SkipHttpErrorCheck
$response.StatusCode
$response.Content
(Invoke-WebRequest "$ccBase/api/entries" -WebSession $ccA).Content
```

Očakávajte stav 400, správu `Missing required fields` a prázdny zoznam `[]`.

### API-02 · Rozsah dátumov

Zopakujte nasledujúci blok štyrikrát. Postupne zadajte `2026-03-09`, `2026-03-10`, `2026-03-11` a `2026-03-12`. Pri každom potvrďte uložený dátum.

```powershell
$ccEntry.date = Read-Host 'Dátum (YYYY-MM-DD)'
Invoke-RestMethod -Method Post "$ccBase/api/entries" -WebSession $ccA -ContentType 'application/json' -Body ($ccEntry | ConvertTo-Json) | Select-Object id,date
```

```powershell
$rows = Invoke-RestMethod "$ccBase/api/entries?dateFrom=2026-03-10&dateTo=2026-03-11" -WebSession $ccA -StatusCodeVariable httpStatus
$httpStatus
$rows | Select-Object id,date
```

Očakávajte HTTP 200 a dva riadky v poradí 11. a 10. marca. Čísla ID závisia od obsahu databázy.

### API-03 · Dve samostatné relácie

Po príprave účtu A uložte jeho prácu. Prihláste B v novej relácii a priraďte mu zákazníka ZTS Vega.

```powershell
Invoke-RestMethod -Method Post "$ccBase/api/entries" -WebSession $ccA -ContentType 'application/json' -Body ($ccEntry | ConvertTo-Json) | Select-Object id,description
$ccLogin = @{ username = Read-Host 'Účet B'; password = Read-Host 'Heslo B' -MaskInput }
Invoke-RestMethod -Method Post "$ccBase/auth/login" -SessionVariable ccB -ContentType 'application/json' -Body ($ccLogin | ConvertTo-Json) | Select-Object role
Remove-Variable ccLogin
$ccCustomerB = Invoke-RestMethod -Method Post "$ccBase/api/customers" -WebSession $ccB -ContentType 'application/json' -Body (@{ name = 'ZTS Vega' } | ConvertTo-Json)
$second = $ccEntry.Clone()
$second.customer_id = $ccCustomerB.id
$second.description = 'Vega work'
Invoke-RestMethod -Method Post "$ccBase/api/entries" -WebSession $ccB -ContentType 'application/json' -Body ($second | ConvertTo-Json) | Select-Object id,description
```

Prezrite oba výpisy pre A a potom ten istý blok zopakujte s `$client = $ccB`.

```powershell
$client = $ccA
$customers = Invoke-RestMethod "$ccBase/api/customers" -WebSession $client -StatusCodeVariable customerStatus
$entries = Invoke-RestMethod "$ccBase/api/entries" -WebSession $client -StatusCodeVariable entryStatus
$customerStatus
$customers | Select-Object id,name
$entryStatus
$entries | Select-Object customer_id,description,minutes
```

Všetky štyri výpisy majú vrátiť HTTP 200. Každý obsahuje jeden riadok. Účet A vidí ZTS Orion a Orion work, účet B ZTS Vega a Vega work. V každej dvojici sa ID zákazníka zhoduje s `customer_id` práce.
