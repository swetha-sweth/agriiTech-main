import DashboardLayout from "@/components/DashboardLayout";
import { ExternalLink } from "lucide-react";

const schemes = [
  {
    name: "PM Kisan Samman Nidhi",
    desc: "Income support of ₹6,000 per year in three equal installments to small and marginal farmer families.",
    eligibility: "All land-holding farmer families with cultivable land. Subject to exclusion criteria (income tax payers, govt employees excluded).",
    benefits: "₹6,000/year in 3 installments of ₹2,000 directly to bank account.",
    documents: "Aadhaar Card, Land Ownership Records, Bank Account Details, Mobile Number",
    link: "https://pmkisan.gov.in/",
  },
  {
    name: "Pradhan Mantri Fasal Bima Yojana",
    desc: "Crop insurance scheme providing financial support to farmers suffering crop loss due to natural calamities.",
    eligibility: "All farmers including sharecroppers and tenant farmers growing notified crops. Both loanee and non-loanee farmers.",
    benefits: "Premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial crops. Government subsidizes remaining premium.",
    documents: "Aadhaar Card, Land Records, Bank Account, Sowing Certificate, Previous Year's Insurance (if any)",
    link: "https://pmfby.gov.in/",
  },
  {
    name: "Soil Health Card Scheme",
    desc: "Government provides soil health cards to farmers every 2 years with crop-wise recommendations for nutrients.",
    eligibility: "All farmers across India. Free of cost.",
    benefits: "Free soil testing, nutrient recommendations, improved crop yield through informed fertilizer use.",
    documents: "Aadhaar Card, Land details, Contact information",
    link: "https://soilhealth.dac.gov.in/",
  },
  {
    name: "Kisan Credit Card (KCC)",
    desc: "Provides affordable credit to farmers for cultivation, post-harvest expenses, and farm maintenance.",
    eligibility: "All farmers — individuals or groups, tenant farmers, sharecroppers, SHGs.",
    benefits: "Credit at 4% interest (with subsidy), ₹1.6 lakh limit without collateral, crop insurance coverage.",
    documents: "Identity Proof, Address Proof, Land Documents, Passport Size Photos, Application Form",
    link: "https://www.pmkisan.gov.in/",
  },
];

const GovernmentSchemes = () => {
  return (
    <DashboardLayout>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-6">Government Schemes for Farmers</h1>

      <div className="space-y-6">
        {schemes.map((s) => (
          <div key={s.name} className="bg-card border rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="font-heading text-xl font-semibold text-foreground">{s.name}</h3>
              <a href={s.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-primary font-medium hover:underline whitespace-nowrap">
                Official Link <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Eligibility</p>
                <p className="text-sm text-foreground">{s.eligibility}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Benefits</p>
                <p className="text-sm text-foreground">{s.benefits}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Documents Required</p>
                <p className="text-sm text-foreground">{s.documents}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default GovernmentSchemes;
