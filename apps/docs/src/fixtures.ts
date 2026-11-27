/** Sample data shared by stories and the introduction page. Fictional workloads, no real systems. */

export type JobStatus = 'protected' | 'running' | 'degraded' | 'failed';

export interface Workload {
  id: string;
  name: string;
  kind: 'VM' | 'Database' | 'File share' | 'SaaS';
  region: string;
  sizeGb: number;
  lastBackup: Date;
  status: JobStatus;
}

const base = new Date('2026-11-27T09:00:00Z').getTime();
const minutesAgo = (m: number) => new Date(base - m * 60_000);

export const workloads: Workload[] = [
  { id: 'wl-0142', name: 'vm-prod-042', kind: 'VM', region: 'us-east-1', sizeGb: 320, lastBackup: minutesAgo(12), status: 'protected' },
  { id: 'wl-0217', name: 'orders-postgres', kind: 'Database', region: 'eu-west-1', sizeGb: 1240, lastBackup: minutesAgo(3), status: 'running' },
  { id: 'wl-0388', name: 'hr-files', kind: 'File share', region: 'us-east-1', sizeGb: 86, lastBackup: minutesAgo(190), status: 'degraded' },
  { id: 'wl-0401', name: 'billing-api-vm', kind: 'VM', region: 'ap-south-1', sizeGb: 210, lastBackup: minutesAgo(1440), status: 'failed' },
  { id: 'wl-0455', name: 'mail-tenant', kind: 'SaaS', region: 'eu-west-1', sizeGb: 2310, lastBackup: minutesAgo(45), status: 'protected' },
  { id: 'wl-0502', name: 'analytics-warehouse', kind: 'Database', region: 'us-west-2', sizeGb: 5120, lastBackup: minutesAgo(30), status: 'protected' },
  { id: 'wl-0563', name: 'ci-runners', kind: 'VM', region: 'us-west-2', sizeGb: 140, lastBackup: minutesAgo(75), status: 'protected' },
  { id: 'wl-0611', name: 'legal-archive', kind: 'File share', region: 'eu-central-1', sizeGb: 920, lastBackup: minutesAgo(600), status: 'degraded' },
  { id: 'wl-0688', name: 'crm-tenant', kind: 'SaaS', region: 'us-east-1', sizeGb: 410, lastBackup: minutesAgo(20), status: 'protected' },
  { id: 'wl-0720', name: 'inventory-mysql', kind: 'Database', region: 'ap-south-1', sizeGb: 660, lastBackup: minutesAgo(8), status: 'running' },
  { id: 'wl-0794', name: 'edge-cache-vm', kind: 'VM', region: 'eu-west-1', sizeGb: 64, lastBackup: minutesAgo(2880), status: 'failed' },
  { id: 'wl-0835', name: 'design-assets', kind: 'File share', region: 'us-west-2', sizeGb: 1780, lastBackup: minutesAgo(95), status: 'protected' },
];

export const statusTone = {
  protected: 'success',
  running: 'info',
  degraded: 'warning',
  failed: 'danger',
} as const;

export const statusLabel: Record<JobStatus, string> = {
  protected: 'Protected',
  running: 'Running',
  degraded: 'Degraded',
  failed: 'Failed',
};

export const regions = [
  { value: 'us-east-1', label: 'US East', meta: 'us-east-1' },
  { value: 'us-west-2', label: 'US West', meta: 'us-west-2' },
  { value: 'eu-west-1', label: 'EU West', meta: 'eu-west-1' },
  { value: 'eu-central-1', label: 'EU Central', meta: 'eu-central-1' },
  { value: 'ap-south-1', label: 'Asia Pacific South', meta: 'ap-south-1' },
  { value: 'sa-east-1', label: 'South America', meta: 'sa-east-1', disabled: true },
];

/** "12 min ago" style relative time, fixed to the fixture clock so screenshots stay stable. */
export function ago(d: Date): string {
  const m = Math.round((base - d.getTime()) / 60_000);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}

export const formatGb = (gb: number) =>
  gb >= 1000 ? `${(gb / 1000).toFixed(gb >= 10_000 ? 0 : 2)} TB` : `${gb} GB`;
