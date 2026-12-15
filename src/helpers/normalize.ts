export function normalize(text: string) {
  return (
    text
      // Fix missing apostrophes in Turkish year suffixes (e.g., "1900de" → "1900'de")
      .replace(/(\d{4})([a-zA-ZçğıöşüÇĞIİÖŞÜ]+)/g, "$1'$2")

      // Convert [] and {} to ()
      .replace(/\[/g, "(")
      .replace(/\]/g, ")")
      .replace(/\{/g, "(")
      .replace(/\}/g, ")")

      // Replace stars
      .replace(/\*/g, "")

      // Replace all line ending characters
      .replace(/\r?\n/g, " ")

      // Add proper spacing around parentheses - if we decide to keep parentheses
      // .replace(/(\S)\(/g, "$1 (")
      // .replace(/\)(\S)/g, ") $1")

      // Removes parentheses and everything inside them
      .replace(/\([^)]*\)/g, "")

      // Remove spaces before punctuation
      .replace(/\s+([.!?])/g, "$1")

      // Convert Turkish ordinals to dot notation (e.g., "1inci" → "1.")
      .replace(/\b(\d+)\.?\s*(inci|ıncı|uncu|üncu|nci|ncı|ncu|ncü)\b/gi, "$1.")

      // Normalize all apostrophe-like characters
      .replace(/[''‛‚`´]/g, "'")

      // Replace tabs with spaces
      .replace(/[ \t]+/g, " ")

      // Replace multiple spaces with single space
      .replace(/\s{2,}/g, " ")
  );
}
