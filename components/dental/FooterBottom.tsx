export function FooterBottom() {
  return (
    <div className="mt-10 flex flex-col gap-3 border-t border-nagem-line pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13px] text-nagem-muted">
        © 2026 Nagem Clinic. All rights reserved.
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-nagem-muted">
        <a href="#privacy" className="transition hover:text-nagem-gold-dark">
          Privacy Policy
        </a>
        <a href="#terms" className="transition hover:text-nagem-gold-dark">
          Terms of Use
        </a>
      </div>
    </div>
  );
}
