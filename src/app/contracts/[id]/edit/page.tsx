'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Contract } from '@/types';
import RichTextEditor from '@/components/RichTextEditor';

interface EditContractPageProps {
  params: Promise<{ id: string }>;
}

export default function EditContractPage({ params }: EditContractPageProps) {
  const [contract, setContract] = useState<Contract | null>(null);
  const [formData, setFormData] = useState({
    clientName: '',
    eventDate: '',
    eventVenue: '',
    servicePackage: '',
    amount: '',
    content: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [showAiHelp, setShowAiHelp] = useState(false);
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
        const contract = data.contract;
        setContract(contract);
        setFormData({
          clientName: contract.clientName,
          eventDate: contract.eventDate,
          eventVenue: contract.eventVenue,
          servicePackage: contract.servicePackage,
          amount: contract.amount.toString(),
          content: contract.content
        });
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContentChange = (content: string) => {
    setFormData(prev => ({
      ...prev,
      content
    }));
  };

  const handleAiAssist = async () => {
    if (!formData.clientName || !formData.eventDate || !formData.eventVenue || !formData.servicePackage || !formData.amount) {
      setError('Please fill in all basic details before using AI assist.');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/ai-assist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientName: formData.clientName,
          eventDate: formData.eventDate,
          eventVenue: formData.eventVenue,
          servicePackage: formData.servicePackage,
          amount: parseFloat(formData.amount)
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setFormData(prev => ({
          ...prev,
          content: data.content
        }));
        setAiSuggestions(data.suggestions || []);
        setShowAiHelp(true);
      } else {
        setError('Failed to generate AI content. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.clientName || !formData.eventDate || !formData.eventVenue || !formData.servicePackage || !formData.amount || !formData.content) {
      setError('Please fill in all fields.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const response = await fetch(`/api/contracts/${contractId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount)
        }),
      });

      if (response.ok) {
        router.push(`/contracts/${contractId}`);
      } else if (response.status === 401) {
        router.push('/login');
      } else {
        const data = await response.json();
        setError(data.error || 'Failed to update contract');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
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

  if (error && !contract) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">
            {error}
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

  if (contract?.isSigned) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-yellow-600 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">
            Contract is Signed
          </h2>
          <p className="text-gray-600 mb-4">
            This contract has been signed and cannot be edited.
          </p>
          <Link
            href={`/contracts/${contractId}`}
            className="text-indigo-600 hover:text-indigo-900"
          >
            View Contract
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
                Edit Contract
              </h1>
              <p className="text-gray-600">Update contract details</p>
            </div>
            <Link
              href={`/contracts/${contractId}`}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium"
            >
              Cancel
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-6">Contract Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="clientName" className="block text-sm font-medium text-black">
                  Client Name
                </label>
                <input
                  type="text"
                  id="clientName"
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="eventDate" className="block text-sm font-medium text-black">
                  Event Date
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="eventVenue" className="block text-sm font-medium text-black">
                  Event Venue
                </label>
                <input
                  type="text"
                  id="eventVenue"
                  name="eventVenue"
                  value={formData.eventVenue}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="servicePackage" className="block text-sm font-medium text-black">
                  Service Package
                </label>
                <input
                  type="text"
                  id="servicePackage"
                  name="servicePackage"
                  value={formData.servicePackage}
                  onChange={handleInputChange}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="amount" className="block text-sm font-medium text-black">
                  Total Amount ($)
                </label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-medium text-gray-900">Contract Content</h2>
              <button
                type="button"
                onClick={handleAiAssist}
                disabled={saving}
                className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>{saving ? 'Regenerating...' : 'Regenerate with AI'}</span>
              </button>
            </div>

            <RichTextEditor
              content={formData.content}
              onChange={handleContentChange}
              placeholder="Edit your contract content..."
            />

            {showAiHelp && aiSuggestions.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-md">
                <h3 className="text-sm font-medium text-blue-900 mb-2">AI Suggestions:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  {aiSuggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="text-red-800">{error}</div>
            </div>
          )}

          <div className="flex justify-end space-x-4">
            <Link
              href={`/contracts/${contractId}`}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-black hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-md text-sm font-medium"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}