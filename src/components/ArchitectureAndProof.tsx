import { ASSETS, CHANGELOG, COMPARISON_ROWS, TESTIMONIALS } from '../data/siteContent';
import { ResilientImage } from './ResilientImage';

export function ArchitectureAndProof() {
  return (
    <section
      id="architecture"
      className="relative py-20 lg:py-24 border-b border-[rgb(var(--uv-secondary-rgb)/0.28)]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold neon-text-secondary mb-2">
            Two Ways to Run It
          </p>
          <h2 className="font-display-cyber text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-[1.06] text-[#f2f5ff]">
            Start with the app. Graduate to PlatypiOS anytime.
          </h2>
        </div>

        {/* Comparison Table with both product logos */}
        <div className="uv-frame overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/12 bg-white/[0.04] text-xs font-medium text-[#c0c8e4]">
                <th scope="col" className="py-4 px-6 w-[22%]">Area</th>
                <th scope="col" className="py-4 px-6 w-[39%] text-[#f2f5ff]">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="h-7 w-7 overflow-hidden rounded-lg border border-[rgb(var(--uv-primary-rgb)/0.6)] shrink-0">
                      <ResilientImage
                        src={ASSETS.logoNaughtyPlatypus}
                        alt=""
                        fallbackTitle="NP"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span className="font-display-cyber text-lg font-bold tracking-wide">
                      Naughty Platypus App
                    </span>
                  </span>
                </th>
                <th scope="col" className="py-4 px-6 w-[39%] text-[#f2f5ff]">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="h-7 w-7 overflow-hidden rounded-lg border border-[rgb(var(--uv-tertiary-rgb)/0.6)] shrink-0">
                      <ResilientImage
                        src={ASSETS.logoPlatypios}
                        alt=""
                        fallbackTitle="OS"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <span className="font-display-cyber text-lg font-bold tracking-wide">
                      PlatypiOS
                    </span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect}>
                  <th scope="row" className="py-4 px-6 font-semibold text-[#f2f5ff] align-top">
                    {row.aspect}
                  </th>
                  <td className="py-4 px-6 text-[#c0c8e4] leading-relaxed align-top">
                    {row.app}
                  </td>
                  <td className="py-4 px-6 text-[#c0c8e4] leading-relaxed align-top">
                    {row.os}
                  </td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="py-4 px-6 font-semibold text-[#f2f5ff] align-top">
                  Price
                </th>
                <td className="py-4 px-6 font-mono neon-text-tertiary tabular-nums">
                  $0 — completely free forever
                </td>
                <td className="py-4 px-6 font-mono neon-text-primary tabular-nums">
                  $0 — completely free forever
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Field Quotes */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between border-t border-[rgb(var(--uv-primary-rgb)/0.34)] pt-6"
            >
              <blockquote className="text-[15px] leading-relaxed text-[#f2f5ff]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-xs text-[#c0c8e4]">
                <span className="font-semibold text-[var(--uv-primary)]">{item.name}</span>
                <span aria-hidden="true" className="mx-1.5 text-[#8b95b8]">·</span>
                <span>{item.role}, {item.organization}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Release History */}
        <div className="mt-16 pt-12 border-t border-[rgb(var(--uv-secondary-rgb)/0.3)]">
          <h3 className="font-display-cyber text-2xl font-bold text-[#f2f5ff] mb-6">
            Recent releases
          </h3>
          <div className="divide-y divide-white/10">
            {CHANGELOG.map((entry) => (
              <div
                key={entry.version}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-4 text-sm"
              >
                <div className="md:col-span-3 flex items-center gap-2 text-[#c0c8e4]">
                  <span className="font-mono font-semibold text-[var(--uv-tertiary)] tabular-nums">
                    {entry.version}
                  </span>
                  <span aria-hidden="true" className="text-[#8b95b8]">·</span>
                  <span>{entry.date}</span>
                </div>
                <p className="md:col-span-9 text-[#c0c8e4] leading-relaxed">
                  {entry.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
