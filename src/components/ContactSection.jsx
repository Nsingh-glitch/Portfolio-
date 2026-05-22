import {
  FaLinkedin,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";

import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    } catch (error) {
      toast({
        title: "Error!",
        description: "Unable to send message.",
        variant: "destructive",
        className: "max-w-[300px] text-sm p-4",
      });
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold mb-6">
              Contact Information
            </h3>

            <div className="space-y-5 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <FiMail className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium"> Email</h4>

                  <a
                    href="mailto:nikhilsingh81715@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    nikhilsingh81715@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <FiPhone className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium"> Phone</h4>

                  <a
                    href="tel:+918171599474"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    +91 81715 99474
                  </a>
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

              <div className="flex space-x-4 justify-center text-lg">
                <a
                  href="https://www.linkedin.com/in/nikhil-singh-1752b2339/"
                  target="_blank"
                >
                  <FaLinkedin />
                </a>

                <a href="#" target="_blank">
                  <FaTwitter />
                </a>

                <a
                  href="https://www.instagram.com/nikhilsingh81714/"
                  target="_blank"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://leetcode.com/u/nikhilsingh8265/"
                  target="_blank"
                >
                  <SiLeetcode />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-5"> Send a Message</h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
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
                  className="w-full px-4 py-2.5 rounded-md border border-input bg-background focus:outline-hidden foucs:ring-2 focus:ring-primary"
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
                  className="w-full px-4 py-2.5 rounded-md border border-input bg-background focus:outline-hidden foucs:ring-2 focus:ring-primary"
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
                  className="w-full px-4 py-2.5 rounded-md border border-input bg-background focus:outline-hidden foucs:ring-2 focus:ring-primary resize-none"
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
                {isSubmitting ? "Sending..." : "Send Message"}

                <FiSend size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};