// These words and the texts that match the time pattern usually found in location-spesific information
// such as visiting hours. We remove these sentences to not provide data that might be incorrect.
const excludedWords = ["hafta içi", "rutin", "saatleri", "ücretsiz"] as const;
const timePattern =
  /\b(?:saat\s*)?\d{1,2}[:.]\d{2}\b|\bsaat\s+\d{1,2}\b|\b\d{1,2}(?:'|’)?(?:de|da|te|ta)\b|\b(?:sabah|öğleden sonra|akşam|gece)\s+\d{1,2}\b/i;

export function filter(text: string) {
  return (
    text
      // Before filtering out the sentences, we normalize spesific entries found.
      // Please open any issue for any data that fit here.
      .replace("Mektebi adını almıştı", "Mektebi adını almıştır.")

      // Split each sentence
      .split(/(?<=[.!?])\s+/)
      .filter(
        (sentence) =>
          // Remove senteces containing any time value.
          !timePattern.test(sentence) &&
          // Remove sentences containing the excluded words.
          !excludedWords.some((word) => sentence.toLocaleLowerCase("tr-TR").includes(word.toLocaleLowerCase("tr-TR"))),
      )
      .join(" ")
      .trim()
  );
}
