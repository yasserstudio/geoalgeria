// Garbled text (private tracker #492).
//
// Some BaridiMap addresses were saved as UTF-8, read back as Windows-1252 and
// saved again, once or twice: "Cité" became "CitÃ©", "N°" became "NÂ°" or
// "NÃ‚Â°". Reversing that is exact when every character maps back to one byte
// and the bytes are valid UTF-8; anything else (a byte lost on the way, even
// when the bytes left still decode to a control character) is left as it is, the validator refuses it, and a reviewed correction in
// quality/overrides/ fixes it.

// The Windows-1252 characters at bytes 0x80 to 0x9F; the rest of 0x00 to 0xFF
// are the Latin-1 code points themselves.
const CP1252 = new Map(
  [..."€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008DŽ\u008F\u0090‘’“”•–\u2014˜™š›œ\u009DžŸ"].map((c, i) => [c, 0x80 + i]),
);

const GARBLED = /[ÃÂâ][\u0080-¿€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–\u2014˜™š›œžŸ]/;

/** Whether the text still holds a garbled UTF-8 sequence. */
export const isGarbled = (value) => typeof value === "string" && GARBLED.test(value);

const decoder = new TextDecoder("utf-8", { fatal: true });

/** One layer undone, or null when the text cannot have been produced that way. */
function undoOnce(text) {
  const bytes = [];
  for (const c of text) {
    const code = c.codePointAt(0);
    const byte = code <= 0xff ? code : CP1252.get(c);
    if (byte === undefined) return null;
    bytes.push(byte);
  }
  try {
    return decoder.decode(Uint8Array.from(bytes));
  } catch {
    return null;
  }
}

/** JSON pointer and value of every garbled string in `value`. */
function garbledHits(value, pointer = "") {
  if (isGarbled(value)) return [[pointer, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => garbledHits(v, `${pointer}/${i}`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => garbledHits(v, `${pointer}/${k}`));
  return [];
}

/**
 * The validator gate (private tracker #524): one error per published string, in any field, that
 * still holds garbled text.
 * @param {{ label: string, json: unknown }[]} files parsed published documents
 * @returns {string[]} empty when clean
 */
export const garbledErrors = (files) =>
  files.flatMap(({ label, json }) =>
    garbledHits(json).map(
      ([pointer, found]) =>
        `${label}: garbled text at ${pointer} ${JSON.stringify(found)}, repair it or correct it in quality/overrides/`,
    ),
  );

/** The text with every layer of garbling undone, or unchanged when it cannot be. */
export function repairMojibake(value) {
  if (!isGarbled(value)) return value;
  let text = value;
  for (let i = 0; i < 4 && isGarbled(text); i++) {
    const undone = undoOnce(text);
    if (undone === null || undone === text) break;
    text = undone;
  }
  return isGarbled(text) ? value : text;
}
