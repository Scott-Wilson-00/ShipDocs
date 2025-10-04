import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Clock, CheckCircle, AlertCircle, Upload, FileCheck } from "lucide-react";

interface TimelineEvent {
  id: string;
  type: "upload" | "heal" | "approval" | "issue" | "proofpack";
  shipmentId: string;
  message: string;
  time: string;
  date: string;
}

const mockEvents: TimelineEvent[] = [
  { id: "1", type: "approval", shipmentId: "SHP-001", message: "Broker approved shipment", time: "2:30 PM", date: "Today" },
  { id: "2", type: "heal", shipmentId: "SHP-002", message: "2 issues automatically fixed", time: "11:15 AM", date: "Today" },
  { id: "3", type: "upload", shipmentId: "SHP-003", message: "Commercial invoice uploaded", time: "9:00 AM", date: "Today" },
  { id: "4", type: "proofpack", shipmentId: "SHP-003", message: "Proof pack generated", time: "4:45 PM", date: "Yesterday" },
  { id: "5", type: "issue", shipmentId: "SHP-004", message: "Discrepancy detected in packing list", time: "2:20 PM", date: "Yesterday" },
  { id: "6", type: "heal", shipmentId: "SHP-004", message: "Item count mismatch resolved", time: "2:25 PM", date: "Yesterday" },
  { id: "7", type: "upload", shipmentId: "SHP-005", message: "Bill of lading uploaded", time: "10:30 AM", date: "2 days ago" },
  { id: "8", type: "heal", shipmentId: "SHP-005", message: "4 issues automatically fixed", time: "10:35 AM", date: "2 days ago" },
];

const iconMap = {
  upload: Upload,
  heal: CheckCircle,
  approval: CheckCircle,
  issue: AlertCircle,
  proofpack: FileCheck,
};

const colorMap = {
  upload: "bg-info-light text-info border-info/20",
  heal: "bg-success-light text-success border-success/20",
  approval: "bg-success-light text-success border-success/20",
  issue: "bg-warning-light text-warning border-warning/20",
  proofpack: "bg-primary/10 text-primary border-primary/20",
};

const Timeline = () => {
  let currentDate = "";

  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Timeline</h1>
          <p className="text-muted-foreground">Complete history of all shipment activities</p>
        </div>

        <div className="space-y-6">
          {mockEvents.map((event) => {
            const Icon = iconMap[event.type];
            const colorClass = colorMap[event.type];
            const showDateHeader = currentDate !== event.date;
            currentDate = event.date;

            return (
              <div key={event.id}>
                {showDateHeader && (
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                      {event.date}
                    </h3>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                )}
                <Card className="p-5 border border-border hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg border ${colorClass}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-1">
                        <p className="font-medium text-foreground">{event.message}</p>
                        <span className="text-sm text-muted-foreground whitespace-nowrap">{event.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Shipment ID: {event.shipmentId}</p>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Timeline;
