import { cn } from "@/lib/utils";

type StatusType = "healed" | "pending" | "in-progress" | "failed";

interface StatusBadgeProps {
  status: StatusType;
}

const statusConfig = {
  healed: {
    label: "Healed",
    className: "bg-success-light text-success border-success/20",
  },
  pending: {
    label: "Pending",
    className: "bg-warning-light text-warning border-warning/20",
  },
  "in-progress": {
    label: "In Progress",
    className: "bg-info-light text-info border-info/20",
  },
  failed: {
    label: "Failed",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
      config.className
    )}>
      {config.label}
    </span>
  );
}
