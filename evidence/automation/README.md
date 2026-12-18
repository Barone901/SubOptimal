# Dôkaz k ZTS-01

V prípade RPT-03 bola do čistej SQLite cez používateľský formulár uložená položka s intervalom 09:00–09:00. [Výrez riadka](rpt-03-ui.png) zachytáva zobrazených 0 minút. [Stiahnutý CSV obsah](rpt-03-export.csv) má v piatom stĺpci prázdnu hodnotu. Pri extrakcii z prílohy Playwrightu bol odstránený úvodný znak UTF-8 BOM, všetky polia riadka sú zachované. Oba súbory pochádzajú z jedného behu na syntetických dátach.
