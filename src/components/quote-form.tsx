"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  Check,
  CircleCheck,
  Copy,
  ImagePlus,
  LoaderCircle,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  Share2,
  X,
} from "lucide-react";
import { SELECT_SERVICE_EVENT } from "@/components/quote-link";
import { activeServices, serviceOptions } from "@/lib/services";
import { site } from "@/lib/site";

const propertyOptions = [
  "Single-family home",
  "Townhome / condo",
  "Rental / investment property",
  ...(site.offersCommercial ? ["Commercial / business property"] : []),
  "Other",
];

const MAX_PHOTOS = 5;
const MAX_PHOTO_MB = 10;

type Values = {
  name: string;
  phone: string;
  email: string;
  service: string;
  property: string;
  address: string;
  details: string;
};
type Errors = Partial<Record<keyof Values | "photos", string>>;
type Status = "editing" | "submitting" | "sent" | "handoff";

const empty: Values = { name: "", phone: "", email: "", service: "", property: "", address: "", details: "" };

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function resolveService(input?: string | null) {
  if (!input) return "";
  const bySlug = activeServices.find((s) => s.slug === input);
  if (bySlug) return bySlug.title;
  return serviceOptions.find((o) => o.toLowerCase() === input.toLowerCase()) ?? "";
}

function resolveProperty(input?: string | null) {
  if (!input) return "";
  if (input === "residential") return "Single-family home";
  if (input === "commercial") return site.offersCommercial ? "Commercial / business property" : "Other";
  return propertyOptions.find((o) => o === input) ?? "";
}

function validate(v: Values, photos: File[]): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (v.phone.replace(/\D/g, "").length !== 10) e.phone = "Please enter a 10-digit phone number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Please enter a valid email address.";
  if (!v.service) e.service = "Please choose a service.";
  if (!v.property) e.property = "Please choose a property type.";
  if (photos.length > MAX_PHOTOS) e.photos = `Please attach up to ${MAX_PHOTOS} photos.`;
  return e;
}

function canShare(files: File[]) {
  try {
    return typeof navigator !== "undefined" && typeof navigator.canShare === "function" && navigator.canShare({ files });
  } catch {
    return false;
  }
}

function buildMessage(v: Values, photoCount: number) {
  return [
    "New quote request (from website)",
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email.trim()}`,
    `Service: ${v.service}`,
    `Property: ${v.property}`,
    v.address && `Address: ${v.address.trim()}`,
    v.details && `Details: ${v.details.trim()}`,
    photoCount ? `Photos: ${photoCount} (attached separately)` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

const subscribeNoop = () => () => {};

export function QuoteForm() {
  const [entered, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [previews, setPreviews] = useState<{ file: File; url: string }[]>([]);
  const [status, setStatus] = useState<Status>("editing");
  const [submitError, setSubmitError] = useState("");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const previewsRef = useRef(previews);

  // Defaults from ?service=…&property=… (empty on the server, so hydration stays consistent).
  const search = useSyncExternalStore(subscribeNoop, () => window.location.search, () => "");
  const urlDefaults = useMemo(() => {
    const params = new URLSearchParams(search);
    return { service: resolveService(params.get("service")), property: resolveProperty(params.get("property")) };
  }, [search]);
  const values: Values = {
    ...entered,
    service: entered.service || urlDefaults.service,
    property: entered.property || urlDefaults.property,
  };

  // Pre-select from in-page "Request a Quote" buttons.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const { service: s, propertyType: p } = (e as CustomEvent<{ service?: string; propertyType?: string }>).detail ?? {};
      setValues((v) => ({ ...v, service: resolveService(s) || v.service, property: resolveProperty(p) || v.property }));
      setStatus((st) => (st === "sent" ? st : "editing"));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  // Release preview URLs when the form unmounts.
  useEffect(() => {
    previewsRef.current = previews;
  }, [previews]);
  useEffect(() => () => previewsRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  useEffect(() => {
    if (status === "handoff" || status === "sent") panelRef.current?.focus();
  }, [status]);

  const photos = previews.map((p) => p.file);
  const canShareFiles = status === "handoff" && photos.length > 0 && canShare(photos);

  const message = buildMessage(values, photos.length);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function addPhotos(list: FileList | null) {
    if (!list) return;
    const incoming = Array.from(list).filter((f) => f.type.startsWith("image/"));
    const tooBig = incoming.filter((f) => f.size > MAX_PHOTO_MB * 1024 * 1024);
    const room = Math.max(0, MAX_PHOTOS - previews.length);
    const added = incoming
      .filter((f) => !tooBig.includes(f))
      .slice(0, room)
      .map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPreviews([...previews, ...added]);
    setErrors((e) => ({
      ...e,
      photos: tooBig.length
        ? `Photos must be under ${MAX_PHOTO_MB} MB each.`
        : photos.length + incoming.length > MAX_PHOTOS
          ? `Only the first ${MAX_PHOTOS} photos were kept.`
          : undefined,
    }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError("");
    const found = validate(values, photos);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!site.quoteEndpoint) {
      setStatus("handoff");
      return;
    }

    setStatus("submitting");
    try {
      const data = new FormData();
      Object.entries(values).forEach(([k, v]) => data.append(k, v));
      data.append("_subject", `Quote request: ${values.service} – ${values.name}`);
      photos.forEach((p) => data.append("photos", p, p.name));
      const res = await fetch(site.quoteEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("editing");
      setSubmitError(
        `Sorry, your request couldn't be sent right now. Please call or text us at ${site.phone.display}.`,
      );
    }
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  async function shareWithPhotos() {
    try {
      await navigator.share({ text: message, files: photos });
    } catch {
      /* user cancelled */
    }
  }

  if (status === "sent") {
    return (
      <div ref={panelRef} tabIndex={-1} className="rounded-2xl bg-white p-8 text-center outline-none sm:p-10" role="status">
        <CircleCheck className="mx-auto h-14 w-14 text-brand-600" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-extrabold">Thanks, {values.name.split(" ")[0]}! Your request is in.</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-600">
          We&apos;ve received your quote request and will reach out at {values.phone}. Need us sooner? Call{" "}
          <a href={site.phone.href} className="font-semibold text-brand-700 underline underline-offset-2">
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  if (status === "handoff") {
    const smsHref = `${site.phone.sms}?&body=${encodeURIComponent(message)}`;
    const mailHref = site.email
      ? `mailto:${site.email}?subject=${encodeURIComponent(`Quote request: ${values.service}`)}&body=${encodeURIComponent(message)}`
      : null;
    return (
      <div ref={panelRef} tabIndex={-1} className="rounded-2xl bg-white p-6 outline-none sm:p-8" aria-live="polite">
        <p className="eyebrow">Last step</p>
        <h3 className="mt-2 text-2xl font-extrabold">Send your request to Good Company</h3>
        <p className="mt-2 text-ink-600">
          Your quote request is ready. Choose how to send it. It goes straight to {site.phone.display}.
        </p>

        <pre className="mt-5 max-h-48 overflow-auto rounded-lg border border-ink-100 bg-ink-50 p-4 font-sans text-sm whitespace-pre-wrap text-ink-700">
          {message}
        </pre>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {canShareFiles ? (
            <button type="button" onClick={shareWithPhotos} className="btn btn-primary btn-lg sm:col-span-2">
              <Share2 className="h-5 w-5" aria-hidden="true" />
              Send with photos
            </button>
          ) : null}
          <a href={smsHref} className={`btn btn-lg ${canShareFiles ? "btn-outline" : "btn-primary"}`}>
            <MessageSquareText className="h-5 w-5" aria-hidden="true" />
            Send by text message
          </a>
          {mailHref ? (
            <a href={mailHref} className="btn btn-outline btn-lg">
              <Mail className="h-5 w-5" aria-hidden="true" />
              Send by email
            </a>
          ) : (
            <button type="button" onClick={copyMessage} className="btn btn-outline btn-lg">
              {copied ? <Check className="h-5 w-5 text-brand-600" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
              {copied ? "Copied" : "Copy request"}
            </button>
          )}
        </div>

        {photos.length > 0 && !canShareFiles && (
          <p className="mt-4 rounded-lg bg-brand-50 p-3 text-sm text-brand-900">
            Tip: attach your {photos.length === 1 ? "photo" : `${photos.length} photos`} in the text message before you
            send it.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 border-t border-ink-100 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => setStatus("editing")}
            className="inline-flex items-center gap-1.5 font-semibold text-ink-600 hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Edit my request
          </button>
          <a href={site.phone.href} className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Prefer to talk? Call {site.phone.display}
          </a>
        </div>
      </div>
    );
  }

  const fieldProps = (key: keyof Values) => ({
    id: `quote-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `quote-${key}-error` : undefined,
  });
  const errorText = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`quote-${k}-error`} className="mt-1.5 text-sm font-medium text-red-600">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-2xl bg-white p-6 sm:p-8" aria-label="Free quote request">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="field-label">
            Full Name <span className="text-brand-600">*</span>
          </label>
          <input {...fieldProps("name")} className="field" autoComplete="name" required onChange={(e) => update("name", e.target.value)} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="quote-phone" className="field-label">
            Phone Number <span className="text-brand-600">*</span>
          </label>
          <input
            {...fieldProps("phone")}
            className="field"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(803) 555-0123"
            required
            onChange={(e) => update("phone", formatPhone(e.target.value))}
          />
          {errorText("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-email" className="field-label">
            Email Address <span className="font-normal text-ink-400">(optional)</span>
          </label>
          <input {...fieldProps("email")} className="field" type="email" autoComplete="email" onChange={(e) => update("email", e.target.value)} />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="quote-service" className="field-label">
            Service Needed <span className="text-brand-600">*</span>
          </label>
          <select {...fieldProps("service")} className="field" required onChange={(e) => update("service", e.target.value)}>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <div>
          <label htmlFor="quote-property" className="field-label">
            Property Type <span className="text-brand-600">*</span>
          </label>
          <select {...fieldProps("property")} className="field" required onChange={(e) => update("property", e.target.value)}>
            <option value="" disabled>
              Choose property type
            </option>
            {propertyOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {errorText("property")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-address" className="field-label">
            Property Address <span className="font-normal text-ink-400">(optional)</span>
          </label>
          <input
            {...fieldProps("address")}
            className="field"
            autoComplete="street-address"
            placeholder="Street address, Rock Hill, SC"
            onChange={(e) => update("address", e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-details" className="field-label">
            Project Description <span className="font-normal text-ink-400">(optional)</span>
          </label>
          <textarea
            {...fieldProps("details")}
            className="field min-h-28 resize-y"
            rows={4}
            placeholder="What would you like cleaned? Anything we should know?"
            onChange={(e) => update("details", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <span className="field-label" id="quote-photos-label">
            Photos <span className="font-normal text-ink-400">(optional, up to {MAX_PHOTOS})</span>
          </span>
          <div className="flex flex-wrap gap-3">
            {previews.map((p, i) => (
              <div key={p.url} className="relative h-20 w-20 overflow-hidden rounded-lg border border-ink-200">
                {/* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */}
                <img src={p.url} alt={`Selected photo ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    URL.revokeObjectURL(p.url);
                    setPreviews((list) => list.filter((x) => x !== p));
                  }}
                  className="absolute top-1 right-1 grid h-6 w-6 place-items-center rounded-full bg-ink-950/80 text-white hover:bg-ink-950"
                  aria-label={`Remove photo ${i + 1}`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label className="flex h-20 min-w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-ink-200 px-4 text-xs font-semibold text-ink-500 transition hover:border-brand-400 hover:text-brand-700 focus-within:border-brand-500 focus-within:ring-3 focus-within:ring-brand-100">
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
                Add photos
                <input
                  type="file"
                  name="photos"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  aria-labelledby="quote-photos-label"
                  aria-describedby={errors.photos ? "quote-photos-error" : undefined}
                  onChange={(e) => {
                    addPhotos(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>
          {errorText("photos")}
        </div>
      </div>

      {submitError && (
        <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
          {submitError}
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-lg mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-5 w-5" aria-hidden="true" />
        )}
        {status === "submitting" ? "Sending…" : "Request My Free Quote"}
      </button>
      <p className="mt-3 text-center text-xs text-ink-500">
        We only use your details to respond to your quote request.
      </p>
    </form>
  );
}
