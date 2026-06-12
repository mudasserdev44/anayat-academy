import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid md:grid-cols-[18rem_1fr]">
      <aside className="md:fixed md:inset-y-0 md:left-0 md:w-72 bg-primary/90 backdrop-blur-xl text-white px-6 py-8">
        <div className="text-2xl font-black tracking-tight mb-8">
          Dashboard
        </div>
        <nav className="space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Overview
          </Link>
          <Link href="/dashboard/students" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Students
          </Link>
          <Link href="/dashboard/courses" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Courses
          </Link>
          <Link href="/dashboard/enrollments" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Enrollments
          </Link>
          <Link href="/dashboard/counseling" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Counseling
          </Link>
          <Link href="/dashboard/settings" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Settings
          </Link>
          <Link href="/" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
            Logout
          </Link>
        </nav>
      </aside>
      <main className="md:ml-72 bg-white min-h-screen">
        {children}
      </main>
    </div>
  );
}
