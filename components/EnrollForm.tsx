"use client";

import { useMemo, useState } from "react";

type Props = { preselected?: string };

const COURSE_OPTIONS = [
  "Web Development (MERN)",
  "Python Programming",
  "Graphics Designing",
  "Basic Computer Course",
];

const COUNSELING_OPTIONS = [
  "Track Guidance",
  "Interview Preparation",
  "Resume Review",
];

const ACADEMY_ADMISSION_OPTIONS = [
  "New Admission",
  "Fee / Scholarship Query",
  "Documents & Process",
];

const INFO_OPTIONS = ["General Info", "Class Schedule", "Fees & Batches"];

export default function EnrollForm({ preselected }: Props) {
  const [enrollmentFor, setEnrollmentFor] = useState<string>("Course Admission");

  const detailLabel = useMemo(() => {
    switch (enrollmentFor) {
      case "Course Admission":
        return "Select Course";
      case "Academy Admission":
        return "Admission Topic";
      case "Career Counseling":
        return "Counseling Topic";
      default:
        return "Request Topic";
    }
  }, [enrollmentFor]);

  const options = useMemo(() => {
    switch (enrollmentFor) {
      case "Course Admission":
        return COURSE_OPTIONS;
      case "Academy Admission":
        return ACADEMY_ADMISSION_OPTIONS;
      case "Career Counseling":
        return COUNSELING_OPTIONS;
      default:
        return INFO_OPTIONS;
    }
  }, [enrollmentFor]);

  const initialDetail =
    enrollmentFor === "Course Admission" && preselected && COURSE_OPTIONS.includes(preselected)
      ? preselected
      : undefined;

  return (
    <form className="space-y-6 p-6 md:p-8 rounded-2xl border border-slate-200 bg-white">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
            Enrollment For
          </label>
          <select
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all appearance-none"
            value={enrollmentFor}
            onChange={(e) => setEnrollmentFor(e.target.value)}
          >
            <option>Course Admission</option>
            <option>Academy Admission</option>
            <option>Career Counseling</option>
            <option>Information Request</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
            {detailLabel}
          </label>
          <select
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all appearance-none"
            defaultValue={initialDetail}
          >
            {initialDetail && !options.includes(initialDetail) ? (
              <option>{initialDetail}</option>
            ) : null}
            {options.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Your Full Name"
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
            Father Name
          </label>
          <input
            type="text"
            placeholder="Father Name"
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
          Address
        </label>
        <input
          type="text"
          placeholder="House / Street / City"
          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
            Contact Number
          </label>
          <input
            type="tel"
            placeholder="03XX-XXXXXXX"
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-600">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-primary focus:ring-2 ring-primary/30 transition-all"
          />
        </div>
      </div>

      <button className="w-full py-4 bg-primary text-white font-black rounded-xl hover:shadow-neon hover:scale-[1.02] transition-all uppercase tracking-widest">
        Submit Enrollment
      </button>

      <p className="text-xs text-slate-500">
        By submitting, you agree to be contacted by Anayat Academy regarding your
        enrollment. Your data will be handled with care.
      </p>
    </form>
  );
}
