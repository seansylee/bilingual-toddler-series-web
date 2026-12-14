import { Fragment } from 'react';

/**
 * Renders plain copy, keeping hyphenated compounds such as "grown-ups" or
 * "Korean–English" on one line so they never split across a line break.
 */
export function Phrase({ text }: { text: string }) {
  const parts = text.split(/(\S+[-–]\S+)/);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <span key={i} className="nowrap">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
