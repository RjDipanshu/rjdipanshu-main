import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, Github, Linkedin, Download, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { personalInfo } from "@/data/portfolio";
import { GlassCard } from "@/components/GlassCard";
import { KineticText } from "@/components/KineticText";
import emailjs from "@emailjs/browser";
import { z } from "zod";

const contactSchema = z.object({
  from_name: z.string().trim().min(1, "Name is required").max(100),
  from_email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

export const Contact = () => {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;
    
    setIsSubmitting(true);
    
    try {
      const fd = new FormData(formRef.current);
      const parsed = contactSchema.safeParse({
        from_name: String(fd.get("from_name") ?? ""),
        from_email: String(fd.get("from_email") ?? ""),
        message: String(fd.get("message") ?? ""),
      });

      if (!parsed.success) {
        toast({
          title: "Please check your details",
          description: parsed.error.issues[0]?.message ?? "Invalid input",
          variant: "destructive",
        });
        return;
      }

      // Send notification email to you
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      
      // Send auto-reply to the sender
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      
      setIsSubmitted(true);
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      formRef.current.reset();
      setTimeout(() => setIsSubmitted(false), 3000);
    } catch (error) {
      console.error("EmailJS error:", error);
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactLinks = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: Github, label: "GitHub", value: "RjDipanshu", href: personalInfo.github },
    { icon: Linkedin, label: "LinkedIn", value: "dipanshu-raj", href: personalInfo.linkedin },
  ];

  return (
    <section id="contact" ref={ref} className="section-padding bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[150px] opacity-20 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <KineticText
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-bright mb-4"
            >
              Let's Connect
            </KineticText>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Open to opportunities, collaborations, and interesting conversations
            </motion.p>
          </div>

          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 }}
                className="text-xl font-semibold text-bright mb-6"
              >
                Get in Touch
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground mb-8"
              >
                I'm currently looking for new opportunities. Whether you have a
                question, a project idea, or just want to say hi, feel free to reach out!
              </motion.p>

              <div className="space-y-4 mb-8">
                {contactLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <GlassCard className="flex items-center gap-4 p-4 group">
                      <motion.div
                        className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                        whileHover={{ rotate: 10 }}
                      >
                        <link.icon size={20} />
                      </motion.div>
                      <div>
                        <p className="text-xs text-muted-foreground">{link.label}</p>
                        <p className="text-foreground group-hover:text-primary transition-colors">
                          {link.value}
                        </p>
                      </div>
                    </GlassCard>
                  </motion.a>
                ))}
              </div>

              {/* Resume download */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 }}
              >
                <Button variant="hero" size="lg" className="w-full lift-glow" asChild>
                  <a href={personalInfo.resumeUrl} download>
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume (PDF)
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <GlassCard className="p-6" glow>
                <h3 className="text-xl font-semibold text-bright mb-6">Send a Message</h3>
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="text-sm text-muted-foreground mb-2 block">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="from_name"
                      placeholder="Your name"
                      required
                      maxLength={100}
                      className="bg-background/50 border-white/10 focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm text-muted-foreground mb-2 block">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="from_email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      maxLength={255}
                      className="bg-background/50 border-white/10 focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm text-muted-foreground mb-2 block">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your project or opportunity..."
                      rows={5}
                      required
                      maxLength={1000}
                      className="bg-background/50 border-white/10 focus:border-primary/50 resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full lift-glow"
                    disabled={isSubmitting || isSubmitted}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Message Sent!
                      </>
                    ) : isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </GlassCard>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
