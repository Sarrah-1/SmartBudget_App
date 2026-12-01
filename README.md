# SmartBudget V2

Application mobile simple de gestion des revenus et dépenses, réalisée avec React Native, Expo, TypeScript et SQLite. Interface en français. La base commence sans transactions fictives.

## Installation (Windows / VS Code)

1. Décompresser le ZIP et ouvrir le dossier SmartBudget dans VS Code (Fichier > Ouvrir un dossier).
2. Ouvrir Terminal > Nouveau terminal. Node.js 22 LTS est recommandé.
3. Exécuter `npm install`, puis `npx expo install --fix` pour aligner les versions avec Expo SDK 54.
4. Exécuter `npx expo start`. Scanner le QR code avec Expo Go compatible SDK 54 (Android : https://expo.dev/go). Sur iOS, si Expo Go ne prend plus en charge SDK 54, utiliser un build de développement compatible ou mettre à niveau le SDK suivant la documentation Expo. PC et téléphone sur le même Wi-Fi. En cas de problème de réseau, `npx expo start --tunnel`.
5. Autoriser les notifications lorsque l'application le demande. Le fonctionnement des notifications dépend de l'autorisation et du système.

Ne pas lancer la version web : le projet est prévu pour Android/iOS. Les dépendances ne sont pas dans le ZIP ; Internet est nécessaire à leur installation. Une fois l'application installée, les données sont locales.

## Design V2

Interface inspirée de la maquette : dégradé vert, cartes arrondies, catégories colorées, graphiques, navigation à cinq onglets, thème sombre et page de bienvenue sans inscription. Les catégories sont accessibles dans Paramètres. Les transactions et statistiques restent dynamiques et proviennent de SQLite. Aucune donnée fictive n’est ajoutée automatiquement. La maquette dans `docs/maquette.png` est une référence graphique et non une capture réelle ; le rendu sur téléphone peut différer.

## Utilisation

- Accueil : solde global, résumé du mois, graphique et dernières opérations.
- Transactions : ajouter/modifier/supprimer une dépense ou un revenu, filtrer et rechercher l'historique. Sélectionner une catégorie. Date au format AAAA-MM-JJ. Montant avec deux décimales maximum.
- Catégories : ajouter/modifier/supprimer. Pour supprimer une catégorie utilisée, changer la catégorie de ses transactions et budgets d'abord.
- Budgets : limite mensuelle globale ou par catégorie ; alertes aux seuils de 80 % et 100 % (si les deux sont franchis en une opération, notification 100 %).
- Stats : période jour/semaine/mois/année ; graphique circulaire, histogramme, courbe et indicateurs.
- Paramètres : accès aux catégories, devise d'affichage sans conversion, thème, export CSV, sauvegarde JSON et restauration (remplace les données actuelles après confirmation).

## Organisation du code

- `App.tsx` : initialisation et thème.
- `src/database/` : tables SQL et catégories initiales.
- `src/repositories/` : requêtes SQLite paramétrées et validation.
- `src/models/` : types TypeScript.
- `src/hooks/` : données partagées et actualisation après chaque écriture.
- `src/utils/` : calculs (montants en centimes, solde, budget, dates).
- `src/services/` : notifications et fichiers.
- `src/screens/` : les six écrans principaux et la page de bienvenue (historique intégré à Transactions).
- `src/components/` : composants réutilisables.
- `src/navigation/` : navigation par onglets.
- `docs/` : rapport, diagrammes UML et scénario de démonstration.

## Tests

`npm test` (Node 22) : tests unitaires de calcul et validation.
`python tests/test_sqlite.py` : tests SQLite du schéma (Python 3).
`npm run typecheck` après installation des dépendances : vérification TypeScript.

Les tests de calcul et SQLite ont été exécutés lors de la préparation du ZIP. L'installation des dépendances, la compilation native et les tests sur téléphone restent à effectuer. Les diagrammes sont en Mermaid, visualisables avec une extension Mermaid dans VS Code ou sur https://mermaid.live (ne pas y envoyer de données personnelles).

## Générer un APK

Avec un compte Expo : `npx eas-cli@latest login`, `npx eas-cli@latest build:configure`, puis `npx eas-cli@latest build -p android --profile preview`. Télécharger l'APK depuis le lien de build si celui-ci réussit. Le fichier eas.json est fourni. Cette étape utilise le service Expo et nécessite Internet ; aucun APK précompilé n'est fourni.

## GitHub

Créer un dépôt vide sur GitHub. Dans le dossier du projet :

```bash
git init
git add .
git commit -m "Premiere version SmartBudget"
git branch -M main
git remote add origin URL_DU_DEPOT
git push -u origin main
```

Remplacer URL_DU_DEPOT par l'adresse réelle. Après test sur téléphone, ajouter ses propres captures dans `docs/captures/` et enregistrer la démonstration. Aucun dépôt ni vidéo n'a été publié automatiquement.


<img width="2160" height="1266" alt="SmartBudget_Diagrammes-2 - Classes drawio" src="https://github.com/user-attachments/assets/48bd4ec1-0224-4d01-a40e-ae261757782d" />

<img width="2160" height="1502" alt="SmartBudget_Diagrammes-1 - Cas d’utilisation drawio" src="https://github.com/user-attachments/assets/cab7eae3-4e70-414e-bebe-d62dd6d796d5" />
