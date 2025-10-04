import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, CheckCircle, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

type HealingStep = "idle" | "scanning" | "detecting" | "fixing" | "complete";

const UploadShipment = () => {
  const [healingStep, setHealingStep] = useState<HealingStep>("idle");
  const [shipmentId, setShipmentId] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!shipmentId || !origin || !destination) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields before uploading.",
        variant: "destructive",
      });
      return;
    }

    const steps: HealingStep[] = ["scanning", "detecting", "fixing", "complete"];
    
    for (const step of steps) {
      setHealingStep(step);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    toast({
      title: "Shipment Healed Successfully",
      description: `${shipmentId} has been added to your dashboard.`,
    });

    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  const stepMessages = {
    idle: "",
    scanning: "Scanning for mismatches...",
    detecting: "Detected discrepancy in item count.",
    fixing: "Fix applied successfully.",
    complete: "Shipment healed and added to dashboard.",
  };

  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Upload Shipment</h1>
          <p className="text-muted-foreground">Upload documents for automatic healing</p>
        </div>

        <Card className="p-8 border border-border">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="shipmentId">Shipment ID</Label>
                <Input
                  id="shipmentId"
                  placeholder="SHP-001"
                  value={shipmentId}
                  onChange={(e) => setShipmentId(e.target.value)}
                  disabled={healingStep !== "idle"}
                />
              </div>
              <div>
                <Label htmlFor="origin">Origin</Label>
                <Input
                  id="origin"
                  placeholder="Shanghai"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  disabled={healingStep !== "idle"}
                />
              </div>
              <div>
                <Label htmlFor="destination">Destination</Label>
                <Input
                  id="destination"
                  placeholder="Los Angeles"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  disabled={healingStep !== "idle"}
                />
              </div>
            </div>

            <div className="space-y-4">
              <Label>Upload Documents</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Commercial Invoice", "Packing List", "Bill of Lading"].map((docType) => (
                  <div
                    key={docType}
                    className="border-2 border-dashed border-border rounded-lg p-6 hover:border-primary transition-colors cursor-pointer flex flex-col items-center justify-center text-center min-h-[160px]"
                  >
                    <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                    <p className="text-sm font-medium text-foreground mb-1">{docType}</p>
                    <p className="text-xs text-muted-foreground">Click or drag to upload</p>
                  </div>
                ))}
              </div>
            </div>

            {healingStep !== "idle" && (
              <Card className="p-6 bg-muted/50 border-border">
                <div className="flex items-center gap-3 mb-2">
                  {healingStep === "complete" ? (
                    <CheckCircle className="h-5 w-5 text-success" />
                  ) : (
                    <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  )}
                  <p className="font-medium text-foreground">{stepMessages[healingStep]}</p>
                </div>
                {healingStep === "complete" && (
                  <div className="mt-4">
                    <Button variant="outline" className="w-full">
                      Share with Factory or Broker
                    </Button>
                  </div>
                )}
              </Card>
            )}

            <Button
              onClick={handleUpload}
              disabled={healingStep !== "idle"}
              className="w-full"
              size="lg"
            >
              {healingStep === "idle" ? (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload & Heal Documents
                </>
              ) : (
                "Processing..."
              )}
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default UploadShipment;
