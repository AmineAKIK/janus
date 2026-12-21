# Rapport de l'apprenant neuf : B20, manche 3 (confirmation)

Relu dans texte.txt (v3) : PR1-1, PR1-4, PR1-6, PR1-7, PR1-8, PR1-9, PR1-12, B20-R2, B20-T3, B20-K1, B20-K2. Les autres lignes reprennent la manche 2 telles quelles. Les coups de pouce des items n'apparaissent pas dans le texte : je ne peux pas les juger.

PR1-1 : déductible (ET5 Trois fenêtres ; ET5 L'interpréteur interactif ; ET6 ticket.py ; ET7 Une ligne pour les collègues) : python3 ticket.py → après $ ; python3 --version → après $ ; 95 - 30 → après >>> ; print("Bonne route") → dans ticket.py ; cd m2/b20 → après $ ; print("Place", 12) pour l'essayer une fois → après >>> ; # Tarif de nuit → dans ticket.py ; exit() → après >>>.
PR1-2 : déductible (ET4, Quelle version ?) : Non : 3.7.9 est plus ancienne que 3.10 (3 = 3, puis 7 < 10, chaque nombre lu en entier) ; il doit installer un Python plus récent.
PR1-3 : déductible (ET7 Un texte par ligne ; ET7 Le numéro de la place ; ET7 Une ligne pour les collègues) : (1) rien ; (2) Cafétéria de la gare ; (3) Café 2 euros ; (4) ligne vide ; (5) Bon appétit.
PR1-4 : déductible (ET7 Une ligne pour les collègues ; ET7 Sur le brouillon de Lina ; ET7 Les minutes payées ; ET7 Le calcul seul ; ET7 Un texte par ligne) : quai.py (1) rien ; (2) Quai # 2 ; (3) 4 * 5 ; caisse.py (1) Total : 20 ; (2) rien ; (3) ligne vide.
PR1-5 : déductible (ET7 Le numéro de la place ; ET7 Les minutes payées) : "Borne" ; "Durée :" ; 55 - 30
PR1-6 : déductible (ET8 Le message de la borne ; ET8 La ligne 4 du ticket ; ET8 Un mot mal tapé) : version 1 → 3, SyntaxError, 0 ; version 2 → 2, NameError, 1 ; version 3 → 4, SyntaxError, 0.
PR1-7 : déductible (ET8 Le message de la borne ; ET8 La ligne 4 du ticket ; ET8 Un mot mal tapé) : version 1 → 3, NameError, 2 ; version 2 → 2, SyntaxError, 0 ; version 3 → 2, NameError, 1.
PR1-8 : déductible (ET8 La ligne 4 du ticket ; ET8 Un mot mal tapé ; ET8 Le reçu de la recharge) : parenthèse oubliée → aucune ligne exécutée, un message (SyntaxError) ; prnt → les lignes 1 à 3 exécutées, puis un message (NameError) ; Print → les lignes 1 à 3 exécutées, puis un message (NameError) ; virgule oubliée → aucune ligne exécutée, un message (SyntaxError) ; Merci sans guillemets → les lignes 1 à 3 exécutées, puis un message (NameError) ; espace en début de ligne → aucune ligne exécutée, un message (IndentationError).
PR1-9 : déductible (ET6 Merci et à bientôt) : de nouveau la NameError de la ligne 3 : le point rond dit que la correction n'est pas sur le disque, et python3 exécute le fichier enregistré.
PR1-10 : déductible (ET6 Une autre fenêtre ; ET10 D'un autre dossier ; « Pour lire » de l'item) : d'abord cd .. (on remonte de m2/b19 à m2), puis cd b20 ; ou en une fois cd ../b20.
PR1-11 : déductible (ET8 Le brouillon) : la SyntaxError de la ligne 3, sans rien d'affiché avant.
PR1-12 : déductible (ET7 Une ligne pour les collègues ; ET7 Un texte par ligne ; ET7 Le numéro de la place) : location.py (1) Vélo # 3 ; (2) ligne vide ; (3) Retour à 18 heures ; guichet.py (1) rien ; (2) Guichet # 2 ; (3) Ticket 8.
B20-R1 : déductible (ET4 L'éditeur et son extension ; ET4 Quelle version ?) : l'extension aide à écrire (couleurs, fautes soulignées), elle n'installe pas Python ; c'est l'interpréteur python3, installé à part, qui exécute. Elle le vérifie en tapant python3 --version dans le terminal, à l'invite du shell : une version doit répondre, pas « command not found ».
B20-R2 : déductible (ET5 Trois fenêtres ; ET5 Une ligne au mauvais endroit ; ET6 Le terminal de l'éditeur, « pwd en affiche le chemin ») : pwd marche, mais c'est une commande du shell ; après >>>, c'est Python qui lit et il la refuse. Il doit sortir par exit() (ou Ctrl+D) et taper pwd après l'invite du shell ($ ou %).
B20-R3 : déductible (ET7 Un texte par ligne, Le numéro de la place, Les minutes payées, Sur le brouillon ; ET8 Un mot mal tapé) : Place 5 ; 3 * 4 ; 12 euros ; une ligne vide ; puis un message NameError à la ligne 5 (name 'Merci' is not defined).
B20-R4 : déductible (ET8 La ligne 4 du ticket) : non, Bonjour ne s'affiche pas : avant d'exécuter la première ligne, Python lit tout le fichier pour vérifier sa syntaxe ; la virgule oubliée à la ligne 8 est une faute d'écriture trouvée à cette lecture, donc aucune ligne n'est exécutée, même la ligne 1. Le message donne une SyntaxError (à la ligne 8).
B20-R5 : déductible (ET6 Merci et à bientôt ; ET12 Le prix resté à 2 euros) : elle n'a pas enregistré ; python3 a relu l'ancien fichier du disque. Elle le reconnaît au point rond sur l'onglet du fichier.
B20-R6 : déductible (ET8 Le brouillon ; ET8 Le deuxième lancement ; ET8 La ligne 4 du ticket ; ET8 Un mot mal tapé) : 1er lancement : SyntaxError à la ligne 3, rien d'affiché avant ; après correction de la ligne 3 : NameError à la ligne 2 (Print), après « Menu » ; après correction de la ligne 2 : plus de message, le terminal affiche Menu, Plat 9, Dessert 2, Fin. Le premier lancement n'affiche rien parce que la parenthèse oubliée est une faute d'écriture, trouvée quand Python lit tout le fichier avant d'exécuter quoi que ce soit : aucune ligne n'est exécutée. Au deuxième, la syntaxe est respectée (Print(…) est un nom puis des parenthèses), donc l'exécution commence : la ligne 1 affiche Menu, puis Python s'arrête à la ligne 2 sur le nom inconnu Print.
B20-Q1 : déductible (ET4 Quelle version ?) : Non. On compare nombre par nombre : 3 = 3, puis 8 < 10, donc 3.8.18 est plus ancienne que 3.10.
B20-Q2 : déductible (ET5 L'interpréteur interactif) : j'ai vu 42 s'afficher sous la ligne ; il n'en reste rien, aucun fichier n'a été écrit.
B20-Q3 : déductible (ET6 Une autre fenêtre ; ET10 D'un autre dossier) : python3 a cherché recu.py dans le répertoire courant, /home/lina/m2, alors qu'il est dans m2/b20 ; je tape cd b20, puis python3 recu.py.
B20-Q4 : déductible (ET7 Le numéro de la place) : Bus 4 à 9 heures : print affiche ses arguments dans l'ordre, sur une ligne, séparés par une espace ; les nombres sans guillemets s'affichent tels quels.
B20-Q5 : déductible (ET7 Une ligne pour les collègues) : Horaire # 2 puis Fin (la ligne 1 est un commentaire, le # à revoir est ignoré, le # entre guillemets est recopié).
B20-Q6 : déductible (ET7 Le calcul seul ; ET5 L'interpréteur interactif) : dans un fichier, rien (l'invite revient) ; après >>>, 36.
B20-Q7 : déductible (ET8 Le reçu de la recharge ; ET8 La ligne 4 du ticket) : IndentationError ; aucune ligne ne s'affiche avant le message (faute d'écriture trouvée à la lecture).
B20-Q8 : déductible (ET8 Un mot mal tapé ; ET8 La ligne 4 du ticket) : en exécutant : une NameError est un nom inconnu trouvé en route (et le message ne commence pas directement par File) ; les lignes 1 à 8 ont pu afficher avant le message.
B20-C1 : déductible (ET4 L'éditeur et son extension) : l'extension ne fait qu'aider à écrire ; c'est l'interpréteur python3, installé à part, qui exécute les fichiers ; sans elle, python3 fichier.py marche toujours.
B20-C2 : déductible (ET5 Trois fenêtres ; ET5 Une ligne au mauvais endroit) : après $, c'est le shell (bash) qui lit, et il ne connaît pas le Python ; Python n'y est pour rien. Il faut taper python3 et la ligne après >>>, ou la mettre dans un fichier .py lancé par python3.
B20-C3 : déductible (ET7 Sur le brouillon de Lina ; ET8 Un mot mal tapé) : sans guillemets, Bienvenue est lu comme un nom, que Python ne connaît pas : NameError. Il doit écrire print("Bienvenue").
B20-C4 : déductible (ET8 La ligne 4 du ticket) : un guillemet qui manque est une faute d'écriture, trouvée quand Python lit tout le fichier avant d'exécuter : SyntaxError, aucune ligne n'est exécutée, donc Début ne s'affiche pas.
B20-C5 : déductible (ET6 Merci et à bientôt ; ET12 Le prix resté à 2 euros) : Python ne garde rien, chaque lancement relit le fichier ; il n'a sans doute pas enregistré (point rond sur l'onglet). Il doit faire Ctrl+S (Commande+S), vérifier que le point rond a disparu, puis relancer.
B20-X1 : déductible (ET7 Le numéro de la place ; ET7 Les minutes payées) : Arrivée : 14 h 25
B20-X2 : déductible (ET8 Le message de la borne) : 6
B20-X3 : déductible (ET6 ticket.py) : python3 gare.py
B20-X4 : déductible (ET4, Quelle version ?) : Python 3.9.18
B20-T1 : déductible (ET5 L'interpréteur interactif ; ET6 ticket.py) : (a) après >>> : le résultat s'affiche tout de suite et rien n'est gardé ; (b) dans un fichier .py (avec print), relancé chaque matin par python3 et le nom du fichier. Ce qui décide : faut-il garder la ligne pour la relancer ? Rien n'est gardé après >>>, le fichier reste sur le disque.
B20-T2 : déductible (ET7 Les minutes payées ; ET7 Deux lignes échangées) : print("Payant :", 95 - 30, "minutes"), placée juste après la ligne de la durée et avant celle du prix (entre les lignes 4 et 5 du ticket).
B20-T3 : déductible (ET7 Sur le brouillon ; ET8 Un mot mal tapé) : NameError (à la ligne 3) : minutes, sans guillemets, est un nom inconnu ; il faut écrire "minutes" entre guillemets.
B20-T4 : HORS CHAMP ASSUMÉ : je peux lire la ligne en cause (5) et le type (ZeroDivisionError, le mot avant les deux-points). Je ne peux pas dire ce que ce type veut dire, ni (sans voir le début du message) si quelque chose s'est affiché avant : la fiche n'enseigne que SyntaxError, IndentationError et NameError.
B20-K1 : déductible (ET4 L'éditeur et son extension ; ET6 Merci et à bientôt) : oui : python3 exécute le fichier tel qu'il est enregistré sur le disque ; l'extension aide seulement à écrire (couleurs, fautes soulignées) et ne change rien à l'exécution. Seul ce qui est écrit dans le fichier compte.
B20-K2 : déductible (ET5 Trois fenêtres ; ET5 Une ligne au mauvais endroit ; ET10 Une ligne, pour voir, piste détaillée) : après %, c'est le shell (zsh) qui lit ; il ne connaît pas le Python et refuse la ligne par un message qui commence par zsh ; Salut ne s'affiche pas.
B20-K3 : déductible (ET5 L'interpréteur interactif ; ET6 ticket.py) : je les écris dans un fichier .py, j'enregistre, et demain je le lance par python3 et le nom du fichier.
B20-K4 : déductible (ET6 Une autre fenêtre) : je vais dans le dossier du fichier avec cd (pwd pour vérifier), puis je relance python3 caisse.py.
B20-K5 : déductible (ET6 Merci et à bientôt) : l'onglet du fichier : s'il porte un point rond, le fichier n'est pas enregistré.
B20-K6 : déductible (ET7 Le numéro de la place ; ET7 Les minutes payées) : Salle 3
B20-K7 : déductible (ET7 Sur le brouillon de Lina) : 10 - 4
B20-K8 : déductible (ET7 Le calcul seul) : rien
B20-K9 : déductible (ET8 Un mot mal tapé, « La casse compte ») : la casse compte : PRINT est un autre nom que print, que Python ne connaît pas.
B20-K10 : déductible (ET8 La ligne 4 du ticket) : rien : une SyntaxError est trouvée à la lecture, aucune ligne n'est exécutée.

Comptes : 48 déductibles, 0 recopiée, 0 non déductible, 1 hors champ assumé (B20-T4).

Manche 3 : les 11 identifiants relus sont tous déductibles. PR1-1 n'a pas changé dans le texte (seul son coup de pouce, invisible ici, a changé) ; B20-T3 n'a pas changé de libellé. PR1-9 : l'option « Le menu entier » est devenue « Les horaires en entier », ce qui corrige l'incohérence signalée en manche 2.

## 1. Non déductibles, puis recopiées

Non déductibles : aucun.
Recopiées : aucune.

Proches de la recopie, comptées déductibles : B20-Q3 (« cd b20 » depuis m2 est écrit dans ET10 D'un autre dossier) ; B20-K5 (indice d'ET10 « Regarde l'onglet de ton fichier : le point rond y est-il ? ») ; PR1-10 (la suite « cd .. » puis « cd b20 » figure dans ET10 D'un autre dossier, mais dans l'autre sens, de b20 vers m2 et retour).

## 2. Mots ou notions employés par les questions et jamais définis

- « Traceback » (B20-Q8, PR1-6, PR1-7, X2) : toujours pas expliqué. B20-Q8 se résout sans lui (NameError = exécution), mais le mot reste montré sans être défini.
- « in <module> » et « [Errno 2] No such file or directory » (PR1-10, B20-Q3, X2) : jamais expliqués (pas nécessaires pour répondre).
- « ZeroDivisionError », « division » (B20-T4) : hors champ assumé par la question.
- Le message exact que zsh donne (B20-K2) : seule la piste d'ET10 dit qu'un message « commence par bash ou par zsh » ; aucun exemple zsh n'est montré (pas nécessaire pour répondre). La question dit maintenant elle-même que % est l'invite de zsh, le shell du Mac.
- La « croix » de l'onglet n'apparaît plus (ET6 Merci et à bientôt corrigé).

## 3. Passages qui renvoient à autre chose que la fiche

- ET2 Où tu es : le module « Introduction à la programmation », sa partie « Du problème au programme », le bloc « Algorithme et programme », le bloc suivant « Variables et affectation » (le renvoi aux « blocs précédents » pour VS Code a disparu).
- ET7 Le numéro de la place : « Dans son pseudo-code, Lina écrit de même AFFICHER "Place", 12 » : le pseudo-code et AFFICHER ne sont jamais présentés dans cette fiche.
- ET8 La ligne 4 du ticket (écran non modifié) : « Lina retrouve les deux observations d'« Algorithme et programme » ».
- ET9 et ET13 : « plus bas, dans « Ce qu'on te demande » ».
- ET11 : « tu peux passer à la suite et revenir un autre jour ».
- ET12 : « La suite » (bloc « Variables et affectation ») et « Plus tard, tu verras… » (bouton Exécuter, environnements virtuels, sites).

## 4. Passages qui parlent de la fiche au lieu de me parler

- « [seulement si l'essai p1 est faux] … [la réponse à l'essai p1] » (ET4), idem p2 (ET5) et p3 (ET7) : les numéros p1, p2, p3 restent invisibles ailleurs.
- « Replié sous « Ce qui sera vérifié » » (ET2, ET9).
- Les étiquettes « Pour lire : ».
- ET12 Le schéma : la description de l'outil en « Boîte donnée / Flèche à écrire, sous la question … / Boîte donnée (à compléter : …) ».
- « Tu es ici : … » (ET10).
- Le titre « (version 1) » et les intitulés ET1…ET14.
- ET2 : « Où tu es » répété (titre d'écran et sous-titre).
- ET10 Python est-il là ? : l'auteur dit que chaque commande d'installation nomme maintenant son système ; je n'ai pas relu cet écran (hors de la liste à relire).
- Corrigé depuis la manche 1 : ET10 « Une partie de la solution » compare maintenant le premier nombre, puis le deuxième, comme ET4.
