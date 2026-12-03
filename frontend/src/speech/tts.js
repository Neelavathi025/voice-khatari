const LANG_TAGS = {
  Kannada: ["kn-IN", "kn"],
  Hindi: ["hi-IN", "hi"],
  English: ["en-IN", "en-GB", "en-US", "en"],
};

export function isTtsSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function getLocalVoices() {
  if (!isTtsSupported()) return [];
  return window.speechSynthesis.getVoices();
}

export function pickVoiceForLanguage(language = "Kannada") {
  const voices = getLocalVoices();
  if (!voices.length) return null;

  const preferredTags = LANG_TAGS[language] || LANG_TAGS.English;

  for (const tag of preferredTags) {
    const localMatch = voices.find(
      (v) => v.localService && v.lang?.toLowerCase().startsWith(tag.toLowerCase())
    );
    if (localMatch) return localMatch;
  }

  for (const tag of preferredTags) {
    const anyMatch = voices.find((v) =>
      v.lang?.toLowerCase().startsWith(tag.toLowerCase())
    );
    if (anyMatch) return anyMatch;
  }

  return voices.find((v) => v.localService && v.lang?.startsWith("en")) || voices[0];
}

export function getVoiceSupportSummary() {
  const voices = getLocalVoices();
  const hasLang = (prefix) =>
    voices.some((v) => v.lang?.toLowerCase().startsWith(prefix));

  return {
    total: voices.length,
    localCount: voices.filter((v) => v.localService).length,
    kannada: hasLang("kn"),
    hindi: hasLang("hi"),
    english: hasLang("en"),
  };
}

export function speakLocal(text, language = "Kannada", enabled = true) {
  if (!enabled || !text || !isTtsSupported()) return false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickVoiceForLanguage(language);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = LANG_TAGS[language]?.[0] || "en-IN";
    }
    utterance.rate = 0.96;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
