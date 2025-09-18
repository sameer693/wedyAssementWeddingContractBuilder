export interface User {
  id: string;
  email: string;
  vendorType: 'photographer' | 'caterer' | 'florist';
  name: string;
}

export interface Contract {
  id: string;
  vendorId: string;
  clientName: string;
  eventDate: string;
  eventVenue: string;
  servicePackage: string;
  amount: number;
  content: string;
  isSigned: boolean;
  signature?: string;
  signatureType?: 'drawn' | 'typed';
  createdAt: string;
  updatedAt: string;
}

export interface VendorType {
  type: 'photographer' | 'caterer' | 'florist';
  displayName: string;
}

export interface ContractTemplate {
  vendorType: VendorType['type'];
  sections: {
    title: string;
    content: string;
  }[];
}