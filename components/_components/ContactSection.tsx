"use client";

import { motion, useReducedMotion } from "framer-motion";
import Typography from "@/components/utils/Typography";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "ankushdeep.singh04@gmail.com",
    href: "mailto:ankushdeep.singh04@gmail.com",
    description: "For opportunities and professional enquiries",
  },
  {
    label: "Phone",
    value: "+91 7889217722",
    href: "tel:+917889217722",
    description: "Available for professional discussions",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ankushdeepsingh",
    href: "https://linkedin.com/in/ankushdeepsingh",
    description: "Connect with me professionally",
  },
  {
    label: "GitHub",
    value: "github.com/Ankush1722",
    href: "https://github.com/Ankush1722",
    description: "Explore my projects and repositories",
  },
];

const ContactSection = () => {
  const reduceMotion = Boolean(useReducedMotion());

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      data-theme-surface
      className="ambient-field relative isolate overflow-hidden bg-surface text-content"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line"
      />

      <div className="mx-auto w-full max-w-[1800px] px-6 py-20 sm:px-8 md:px-16 md:py-28 2xl:px-26 2xl:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          {/* Section introduction */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            custom={0}
            variants={reveal}
            className="max-w-xl"
          >
            <Typography variant="overline" className="text-content-subtle">
              Contact
            </Typography>

            <span
              aria-hidden
              className="mt-4 block h-1 w-10 bg-accent"
            />

            <Typography variant="h3" className="mt-8">
              Let's build something.
            </Typography>

            <Typography variant="body" className="mt-6 text-content-muted">
              Interested in working together, discussing cloud infrastructure,
              or exploring a DevOps opportunity? Feel free to reach out through
              any of the channels.
            </Typography>

            <p className="mt-10 font-mono text-xs tracking-[0.18em] text-content-subtle uppercase">
              Open to opportunities & collaborations
            </p>
          </motion.div>

          {/* Direct contact links */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-4"
          >
            {CONTACT_LINKS.map((contact, index) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target={
                  contact.label === "LinkedIn" || contact.label === "GitHub"
                    ? "_blank"
                    : undefined
                }
                rel={
                  contact.label === "LinkedIn" || contact.label === "GitHub"
                    ? "noopener noreferrer"
                    : undefined
                }
                variants={reveal}
                custom={0.1 + index * 0.1}
                className="group rounded-lg border border-line bg-surface-raised p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-elev-2 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.2em] text-content-subtle uppercase">
                      {contact.label}
                    </p>

                    <p className="mt-2 break-all text-sm font-medium text-content transition-colors duration-300 group-hover:text-accent sm:text-base">
                      {contact.value}
                    </p>

                    <p className="mt-2 text-xs text-content-muted">
                      {contact.description}
                    </p>
                  </div>

                  <span
                    aria-hidden
                    className="shrink-0 font-mono text-lg text-content-subtle transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  >
                    &#8599;
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
