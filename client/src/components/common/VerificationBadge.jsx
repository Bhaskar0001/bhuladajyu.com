import { CheckCircle2, Clock, ShieldAlert } from 'lucide-react';

const STATUS_MAP = {
  verified: {
    label: 'Verified On-Ground',
    cls: 'border-forest/30 bg-forest/10 text-forest',
    icon: CheckCircle2,
  },
  partial: {
    label: 'Details Partially Verified',
    cls: 'border-gold/50 bg-gold/10 text-earth-dark',
    icon: Clock,
  },
  proposed: {
    label: 'Proposed · Enquire to Confirm',
    cls: 'border-gold/60 bg-gold/15 text-earth-dark',
    icon: Clock,
  },
  'renovation-in-progress': {
    label: 'Renovation In Progress',
    cls: 'border-earth/40 bg-earth/10 text-earth-dark',
    icon: Clock,
  },
  unverified: {
    label: 'Pending Owner Verification',
    cls: 'border-earth/50 bg-earth/15 text-earth-dark',
    icon: ShieldAlert,
  },
};

export default function VerificationBadge({ status = 'partial', label }) {
  const cfg = STATUS_MAP[status] || STATUS_MAP.partial;
  const Icon = cfg.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] ${cfg.cls}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      {label || cfg.label}
    </span>
  );
}
