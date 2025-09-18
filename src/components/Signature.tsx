'use client';

import { useRef, useState, useEffect } from 'react';
import SignatureCanvas from 'react-signature-canvas';

interface SignatureProps {
  onSignatureChange: (signature: string, type: 'drawn' | 'typed') => void;
  existingSignature?: string;
  existingType?: 'drawn' | 'typed';
}

export default function Signature({ onSignatureChange, existingSignature, existingType }: SignatureProps) {
  const signatureRef = useRef<SignatureCanvas>(null);
  const [signatureMode, setSignatureMode] = useState<'draw' | 'type'>('draw');
  const [typedSignature, setTypedSignature] = useState('');
  const [hasSignature, setHasSignature] = useState(false);
  const [pendingSignature, setPendingSignature] = useState<string>('');
  const [pendingType, setPendingType] = useState<'drawn' | 'typed' | null>(null);

  useEffect(() => {
    if (existingSignature && existingType) {
      setHasSignature(true);
      if (existingType === 'typed') {
        setSignatureMode('type');
        setTypedSignature(existingSignature);
      } else {
        setSignatureMode('draw');
        // For drawn signatures, we'll display them as read-only
      }
    }
  }, [existingSignature, existingType]);

  const handleClear = () => {
    if (signatureMode === 'draw' && signatureRef.current) {
      signatureRef.current.clear();
    } else {
      setTypedSignature('');
    }
    setHasSignature(false);
    setPendingSignature('');
    setPendingType(null);
  };

  const handleSaveDrawnSignature = () => {
    if (signatureRef.current && !signatureRef.current.isEmpty()) {
      const signatureData = signatureRef.current.toDataURL();
      setPendingSignature(signatureData);
      setPendingType('drawn');
    }
  };

  const handleSaveTypedSignature = () => {
    if (typedSignature.trim()) {
      setPendingSignature(typedSignature.trim());
      setPendingType('typed');
    }
  };

  const handleTypedSignatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTypedSignature(value);
    setPendingSignature('');
    setPendingType(null);
  };

  const handleAccept = () => {
    if (pendingSignature && pendingType) {
      setHasSignature(true);
      onSignatureChange(pendingSignature, pendingType);
      setPendingSignature('');
      setPendingType(null);
    }
  };

  if (existingSignature && existingType) {
    return (
      <div className="border border-gray-300 rounded-md p-4 bg-gray-50">
        <h3 className="text-sm font-medium text-black mb-3">Contract Signature</h3>
        {existingType === 'drawn' ? (
          <div className="bg-white border rounded p-4">
            <img 
              src={existingSignature} 
              alt="Signature" 
              className="max-w-full h-auto max-h-24"
            />
          </div>
        ) : (
          <div className="bg-white border rounded p-4">
            <div 
              className="text-2xl text-black"
              style={{ fontFamily: 'Brush Script MT, cursive', color: '#000' }}
            >
              {existingSignature}
            </div>
          </div>
        )}
        <p className="text-xs text-gray-500 mt-2">
          Signed as {existingType === 'drawn' ? 'drawn signature' : 'typed signature'}
        </p>
      </div>
    );
  }

  return (
    <div className="border border-gray-300 rounded-md p-4">
      <h3 className="text-sm font-medium text-black mb-3">Digital Signature</h3>
      
      {/* Signature Mode Toggle */}
      <div className="flex space-x-1 mb-4 bg-gray-100 p-1 rounded-md">
        <button
          type="button"
          onClick={() => setSignatureMode('draw')}
          className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
            signatureMode === 'draw'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Draw Signature
        </button>
        <button
          type="button"
          onClick={() => setSignatureMode('type')}
          className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
            signatureMode === 'type'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Type Signature
        </button>
      </div>

      {signatureMode === 'draw' ? (
        <div>
          <div className="border border-gray-300 rounded-md bg-white">
            <SignatureCanvas
              ref={signatureRef}
              canvasProps={{
                width: 400,
                height: 150,
                className: 'signature-canvas w-full h-32'
              }}
              onEnd={handleSaveDrawnSignature}
            />
          </div>
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-500">
              Draw your signature in the box above
            </p>
            <div className="flex gap-2">
              {pendingSignature && pendingType === 'drawn' && (
                <button
                  type="button"
                  onClick={handleAccept}
                  className="text-green-600 hover:text-green-800 text-lg"
                  title="Accept signature"
                >
                  ✓
                </button>
              )}
              <button
                type="button"
                onClick={handleClear}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <input
            type="text"
            value={typedSignature}
            onChange={handleTypedSignatureChange}
            placeholder="Type your full name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-2xl text-black placeholder:text-black focus:text-black focus:placeholder:text-black"
            style={{ fontFamily: 'Brush Script MT, cursive', color: '#000', caretColor: '#000' }}
          />
          <div className="flex justify-between items-center mt-2">
            <p className="text-xs text-gray-500">
              Type your full name above
            </p>
            <div className="flex gap-2">
              {typedSignature.trim() && (
                <button
                  type="button"
                  onClick={() => { setPendingSignature(typedSignature.trim()); setPendingType('typed'); handleAccept(); }}
                  className="text-green-600 hover:text-green-800 text-lg"
                  title="Accept signature"
                >
                  ✓ Accept
                </button>
              )}
              <button
                type="button"
                onClick={handleClear}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {hasSignature && (
        <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-800">
            ✓ Signature captured
          </p>
        </div>
      )}
    </div>
  );
}