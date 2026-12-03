import React from 'react';
import KucingMascot from '../KucingMascot';

/**
 * PageBanner — Clean editorial page header (quiet chrome, crisp hierarchy, zero flyer clutter).
 */
const PageBanner = ({
  titleLead,
  titleAccent,
  description,
  showMimi = false,
  compact = false,
  actions = null,
  children = null,
}) => {
  return (
    <header
      className={`border-b border-line ${
        compact ? 'pb-4' : 'pb-6'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          {showMimi && (
            <KucingMascot
              pose="mark"
              size={compact ? 40 : 48}
              className="hidden sm:inline-flex shrink-0"
            />
          )}
          <div className="min-w-0">
            <h1
              className={`font-display font-semibold tracking-[-0.02em] leading-tight text-ink ${
                compact ? 'text-2xl sm:text-[28px]' : 'text-3xl sm:text-[34px]'
              }`}
            >
              <span>{titleLead}</span>
              {titleAccent && (
                <>
                  {' '}
                  <span className="text-accent">{titleAccent}</span>
                </>
              )}
            </h1>
            {description && (
              <p className="text-sm sm:text-base text-ink-secondary mt-1 max-w-2xl leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {actions}
          </div>
        )}
      </div>

      {children && <div className="mt-5">{children}</div>}
    </header>
  );
};

export default PageBanner;
