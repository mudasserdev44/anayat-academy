// components/Certificate.tsx
import { QRCodeSVG } from 'qrcode.react';

interface CertificateProps {
  studentName: string;
  courseName: string;
  certificateId: string; // E.g., "AA-2026-001"
  issueDate: string;
}

export default function Certificate({ studentName, courseName, certificateId, issueDate }: CertificateProps) {
  // Direct aapki Vercel website ka URL:
  const verificationUrl = `https://anayat-academy.vercel.app/verify/${certificateId}`;

  return (
    <div className="border-8 border-amber-500 p-8 max-w-2xl mx-auto text-center bg-white shadow-lg">
      <h1 className="text-3xl font-bold text-gray-800">Certificate of Completion</h1>
      <p className="mt-4 text-gray-600">This is to certify that</p>
      <h2 className="text-2xl font-semibold text-blue-600 my-2">{studentName}</h2>
      <p className="text-gray-600">has successfully completed the course</p>
      <h3 className="text-xl font-medium text-gray-800 my-2">{courseName}</h3>
      
      <div className="flex justify-between items-center mt-12">
        <div className="text-left">
          <p className="text-sm text-gray-500">Certificate ID: {certificateId}</p>
          <p className="text-sm text-gray-500">Issued Date: {issueDate}</p>
        </div>

        {/* Dynamic QR Code */}
        <div className="p-2 bg-white border rounded text-center">
          <QRCodeSVG value={verificationUrl} size={90} />
          <span className="text-[10px] text-gray-500 block mt-1">Scan to Verify</span>
        </div>
      </div>
    </div>
  );
}