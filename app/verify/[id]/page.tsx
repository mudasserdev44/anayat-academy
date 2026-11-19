// app/verify/[id]/page.tsx
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

// Temporary Local Records (Baad mein isay API/Database se connect kar sakte hain)
const studentRecords: Record<string, { name: string; course: string; date: string; status: string }> = {
  "AA-2026-001": {
    name: "Muhammad Hassan",
    course: "Full-Stack Web Development",
    date: "November 20, 2026",
    status: "Verified & Authentic"
  },
  "AA-2026-002": {
    name: "Fatima Bilal",
    course: "Basic Computer Course with Python",
    date: "November 20, 2026",
    status: "Verified & Authentic"
  },
  "AA-2026-003": {
    name: "Mohid Bilal",
    course: "Basic Computer Course with Python",
    date: "November 20, 2026",
    status: "Verified & Authentic"
  },
  "AA-2026-004": {
    name: "Muhammad Hassan",
    course: "Basic Computer Course with graphics",
    date: "November 20, 2026",
    status: "Verified & Authentic"
  }
};

export default function CertificateVerifyPage() {
  const params = useParams();
  const certificateId = params?.id as string;
  
  const [loading, setLoading] = useState(true);
  const [studentData, setStudentData] = useState<any>(null);

  useEffect(() => {
    // ID Check karna
    if (certificateId && studentRecords[certificateId]) {
      setStudentData(studentRecords[certificateId]);
    } else {
      setStudentData(null);
    }
    setLoading(false);
  }, [certificateId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-600 animate-pulse">Verifying Certificate Details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-lg p-6 text-center border-t-4 border-blue-600">
        {studentData ? (
          <div>
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              ✓
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Anayat Academy</h1>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Official Certificate Verification</p>
            
            <div className="mt-2 inline-block bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full font-semibold border border-green-200">
              {studentData.status}
            </div>

            <div className="mt-6 text-left bg-gray-50 p-4 rounded-xl space-y-3 border border-gray-200 text-sm">
              <p><strong className="text-gray-600 block text-xs">CERTIFICATE ID</strong> <span className="text-gray-900 font-mono font-bold">{certificateId}</span></p>
              <p><strong className="text-gray-600 block text-xs">STUDENT NAME</strong> <span className="text-gray-900 font-semibold">{studentData.name}</span></p>
              <p><strong className="text-gray-600 block text-xs">COURSE COMPLETED</strong> <span className="text-gray-900 font-semibold">{studentData.course}</span></p>
              <p><strong className="text-gray-600 block text-xs font-mono">ISSUE DATE</strong> <span className="text-gray-900">{studentData.date}</span></p>
            </div>
          </div>
        ) : (
          <div>
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              ✕
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Invalid Certificate</h1>
            <p className="text-sm text-red-500 mt-2">
              The certificate ID <span className="font-mono font-semibold">({certificateId})</span> was not found in Anayat Academy records.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}