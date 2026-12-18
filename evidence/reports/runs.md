# Automatizované vykonanie

Playwright 1.62.1, Microsoft Edge 159.0.4402.55, Node.js 22.19.0, SQLite 3.49.2. Všetky tri vykonania použili rovnakú sadu 20 testov s novou SQLite pre každý beh a bez retry. Identifikátory a stavy sú extrahované z Playwright JSON.

| Beh | Začiatok (Europe/Bratislava) | Trvanie | PASS | FAIL | BLOCKED | NOT RUN |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 16. 12. 2026, 0:00:23 | 30.3 s | 19 | 1 | 0 | 0 |
| 2 | 16. 12. 2026, 0:00:54 | 29.5 s | 19 | 1 | 0 | 0 |
| 3 | 16. 12. 2026, 0:01:25 | 40.4 s | 19 | 1 | 0 | 0 |

Kontrolný beh z finálneho priečinka začal 16. 12. 2026 o 0:08:53, trval 29.7 s a zopakoval všetky nižšie uvedené stavy. Zlyhal iba RPT-03. Nový HTML report vytvorí opätovný beh podľa [README](../../README.md).

| ID | Vrstva | Beh 1 | Beh 2 | Beh 3 |
| --- | --- | --- | --- | --- |
| AUTH-01 | UI | PASS | PASS | PASS |
| AUTH-02 | UI | PASS | PASS | PASS |
| AUTH-03 | UI | PASS | PASS | PASS |
| AUTH-04 | UI | PASS | PASS | PASS |
| TMR-01 | UI | PASS | PASS | PASS |
| TMR-02 | UI | PASS | PASS | PASS |
| TMR-03 | UI | PASS | PASS | PASS |
| CUS-01 | UI | PASS | PASS | PASS |
| CUS-02 | UI | PASS | PASS | PASS |
| ENT-01 | UI | PASS | PASS | PASS |
| ENT-02 | UI | PASS | PASS | PASS |
| ENT-03 | UI | PASS | PASS | PASS |
| ENT-04 | UI | PASS | PASS | PASS |
| ENT-05 | UI | PASS | PASS | PASS |
| RPT-01 | UI | PASS | PASS | PASS |
| RPT-02 | UI | PASS | PASS | PASS |
| RPT-03 | UI | FAIL | FAIL | FAIL |
| API-01 | API | PASS | PASS | PASS |
| API-02 | API | PASS | PASS | PASS |
| API-03 | API | PASS | PASS | PASS |

[Dôkaz k zlyhaniu RPT-03](../automation/README.md)
