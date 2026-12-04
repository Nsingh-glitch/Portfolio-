import { FaLinkedin, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiMail, FiMapPin, FiSend, FiCopy, FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { links } from "@/data/links";
import { GlowCard } from "./GlowCard";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formspree.io/f/mredkzaj", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitted(true);
        window.setTimeout(() => setSubmitted(false), 2500);
        toast({
          title: "Message sent!",
          description:
            "Thank you for your message. I'll get back to you soon.",
          className: "max-w-[300px] text-sm p-4",
        });

        e.target.reset();
      } else {
        toast({
          title: "Something went wrong!",
          description: "Please try again later.",
          variant: "destructive",
          className: "max-w-[300px] text-sm p-4",
        });
      }
    } catch {
      toast({
        title: "Error!",
        description: "Unable to send message.",
        variant: "destructive",
        className: "max-w-[300px] text-sm p-4",
      });
    }

    setIsSubmitting(false);
  };

  const copyEmail = async () => {
    if (!links.email) return;
    await navigator.clipboard?.writeText(links.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="contact" className="relative py-20 md:py-24">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>

        <div className="mx-auto max-w-4xl">
          <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out.
            I'm always open to discussing new opportunities.
          </p>

          <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
            <GlowCard className="min-w-0 p-4 sm:p-5">
              <h3 className="text-2xl font-semibold mb-6">
                Contact Information
              </h3>

              <div className="space-y-5 justify-center">
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <FiMail className="h-5 w-5 text-primary" />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-medium"> Email</h4>

                    <a
                      href={`mailto:${links.email}`}
                      className="break-all text-muted-foreground transition-colors hover:text-primary"
                    >
                      {links.email}
                    </a>
                    {links.email && (
                      <button type="button" onClick={copyEmail} className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/25 px-3 py-1.5 text-xs text-primary" aria-label="Copy email address">
                        {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy email</>}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <FiMapPin className="h-5 w-5 text-primary" />
                  </div>

                  <div>
                    <h4 className="font-medium"> Location</h4>

                    <a className="text-muted-foreground hover:text-primary transition-colors">
                      New Delhi, Delhi, India
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="font-medium mb-4"> Connect With Me</h4>

                <div className="flex flex-wrap gap-3 text-lg">
                  {links.github && <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>}
                  {links.linkedin && <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>}
                  {links.instagram && <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>}
                  {links.twitter && <a href={links.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>}
                  {links.leetcode && <a href={links.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><SiLeetcode /></a>}
                </div>
              </div>
            </GlowCard>

            <GlowCard className="min-w-0 p-4 sm:p-5">
              <h3 className="text-2xl font-semibold mb-5"> Send a Message</h3>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-2.5 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                    placeholder="Nikhil Singh..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Email
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-2.5 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                    placeholder="JohnDoe@gmail.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Hello, I'd like to talk about..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "cosmic-button w-full flex items-center justify-center gap-2"
                  )}
                >
                  {isSubmitting ? "Sending..." : submitted ? "Message sent" : "Send Message"}
                  {submitted ? <FiCheck /> : <FiSend size={16} />}
                </button>
              </form>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
};