# Rapport de l'apprenant neuf, B21 version 3 (manche 3 ciblée)

Éléments modifiés relus et reclassés : PR1-1 à PR1-5, B21-R2, B21-R6, B21-T3, B21-Q1, et les écrans changés qu'ils citent (ET6 « Melons et fraises » et « Les étals, cette fois », ET7 « x et y »). Les autres éléments reprennent tels quels le classement de la manche 2.

PR1-1 : déductible (ET7, La table de la caisse) : (1) stock 20, recette - ; (2) 20, 0 ; (3) 19, 0 ; (4) 19, 7 ; (5) 18, 7 ; (6) 18, 14 ; (7) affiche 18 14.
PR1-2 : déductible (ET6, Le stock avant la livraison ; ET7, La table de la caisse) : (1) stock 40, stock_matin - ; (2) 40, 40 ; (3) 37, 40 ; (4) 32, 40 ; (5) affiche 40 32 (stock_matin est une copie, les ventes ne changent que stock).
PR1-3 : déductible (ET6, Melons et fraises et Les étals, cette fois) : (1) gauche salades, droite - ; (2) salades, tomates ; (3) tomates, tomates ; (4) tomates, tomates ; (5) affiche tomates tomates, séparés par une espace (la ligne 3 remplace salades ; la première ligne efface ce dont la seconde aurait besoin, et la ligne 4 recopie tomates).
PR1-4 : déductible (ET6, Les étals, cette fois) : (1) gauche salades, droite -, tmp - ; (2) salades, tomates, - ; (3) salades, tomates, salades ; (4) tomates, tomates, salades ; (5) tomates, salades, salades ; (6) affiche tomates salades.
PR1-5 : déductible (ET6, Les étals, cette fois) : tmp = vitrine (avant que la ligne 4 donne les pains à vitrine, les tartes doivent avoir un autre nom, que la ligne 5 relit sous tmp).
PR1-6 : déductible (ET4, La vendeuse du samedi) : ligne (3) affiche prix ; ligne (4) affiche 12 ; ligne (5) affiche radis produit (le nom sans guillemets donne sa valeur, le texte entre guillemets est recopié ; les deux éléments séparés par une espace, comme dit le « Pour lire »).
PR1-7 : déductible (ET5, Avant l'ouverture ; ET10, Un test qui échoue) : Ouverture, puis une NameError à la ligne 2 (l'exécution va de haut en bas, la ligne 1 s'exécute d'abord ; ventes n'existe pas quand la ligne 2 le lit ; ce qui précède l'erreur s'est affiché).
PR1-8 : déductible (ET8, Le deuxième étal, Des mots déjà pris, Une variable nommée print ; ET9, prix_panier) : stock_du_soir accepté, conforme ; etal_2 accepté, conforme ; 2e_rayon refusé, chiffre en première position (SyntaxError) ; 3paniers refusé, chiffre en première position ; prix-panier refusé, tiret - ; nb ventes refusé, espace ; for refusé, mot réservé ; None refusé, mot réservé ; prixPanier accepté mais hors convention (camelCase) ; Recette accepté mais hors convention (majuscule) ; âge accepté mais hors convention (accent) ; print accepté mais à éviter, nom d'un outil de Python (les choix de l'outil « sorte » restent invisibles, je réponds avec mes mots).
PR1-9 : déductible (ET9, prix_panier, r ou recette, Le prix du jour ; ET8, Le deuxième étal) : ligne (1) total_ventes ; ligne (2) caisse ; ligne (3) PRIX_SAC ; ligne (4) nb_clients ; ligne (5) caisse_midi.
PR1-10 : déductible (ET5, Avant l'ouverture ; ET8, Le deuxième étal) : programme A, ligne 3, NameError, recette est lue avant toute ligne qui l'affecte ; programme B, ligne 2, SyntaxError, le nom 1re_vente commence par un chiffre.
PR1-11 : déductible (ET8, Stock, avec une majuscule ; ET5, Un matin pressé) : programme C, ligne 3, NameError, la casse compte : Ventes n'est pas ventes, jamais affecté ; programme D, ligne 2, SyntaxError, à gauche du = il faut un nom, 5 est un nombre et ne peut rien recevoir.
PR1-12 : déductible (ET10, Tests réussis et Un test qui échoue ; ET6, Le stock avant la livraison) : programme a, toutes les affirmations sont vraies (stock 25, ancien_stock 30, recette 24), le terminal affiche Tests réussis ; programme b, ancien_stock est copié après la vente et vaut 25, la ligne 6 passe, la ligne 7 est fausse : AssertionError à la ligne 7, les lignes 8 et 9 ne s'exécutent pas.
B21-R1 : déductible (ET5, Deux ventes ; ET4, La flèche du pseudo-code) : = n'est pas « est égal à », c'est un ordre ; Python calcule la droite avec la valeur du moment, 7 + 1 = 8, puis range 8 sous score ; score vaut 8.
B21-R2 : déductible (ET6, Le stock avant la livraison) : affiche 14 17 (séparés par une espace, comme le dit l'énoncé) ; note_avant = note copie, à la ligne 2, la valeur que note désigne alors, 14 ; les deux noms ne sont pas liés, la ligne 3 ne change que note.
B21-R3 : déductible (ET6, Melons et fraises et Les étals, cette fois) : haut = bas efface l'ancienne valeur de haut, que bas = haut aurait dû récupérer ; les deux finissent avec la valeur de bas ; à la place : tmp = haut, puis haut = bas, puis bas = tmp.
B21-R4 : déductible (ET4, La vendeuse du samedi) : la ligne (2) affiche kiwi, la ligne (3) affiche fruit ; ce sont les guillemets : sans eux, un nom dont Python emploie la valeur ; avec eux, un texte recopié tel quel.
B21-R5 : déductible (ET5, Avant l'ouverture) : une NameError à la ligne 1 (name 'total' is not defined), rien d'autre ; une variable jamais affectée ne vaut pas 0, elle n'existe pas, et pour calculer total + 3 Python doit lire total.
B21-R6 : déductible (ET7, La table de la caisse ; ET5, Deux paniers) : après la ligne (2), b vaut 7 ; puis a vaut 14, puis b vaut 4 ; la ligne (5) affiche 14 4.
B21-Q1 : déductible (ET5, Avant l'ouverture ; ET4, Le stock du matin) : juste avant la ligne (1), remise ne vaut rien, pas même 0 : le nom n'existe pas ; la ligne (1) est une affectation qui crée le nom remise et lui fait désigner 5.
B21-Q2 : déductible (ET4, La flèche du pseudo-code) : dans le pseudo-code, = compare : il demande si taux vaut 10, sans rien changer ; en Python, taux = 10 est un ordre qui range 10 sous taux : la traduction ne compare rien, elle change taux.
B21-Q3 : déductible (ET5, Le stock change) : affiche 3 ; il ne reste rien de 8 : la réaffectation l'a remplacé, et Python ne garde aucun historique.
B21-Q4 : déductible (ET8, Le deuxième étal) : non ; un nom ne peut pas commencer par un chiffre (SyntaxError à la lecture du fichier).
B21-Q5 : déductible (ET8, Stock, avec une majuscule) : la casse compte ; la ligne (1) a créé Total, pas total ; total n'a jamais été affecté, d'où la NameError, et Python propose le nom proche Total.
B21-Q6 : déductible (ET8, Des mots déjà pris et Une variable nommée print) : while = 1 est refusé, SyntaxError à la lecture du fichier, un mot réservé ne peut pas servir de nom ; print = 1 passe sans message, mais ensuite print désigne 1 et plus l'outil qui affiche : print("Bonjour") échoue, avec une TypeError.
B21-Q7 : déductible (ET9, prix_panier et r ou recette) : écrire prix_total en snake_case (la convention de Python, pas le camelCase), et remplacer x par un nom qui dit ce que contient la variable, pour que le programme se relise sans commentaire.
B21-Q8 : déductible (ET9, Le prix du jour) : aucun message, Python ne l'empêche pas : MAX_PANIERS désigne désormais 45 ; les majuscules disaient que c'est une constante, un engagement entre développeurs : « ne change pas cette valeur ».
B21-Q9 : déductible (ET10, Un test qui échoue) : l'affirmation de la ligne 23 est fausse ; le programme s'est arrêté là ; les affirmations d'avant étaient vraies ; je lis la ligne 23 pour savoir quelle variable n'a pas la valeur attendue, et je cherche dans ma table où elle a reçu sa valeur.
B21-C1 : déductible (ET5, Deux ventes) : Python accepte cette ligne ; ce n'est pas une équation mais un ordre en deux temps : il calcule stock - 1 avec la valeur du moment, puis range le résultat sous stock, qui remplace l'ancienne valeur.
B21-C2 : déductible (ET6, Le stock avant la livraison) : total_matin = total copie la valeur de total à cet instant, une seule fois ; les deux noms ne sont pas liés ; les ventes ne changent que total.
B21-C3 : déductible (ET6, Melons et fraises) : b = a efface l'ancienne valeur de b ; a = b remet alors dans a sa propre valeur ; a et b finissent tous deux avec l'ancienne valeur de a ; il faut une troisième variable : tmp = a, a = b, b = tmp.
B21-C4 : déductible (ET4, La vendeuse du samedi) : entre guillemets, "client" est un texte, recopié tel quel ; pour afficher le prénom, il faut le nom sans guillemets : print(client).
B21-C5 : déductible (ET5, Avant l'ouverture) : l'exécution va de haut en bas ; à la ligne 2, remise n'existe pas encore : NameError à la ligne 2 ; l'affectation doit se trouver plus haut que la première lecture.
B21-X1 : déductible (ET5, Deux paniers et Deux ventes) : 7.
B21-X2 : déductible (ET6, Le stock avant la livraison) : 4.
B21-X3 : déductible (ET4, La flèche du pseudo-code ; ET5, Deux paniers) : total = prix * 3.
B21-T1 : déductible (ET6, Le stock avant la livraison et Les étals, cette fois) : (a) une copie, prix_hier = prix, puis la nouvelle valeur de prix ; (b) un échange en trois lignes : tmp = gauche, gauche = droite, droite = tmp ; ce qui décide : en (a) on garde une seule ancienne valeur, qu'on ne remet nulle part ; en (b) chacune des deux variables doit recevoir l'ancienne valeur de l'autre, donc l'une doit garder un autre nom avant d'être effacée.
B21-T2 : déductible (ET9, Le prix du jour ; ET4, La vendeuse du samedi) : la ligne du haut devient PRIX_PANIER = 13 ; les ventes plus bas lisent le nom PRIX_PANIER, qui désigne désormais 13 : chaque vente ajoute 13 à la recette, sans réécrire ces lignes.
B21-T3 : HORS CHAMP ASSUMÉ : la ligne (3) lit le nom stock ; si, après la ligne (2), le nom stock existe encore, elle affiche 30 ; s'il n'existe plus, c'est une NameError à la ligne 3, comme pour tout nom lu sans exister (ET5) ; l'énoncé dit que del est un mot réservé (il figure dans la liste de ET8) ; sans savoir ce qu'il fait, je ne peux pas dire s'il supprime le nom stock, donc lequel des deux cas arrive.
B21-T4 : déductible (ET5, Un matin pressé) : la ligne (2) est fautive : stock - 1 est calculé mais donné à aucun nom ; il faut écrire stock = stock - 1.
B21-K1 : déductible (ET5, Deux ventes) : 10.
B21-K2 : déductible (ET6, Le stock avant la livraison) : 2.
B21-K3 : déductible (ET6, Les étals, cette fois) : tmp = a (puis a = b, puis b = tmp).
B21-K4 : déductible (ET4, La vendeuse du samedi) : total.
B21-K5 : déductible (ET5, Avant l'ouverture) : une NameError à la ligne 1.
B21-K6 : déductible (ET8, Le deuxième étal) : non, le tiret - n'est pas permis dans un nom (SyntaxError).
B21-K7 : déductible (ET8, Une variable nommée print) : print désigne ensuite 4, et plus l'outil qui affiche ; le prochain print(...) échoue (TypeError).
B21-K8 : déductible (ET4, La flèche du pseudo-code) : ventes vaut toujours 3 : ce = compare, il ne range rien.
B21-K9 : déductible (ET9, Le prix du jour) : en majuscules, les mots séparés par _, par exemple TAUX_REDUIT.
B21-K10 : déductible (ET10, Un test qui échoue) : non ; une affirmation fausse arrête le programme, les deux derniers assert ne s'exécutent pas.

## 1. Non déductibles, puis recopiées

Non déductibles : aucun.

Recopiées : aucune.

Les recopies partielles de la manche 1 sont levées pour PR1-9 et PR1-10 B (cas neufs). B21-Q6, B21-K6 et B21-K7 appliquent la règle de ET8 à une autre valeur : déductibles.

## 2. Mots ou notions employés sans être définis

- « condition » (B21-Q2, « traduit cette condition ») : jamais défini ; le contexte (SI … ALORS) suffit à répondre.
- del (B21-T3) : seulement listé parmi les mots réservés ; la question dit elle-même que son effet n'est pas donné (hors champ assumé).
- TypeError : toujours nommée sans explication (ET8) ; B21-Q6 et B21-K7 ne demandent que son nom ou ce que fait print ensuite.

## 3. Passages qui renvoient hors de la fiche

- ET2 : le module, sa deuxième partie, « Python sur son poste », le bloc suivant « Types et conversions ».
- ET4, table du pseudo-code : « plus tard dans le module ».
- ET8 : TypeError « sera expliqué dans Types et conversions ».
- ET10 : « == … sera expliqué plus tard dans le module ».
- ET14, La suite et À explorer plus tard.
- ET11 et ET15 : « plus bas, dans Ce qu'on te demande » (interne).
  (« comme dans Algorithme et programme » et « pour Python 3.13 » ont disparu.)

## 4. Passages qui parlent de la fiche au lieu de me parler

- « [seulement si l'essai p1/p2/p3 est faux] » : les identifiants p1, p2, p3 ne sont toujours affichés nulle part, mais chaque reprise redonne maintenant les lignes de l'essai, ce qui suffit à le retrouver.
- « Replié sous « Ce qui sera vérifié » : », « (version 1) » dans le titre, « Pour lire : » : libellés de mise en page.
- ET12 « Tu es ici : … » et « J'ai essayé seul, et je suis bloqué » : repères de parcours.
- ET16 : « Celles que la page a repérées dans tes réponses y sont déjà cochées ».
  (ET10 : la ligne 25 se vérifie maintenant, la caisse entière est numérotée.)
