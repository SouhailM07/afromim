import json

with open('messages/fr.json', 'r') as f:
    data = json.load(f)

data['contact'] = {
  "errors": {
    "nameMin": "Le nom doit comporter au moins 2 caractères",
    "invalidEmail": "Adresse email invalide",
    "invalidPhone": "Numéro de téléphone invalide",
    "countryRequired": "Le pays est requis",
    "projectTypeRequired": "Veuillez sélectionner un type de projet",
    "messageMin": "Le message doit comporter au moins 10 caractères"
  },
  "form": {
    "name": "Nom / Prénom *",
    "company": "Entreprise",
    "email": "Email *",
    "phone": "Téléphone *",
    "country": "Pays *",
    "projectType": "Type de projet *",
    "message": "Message *",
    "submit": "Envoyer le message",
    "submitting": "Envoi en cours...",
    "successTitle": "Message envoyé",
    "successMessage": "Nous vous remercions pour votre message. Notre équipe vous contactera dans les plus brefs délais.",
    "selectPlaceholder": "Sélectionner...",
    "options": {
      "consulting": "Conseil",
      "market-study": "Étude de marché",
      "partner-search": "Recherche de partenaire",
      "commercial-rep": "Représentation commerciale",
      "algeria-dev": "Développement en Algérie",
      "other": "Autre"
    }
  }
}

with open('messages/fr.json', 'w') as f:
    json.dump(data, f, indent=2)
