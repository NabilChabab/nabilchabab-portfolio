const COLORS = [
  "#2f6db5",
  "#a3471f",
  "#1f7a4d",
  "#7a4fc0",
  "#a8366b",
  "#0f6f78",
  "#7d5a12",
];

/** "Ali Oulahcen" -> "AO", "KARIM" -> "KA". Works with Arabic names too. */
const initials = (name) => {
  const words = name.trim().split(/\s+/);
  const letters =
    words.length > 1
      ? [[...words[0]][0], [...words.at(-1)][0]]
      : [...words[0]].slice(0, 2);
  return letters.join("").toUpperCase();
};

/** The same name always has the same color. */
const color = (name) => {
  let sum = 0;
  for (const letter of name.trim().toLowerCase()) {
    sum = (sum * 31 + letter.codePointAt(0)) % 9973;
  }
  return COLORS[sum % COLORS.length];
};

/** A round picture made from a name, or the photo when there is one. */
const Avatar = ({ name, photo, size = "" }) => (
  <span
    aria-hidden="true"
    className={`admin-avatar ${size}`}
    style={{ backgroundColor: color(name) }}
  >
    {photo ? <img src={`/media/${photo}`} alt="" /> : initials(name)}
  </span>
);

export default Avatar;
