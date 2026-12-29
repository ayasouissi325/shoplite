export const VILLES_MAROC = [
  "Agadir",
  "Casablanca",
  "Chefchaouen",
  "El Jadida",
  "Essaouira",
  "Fès",
  "Kénitra",
  "Marrakech",
  "Meknès",
  "Oujda",
  "Rabat",
  "Safi",
  "Tanger",
  "Tétouan",
];

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email ?? "").trim());
}

export function isValidPhoneMA(phone) {
  const cleaned = String(phone ?? "").replace(/[\s.-]/g, "");
  return /^0[5-7]\d{8}$/.test(cleaned);
}

export function isValidPostalCode(code) {
  return /^\d{5}$/.test(String(code ?? "").trim());
}

/**
 * Valide un numéro de carte bancaire avec l'algorithme de Luhn.
 */
export function isValidLuhn(rawNumber) {
  const digits = String(rawNumber ?? "").replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

/**
 * Vérifie que la date d'expiration (MM/AA) est valide et future.
 */
export function isValidExpiry(rawExpiry) {
  const match = String(rawExpiry ?? "")
    .trim()
    .match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
  if (!match) return false;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  return year > currentYear || (year === currentYear && month >= currentMonth);
}

export function isValidCVV(rawCvv) {
  return /^\d{3}$/.test(String(rawCvv ?? "").trim());
}

export function validateShipping(values) {
  const errors = {};
  if (!values.nomComplet?.trim() || values.nomComplet.trim().length < 3) {
    errors.nomComplet = "Veuillez saisir votre nom complet (3 caractères min.).";
  }
  if (!values.adresse?.trim() || values.adresse.trim().length < 5) {
    errors.adresse = "Veuillez saisir une adresse complète.";
  }
  if (!values.ville?.trim()) {
    errors.ville = "Veuillez sélectionner une ville.";
  }
  if (!isValidPostalCode(values.codePostal)) {
    errors.codePostal = "Code postal invalide (5 chiffres requis).";
  }
  if (!isValidPhoneMA(values.telephone)) {
    errors.telephone = "Numéro invalide (format : 06XXXXXXXX).";
  }
  return errors;
}

export function validatePayment(values) {
  const errors = {};
  if (values.mode === "livraison") return errors;

  if (values.mode === "carte") {
    if (!values.titulaire?.trim() || values.titulaire.trim().length < 3) {
      errors.titulaire = "Nom du titulaire requis.";
    }
    if (!isValidLuhn(values.numero)) {
      errors.numero = "Numéro de carte invalide (algorithme de Luhn).";
    }
    if (!isValidExpiry(values.expiration)) {
      errors.expiration = "Date d'expiration invalide ou dépassée (MM/AA).";
    }
    if (!isValidCVV(values.cvv)) {
      errors.cvv = "Le CVV doit contenir 3 chiffres.";
    }
  } else {
    errors.mode = "Choisissez un mode de paiement.";
  }
  return errors;
}

export function validateRegister(values) {
  const errors = {};
  if (!values.nom?.trim() || values.nom.trim().length < 2) {
    errors.nom = "Le nom doit contenir au moins 2 caractères.";
  }
  if (!isValidEmail(values.email)) {
    errors.email = "Adresse email invalide.";
  }
  if (!values.password || values.password.length < 8) {
    errors.password = "Le mot de passe doit contenir au moins 8 caractères.";
  }
  if (values.confirmation !== values.password) {
    errors.confirmation = "Les mots de passe ne correspondent pas.";
  }
  return errors;
}
