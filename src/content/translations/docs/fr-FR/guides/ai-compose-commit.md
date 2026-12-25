---
title: Guide d'utilisation de Super Commit
description: Découvrez les cas d'usage de Super Commit, son déclenchement, son flux de confirmation et ses limites, pour améliorer la cohérence et la qualité des messages de commit Git.
---

## Vue d'ensemble

### Qu'est-ce que Super Commit

Super Commit lit les modifications de code en cours et génère des messages de commit selon Conventional Commits. L'objectif est simple : passer moins de temps à rédiger des commits, tout en rendant l'historique plus lisible.

Vous pouvez privilégier Super Commit dans les cas suivants :
- de nombreuses modifications de code à committer rapidement
- le besoin de garder un format de message de commit normalisé
- des commits groupés portant sur plusieurs fichiers liés
- un projet multi-dépôts géré avec MonoSpecs

### Comparaison avec un commit manuel traditionnel

| Caractéristique | Commit manuel traditionnel | Super Commit |
|------|-------------|-------------------|
| **Qualité du commit** | Dépend de l'expérience et des habitudes de chacun, qualité inégale | Généré automatiquement selon les bonnes pratiques, qualité stable |
| **Rapidité** | Demande une réflexion attentive et une formulation soignée | Déclenchement en un clic, analyse et génération automatiques par l'IA |
| **Cohérence** | Risque d'incohérences de style | Format unifié, style constant |
| **Gestion multi-dépôts** | Il faut committer dans chaque dépôt séparément | Détecte automatiquement le bon dépôt et y committe |
| **Regroupement des commits** | Vous décidez manuellement des modifications à regrouper | Analyse intelligente par l'IA, regroupement pertinent |

### Principaux avantages

- **Gain de temps** : pas besoin de rédiger le message de commit à la main, un clic suffit
- **Meilleure qualité** : génération à partir du contexte des modifications, plus fidèle au contenu réel
- **Style uniforme** : respect automatique de Conventional Commits, historique propre
- **Regroupement intelligent** : l'IA repère les modifications liées et les organise en plusieurs commits cohérents
- **Support multi-dépôts** : dans un projet géré avec MonoSpecs, les modifications sont committées dans le bon sous-dépôt
- **Traçabilité** : ajout automatique du tag Co-Authored-By en vigueur, avec un nom et un e-mail personnalisables au niveau du projet ou au niveau global

## Démarrage rapide

### Déclencher la fonctionnalité

Dans l'onglet Git de HagiCode, repérez le bouton **Super Commit** et cliquez dessus.

![Bouton Super Commit](../../img/screenshots/product/git-super-commit/original.avif)

Ce bouton se trouve dans la zone des opérations Git, bien visible, généralement à côté de l'action de commit habituelle.

**Remarque importante** : Super Commit porte sur les modifications non committées du dépôt sélectionné (fichiers indexés et non indexés inclus), et crée réellement les commits. Pour annuler, utilisez Git vous-même.

Super Commit s'applique au dépôt actuellement sélectionné dans l'onglet Git.

### Confirmation avant le lancement

Après le clic, rien ne s'exécute immédiatement : le tiroir de confirmation **Super Commit** s'ouvre d'abord. Il récapitule le nombre de dépôts comportant des modifications et vous permet de valider les options de cette exécution. Si le dépôt sélectionné ne contient aucune modification non committée, le bouton **Super Commit** est désactivé et affiche la raison *Super Commit needs uncommitted changes in this repository.*

![Tiroir de confirmation Super Commit](../../img/screenshots/guides/super-commit-confirmation/original.avif)

Le tiroir contient les options suivantes :
- **Git Profile** (profil Git) : obligatoire. Choisissez une identité Git enregistrée et valide ; elle est intégrée au prompt de l'IA et sert d'auteur de ce commit. Sans profil valide, créez-en un d'abord dans [Réglages Git](/fr-FR/user-guide/settings#git).
- **Target branch strategy** (stratégie de branche cible) : continuer sur la branche actuelle, ou créer une nouvelle branche à partir de celle-ci. La nouvelle branche peut porter le nom que vous saisissez (si ce nom existe déjà, le bouton de confirmation est désactivé et le message *Branch name already exists, choose another one* (le nom de branche existe déjà, choisissez-en un autre) s'affiche), ou un nom en kebab-case généré par l'IA à partir des modifications.
- **Push to remote after commit** (pousser vers le distant après le commit) : facultatif. Sur la branche actuelle, une vérification de sécurité en fast-forward est effectuée ; pour une nouvelle branche, HagiCode tente une première publication et configure la branche amont.
- **Git Pull --rebase Before Push** (Pull --rebase avant le push) : nécessite que le push soit activé. Elle ne s'applique qu'à *Keep current branch* (conserver la branche actuelle), et ne s'exécute pas lorsque vous choisissez une nouvelle branche.
- **Signed-off-by** (uniquement pour cette exécution) : activé, il ajoute à cette exécution une ligne Signed-off-by standard de Git, selon le Git Profile choisi. La valeur par défaut se configure dans les réglages Git ; l'interrupteur ici ne vaut que pour cette exécution.
- **Co-Authored-By** : mode de signature pour cette exécution, voir [Signature pour cette exécution](#signature-pour-cette-exécution) ci-dessous.
- **Execution Assignee** (Agent d'exécution) : vous pouvez désigner l'Agent pour cette exécution ; sinon, l'Agent de secours actuel de Super Commit est utilisé.
- **Confirm and Start Processing** (confirmer et lancer le traitement) : après confirmation, la tâche continue en arrière-plan, et vous pouvez fermer le tiroir pour poursuivre votre travail.

Lors de la première utilisation, il est conseillé de vérifier le périmètre des dépôts, la branche cible et les options de push avant de lancer le traitement.

### Consulter le résultat

Après confirmation, la tâche s'exécute en arrière-plan. La barre d'exécution en haut de l'onglet Git affiche la progression de la vérification des dépôts et du lancement de la tâche. Une fois la tâche terminée, les commits ont été créés, et vous pouvez vérifier le résultat selon l'une des méthodes ci-dessous.

**Remarque** : Super Commit exécute automatiquement les commandes de commit Git ; vous n'avez besoin d'exécuter aucune commande `git commit` manuellement. Pour consulter le résultat, vous pouvez :

1. consulter l'historique des commits généré dans l'onglet Git ;
2. utiliser `git log` dans le terminal pour voir les messages détaillés ;
3. utiliser `git show <commit-hash>` pour afficher le contenu complet d'un commit.

## Fonctionnement détaillé

### Logique d'analyse par l'IA

Super Commit analyse vos modifications en suivant ces étapes :

1. **Lecture des modifications de l'espace de travail** : le système collecte tous les fichiers modifiés, ajoutés et supprimés
2. **Analyse du contenu des fichiers** : l'IA examine en détail le contenu de chaque modification
3. **Identification des liens entre modifications** : selon le contenu et les chemins des fichiers, elle détermine les modifications à regrouper
4. **Construction de la structure des commits** : les modifications sont réparties en plusieurs commits logiques, chacun correspondant à une fonctionnalité ou une correction indépendante
5. **Rédaction des messages de commit** : pour chaque commit, une description conforme à Conventional Commits est générée

### Format des messages de commit

Les messages générés par l'IA suivent la spécification Conventional Commits, selon le format suivant :

```
<type>(<scope>): <subject>

<body>

<footer>
```

- **type** : type de commit (par exemple feat, fix, docs, style, refactor, test, chore)
- **scope** : périmètre concerné (facultatif)
- **subject** : brève description de la modification
- **body** : explication détaillée de la modification (facultatif)
- **footer** : description des changements incompatibles ou des issues liées (facultatif)

Exemple :
```
feat(auth): add user login functionality

Implemented OAuth2 authentication with Google and GitHub providers.
The login component now supports:
- Google OAuth integration
- GitHub OAuth integration
- Session management with JWT tokens

Co-Authored-By: Hagicode <noreply@hagicode.com>
```

### Prise en charge des sous-dépôts

Dans un projet géré avec MonoSpecs, Super Commit peut :

1. **Lire .hagicode/monospecs.yaml** : identifier automatiquement tous les sous-dépôts configurés dans le projet
2. **Associer les chemins de fichiers** : rattacher chaque fichier modifié au sous-dépôt correspondant
3. **Regrouper intelligemment** : grouper les modifications par sous-dépôt, pour que chaque commit ne contienne que les modifications d'un seul dépôt
4. **Committer séparément** : créer un commit indépendant dans chaque sous-dépôt, afin de préserver l'indépendance de l'historique de chacun

Chaque sous-dépôt est traité par une session indépendante, dont le titre commence par `ACC ·`. Au sein d'un même dépôt, l'IA peut toujours répartir les modifications en plusieurs commits.

Par exemple, si vos modifications concernent les sous-dépôts `repos/frontend` et `repos/backend`, l'IA :

- analyse les modifications du frontend et génère un commit pour `repos/frontend` ;
- analyse les modifications du backend et génère un commit pour `repos/backend` ;
- veille à ce que les messages de commit des deux dépôts reflètent fidèlement leurs modifications respectives.

### Push et Pull --rebase

L'option **Push to remote after commit** de la fenêtre de confirmation détermine si un push est effectué une fois le commit terminé :

- **Branche actuelle** : une vérification de sécurité en fast-forward est effectuée avant le push. Si la branche distante a pris de l'avance, cette vérification échoue et le push n'est pas effectué.
- **Nouvelle branche** : HagiCode tente une première publication et configure la branche amont.
- **Git Pull --rebase Before Push** : rebase la branche actuelle sur sa branche amont avant le push. Elle nécessite que le push soit activé, et ne s'applique qu'à *Keep current branch* (conserver la branche actuelle).

Dans les paramètres Git, ces interrupteurs ont les valeurs initiales suivantes : le push après commit est désactivé, et le Pull --rebase avant push est activé, mais il ne prend effet que lorsque le push est activé. Par défaut, Super Commit ne crée donc que des commits locaux, sans push.

Les boutons **Push**, **Pull** et **Rebase Upstream** de l'onglet Git permettent aussi d'exécuter ces opérations séparément. Avant un rebase, l'espace de travail doit être propre. En cas de conflit pendant **Rebase Upstream**, HagiCode interrompt le rebase et restaure le dépôt. Le **Pull --rebase** de Super Commit fonctionne différemment : lorsque le rebase échoue, l'exécution ne pousse pas et le résultat indique que le push a été ignoré, avec le message d'erreur de Git. Super Commit n'interrompt pas le rebase, le dépôt peut donc rester en cours de rebase. Résolvez le conflit dans un terminal, ou exécutez `git rebase --abort`. Pour le fonctionnement complet de l'onglet Git, voir [Panneau Git](/fr-FR/user-guide/git).

### Signature pour cette exécution

Super Commit ajoute une balise `Co-Authored-By` à chaque commit généré. L'option **Co-Authored-By** de la fenêtre de confirmation permet de choisir, pour cette exécution seulement, le mode de signature :

| Mode | Effet |
| --- | --- |
| **Default** (par défaut) | Utilise la signature par défaut des réglages, voir les règles de résolution ci-dessous. |
| **Custom** (personnalisé) | Utilise le nom et l'e-mail que vous saisissez pour cette exécution, sans modifier aucune configuration. |
| **None** (aucune) | Les commits de cette exécution ne comportent pas de balise `Co-Authored-By`. |

Modifier Co-Authored-By nécessite d'activer le DLC Turbo Engine. Sans lui, cette option n'est pas modifiable pour l'exécution en cours, et les options par défaut des réglages Git ne le sont pas non plus.

### Balise Co-Authored-By

Super Commit ajoute à chaque commit généré la balise `Co-Authored-By` en vigueur. Les commits Git interactifs et les prompts d'archivage OpenSpec v1 réutilisent la même logique de résolution : l'équipe n'a donc besoin de maintenir qu'une seule convention.

L'ordre de priorité est fixe :

1. **Configuration au niveau du projet** : la configuration Git locale du dépôt courant (`git config --local`)
2. **Configuration au niveau global** : la configuration Git globale de l'utilisateur courant (`git config --global`)
3. **Valeur par défaut intégrée** : `Hagicode <noreply@hagicode.com>`

Si une couche ne fournit pas de `name`, pas d'`email`, ou un e-mail au format invalide, le système passe directement au niveau suivant et ne génère pas de balise mal formée.

Le format par défaut est le suivant :

```
Co-Authored-By: Hagicode <noreply@hagicode.com>
```

Pour remplacer la signature par défaut dans le dépôt courant, exécutez la commande suivante à la racine du dépôt :

```bash
git config --local coAuthoredBy.name "Platform Bot"
git config --local coAuthoredBy.email "platform-bot@example.com"
```

Pour définir une valeur commune à tous les dépôts, exécutez :

```bash
git config --global coAuthoredBy.name "Hagicode"
git config --global coAuthoredBy.email "noreply@hagicode.com"
```

Une fois la configuration appliquée, la balise générée devient :

```text
Co-Authored-By: Platform Bot <platform-bot@example.com>
```

Cette balise sert notamment à :
- **identifier les contributeurs** : signaler clairement que l'IA a participé à ce commit ;
- **respecter les conventions** : suivre la norme Git de mention des contributions à plusieurs ;
- **assurer la traçabilité** : faciliter le suivi des versions de contenus générés par l'IA ;
- **préciser les droits** : dans certains projets open source, cette balise aide à satisfaire les exigences de déclaration de contribution.

Remarques complémentaires :
- si le message de commit contient déjà la même balise `Co-Authored-By` que celle résolue, elle n'est pas ajoutée une seconde fois ;
- si le message contient déjà la balise `Co-Authored-By` d'un autre co-auteur, la signature de l'IA est tout de même ajoutée ;
- il est conseillé à l'équipe de définir d'abord une signature au niveau du dépôt, puis d'utiliser la configuration personnelle globale comme valeur de repli, afin d'éviter de maintenir des règles contradictoires pour un même dépôt.

### Ligne Signed-off-by

L'interrupteur **Signed-off-by** de la fenêtre de confirmation ajoute à cette exécution la ligne `Signed-off-by` standard de Git, à partir du Git Profile choisi. Elle est indépendante de `Co-Authored-By` : les deux peuvent figurer dans le même message de commit.

### Exécution dans un Vault

Dans le panneau de détail d'un [Vault](/fr-FR/user-guide/vault), un bouton **Super Commit** est disponible. Un clic ouvre le tiroir de confirmation. Après validation, il crée pour ce Vault une session dont le titre commence par `ACC ·`, et y exécute le commit.

### Ligne de commande : hagi commit

Lorsque vous ne souhaitez pas ouvrir l'interface HagiCode, ou lorsque le commit est piloté par un script ou un Agent, utilisez la commande `hagi commit`. Elle effectue le même travail Git que Super Commit, mais ne crée pas de session Super Commit :

| Commande | Rôle |
| --- | --- |
| `hagi commit plan` | En lecture seule. Liste les modifications non committées, les regroupements suggérés, le style des derniers commits et les informations de branche. N'appelle pas le backend et ne modifie pas le dépôt. |
| `hagi commit apply --commits <file\|->` | Crée les commits à partir d'un plan de commit JSON fourni par l'appelant : valide le plan, crée une branche si nécessaire, committe groupe par groupe selon le plan, et pousse si besoin. Accepte `--dry-run` pour la seule validation. |
| `hagi commit auto` | Laisse le backend, en un seul appel d'IA, établir les regroupements et rédiger les messages, puis exécute les mêmes contrôles et opérations Git que `apply`. Nécessite que le backend prenne en charge l'interface de plan de commit. |

Les résultats de `apply` et `auto` sont affichés sous forme de bloc de résultat Super Commit. Lorsque le résultat est `## Commits Incomplete` (commits incomplets), le code de sortie est 30. Les options `--need-push` et `--pull-rebase` de `apply`, ainsi que `--target-branch-mode` et `--target-branch-name`, correspondent respectivement aux options de push, de Pull --rebase et de branche cible décrites plus haut.

## Précautions

### Limites d'utilisation

Super Commit présente les limites suivantes :

1. **Dépendance réseau** : une connexion au service d'IA est nécessaire ; assurez-vous que la connexion est stable
2. **Taille des fichiers** : pour des fichiers très volumineux ou un grand nombre de modifications, le traitement peut être long
3. **Logique complexe** : pour des modifications de logique métier très complexes, l'IA peut ne pas saisir entièrement le contexte
4. **Git Profile** : au moins un Git Profile valide est nécessaire avant de démarrer, faute de quoi le bouton de confirmation est indisponible
5. **État du dépôt** : Super Commit traite les modifications non committées du dépôt sélectionné, fichiers indexés et non indexés compris. Le regroupement est décidé par l'IA. Les fichiers que l'IA ne place dans aucun groupe ne sont pas commités et restent dans l'espace de travail. Lorsque l'agent committe avec `hagi commit apply`, le résultat affiche `## Commits Incomplete` et le code de sortie est 30. N'ajoutez `--allow-partial` que si ces fichiers ne devaient vraiment pas être commités : ils sont alors seulement listés dans le résultat et ne sont plus comptés comme incomplets
6. **Contrôle des contenus sensibles** : Super Commit demande à l'agent de committer avec `hagi commit`, et ce chemin vérifie le contenu à committer. Par défaut, une clé privée, un jeton dans un format connu ou un fichier `.env` contenant des valeurs bloque le commit, et une valeur qui ressemble à une affectation de secret ne produit qu'un avertissement. Pour laisser passer un élément après avoir vérifié qu'il est sans danger, utilisez `hagi commit apply --allow <id>`, où l'id a la forme `<règle>:<chemin>` et se copie depuis les `findings` de `hagi commit plan --json`. `--allow` ne laisse passer que ce seul constat : si l'id ne correspond à aucun constat du plan, la commande échoue. Un dépôt peut aussi modifier ou désactiver des règles dans `.hagicode/git.yaml`. Ces contrôles ne reconnaissent pas tous les identifiants, et ils ne s'appliquent pas si l'agent ignore la consigne et exécute lui-même des commandes Git. Vérifiez vous-même les modifications avant de les envoyer.

### Cas où ce n'est pas adapté

Dans les situations suivantes, il est conseillé de committer manuellement plutôt que d'utiliser la fonction IA :

1. **Modifications sensibles** : changements critiques touchant à la sécurité, à la vie privée ou à la conformité
2. **Besoin d'explications détaillées** : messages de commit particulièrement détaillés, ou liés à plusieurs issues
3. **Correctif urgent** : correction de bug à effectuer rapidement, sans attendre le traitement par l'IA
4. **Revue de code** : lorsque le processus de revue de l'équipe impose un format de message particulier
5. **Risque de retour arrière** : si vous ne voulez pas que l'IA committe automatiquement, conservez les modifications non committées pour pouvoir revenir en arrière

### Bonnes pratiques

Pour obtenir le meilleur de Super Commit, suivez ces pratiques :

1. **Garder des modifications ciblées** : limitez chaque commit aux modifications liées, sans mélanger des changements sans rapport
2. **Commentaires de code clairs** : ajoutez des commentaires dans le code clé pour aider l'IA à comprendre votre intention
3. **Nommage clair des fichiers** : utilisez des conventions de nommage explicites pour faciliter l'identification de l'usage de chaque fichier
4. **Revue régulière** : relisez périodiquement les messages générés par l'IA et ajustez-les au besoin
5. **Combiner avec les commits manuels** : pour les commits importants marquant une étape, rédigez le message à la main

### Conseils pour de meilleurs résultats

- **Petits lots** : utilisez la fonction IA lorsque le volume de modifications est modéré ; traitez les gros volumes en plusieurs fois
- **Commit régulier** : committez dès qu'une unité fonctionnelle est terminée, pour éviter l'accumulation de modifications
- **Noms de variables descriptifs** : des noms clairs de variables et de fonctions aident l'IA à comprendre l'intention du code
- **Ajouter les commentaires nécessaires** : pour la logique métier complexe, des commentaires aident l'IA à mieux la comprendre

## Questions fréquentes

### FAQ

**Q : Super Commit modifie-t-il mon code ?**

R : Non, il ne modifie pas le contenu des fichiers. Il lit les modifications, génère les messages de commit et crée les commits ; si l'option de push est cochée, il pousse en plus vers le dépôt distant.

**Q : Les messages de commit générés peuvent-ils être modifiés ?**

R : Oui. Une fois le commit créé par l'IA, vous pouvez modifier son message avec `git commit --amend` ou `git rebase`.

**Q : Super Commit est-il payant ?**

R : La modification de Co-Authored-By nécessite le DLC Turbo Engine, pour une exécution unique comme pour les options par défaut des réglages Git. Pour les autres options, reportez-vous aux indications affichées dans l'interface.

**Q : Que faut-il préparer pour la première utilisation ?**

R : Vérifiez que le projet a été ajouté à HagiCode, créez au moins un Git Profile dans [Réglages Git](/fr-FR/user-guide/settings#git), et assurez-vous qu'il existe des modifications non committées dans le dépôt.

**Q : Combien de temps prend le traitement d'un grand volume de modifications ?**

R : Cela dépend du volume de modifications et de la qualité du réseau. Pour un volume courant, le traitement prend de quelques secondes à quelques dizaines de secondes.

**Q : Que faire si le message généré par l'IA est inexact ?**

R : Vous pouvez modifier le message manuellement, ou améliorer le nommage et les commentaires du code avant la prochaine utilisation, pour aider l'IA à mieux comprendre.

**Q : Peut-on committer des fichiers déjà indexés avec Super Commit ?**

R : Oui. L'IA analyse à la fois les modifications indexées et non indexées ; il est conseillé d'indexer au préalable les fichiers liés avant le commit pour obtenir un regroupement plus précis.

### Dépannage

**Problème : aucune réaction après un clic sur le bouton**

- Le bouton **Super Commit** est désactivé et affiche *Super Commit needs uncommitted changes in this repository.* : le dépôt sélectionné ne comporte aucune modification non committée, Super Commit ne démarre pas.
- Le message *the repository status could not be read* (impossible de lire l'état du dépôt) s'affiche : vérifiez que le chemin du dépôt existe et qu'il s'agit d'un dépôt Git valide.
- Le bouton de confirmation du tiroir est indisponible : créez ou corrigez le Git Profile dans [Réglages Git](/fr-FR/user-guide/settings#git).

**Problème : le traitement prend trop de temps**

- Vérifiez le nombre et la taille des fichiers modifiés
- Assurez-vous que la connexion réseau est stable
- La tâche s'exécute en arrière-plan : vous pouvez fermer le tiroir et poursuivre votre travail ; si les modifications sont nombreuses, mieux vaut committer par lots

**Problème : HagiCode demande de créer un Git Profile**

- Créez au moins un Git Profile dans [Réglages Git](/fr-FR/user-guide/settings#git), et vérifiez qu'il n'est pas dans l'état *Needs attention* (à traiter).

**Problème : la balise Co-Authored-By n'apparaît pas après le commit**

- Utilisez `git log --format=full` pour afficher le message de commit complet
- Vérifiez que le commit a bien été généré par la fonction IA
- Les commits modifiés à la main ne comportent pas cette balise
- Si la configuration au niveau du projet est invalide, le système revient automatiquement à la configuration globale ou à la signature par défaut
