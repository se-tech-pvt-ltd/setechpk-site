import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, Check, CircleCheck, Copy, Loader2, Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SEO } from "@/components/SEO";

const CONTACT_ENDPOINT = "https://setconneq.com/api/contact";
const CONTACT_EMAIL = "info@setech.pk";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [summaryText, setSummaryText] = useState("");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    const payload = {
      firstName: firstName.trim().slice(0, 80),
      lastName: lastName.trim().slice(0, 80),
      email: email.trim().toLowerCase().slice(0, 254),
      company: company.trim().slice(0, 120),
      intent: "demo",
      message: message.trim().slice(0, 4000),
      website,
      source: "setech.pk/contact",
    };

    if (!payload.firstName || !payload.lastName) {
      setErrorMessage("Please enter your first name and last name.");
      setStatus("error");
      return;
    }
    if (!EMAIL_RE.test(payload.email)) {
      setErrorMessage("Please enter a valid work email address.");
      setStatus("error");
      return;
    }
    if (payload.message.length < 5) {
      setErrorMessage("Please include a brief message about your demo request.");
      setStatus("error");
      return;
    }

    const formattedSummary = [
      `Name: ${payload.firstName} ${payload.lastName}`.trim(),
      `Work email: ${payload.email}`,
      payload.company ? `Company: ${payload.company}` : null,
      "",
      payload.message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    setSummaryText(formattedSummary);
    setStatus("submitting");

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || `Request failed with status ${res.status}`);
      }

      setStatus("sent");
      const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
      gtag?.("event", "generate_lead", {
        form_name: "demo_request",
        source: "setech.pk/contact",
      });
    } catch (err) {
      const subject = encodeURIComponent("SE TECH Demo Request");
      const body = encodeURIComponent(formattedSummary);
      setMailtoHref(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`);
      setErrorMessage(
        err instanceof Error && err.message && !err.message.startsWith("Request failed")
          ? `${err.message} You can also email us directly at ${CONTACT_EMAIL}.`
          : `We couldn't submit your request automatically right now. Please send it directly to ${CONTACT_EMAIL} using the button below.`,
      );
      setStatus("error");
    }
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function resetForm() {
    setStatus("idle");
    setErrorMessage("");
    setCopied(false);
    setFirstName("");
    setLastName("");
    setEmail("");
    setCompany("");
    setMessage("");
  }

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Book a Product Demo — SETCONNEQ & SetCRM | SE TECH"
        description="Schedule a live walkthrough of SETCONNEQ (Voice AI & omnichannel) or request SetCRM sandbox access. Reach SE TECH at info@setech.pk or +92 333 2413454."
        keywords="SETCONNEQ demo, SetCRM demo, SetAI demo, contact SE TECH, omnichannel contact center demo, banking CRM sandbox"
      />

      {/* Hero */}
      <section className="bg-secondary/30 py-12 lg:py-20">
        <div className="container-width text-center max-w-4xl mx-auto">
          <h1 className="text-3xl lg:text-5xl font-extrabold mb-4 tracking-tight">Book a Product Demo</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Request a live walkthrough of SETCONNEQ (Voice AI &amp; Omnichannel) or sandbox access for SetCRM &amp; SetAI.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Talk to Our Product Team</h2>
                <p className="text-muted-foreground mb-6">
                  Tell us about your call/chat channels, KYC or complaint workflows, or cloud vs. on-premise requirements. We reply within one business day.
                </p>
              </div>

              <div className="space-y-4">
                <Card className="border-none shadow-md">
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className="bg-primary/10 p-2.5 rounded-full text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base mb-1">Email Us</h3>
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-primary hover:underline">
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-md">
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className="bg-primary/10 p-2.5 rounded-full text-primary">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base mb-1">Call Us</h3>
                      <a href="tel:+923332413454" className="text-sm text-primary hover:underline">
                        +92 333 2413454
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">Mon–Fri, 9am to 6pm PKT</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center rounded-2xl border bg-background p-8 sm:p-10 text-center shadow-xl"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                  <CircleCheck className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-foreground">Request received</h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Thanks for reaching out. A member of the SE TECH team will reply to{" "}
                  <strong className="text-foreground">{email}</strong> within one business day.
                </p>
                <Button variant="outline" size="sm" className="mt-6 rounded-full" onClick={resetForm}>
                  Send another message
                </Button>
              </div>
            ) : (
              <div className="bg-background rounded-2xl shadow-xl border p-6 lg:p-8">
                <h2 className="text-xl font-bold mb-4">Request Demo or Sandbox Access</h2>

                {status === "error" && errorMessage && (
                  <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs sm:text-sm text-foreground"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                    <div className="space-y-2">
                      <p>{errorMessage}</p>
                      {mailtoHref && (
                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Send via email app
                          </a>
                          {summaryText && (
                            <button
                              type="button"
                              onClick={handleCopySummary}
                              className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy message
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName">First name</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        autoComplete="given-name"
                        maxLength={80}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lastName">Last name</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        autoComplete="family-name"
                        maxLength={80}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Work email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="company">
                      Company <span className="text-muted-foreground font-normal">(optional)</span>
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message">How can we help?</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Share whether you're interested in SETCONNEQ, SetCRM, or both — plus your team size and channels..."
                      className="min-h-[120px]"
                      maxLength={4000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full h-11 text-base" disabled={status === "submitting"}>
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Request Demo <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting, you agree to our{" "}
                    <Link to="/privacy-policy" className="text-primary hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
