# Zarahissi · Refonte 2027 · Fiche de reprise

À coller (ou à joindre) au début d'une nouvelle conversation avec Claude Code. Dernière mise à jour : 4 décembre 2026.

Dépôt GitHub : `dias9760-sketch/mon-premier-projet`, branche `claude/new-session-l5ym9e`, dossier `refonte-2027/`. Ne pas créer de pull request sans demande explicite.

## 1. Le projet en bref

- **Qui** : la propriétaire de **Zarahissi**, e-shop de bijoux et d'accessoires à petit prix basé à Mayotte (« Bons plans à petit prix »). Elle écrit en français et se fait guider pas à pas, de façon simple.
- **Objectif** : refonte complète du site pour **2027** (plus élégant et premium, toujours « petit prix »), en gardant les couleurs, le logo et les noms de rubriques pour que les clientes fidèles reconnaissent le site. **Mobile d'abord** (la majorité du trafic), animations légères.
- **Cible visuelle** : le prototype cliquable, direction artistique **A · « Lagon chic »**. Fichier : `prototype/zarahissi-prototype.html`. Lien Artifact privé : https://claude.ai/artifact/TirHwdcbE67tynUTHVutby
- **Méthode retenue** : une **version Wix Studio (branche) du site existant**, créée depuis le tableau de bord (« Créer une version sur Studio »). Elle est créée, **non publiée** et s'appelle « Wix studio version ». L'ancienne version (« Wix Editor Original ») reste publiée et en ligne.
- **Wix reste responsable de** : la boutique, les commandes, le paiement, les comptes clients, le programme de fidélité, le blog.

## 2. Règles à respecter absolument

1. **Ne jamais publier** la version Studio avant le jour J (publier met l'ancien site hors ligne, sans retour possible).
2. **Ne pas modifier le site actuel.** Les données sont partagées : toute modification de produit, prix, collection ou remise dans le tableau de bord touche aussi le site public. Ne renommer ni supprimer aucune collection.
3. **Ne jamais écrire que les bijoux sont « faits », « fabriqués » ou « préparés » à Mayotte.** Seule la boutique de Kavani (Mamoudzou) peut être citée, pour le retrait gratuit. Cette règle a été violée une fois dans le prototype (corrigé le 22 octobre 2026) : revérifier les textes collés dans Wix, par exemple « Fait avec amour depuis Mayotte ».
4. **Salouva et Divers sont supprimés.** La carte cadeau passe par l'application Wix Gift Cards.
5. Les commandes de test sont de vraies commandes : utiliser un produit test, puis annuler.
6. Pas de pull request, pas de push hors de la branche indiquée.

## 3. Ce que Claude peut et ne peut pas faire

- **Ne peut pas** accéder à l'éditeur Wix Studio, cliquer dedans ni modifier le design. Le connecteur Wix (`wix-mcp`) a échoué à se connecter (proxy 403), et il ne gère de toute façon pas le code Velo.
- **Peut** : lire les données du tableau de bord via l'API, avec approbation (il a déjà été fait en lecture seule), écrire et corriger du code que la propriétaire colle dans Wix, préparer des fiches pas à pas, analyser des captures d'écran, maintenir le prototype et la documentation.
- Méthode de travail : la propriétaire envoie des captures (ordinateur et mobile), Claude donne la prochaine fiche d'actions. Elle valide, puis on avance.

## 4. Informations techniques sur le site Wix

- Site Wix : id `7870498c-fc6d-4521-9f3c-b235da90600a`, domaine `zarahissi.com`, éditeur `zamayotte-zarahissi.editor.wix.com`.
- Forfait Premium. Boutique **Wix Stores en catalogue V1** : 1 188 produits, 119 collections (bilan dans `docs/09-audit-boutique.md`).
- Applications utilisées : Wix Stores, **Wix Programme de fidélité** (confirmé présent dans la version Studio, « Points : 241 » visible dans l'en-tête), Wix Blog, Members, Gift Cards, Wix Chat, Wix Avis, Programme de parrainage, Forms. Vues dans le sitemap : **Quizell Product Quiz & Form** et **SMS Marketing WhatsApp Mercuri** (compatibilité Studio non vérifiée, usage à demander).
- Branches Studio : publier la branche demande le forfait Wix Studio (prix affiché au moment de publier) et met l'ancien site hors ligne de façon irréversible. Dupliquer l'ancien site avant (le doublon n'a pas les données).
- Piste abandonnée (Wix Headless, site sur mesure) : Client ID public `08dddccf-0bb8-4835-a774-f1569468f5ac` créé dans *Headless Settings* sous le nom « Zarahissi 2027 ». À supprimer au ménage final. Domaine de redirection autorisé : `https://dias9760-sketch.github.io`. Site de test sur GitHub Pages : https://dias9760-sketch.github.io/mon-premier-projet/ (non à jour, référence seulement).

## 5. Design system

| Élément | Valeur |
|---|---|
| Marine | `#1B2A41` |
| Ivoire (fond) | `#FBF8F1` |
| Crème | `#F6F1E4` |
| Sable | `#E9E0B8` |
| Or | `#C4A15A` (texte or foncé `#7E5F24`) |
| Ardoise | `#7896A6` (texte `#4F6D7D`) |
| Terracotta | `#A0442E` (Bons plans) |
| Gris encre | `#4E596B` |
| Polices | Cormorant Garamond (titres), DM Sans (texte), Great Vibes (aperçu de gravure) |
| Signature | forme d'arche |

Documents : `docs/04-design-system.md`, maquettes dans `maquettes/`.

## 6. Menu final (7 entrées + emplacement saisonnier)

Nouveautés · Personnalisés · Bijoux · Montres · Accessoires · Idées cadeaux · Bons plans, plus un emplacement saisonnier (« Offres Ramadan »…). Maximum 2 niveaux, sans emoji. Les pages d'information (Suivi de commande, Livraison, Paiement, FAQ, Contact, CGV, Mentions légales, Guide des tailles) sont dans le pied de page et le bas du menu burger. Sous-menus détaillés dans `docs/02-arborescence.md`.

## 7. Contenus à utiliser

- Livraison : La Poste avec suivi (partout), livreur sous 48 h (Mayotte), retrait gratuit en boutique à Kavani, Mamoudzou.
- Paiement : CB (Visa, Mastercard, American Express), PayPal, espèces sur place à Mamoudzou. Pas de paiement en plusieurs fois.
- Codes actuels : LIVGRA (livraison offerte dès 40 €), MOINS5 (dès 70 €), MOINS10 (dès 100 €). À remplacer au lancement par des remises automatiques.
- Textes de bannière, réassurance et pages d'infos : `site/src/app.js` (rubrique `INFOS`) et `prototype/src/app.js`.
- Texte de la bannière d'accueil (validé) : petit texte « Des bijoux qui te ressemblent » ; titre « Des bijoux qui ont l'éclat du lagon » ; sous-titre « Bijoux gravés à ton prénom, bijoux des îles et accessoires à petit prix. Livrés à Mayotte, à La Réunion, aux Antilles et en France. » ; boutons « Personnaliser mon bijou » (→ Personnalisés) et « Nouveautés ».
- Réassurance : Livraison suivie (Mayotte · Réunion · Antilles · France) · Bijoux personnalisés (Prénom, date, gravure express) · Retrait gratuit (Boutique de Mamoudzou) · Paiement sécurisé (CB, PayPal, espèces sur place).
- Ordre de l'accueil : bandeau d'annonce · bannière en arche · réassurance · Nos univers · Nouveautés · atelier prénom · À chacun son bijou (Femme, Homme, Couple, Enfants) · Meilleures ventes · Bijoux inspirés de nos îles (6 drapeaux) · carte Musique · Bons plans · bannière Fidelity · derniers articles du blog.

## 8. État d'avancement (4 décembre 2026)

**Fait (confirmé par captures)**
- Version Studio créée, non publiée.
- **Styles du site** : Couleurs 1 à 5 et 7 corrects. Polices Cormorant Garamond et DM Sans en place.
- **À vérifier** : la **Couleur 6** était encore le bleu Wix `#1A6AFF` (à passer en `#1B2A41`) et les 6 couleurs supplémentaires (sable, or, or foncé, ardoise, ardoise foncée, terracotta) sont à ajouter.
- **Pages** créées dans « Pages principales » : Nouveautés, Personnalisés, Bijoux, Montres, Accessoires, Idées cadeaux, Bons plans. Elles sont **vides** : pas encore reliées aux collections. Il reste à y mettre des galeries de produits liées aux collections, **en testant d'abord la page Nouveautés** (point de vigilance : catalogue V1 / compatibilité).
- **Menu latéral mobile** : les 7 entrées sont branchées (« Home » à retirer).
- **Accueil** : construit avec des blocs en code (iframes HTML) : bandeau vert « Retrait gratuit à Mamoudzou », en-tête (logo ZA RAHISSI, panier, recherche, pastilles Nouveautés / Personnalisés / Bijoux des îles), arche avec le collier « Zara », barre de navigation mobile en bas (Accueil, Catégories, Recherche, Favoris, Panier).
- L'éditeur affiche encore sous l'arche le texte « …UR DEPUIS MAYOTTE » (à remplacer par « Des bijoux qui te ressemblent »).

**Bug en cours : le bouton « Catégories » ne s'ouvre pas** (barre mobile en bas, `iFrame #html3`, position épinglée)
- Le code de l'iframe envoie un `postMessage` (`ZARAHISSI_NAV`, action `menu`) au parent. C'est le code de page Velo (`masterPage.js`) qui doit ouvrir le menu et répondre. **Le code de `masterPage.js` n'a pas encore été vu par Claude** : il faut le demander.
- Cause probable 1 : test dans le canvas de l'éditeur (le code de page ne s'y exécute pas). Tester en **Aperçu** (icône œil).
- Cause probable 2 : les origines autorisées sont limitées à `https://www.zarahissi.com`, `https://zarahissi.com`, `https://zamayotte-zarahissi.editor.wix.com`. Tant que le site n'est pas publié, l'aperçu tourne sur une autre adresse, donc les messages sont ignorés dans les deux sens, et les liens de la barre (dont le clic normal est bloqué par `preventDefault`) ne répondent pas non plus.
- **Correctif proposé (deux lignes à remplacer dans le code de l'iframe)** :
  - dans `send`, remplacer `(origin?[origin]:allowed).forEach(function(target){window.parent.postMessage(message,target)});` par `window.parent.postMessage(message,origin||'*');`
  - dans l'écouteur `message`, remplacer `if(event.source!==window.parent||allowed.indexOf(event.origin)<0||!event.data)return;` par `if(event.source!==window.parent||!event.data)return;`
  - Sûr : le message ne contient qu'un chemin de page, et `event.source===window.parent` suffit pour n'écouter que la page parente.
- À vérifier : si Velo peut ouvrir le menu latéral Studio par code. Sinon, solution sans code : barre de 5 vrais boutons Wix épinglés en bas, avec une interaction « ouvrir le menu » sur Catégories.
- Les liens de l'iframe sont absolus vers `https://www.zarahissi.com/...` : avant le lancement, ils envoient vers l'ancien site, ce qui est acceptable en test mais à revoir.

## 9. Prochaines étapes (dans l'ordre)

1. Régler le bug du bouton Catégories (voir §8) : récupérer `masterPage.js` et les éventuelles erreurs de la console en Aperçu.
2. Terminer Styles du site : Couleur 6 en marine, ajouter les 6 couleurs supplémentaires.
3. Menu : retirer « Home », vérifier l'orthographe « Idées cadeaux », vérifier les URL des pages (SEO). Puis ajouter les sous-entrées et relier les pages aux collections (page test : Nouveautés). Réviser le menu ensuite (la propriétaire l'a repoussé).
4. En-tête : logo PNG à fond transparent, effet « Figer » au défilement, bandeau d'annonce marine (« Livraison offerte dès 40 € d'achat », texte en or).
5. Accueil, section par section, dans l'ordre du §7. Fiche pour la section 1 donnée (bandeau, bannière, réassurance) ; la suivante est **Nos univers** et **Nouveautés**.
6. Fiche produit : tester d'abord un produit gravé (champ de gravure obligatoire, couleur, emballage cadeau +3 €, mot doux), compatibilité de la nouvelle fiche produit Studio avec le catalogue V1.
7. Catégories, pages d'infos, Fidélité, blog, panier.
8. Phase 2 (code) : aperçu de gravure en direct, jauge de livraison offerte, bandeau d'annonce qui défile.
9. Tests : aperçu iPhone et Android en 4G, produit gravé, commande test en retrait boutique puis annulée, Fidélité (compte test), recherche, filtres, favoris, blog.

À préparer par la propriétaire : logo PNG transparent, 4 photos d'ambiance (femme, homme, couple, enfant) avec droits d'usage, texte des avantages Fidélity (points → récompense), export des messages des anciens formulaires Wix avant le jour J.

## 10. Jour J (rappel)

1. Dupliquer le site actuel (sauvegarde de l'ancien design).
2. Publier la version Studio (vérifier le prix du forfait affiché).
3. Vérifier en ligne sur mobile : accueil, un produit, panier, paiement.
4. Créer les remises automatiques qui remplacent LIVGRA, MOINS5, MOINS10.
5. Relever les anciennes URL (SEO › plan du site) et mettre les redirections 301 (Salouva et Divers → Accessoires, etc., voir `docs/02-arborescence.md` §6).
6. Annoncer le nouveau site (textes dans `docs/06-transition-et-recommandations.md`).
7. Ménage : supprimer le client Headless « Zarahissi 2027 » et le site de test GitHub Pages.

## 11. Carte des fichiers

| Fichier | Contenu |
|---|---|
| `README.md` | Suivi des étapes 0 à 11 |
| `docs/00-diagnostic.md` | Diagnostic du site d'origine |
| `docs/02-arborescence.md` | Menu final, correspondance des URL, redirections |
| `docs/04-design-system.md` | Couleurs, polices, composants, animations |
| `docs/06-transition-et-recommandations.md` | Transition, annonce, recommandations |
| `docs/09-audit-boutique.md` | Bilan de la boutique : 1 188 produits, 119 collections, nettoyages possibles (ruban « Nouveauté » sur 600 produits, « Musique personnalisée » dans 33 collections, doublons, collections vides) |
| `docs/10-reconstruction-studio.md` | Plan principal de la version Studio (prérequis, étapes, SEO, tests, jour J) |
| `docs/11-fidelite-au-prototype.md` | Ce que Studio reproduit identique / approchant / en code / différent |
| `docs/07`, `docs/08` | Piste « site sur mesure » (remplacée, gardée comme référence) |
| `prototype/` | Prototype (`src/`, `build.mjs`, sorties `zarahissi-prototype.html` et `zarahissi-artifact.html`) |
| `site/` | Site de test branché sur la vraie boutique (référence) |
| `studio-assets/drapeaux/` | 6 drapeaux SVG à téléverser dans le Gestionnaire de médias Wix |
| `maquettes/` | Planches des 3 directions artistiques |

Reconstruire le prototype : `node refonte-2027/prototype/build.mjs`.

## 12. Ce qui est identique, approchant ou différent du prototype

- **Identique ou presque** : couleurs, polices, boutons, en-tête fixe, menu, arche, grilles de produits, panier latéral, favoris, animations.
- **Approchant** : logo qui rétrécit, barre fixe en bas du mobile (compteurs à tester), filtres, recherche tolérante aux fautes, bouton « Ajouter » fixe sur fiche produit, choix de zone de livraison.
- **Code, phase 2** : aperçu de gravure, jauge de livraison, annonce qui défile.
- **Différent** (écrans Wix aux couleurs du site) : commande, compte client, suivi de commande, pages Fidélité.
- Alternative écartée : site sur mesure pour copier exactement le prototype. Elle ferait perdre les comptes, la Fidélité, le blog et le SEO gérés par Wix.

## 13. Message d'ouverture à coller dans la nouvelle conversation

> Je reprends le projet Zarahissi 2027 (dépôt `dias9760-sketch/mon-premier-projet`, branche `claude/new-session-l5ym9e`). Lis `refonte-2027/REPRISE.md` avant toute chose. Je travaille sur la version Wix Studio non publiée. Prochaine étape : régler le bouton « Catégories » de la barre mobile (je te colle le code de `masterPage.js`), puis continuer l'accueil section par section. Réponds en français, de façon simple, avec des actions numérotées.
