import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Loader2, ArrowRight, Inbox } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { jobsApi, type Job } from "@/lib/jobs-api";
import { QRDownloadModal } from "@/components/qr-download-modal";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Available Jobs — SkillBuddy" },
      { name: "description", content: "Browse open job postings across cleaning, plumbing, repairs, beauty, and more. Apply through the SkillBuddy app." },
      { property: "og:title", content: "Available Jobs — SkillBuddy" },
      { property: "og:description", content: "Find open work in your area. Verified clients, fair budgets." },
    ],
  }),
  component: JobsPage,
});

type LoadState = "loading" | "ready" | "failed";

function JobsPage() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<LoadState>("loading");
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    let cancelled = false;
    jobsApi
      .list()
      .then((rows) => {
        if (cancelled) return;
        setJobs(rows);
        setState("ready");
      })
      .catch(() => {
        // 401 for guests and network/CORS failures both land here: show the
        // empty state instead of inventing listings.
        if (cancelled) return;
        setJobs([]);
        setState("failed");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const showList = state === "ready" && jobs.length > 0;

  return (
    <SiteShell>
      <div className="border-b border-border bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{t("jobs.title")}</h1>
          <p className="mt-2 text-muted-foreground">
            {showList ? (
              <>
                <span className="font-mono font-bold text-foreground">{jobs.length}</span> {t("jobs.openJobs")}
              </>
            ) : (
              t("jobs.empty.desc")
            )}
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {state === "loading" && (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-border bg-card py-16 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{t("jobs.loading")}</span>
          </div>
        )}

        {state !== "loading" && !showList && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/30 py-16 text-center">
            <Inbox className="mb-3 h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
            <p className="text-sm font-medium text-muted-foreground">{t("jobs.empty.title")}</p>
            <p className="mt-1 max-w-md text-xs text-muted-foreground/70">{t("jobs.empty.desc")}</p>
          </div>
        )}

        {showList && (
          <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((j, i) => (
              <JobCard key={j.id} job={j} index={i} onApply={() => setOpen(true)} />
            ))}
          </div>
        )}
      </div>
      <QRDownloadModal
        open={open}
        onOpenChange={setOpen}
        title={t("jobs.qr.title")}
        message={t("jobs.qr.message")}
      />
    </SiteShell>
  );
}

function JobCard({ job, index, onApply }: { job: Job; index: number; onApply: () => void }) {
  const { t } = useI18n();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:shadow-elegant"
    >
      <div className="flex items-start justify-between gap-3">
        <Badge variant="secondary">{job.status}</Badge>
        <Badge
          className={
            job.requestType === "URGENT"
              ? "bg-destructive text-destructive-foreground"
              : "bg-primary/15 text-primary"
          }
        >
          {t(`jobs.urgency.${job.requestType.toLowerCase()}`)}
        </Badge>
      </div>
      <h3 className="mt-3 font-display text-lg font-bold leading-snug">{job.title}</h3>
      <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
        {job.createdAt && (
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {t("jobs.posted")} {formatAgo(job.createdAt, t)}
          </div>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between border-t border-border pt-4">
        <div>
          {job.price != null && (
            <>
              <div className="text-xs text-muted-foreground">{t("jobs.budget")}</div>
              <div className="font-mono text-lg font-bold text-primary">€{job.price}</div>
            </>
          )}
        </div>
        <Button size="sm" onClick={onApply} className="gap-1">
          {t("jobs.apply")} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </motion.div>
  );
}

/** Relative "posted" label based on the real created_at timestamp. */
function formatAgo(iso: string, t: (k: string) => string) {
  const created = Date.parse(iso);
  if (Number.isNaN(created)) return "";
  const hours = Math.max(0, Math.floor((Date.now() - created) / 3_600_000));
  if (hours < 1) return t("jobs.justNow");
  if (hours < 24) return `${hours}${t("jobs.hoursAgo")}`;
  const days = Math.floor(hours / 24);
  return `${days}${t("jobs.daysAgo")}`;
}
