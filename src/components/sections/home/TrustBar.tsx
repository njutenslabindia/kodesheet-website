const companies = [
  'Flipkart', 'Razorpay', 'Swiggy', 'Zomato', 'CRED', 'Ola', 'Meesho', 'PhonePe',
]

export function TrustBar() {
  return (
    <section className="py-16 border-y border-brand-border" aria-label="Trusted by developers at">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-label-sm text-brand-muted uppercase tracking-widest mb-10">
          Trusted by developers at
        </p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {companies.map((company) => (
            <span
              key={company}
              className="text-body-lg font-semibold text-brand-muted/40 hover:text-brand-muted/70 transition-colors duration-300"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
