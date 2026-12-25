/**
 * Thai has no spaces between words, only between phrases, so browsers happily break a headline
 * mid-phrase. This keeps each space-separated phrase together and lets lines break between them.
 */
export function Phrases({ children }) {
  return children.split(' ').map((phrase, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <span className="phrase">{phrase}</span>
    </span>
  ))
}
