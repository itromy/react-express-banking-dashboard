
export const isValidIban = (iban: string): boolean => {
  // Leerzeichen entfernen und Großbuchstaben
  const normalized = iban.replace(/\s/g, "").toUpperCase();

  // Grundformat prüfen
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(normalized)) {
    return false;
  }

  // Länderkennung und Prüfziffer ans Ende verschieben
  const rearranged = normalized.slice(4) + normalized.slice(0, 4);

  // Buchstaben in Zahlen umwandeln (A = 10, B = 11 ...)
  const numericIban = [...rearranged]
    .map(char =>
      /[A-Z]/.test(char)
        ? (char.charCodeAt(0) - 55).toString()
        : char
    )
    .join("");

  // MOD-97-Prüfung
  let remainder = 0;

  for (const digit of numericIban) {
    remainder = (remainder * 10 + Number(digit)) % 97;
  }

  return remainder === 1;
};
