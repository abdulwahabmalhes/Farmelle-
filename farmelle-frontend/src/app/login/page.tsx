'use client';

import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="bg-farmelle-white min-h-screen py-24">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white p-8 md:p-12 shadow-sm border border-farmelle-beige/50">
          <div className="text-center mb-10">
            <h1 className="font-serif text-3xl text-farmelle-taupe mb-4">Welcome Back</h1>
            <p className="text-farmelle-taupe/60 text-sm">Please enter your details to sign in.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs uppercase tracking-wider text-farmelle-taupe font-bold mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full border-b border-farmelle-beige py-3 text-sm focus:outline-none focus:border-farmelle-gold bg-transparent transition-colors"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-wider text-farmelle-taupe font-bold mb-2">Password</label>
              <input 
                type="password" 
                className="w-full border-b border-farmelle-beige py-3 text-sm focus:outline-none focus:border-farmelle-gold bg-transparent transition-colors"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-farmelle-taupe/80 cursor-pointer">
                <input type="checkbox" className="accent-farmelle-gold" />
                Remember me
              </label>
              <a href="#" className="text-sm text-farmelle-taupe/80 hover:text-farmelle-pink transition-colors">
                Forgot Password?
              </a>
            </div>

            <button className="w-full bg-farmelle-taupe text-farmelle-white py-4 font-bold uppercase tracking-wider text-sm hover:bg-farmelle-pink transition-colors mt-8">
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-farmelle-taupe/80">
              Don't have an account?{' '}
              <Link href="/register" className="font-bold text-farmelle-taupe hover:text-farmelle-pink transition-colors">
                Register
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
