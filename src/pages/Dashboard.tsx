import { Package, Wrench, Clock, FileCheck } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { ShipmentTable } from "@/components/dashboard/ShipmentTable";
import { TimelinePanel } from "@/components/dashboard/TimelinePanel";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Monitor shipment health and document healing status</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard
            title="Active Shipments"
            value="12"
            icon={Package}
            trend="+3 this week"
            trendUp={true}
          />
          <SummaryCard
            title="Heals This Month"
            value="47"
            icon={Wrench}
            trend="+12% from last month"
            trendUp={true}
          />
          <SummaryCard
            title="Pending Reviews"
            value="3"
            icon={Clock}
            trend="2 urgent"
            trendUp={false}
          />
          <SummaryCard
            title="Proof Packs Generated"
            value="28"
            icon={FileCheck}
            trend="+8 this week"
            trendUp={true}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-foreground mb-4">Shipments</h2>
            <ShipmentTable />
          </div>
          <div>
            <TimelinePanel />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
