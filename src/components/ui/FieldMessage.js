"use client";

import { FieldError } from "@heroui/react";
import { useLanguage } from "@/components/language/LanguageProvider";
import { formatDate } from "@/lib/dates";

// The error under a field, in our own words. The browser's words are in the browser's
// language. Give it the same type, minLength, min and max as the field, if it has them.
export default function FieldMessage({ type, minLength, min, max }) {
  const { language, t } = useLanguage();

  function getText({ validationDetails: problem, validationErrors }) {
    if (problem.customError) return validationErrors.join(" "); // from the field's validate
    if (problem.badInput) {
      return type === "time" ? t("Choose a valid time.") : t("Choose a valid date.");
    }
    if (problem.valueMissing) return t("Fill in this field.");
    if (problem.typeMismatch) return t("Enter a full email address, such as you@example.com.");
    if (problem.tooShort) return t("Use {min} characters or more.", { min: minLength });
    if (problem.rangeUnderflow) {
      return t("Choose {date} or later.", { date: formatDate(min, language) });
    }
    if (problem.rangeOverflow) {
      return t("Choose {date} or earlier.", { date: formatDate(max, language) });
    }
    return validationErrors.join(" ");
  }

  return <FieldError>{getText}</FieldError>;
}
