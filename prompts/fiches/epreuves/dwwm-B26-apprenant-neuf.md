# B26, version 1, manche 3 : rapport de l'apprenant neuf

## Réponses

PR1-1 : déductible (ET7, « Les maillots 5, 6 et 7 », « Cinq par cinq », « De six à quatre ») : range(5) : 0 1 2 3 4 ; range(2, 6) : 2 3 4 5 ; range(1, 10, 3) : 1 4 7 ; range(10, 0, -2) : 10 8 6 4 2 ; range(5, 2) : aucun ; range(1, 6, 2) : 1 3 5
PR1-2 : déductible (ET4, « Dix serviettes, quatre par plateau » ; ET8, « Trois buts ce soir » ; ET7, « Cinq par cinq ») : programme 1 : 3 2 1, n vaut 0 ; programme 2 : 2 -1, x vaut -1 ; programme 3 : 1 2 3 4 fin 4, i vaut 4 ; programme 4 : 10 7 4 1, i vaut 1
PR1-3 : déductible (ET4, « Déjà plein » et « Des canettes au frais » ; ET6, « Trois tickets » ; ET7, « Cinq par cinq », qui dit d'écrire la suite et de compter ses nombres) : programme 1 : 0 ; programme 2 : 3 ; programme 3 : 7 ; programme 4 : 2
PR1-4 : déductible (ET9, « Deux commandes pour Lina » et « Cinq minutes avant la reprise ») : 5 équipes : for ; sandwichs jusqu'au stock vide : while ; minutes de 15 à 1 : for ; redemander le prénom : while ; 4 matchs prévus : for
PR1-5 : déductible (ET5, « Quatre bonbons, pas un de moins ») : programme 1 : stock -= 1 ; programme 2 : aucune ; programme 3 : recette += 5
PR1-6 : déductible (ET7, « De 1 à 6, le 6 compris » ; ET6, « Pour chaque numéro » ; ET4, « Les chaises par piles » pour « au bord ») : for i in range(1, 11): puis ····print("Tour", i) puis print("Terminé") sans retrait
PR1-7 : déductible (ET8, « Trois buts ce soir ») : une fois, la ligne 5 est revenue au niveau du while
B26-R1 : déductible (ET7, « De 1 à 6, le 6 compris ») : le dernier jour affiché est 29, car la borne n'est jamais fournie ; il faut écrire for jour in range(1, 31):
B26-R2 : déductible (ET5, « Quatre bonbons, pas un de moins » et « Un terminal qui ne s'arrête plus ») : il affiche « Essai » sans fin, car points reste à 0 ; j'ajoute points += 1 à la fin du bloc, en retrait, et il y a trois tours
B26-R3 : déductible (ET4, « Dix serviettes, quatre par plateau » et « Le gros lot de la tombola ») : il affiche 5 puis 1 ; Python teste la condition trois fois : 9 > 1 vrai, 5 > 1 vrai, puis 1 > 1 faux, le dernier test, qui n'ouvre pas de tour
B26-R4 : déductible (ET6, « Trois tickets » ; ET8, « Trois buts ce soir ») : Service 0, Service 1, puis Ménage une seule fois
B26-R5 : déductible (ET9, « Deux commandes pour Lina » et « Cinq minutes avant la reprise ») : for convient : il y a 12 étages, donc 12 tours, et on le sait avant le premier ; finir tout en haut n'oblige pas à un while ; par exemple for etage in range(1, 13):
B26-R6 : déductible (ET4, « Le gros lot de la tombola » ; ET5, « Quatre bonbons, pas un de moins ») : 3 tours ; poids change, 40, 30, puis 20, et 20 > 20 vaut False ; le programme affiche 20
B26-Q1 : déductible (ET4, « Déjà plein ») : 12, car 12 < 12 est faux et la boucle fait zéro tour
B26-Q2 : déductible (ET7, « Cinq par cinq ») : 4, 8, 12
B26-Q3 : déductible (ET7, « Les maillots 5, 6 et 7 ») : 7 tours (37 - 30) ; z reçoit 36 au dernier
B26-Q4 : déductible (ET7, « De 1 à 6, le 6 compris ») : for n in range(2, 10):
B26-Q5 : déductible (ET5, « Un terminal qui ne s'arrête plus ») : quelqu'un a fait Ctrl+C dans le terminal ; ce n'est pas la boucle qui s'est finie d'elle-même
B26-Q6 : déductible (ET5, « Quatre bonbons, pas un de moins ») : elle ne finit jamais, une infinité de tours : age reste à 10 et 10 < 18 vaut toujours True
B26-Q7 : déductible (ET5, « Quatre bonbons, pas un de moins ») : non, n descend, reste plus petit que 9, et la condition reste vraie ; la ligne va dans le mauvais sens
B26-Q8 : déductible (ET8, « Trois buts ce soir » ; ET7, « Cinq par cinq ») : 40, le dernier nombre fourni ; 50 est la borne
B26-Q9 : déductible (ET9, « Deux commandes pour Lina ») : while, car on ne sait pas d'avance combien de cartes il faudra
B26-Q10 : déductible (ET4, « Les chaises par piles » ; ET9, « Cinq minutes avant la reprise » pour >=) : while eau >= 5:
B26-C1 : déductible (ET6, « Trois tickets » ; ET7, « De 1 à 6, le 6 compris ») : il obtient 0 à 9 : dix numéros, mais le départ non écrit vaut 0 et la borne 10 n'est pas fournie ; il faut range(1, 11)
B26-C2 : déductible (ET6, « Qui fait avancer i » ; ET5, « Quatre bonbons, pas un de moins ») : le programme affiche 0 sans fin ; avec for Python faisait avancer t, avec while il faut écrire t += 1 dans le bloc ; en attendant, Ctrl+C
B26-C3 : déductible (ET4, « Dix serviettes, quatre par plateau ») : 20 > 0 est vrai, le tour commence ; essence passe à -10, puis « On roule » s'affiche quand même, une fois ; le test suivant, à l'en-tête, est faux et la boucle finit
B26-C4 : déductible (ET8, « Trois buts ce soir ») : il verra « Envoyé » une seule fois, après les 8 tours, car la ligne est au niveau du for, hors du bloc ; pour 8 fois, il faut la mettre en retrait
B26-C5 : déductible (ET9, « Cinq minutes avant la reprise » ; ET7, « De six à quatre ») : for descend avec un pas négatif : for n in range(8, 1, -1): puis ····print(n) ; le nombre de tours, 7, est connu d'avance
B26-X1 : déductible (ET7, « De 1 à 6, le 6 compris ») : for n in range(1, 26):
B26-X2 : déductible (ET4, « Le gros lot de la tombola ») : 4 16
B26-X3 : déductible (ET7, « Cinq par cinq ») : 3 tours : j'écris la suite, 21, 15, 9, et je compte ; 3 est la borne
B26-T1 : déductible (ET9, « Deux commandes pour Lina ») : le dé : while, on ne sait pas combien de lancers ; les lampes : for, cinq tours connus d'avance
B26-T2 : déductible (ET4, « Des canettes au frais » et « Le gros lot de la tombola ») : la ligne 2, qui devient while jetons > 10: ; la boucle s'arrête quand jetons désigne 10
B26-T3 : déductible (ET8, « Trois buts ce soir ») : la ligne 3 est en retrait, donc dans le bloc, et s'exécute à chaque tour ; il faut la ramener au niveau du for
B26-T4 : HORS CHAMP ASSUMÉ : je sais que for donne à lettre chaque valeur d'une suite et fait un tour par valeur ; je ne sais pas quelle suite un texte comme "match" fournit, la fiche ne montre for qu'avec range
B26-K1 : déductible (ET6, « Trois tickets ») : 0, puis 99
B26-K2 : déductible (ET7, « De six à quatre ») : 0 tour, le départ est égal à la borne
B26-K3 : déductible (ET5, « Un terminal qui ne s'arrête plus ») : non, une boucle infinie a une condition qui ne devient jamais fausse ; celle-ci s'arrête d'elle-même, elle est seulement longue
B26-K4 : déductible (ET5, « Quatre bonbons, pas un de moins » ; ET4, « Dix serviettes, quatre par plateau ») : non, x vaut 3, 1, -1, -3 et ne vaut jamais 0 au moment du test : la condition reste vraie, la boucle est infinie
B26-K5 : déductible (ET6, « Qui fait avancer i ») : 1, Python donne le nombre suivant de range quoi que le bloc ait fait de j
B26-K6 : déductible (ET7, « De six à quatre » et « Cinq par cinq ») : range(6, 2, -1)
B26-K7 : déductible (ET6, « Pour chaque numéro » ; ET4, « Les chaises par piles ») : entre la troisième ligne en retrait et la ligne sans retrait
B26-K8 : déductible (ET4, « Déjà plein ») : 0 tour, 23 < 22 est faux dès le premier test
B26-K9 : déductible (ET8, « Trois buts ce soir » ; ET7, « Cinq par cinq ») : 6, le dernier fourni (12, 9, 6) ; 3 est la borne
B26-K10 : déductible (ET9, « Deux commandes pour Lina ») : for ; « 22 matchs » dit le nombre de tours avant de commencer

## Liste 1 : non déductibles, puis recopiés

- Aucun élément non déductible.
- Aucun élément recopié. La limite de B26-R3 est levée : il faut maintenant compter les tests, dernier test compris, sur un cas nouveau.
- Limites, comptées déductibles : B26-Q5 prend à l'envers la phrase sur KeyboardInterrupt. B26-K10 reprend la forme de « Une étiquette par joueur, ils sont 11 ».

## Liste 2 : mots ou notions employés par les questions et jamais définis

- `<` et `>` : lus en mots dans les phrases (ET1, ET4), sans ligne « Pour lire ».
- True, False, « condition », « variable » : supposés connus. Aucune réponse n'en est bloquée.
- « au bord » est maintenant défini (ET4, « Les chaises par piles »), et `!=` dans la question qui l'emploie.

## Liste 3 : renvois hors de la fiche

- ET2, « Où tu es » : « Dans « Conditions : if, elif, else »… » et « Ensuite, « Boucles : accumuler, sortir, imbriquer »… ».
- ET13, « La suite » : « Ensuite, « Boucles : accumuler, sortir, imbriquer »… ».
- ET13, « À explorer plus tard » : « Plus tard, tu verras qu'une boucle peut avoir, elle aussi, un else ».
- ET10 et ET14 : « plus bas, dans « Ce qu'on te demande » » (sans doute ajouté par l'extraction).

## Liste 4 : passages qui parlent de la fiche

- ET2 et ET10 : le repli « Ce qui sera vérifié », même paragraphe deux fois.
- ET14 : « le cours est masqué jusqu'à ta dernière réponse, comme le reste de la fiche ».
- ET15 : « les erreurs critiques du bloc », « Celles que la page a repérées… », « met le bloc « À reprendre » » : « bloc » y désigne la leçon, alors que le cours l'a défini comme les lignes en retrait.

## Hors compte : reprises d'un cas du cours dans la pratique

- Aucun sous-item de PR1 ne reprend tel quel un cas du cours (mêmes nombres, même programme).
- Les plus proches : PR1-4, le stock vide, la mi-temps de 15 à 1 et le prénom redemandé (voisins des exemples d'ET9) ; PR1-1, range(5) (ET15 dit que son départ vaut 0) ; PR1-2, programme 3, range(1, 5) (en-tête donné en ET13, autre bloc).
- PR1-4 : la demande de raison, montrée à l'écran après une réponse juste, n'est pas dans ce texte ; elle n'est pas éprouvée ici.

## Hors compte : autres remarques

- ET11, « La cagnotte » : la boucle demandée n'est plus écrite avant l'atelier ; ET4 montre un autre cas (de 8 en 8, sous 50). La reprise signalée aux manches 1 et 2 est levée.

## Compte

- Éléments : 45
- Déductibles : 44
- Non déductibles : 0
- Recopiés : 0
- Hors champ assumé : 1 (B26-T4)
