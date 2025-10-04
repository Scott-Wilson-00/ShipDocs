import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, CheckCircle, Loader2, ArrowRight, FileText, Package2, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { z } from "zod";

type WorkflowStep = "details" | "documents" | "healing" | "complete";
type HealingStep = "scanning" | "detecting" | "fixing" | "done";

const shipmentSchema = z.object({
  shipmentId: z.string().trim().min(1, "Shipment ID is required").max(50, "Shipment ID too long"),
  origin: z.string().trim().min(1, "Origin is required").max(100, "Origin too long"),
  destination: z.string().trim().min(1, "Destination is required").max(100, "Destination too long"),
});

const UploadShipment = () => {
  const [currentStep, setCurrentStep] = useState<WorkflowStep>("details");
  const [healingStep, setHealingStep] = useState<HealingStep | null>(null);
  const [shipmentId, setShipmentId] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shareLink, setShareLink] = useState("");
  const { toast } = useToast();
  const navigate = useNavigate();

  const validateDetails = () => {
    try {
      shipmentSchema.parse({ shipmentId, origin, destination });
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleNextFromDetails = () => {
    if (validateDetails()) {
      setCurrentStep("documents");
    } else {
      toast({
        title: "Validation Error",
        description: "Please correct the errors before continuing.",
        variant: "destructive",
      });
    }
  };

  const handleSkipToHealing = async () => {
    setCurrentStep("healing");
    
    const healingSteps: HealingStep[] = ["scanning", "detecting", "fixing", "done"];
    
    for (const step of healingSteps) {
      setHealingStep(step);
      await new Promise(resolve => setTimeout(resolve, 1800));
    }

    // Generate mock share link
    const mockLink = `https://shipdocs.app/share/${shipmentId}-${Date.now().toString(36)}`;
    setShareLink(mockLink);
    setCurrentStep("complete");
  };

  const handleFinish = () => {
    toast({
      title: "Shipment Healed Successfully",
      description: `${shipmentId} has been added to your dashboard.`,
    });

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  const healingMessages = {
    scanning: "Scanning for mismatches...",
    detecting: "Detected discrepancy in item count.",
    fixing: "Fix applied successfully.",
    done: "Shipment healed and ready for sharing.",
  };

  return (
    <DashboardLayout>
      <div className="p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Upload Shipment</h1>
          <p className="text-muted-foreground">Upload documents for automatic healing</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {[
              { key: "details", label: "Shipment Details", icon: Package2 },
              { key: "documents", label: "Upload Documents", icon: FileText },
              { key: "healing", label: "Healing Process", icon: Loader2 },
              { key: "complete", label: "Complete", icon: CheckCircle },
            ].map((step, index) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.key;
              const isPast = ["details", "documents", "healing", "complete"].indexOf(currentStep) > index;
              
              return (
                <div key={step.key} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`rounded-full p-3 mb-2 transition-colors ${
                      isActive ? "bg-primary text-primary-foreground" :
                      isPast ? "bg-success text-success-foreground" :
                      "bg-muted text-muted-foreground"
                    }`}>
                      <StepIcon className="h-5 w-5" />
                    </div>
                    <span className={`text-xs font-medium text-center ${
                      isActive ? "text-primary" :
                      isPast ? "text-success" :
                      "text-muted-foreground"
                    }`}>
                      {step.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div className={`h-0.5 flex-1 mx-2 mb-8 transition-colors ${
                      isPast ? "bg-success" : "bg-border"
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <Card className="p-8 border border-border">
          {/* Step 1: Shipment Details */}
          {currentStep === "details" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Package2 className="h-5 w-5" />
                  Shipment Details
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Enter the basic information about your shipment
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="shipmentId">Shipment ID *</Label>
                  <Input
                    id="shipmentId"
                    placeholder="e.g., SHP-001"
                    value={shipmentId}
                    onChange={(e) => {
                      setShipmentId(e.target.value);
                      if (errors.shipmentId) {
                        setErrors(prev => ({ ...prev, shipmentId: "" }));
                      }
                    }}
                    className={errors.shipmentId ? "border-destructive" : ""}
                  />
                  {errors.shipmentId && (
                    <p className="text-xs text-destructive mt-1">{errors.shipmentId}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="origin">Origin *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="origin"
                        placeholder="e.g., Shanghai"
                        value={origin}
                        onChange={(e) => {
                          setOrigin(e.target.value);
                          if (errors.origin) {
                            setErrors(prev => ({ ...prev, origin: "" }));
                          }
                        }}
                        className={`pl-9 ${errors.origin ? "border-destructive" : ""}`}
                      />
                    </div>
                    {errors.origin && (
                      <p className="text-xs text-destructive mt-1">{errors.origin}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="destination">Destination *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="destination"
                        placeholder="e.g., Los Angeles"
                        value={destination}
                        onChange={(e) => {
                          setDestination(e.target.value);
                          if (errors.destination) {
                            setErrors(prev => ({ ...prev, destination: "" }));
                          }
                        }}
                        className={`pl-9 ${errors.destination ? "border-destructive" : ""}`}
                      />
                    </div>
                    {errors.destination && (
                      <p className="text-xs text-destructive mt-1">{errors.destination}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button onClick={handleNextFromDetails} size="lg">
                  Continue to Documents
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Upload Documents */}
          {currentStep === "documents" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Upload Documents
                </h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Upload the required shipping documents for {shipmentId}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Commercial Invoice", "Packing List", "Bill of Lading"].map((docType) => (
                  <div
                    key={docType}
                    className="border-2 border-dashed border-border rounded-lg p-6 hover:border-primary transition-colors cursor-pointer flex flex-col items-center justify-center text-center min-h-[180px] group"
                  >
                    <Upload className="h-10 w-10 text-muted-foreground mb-3 group-hover:text-primary transition-colors" />
                    <p className="text-sm font-medium text-foreground mb-1">{docType}</p>
                    <p className="text-xs text-muted-foreground">Click or drag to upload</p>
                    <p className="text-xs text-muted-foreground mt-2">PDF, PNG, or JPG</p>
                  </div>
                ))}
              </div>

              <Card className="p-4 bg-info-light border-info/20">
                <div className="flex gap-3">
                  <div className="mt-0.5">
                    <ArrowRight className="h-5 w-5 text-info" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-info mb-1">Quick Demo</p>
                    <p className="text-xs text-info/80">
                      Click the button below to skip to the next step and see the healing process in action
                    </p>
                  </div>
                </div>
              </Card>

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep("details")}
                  size="lg"
                >
                  Back
                </Button>
                <Button onClick={handleSkipToHealing} size="lg">
                  Start Healing Process
                  <ArrowRight className="h-4 w-4 ml-2" />
                  <span className="text-xs ml-2 opacity-70">(skip to next step)</span>
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Healing Process */}
          {currentStep === "healing" && (
            <div className="space-y-6">
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <Loader2 className="h-8 w-8 text-primary animate-spin" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Healing Documents
                </h2>
                <p className="text-sm text-muted-foreground mb-8">
                  AI is analyzing and fixing discrepancies automatically
                </p>

                <Card className="p-6 bg-muted/50 border-border max-w-md mx-auto">
                  <div className="space-y-4">
                    {healingStep && (
                      <>
                        <div className="flex items-center gap-3">
                          {healingStep === "done" ? (
                            <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                          ) : (
                            <Loader2 className="h-5 w-5 text-primary animate-spin flex-shrink-0" />
                          )}
                          <p className="font-medium text-foreground text-left">
                            {healingMessages[healingStep]}
                          </p>
                        </div>

                        {healingStep === "detecting" && (
                          <div className="text-left pl-8">
                            <p className="text-sm text-muted-foreground">
                              • Line item quantity mismatch found
                            </p>
                            <p className="text-sm text-muted-foreground">
                              • Cross-referencing with packing list
                            </p>
                          </div>
                        )}

                        {healingStep === "fixing" && (
                          <div className="text-left pl-8">
                            <p className="text-sm text-success">
                              ✓ Updated commercial invoice quantities
                            </p>
                            <p className="text-sm text-success">
                              ✓ Aligned with bill of lading
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* Step 4: Complete */}
          {currentStep === "complete" && (
            <div className="space-y-6">
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success-light mb-4">
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Shipment Healed Successfully!
                </h2>
                <p className="text-sm text-muted-foreground mb-8">
                  {shipmentId} is ready to share with your factory or broker
                </p>

                <Card className="p-6 border-border max-w-md mx-auto mb-6">
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipment ID:</span>
                      <span className="font-medium text-foreground">{shipmentId}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Route:</span>
                      <span className="font-medium text-foreground">{origin} → {destination}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Issues Fixed:</span>
                      <span className="font-semibold text-success">3</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-medium text-success">Healed</span>
                    </div>
                  </div>
                </Card>

                <div className="space-y-3 max-w-md mx-auto">
                  <div>
                    <Label htmlFor="shareLink" className="text-left block mb-2">
                      Share Link
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="shareLink"
                        value={shareLink}
                        readOnly
                        className="font-mono text-xs"
                      />
                      <Button
                        variant="outline"
                        onClick={() => {
                          navigator.clipboard.writeText(shareLink);
                          toast({
                            title: "Link Copied",
                            description: "Share link copied to clipboard",
                          });
                        }}
                      >
                        Copy
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 text-left">
                      Share this link with factory or broker for real-time document access
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <Button variant="outline" size="lg">
                      Download Proof Pack
                    </Button>
                    <Button onClick={handleFinish} size="lg">
                      Go to Dashboard
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default UploadShipment;
