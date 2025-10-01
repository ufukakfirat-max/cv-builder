// app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Build Your Perfect <span className="text-blue-600">CV</span>
          <br />in 2 Minutes
        </h1>
        
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Professional templates, AI-powered cover letters, and instant PDF downloads. 
          Land your dream job faster.
        </p>
        
        <Link 
          href="/builder"
          className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all shadow-xl"
        >
          Create My CV Now →
        </Link>
        
        <div className="mt-12 flex justify-center gap-8 text-sm text-gray-600">
          <div>✓ No registration</div>
          <div>✓ 100% free</div>
          <div>✓ Instant download</div>
        </div>
      </div>
    </main>
  );
}