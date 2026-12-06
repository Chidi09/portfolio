import React from 'react';
import { ArrowUpRight, Package } from 'lucide-react';
import { publishedPackages } from '../data/portfolioData';

const Packages = () => {
  return (
    <section
      id="packages"
      className="py-24 md:py-32 border-b border-neutral-200 dark:border-neutral-800 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-neutral-500 mb-3">
              Section 03 // Open-Source Registries
            </div>
            <h2 className="text-3xl sm:text-4xl font-light text-neutral-950 dark:text-white tracking-tight">
              Published <span className="font-serif italic font-normal">Packages</span>
            </h2>
          </div>
          <p className="text-sm font-mono text-neutral-500 max-w-md">
            Production frameworks, compilers, native NAPI bindings, and SDKs published across crates.io, pub.dev, npm, and pkg.go.dev.
          </p>
        </div>

        {/* Registry Totals Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 mb-10 divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800 font-mono">
          {publishedPackages.summary.map((item) => (
            <div key={item.registry} className="p-5 sm:p-6">
              <div className="text-2xl sm:text-3xl font-light text-neutral-950 dark:text-white">
                {item.count}
              </div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-500 mt-1">
                {item.label}
              </div>
              <div className="text-[10px] text-neutral-400 mt-0.5">
                {item.registry}
              </div>
            </div>
          ))}
        </div>

        {/* 2x2 Ecosystem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {publishedPackages.ecosystems.map((eco) => (
            <div
              key={eco.id}
              className="border border-neutral-200 dark:border-neutral-800 p-7 sm:p-8 bg-white dark:bg-neutral-950 flex flex-col justify-between space-y-6 transition-colors hover:border-neutral-400 dark:hover:border-neutral-700"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800/80 pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500 mb-1.5">
                      <Package className="w-3.5 h-3.5" />
                      <span>{eco.registry}</span>
                      <span>·</span>
                      <span>{eco.version}</span>
                    </div>
                    <h3 className="font-sans font-medium text-lg sm:text-xl text-neutral-950 dark:text-white">
                      {eco.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 whitespace-nowrap">
                    {eco.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                  {eco.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {eco.packages.map((pkg) => (
                    <span
                      key={pkg}
                      className="font-mono text-[11px] px-2 py-0.5 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 bg-neutral-50 dark:bg-neutral-900/70"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <span className="text-[11px] text-neutral-400">{eco.stats}</span>
                <div className="flex items-center gap-4">
                  {eco.registryUrl && (
                    <a
                      href={eco.registryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-900 dark:text-neutral-100 hover:opacity-70 underline underline-offset-4 decoration-neutral-300 dark:decoration-neutral-700 transition-opacity"
                    >
                      <span>Registry</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {eco.docsUrl && (
                    <a
                      href={eco.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
                    >
                      <span>Docs</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;
