# Application Dashboard

Application web full-stack dédiée au suivi et à l'organisation de la recherche d'emploi (CRM candidat). Elle permet de centraliser les offres, de structurer les candidatures et de suivre les relances depuis une interface unique.

> **Statut du projet :** En cours de développement actif.

## Fonctionnalités implémentées

- **Authentification sécurisée :** inscription, connexion par email/mot de passe avec rotation de tokens JWT (Access / Refresh) et connexion via Google OAuth2.
- **Capture et analyse d'offres par IA :** collage d'une offre d'emploi brute et extraction automatique des informations clés (poste, entreprise, compétences, contrat) via l'API Groq (`llama-3.3-70b-versatile`), suivie d'une validation manuelle avant enregistrement en base de données.
- **Gestion des candidatures :** création, modification et suivi de l'avancement des offres enregistrées.
- **Tests End-to-End :** scénarios de tests automatisés avec Cypress (connexion et création d'offres).

## Roadmap (en cours / prévu)

- **Suivi d'activité :** tableau de bord statistique et gestion des relances.
- **Atelier de rédaction :** gestion de modèles de mails et de lettres de motivation.
- **Portfolio candidat :** génération d'un CV interactif personnalisable.
- **Déploiement :** mise en production conteneurisée via Docker.

## Stack technique

- **Front-end :** React, TypeScript, Tailwind CSS, daisyUI, React Router, Zustand, TanStack Query, React Hook Form, Zod, Axios
- **Back-end :** NestJS, TypeScript, Prisma ORM
- **Base de données :** MySQL
- **IA :** API Groq (`llama-3.3-70b-versatile`)
- **Tests & Outils :** Cypress (E2E), Docker, Git

## Aperçu

à venir.

## Installation en local

## Installation en local

> **Prérequis :** Le serveur back-end doit être installé et lancé au préalable. Il est disponible sur le dépôt [application-dashboard-backend](https://github.com/Xiious/application-dashboard-backend).

1. Cloner le dépôt :
   `git clone https://github.com/Xiious/application-dashboard-frontend.git`
2. Accéder au dossier du projet :
   `cd application-dashboard-frontend`
3. Installer les dépendances :
   `npm install`
4. Copier le fichier `.env.example` en `.env` et renseigner les variables d'environnement (URL de l'API et identifiants Google OAuth).
5. Lancer le serveur de développement front-end :
   `npm run dev`
