import { Fragment } from 'react';

/** Text whose words rise into place one after another once `play` is true. */
export function Words({ text, play = true, delay = 0 }: { text: string; play?: boolean; delay?: number }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span
            className={`inline-block ${play ? 'rise' : 'rise-wait'}`}
            style={{ animationDelay: `${delay + i * 70}ms` }}
          >
            {word}
          </span>{' '}
        </Fragment>
      ))}
    </>
  );
}
