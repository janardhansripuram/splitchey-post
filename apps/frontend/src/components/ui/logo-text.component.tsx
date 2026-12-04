import React from 'react';

/**
 * SplitChey Post wordmark — the real SplitChey name logo.
 * White variant (used on dark surfaces: auth page, connect modal, billing).
 */
export const LogoTextComponent = () => {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/splitchey-logo-white.png"
      alt="SplitChey Post"
      style={{height: 40, width: 'auto', display: 'block'}}
    />
  );
};
