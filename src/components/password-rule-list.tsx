import { Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { PASSWORD_RULES, checkPassword } from "@/lib/password-rules";

/**
 * Live checklist shown under the signup password field. Turns each requirement
 * green as it is satisfied. Uses existing theme tokens only.
 */
export function PasswordRuleList({ password }: { password: string }) {
  const { t } = useI18n();
  const checks = checkPassword(password);

  return (
    <ul className="mt-2 space-y-1" aria-live="polite">
      {PASSWORD_RULES.map((rule) => {
        const satisfied = checks[rule.key];
        return (
          <li
            key={rule.key}
            className={`flex items-center gap-1.5 text-xs ${
              satisfied ? "text-primary" : "text-muted-foreground"
            }`}
          >
            {satisfied ? (
              <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{t(rule.labelKey)}</span>
            <span className="sr-only">
              {satisfied ? t("auth.password.ruleMet") : t("auth.password.ruleNotMet")}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
