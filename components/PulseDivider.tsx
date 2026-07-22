"use client";

import { Box } from "@mui/material";
import { motion } from "framer-motion";

/**
 * PulseDivider — the signature element of this design.
 * An ECG-style line that draws itself in when scrolled into view,
 * used as a section separator instead of a generic <hr> or gradient bar.
 */
export default function PulseDivider({
  invert = false,
}: {
  invert?: boolean;
}) {
  const stroke = invert ? "#FAFAFA" : "#0A0A0A";

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        py: { xs: 3, md: 4 },
        overflow: "hidden",
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 600 60"
        sx={{ width: "min(600px, 90%)", height: 44 }}
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 30 H210 L228 30 L240 6 L256 54 L272 30 L286 30 L300 14 L314 30 L330 30 L346 46 L360 30 H600"
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
      </Box>
    </Box>
  );
}
