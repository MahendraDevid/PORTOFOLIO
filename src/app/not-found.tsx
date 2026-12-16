import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md rounded-[2rem] glass-panel p-8 sm:p-10">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          404 // Page Not Found
        </span>
        <h1 className="mt-3 text-4xl font-normal text-[var(--text-primary)] sm:text-5xl">
          Halaman tidak <span className="italic gradient-heading-accent">ditemukan</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          Tautan yang Anda tuju tidak tersedia. Kembali ke halaman utama untuk
          melihat portofolio Mahendra Devid Putra Anwar.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full gradient-accent-btn px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider shadow-sm transition-transform hover:-translate-y-0.5"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
