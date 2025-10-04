import { Card } from "@/components/ui/card";
import { Clock, CheckCircle, AlertCircle, Upload } from "lucide-react";

interface TimelineEvent {
  id: string;
  type: "upload" | "heal" | "approval" | "issue";
  message: string;
  time: string;
}

const mockEvents: TimelineEvent[] = [
  { id: "1", type: "approval", message: "Broker approved SHP-001", time: "2 hours ago" },
  { id: "2", type: "heal", message: "2 issues fixed in SHP-002", time: "5 hours ago" },
  { id: "3", type: "upload", message: "Invoice uploaded for SHP-003", time: "1 day ago" },
  { id: "4", type: "issue", message: "Discrepancy detected in SHP-004", time: "2 days ago" },
  { id: "5", type: "heal", message: "4 issues fixed in SHP-005", time: "5 days ago" },
];

const iconMap = {
  upload: Upload,
  heal: CheckCircle,
  approval: CheckCircle,
  issue: AlertCircle,
};

const colorMap = {
  upload: "text-info",
  heal: "text-success",
  approval: "text-success",
  issue: "text-warning",
};

export function TimelinePanel() {
  return (
    <Card className="p-6 border border-border h-full">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {mockEvents.map((event, index) => {
          const Icon = iconMap[event.type];
          const colorClass = colorMap[event.type];
          
          return (
            <div key={event.id} className="flex gap-3">
              <div className={`mt-0.5 ${colorClass}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">{event.message}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{event.time}</p>
              </div>
              {index < mockEvents.length - 1 && (
                <div className="absolute left-[1.3rem] top-8 w-0.5 h-12 bg-border" 
                     style={{ marginTop: '0.5rem' }} />
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
