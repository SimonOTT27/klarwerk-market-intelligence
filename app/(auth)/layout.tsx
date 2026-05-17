export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#27695a] to-[#3d9178] mb-4 shadow-lg shadow-[#3d9178]/20">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="M3 3v18h18" />
              <path d="M7 16l4-4 4 4 5-5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#e4eeea]">Veyra Scout</h1>
          <p className="text-sm text-[#849990] mt-1">von Klarwerk Digital</p>
        </div>
        {children}
      </div>
    </div>
  );
}
