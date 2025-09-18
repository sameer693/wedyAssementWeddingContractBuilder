'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Contract } from '@/types';
import Signature from '@/components/Signature';

interface ContractPageProps {
  params: Promise<{ id: string }>;
}

export default function ContractPage({ params }: ContractPageProps) {
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(true);
  const [signing, setSigning] = useState(false);
  const [error, setError] = useState('');
  const [contractId, setContractId] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    const initializeParams = async () => {
      const resolvedParams = await params;
      setContractId(resolvedParams.id);
    };
    initializeParams();
  }, [params]);

  useEffect(() => {
    if (contractId) {
      fetchContract();
    }
  }, [contractId]);

  const fetchContract = async () => {
    try {
      const response = await fetch(`/api/contracts/${contractId}`);
      if (response.ok) {
        const data = await response.json();
        setContract(data.contract);
      } else if (response.status === 401) {
        router.push('/login');
      } else if (response.status === 404) {
        setError('Contract not found');
      } else {
        setError('Failed to load contract');
      }
    } catch (error) {
      console.error('Error fetching contract:', error);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignContract = async (signature: string, signatureType: 'drawn' | 'typed') => {
    if (!contract || !signature || !contractId) return;

    setSigning(true);
    try {
      const response = await fetch(`/api/contracts/${contractId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          isSigned: true,
          signature,
          signatureType
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setContract(data.contract);
      } else {
        setError('Failed to sign contract');
      }
    } catch (error) {
      console.error('Error signing contract:', error);
      setError('Network error. Please try again.');
    } finally {
      setSigning(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading contract...</p>
        </div>
      </div>
    );
  }

  if (error || !contract) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">
            {error || 'Contract not found'}
          </h2>
          <Link
            href="/dashboard"
            className="text-indigo-600 hover:text-indigo-900"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Contract Details
              </h1>
              <p className="text-gray-600">
                {contract.clientName} • {new Date(contract.eventDate).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {!contract.isSigned && contractId && (
                <Link
                  href={`/contracts/${contractId}/edit`}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  Edit Contract
                </Link>
              )}
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg">
          {/* Contract Info */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Client Name</h3>
                <p className="text-lg text-gray-900">{contract.clientName}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Event Date</h3>
                <p className="text-lg text-gray-900">
                  {new Date(contract.eventDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Event Venue</h3>
                <p className="text-lg text-gray-900">{contract.eventVenue}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Service Package</h3>
                <p className="text-lg text-gray-900">{contract.servicePackage}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Total Amount</h3>
                <p className="text-lg text-gray-900">${contract.amount.toLocaleString()}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Status</h3>
                <span
                  className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${
                    contract.isSigned
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {contract.isSigned ? 'Signed' : 'Draft'}
                </span>
              </div>
            </div>
          </div>

          {/* Contract Content */}
          <div className="px-6 py-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Contract Terms</h2>
            <div 
              className="prose max-w-none text-black"
              dangerouslySetInnerHTML={{ __html: contract.content }}
            />
          </div>

          {/* Signature Section */}
          <div className="px-6 py-6 border-t border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Digital Signature</h2>
            
            {contract.isSigned ? (
              <Signature
                onSignatureChange={() => {}}
                existingSignature={contract.signature}
                existingType={contract.signatureType}
              />
            ) : (
              <div>
                <p className="text-sm text-gray-600 mb-4">
                  By signing this contract, you agree to all terms and conditions outlined above.
                </p>
                <Signature
                  onSignatureChange={handleSignContract}
                />
                {signing && (
                  <div className="mt-4 flex items-center text-sm text-gray-600">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600 mr-2"></div>
                    Signing contract...
                  </div>
                )}
              </div>
            )}
          </div>

          {contract.isSigned && (
            <div className="px-6 py-4 bg-green-50 border-t border-green-200">
              <div className="flex items-center">
                <div className="text-green-600 mr-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-green-800">
                  This contract has been digitally signed and is now final.
                </p>
              </div>
              <p className="text-xs text-green-600 mt-1">
                Signed on {new Date(contract.updatedAt).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}