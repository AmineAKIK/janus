# Rapport de l'apprenant neuf : B24, version 2

## Réponses

PR1-1 : déductible (ET4, « Une question, une réponse » et « Trois places ») : arithmétiques : km + 12, total % 7 ; booléennes : km == 12, age != 30, km >= 12 ; affectations : libre = places > 0, km = 12, moitie = total / 2.
PR1-2 : déductible (ET5, « Karim sur la liste » et « Un âge tapé au clavier » ; ET4, tableau des six opérateurs de comparaison) : 5 == 5.0 True ; 5 == "5" False ; "Lina" == "lina" False ; 5 < "5" TypeError ; 8 != 8 False ; 6 <= 6 True ; "12" != 12 True (jamais égaux, donc différents) ; "7" == "7" True.
PR1-3 : déductible (ET8, « La place de Camille », « Ce que not renverse », « Montrer, ou changer l'ordre ») : dimanche or (ferie and ete) ; (not pluie) and vent ; (km > 5) and pause ; (age + 1) >= 18.
PR1-4 : déductible (ET8, tableau des rangs ; ET7, table de and et or) : True ; True ; False ; True ; True ; False ; False ; False ; True ; True.
PR1-5 : déductible (ET6, « Les mots de la règle » ; ET7, « Le parking un ou deux » et « Entre dix-huit et vingt-six ans ») : age >= 12 : 11 False, 12 True, 13 True ; poids > 20 : 19 False, 20 False, 21 True ; 8 <= heure < 11 : 7 False, 8 True, 10 True, 11 False ; jour == 6 or jour == 7 : 5 False, 7 True, 8 False.
PR1-6 : déductible (ET7, « Entre dix-huit et vingt-six ans ») : 5 <= poids < 20 ; 0 < reste and reste <= 9 ; 6 <= heure <= 22, car quand le nom change de côté, le signe se retourne (règle maintenant écrite) ; 10 < age and age < 16.
PR1-7 : déductible (ET4, « Des signes de travers » ; ET7, « Le parking un ou deux ») : gratuit = age == 6, aucun message (age et gratuit désignent 6) ; poids >= 15, SyntaxError ; rang > 3 and rang < 8, SyntaxError ; porte == 4 or porte == 9, aucun message.
PR1-8 : déductible (ET9, les trois écrans) : age < 16 or not a_casque : True, True, True, False ; not verglas and places != 0 : False, True, False, False ; poids > 25 : False, False, True.
PR1-9 : déductible (ET4, tableau pseudo-code et « Des signes de travers » ; ET7, « Et, ou, non » et « La plaque et le jour » ; rappel de l'énoncé) : pair = numero % 2 == 0 ; autorise = age >= 21 and not suspendu ; absent = not (inscrit or invite), NON renverse toute la parenthèse ; ferme = heure == 20.
B24-R1 : déductible (ET4, « Trois places ») : il affiche 20 ; la ligne 2 compare 20 à 5, obtient False et le jette ; il fallait stock = 5.
B24-R2 : déductible (ET5, « Un âge tapé au clavier ») : False ; input rend une chaîne, "2468", et un texte n'est jamais égal à un nombre ; aucun message.
B24-R3 : déductible (ET8, « Ce que not renverse » et « Un siège pour Hugo ») : False or True and not True ; puis False or True and False ; puis False or False ; puis False.
B24-R4 : déductible (ET6, « Les mots de la règle » et « Dix-sept, dix-huit, dix-neuf ») : age >= 65 ; à 65 True, à 64 False, à 66 True.
B24-R5 : déductible (ET9, « Le contraire d'un et ») : not porte_fermee or not code_bon ; porte fermée et code mauvais : False or True, donc True.
B24-R6 : déductible (ET8, « Un siège pour Hugo ») : 12 * 2 >= 24 and not False ; 24 >= 24 and not False ; True and not False ; True and True ; True.
B24-Q1 : déductible (ET4, « Une question, une réponse ») : solde > 30 est l'expression booléenne, solde = 30 est l'affectation.
B24-Q2 : déductible (ET4, « Des signes de travers ») : SyntaxError, le = s'écrit en second ; il faut quantite != 5.
B24-Q3 : déductible (ET6, « Les mots de la règle » ; ET9, « Le contraire d'un seuil ») : taille >= 120 ; à 120, True.
B24-Q4 : déductible (ET5, « Karim sur la liste ») : 6.50 == 6.5 vaut True, même nombre ; "6.50" == "6.5" vaut False, les caractères diffèrent.
B24-Q5 : déductible (ET5, « Un âge tapé au clavier ») : Python s'arrête sur une TypeError, car note est un texte ; note = int(input("Note : ")).
B24-Q6 : déductible (ET7, « Et, ou, non » ; ET8, tableau des rangs) : True, puis False.
B24-Q7 : déductible (ET7, « Le parking un ou deux ») : SyntaxError, car <= 22 n'a rien à sa gauche ; degres >= 18 and degres <= 22, ou 18 <= degres <= 22.
B24-Q8 : déductible (ET7, « Entre dix-huit et vingt-six ans ») : 0 < note <= 20 ; à 0 False, à 20 True.
B24-Q9 : déductible (ET7, « La plaque et le jour » ; ET4, tableau pseudo-code ; signes rappelés dans la question) : gagne = numero % 5 == 0 ; pour 35, le reste est 0, donc True.
B24-Q10 : déductible (ET9, « Le contraire d'un seuil ») : vitesse >= 90 ; à 90, la règle vaut False et son contraire True.
B24-C1 : déductible (ET4, « Des signes de travers ») : le second = range au lieu de comparer : 100 va sous gagne et sous points, pour chaque joueur ; points est un nom, donc la ligne est permise et Python ne dit rien : erreur de logique ; il fallait gagne = points == 100.
B24-C2 : déductible (ET5, « Un âge tapé au clavier ») : avec ==, un nombre et un texte ne sont jamais égaux, Python répond False sans message ; c'est avec <, <=, > ou >= qu'il s'arrête sur une TypeError.
B24-C3 : déductible (ET8, « Montrer, ou changer l'ordre » ; ET13, « Le tour de Sofia ») : and passe avant or, Python lit etudiant or (retraite and a_justificatif) ; etudiant vaut True, cela suffit ; il faut (etudiant or retraite) and a_justificatif.
B24-C4 : déductible (ET6, « Dix-sept, dix-huit, dix-neuf ») : « à partir de 50 » accepte 50, donc total >= 50 ; > refuse le seuil ; l'essai de 50, avec 49 et 51, montrait la faute.
B24-C5 : déductible (ET9, « Le contraire d'un et ») : not a_billet vaut False pour lui, donc le and vaut False et il n'est pas refusé ; il suffit qu'une chose manque : not a_billet or not majeur.
B24-X1 : déductible (ET8, « Ce que not renverse ») : True (not True or True, puis False or True).
B24-X2 : déductible (ET9, « Le contraire d'un seuil ») : temps > 45.
B24-X3 : déductible (ET7, « Entre dix-huit et vingt-six ans ») : False, car 3 < 3 and 3 <= 8 donne False and True.
B24-T1 : déductible (ET6, « Les mots de la règle » ; ET7, « Et, ou, non ») : age < 5 or age > 70 ; un seul des deux côtés suffit, et aucun âge n'est des deux côtés à la fois, and refuserait tout le monde.
B24-T2 : déductible (ET7, « Entre dix-huit et vingt-six ans » ; ET6, « Dix-sept, dix-huit, dix-neuf ») : 10 < nb <= 30 ; j'essaie 9 False, 10 False, 11 True, 29 True, 30 True, 31 False.
B24-T3 : déductible (ET7, « Le parking un ou deux ») : le côté droit de or est "dimanche" tout seul, pas une comparaison ; print(jour == "samedi" or jour == "dimanche"), qui affiche False le lundi.
B24-T4 : HORS CHAMP ASSUMÉ : il me manque la règle qui range deux chaînes l'une par rapport à l'autre ; le texte l'annonce pour plus tard (ET13, « À explorer plus tard ») ; je sais seulement que ce sont deux textes, pas deux nombres.
B24-K1 : déductible (ET5, « Karim sur la liste » ; ET4, tableau des comparaisons) : False, car 15 et 15.0 sont le même nombre.
B24-K2 : déductible (ET6, « Les mots de la règle ») : vitesse <= 120.
B24-K3 : déductible (ET9, « Le contraire d'un seuil ») : reste != 0.
B24-K4 : déductible (ET9, « Le contraire d'un ou ») : not froid and not nuit.
B24-K5 : déductible (ET8, « Un siège pour Hugo » ; ET7, « Et, ou, non ») : False.
B24-K6 : déductible (ET5, « Un âge tapé au clavier ») : une TypeError.
B24-K7 : déductible (ET4, « Une question, une réponse ») : False.
B24-K8 : déductible (ET8, « La place de Camille ») : True (False or True).
B24-K9 : déductible (ET7, « La plaque et le jour ») : n % 10 == 0.
B24-K10 : déductible (ET7, « La plaque et le jour » ; ET8, parenthèses d'abord) : False, car True == False.

## Liste 1 : non déductibles, puis recopiés

- Non déductibles : aucun.
- Recopiés : aucun. Le sous-item recopié de PR1-9 est levé : `ferme ← heure = 20` ne reprend aucune ligne du cours.
- Le point fragile de PR1-6 est levé : ET7, « Entre dix-huit et vingt-six ans », écrit maintenant que le signe se retourne quand le nom change de côté.

## Liste 2 : mots employés par les questions et jamais définis

- « pseudo-code » (PR1-9, B24-Q9) : ses signes sont traduits, le mot n'est pas expliqué.
- « SyntaxError » et « TypeError » (réponses de PR1-2, PR1-7, Q2, Q5, Q7, K6) : montrées avec leurs causes, jamais définies comme sortes d'erreurs.

## Liste 3 : renvois hors de la fiche

- ET2, « Où tu es » : « Dans "Calculer : opérateurs arithmétiques et priorités", une ligne se réduisait à un nombre » ; « Le bloc suivant, "Conditions : if, elif, else" ».
- ET8, « La place de Camille » : un ordre « qui prolonge celui des calculs » (bloc précédent).
- ET13, « La note de Lina, et la suite » : « Le bloc suivant, "Conditions : if, elif, else" » ; « À explorer plus tard : Plus tard, tu verras pourquoi… ».

## Liste 4 : passages qui parlent de la fiche

- ET2 et ET10 : « Ce qui sera vérifié ».
- ET14 : « Dès que tu commences, le cours est masqué jusqu'à ta dernière réponse, comme le reste de la fiche. »
- ET15 : « les erreurs critiques du bloc. Celles que la page a repérées dans tes réponses y sont déjà cochées ».
- Aucune étiquette d'auteur ni numéro d'étape invisible relevés dans le texte adressé à l'apprenant.

## Compte

- Éléments : 47
- Déductibles : 46
- NON DÉDUCTIBLES : 0
- RECOPIÉES : 0
- HORS CHAMP ASSUMÉ : 1 (B24-T4)
