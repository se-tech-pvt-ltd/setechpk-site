import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { SEO } from "@/components/SEO";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (website.trim() !== "") {
      toast.success("Message sent successfully!", {
        description: "We'll get back to you as soon as possible.",
      });
      return;
    }

    const trimmedName = fullname.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !EMAIL_RE.test(trimmedEmail) || !trimmedSubject || trimmedMessage.length < 5) {
      toast.error("Please check your details", {
        description: "Enter your name, a valid email address, subject, and a brief message.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://portal.applynext.io/api/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname: trimmedName.slice(0, 120),
          email: trimmedEmail.slice(0, 254),
          subject: trimmedSubject.slice(0, 160),
          message: trimmedMessage.slice(0, 4000),
        }),
      });

      if (response.ok) {
        toast.success("Message sent successfully!", {
          description: "We'll get back to you as soon as possible.",
        });
        setFullname("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Failed to send message", {
          description: "Please try again or email us directly at info@setech.pk.",
        });
      }
    } catch {
      toast.error("Unable to reach email service", {
        description: "Please check your connection or email info@setech.pk directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="overflow-x-hidden">
      <SEO
        title="Book a Demo - Contact SE TECH"
        description="Request a live demo or sandbox access for SETCONNEQ (AI omnichannel contact center & Voice AI) or SetCRM (banking & compliance CRM with SetAI). Email info@setech.pk or call +92 333 2413454."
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
                  Tell us about your call/chat channels, KYC or complaint workflows, or cloud vs. on-premise requirements.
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
                      <a href="mailto:info@setech.pk" className="text-sm text-primary hover:underline">
                        info@setech.pk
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
            <div className="bg-background rounded-2xl shadow-xl border p-6 lg:p-8">
              <h2 className="text-xl font-bold mb-4">Request Demo or Sandbox Access</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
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
                    <Label htmlFor="fullname">Full Name</Label>
                    <Input
                      id="fullname"
                      placeholder="Your name"
                      maxLength={120}
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Work Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="subject">Product Interest</Label>
                  <Input
                    id="subject"
                    placeholder="SETCONNEQ, SetCRM, or Both"
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Share your team size, channels (Voice/WhatsApp/Web Chat), or CRM requirements..."
                    className="min-h-[120px]"
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full h-10 text-base" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Sending..."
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
          </div>
        </div>
      </section>
    </div>
  );
}
