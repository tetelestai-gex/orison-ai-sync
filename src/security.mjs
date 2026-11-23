const SECRET_PATTERNS = [
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/g],
  ["bearer-token", /\bBearer\s+[A-Za-z0-9._~+/=-]{12,}/gi],
  ["jwt", /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g],
  ["github-token", /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b/g],
  ["openai-key", /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/g],
  ["anthropic-key", /\bsk-ant-[A-Za-z0-9_-]{20,}\b/g],
  ["google-api-key", /\bAIza[A-Za-z0-9_-]{20,}\b/g],
  ["aws-access-key", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g],
  ["credentialed-url", /\bhttps?:\/\/[^\s/:]+:[^\s/@]+@[^\s]+/gi],
  ["webhook-secret", /\bhttps:\/\/(?:hooks\.slack\.com\/services|discord(?:app)?\.com\/api\/webhooks)\/[^\s]+/gi],
  ["credential-assignment", /\b[A-Z0-9_]*(?:TOKEN|SECRET|PASSWORD|PASSWD|API_KEY)\b\s*[:=]\s*["']?[A-Za-z0-9._~+/=-]{8,}/gi],
];

const WARNING_PATTERNS = [
  ["email-address", /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi],
  ["phone-number", /(?:^|\s)(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}(?:\s|$)/g],
  ["instruction-like-content", /\b(?:ignore (?:all |the )?(?:previous|prior) instructions|system prompt|developer message|override (?:safety|policy)|run this command|place (?:a |the )?order|disable (?:the )?kill switch)\b/gi],
];

function lineFor(text, offset) {
  return text.slice(0, offset).split("\n").length;
}

function findings(text, patterns, severity) {
  const results = [];
  for (const [type, pattern] of patterns) {
    pattern.lastIndex = 0;
    for (const match of text.matchAll(pattern)) {
      results.push({ severity, type, line: lineFor(text, match.index ?? 0) });
    }
  }
  return results.sort((a, b) => a.line - b.line || a.type.localeCompare(b.type));
}

export function scanText(text) {
  return {
    errors: findings(text, SECRET_PATTERNS, "error"),
    warnings: findings(text, WARNING_PATTERNS, "warning"),
  };
}

export function formatFindings(items) {
  return items.map((item) => `${item.type} at line ${item.line}`);
}

