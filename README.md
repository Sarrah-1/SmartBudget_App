# SmartBudget

SmartBudget est une application mobile de gestion des finances personnelles. Elle permet de suivre les dépenses et les revenus, de gérer les budgets et de mieux comprendre ses habitudes financières grâce aux statistiques.

Ce projet étudiant a été développé avec React Native, Expo et TypeScript. Les données sont enregistrées localement dans SQLite, sans compte utilisateur ni serveur distant.

## Télécharger l'application

[**Télécharger SmartBudget.apk — version 1.0.0**](https://github.com/Sarrah-1/SmartBudget_App/releases/download/v1.0.0/SmartBudget.apk)

L'APK est destiné aux téléphones Android. Il permet d'utiliser l'application sans Expo Go ni ordinateur. Sur iPhone, le projet peut être lancé avec Expo Go compatible avec le SDK 58.

## Fonctionnalités

- Tableau de bord : solde disponible, revenus, dépenses et taux d'épargne.
- Ajout, modification et suppression des dépenses et des revenus.
- Gestion des catégories personnalisées.
- Recherche et filtrage de l'historique des transactions.
- Budgets mensuels globaux ou par catégorie, avec alertes aux seuils de 80 % et 100 %.
- Statistiques journalières, hebdomadaires, mensuelles et annuelles.
- Graphiques de répartition des dépenses et d'évolution du solde.
- Thème clair et sombre, choix de la devise d'affichage (sans conversion).
- Export CSV, sauvegarde et restauration des données.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| React Native | Développement de l'application mobile |
| Expo SDK 58 | Exécution et compilation du projet |
| TypeScript | Langage de programmation |
| Expo SQLite | Stockage local des données |
| React Navigation | Navigation entre les écrans |
| React Native Paper | Composants d'interface |
| React Native Gifted Charts | Graphiques et statistiques |
| Expo Notifications | Alertes de budget |
| EAS Build | Génération de l'APK Android |
| Git et GitHub | Gestion et partage du code source |

## Captures d'écran

| Tableau de bord | Transactions |
| :---: | :---: |
| <img src="docs/captures/accueil.png" width="240" alt="Tableau de bord SmartBudget"> | <img src="docs/captures/transactions.png" width="240" alt="Écran des transactions"> |

## Conception UML

### Diagramme de cas d'utilisation

Ce diagramme présente les principales fonctionnalités accessibles à l'utilisateur.

![Diagramme de cas d'utilisation](docs/diagramme_cas_utilisation.png)

### Diagramme de classes

Ce diagramme représente les entités Categorie, Transaction et Budget, leurs relations et le type TypeTransaction, qui distingue les revenus des dépenses.

![Diagramme de classes](docs/diagramme_classes.png)

## Base de données

La base SQLite contient trois tables principales :

| Table | Rôle |
| --- | --- |
| `categories` | Stocker les catégories des revenus et des dépenses |
| `transactions` | Enregistrer les opérations financières |
| `budgets` | Stocker les limites de dépenses mensuelles |

Les montants sont enregistrés en centimes pour éviter les erreurs d'arrondi. Les statistiques sont calculées à partir des transactions enregistrées. Le solde correspond à la différence entre les revenus et les dépenses.

## Organisation du projet

```text
SmartBudget_App/
├── src/
│   ├── components/     # Composants réutilisables
│   ├── database/       # Base de données SQLite
│   ├── hooks/          # Gestion des données partagées
│   ├── models/         # Types TypeScript
│   ├── navigation/     # Navigation
│   ├── repositories/   # Requêtes SQL
│   ├── screens/        # Écrans de l'application
│   ├── services/       # Notifications et fichiers
│   └── utils/          # Fonctions de calcul
├── tests/              # Tests automatisés
├── App.tsx             # Composant principal
├── app.json            # Configuration Expo
├── eas.json            # Configuration EAS Build
└── package.json        # Dépendances et scripts
```

## Installation et exécution

Prérequis : Node.js compatible avec Expo SDK 58, npm, Git et Expo Go compatible avec le SDK 58 (pour tester sur téléphone).

```bash
git clone https://github.com/Sarrah-1/SmartBudget_App.git
cd SmartBudget_App
npm ci
npx expo start
```

Scanner le QR code avec Expo Go sur Android ou l'appareil photo sur iPhone. Le téléphone et l'ordinateur doivent être sur le même réseau pour une connexion locale.

En cas de problème de connexion :

```bash
npx expo start --tunnel
```

Internet est nécessaire pour installer les dépendances et charger le projet en développement. Une fois l'APK installé, la gestion des données locales ne nécessite pas de serveur distant.

## Tests

```bash
npm test
npm run typecheck
```

Des tests SQLite sont également disponibles avec Python 3 :

```bash
python tests/test_sqlite.py
```

Les fonctionnalités ont été testées sur iPhone avec Expo Go. La compilation de l'APK Android a réussi avec EAS Build ; son installation sur un téléphone Android reste à vérifier.

## Génération de l'APK

Avec un compte Expo et EAS CLI :

```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

L'APK déjà généré est disponible dans la section [Releases](https://github.com/Sarrah-1/SmartBudget_App/releases).

## Conclusion

SmartBudget propose une interface simple pour gérer ses finances personnelles. Ce projet permet de mettre en pratique le développement mobile, la navigation, la gestion d'une base de données locale et la visualisation des données.

<img width="2160" height="1266" alt="SmartBudget_Diagrammes-2 - Classes drawio" src="https://github.com/user-attachments/assets/48bd4ec1-0224-4d01-a40e-ae261757782d" />

<img width="2160" height="1502" alt="SmartBudget_Diagrammes-1 - Cas d’utilisation drawio" src="https://github.com/user-attachments/assets/cab7eae3-4e70-414e-bebe-d62dd6d796d5" />
