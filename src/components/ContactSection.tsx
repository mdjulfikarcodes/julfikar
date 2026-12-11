"use client";

import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";

import { emailHref, portfolio } from "@/data/portfolio";
import ContactForm from "@/components/ContactForm";
import {
  EASE,
  revealContainer,
  revealContainerTight,
  revealItemSmall,
} from "@/lib/motion";

export default function ContactSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="section" id="contact">
        <div className="container">
          <div className="panel relative overflow-hidden p-7 sm:p-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

            <div className="relative grid gap-9 md:grid-cols-[1fr_.8fr] md:items-center">
              <motion.div
                variants={revealContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.p
                  className="section-kicker"
                  variants={revealItemSmall}
                  data-reveal=""
                >
                  Get in touch
                </motion.p>

                <motion.h2
                  className="section-title"
                  variants={revealItemSmall}
                  data-reveal=""
                >
                  Have a project in mind?
                </motion.h2>

                <motion.p
                  className="section-copy"
                  variants={revealItemSmall}
                  data-reveal=""
                >
                  I&apos;m always happy to connect, learn, and discuss
                  opportunities. Reach out using any of the options here.
                </motion.p>

                <motion.div
                  className="mt-6"
                  variants={revealItemSmall}
                  data-reveal=""
                >
                  <a className="btn btn-primary" href={emailHref}>
                    <Mail size={17} />
                    Send an Email
                    <ArrowUpRight size={16} />
                  </a>
                </motion.div>
              </motion.div>

              <motion.div
                className="flex flex-col gap-3"
                variants={revealContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <motion.a
                  className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface-softer)] p-4 hover:border-[var(--blue)]/40"
                  href={emailHref}
                  variants={revealItemSmall}
                  whileHover={{
                    y: -2,
                    transition: { duration: 0.22, ease: EASE },
                  }}
                  data-reveal=""
                >
                  <span className="rounded-xl bg-blue-400/10 p-3 text-[var(--blue)]">
                    <Mail size={19} />
                  </span>

                  <span>
                    <span className="block text-xs text-[var(--muted)]">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-semibold">
                      {portfolio.email}
                    </span>
                  </span>

                  <ExternalLink
                    size={15}
                    className="ml-auto text-[var(--muted)]"
                  />
                </motion.a>

                <motion.a
                  className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface-softer)] p-4 hover:border-[var(--blue)]/40"
                  href={`tel:${portfolio.phone}`}
                  variants={revealItemSmall}
                  whileHover={{
                    y: -2,
                    transition: { duration: 0.22, ease: EASE },
                  }}
                  data-reveal=""
                >
                  <span className="rounded-xl bg-violet-400/10 p-3 text-[var(--purple)]">
                    <Phone size={19} />
                  </span>

                  <span>
                    <span className="block text-xs text-[var(--muted)]">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {portfolio.phone}
                    </span>
                  </span>

                  <ExternalLink
                    size={15}
                    className="ml-auto text-[var(--muted)]"
                  />
                </motion.a>

                <motion.a
                  className="flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--surface-softer)] p-4 hover:border-[var(--green)]/40"
                  href={`https://wa.me/${portfolio.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  variants={revealItemSmall}
                  whileHover={{
                    y: -2,
                    transition: { duration: 0.22, ease: EASE },
                  }}
                  data-reveal=""
                >
                  <span className="rounded-xl bg-emerald-400/10 p-3 text-[var(--green)]">
                    <Phone size={19} />
                  </span>

                  <span>
                    <span className="block text-xs text-[var(--muted)]">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-sm font-semibold">
                      {portfolio.whatsapp}
                    </span>
                  </span>

                  <ExternalLink
                    size={15}
                    className="ml-auto text-[var(--muted)]"
                  />
                </motion.a>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              className="relative mt-9 border-t border-[var(--line)] pt-8"
              variants={revealContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <motion.span
                className="eyebrow mb-4"
                variants={revealItemSmall}
                data-reveal=""
              >
                <Send size={15} />
                Send a message
              </motion.span>

              <motion.h3
                className="text-xl font-bold tracking-tight sm:text-2xl"
                variants={revealItemSmall}
                data-reveal=""
              >
                Fill out the form below
              </motion.h3>

              <motion.p
                className="section-copy mt-2 text-sm"
                variants={revealItemSmall}
                data-reveal=""
              >
                Share a few details and I will get back to you as soon as
                possible.
              </motion.p>

              <ContactForm />
            </motion.div>

            <motion.div
              className="relative mt-8 flex flex-wrap gap-3 border-t border-[var(--line)] pt-6"
              variants={revealContainerTight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <motion.div variants={revealItemSmall} data-reveal="">
                <a
                  className="btn btn-secondary"
                  href={portfolio.socials.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} />
                  GitHub
                </a>
              </motion.div>

              <motion.div variants={revealItemSmall} data-reveal="">
                <a
                  className="btn btn-secondary"
                  href={portfolio.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17} />
                  LinkedIn
                </a>
              </motion.div>

              <motion.div variants={revealItemSmall} data-reveal="">
                <a
                  className="btn btn-secondary"
                  href={portfolio.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                >
                  Facebook
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
