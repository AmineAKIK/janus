# Rapport de l'apprenant neuf : B25, version 3

## Pratique

PR1-1 : déductible (ET4, « Un retrait oublié » ; ET4, « Une petite de trois ans » ; ET6, « Un bassin à trente-cinq degrés ») : 1 tourne (n'affiche rien) ; 2 refuse (deux-points oublié après else, SyntaxError) ; 3 refuse (bloc sans retrait, IndentationError) ; 4 tourne (Vide, puis Fin) ; 5 refuse (retrait que rien n'ouvre, IndentationError) ; 6 tourne (n'affiche rien, aucune condition vraie et pas de else).
PR1-2 : déductible (ET6, « Le panneau de l'entrée » ; ET7, « Juste sur le seuil ») : 4 nageurs : 12 ; 5 : 25 ; 19 : 25 ; 20 : 40 ; 49 : 40 ; 50 : 60.
PR1-3 : déductible (ET6, ET7, ET8 ; ET9, « Un, deux, ou autre chose » pour le programme 7) : 1 affiche 3 ; 2 affiche 2 ; 3 affiche 8 ; 4 affiche 16 ; 5 affiche Fermé ; 6 affiche Attendre ; 7 affiche 0, car "m" n'est pas égal à "M", majuscules comprises ; 8 affiche Normal.
PR1-4 : déductible (ET4, « Un retrait oublié » ; ET7, « Les habitués du bassin ») : 1 : ligne 4, SyntaxError, rien ne s'affiche ; 2 : ligne 4, IndentationError (bloc attendu), même Bar ne s'affiche pas ; 3 : ligne 2 (testée trop tôt, la ligne 4 n'est jamais atteinte), le programme tourne sans message et affiche Chaud au lieu de Canicule ; 4 : ligne 2, IndentationError (unexpected indent), rien ne s'affiche.
PR1-5 : déductible (ET6, « Du pseudo-code au Python ») : if heures <= 1: / ····prix = 0 / elif heures <= 3: / ····prix = 2 / elif heures <= 8: / ····prix = 6 / else: / ····prix = 15.
PR1-6 : déductible (ET7, « Yanis, dix ans, abonné ») : A étudiant le soir : 12 ; A pas étudiant le soir : 17 ; B étudiant le soir : 15 ; B pas étudiant le soir : 17.
PR1-7 : déductible (ET6, « La borne du dessous ») : Aucun ; arrivé au elif, le poids dépasse déjà 5, l'ajout de Karim ne sert à rien.
PR1-8 : déductible (ET5, « Abonné, oui ou non » ; ET8, « Deux questions, ou une seule ») : if ouvert: ; if not en_panne: ; if adulte and billets > 0: ; if age >= 12 and taille > 130:.
PR1-9 : déductible (ET5, « Un nombre à la place d'une réponse ») : if ecart != 0: 5 - 5 sauté (il vaut 0), -0.5 exécuté, 12 exécuté ; if code != "": "00" exécuté, "" sauté, "non" exécuté ; seul le texte vide compte pour faux.

## Restitution

B25-R1 : déductible (ET6, « Le panneau de l'entrée ») : il affiche Seau ; la ligne (4) n'est même pas testée, car la ligne (2) était vraie et Python saute le reste de la chaîne.
B25-R2 : déductible (ET7, « Yanis, dix ans, abonné ») : 7 ; avec elif à la ligne (6), 12, car la seconde condition n'est plus testée.
B25-R3 : déductible (ET4, « Quatre espaces de différence ») : il affiche Commander ; il faut mettre quatre espaces devant la ligne (4) pour qu'elle entre dans le bloc du if.
B25-R4 : déductible (ET6, « La borne du dessous ») : oui, il affiche Colis ; Python sait déjà que le poids n'est pas plus petit que 2, donc qu'il vaut 2 ou plus.
B25-R5 : déductible (ET7, « Les habitués du bassin ») : il affiche Port réduit ; il faut tester total >= 80 d'abord, puis elif total >= 30.
B25-R6 : déductible (ET8, « Le toboggan » et « À qui est ce sinon ») : les lignes (7) et (8) ; membre est vrai, 9 > 12 est faux donc (5) est sautée et le else de même retrait exécute (7) ; (8) est au bord, elle s'exécute toujours.

## Rappel

B25-Q1 : déductible (ET4, « Une petite de trois ans » et « Ce qui est en retrait ») : la troisième seulement ; les deux premières forment le bloc, sauté.
B25-Q2 : déductible (ET4, « Un retrait oublié ») : seulement une IndentationError ; la ligne (4) n'a pas de retrait alors que le if de la ligne (3) attend un bloc, et Début ne s'affiche pas.
B25-Q3 : déductible (ET6, « Du pseudo-code au Python ») : elif jour == 7:
B25-Q4 : déductible (ET6, « La borne du dessous ») : elif heure < 17:
B25-Q5 : déductible (ET7, « Juste sur le seuil ») : 13, 14 et 15 ; c'est 14 qui montre la faute : la règle l'accepte, note > 14 le refuse.
B25-Q6 : déductible (ET7, « Une seule tranche, deux réductions ») : deux if, car les deux peuvent être vrais ensemble et il faut alors faire les deux ; un elif ferait perdre l'étoile.
B25-Q7 : déductible (ET8, « Deux questions, ou une seule ») : if connecte and essais < 3:
B25-Q8 : déductible (ET5, « Un nombre à la place d'une réponse ») : oui ; "False" est un texte non vide, et seule la chaîne vide compte pour faux.
B25-Q9 : déductible (ET9, « Un, deux, ou autre chose ») : Ouest ; "C" n'est égal ni à "A" ni à "B", case _ prend le reste.
B25-Q10 : déductible (ET6, « Le panneau de l'entrée » et « Un bassin à trente-cinq degrés ») : un au plus, donc zéro ou un ; sans else, il se peut qu'aucun ne s'exécute.

## Tâches différées

B25-C1 : déductible (ET6, « Le panneau de l'entrée ») : Python teste de haut en bas ; 5 > 0 est vrai, il exécute ce bloc et saute tout le reste de la chaîne sans tester vies > 3 ; un seul bloc s'exécute.
B25-C2 : déductible (ET6, « Le panneau de l'entrée » ; ET7, « Yanis, dix ans, abonné ») : avant, 8 > 5 est vrai, le premier bloc s'exécute et le elif n'est pas testé ; après, les deux if sont testés, 8 > 2 est vrai aussi, et les deux blocs s'exécutent.
B25-C3 : déductible (ET4, « Ce qui est en retrait », « Un retrait oublié », « Quatre espaces de différence ») : le retrait dit quelles lignes dépendent de la condition ; s'il manque, Python refuse de démarrer, ou le programme tourne et exécute une ligne au mauvais moment.
B25-C4 : déductible (ET6, « La borne du dessous ») : Python n'arrive au elif que si km < 10 est faux ; un trajet de 3 km est déjà pris par le if, le elif ne reçoit que 10 et plus.
B25-C5 : déductible (ET7, « Les habitués du bassin ») : 300 > 10 est vrai, le premier bloc s'exécute et le second est sauté ; il n'est jamais atteint, et l'essai avec 20 ne pouvait pas le montrer ; il faut tester euros > 100 d'abord.
B25-X1 : déductible (ET6, « Du pseudo-code au Python ») : elif total > 60:
B25-X2 : déductible (ET6, « Du pseudo-code au Python », FAUX devient False ; ET5, « Abonné, oui ou non ») : if not annule:
B25-X3 : déductible (ET6, « Le panneau de l'entrée » ; ET7, « Juste sur le seuil ») : b ; 30 > 30 est faux, 30 > 10 est vrai.
B25-T1 : déductible (ET7, « Une seule tranche, deux réductions » ; ET5, « Enfant ou adulte ») : niveau : if points < 100 puis else, car les deux cas s'excluent ; jetons : un if séparé, sans else, car le parrainage peut s'ajouter à n'importe quel niveau.
B25-T2 : déductible (ET7, « Les habitués du bassin », « avec <, par le plus petit ») : if age < 16: (Junior), elif age < 25: (Jeune), else: (Plein).
B25-T3 : déductible (ET7, « Yanis, dix ans, abonné ») : il affiche Matin puis Après-midi, car la ligne (4) est un if séparé, testé lui aussi, et 9 < 18 est vrai ; remplacer ce if par elif.
B25-T4 : HORS CHAMP ASSUMÉ : je n'ai pas appris la décision écrite sur une seule ligne (a if condition else b) ; je connais if et else, mais il me manque la règle qui dit quelle valeur prix reçoit selon la condition.

## Cartes

B25-K1 : déductible (ET5, « Enfant ou adulte ») : retirer la condition age > 18 et garder else: ; else s'écrit sans condition, il s'exécute quand la condition du if est fausse.
B25-K2 : déductible (ET4, « Ce qui est en retrait » et « Un retrait oublié ») : il refuse de démarrer, IndentationError: unexpected indent, car rien n'ouvre le retrait de huit espaces ; aucune ligne ne s'exécute.
B25-K3 : déductible (ET7, « Yanis, dix ans, abonné ») : trois.
B25-K4 : déductible (ET6, « Le panneau de l'entrée ») : le bloc du deuxième elif, la première des trois conditions vraies ; tout le reste est sauté, else compris.
B25-K5 : déductible (ET5, « Un nombre à la place d'une réponse ») : oui, tout nombre autre que 0 compte pour vrai, même négatif.
B25-K6 : déductible (ET6, « Du pseudo-code au Python ») : aucun retrait ; elle revient au bord, au niveau du if, et c'est ce qui ferme la chaîne.
B25-K7 : déductible (ET8, « À qui est ce sinon ») : au deuxième, celui qui a quatre espaces comme lui.
B25-K8 : déductible (ET6, « La borne du dessous ») : 4 et 5.
B25-K9 : déductible (ET9, « Un, deux, ou autre chose ») : elif mode == "nuit": ; le premier case devient le if, le suivant un elif qui compare avec ==.
B25-K10 : déductible (ET5, « Un nombre à la place d'une réponse » et « Abonné, oui ou non ») : oui ; None, « aucune valeur », compte pour faux, et not renverse.

## Compte

Total : 47
Déductibles : 46
NON DÉDUCTIBLES : 0
RECOPIÉES : 0
HORS CHAMP ASSUMÉ : 1 (B25-T4)

## Liste 1. Non déductibles, puis recopiés

Non déductibles : aucun. Recopiés : aucun.

Vérifications de la manche 3

- PR1-9 n'est pas redevenu recopié : les en-têtes à écrire (ecart, code) et le cas entier sont nouveaux. Seule la valeur "" est aussi dans le tableau de ET5, et elle n'a pas de remplaçante.
- B25-K9 : ne demande plus de joindre deux règles ; ET9 suffit.
- B25-Q2 : la légende du retrait lève le doute sur la ligne (4), sans donner la réponse.
- PR1-2, PR1-3 et B25-K1 : toujours levés, textes inchangés depuis la manche 2.

Hors compte

- Aucun sous-item de PR1-1 à PR1-9 ne reprend tel quel un cas du cours, à part la valeur "" de PR1-9, inévitable.

## Liste 2. Mots employés par les questions et jamais définis

- pseudo-code (B25-X2, B25-K6) : montré ligne à ligne en ET6, jamais défini.
- « chaîne de caractères » : levé, ET6 dit maintenant « qui est un texte ».
- FAUX, None, != et le double sens de « chaîne », signalés en manche 1 : levés.

## Liste 3. Renvois à autre chose que la fiche

- ET2, « Où tu es » : le module et sa troisième partie ; « Comparer et combiner : comparaisons, opérateurs logiques » ; « Ensuite, "Boucles : while et for" fera répéter des lignes ».
- ET13, « La note de Lina, et la suite » : « Ensuite, "Boucles : while et for" » ; « À explorer plus tard », « Plus tard, tu verras ».
- ET10 et ET14 : « plus bas, dans "Ce qu'on te demande" ».

## Liste 4. Passages qui parlent de la fiche

- ET2 et ET10 : le replié « Ce qui sera vérifié ».
- ET10 : « Les exercices, un item à la fois ».
- ET14 : « le cours est masqué jusqu'à ta dernière réponse, comme le reste de la fiche », « corrigées à la fin de la série ».
- ET15 : « les erreurs critiques du bloc », « Celles que la page a repérées », « met le bloc "À reprendre" ».
