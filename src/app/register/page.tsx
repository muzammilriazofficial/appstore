import RegisterForm from "@/components/RegisterForm";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
      <div className="mb-8 text-center">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-text-tertiary hover:text-text-primary">
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          Back to Home
        </Link>
      </div>
      <div className="mx-auto max-w-sm text-center">
        <h1 className="text-3xl font-bold text-text-primary">Create an account</h1>
        <p className="mt-2 text-sm text-text-tertiary">Join AppStore today</p>
      </div>
      <div className="mt-8">
        <RegisterForm />
      </div>
    </div>
  );
}
