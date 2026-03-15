import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="no-underline">
            <div className="font-serif text-[1.75rem] font-semibold text-navy">
              [ Journal Name ]
            </div>
          </Link>
          <p className="text-[0.85rem] text-text-tertiary mt-2">
            Create an account to submit manuscripts or register as a reviewer
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg border border-border-light shadow-sm">
          <button
            className="w-full flex items-center justify-center gap-3 bg-[#A6CE39] text-white py-3 px-4 rounded-[6px] text-[0.9rem] font-semibold mb-6 hover:opacity-90 transition-opacity"
            disabled
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.041-2.372 4.041-3.722 0-2.016-1.284-3.722-3.953-3.722h-2.384z"/>
            </svg>
            Register with ORCID
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-light" />
            </div>
            <div className="relative flex justify-center text-[0.75rem]">
              <span className="bg-white px-4 text-text-tertiary uppercase tracking-[0.1em] font-semibold">
                Or use email
              </span>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="block text-[0.78rem] font-semibold text-text-secondary mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-border rounded-[6px] text-[0.9rem] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                placeholder="Dr. Jane Smith"
                disabled
              />
            </div>
            <div>
              <label className="block text-[0.78rem] font-semibold text-text-secondary mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-4 py-2.5 border border-border rounded-[6px] text-[0.9rem] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                placeholder="you@institution.edu"
                disabled
              />
            </div>
            <div>
              <label className="block text-[0.78rem] font-semibold text-text-secondary mb-1.5">
                Institution
              </label>
              <input
                type="text"
                className="w-full px-4 py-2.5 border border-border rounded-[6px] text-[0.9rem] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                placeholder="University of Veterinary Medicine"
                disabled
              />
            </div>
            <div>
              <label className="block text-[0.78rem] font-semibold text-text-secondary mb-1.5">
                Password
              </label>
              <input
                type="password"
                className="w-full px-4 py-2.5 border border-border rounded-[6px] text-[0.9rem] focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                placeholder="••••••••"
                disabled
              />
            </div>
            <button
              type="button"
              className="w-full bg-navy text-white py-3 px-4 rounded-[6px] text-[0.9rem] font-semibold hover:bg-navy-light transition-colors disabled:opacity-50"
              disabled
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-[0.82rem] text-text-tertiary mt-6">
            Registration will be functional in a future phase.
          </p>
        </div>

        <p className="text-center text-[0.82rem] text-text-tertiary mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-teal font-semibold no-underline hover:underline"
          >
            Sign in
          </Link>
        </p>

        <p className="text-center mt-4">
          <Link
            href="/"
            className="text-[0.82rem] text-text-tertiary no-underline hover:text-navy"
          >
            &larr; Back to Journal
          </Link>
        </p>
      </div>
    </div>
  );
}
