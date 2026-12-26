import { z } from "zod";
import { isValidDate } from "@/lib/dates";
import { translate } from "@/lib/i18n";

// A MongoDB id sent by the browser
export const idSchema = (message) => z.string(message).regex(/^[a-f\d]{24}$/i, message);

// Typed text, with a limit. Spaces at the ends are removed, and on one line also
// the extra ones in the middle.
export const lineSchema = (max, emptyMessage, longMessage) =>
  z
    .string(emptyMessage)
    .transform((text) => text.normalize("NFC").replace(/\s+/g, " ").trim())
    .pipe(z.string().min(1, emptyMessage).max(max, longMessage));

// Without t, the messages are in English
const inEnglish = (text, values) => translate(null, text, values);

export const noteSchema = (max, t = inEnglish) =>
  z
    .string(t("Enter the note as text."))
    .transform((note) => note.normalize("NFC").trim())
    .pipe(z.string().max(max, t("Use {max} characters or fewer in the note.", { max })));

export const dateSchema = (message) => z.string(message).refine(isValidDate, message);
