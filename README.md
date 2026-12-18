# ClockClock · ZTS 2026

ClockClock eviduje pracovný čas, zákazníkov a časové záznamy. Používa webové rozhranie, Express a SQLite. Táto semestrálna práca overuje lokálne prihlásenie, Tracker, ručné záznamy, zákazníkov a reporty vrátane exportu CSV.

Pôvodná aplikácia je dielom ArgonQQ a je dostupná pod licenciou MIT. [Pôvodný projekt](https://github.com/ArgonQQ/ClockClock) · [Licencia](LICENSE)

## Výsledok testovania

**19 z 20 prípadov prešlo.** Pri exporte záznamu s nulovým trvaním ostáva pole Minutes prázdne. Stanovisko **GO WITH RISK** platí pre sledované funkcie pod podmienkou kontroly exportov pred vyúčtovaním.

| Oblasť | Dokumenty |
| --- | --- |
| Rozsah a návrh | [Stratégia](docs/test-strategy.md) · [Šesť rizík](docs/risk-matrix.md) · [Šablóna](docs/test-case-template.md) |
| Vykonanie | [Plán](docs/test-plan.md) · [20 prípadov](docs/test-cases.md) · [Priebeh práce a dôkazy](evidence/README.md) |
| Výsledky | [QA správa](docs/test-report.md) · [Chyba exportu](docs/defects.md) · [Protokol](evidence/manual/README.md) · [Snímky](evidence/manual/snimky/README.md) |
| Automatizácia | [UI](automation/ui) · [API](automation/api) · [Výsledky behov](evidence/reports/runs.md) |

## Spustenie projektu a testov

Verzia aplikácie je `1.0.0`. [Zdrojová verzia ClockClock](https://github.com/ArgonQQ/ClockClock/tree/37655b3c330e1a75f06341f172cf620bc1e7aed2) je súčasťou balíka. Na spustenie stačí Node.js 22 s npm, PowerShell 7.1 alebo novší a prehliadač. Pri prvej inštalácii závislostí potrebujete internet.

### Inštalácia

V priečinku s týmto README otvorte PowerShell 7.1 alebo novší. Pôvodné merané behy používali Node.js 22.19.0 a npm 11.21.3.

```powershell
npm.cmd ci --no-audit --no-fund
npm.cmd --prefix automation ci --ignore-scripts --no-audit --no-fund
```

Ak chcete vykonať iba manuálne prípady, stačí nainštalovať závislosti aplikácie prvým príkazom.

Nasledujúci príklad používa nainštalovaný Microsoft Edge. Pre Google Chrome nastavte v bloku hodnotu `'chrome'` namiesto `'msedge'`. Ak používate Chromium dodané Playwrightom, spustite `npm.cmd --prefix automation exec -- playwright install chromium` a riadok s výberom prehliadača nahraďte príkazom `Remove-Item Env:CC_QA_BROWSER_CHANNEL -ErrorAction SilentlyContinue`.

### Spustenie automatizácie

Samostatné spustenie aplikácie v tomto kroku nie je potrebné. Po dokončení testov spustite príkaz `report` aj v prípade zlyhania RPT-03.

```powershell
$env:CC_QA_ADMIN_PASSWORD = node -p "require('node:crypto').randomBytes(24).toString('base64url')"
$env:CC_QA_BROWSER_CHANNEL = 'msedge'
$env:CC_QA_PORT = '4317'
npm.cmd --prefix automation test
npm.cmd --prefix automation run report
```

Playwright spustí a zastaví vlastný lokálny server. Každý beh založí novú testovaciu databázu a prípady si vytvárajú samostatné syntetické používateľské účty. Ak je port obsadený, nastavte iný voľný port pomocou `CC_QA_PORT`. Na cielený beh použite napríklad `npm.cmd --prefix automation test -- --grep TMR-02`. Plná sada v testovanej verzii končí s návratovým kódom 1 kvôli ZTS-01. Výsledky JSON, HTML, snímky a trace sú v ignorovanom priečinku `automation/.qa/`. Na zastavenie servera reportu stlačte v jeho termináli Ctrl+C. [Záznam meraní](evidence/reports/runs.md)

### Manuálne prostredie a účty

V samostatnom termináli z koreňa projektu spustite nasledujúce príkazy. Posledný príkaz ponechajte spustený.

```powershell
$env:PORT = '4330'
$env:AUTH_MODE = 'local'
$env:NODE_ENV = 'test'
$env:SMTP_HOST = ''
$env:ADMIN_USER = 'zts_manual_admin'
$env:ADMIN_PASSWORD = node -p "require('node:crypto').randomBytes(24).toString('base64url')"
$env:SESSION_SECRET = node -p "require('node:crypto').randomBytes(32).toString('hex')"
New-Item -ItemType Directory -Force data/qa-manual | Out-Null
$env:DB_PATH = (Join-Path (Get-Location) 'data/qa-manual/clockclock.db')
node server.js
```

Otvorte `http://127.0.0.1:4330`. Prihláste sa ako správca pomocou hodnôt `ADMIN_USER` a `ADMIN_PASSWORD`, ktoré server pri založení novej databázy vypíše do terminálu. Pri prvom prihlásení vyplňte syntetický e-mail správcu na doméne `example.invalid`. V Users → Add User založte bežné účty pre scenáre A a B. Použite unikátne používateľské mená a e-maily na `example.invalid`, rolu User a vlastné potvrdené heslá s dĺžkou aspoň 10 znakov. Odhláste správcu a prihláste príslušný bežný účet. Dáta založte podľa predpokladov konkrétneho prípadu. Heslá, súbory SQLite a nespracované trace ponechajte lokálne.

Aplikáciu zastavíte klávesmi Ctrl+C v termináli servera. Pri opätovnom spustení s rovnakou databázou zostávajú v platnosti pôvodné účty a heslá. Ak chcete začať s čistou databázou, v príkaze pre `DB_PATH` zvoľte nový názov súboru v priečinku `data/qa-manual/`. Pri prvom štarte sa vytvorí nový správca. [Postup pre UI a API](docs/test-plan.md)

## Funkčné pravidlá

- Bežný účet pracuje so svojimi časovými záznamami a zákazníkmi. Správa používateľov je dostupná správcovi.
- Časovač vyžaduje zákazníka. Po pozastavení môže používateľ pokračovať alebo meranie zastaviť a uložiť.
- Zákazníka s naviazaným časovým záznamom aplikácia neodstráni. Reporty sčítavajú čas z vyfiltrovaných záznamov.

[Stratégia a zdroje orákul](docs/test-strategy.md)

[Použitie AI](AI_USAGE.md)
