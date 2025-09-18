import { User, Contract } from '@/types';

// In-memory storage for demo purposes
export class DataStore {
  private static users: User[] = [
    {
      id: '1',
      email: 'photographer@test.com',
      vendorType: 'photographer',
      name: 'Sarah Photography'
    },
    {
      id: '2',
      email: 'caterer@test.com',
      vendorType: 'caterer',
      name: 'Gourmet Catering Co.'
    },
    {
      id: '3',
      email: 'florist@test.com',
      vendorType: 'florist',
      name: 'Bloom & Blossom Florals'
    }
  ];

  private static contracts: Contract[] = [
    {
      id: '1',
      vendorId: '1',
      clientName: 'Emily & Michael Johnson',
      eventDate: '2025-06-15',
      eventVenue: 'Grand Oak Manor',
      servicePackage: 'Premium Wedding Package',
      amount: 3500,
      content: '<p>This photography contract outlines the terms and conditions for wedding photography services...</p>',
      isSigned: false,
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-01-15T10:00:00Z'
    },
    {
      id: '2',
      vendorId: '2',
      clientName: 'David & Lisa Chen',
      eventDate: '2025-07-20',
      eventVenue: 'Riverside Gardens',
      servicePackage: 'Deluxe Catering Service',
      amount: 8500,
      content: '<p>This catering contract specifies the food and beverage services to be provided...</p>',
      isSigned: true,
      signature: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==',
      signatureType: 'drawn',
      createdAt: '2025-01-10T14:30:00Z',
      updatedAt: '2025-01-16T09:15:00Z'
    }
  ];

  // User methods
  static findUserByEmail(email: string): User | undefined {
    return this.users.find(user => user.email === email);
  }

  static findUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  // Contract methods
  static getContractsByVendorId(vendorId: string): Contract[] {
    return this.contracts.filter(contract => contract.vendorId === vendorId);
  }

  static getContractById(id: string): Contract | undefined {
    return this.contracts.find(contract => contract.id === id);
  }

  static createContract(contract: Omit<Contract, 'id' | 'createdAt' | 'updatedAt'>): Contract {
    const newContract: Contract = {
      ...contract,
      id: Math.random().toString(36).substring(2, 15),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.contracts.push(newContract);
    return newContract;
  }

  static updateContract(id: string, updates: Partial<Contract>): Contract | undefined {
    const index = this.contracts.findIndex(contract => contract.id === id);
    if (index === -1) return undefined;

    this.contracts[index] = {
      ...this.contracts[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    return this.contracts[index];
  }

  static deleteContract(id: string): boolean {
    const index = this.contracts.findIndex(contract => contract.id === id);
    if (index === -1) return false;
    
    this.contracts.splice(index, 1);
    return true;
  }
}