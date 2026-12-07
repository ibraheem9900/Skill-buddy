// Signup-only password complexity rules.
// The backend must enforce the same rule independently (web client validation
// is a UX aid, not a security boundary).
// Note: Unicode-aware so Estonian/Latvian/Lithuanian letters (Õ, Ā, Į, …)
// satisfy the upper/lower case requirements.

export const MIN_PASSWORD_LENGTH = 8;

export type PasswordRule = "uppercase" | "lowercase" | "number";

export const PASSWORD_RULES: { key: PasswordRule; labelKey: string }[] = [
  { key: "uppercase", labelKey: "auth.password.ruleUppercase" },
  { key: "lowercase", labelKey: "auth.password.ruleLowercase" },
  { key: "number", labelKey: "auth.password.ruleNumber" },
];

/** Returns which complexity requirements the password currently satisfies. */
export function checkPassword(password: string): Record<PasswordRule, boolean> {
  return {
    uppercase: /\p{Lu}/u.test(password),
    lowercase: /\p{Ll}/u.test(password),
    number: /\p{Nd}/u.test(password),
  };
}

/** True when every complexity requirement is satisfied (length is checked separately). */
export function isPasswordValid(password: string): boolean {
  const checks = checkPassword(password);
  return checks.uppercase && checks.lowercase && checks.number;
}
