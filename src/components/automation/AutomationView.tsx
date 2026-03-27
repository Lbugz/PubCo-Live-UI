import React from 'react';
import { AlertTriangle, CheckCircle2, Clock3, RefreshCw, ShieldAlert, Timer, XCircle } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { StatsCard } from '../common/StatsCard';

type JobStatus = 'completed' | 'running' | 'pending' | 'failed';

interface PipelineJob {
  name: string;
  status: JobStatus;
  startedAt: string;
  duration: string;
  progress?: string;
  details: string;
}

const lastRunSummary = {
  weekLabel: 'Week of Mar 22, 2026',
  runId: 'weekly-2026-03-22-1400-utc',
  schedulerState: 'Disabled',
  completedAt: 'Mar 21, 2026 18:07 UTC',
  totalSongsSeen: 15160,
  totalSongsUpdated: 12856,
  totalWritersUpdated: 11024,
  contactsRecalculated: 0,
  digestSnapshotsWritten: 0,
  failedRetries: 3
};

const jobs: PipelineJob[] = [
  {
    name: 'Playlist Scrape',
    status: 'completed',
    startedAt: 'Mar 22, 2026 14:00 UTC',
    duration: '7m 59s',
    details: 'Discovered new tracks from Spotify playlists.'
  },
  {
    name: 'Performance Refresh',
    status: 'running',
    startedAt: 'Mar 22, 2026 14:08 UTC',
    duration: '6d+',
    progress: '12,856 / 15,160 (85%)',
    details: 'Refreshing Chartmetric velocity for all tracks.'
  },
  {
    name: 'Contact Velocity',
    status: 'pending',
    startedAt: 'Not started',
    duration: '—',
    details: 'Waiting on Performance Refresh completion gate.'
  },
  {
    name: 'Digest Snapshot',
    status: 'pending',
    startedAt: 'Not started',
    duration: '—',
    details: 'Queued after Contact Velocity.'
  }
];

const likelyFailurePoints = [
  {
    title: 'Scheduler is disabled',
    severity: 'critical',
    detail:
      'The automation panel shows Scheduler Disabled, which blocks the next weekly trigger and causes stale in-progress runs to accumulate.'
  },
  {
    title: 'Long-running refresh exceeds weekly window',
    severity: 'high',
    detail:
      'Performance Refresh has been running for ~6 days. The downstream jobs are strictly sequential, so Contact Velocity and Digest Snapshot never execute.'
  },
  {
    title: 'Retry queue saturation',
    severity: 'medium',
    detail:
      'Failed enrichment retries remain in queue, indicating partial failures that likely reduce writer/contact completeness.'
  }
];

function statusTone(status: JobStatus) {
  switch (status) {
    case 'completed':
      return <StatusBadge status="Completed" />;
    case 'running':
      return <StatusBadge status="Running" />;
    case 'failed':
      return <StatusBadge status="Error" />;
    case 'pending':
    default:
      return <StatusBadge status="Pending" />;
  }
}

export function AutomationView() {
  return (
    <div className="space-y-6 animate-slide-up">
      <div className="rounded-2xl border border-warning/30 bg-warning/10 p-4 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-warning mt-0.5" />
        <div>
          <h2 className="text-textPrimary font-semibold">Weekly pipeline health warning</h2>
          <p className="text-sm text-textSecondary mt-1">
            Last successful completion was before the current run. The active run is blocked at Performance Refresh,
            and the scheduler is currently disabled.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Songs (Seen)"
          value={lastRunSummary.totalSongsSeen.toLocaleString()}
          icon={<RefreshCw className="h-6 w-6 text-primary" />}
          color="bg-primary/20"
          subtitle="During latest run"
        />
        <StatsCard
          title="Songs Updated"
          value={lastRunSummary.totalSongsUpdated.toLocaleString()}
          icon={<CheckCircle2 className="h-6 w-6 text-success" />}
          color="bg-success/20"
          subtitle="Performance refresh"
        />
        <StatsCard
          title="Writers Updated"
          value={lastRunSummary.totalWritersUpdated.toLocaleString()}
          icon={<Clock3 className="h-6 w-6 text-secondary" />}
          color="bg-secondary/20"
          subtitle="From enrichment retries"
        />
        <StatsCard
          title="Failed Retries"
          value={String(lastRunSummary.failedRetries)}
          icon={<XCircle className="h-6 w-6 text-error" />}
          color="bg-error/20"
          subtitle="Needs manual replay"
        />
      </div>

      <section className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-textPrimary">Last run report</h3>
          <span className="text-xs text-textSecondary">Run ID: {lastRunSummary.runId}</span>
        </div>
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-textSecondary">Window</p>
            <p className="text-textPrimary font-medium mt-1">{lastRunSummary.weekLabel}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-textSecondary">Scheduler</p>
            <p className="text-textPrimary font-medium mt-1">{lastRunSummary.schedulerState}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-textSecondary">Last completion</p>
            <p className="text-textPrimary font-medium mt-1">{lastRunSummary.completedAt}</p>
          </div>
        </div>
      </section>

      <section className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10">
          <h3 className="text-lg font-semibold text-textPrimary">Pipeline step status</h3>
        </div>
        <div className="divide-y divide-white/10">
          {jobs.map((job) => (
            <div key={job.name} className="px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div>
                <p className="font-medium text-textPrimary">{job.name}</p>
                <p className="text-xs text-textSecondary mt-1">{job.details}</p>
              </div>
              <div>{statusTone(job.status)}</div>
              <div className="text-sm text-textSecondary">Started: {job.startedAt}</div>
              <div className="text-sm text-textSecondary">
                {job.progress ? <span className="font-medium text-textPrimary">{job.progress}</span> : <span>Duration: {job.duration}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <h3 className="text-lg font-semibold text-textPrimary">Likely failure causes</h3>
        </div>
        <div className="p-6 space-y-4">
          {likelyFailurePoints.map((issue) => (
            <div key={issue.title} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2">
                <StatusBadge status={issue.severity} size="sm" />
                <p className="font-medium text-textPrimary">{issue.title}</p>
              </div>
              <p className="text-sm text-textSecondary mt-2">{issue.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-textPrimary">Immediate actions</h3>
        <ul className="mt-3 space-y-2 text-sm text-textSecondary list-disc pl-5">
          <li>Re-enable scheduler and enforce single-active-run lock before next Friday 14:00 UTC trigger.</li>
          <li>Break Performance Refresh into smaller batches and checkpoint every 1,000 tracks.</li>
          <li>Add hard timeout + alert for jobs running longer than 12 hours.</li>
          <li>Run a one-time backfill for Contact Velocity and Digest Snapshot after refresh finalizes.</li>
        </ul>
        <div className="mt-4 flex items-center gap-2 text-xs text-textSecondary">
          <Timer className="h-4 w-4" />
          Generated from currently available automation telemetry in UI state.
        </div>
      </section>
    </div>
  );
}
