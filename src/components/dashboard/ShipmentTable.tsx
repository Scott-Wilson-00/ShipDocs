import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "./StatusBadge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface Shipment {
  id: string;
  route: string;
  status: "healed" | "pending" | "in-progress" | "failed";
  heals: number;
  lastUpdated: string;
}

const mockShipments: Shipment[] = [
  { id: "SHP-001", route: "Shanghai → Los Angeles", status: "healed", heals: 3, lastUpdated: "2 hours ago" },
  { id: "SHP-002", route: "Hong Kong → New York", status: "in-progress", heals: 1, lastUpdated: "5 hours ago" },
  { id: "SHP-003", route: "Shenzhen → Seattle", status: "healed", heals: 2, lastUpdated: "1 day ago" },
  { id: "SHP-004", route: "Ningbo → Rotterdam", status: "pending", heals: 0, lastUpdated: "3 days ago" },
  { id: "SHP-005", route: "Qingdao → Hamburg", status: "healed", heals: 4, lastUpdated: "5 days ago" },
];

export function ShipmentTable() {
  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Shipment ID</TableHead>
            <TableHead className="font-semibold">Route</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Heals</TableHead>
            <TableHead className="font-semibold">Last Updated</TableHead>
            <TableHead className="font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockShipments.map((shipment) => (
            <TableRow key={shipment.id} className="hover:bg-muted/30 transition-colors">
              <TableCell className="font-medium">{shipment.id}</TableCell>
              <TableCell>{shipment.route}</TableCell>
              <TableCell>
                <StatusBadge status={shipment.status} />
              </TableCell>
              <TableCell>
                <span className={shipment.heals > 0 ? "text-success font-semibold" : "text-muted-foreground"}>
                  {shipment.heals}
                </span>
              </TableCell>
              <TableCell className="text-muted-foreground">{shipment.lastUpdated}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm" className="h-8">
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
