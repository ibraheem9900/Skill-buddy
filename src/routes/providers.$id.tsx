import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { SERVICES } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Star, UserRound } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/providers/$id")({
  head: ({ params }) => ({
    meta: [{ title: `Provider — SkillBuddy` }, { name: "description", content: `Provider profile ${params.id}` }],
  }),
  component: ProviderPage,
});

/**
 * Services in the seed no longer carry invented provider identities, and the
 * backend has no public provider-profile endpoint yet, so there is nothing real
 * to render here. Instead of showing a blank avatar and made-up ratings, the
 * page offers the real services that exist.
 */
function ProviderPage() {
  const { t } = useI18n();

  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center shadow-card">
          <UserRound className="mb-3 h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
          <h1 className="text-xl font-extrabold">{t("provider.unavailable.title")}</h1>
          <p className="mt-2 max-w-md text-sm text-muted-foreground">{t("provider.unavailable.desc")}</p>
          <Button asChild className="mt-6">
            <Link to="/services">{t("nav.services")}</Link>
          </Button>
        </div>

        <div className="mt-10">
          <h2 className="mb-5 text-2xl font-extrabold">{t("sec.popularServices")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICES.slice(0, 4).map((s) => (
              <Link key={s.id} to="/services/$id" params={{ id: s.slug }} className="flex gap-4 rounded-2xl border border-border bg-card p-4 transition hover:border-primary">
                <img src={s.image} alt="" className="h-24 w-24 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="line-clamp-1 font-semibold">{s.title}</h3>
                  <div className="mt-1 flex items-center gap-1 text-xs"><Star className="h-3 w-3 fill-warning text-warning" />{s.rating} <span className="text-muted-foreground">({s.reviewCount})</span></div>
                  <div className="mt-2 font-mono font-bold">${s.price}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
