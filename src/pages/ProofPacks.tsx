import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Eye, CheckCircle } from "lucide-react";
import { StatusBadge } from "@/components/dashboard/StatusBadge";

interface ProofPack {
  id: string;
  shipmentId: string;
  route: string;
  completionDate: string;
  issuesResolved: number;
  brokerConfirmed: boolean;
}

const mockProofPacks: ProofPack[] = [
  {
    id: "PP-001",
    shipmentId: "SHP-001",
    route: "Shanghai → Los Angeles",
    completionDate: "2024-01-15",
    issuesResolved: 3,
    brokerConfirmed: true,
  },
  {
    id: "PP-002",
    shipmentId: "SHP-003",
    route: "Shenzhen → Seattle",
    completionDate: "2024-01-14",
    issuesResolved: 2,
    brokerConfirmed: true,
  },
  {
    id: "PP-003",
    shipmentId: "SHP-005",
    route: "Qingdao → Hamburg",
    completionDate: "2024-01-10",
    issuesResolved: 4,
    brokerConfirmed: true,
  },
];

const ProofPacks = () => {
  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Proof Packs</h1>
          <p className="text-muted-foreground">Download and manage completed shipment proof packs</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockProofPacks.map((pack) => (
            <Card key={pack.id} className="p-6 border border-border hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{pack.shipmentId}</h3>
                  <p className="text-sm text-muted-foreground">{pack.route}</p>
                </div>
                <StatusBadge status="healed" />
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Proof Pack ID:</span>
                  <span className="font-medium text-foreground">{pack.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Completion Date:</span>
                  <span className="font-medium text-foreground">{pack.completionDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Issues Resolved:</span>
                  <span className="font-semibold text-success">{pack.issuesResolved}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Broker Confirmation:</span>
                  {pack.brokerConfirmed ? (
                    <div className="flex items-center gap-1 text-success">
                      <CheckCircle className="h-4 w-4" />
                      <span className="font-medium">Confirmed</span>
                    </div>
                  ) : (
                    <span className="font-medium text-warning">Pending</span>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  View Timeline
                </Button>
                <Button className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Download Pack
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProofPacks;
