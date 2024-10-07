# API Server

Ce document fournit des exemples d'utilisation de l'API en utilisant curl pour différentes opérations telles que l'authentification, la gestion des composants, et la configuration des actions/réactions.

## Authentification

### Connexion de l'utilisateur

Pour se connecter, envoyez une requête POST à l'endpoint /login avec l'email et le mot de passe de l'utilisateur.

**Exemple avec curl:**

``` bash
curl -X POST http://localhost:4242/login \
-H "Content-Type: application/json" \
-d '{"email": "test@mail.com", "password": "123456"}'
```

**Réponse:**
``` bash
{
  "message": "Connexion réussie pour test@mail.com.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
**Note:** Le token reçu doit être utilisé pour l'authentification dans toutes les requêtes suivantes en tant que jeton d'autorisation.

##  Gestion des utilisateurs

### Obtenir les informations d'un utilisateur

Envoyez une requête GET à /user pour récupérer les informations d'un utilisateur connecté.

**Exemple avec curl:**
``` bash
curl http://localhost:4242/user \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>"
```
**Réponse:**
``` bash
{
  "message": "Informations utilisateur récupérées avec succès.",
  "userInfo": [
    {
      "id": 1,
      "name": "test",
      "email": "test@mail.com",
      "password": "$2a$10$...",
      "created_at": "2024-10-07T14:07:46.000Z"
    }
  ]
}
```

## Gestion des composants

### Obtenir la liste des services disponibles

Envoyez une requête GET à /components pour obtenir tous les services disponibles.

**Exemple avec curl:**
```bash
curl http://localhost:4242/components \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>"
```

**Réponse:**
```bash
["gmail", "discord"]
```

### Obtenir les détails d'un service

Pour obtenir des informations détaillées sur un service, envoyez une requête GET à /components/{service_name}.

**Exemple avec curl:**
```bash
curl http://localhost:4242/components/gmail \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>"
```
**Réponse:**
```bash
[
  {
    "id": 1,
    "component": "gmail",
    "name": "sendmail",
    "action": "sendMail",
    "params": "[{\"name\":\"to\",\"type\":\"string\"},{\"name\":\"subject\",\"type\":\"string\"},{\"name\":\"body\",\"type\":\"string\"}]"
  },
  {
    "id": 2,
    "component": "gmail",
    "name": "waitemail",
    "action": "checkNewEmails",
    "params": "[]"
  }
]
```

### Vérifier le statut d'un service

Envoyez une requête GET à /components/{service_name}/status pour vérifier si un service est connecté.

**Exemple avec curl:**
```bash
curl http://localhost:4242/components/gmail/status \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>"
```
**Réponse:**
```bash
{"message":"connected"}
```

### Se connecter à un service

Pour connecter un utilisateur à Gmail, envoyez une requête POST à /components/gmail/connect avec les informations d'identification OAuth.

**Exemple avec curl:**
```bash
curl -X POST http://localhost:4242/components/gmail/connect \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>" \
-d '{
    "client_id": "...",
    "project_id": "...",
    "auth_uri": "...",
    "token_uri": "...",
    "auth_provider_x509_cert_url":"...",
    "client_secret":"...",
    "redirect_uris":["http://localhost:4242/oauth2callback"]
}'
```
**Réponse:**
```bash
{
  "authUrl": "https://accounts.google.com/o/oauth2/v2/auth?..."
}
```

### Se déconnecter d'un service

Pour déconnecter un utilisateur de Gmail, envoyez une requête GET à /components/gmail/disconnect.

**Exemple avec curl:**
```bash
curl http://localhost:4242/components/gmail/disconnect \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>"
```
**Réponse:**
```bash
{"message":"Token supprimé"}
```

## Gestion des Actions/Réactions

### Ajouter une action/réaction

Envoyez une requête POST à /setActionReaction pour créer une action/réaction.

**Exemple avec curl:**
```bash
curl -X POST http://localhost:4242/setActionReaction \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>" \
-d '[
  {"name": "1"},
  {"action_id": "1", "component": "2", "params": "spam"},
  {"action_id": "2", "component": "1", "params":  [{"to": "email@example.com"}, {"subject": "test"}, {"body": "message"}]},
  {"link": {"1": ["2"]}}
]'
```
**Réponse:**
```bash
{"message":"Action Reaction set"}
```

### Supprimer une action/réaction

Envoyez une requête POST à /removeActionReaction pour supprimer une action/réaction.

**Exemple avec curl:**
```bash
curl -X POST http://localhost:4242/removeActionReaction \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>" \
-d '{"name": "1"}'
```
**Réponse:**
```bash
{"message":"Action Reaction removed"}
```

### Obtenir toutes les actions/réactions

Envoyez une requête POST à /getAllActionReaction pour obtenir la liste complète des actions/réactions.

**Exemple avec curl:**
```bash
curl -X POST http://localhost:4242/getAllActionReaction \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>
```
**Réponse:**
```bash
[
  {
    "id": 2,
    "user_id": 1,
    "user_mail": "test@mail.com",
    "name": "1",
    "assignments": [
      {"action_id": "1", "component": "2", "params": "spam"},
      {"action_id": "2", "component": "1", "params": [{"to": "email@example.com"}, {"subject": "test"}, {"body": "message"}]}
    ],
    "links": {"1": ["2"]},
    "created_at": "2024-10-07T14:28:26.000Z"
  }
]
```

### Obtenir les détails d'une action/réaction spécifique

Envoyez une requête POST à /getActionReaction pour obtenir les détails d'une action/réaction spécifique.

**Exemple avec curl:**
```bash
curl -X POST http://localhost:4242/getActionReaction \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <your_token>" \
-d '{"name": "1"}'
```
**Réponse:**
```bash
[
  {
    "id": 2,
    "user_id": 1,
    "user_mail": "test@mail.com",
    "name": "1",
    "assignments": [
      {"action_id": "1", "component": "2", "params": "spam"},
      {"action_id": "2", "component": "1", "params": [{"to": "email@example.com"}, {"subject": "test"}, {"body": "message"}]}
    ],
    "links": {"1": ["2"]},
    "created_at": "2024-10-07T14:28:26.000Z"
  }
]
```

Ce README offre des exemples détaillés et pratiques pour interagir avec l'API. Assurez-vous d'utiliser les bons tokens dans chaque requête pour authentifier l'utilisateur.
