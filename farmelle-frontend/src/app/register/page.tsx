'use client';

import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="bg-farmelle-white min-h-screen py-24">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white p-8 md:p-12 shadow-sm border border-farmelle-beige/50">
          <div className="text-center mb-10">
            <h1 className="font-serif text-3xl text-farmelle-taupe mb-4">Create Account</h1>
            <p className="text-farmelle-taupe/60 text-sm">Join Farmelle to track orders and save favorites.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-farmelle-taupe font-bold mb-2">First Name</label>
                <input 
                  type="text" 
                  className="w-full border-b border-farmelle-beige py-3 text-sm focus:outline-none focus:border-farmelle-gold bg-transparent transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-farmelle-taupe font-bold mb-2">Last Name</label>
                <input 
                  type="text" 
                  className="w-full border-b border-farmelle-beige py-3 text-sm focus:outline-none focus:border-farmelle-gold bg-transparent transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-farmelle-taupe font-bold mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full border-b border-farmelle-beige py-3 text-sm focus:outline-none focus:border-farmelle-gold bg-transparent transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-wider text-farmelle-taupe font-bold mb-2">Password</label>
              <input 
                type="password" 
                className="w-full border-b border-farmelle-beige py-3 text-sm focus:outline-none focus:border-farmelle-gold bg-transparent transition-colors"
              />
            </div>

            <button className="w-full bg-farmelle-taupe text-farmelle-white py-4 font-bold uppercase tracking-wider text-sm hover:bg-farmelle-pink transition-colors mt-8">
              Create Account
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-farmelle-taupe/80">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-farmelle-taupe hover:text-farmelle-pink transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
