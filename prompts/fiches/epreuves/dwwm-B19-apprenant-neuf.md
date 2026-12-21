# Rapport de l'apprenant neuf : B19, version 4

## Réponses

### Pratique

PR1-1 : déductible (ET4, « Entrées, sorties, règle ») : entrées = la somme en euros, le poids du colis, la température de la pièce, chaque pas détecté ; sorties = la somme en dollars, le prix de l'envoi, l'ordre d'allumer ou d'éteindre le chauffage, le total affiché le soir.
PR1-2 : déductible (ET4, « Des exemples avant d'écrire » ; ET10, « Un exemple ne prouve rien ») : 15, 16 et 60 ans : un exemple par cas (gratuit, 3 euros, 1 euro), et 15 et 16 sont les deux valeurs limites du seuil de 15 ans.
PR1-3 : déductible (ET5, « Quatre qualités ») : recette = la précision (« un peu ») ; notice = la complétude (rien pour le voyant orange) ; trajet = le déterminisme (le résultat dépend du passant, comme le pile ou face) ; shampoing = la finitude (« recommencer » ne s'arrête jamais).
PR1-11 : déductible (ET7, « La chaîne à trois cas » ; ET6, « Écrire une ligne » ; rappel « Pour lire » de la question) : trou A = <= 8 ; trou B = <- ; trou C = FIN SI.
PR1-4 : déductible (ET7, « Dérouler le prix » ; ET6, « Un nom, une valeur ») : 1 kilo = 24 ; 2 kilos = 27 ; 5 kilos = 27 ; 6 kilos = 32.
PR1-5 : déductible (ET7, « Les trois briques de la borne ») : lignes 1 et 2 = une séquence ; lignes 3 à 6 = une répétition ; lignes 7 à 11 = une condition.
PR1-6 : déductible (ET7, « Le paiement ») : le total n'est plus inférieur au but, la condition de la ligne 3 devient fausse (après trois dons, total vaut 12, et 12 < 10 est faux).
PR1-7 : déductible (ET9, « Deux observations », et les trois définitions d'erreur) : 1 = aucune instruction exécutée, syntaxe ; 2 = une instruction exécutée puis un message, exécution ; 3 = exécuté jusqu'au bout sans message, résultat faux, logique ; 4 = logique ; 5 = syntaxe ; 6 = exécution ; 7 = logique ; 8 = syntaxe.
PR1-8 : déductible (ET5, « Une méthode, ligne après ligne » ; ET8, « Un programme » ; ET6, « Plus court que le français » ; ET9, « Trois erreurs, un chemin » ; ET7, « Dérouler le prix ») : facteur = faux ; deux développeuses = vrai ; pseudo-code lancé = faux ; manuel « if … then » = faux ; caisse qui rend 3 euros de trop = vrai ; dérouler avant de choisir un langage = vrai.
PR1-9 : déductible (ET10, « Quatre temps ») : 1 elle note ce que la caisse reçoit, ce qu'elle affiche et trois âges avec leur prix (comprendre) ; 2 elle sépare ce qu'il faut garder de ce qu'il faut faire (décomposer) ; 3 elle tape le pseudo-code (écrire) ; 4 elle le déroule sur ses trois âges et compare (tester).
PR1-10 : déductible (ET10, « Un exemple ne prouve rien ») : pas encore : aucun essai ne porte sur 99 ou 100 euros, les deux valeurs limites du seuil, et un exemple juste ne prouve que pour son entrée.

### Restitution

B19-R1 : déductible (ET4, « Entrées, sorties, règle » et « Des exemples avant d'écrire » ; ET12, « Avant le pseudo-code ») : entrée = le poids en kilos entiers ; sortie = le prix en euros ; exemples : « 2 kilos : 4 euros », « 3 kilos : 9 euros », « 10 kilos : 15 euros » (un par cas, 2 et 3 étant les deux valeurs limites du seuil de 3 kilos).
B19-R2 : déductible (ET7, « La chaîne à trois cas », « Dérouler le prix », « Le paiement » pour AFFICHER suivi d'un calcul) : note 9 = 1 ; note 10 = 2 ; note 13 = 2 ; note 14 = 4.
B19-R3 : déductible (ET7, « Le paiement » et « Les trois briques de la borne ») : les lignes 3 à 7 forment la répétition ; elle s'arrête quand sa condition stock > 0, testée avant chaque tour, devient fausse, c'est-à-dire quand stock n'est plus strictement supérieur à 0.
B19-R4 : déductible (ET9, « La borne installée » et « Deux observations ») : l'absence de message ne prouve rien : la machine signale un texte mal écrit ou une instruction impossible, jamais une méthode qui ne dit pas ce qu'on voulait ; le programme fait ce qui est écrit, et il affiche 12 au lieu de 6 : c'est une erreur de logique, à chercher dans la méthode avec des exemples.
B19-R5 : déductible (ET6, « Plus court que le français » ; ET8, « Un programme » ; ET7, « Dérouler le prix ») : aucune machine n'exécute du pseudo-code, il est écrit pour des humains ; il lui manque un programme, la traduction de son algorithme dans un langage de programmation ; en attendant, il peut dérouler son pseudo-code à la main sur des exemples.
B19-R6 : déductible (ET6, « Écrire une ligne » ; ET7, « La condition » ; ET12, « Ton pseudo-code ») : LIRE age / SI age < 14 ALORS / (décalé) prix <- 6 / SINON / (décalé) prix <- 9 / FIN SI / AFFICHER prix.

### Rappel

B19-Q1 : déductible (ET4, « Entrées, sorties, règle ») : ses entrées, ses sorties et la règle qui les relie ; entrée = le nombre de photos voulu ; sortie = le prix à payer en euros ; règle = 2 euros par photo.
B19-Q2 : déductible (ET5, « Une méthode, ligne après ligne » ; ET8, « Un programme ») : elle a tort : si ses lignes sont des instructions non ambiguës, en nombre fini, qui mènent des entrées aux sorties, c'est déjà un algorithme, sans code ni machine ; l'algorithme est la méthode, le programme est sa traduction dans un langage de programmation que la machine peut exécuter.
B19-Q3 : déductible (ET6, « Plus court que le français ») : aucune commande ne le lance : le pseudo-code est écrit pour des humains, aucune machine ne l'exécute ; il faut le traduire en programme, ou le dérouler à la main.
B19-Q4 : déductible (ET7, « La chaîne à trois cas ») : tarif vaut 7 : 12 < 12 est faux, on saute la ligne 2 ; 12 < 26 est vrai, tarif reçoit 7 ; on saute le SINON et on va après FIN SI.
B19-Q5 : déductible (ET9, « Deux observations ») : d'abord, une instruction a été exécutée (le texte s'est affiché), donc ce n'est pas une erreur de syntaxe ; ensuite, il y a un message d'erreur : c'est une erreur d'exécution, à chercher à la ligne 9.
B19-Q6 : déductible (ET9, « Une faute de frappe ») : non : un guillemet jamais fermé est une erreur de syntaxe, trouvée à la lecture de tout le texte avant la première instruction ; rien n'est exécuté, où que soit la faute, on ne voit qu'un message.
B19-Q7 : déductible (ET10, « Un exemple ne prouve rien ») : non : un exemple juste ne prouve que pour son entrée ; 3 et 4 vérifient le seuil de 3 ans, mais le seuil de 11 ans reste sans vérification (ni 11 ni 12 essayés), et une erreur de logique ne se signale pas.
B19-Q8 : déductible (ET4, les deux écrans ; ET10, « Quatre temps ») : je dis les entrées, les sorties et la règle, puis j'écris des exemples chiffrés (un par cas, avec les deux valeurs limites d'un seuil) ; à la fin, je compare ce que le programme affiche à ces exemples, seule façon de révéler une erreur de logique.

### Tâches différées

B19-C1 : déductible (ET8, « Un programme » ; ET5, « Une méthode, ligne après ligne ») : elle a rendu un programme, la traduction de la méthode dans un langage pour une machine ; le formateur attendait l'algorithme lui-même, la méthode écrite pour des humains, en français ou en pseudo-code, sur papier, avant toute machine.
B19-C2 : déductible (ET6, « Plus court que le français » et « Écrire une ligne ») : il n'existe pas de version officielle du pseudo-code, chaque livre a la sienne, les majuscules sont une convention d'équipe et non une loi ; et l'ordinateur ne refuse ni n'accepte rien, puisqu'aucune machine n'exécute du pseudo-code.
B19-C3 : déductible (ET9, « La borne installée » ; ET10, « Un exemple ne prouve rien ») : un programme peut s'exécuter jusqu'au bout sans message et donner un résultat faux (erreur de logique) : la machine ne sait pas ce qu'on voulait ; pour le savoir, il faut des exemples préparés d'avance (un salaire attendu par cas, avec des valeurs limites) et comparer.
B19-C4 : déductible (ET9, « Une faute de frappe ») : le guillemet manquant est une erreur de syntaxe : la machine lit tout le texte avant d'exécuter la première instruction, donc rien n'est exécuté, « Début » ne s'affiche pas, seul le message paraît.
B19-C5 : déductible (ET4, « Des exemples avant d'écrire » ; ET10, « Quatre temps ») : il n'aura rien à quoi comparer ce que ses instructions affichent ; il aurait dû écrire d'abord les entrées, les sorties, la règle et des exemples chiffrés avec le prix attendu.
B19-T1 : déductible (ET7, « La condition » et « Le paiement ») : (a) une condition, un SI sans SINON : on fait une chose ou rien selon un test (âge < 6) ; (b) une répétition, TANT QUE : on refait le même bloc sans savoir d'avance combien de fois, tant que le code reçu n'est pas le bon.
B19-T2 : déductible (ET4, « Des exemples avant d'écrire » ; ET7, « La chaîne à trois cas ») : la ligne devient SI duree ≤ 45 ALORS ; les exemples deviennent « 45 minutes : 0 euro », « 46 minutes : 2 euros », « 121 minutes : 5 euros » (les valeurs limites du seuil ont bougé de 30 et 31 à 45 et 46).
B19-T3 : déductible (ET5, « Une méthode, ligne après ligne » et « Quatre qualités » ; ET7, « Dérouler le prix ») : non : « assez chaud » et « un peu de sucre » se comprennent de plusieurs façons, la recette n'est pas précise ; dérouler, c'est exécuter chaque ligne comme la machine, ce qui exige des instructions non ambiguës : deux personnes n'obtiendraient pas la même chose.
B19-T4 : déductible (ET7, « La chaîne à trois cas » ; ET9, « La borne installée ») : l'exemple « 30 minutes : 0 euro » : 30 ≤ 120 est vrai dès la ligne 1, prix reçoit 2 et la branche gratuite n'est jamais atteinte ; aucun message, résultat faux : erreur de logique.

### Cartes

B19-K1 : déductible (ET4, « Entrées, sorties, règle ») : une sortie : c'est ce qu'on veut obtenir à la fin ; les pièces et le choix du format sont ce qu'on donne au départ.
B19-K2 : déductible (ET5, « Une méthode, ligne après ligne ») : oui : une suite finie d'instructions, chacune se comprenant d'une seule façon, suivies dans l'ordre, et qui se termine (au refuge).
B19-K3 : déductible (ET5, « Quatre qualités ») : la complétude : un cas possible (le pont fermé) n'a pas de réponse.
B19-K4 : déductible (ET6, « Plus court que le français ») : pour des humains : le pseudo-code n'est exécuté par aucune machine, quel que soit le nom du fichier.
B19-K5 : déductible (ET8, « Un programme ») : deux programmes, un par langage, pour un seul algorithme.
B19-K6 : déductible (ET7, « Le paiement ») : une répétition (TANT QUE) : le même bloc est refait tant qu'une condition est vraie, sans savoir d'avance combien de fois.
B19-K7 : déductible (ET7, « Le paiement ») : on remonte tester la condition : 55 < 50 est faux, donc on passe à la ligne qui suit FIN TANT QUE ; c'est la condition devenue fausse qui arrête la répétition.
B19-K8 : déductible (ET9, « Deux observations ») : une erreur de logique : des instructions ont été exécutées, il n'y a aucun message, et le résultat est faux.
B19-K9 : déductible (ET9, « Trois erreurs, un chemin » et « La borne installée ») : un bug est toute erreur d'un programme, quelle que soit sa sorte ; afficher 40 au lieu de 35 sans message est une erreur de logique, donc un bug : la machine ne signale pas une méthode fausse.
B19-K10 : déductible (ET10, « Quatre temps ») : le deuxième, décomposer : séparer les données à garder des actions à faire.

## Liste 1 : éléments NON DÉDUCTIBLES, puis RECOPIÉS

Non déductibles : aucun.

Recopiés : aucun.

Réserves sur des éléments classés déductibles (à comparer à l'attendu) :

- PR1-7 : le texte ne montre pas les lignes à choisir (l'outil « sorte » ne liste pas ses options, contrairement aux outils « choix »). J'ai répondu avec mes mots ; si les libellés des boutons portent une nuance, je ne la vois pas.
- PR1-3, le trajet : la fiche n'illustre le déterminisme que par un tirage à pile ou face. Le rattacher à « demander au premier passant » demande un pas de plus ; un apprenant pourrait hésiter avec la précision.
- B19-K2 : la réponse est un jugement. La fiche donne un contre-exemple net (« si elle est courte ») mais aucun critère pour décider que « suivre le balisage rouge » est assez précis. J'ai répondu oui ; un apprenant pourrait répondre non en invoquant la complétude (pas de fourche, balisage absent).
- B19-C1 : la définition « un programme est un algorithme écrit dans un langage de programmation » laisse penser que la page de Python contient bien l'algorithme. La réponse s'appuie sur l'autre phrase : « l'algorithme est la méthode, le programme est sa traduction ».
- B19-Q6 et B19-C4 : même cas que l'essai « Une parenthèse oubliée » (ET3) et que son retour en ET9, avec d'autres nombres et un guillemet au lieu d'une parenthèse. La règle est écrite (« où que soit la faute »), donc déductible, mais très proche de l'exemple du cours.
- PR1-6 : la bonne option reprend presque mot pour mot la phrase d'ET7 « ce qui arrête une répétition, c'est donc sa condition devenue fausse », sur un cas nouveau.
- B19-R2 : AFFICHER points + 1 affiche un calcul, alors qu'ET6 dit qu'AFFICHER montre « une valeur, une seule ». Le seul appui est AFFICHER paye - prix en ET7.

## Liste 2 : mots ou notions employés par les questions et jamais définis

- « codé » (B19-Q2) : la fiche définit « code », pas le verbe.
- « a tourné » (B19-C3) : mis pour « s'est exécuté », jamais employé dans la fiche.
- « tri de cartes » (B19-C1) : « les tris » ne sont que nommés dans « À explorer plus tard ».
- « séance sur machine » (B19-C1).
- « digicode » (B19-T1), « balisage » et « fourche » (B19-K2), « thermostat » (PR1-1) : mots courants, non expliqués.
- « console » (B19-K5) : ici un appareil de jeu, non précisé.
- « essai », « essayé avec » (PR1-10) : la fiche dit « tester » et « exemple ».
- Les titres « Rappel », « Tâches différées » et « Cartes » ne sont expliqués nulle part.

## Liste 3 : passages qui renvoient à autre chose que la fiche

- ET2, « Où tu es » : « Tu sais déjà lire une condition avec ET, OU et NON, te déplacer dans la fenêtre de commandes et créer un fichier » ; « l'éditeur VS Code des blocs précédents » ; « Le bloc suivant, "Python sur son poste" » ; « chaque bloc du module partira ensuite d'une méthode écrite comme ici ».
- ET6, « Plus court que le français » : « Dans "Décider : la logique", une ligne s'écrivait SI âge < 12 : afficher "5 €" ».
- ET6, « Écrire une ligne » : « Les mots de "Décider : la logique" (ET, OU, NON) » ; « Les autres signes te seront donnés là où ils servent ».
- ET7, « Une autre répétition » : « tu apprendras à la dérouler plus tard dans le module ».
- ET8, « La borne en Python » : int(input()) et elif « seront expliquées plus tard dans le module ».
- ET8, « Un programme » : « Un mot que tu entendras : "compilé" ou "interprété" », nommé sans être appris.
- ET12 : cd, mkdir -p, touch, pwd, ls, code . sont rappelés en une ligne, mais supposent les blocs précédents (Ubuntu sous Windows, VS Code installé).
- ET14, « La suite » : « Python sur son poste », DIV et MOD dans « Calculer », POUR CHAQUE dans « Boucles », FONCTION dans « Fonctions ».
- ET14, « À explorer plus tard » : organigramme, efficacité, tris, recherche dichotomique.
- ET11 et ET15 : renvoi à « Ce qu'on te demande », plus bas.

## Liste 4 : passages qui parlent de la fiche au lieu de me parler

- « Replié sous "Ce qui sera vérifié" » (ET2 et ET11) : étiquette de mise en page.
- « [seulement si l'essai p3 est faux] », « [seulement si l'essai p1 est faux] », « [seulement si l'essai p2 est faux] », avec « [la réponse à l'essai p…] » : les identifiants p1, p2, p3 ne paraissent nulle part ailleurs.
- ET1 : « tu n'as rien à retenir ici » ; ET8 : « Tu n'as rien à écrire ni à retenir de la colonne de droite », « ici, tu n'as pas à les comprendre ».
- ET3 : « Personne ne te note » ; ET14 : « Ça ne compte pas dans ta note ».
- ET6, « Écrire une ligne » : « Dans un pseudo-code, le mot désigne ces lignes, pas une leçon de la formation ».
- ET7 : « Chaque pas finit par une question : réponds-y dans ta tête avant de passer au suivant » (deux fois).
- ET9, « Trois erreurs, un chemin » : « c'était la question de ton pari ».
- ET12 : « Tu es ici : … » en tête de chaque écran ; « Essaie d'abord seul … les coups de pouce viennent après » ; « La page ne voit pas ta machine ».
- ET12, constat : l'aide « La solution entière » est proposée dans la liste, alors que les coups de pouce s'arrêtent à « Une partie de la solution ».
- ET13 : tout le paragraphe sur la série (douze situations, trois séries, un jour différent).
- ET15 : « Tes réponses sont corrigées à la fin de la série, pour qu'une correction ne souffle pas la question suivante » : remarque sur la conception de l'exercice.
- ET16 : « Une erreur cochée met le bloc "À reprendre" jusqu'à ce qu'une réponse solide … la referme ».
- Partie Pratique : PR1-11 est placé entre PR1-3 et PR1-4, la numérotation ne suit pas l'ordre.
