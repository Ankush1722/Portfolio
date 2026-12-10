"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiCheck, FiLayers } from "react-icons/fi";
import Typography from "@/components/utils/Typography";
import type { Project } from "./projects.data";

type AccessPanelProps = {
  project: Project;
};

const AccessPanel = ({ project }: AccessPanelProps) => {
  const [open, setOpen] = useState(false);
  const reduceMotion = Boolean(useReducedMotion());

  const { access } = project;

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-6 p-6 sm:p-8">
        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-accent uppercase">
            <FiLayers aria-hidden className="size-3" />
            Engineering approach
          </span>

          <Typography variant="caption" className="mt-4 text-content-muted">
            Explore the key implementation details, engineering decisions,
            and technical components behind this case study.
          </Typography>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center rounded-full bg-invert px-6 text-sm font-semibold text-on-invert shadow-elev-2 transition-shadow duration-300 hover:shadow-elev-3">
          {open ? "Hide details" : "View approach"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden">
            <div className="border-t border-line px-6 py-7 sm:px-8">
              <Typography variant="caption" className="text-content-subtle">
                Engineering highlights
              </Typography>

              <ul className="mt-5 space-y-3">
                {access.grants.map((grant) => (
                  <li key={grant} className="flex items-start gap-3">
                    <FiCheck
                      aria-hidden
                      className="mt-1 size-3.5 shrink-0 text-accent"
                    />
                    <span className="text-sm leading-6 text-content-muted">
                      {grant}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccessPanel;
