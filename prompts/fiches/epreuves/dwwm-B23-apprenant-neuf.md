# Rapport de l'apprenant neuf : B23, manche 3

## Réponses

PR1-1 : déductible (ET4, Ce que vaut une ligne ; ET7, L'essence de trois conducteurs ; ET8, Une dépense de plus) : reste = 29 % 5 affectation ; 29 % 5 expression ; sieges * 3 expression ; depenses += 12 affectation (composée) ; round(37 / 6, 2) expression ; solde = depenses affectation.
PR1-2 : déductible (ET5, Onze passagers, Les mêmes nombres, La durée du trajet, Aucune voiture) : 4 3 ; 4 2 ; 3 0 ; 0 9 ; 4 7 ; 6 2 ; 9 2 ; ZeroDivisionError ; 1 30.
PR1-3 : déductible (ET4, Dix euros à deux ; ET5, Onze passagers, Les mêmes nombres, La durée du trajet, La plaque de Karim ; ET7, L'essence de trois conducteurs) : 15.5 avec / ; 6 avec // ; 2 avec % ; 8 avec % (par 10) ; 4 20 avec // puis % (par 60) ; 4.73 avec round.
PR1-4 : déductible (ET4, Dix euros à deux ; ET5, Onze passagers et Les mêmes nombres ; ET6, Deux cartes à 3 euros et Les litres d'eau) : 16 // 5 vaut 3, int ; 16 % 5 vaut 1, int ; 18 / 3 vaut 6.0, float ; 9 - 6 / 2 : 9 - 3.0, puis 6.0, float ; 4 + 3 * 5 : 4 + 15, puis 19, int ; (4 + 3) * 5 : 7 * 5, puis 35, int ; 30 // 4 + 1 : 7 + 1, puis 8, int ; 9 - 4 - 2 : 5 - 2, puis 3, int ; 24 / 4 / 2 : 6.0 / 2, puis 3.0, float ; 3 + 17 % 6 : 3 + 5, puis 8, int ; 2 * 3 ** 2 : 2 * 9, puis 18, int ; 14 % 7 vaut 0, int. J'écris 3.0 et 6.0 avec le point dès l'étape, car / rend toujours un float.
PR1-5 : déductible (ET6, Les litres d'eau et Le même compte, autrement) : 6 + (2 * 5) ; (15 - 6) - 4 ; (21 // 4) + 3 ; 3 * (4 ** 2) ; les valeurs ne changent pas, ces parenthèses entourent le calcul que Python faisait déjà en premier.
PR1-6 : déductible (ET8, Une dépense de plus) : distance += 12 ; places -= 3 ; prix *= 2 ; km += etape.
PR1-7 : déductible (ET8, Une dépense de plus) : caisse vaut 30, 42, 36, 72, puis 18.0 ; la ligne 6 affiche 18.0.
PR1-8 : déductible (ET8, Une ligne, trois frappes ; ET5, La durée du trajet ; ET4, La tente carrée) : sacs += 2, aucun message ; litres += 3, SyntaxError ; heures = 500 // 60, aucun message ; carre = 9 ** 2, aucun message.
PR1-9 : déductible (ET7, Deux petits tickets) : une valeur très proche de 0.6, rangée par la ligne (1) ; round rend une nouvelle valeur et ne change pas somme.
B23-R1 : déductible (ET4, Dix euros à deux ; ET5, Onze passagers) : 3.0 2 ; / rend toujours un float, même quand la division tombe juste ; // rend le quotient, 6 tient 2 fois en entier dans 17, un int.
B23-R2 : déductible (ET5, Les mêmes nombres, un autre signe) : le reste de la division entière, les joueurs qui n'ont pas rempli un minibus de plus ; 26 = 3 × 8 + 2, donc 2.
B23-R3 : déductible (ET6, Deux cartes à 3 euros et Les litres d'eau) : 8 + 12 - 5, puis 20 - 5, puis 15.
B23-R4 : déductible (ET8, Une ligne, trois frappes) : 3 ; la ligne range +3 sous km et l'ancienne valeur est perdue ; il fallait km += 3.
B23-R5 : déductible (ET7, Deux petits tickets) : non, round rend une nouvelle valeur arrondie pour l'affichage ; le calcul 0.6 + 0.3 reste approché, l'arrondi cache l'écart éventuel, il ne le répare pas ; pour des comptes justes, des centimes entiers.
B23-R6 : déductible (ET6, Deux cartes à 3 euros ; ET4, Dix euros à deux) : 12 / 4 - 1, puis 3.0 - 1, puis 2.0 ; c'est l'opérateur / qui décide : il rend un float, et un float moins un entier reste un float.
B23-Q1 : déductible (ET4, Ce que vaut une ligne ; ET8, Une dépense de plus) : après n * 3, n désigne toujours 6 ; après n = n * 3, n désigne 18 ; la seconde est l'affectation.
B23-Q2 : déductible (ET4, La tente carrée) : ^ n'est pas la puissance en Python, il fait un autre calcul, sans message ; il doit écrire print(6 ** 2), qui affiche 36.
B23-Q3 : déductible (ET5, La plaque de Karim) : 3051 % 10 donne 1 ; 3051 // 10 donne 305.
B23-Q4 : déductible (ET5, Aucune voiture) : une ZeroDivisionError à la ligne 3 ; diviser par zéro avec // arrête Python, et rien ne s'affiche avant, car les lignes 1 et 2 n'affichent rien.
B23-Q5 : déductible (ET6, Les litres d'eau) : 15 ; 30 - 10 d'abord, 20, puis 20 - 5.
B23-Q6 : déductible (ET6, Le même compte, autrement) : celles de 2 + (6 * 5) : * passe déjà avant +, la valeur reste 32 ; celles de (2 + 6) * 5 imposent l'addition d'abord, 40, et sans elles on aurait 32.
B23-Q7 : déductible (ET8, Un carnet neuf) : une NameError à la ligne 2 ; points += bonus lit d'abord l'ancienne valeur de points, et aucune ligne n'en a rangé une.
B23-Q8 : déductible (ET7, L'essence de trois conducteurs) : 1.33 et 4.5 ; round n'ajoute pas de zéro.
B23-Q9 : déductible (ET5, La durée du trajet) : a vaut 4 et b vaut 8 ; a = 44 // 9 et b = 44 % 9.
B23-Q10 : déductible (ET8, Une ligne, trois frappes) : SyntaxError pour les deux ; il faut vies -= 2.
B23-C1 : déductible (ET5, Onze passagers) : // n'arrondit pas au plus proche, il compte combien de fois 6 tient en entier dans 23 : 3 fois font 18, 4 fois font 24, trop ; 23 // 6 vaut 3.
B23-C2 : déductible (ET5, Les mêmes nombres, un autre signe) : % n'est pas un pourcentage mais le reste de la division entière ; 20 = 3 × 6 + 2, donc 20 % 6 vaut 2.
B23-C3 : déductible (ET6, Deux cartes à 3 euros) : 25 ; * passe avant +, 4 * 5 vaut 20, puis 5 + 20 ; c'est le bon montant, 45 viendrait de (5 + 4) * 5.
B23-C4 : déductible (ET8, Une ligne, trois frappes) : Python lit score = +10, une affectation ordinaire qui range 10 à chaque fois ; la ligne est permise, donc aucun message, c'est une erreur de logique ; il faut score += 10.
B23-C5 : déductible (ET7, Deux petits tickets) : un float est rangé au plus près, les additions de 0.1 gardent un petit écart ; round rend une nouvelle valeur, 1.0, qui cache l'écart, et total garde sa valeur approchée.
B23-X1 : déductible (ET5, La durée du trajet) : 2 50
B23-X2 : déductible (ET6, Les litres d'eau ; ET4, Dix euros à deux) : 6.0
B23-X3 : déductible (ET8, Une dépense de plus) : jetons -= 5
B23-T1 : déductible (ET5, Onze passagers et Les mêmes nombres) : 85 // 20 pour les pages pleines, 4 ; 85 % 20 pour les photos de la page entamée, 5.
B23-T2 : déductible (ET5, La durée du trajet) : je divise par 24 au lieu de 60, jours = duree // 24 et heures = duree % 24 ; 55 = 2 × 24 + 7, donc 2 jours et 7 heures.
B23-T3 : déductible (ET6, Le même compte, autrement) : / passe avant +, seule la livraison est divisée ; part = (10 + 8) / 2, qui donne 9.0.
B23-T4 : HORS CHAMP ASSUMÉ : le type est int, car // entre deux int rend un int ; la valeur, je ne peux pas la donner : la fiche n'a travaillé que des nombres positifs et renvoie les négatifs à plus tard ; il faut lancer la ligne.
B23-K1 : déductible (ET4, Dix euros à deux) : 2.0
B23-K2 : déductible (ET5, Onze passagers et La plaque de Karim) : 2
B23-K3 : déductible (ET5, Les mêmes nombres, un autre signe) : 0
B23-K4 : déductible (ET5, Une voiture sur deux) : 1, car 53 est impair.
B23-K5 : déductible (ET6, Deux cartes à 3 euros) : 16
B23-K6 : déductible (ET8, Une dépense de plus) : 7
B23-K7 : déductible (ET5, Aucune voiture) : une ZeroDivisionError
B23-K8 : déductible (ET7, L'essence de trois conducteurs) : 8.13
B23-K9 : déductible (ET4, La tente carrée) : 1000, soit 10 × 10 × 10.
B23-K10 : déductible (ET8, Une dépense de plus) : score *= 10

## Liste 1 : non déductibles, puis recopiés

- Non déductibles : aucun.
- Recopiés : aucun.

Points déductibles, mais dont la règle n'est pas écrite en toutes lettres :

- PR1-4 : la fiche écrit que + et * entre deux entiers rendent un entier (ET6), et que // et % aussi (ET5). Elle ne l'écrit ni pour -, ni pour **. Je conclus « int » pour 9 - 4 - 2 parce que les exemples (10 - 4 - 3 affiche 3) n'ont pas de point.
- B23-Q1 : aucune phrase ne dit qu'une expression seule, comme n * 3, laisse la variable inchangée. Je le déduis de ce que seule l'affectation « range » une valeur.
- B23-K9 : ** est expliqué par deux exemples (3 × 3 et 2 × 2 × 2), sans règle générale.
- B23-T2 : qu'un jour compte 24 heures n'est pas dans la fiche ; c'est une connaissance courante.

## Liste 2 : mots des questions que le texte ne définit jamais

- « désigne » (PR1-9, B23-Q1, B23-K6) : employé dès ET1 (« heures désigne 2 »), compris par l'usage, jamais défini.
- « Trace le programme » (PR1-7) : montré en ET9 (« Elle trace le programme ligne à ligne »), jamais défini.
- Aucun autre : expression, affectation, affectation composée, type, int, float, reste, DIV, MOD et les noms d'erreurs sont expliqués.

## Liste 3 : passages qui renvoient à autre chose que la fiche

- ET2, Où tu es : « Dans « Types et conversions », tu as appris de quelle sorte est une valeur. »
- ET2, Où tu es : « Le bloc suivant, « Comparer et combiner : comparaisons, opérateurs logiques », comparera ce que tu auras calculé. »
- ET7, Deux petits tickets : « C'est l'écart que tu as vu dans « Types et conversions », tout au bout des décimales. » C'est le seul renvoi qui porte une explication ; la phrase « Un float est rangé au plus près » la reprend en bref.
- ET13, La note de Lina, et la suite : « Le bloc suivant, « Comparer et combiner », compare ces valeurs ».
- ET13, même écran : « À explorer plus tard. Plus tard, tu verras ce que donnent // et % avec un nombre négatif… »

## Liste 4 : passages qui parlent de la fiche au lieu de me parler

- ET5, Onze passagers : « Ce que les voitures ne montrent pas : » : remarque sur la comparaison choisie.
- ET8, Une dépense de plus : « ici, sur un nombre quelconque, x » : remarque sur le choix de l'exemple.
- ET10 et ET14 : « plus bas, dans « Ce qu'on te demande », partie Pratique » et « partie Restitution » : renvois à l'organisation du texte.
- ET15 : « Celles que la page a repérées dans tes réponses y sont déjà cochées » et « met le bloc « À reprendre » » : fonctionnement de la page.
- Aucune étiquette d'auteur du type « Prédiction : », aucun numéro d'étape invisible.

## Compte

- Éléments : 47
- Déductibles : 46
- NON DÉDUCTIBLES : 0
- RECOPIÉS : 0
- HORS CHAMP ASSUMÉ : 1 (B23-T4)
