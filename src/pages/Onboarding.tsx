import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  FileText,
  MapPin,
  CheckCircle,
  Upload,
  ArrowRight,
  ArrowLeft,
  User,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Business Details", icon: Building2 },
  { id: 2, title: "Documents", icon: FileText },
  { id: 3, title: "Location", icon: MapPin },
  { id: 4, title: "Review", icon: CheckCircle },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <span className="text-primary-foreground font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-foreground">
                Goa<span className="text-primary">Med</span>
              </span>
            </Link>
            <Button variant="ghost" asChild>
              <Link to="/login">Already have an account?</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-border">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
              />
            </div>

            {steps.map((step) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
                    currentStep >= step.id
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : "bg-card border-2 border-border text-muted-foreground"
                  )}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <span
                  className={cn(
                    "mt-2 text-sm font-medium",
                    currentStep >= step.id ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-2xl border border-border p-8"
        >
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Business Details</h2>
              <p className="text-muted-foreground mb-8">
                Tell us about your pharmacy or medical business
              </p>

              <div className="grid gap-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name *</Label>
                    <Input id="businessName" placeholder="Enter pharmacy name" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="businessType">Business Type *</Label>
                    <Select>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pharmacy">Retail Pharmacy</SelectItem>
                        <SelectItem value="hospital">Hospital Pharmacy</SelectItem>
                        <SelectItem value="clinic">Clinic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ownerName">Owner Name *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="ownerName" placeholder="Full name" className="pl-10 h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gstNumber">GST Number *</Label>
                    <Input id="gstNumber" placeholder="22AAAAA0000A1Z5" className="h-12" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="contactEmail" type="email" placeholder="business@email.com" className="pl-10 h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input id="contactPhone" placeholder="+91 98765 43210" className="pl-10 h-12" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Upload Documents</h2>
              <p className="text-muted-foreground mb-8">
                Please upload your regulatory documents for verification
              </p>

              <div className="grid gap-6">
                <div className="space-y-2">
                  <Label>Drug License *</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-foreground font-medium mb-1">Click to upload Drug License</p>
                    <p className="text-sm text-muted-foreground">PDF, JPG or PNG up to 5MB</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>GST Certificate *</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-foreground font-medium mb-1">Click to upload GST Certificate</p>
                    <p className="text-sm text-muted-foreground">PDF, JPG or PNG up to 5MB</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Trade License (Optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                    <p className="text-foreground font-medium mb-1">Click to upload Trade License</p>
                    <p className="text-sm text-muted-foreground">PDF, JPG or PNG up to 5MB</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Business Location</h2>
              <p className="text-muted-foreground mb-8">
                Enter your business address for warehouse assignment
              </p>

              <div className="grid gap-6">
                <div className="space-y-2">
                  <Label htmlFor="address">Street Address *</Label>
                  <Textarea id="address" placeholder="Enter complete address" className="min-h-[100px]" />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Select>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="panaji">Panaji</SelectItem>
                        <SelectItem value="margao">Margao</SelectItem>
                        <SelectItem value="vasco">Vasco da Gama</SelectItem>
                        <SelectItem value="mapusa">Mapusa</SelectItem>
                        <SelectItem value="ponda">Ponda</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input id="state" value="Goa" disabled className="h-12 bg-secondary" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pincode">Pincode *</Label>
                    <Input id="pincode" placeholder="403001" className="h-12" />
                  </div>
                </div>

                <div className="bg-primary-light rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Zone Auto-Detection</p>
                      <p className="text-sm text-muted-foreground">
                        Based on your pincode, you'll be assigned to nearby warehouses for faster delivery.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Review & Submit</h2>
              <p className="text-muted-foreground mb-8">
                Please review your information before submitting
              </p>

              <div className="space-y-6">
                <div className="bg-secondary rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-primary" />
                    Business Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Business Name:</span>
                      <p className="font-medium text-foreground">Panjim Medical Store</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Owner:</span>
                      <p className="font-medium text-foreground">Dr. Rahul Naik</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">GST Number:</span>
                      <p className="font-medium text-foreground">30AABCU9603R1ZM</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Business Type:</span>
                      <p className="font-medium text-foreground">Retail Pharmacy</p>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Documents
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-foreground">Drug License - drug_license.pdf</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-foreground">GST Certificate - gst_certificate.pdf</span>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary rounded-xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Location
                  </h3>
                  <p className="text-sm text-foreground">
                    18 June Road, Near Municipal Garden, Panaji, Goa - 403001
                  </p>
                </div>

                <div className="bg-accent/10 border border-accent/30 rounded-xl p-4">
                  <p className="text-sm text-foreground">
                    <strong>Note:</strong> Your application will be reviewed within 24-48 hours. You'll receive an email notification once approved.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button variant="hero" onClick={nextStep} className="gap-2">
                Next Step
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="accent" className="gap-2">
                Submit Application
                <CheckCircle className="w-4 h-4" />
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
