"use client";

import { Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { primaryButton } from "@/components/ui/ButtonLink";
import {
  buildMailto,
  emptyContactValues,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";

type FieldName = keyof ContactValues;
type Status = { kind: "idle" | "sending" | "success" | "error"; message: string };

const fields: { name: FieldName; label: string; type?: string; autoComplete?: string }[] = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text" },
  { name: "message", label: "Message" },
];

const inputStyles =
  "mt-1.5 block w-full rounded-lg border border-muted/60 bg-page px-4 py-3 text-ink transition-colors focus:border-accent aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";
const errorText = "text-red-700 dark:text-red-300";

type ContactFormProps = {
  /** Address used when there is no form endpoint. */
  recipient: string;
  /** Service that receives submissions, such as Formspree. */
  endpoint: string;
};

export function ContactForm({ recipient, endpoint }: ContactFormProps) {
  const [values, setValues] = useState(emptyContactValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const isSending = status.kind === "sending";

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const name = event.target.name as FieldName;
    const next = { ...values, [name]: event.target.value };
    setValues(next);
    // Once a field is marked wrong, clear or update its message as the visitor types.
    if (errors[name]) setErrors({ ...errors, [name]: validateContact(next)[name] });
  }

  async function sendToEndpoint() {
    setStatus({ kind: "sending", message: "Sending your message…" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      setValues(emptyContactValues);
      setStatus({ kind: "success", message: "Message sent. Thank you for getting in touch." });
    } catch {
      const alternative = recipient ? ` or email ${recipient}` : "";
      setStatus({
        kind: "error",
        message: `Your message wasn't sent. Check your connection and try again${alternative}.`,
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    const firstInvalid = fields.find(({ name }) => nextErrors[name]);
    if (firstInvalid) {
      setStatus({ kind: "idle", message: "" });
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    if (endpoint) {
      void sendToEndpoint();
    } else if (recipient) {
      window.location.href = buildMailto(recipient, values);
      setStatus({
        kind: "success",
        message: `Your email app should now be open with this message. If it isn't, write to ${recipient}.`,
      });
    } else {
      setStatus({
        kind: "error",
        message: "Messages can't be sent yet because this site has no contact email set up.",
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="grid gap-5 rounded-2xl bg-surface p-6 shadow-card sm:grid-cols-2 sm:p-8"
    >
      {fields.map(({ name, label, type, autoComplete }) => {
        const error = errors[name];
        const errorId = `contact-${name}-error`;
        const inputProps = {
          id: `contact-${name}`,
          name,
          value: values[name],
          onChange: handleChange,
          autoComplete,
          required: true,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? errorId : undefined,
          className: inputStyles,
        };

        return (
          <div key={name} className={type && name !== "subject" ? "" : "sm:col-span-2"}>
            <label htmlFor={inputProps.id} className="font-semibold">
              {label}
            </label>
            {type ? <input type={type} {...inputProps} /> : <textarea rows={5} {...inputProps} />}
            {error && (
              <p id={errorId} className={`mt-1.5 text-sm font-medium ${errorText}`}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={isSending} className={`${primaryButton} disabled:opacity-60`}>
          <Send size={18} aria-hidden />
          {isSending ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          className={`flex-1 basis-64 font-medium ${status.kind === "error" ? errorText : ""}`}
        >
          {status.message}
        </p>
      </div>
    </form>
  );
}
