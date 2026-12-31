# Rapport de l'apprenant neuf : B22, manche 3 (version 1 corrigée)

Relecture ciblée : écrans et questions modifiés relus dans le texte v3 (B22-Q8, B22-T3, B22-K10, PR1-6, PR1-8, encadrés « Pour lire », ET5 « Le certificat médical », ET9 « Rien, ou une virgule », ET14, ET16) ; les autres réponses sont reprises de la manche 2, leur cours n'ayant pas changé sur le fond.

## Réponses

PR1-1 : déductible (ET4 « L'âge des coureurs », « Le temps de référence », « Le nom du coureur » ; ET5 « Le certificat médical », « Le temps d'arrivée » ; ET7 « Le total des deux clubs », « Le dossard dans la phrase » ; ET8 « Le dossard en texte » ; ET9 « Rien, ou une virgule » ; ET10 « Une demi-minute de plus ») : 27 int ; 61.5 float ; "52.5" str ; True bool ; None NoneType ; 8.0 float (le point suffit) ; "False" str (entre guillemets, comme "True") ; 7 + 0.5 float ; "7" + "0" str ("70") ; "7" + 0 TypeError ; int("7") int ; int("7,5") ValueError (pas la forme d'un entier) ; float("7") float ; 10 - 4 int ; None + 1 TypeError.
PR1-2 : déductible (ET5 « Une sorte par donnée » ; ET10 « Les frais d'inscription ») : 120 dossards int ; 10.5 km float ; numéro de licence 0071234 str (numéro qu'on ne calcule jamais ; en nombre, il perdrait ses zéros de tête) ; puce rendue bool ; passage pas encore atteint None ; nom du club str ; frais 12,50 euros additionnés : int, en centimes entiers (1250).
PR1-3 : déductible (ET8 « Le dossard en texte » ; ET5 « Des dossards en toutes lettres ») : <class 'str'> ; la ligne 2 range "A34", une chaîne, sans erreur puisque str() a converti.
PR1-4 : déductible (ET7 « Le total des deux clubs », « Le dossard dans la phrase » ; ET8 « Le dossard en texte » ; ET10 « Une demi-minute de plus ») : 666 ; 63 ; TypeError ; 341 ; 3.5.
PR1-5 : déductible (ET9 « 34 ans », « Rien, ou une virgule », « Le classement de la course » ; ET10 « Les frais d'inscription » ; ET11 « La phrase du dossard ») : ValueError ; 3 ; ValueError ; 0.30000000000000004 ; Temps : {t} (sans le f, les accolades et le nom sont recopiés tels quels).
PR1-6 : déductible (ET6 « Lina demande le nom », « L'âge tapé au clavier » ; ET8 « Le dossard en texte » ; ET11 « La phrase du dossard » ; ET12 « La table, avec les types ») : (1) nom "Mehdi" str ; (2) age 41 int ; (3) temps 50.5 float ; (4) rien rangé (tiret), affiche Mehdi, 41 ans, 50.5 minutes ; (5) rien rangé (tiret), affiche 42.
PR1-7 : déductible (ET8 « Le dossard en texte », « Les deux clubs, réparés » ; ET10 « Une demi-minute de plus ») : A : (1) age = int(input("Âge : ")) ; B : (3) print(int(a) + int(b)) ; C : (1) km = float(input("Km : ")).
PR1-8 : déductible (ET11 « Trois façons d'écrire la phrase » ; encadré « Pour lire » de la question) : print(f"{nom} ({age} ans)") ; la première met des espaces autour des virgules (Camille ( 29 ans)), la deuxième est une TypeError (chaîne + int).
PR1-9 : déductible (ET6 « L'âge tapé au clavier » ; ET7 « Le total des deux clubs » ; ET8 « Le dossard en texte » ; ET11 « La phrase du dossard ») : 66 ; 12 ; 2.52.5 (p est la chaîne "2.5", une chaîne * un entier la répète) ; 45 ; D13.
PR1-10 : déductible (ET7 « Le dossard dans la phrase » ; ET8 « Le dossard en texte » ; ET9 « 34 ans », « Deux messages ») : 34 ; ValueError ; TypeError ; 3.5 ; ValueError ; Âge : 34.
B22-R1 : déductible (ET6 « L'âge tapé au clavier » ; ET7 « Le dossard dans la phrase ») : une TypeError à la ligne 2, pas 41 : input() rend la chaîne "40", et + entre une chaîne et un int n'existe pas ; Python ne convertit jamais seul une chaîne en nombre.
B22-R2 : déductible (ET7 « Le total des deux clubs » ; ET8 « Le dossard en texte », Pour lire) : 22 22 ; "2" est un texte : + colle les deux chaînes ("22"), * répète la chaîne deux fois ("22") ; print met une espace entre les deux.
B22-R3 : déductible (ET9 « 34 ans ») : une ValueError à la ligne 1 (invalid literal for int() … 'douze'), Merci ne s'affiche pas ; il ne peut pas retaper : int() ne redemande rien, le programme s'arrête.
B22-R4 : déductible (ET5 « Des dossards en toutes lettres ») : <class 'str'> ; le type appartient à la valeur : cle prend le type de la valeur rangée à sa dernière affectation, "sept".
B22-R5 : déductible (ET10 « Les frais d'inscription ») : les floats sont des valeurs approchées : dans la machine, tout est rangé en 0 et en 1, et un nombre à virgule comme 1,1 peut ne pas tomber juste en binaire ; Python garde la valeur la plus proche, et l'écart se voit après l'addition ; pour de l'argent, on compte en centimes entiers : 110 + 220 = 330 centimes, exactement.
B22-R6 : déductible (ET7 « Le total des deux clubs » ; ET9 « 34 ans ») : 33 (a est la chaîne "3", b l'entier 2, une chaîne * un entier la répète) ; avec deux, une ValueError à la ligne 2, et la ligne 3 ne s'exécute pas.
B22-Q1 : déductible (ET4 « L'âge des coureurs », « Le temps de référence ») : <class 'int'> puis <class 'float'> (le point suffit).
B22-Q2 : déductible (ET5 « Le temps d'arrivée », « Une sorte par donnée ») : écrire passage = None : la valeur n'existe pas encore ; 0 dirait un passage en zéro minute, ce qui est faux.
B22-Q3 : déductible (ET5 « Le certificat médical ») : Python s'arrête sur une NameError (sans majuscule, true est pris pour un nom que rien n'a défini) ; il faut écrire paye = True, avec une majuscule et sans guillemets.
B22-Q4 : déductible (ET5 « Une sorte par donnée ») : str, "00815" : c'est un numéro qu'on ne calcule jamais, et en nombre il perdrait ses zéros de tête (à la différence du dossard, distribué en comptant, sans zéro de tête).
B22-Q5 : déductible (ET6 « Lina demande le nom ») : il affiche Ville : , attend que l'utilisateur tape une ligne et valide par Entrée, puis rend ce qui a été tapé, sans le message, toujours en chaîne.
B22-Q6 : déductible (ET9 « Le classement de la course ») : 9 (la partie décimale est coupée, sans arrondir).
B22-Q7 : déductible (ET10 « Une demi-minute de plus ») : 3.0.
B22-Q8 : déductible (ET7 « Le dossard dans la phrase » ; ET11 « La phrase du dossard », « Trois façons d'écrire la phrase ») : Dossard 8 (print accepte l'int et met une espace entre les deux valeurs), puis Dossard8 (la f-string remplace {dossard} par 8 et ne met les espaces que là où on les écrit, ici aucune).
B22-Q9 : déductible (ET9 « Deux messages ») : "Âge : " + 30 donne une TypeError, int("trente") une ValueError ; ce qui en décide : pour la TypeError, l'opération n'existe pas pour ces types, quel que soit le contenu ; pour la ValueError, l'opération existe pour ce type (une chaîne convertie en nombre), mais ce contenu-là ne se lit pas comme un entier.
B22-C1 : déductible (ET6 « L'âge tapé au clavier » ; ET8 « Le dossard en texte ») : input() rend toujours une chaîne, ici "25", deux caractères ; pour calculer, il faut convertir : n = int(input(...)).
B22-C2 : déductible (ET7 « Le total des deux clubs ») : "10" et "5" sont des chaînes (entre guillemets) ; + entre deux chaînes les colle bout à bout : c'est la concaténation ; pour 15, il faut int("10") + int("5").
B22-C3 : déductible (ET9 « 34 ans », « Rien, ou une virgule ») : faux : "3O" contient une lettre, il n'a pas la forme d'un entier ; int() s'arrête sur une ValueError (… '3O'), et le programme avec ; int() ne vérifie pas et ne redemande rien.
B22-C4 : déductible (ET5 « Des dossards en toutes lettres » ; ET4 « Le temps de référence ») : <class 'float'> ; le type appartient à la valeur, pas à la variable : code prend le type de la valeur rangée à sa dernière affectation, 7.5 ; Python a bien des types, il ne demande pas de les écrire, et une variable change de type à la réaffectation sans message : c'est le typage dynamique.
B22-C5 : déductible (ET10 « Les frais d'inscription ») : les floats sont des valeurs approchées : 0,6 et 0,3 ne tombent pas juste en binaire, Python garde les valeurs les plus proches, et l'écart se voit après l'addition ; les euros se comptent en centimes entiers : 60 + 30 = 90.
B22-X1 : déductible (ET7 « Le total des deux clubs ») : 444.
B22-X2 : déductible (ET8 « Le dossard en texte ») : 10.
B22-X3 : déductible (ET8 « Le dossard en texte », « LIRE age ») : prix = int(input("Prix : ")).
B22-T1 : déductible (ET5 « Une sorte par donnée » ; ET8 « LIRE age ») : (a) int(), ce qui se compte ; (b) float(), ce qui se mesure, écrit avec un point ; ce qui décide : la sorte de donnée.
B22-T2 : déductible (ET9 « 34 ans », « Le classement de la course ») : int("7.5") s'arrête sur une ValueError à cette ligne ; je change en age = float(input("Âge : ")).
B22-T3 : HORS CHAMP ASSUMÉ : "False", entre guillemets, est une chaîne de cinq caractères, pas le booléen False (ET5 « Le certificat médical », pour "True") ; de la ligne (2), je peux seulement dire qu'elle affiche ce que paye désigne ; ce que bool() fait d'une chaîne, donc si c'est True ou False, le texte ne l'enseigne pas (bool() est « à explorer plus tard », ET16) : je ne peux pas le dire sans le lancer.
B22-T4 : déductible (ET6 « L'âge tapé au clavier » ; ET7 « Le dossard dans la phrase » ; ET8 « Le dossard en texte ») : la ligne 1, en prix = int(input("Prix : ")) : prix est alors l'entier 15 et la ligne 3 affiche 17.
B22-K1 : déductible (ET4 « Le nom du coureur ») : <class 'str'>.
B22-K2 : déductible (ET7 « Le total des deux clubs ») : abcd.
B22-K3 : déductible (ET7 « Le total des deux clubs ») : hahaha.
B22-K4 : déductible (ET9 « 34 ans », « Rien, ou une virgule ») : une ValueError.
B22-K5 : déductible (ET9 « Le classement de la course ») : 5.
B22-K6 : déductible (ET10 « Une demi-minute de plus ») : float (4.5).
B22-K7 : déductible (ET6 « L'âge tapé au clavier ») : str ("7").
B22-K8 : déductible (ET4 « Le temps de référence ») : pas un nombre : deux valeurs, 4 puis 25 ; print(v) montrerait (4, 25).
B22-K9 : déductible (ET5 « Le temps d'arrivée ») : une TypeError à la ligne 2 : l'addition n'existe pas entre None (NoneType) et un int.
B22-K10 : déductible (ET10 « Les frais d'inscription ») : en centimes entiers : 20 + 40 = 60 centimes, exactement (en float, la somme serait approchée).

## 1. Éléments non déductibles, puis recopiés

Non déductibles : aucun.

Recopiés : aucun. B22-K10, refait sur 0.2 et 0.4, ne reprend pas un exemple du cours. Les cinq de la manche 1 restent levés :

- B22-R5 : nouveau cas 1.1 + 2.2, à expliquer par la règle générale (valeurs approchées).
- B22-Q4 : nouvelle donnée, la puce 00815, à classer par la règle des numéros qu'on ne calcule pas.
- B22-C3 : nouvelle saisie, 3O, que la liste des cas ne montre pas.
- B22-C4 : nouveau cas à prédire (7 puis 7.5, réponse float).
- B22-C5 : nouveau cas 0.6 + 0.3.

Reste à signaler : dans PR1-5, la ligne print(0.1 + 0.2) est l'exemple même d'ET10 « Les frais d'inscription », avec sa sortie : cette ligne-là vérifie la lecture, pas la règle (l'item reste classé déductible pour ses autres lignes).

## 2. Mots ou notions employés par les questions et jamais définis

- « tracer », « trace » (PR1-6) : la table des variables est montrée en ET12, mais le geste est renvoyé à « Variables et affectation ».
- « puce de chronométrage » (PR1-2, B22-Q4) : vocabulaire du domaine, sans effet sur la réponse.
- Ce que fait bool() d'une chaîne (B22-T3) : la question le dit elle-même.

## 3. Passages qui renvoient à autre chose que la fiche

- ET2 « Où tu es » : le module « Introduction à la programmation », sa partie « Les données et les calculs », le bloc « Variables et affectation », le bloc suivant « Calculer : opérateurs arithmétiques et priorités ».
- ET8 « LIRE age » : « la convention du module » pour le pseudo-code.
- ET9 « 34 ans » : « Rattraper cette erreur pour redemander s'apprendra plus tard dans le module. »
- ET10 « Les frais d'inscription » : « comme dans « L'information en bits » » ; « Arrondir … se verra dans « Calculer : opérateurs arithmétiques et priorités » ».
- ET12 « La table, avec les types » et « Le bloc de tests » : « comme dans « Variables et affectation » » (deux fois).
- ET5 « Des dossards en toutes lettres » : Java et C, typage statique.
- ET5 « Le certificat médical » : « NameError, vu dans « Python sur son poste » » (nouveau renvoi).
- ET13 et ET17 : « plus bas, dans « Ce qu'on te demande » ».
- ET16 « La suite » et « À explorer plus tard » : bloc suivant, Decimal, la norme des floats, bool(), Java.

## 4. Passages qui parlent de la fiche au lieu de me parler

- ET5, ET7, ET9 : « [seulement si l'essai p2 est faux] … [la réponse à l'essai p2] », de même p1 et p3 : les numéros p1, p2, p3 ne paraissent nulle part sur les essais.
- ET2 et ET13 : « Replié sous « Ce qui sera vérifié » : ».
- Titre : « (version 1) » ; en-tête « Ce que la fiche enseigne ».
- Étiquettes « Pour lire : » (ET3, ET7, ET8, ET10, ET15, ET16, et dans les questions).
- ET16 « Les ravitaillements d'Inès » : « Boîte donnée », « Flèche à écrire, sous la question », « Boîte donnée (à compléter : … ) ».
- ET14 : « Tu es ici : » en tête de chaque étape (« les lignes 6 et 7 » est corrigé).
- ET13 : « partie Pratique » ; ET17 : « partie Restitution ».

## Compte

- Total : 47
- Déductible : 46
- NON DÉDUCTIBLE : 0
- RECOPIÉE : 0
- HORS CHAMP ASSUMÉ : 1 (B22-T3)
