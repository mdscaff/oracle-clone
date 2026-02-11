// Mock data for Municipal Permitting & Licensing Platform (26A)

export type PermitStatus = "draft" | "submitted" | "in_review" | "approved" | "denied" | "issued";
export type LicenseStatus = "active" | "expired" | "pending_renewal" | "suspended";
export type CaseStatus = "open" | "inspection" | "compliance" | "closed";

export interface PropertyRecord {
  id: string;
  address: string;
  parcelId: string;
  zoning: string;
  district: string;
  lotSize: string;
  confidence: number;
}

export interface Permit {
  id: string;
  applicationNumber: string;
  type: string;
  address: string;
  applicantName: string;
  status: PermitStatus;
  submittedAt: string;
  estimatedDays: number;
  parcelId?: string;
}

export interface BusinessLicense {
  id: string;
  licenseNumber: string;
  businessName: string;
  ownerName: string;
  type: string;
  status: LicenseStatus;
  expiresAt: string;
  address: string;
}

export interface RenewalInvoice {
  id: string;
  licenseId: string;
  licenseNumber: string;
  businessName: string;
  totalDue: number;
  amountPaid: number;
  dueDate: string;
  status: "pending" | "partial" | "paid" | "overdue";
  lineItems: { description: string; amount: number; paid: number }[];
}

export interface CodeEnforcementCase {
  id: string;
  caseNumber: string;
  address: string;
  status: CaseStatus;
  type: string;
  openedAt: string;
  assignedTo: string;
  attachmentCount: number;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  category: "case" | "intake";
  uploadedBy: string;
  uploadedAt: string;
  size: string;
}

export interface ZoningRequest {
  id: string;
  requestNumber: string;
  address: string;
  type: string;
  status: string;
  submittedAt: string;
}

// Mock property search results (GIS)
export const mockPropertySearch = (query: string): PropertyRecord[] => {
  if (!query || query.length < 3) return [];
  const q = query.toLowerCase();
  const addresses = [
    { address: "1247 Oak Street", parcelId: "PAR-2024-08921", zoning: "R-2", district: "Northside", lotSize: "0.25 ac" },
    { address: "1247 Oak Street, Unit B", parcelId: "PAR-2024-08922", zoning: "R-2", district: "Northside", lotSize: "0.25 ac" },
    { address: "3500 Maple Avenue", parcelId: "PAR-2023-45102", zoning: "C-1", district: "Downtown", lotSize: "0.5 ac" },
    { address: "8921 Cedar Lane", parcelId: "PAR-2024-12033", zoning: "R-1", district: "West End", lotSize: "0.33 ac" },
  ];
  return addresses
    .filter((a) => a.address.toLowerCase().includes(q))
    .map((a, i) => ({
      id: `prop-${i}`,
      ...a,
      confidence: 0.95 - i * 0.05,
    }));
};

// Mock permits
export const permits: Permit[] = [
  { id: "1", applicationNumber: "PER-2026-00142", type: "Building Permit", address: "1247 Oak Street", applicantName: "Jane Smith", status: "in_review", submittedAt: "2026-02-01", estimatedDays: 7, parcelId: "PAR-2024-08921" },
  { id: "2", applicationNumber: "PER-2026-00138", type: "Electrical Permit", address: "3500 Maple Avenue", applicantName: "ABC Electric", status: "submitted", submittedAt: "2026-02-05", estimatedDays: 5 },
  { id: "3", applicationNumber: "PER-2026-00129", type: "Demolition Permit", address: "8921 Cedar Lane", applicantName: "Demo Co", status: "approved", submittedAt: "2026-01-28", estimatedDays: 14, parcelId: "PAR-2024-12033" },
];

// Mock business licenses
export const licenses: BusinessLicense[] = [
  { id: "L1", licenseNumber: "BL-2025-8842", businessName: "Oak Street Café", ownerName: "Jane Smith", type: "Food Service", status: "pending_renewal", expiresAt: "2026-03-15", address: "1247 Oak Street" },
  { id: "L2", licenseNumber: "BL-2025-7701", businessName: "Maple Hardware", ownerName: "John Doe", type: "Retail", status: "active", expiresAt: "2026-08-20", address: "3500 Maple Avenue" },
];

// Mock renewal invoices
export const renewalInvoices: RenewalInvoice[] = [
  {
    id: "INV-001",
    licenseId: "L1",
    licenseNumber: "BL-2025-8842",
    businessName: "Oak Street Café",
    totalDue: 450,
    amountPaid: 0,
    dueDate: "2026-03-15",
    status: "pending",
    lineItems: [
      { description: "Food Service License Fee", amount: 350, paid: 0 },
      { description: "Health Inspection Surcharge", amount: 100, paid: 0 },
    ],
  },
  {
    id: "INV-002",
    licenseId: "L2",
    licenseNumber: "BL-2025-7701",
    businessName: "Maple Hardware",
    totalDue: 280,
    amountPaid: 140,
    dueDate: "2026-08-20",
    status: "partial",
    lineItems: [
      { description: "Retail License Fee", amount: 280, paid: 140 },
    ],
  },
];

// Mock code enforcement cases with attachments
export const codeEnforcementCases: CodeEnforcementCase[] = [
  { id: "C1", caseNumber: "CE-2026-0881", address: "1247 Oak Street", status: "inspection", type: "Property Maintenance", openedAt: "2026-02-01", assignedTo: "M. Rodriguez", attachmentCount: 5 },
  { id: "C2", caseNumber: "CE-2026-0872", address: "3500 Maple Avenue", status: "open", type: "Zoning", openedAt: "2026-02-03", assignedTo: "J. Kim", attachmentCount: 2 },
];

export const caseAttachments: Record<string, Attachment[]> = {
  C1: [
    { id: "a1", name: "Initial inspection report.pdf", type: "application/pdf", category: "intake", uploadedBy: "M. Rodriguez", uploadedAt: "2026-02-01T10:00:00Z", size: "1.2 MB" },
    { id: "a2", name: "Photo - front exterior.jpg", type: "image/jpeg", category: "case", uploadedBy: "M. Rodriguez", uploadedAt: "2026-02-02T14:30:00Z", size: "2.4 MB" },
    { id: "a3", name: "Notice of violation.pdf", type: "application/pdf", category: "case", uploadedBy: "M. Rodriguez", uploadedAt: "2026-02-03T09:00:00Z", size: "0.3 MB" },
    { id: "a4", name: "Applicant submission.pdf", type: "application/pdf", category: "intake", uploadedBy: "System", uploadedAt: "2026-02-01T08:00:00Z", size: "0.8 MB" },
    { id: "a5", name: "Follow-up photos.zip", type: "application/zip", category: "case", uploadedBy: "M. Rodriguez", uploadedAt: "2026-02-05T11:00:00Z", size: "4.1 MB" },
  ],
  C2: [
    { id: "b1", name: "Complaint form.pdf", type: "application/pdf", category: "intake", uploadedBy: "J. Kim", uploadedAt: "2026-02-03T09:00:00Z", size: "0.5 MB" },
    { id: "b2", name: "Site photo.jpg", type: "image/jpeg", category: "case", uploadedBy: "J. Kim", uploadedAt: "2026-02-04T10:00:00Z", size: "1.8 MB" },
  ],
};

// Mock zoning requests
export const zoningRequests: ZoningRequest[] = [
  { id: "Z1", requestNumber: "ZON-2026-0042", address: "1247 Oak Street", type: "Variance", status: "Under Review", submittedAt: "2026-02-01" },
  { id: "Z2", requestNumber: "ZON-2026-0038", address: "3500 Maple Avenue", type: "Use Permit", status: "Approved", submittedAt: "2026-01-28" },
];

// Simulated AI responses for Assist
export const mockAIResponses: Record<string, string> = {
  default: "I can help you with this permit application. Based on the current record, the address has been validated against GIS. For R-2 zoning in Northside, typical requirements include setback verification and stormwater review. Would you like me to suggest next steps or pre-fill common fields?",
  address: "This address (1247 Oak Street) is validated. Parcel PAR-2024-08921, zoning R-2, Northside district. Lot size 0.25 ac. No outstanding code enforcement cases on this parcel.",
  compliance: "For Building Permit in R-2: (1) Setback 25 ft front, 10 ft side. (2) Max height 35 ft. (3) Stormwater plan required for impervious > 500 sq ft. I can check the submitted plans against these if you attach them.",
};
