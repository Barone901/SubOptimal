# OrangeHRM · Knižnica prípadov

Scenáre sa vykonávajú na verejnom deme, v novej relácii a bez úprav zamestnaneckých údajov. [Plán a rozdelenie](README.md) · [CSV](test-cases.csv)

## TC-OHR-AUTH-001 · Platné údaje otvoria Dashboard

**Sada** · Authentication  
**Priorita** · HIGH  
**Riziko** · OHR-R1 · platný používateľ sa musí dostať do aplikácie.  
**Vstupné podmienky a dáta** · Nová relácia, prihlasovacia stránka dema a platné verejné údaje z jej nápovedy.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte prihlasovaciu stránku verejného dema. | Viditeľné polia Username, Password a tlačidlo Login. |
| 2 | Zadajte platné údaje z prihlasovacej stránky a kliknite na Login. | Otvorí sa Dashboard na /dashboard/index. |

## TC-OHR-AUTH-002 · Nesprávne heslo neotvorí reláciu

**Sada** · Authentication  
**Priorita** · HIGH  
**Riziko** · OHR-R1 · neplatné údaje nesmú sprístupniť obsah.  
**Vstupné podmienky a dáta** · Nová neprihlásená relácia, platné verejné používateľské meno a zámerne nesprávne heslo.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Na prihlasovacej stránke zadajte platné meno a neplatné heslo. | Login formulár obsahuje oba vstupy. |
| 2 | Kliknite na Login. | Zobrazí sa Invalid credentials. Prehliadač zostane na prihlasovacej stránke. |

## TC-OHR-AUTH-003 · Prázdne heslo zobrazí Required

**Sada** · Authentication  
**Priorita** · NORMAL  
**Riziko** · OHR-R1 · prázdna hodnota je samostatná neplatná trieda oproti vyplnenému nesprávnemu heslu.  
**Vstupné podmienky a dáta** · Nová neprihlásená relácia a platné verejné používateľské meno.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Otvorte prihlasovaciu stránku a zadajte iba platné meno. | Pole Password zostane prázdne. |
| 2 | Kliknite na Login. | Pri Password je Required. URL zostane na /auth/login. |

## TC-OHR-PIM-001 · Existujúce Employee Id vyfiltruje správny záznam

**Sada** · PIM Search  
**Priorita** · HIGH  
**Riziko** · OHR-R2 · používateľ pri vyhľadávaní nesmie dostať záznam s iným ID.  
**Vstupné podmienky a dáta** · Verejné demo má aspoň jeden záznam v PIM. Používateľ má demo prístup.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Prihláste sa a otvorte PIM → Employee List. | Zobrazí sa Employee Information a riadky zamestnancov. |
| 2 | Odpíšte ID z prvého viditeľného riadka do poľa Employee Id a kliknite na Search. | Je aspoň jeden výsledok a každé zobrazené ID sa rovná vstupu. Pri prázdnych dátach zaznamenajte BLOCKED. |

## TC-OHR-PIM-002 · Neexistujúce Employee Id vráti prázdny zoznam

**Sada** · PIM Search  
**Priorita** · NORMAL  
**Riziko** · OHR-R2 · neexistujúce ID nemá ponechať staré výsledky.  
**Vstupné podmienky a dáta** · Verejné demo je dostupné. ZTSQ999 je syntetické ID, ktoré v použitých dátach neexistuje.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Prihláste sa a otvorte PIM → Employee List. | Zobrazí sa Employee Information a filter Employee Id. |
| 2 | Zadajte ZTSQ999 a kliknite na Search. | Zobrazí sa No Records Found a tabuľka nemá dátové riadky. |

## TC-OHR-NAV-001 · Po odhlásení sa priamy Dashboard vráti na login

**Sada** · Navigation  
**Priorita** · HIGH  
**Riziko** · OHR-R3 · ukončená relácia musí zostať ukončená aj pri priamom odkaze.  
**Vstupné podmienky a dáta** · Používateľ sa môže prihlásiť verejnými demo údajmi. Nová relácia.

| Krok | Postup | Očakávaný výsledok |
| ---: | --- | --- |
| 1 | Prihláste sa a uložte URL otvoreného Dashboardu. | Dashboard je dostupný v prihlásenej relácii. |
| 2 | V ponuke používateľa kliknite na Logout. | Zobrazí sa prihlasovací formulár. |
| 3 | Do adresného riadka zadajte uloženú URL Dashboardu. | Stránka presmeruje na login. Dashboard sa neotvorí. |
