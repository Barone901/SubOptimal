# Príprava testovacích údajov pre ParaBank

Každý prípad začína v novej relácii lokálneho ParaBanku na `http://127.0.0.1:18080/parabank/`. Čísla účtov prideľuje systém. Príklady sú syntetické.

## F-PB-01 · Nový zákazník

1. Na úvodnej stránke kliknite na **Register**. Vyplňte meno `QA Sample`, adresu `10 Example Street`, mesto `Test City`, štát `CA`, PSČ `90001`, telefón `555-1234` a testovacie SSN `000-00-0000`.
2. Zadajte jedinečné meno s predponou `zts` a nové dočasné heslo, ktoré zadáte dvakrát. Použite najviac 20 znakov pre meno aj heslo podľa schémy lokálneho zostavenia. Pri opakovaní použite iné meno. Prihlasovacie údaje si podržte iba počas testu.
3. Odošlite **Register** a overte správu o vytvorení zákazníka. Registrácia vytvorí prihlásenú reláciu. Pre scenáre loginu sa odhláste cez **Log Out**.

## F-PB-02 · Dva účty s dostatočnými prostriedkami

1. Pripravte zákazníka cez F-PB-01. Otvorte **Accounts Overview** a označte číslo prvého účtu ako A.
2. Cez **Open New Account** vyberte typ **SAVINGS**, účet A ako zdroj a potvrďte otvorenie. Označte novovytvorený účet ako B.
3. Vráťte sa do prehľadu a zapíšte oba zostatky. Pre test s `25.00` musí mať A po otvorení B aspoň $25. Kontrolujte zostatky podľa čísla účtu, lebo poradie riadkov sa môže zmeniť.

Pre ďalší prípad pripravte nového zákazníka. Testy prevodu používajú iba lokálne účty A a B.
