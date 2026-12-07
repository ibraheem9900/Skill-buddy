import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { MessageSquare } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Messages — SkillBuddy" }] }),
  component: Chat,
});

/**
 * The backend has no messaging endpoints yet, so there is no conversation data
 * to show. The page used to render invented contacts with stock avatars; it now
 * shows an empty state instead of fabricated people.
 */
function Chat() {
  const { t } = useI18n();
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center shadow-card">
          <MessageSquare className="mb-3 h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
          <p className="text-sm font-medium text-muted-foreground">{t("chat.empty.title")}</p>
          <p className="mt-1 max-w-md text-xs text-muted-foreground/70">{t("chat.empty.desc")}</p>
        </div>
      </div>
    </SiteShell>
  );
}
