/**
 * Letter-roll text for buttons and links. Put `roll-trigger` on the
 * hoverable parent; screen readers get the plain text.
 */
const RollText = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true" className="roll-content">
      {text.split("").map((character, index) => (
        <span key={index} className="roll-char">
          {character === " " ? " " : character}
        </span>
      ))}
    </span>
  </>
);

export default RollText;
