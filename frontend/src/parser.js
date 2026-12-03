const DIGIT_MAP = {
  "೦": "0", "೧": "1", "೨": "2", "೩": "3", "೪": "4",
  "೫": "5", "೬": "6", "೭": "7", "೮": "8", "೯": "9",
  "०": "0", "१": "1", "२": "2", "३": "3", "४": "4",
  "५": "5", "६": "6", "७": "7", "८": "8", "९": "9",
};

const WORD_NUMBERS = [
  ["five thousand", 5000], ["two thousand", 2000], ["one thousand", 1000],
  ["nine hundred", 900], ["eight hundred", 800], ["seven hundred", 700],
  ["six hundred", 600], ["five hundred", 500], ["four hundred", 400],
  ["three hundred", 300], ["two hundred", 200], ["one hundred", 100],
  ["aidu saavira", 5000], ["eradu saavira", 2000],
  ["ಎರಡು ಸಾವಿರ", 2000], ["ಐದು ಸಾವಿರ", 5000],
  ["पांच सौ", 500], ["पाँच सौ", 500], ["चार सौ", 400], ["तीन सौ", 300], ["दो सौ", 200],
  ["दो हजार", 2000], ["दो हज़ार", 2000], ["पांच हजार", 5000],
  ["paanch sau", 500], ["panch sau", 500], ["char sau", 400], ["teen sau", 300], ["do sau", 200],
  ["do hazaar", 2000], ["do hazar", 2000],
  ["ಒಂಬೈನೂರು", 900], ["ಎಂಟುನೂರು", 800], ["ಏಳುನೂರು", 700], ["ಎಳುನೂರು", 700],
  ["ಆರುನೂರು", 600], ["ಐನೂರು", 500], ["ನಾನ್ನೂರು", 400], ["ಮುನ್ನೂರು", 300],
  ["ಇನ್ನೂರು", 200], ["ನೂರು", 100], ["ಸಾವಿರ", 1000],
  ["ತೊಂಬತ್ತು", 90], ["ಎಂಬತ್ತು", 80], ["ಎಪ್ಪತ್ತು", 70], ["ಅರವತ್ತು", 60],
  ["ಐವತ್ತು", 50], ["ನಲವತ್ತು", 40], ["ಮೂವತ್ತು", 30], ["ಇಪ್ಪತ್ತು", 20],
  ["ಹತ್ತು", 10], ["ಒಂಬತ್ತು", 9], ["ಎಂಟು", 8], ["ಏಳು", 7], ["ಆರು", 6],
  ["ಐದು", 5], ["ನಾಲ್ಕು", 4], ["ಮೂರು", 3], ["ಎರಡು", 2], ["ಒಂದು", 1],
  ["ombainooru", 900], ["entunooru", 800], ["elunooru", 700], ["aarunooru", 600],
  ["ainooru", 500], ["naannooru", 400], ["munnooru", 300], ["innooru", 200], ["nooru", 100], ["saavira", 1000],
  ["aivattu", 50], ["nalavattu", 40], ["moovattu", 30], ["ippattu", 20], ["hattu", 10],
  ["aidu", 5], ["naalku", 4], ["mooru", 3], ["eradu", 2], ["ondu", 1],
  ["हज़ार", 1000], ["हजार", 1000], ["सौ", 100], ["पचास", 50], ["चालीस", 40],
  ["तीस", 30], ["बीस", 20], ["दस", 10], ["नौ", 9], ["आठ", 8], ["सात", 7],
  ["छह", 6], ["पाँच", 5], ["पांच", 5], ["चार", 4], ["तीन", 3], ["दो", 2], ["एक", 1],
  ["hazaar", 1000], ["hazar", 1000], ["sau", 100], ["pachas", 50], ["pachaas", 50],
  ["chalis", 40], ["tees", 30], ["bees", 20], ["das", 10],
  ["thousand", 1000], ["hundred", 100], ["ninety", 90], ["eighty", 80], ["seventy", 70],
  ["sixty", 60], ["fifty", 50], ["forty", 40], ["thirty", 30], ["twenty", 20],
  ["fifteen", 15], ["twelve", 12], ["eleven", 11], ["ten", 10], ["nine", 9],
  ["eight", 8], ["seven", 7], ["six", 6], ["five", 5], ["four", 4], ["three", 3], ["two", 2], ["one", 1],
];

const CREDIT_KEYWORDS = [
  "ಉದ್ದರಿ", "ಉದ್ರಿ", "ಖಾತೆ", "ಖಾತೆಗ್", "ಬರೆ", "ಬರೆದುಕೊ", "ಬರ್ಕೊಳ್ಳಿ", "ಹಾಕು", "ಸಾಲ", "ಕೊಟ್ಟೆ", "ಕೊಟ್ಟಿದ್ದೀನಿ",
  "उधार", "खाता", "खाते", "लिख", "लिखो", "चढ़ाओ", "दिया", "दे दो",
  "udhaar", "udhar", "udari", "credit", "lend", "lent", "saala", "sala", "haaku", "haku",
  "bardkoli", "bareduko", "likho", "diya", "khata"
];

const PAYMENT_KEYWORDS = [
  "ಜಮೆ", "ಪಾವತಿ", "ಕೊಟ್ಟರು", "ಕೊಟ್ಟಿದ್ದಾರೆ", "ಬಂತು", "ಸ್ವೀಕರಿಸಲಾಗಿದೆ", "ಫೋನ್ ಪೇ", "ಗೂಗಲ್ ಪೇ", "ನಗದು",
  "जमा", "मिला", "भुगतान", "नकद", "कैश", "आया", "पेमेंट",
  "jama", "paid", "received", "payment", "cash", "gpay", "phonepe", "upi", "mila", "pay",
  "kottiddare", "kottaru", "bantu", "pavathi"
];

const QUERY_KEYWORDS = [
  "ಬಾಕಿ ಎಷ್ಟು", "ಎಷ್ಟು ಬಾಕಿ", "ಎಷ್ಟು ಕೊಡ್ಬೇಕು", "ಖಾತೆ ನೋಡು", "ಬಾಕಿ ಹೇಳು",
  "कितना बाकी", "बाकी कितना", "कितना देना", "खाता दिखाओ", "हिसाब बताओ",
  "how much", "balance", "pending", "kitna baaki", "baaki kitna", "kitna baki",
  "eshtu baaki", "baaki eshtu", "eshtu baki", "check balance", "hisab", "baaki", "baki"
];

const SUMMARY_KEYWORDS = [
  "ಇವತ್ತಿನ", "ಇಂದಿನ", "ಒಟ್ಟು ವ್ಯಾಪಾರ", "ವರದಿ",
  "आज का", "आज की", "दैनिक", "रिपोर्ट", "हिसाब किताब",
  "today summary", "daily summary", "today total", "summary", "turnover",
  "total today", "ivattina", "aaj ka hisab"
];

const CANCEL_KEYWORDS = [
  "cancel", "discard", "never mind", "dont save", "don't save", "stop",
  "ರದ್ದು", "ಬೇಡ", "beda", "raddu",
  "रद्द", "मत करो", "nahi chahiye", "ruko"
];

const STOP_NAME_WORDS = new Set([
  "ge", "avare", "avarige", "avaru", "ko", "ka", "ki", "ke", "ne", "se", "for", "from", "to", "of",
  "rs", "inr", "rupees", "rupee", "rupaayi", "rupai", "rupaye", "rupayi", "rupaay",
  "udhaar", "udhar", "udari", "credit", "saala", "sala", "haaku", "haku", "jama", "paid",
  "payment", "cash", "gpay", "phonepe", "upi", "mila", "diya", "likho", "baaki", "baki",
  "balance", "check", "today", "summary", "correct", "change", "cancel", "make", "it",
  "please", "pls", "add", "record", "entry", "minus", "zero", "and", "the", "a", "an",
  "ಗೆ", "ಅವರಿಗೆ", "ಅವರ", "ರೂಪಾಯಿ", "ಸಾಲ", "ಉದ್ದರಿ", "ಜಮೆ", "ಬಾಕಿ", "ಎಷ್ಟು", "ಹಾಕು",
  "को", "का", "की", "के", "ने", "से", "रुपये", "रुपए", "उधार", "जमा", "बाकी", "कितना", "लिखो"
]);

export function normalizeText(rawText) {
  let out = String(rawText || "").trim();
  out = out.replace(/[೦-೯०-९]/g, (ch) => DIGIT_MAP[ch] ?? ch);
  out = out.replace(/(\d),(?=\d{3}\b)/g, "$1");
  return out;
}

function includesAny(lowerText, keywords) {
  return keywords.some((kw) => lowerText.includes(kw.toLowerCase()));
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function extractAmount(rawText) {
  const text = normalizeText(rawText);
  const lower = text.toLowerCase();

  const negativeMatch = /(?:-\s*(\d+(?:\.\d{1,2})?)|\bminus\s+(\d+(?:\.\d{1,2})?))/i.exec(text);
  if (negativeMatch) {
    return { amount: -Math.abs(Number(negativeMatch[1] || negativeMatch[2])), invalid: true };
  }

  const digitMatch = /(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d{1,2})?)\s*(?:ರೂಪಾಯಿ|ರೊಪಾಯಿ|ರೂ|रुपये|रुपए|rupaayi|rupaye|rupees|rupee|rs)?/i.exec(text);
  if (digitMatch) {
    const val = Number(digitMatch[1]);
    if (!Number.isFinite(val) || val <= 0) {
      return { amount: val, invalid: true };
    }
    return { amount: val, invalid: false };
  }

  if (/\bzero\b|ಸೊನ್ನೆ|शून्य/i.test(lower)) {
    return { amount: 0, invalid: true };
  }

  for (const [word, val] of WORD_NUMBERS) {
    const isAscii = /^[a-z\s]+$/i.test(word);
    if (isAscii) {
      const regex = new RegExp(`\\b${word.replace(/\s+/g, "\\s+")}\\b`, "i");
      if (regex.test(lower)) {
        return { amount: val, invalid: false };
      }
    } else if (text.includes(word)) {
      return { amount: val, invalid: false };
    }
  }

  return { amount: null, invalid: false };
}

export function detectCorrection(rawText) {
  const text = normalizeText(rawText);
  const lower = text.toLowerCase();

  const pairRegex = /(?:correct|change|fix|update|replace)?\s*(-?\d+(?:\.\d{1,2})?)\s*(?:to|into|as|ಬದಲು|badalu|alla|ಅಲ್ಲ|के बदले|की जगह|nahi|ko)\s*(-?\d+(?:\.\d{1,2})?)/i;
  const pairMatch = pairRegex.exec(text);
  if (pairMatch) {
    return {
      isCorrection: true,
      oldAmount: Number(pairMatch[1]),
      newAmount: Number(pairMatch[2]),
    };
  }

  if (/\b(correct|change|fix|make it|update amount)\b|ಬದಲು|बदल/i.test(lower)) {
    const { amount, invalid } = extractAmount(text);
    if (amount !== null) {
      return {
        isCorrection: true,
        oldAmount: null,
        newAmount: invalid ? -Math.abs(amount) : amount,
      };
    }
  }

  return { isCorrection: false, oldAmount: null, newAmount: null };
}

export function matchCustomers(rawText, customers = []) {
  const text = normalizeText(rawText).toLowerCase();
  const tokens = text
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_NAME_WORDS.has(t) && !/^\d+$/.test(t));

  const exactMatches = customers.filter((c) => text.includes(c.name.toLowerCase()));
  if (exactMatches.length > 0) return exactMatches;

  const partMatches = customers.filter((c) => {
    const nameParts = c.name.toLowerCase().split(/\s+/);
    return nameParts.some((part) => part.length >= 3 && tokens.includes(part));
  });
  if (partMatches.length > 0) return partMatches;

  return customers.filter((c) => {
    const nameParts = c.name.toLowerCase().split(/\s+/);
    return nameParts.some((part) =>
      part.length >= 4 && tokens.some((tok) => tok.length >= 4 && levenshtein(part, tok) <= 1)
    );
  });
}

export function extractUnknownCustomerName(rawText) {
  const text = normalizeText(rawText);

  const preParticle = /^([\p{L}]{2,}(?:\s+[\p{L}]{2,})?)\s+(?:ge|avare|avarige|ko|ka|ki|ke|ne|paid|gave|ಗೆ|ಅವರಿಗೆ|को|ने)\b/iu.exec(text);
  if (preParticle) {
    const candidate = preParticle[1].trim();
    if (!STOP_NAME_WORDS.has(candidate.toLowerCase())) {
      return toTitleCase(candidate);
    }
  }

  const postPrep = /\b(?:for|from|to)\s+([\p{L}]{2,})/i.exec(text);
  if (postPrep && !STOP_NAME_WORDS.has(postPrep[1].toLowerCase())) {
    return toTitleCase(postPrep[1]);
  }

  const words = text
    .replace(/[^\p{L}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  for (const w of words) {
    const lw = w.toLowerCase();
    if (lw.length >= 3 && !STOP_NAME_WORDS.has(lw) && !WORD_NUMBERS.some(([numW]) => numW === lw)) {
      return toTitleCase(w);
    }
  }
  return null;
}

function toTitleCase(str) {
  return str
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

export function parseVoiceCommand(rawText, customers = [], pendingPreview = null) {
  const text = normalizeText(rawText);
  const lower = text.toLowerCase();

  if (!text) {
    return { intent: "EMPTY", message: "Please speak or type a command." };
  }

  if (includesAny(lower, CANCEL_KEYWORDS)) {
    return {
      intent: "CANCEL",
      transcript: text,
      message: "Pending transaction cancelled.",
    };
  }

  const correction = detectCorrection(text);
  if (correction.isCorrection) {
    if (!Number.isFinite(correction.newAmount) || correction.newAmount <= 0) {
      return {
        intent: "INVALID_AMOUNT",
        transcript: text,
        message: "Correction rejected: amount must be greater than ₹0.",
      };
    }
    return {
      intent: "CORRECTION",
      transcript: text,
      oldAmount: correction.oldAmount,
      newAmount: correction.newAmount,
      hasPending: Boolean(pendingPreview),
      message: `Updated amount to ₹${correction.newAmount.toLocaleString("en-IN")}. Please confirm before saving.`,
    };
  }

  if (includesAny(lower, SUMMARY_KEYWORDS)) {
    return {
      intent: "SUMMARY",
      transcript: text,
      message: "Fetching today's khata summary from local storage.",
    };
  }

  const matchedCustomers = matchCustomers(text, customers);
  const { amount, invalid: invalidAmount } = extractAmount(text);

  const hasQueryKw = includesAny(lower, QUERY_KEYWORDS);
  const hasPaymentKw = includesAny(lower, PAYMENT_KEYWORDS);
  const hasCreditKw = includesAny(lower, CREDIT_KEYWORDS);

  if (hasQueryKw && amount === null && !hasPaymentKw && !hasCreditKw) {
    if (matchedCustomers.length === 1) {
      return {
        intent: "QUERY",
        transcript: text,
        customer: matchedCustomers[0],
        message: `${matchedCustomers[0].name} has an outstanding balance of ₹${matchedCustomers[0].balance.toLocaleString("en-IN")}.`,
      };
    }
    if (matchedCustomers.length > 1) {
      return {
        intent: "AMBIGUOUS",
        transcript: text,
        originalIntent: "QUERY",
        candidates: matchedCustomers,
        message: `Found ${matchedCustomers.length} matching customers. Please select which customer to check.`,
      };
    }
    const unknownName = extractUnknownCustomerName(text);
    return {
      intent: "UNKNOWN_CUSTOMER",
      transcript: text,
      originalIntent: "QUERY",
      unknownCustomerName: unknownName,
      message: unknownName
        ? `No customer named "${unknownName}" found in your khata.`
        : "Please say which customer's balance you want to check.",
    };
  }

  const type = hasPaymentKw && !hasCreditKw ? "Payment" : "Credit";

  if (invalidAmount || (amount !== null && amount <= 0)) {
    return {
      intent: "INVALID_AMOUNT",
      transcript: text,
      message: "Invalid amount. Please enter an amount greater than ₹0.",
    };
  }

  if (amount === null) {
    return {
      intent: "MISSING_AMOUNT",
      transcript: text,
      matchedCustomers,
      type,
      message: "Could not detect an amount. Please include an amount in rupees (e.g. 500).",
    };
  }

  if (matchedCustomers.length > 1) {
    return {
      intent: "AMBIGUOUS",
      transcript: text,
      originalIntent: "TRANSACTION",
      candidates: matchedCustomers,
      type,
      amount,
      message: `Multiple customers matched. Please choose who this ₹${amount.toLocaleString("en-IN")} ${type.toLowerCase()} is for.`,
    };
  }

  if (matchedCustomers.length === 0) {
    const unknownName = extractUnknownCustomerName(text);
    return {
      intent: "UNKNOWN_CUSTOMER",
      transcript: text,
      originalIntent: "TRANSACTION",
      unknownCustomerName: unknownName,
      type,
      amount,
      message: unknownName
        ? `Customer "${unknownName}" is not in your khata yet. You can add them or pick an existing customer.`
        : "Customer not recognized. Please select a customer from the list.",
    };
  }

  const customer = matchedCustomers[0];
  return {
    intent: "TRANSACTION",
    transcript: text,
    customer,
    type,
    amount,
    message: `Ready to record ₹${amount.toLocaleString("en-IN")} ${type.toLowerCase()} for ${customer.name}.`,
  };
}

export function buildSpokenReply(action, language = "Kannada") {
  const fmt = (n) => Number(n).toLocaleString("en-IN");

  if (action.kind === "SAVED") {
    const { customerName, type, amount, newBalance } = action;
    if (language === "Kannada") {
      return type === "Credit"
        ? `${customerName} ಅವರ ಖಾತೆಗೆ ${fmt(amount)} ರೂಪಾಯಿ ಉದ್ದರಿ ಸೇರಿಸಲಾಗಿದೆ. ಹೊಸ ಬಾಕಿ ${fmt(newBalance)} ರೂಪಾಯಿ.`
        : `${customerName} ಅವರಿಂದ ${fmt(amount)} ರೂಪಾಯಿ ಜಮೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ಉಳಿದ ಬಾಕಿ ${fmt(newBalance)} ರೂಪಾಯಿ.`;
    }
    if (language === "Hindi") {
      return type === "Credit"
        ? `${customerName} के खाते में ${fmt(amount)} रुपये उधार दर्ज किया गया। कुल बाकी ${fmt(newBalance)} रुपये।`
        : `${customerName} से ${fmt(amount)} रुपये जमा प्राप्त हुआ। शेष बाकी ${fmt(newBalance)} रुपये।`;
    }
    return type === "Credit"
      ? `Recorded ₹${fmt(amount)} credit for ${customerName}. New balance is ₹${fmt(newBalance)}.`
      : `Recorded ₹${fmt(amount)} payment from ${customerName}. Remaining balance is ₹${fmt(newBalance)}.`;
  }

  if (action.kind === "QUERY") {
    const { customerName, balance } = action;
    if (language === "Kannada") {
      return `${customerName} ಅವರ ಒಟ್ಟು ಬಾಕಿ ${fmt(balance)} ರೂಪಾಯಿಗಳು.`;
    }
    if (language === "Hindi") {
      return `${customerName} का कुल बाकी ${fmt(balance)} रुपये है।`;
    }
    return `${customerName} has a pending balance of ₹${fmt(balance)}.`;
  }

  if (action.kind === "SUMMARY") {
    const { todayCredit, todayPayments, totalOutstanding } = action;
    if (language === "Kannada") {
      return `ಇಂದಿನ ಉದ್ದರಿ ${fmt(todayCredit)} ರೂಪಾಯಿ, ಇಂದಿನ ಜಮೆ ${fmt(todayPayments)} ರೂಪಾಯಿ, ಒಟ್ಟು ಬಾಕಿ ${fmt(totalOutstanding)} ರೂಪಾಯಿ.`;
    }
    if (language === "Hindi") {
      return `आज का उधार ${fmt(todayCredit)} रुपये, आज की जमा ${fmt(todayPayments)} रुपये, और कुल बाकी ${fmt(totalOutstanding)} रुपये है।`;
    }
    return `Today's credit is ₹${fmt(todayCredit)}, today's payments are ₹${fmt(todayPayments)}, and total outstanding is ₹${fmt(totalOutstanding)}.`;
  }

  if (action.kind === "CANCELLED") {
    if (language === "Kannada") return "ವಹಿವಾಟನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ.";
    if (language === "Hindi") return "लेनदेन रद्द कर दिया गया है।";
    return "Pending transaction cancelled.";
  }

  if (action.kind === "AMBIGUOUS") {
    const names = action.candidates.map((c) => c.name).join(", ");
    if (language === "Kannada") return `ಯಾವ ಗ್ರಾಹಕರು? ${names}?`;
    if (language === "Hindi") return `कौन से ग्राहक? ${names}?`;
    return `Multiple customers found: ${names}. Which customer did you mean?`;
  }

  return action.fallback || "";
}
