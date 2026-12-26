import { Link, NavLink } from 'react-router-dom';
import { POLICY_PAGES } from '../data/policies';

interface PolicyPageProps {
  policyKey: keyof typeof POLICY_PAGES;
}

const POLICY_NAV = [
  { to: '/delivery-information', label: 'Delivery Information' },
  { to: '/return-policy', label: 'Return Policy' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
];

export function PolicyPage({ policyKey }: PolicyPageProps) {
  const policy = POLICY_PAGES[policyKey];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-xs text-taupe">
        <Link to="/" className="hover:text-espresso">
          Home
        </Link>
        <span className="mx-2" aria-hidden="true">
          /
        </span>
        <span className="text-espresso">{policy.title}</span>
      </nav>

      <div className="mt-4 border-b border-hairline pb-8">
        <h1 className="font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-semibold text-espresso">
          {policy.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-taupe">{policy.subtitle}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <nav
            aria-label="Customer policies"
            className="rounded-lg border border-hairline bg-surface p-4"
          >
            <p className="px-3 pb-2 text-xs font-medium text-taupe">Customer Policies</p>
            <div className="space-y-1">
              {POLICY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-beige font-medium text-espresso'
                        : 'text-taupe hover:bg-ivory hover:text-espresso'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        </aside>

        <article className="rounded-lg border border-hairline bg-surface p-6 sm:p-8 lg:col-span-8">
          <p className="rounded-md border border-champagne/40 bg-ivory px-4 py-3 text-xs leading-relaxed text-taupe">
            {policy.editableNotice}
          </p>

          <div className="mt-8 space-y-8">
            {policy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-taupe">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-taupe">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
