"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Stack,
  Typography,
  Button,
  Avatar,
  Chip,
  Divider,
  Grid,
  Paper,
} from "@mui/material";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import { motion } from "framer-motion";
import PulseDivider from "./PulseDivider";

// ---- Dummy data (swap with real API data later) ----
const DOCTOR = {
  name: "Dr. Alina Rehman",
  title: "Consultant Cardiologist",
  photo: "https://randomuser.me/api/portraits/women/68.jpg",
  hospital: "Shifa International Hospital, Islamabad",
  tagline:
    "Fifteen years spent listening to hearts — and helping them beat a little longer.",
};

const STATS = [
  { label: "Patients treated", value: 8400, suffix: "+" },
  { label: "Years experience", value: 15, suffix: "" },
  { label: "Success rate", value: 98, suffix: "%" },
  { label: "Patient rating", value: 4.9, suffix: "/5" },
];

const TIMELINE = [
  { year: "2009", title: "MBBS", place: "King Edward Medical University" },
  { year: "2013", title: "FCPS — Cardiology", place: "College of Physicians & Surgeons Pakistan" },
  { year: "2016", title: "Fellowship, Interventional Cardiology", place: "Cleveland Clinic, USA" },
  { year: "2019", title: "Consultant Cardiologist", place: "Shifa International Hospital" },
];

const SCHEDULE = [
  { day: "Mon", open: true },
  { day: "Tue", open: true },
  { day: "Wed", open: false },
  { day: "Thu", open: true },
  { day: "Fri", open: true },
  { day: "Sat", open: false },
  { day: "Sun", open: false },
];

const REVIEWS = [
  {
    name: "Bilal A.",
    text: "Explained my angiogram results patiently and never rushed the appointment.",
    rating: 5,
  },
  {
    name: "Fatima K.",
    text: "Caught an arrhythmia my previous doctor missed. Extremely thorough.",
    rating: 5,
  },
  {
    name: "Usman T.",
    text: "Clear follow-up plan and always replies to portal messages same day.",
    rating: 4,
  },
];

// Animated count-up for the stats strip
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(isDecimal ? +(target * eased).toFixed(1) : Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target]);
  return (
    <Typography
      sx={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: { xs: 32, md: 44 },
        fontWeight: 600,
        color: "#0A0A0A",
        lineHeight: 1,
      }}
    >
      {value}
      {suffix}
    </Typography>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function DoctorProfile() {
  return (
    <Box sx={{ bgcolor: "#FAFAFA", minHeight: "100vh" }}>
      {/* ---------------- HERO ---------------- */}
      <Box
        sx={{
          bgcolor: "#0A0A0A",
          color: "#FAFAFA",
          position: "relative",
          overflow: "hidden",
          pt: { xs: 8, md: 10 },
          pb: { xs: 14, md: 16 },
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <Container maxWidth="md">
          <Grid container spacing={5} alignItems="center">
            <Grid item xs={12} md={7}>
              <motion.div initial="hidden" animate="show" variants={fadeUp}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <VerifiedRoundedIcon sx={{ fontSize: 18, color: "#FAFAFA" }} />
                  <Typography
                    sx={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 12,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(250,250,250,0.7)",
                    }}
                  >
                    Verified Specialist
                  </Typography>
                </Stack>
                <Typography
                  variant="h1"
                  sx={{ fontSize: { xs: 40, md: 56 }, color: "#FAFAFA", mb: 1 }}
                >
                  {DOCTOR.name}
                </Typography>
                <Typography sx={{ fontSize: { xs: 16, md: 18 }, color: "rgba(250,250,250,0.75)", mb: 0.5 }}>
                  {DOCTOR.title}
                </Typography>
                <Typography sx={{ fontSize: 14, color: "rgba(250,250,250,0.5)", mb: 3 }}>
                  {DOCTOR.hospital}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "'Fraunces', serif",
                    fontStyle: "italic",
                    fontSize: { xs: 17, md: 19 },
                    color: "rgba(250,250,250,0.85)",
                    maxWidth: 440,
                    mb: 4,
                  }}
                >
                  “{DOCTOR.tagline}”
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    startIcon={<CalendarMonthRoundedIcon />}
                    sx={{
                      bgcolor: "#FAFAFA",
                      color: "#0A0A0A",
                      "&:hover": { bgcolor: "#E4E4E4" },
                    }}
                  >
                    Book appointment
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: "rgba(250,250,250,0.4)",
                      color: "#FAFAFA",
                      "&:hover": { borderColor: "#FAFAFA", bgcolor: "rgba(250,250,250,0.06)" },
                    }}
                  >
                    View profile
                  </Button>
                </Stack>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={5}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ display: "flex", justifyContent: "center" }}
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ position: "relative" }}
                >
                  <Avatar
                    src={DOCTOR.photo}
                    alt={DOCTOR.name}
                    sx={{
                      width: { xs: 180, md: 220 },
                      height: { xs: 180, md: 220 },
                      border: "3px solid #FAFAFA",
                      filter: "grayscale(1) contrast(1.05)",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 8,
                      right: 8,
                      bgcolor: "#0A0A0A",
                      border: "2px solid #FAFAFA",
                      borderRadius: "999px",
                      px: 1.4,
                      py: 0.5,
                      display: "flex",
                      alignItems: "center",
                      gap: 0.7,
                    }}
                  >
                    <motion.span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: "#FAFAFA",
                        display: "inline-block",
                      }}
                      animate={{ opacity: [1, 0.2, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                    <Typography sx={{ fontSize: 11, color: "#FAFAFA", fontFamily: "'IBM Plex Mono', monospace" }}>
                      Available today
                    </Typography>
                  </Box>
                </motion.div>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ---------------- STATS STRIP (floating card over hero seam) ---------------- */}
      <Container maxWidth="md" sx={{ mt: { xs: -8, md: -9 }, position: "relative", zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Paper
            elevation={0}
            sx={{
              border: "1px solid #E4E4E4",
              borderRadius: 3,
              px: { xs: 2, md: 5 },
              py: { xs: 3, md: 4 },
            }}
          >
            <Grid container spacing={2}>
              {STATS.map((s) => (
                <Grid item xs={6} md={3} key={s.label} textAlign="center">
                  <CountUp target={s.value} suffix={s.suffix} />
                  <Typography sx={{ fontSize: 13, color: "#6B6B6B", mt: 0.5 }}>
                    {s.label}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </motion.div>
      </Container>

      <Container maxWidth="md">
        <PulseDivider />
      </Container>

      {/* ---------------- ABOUT ---------------- */}
      <Container maxWidth="md" sx={{ py: { xs: 2, md: 4 } }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={5}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
              <Typography sx={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", color: "#6B6B6B", mb: 1 }}>
                ABOUT
              </Typography>
              <Typography variant="h3" sx={{ fontSize: { xs: 26, md: 30 }, mb: 2 }}>
                A cardiologist who explains, not just prescribes
              </Typography>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={7}>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
              <Typography sx={{ color: "#3A3A3A", lineHeight: 1.8, mb: 2 }}>
                Dr. Alina Rehman specializes in interventional cardiology, with a
                focus on early detection of coronary artery disease and
                minimally invasive procedures. She trained at King Edward
                Medical University before completing a fellowship at the
                Cleveland Clinic, and now leads the cath lab at Shifa
                International Hospital.
              </Typography>
              <Typography sx={{ color: "#3A3A3A", lineHeight: 1.8 }}>
                Patients often note that appointments never feel rushed — every
                scan and result is walked through in plain language, with a
                written plan to take home.
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 3 }} flexWrap="wrap" useFlexGap>
                {["Interventional Cardiology", "Echocardiography", "Preventive Care", "Angioplasty"].map((t) => (
                  <Chip
                    key={t}
                    label={t}
                    size="small"
                    sx={{ borderRadius: 1, bgcolor: "#F0F0F0", color: "#0A0A0A", mb: 1 }}
                  />
                ))}
              </Stack>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <Container maxWidth="md">
        <PulseDivider />
      </Container>

      {/* ---------------- TIMELINE ---------------- */}
      <Container maxWidth="md" sx={{ py: { xs: 2, md: 4 } }}>
        <Typography sx={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", color: "#6B6B6B", mb: 3 }}>
          EDUCATION & EXPERIENCE
        </Typography>
        <Stack sx={{ position: "relative", pl: 3 }}>
          <Box sx={{ position: "absolute", left: 5, top: 6, bottom: 6, width: "1px", bgcolor: "#E4E4E4" }} />
          {TIMELINE.map((item, i) => (
            <motion.div
              key={item.year}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.08 }}
            >
              <Stack direction="row" spacing={3} sx={{ position: "relative", pb: 4 }}>
                <Box
                  sx={{
                    position: "absolute",
                    left: -25,
                    top: 4,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: "#0A0A0A",
                  }}
                />
                <Typography sx={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, color: "#6B6B6B", width: 48, flexShrink: 0 }}>
                  {item.year}
                </Typography>
                <Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {i % 2 === 0 ? (
                      <SchoolRoundedIcon sx={{ fontSize: 16, color: "#0A0A0A" }} />
                    ) : (
                      <LocalHospitalRoundedIcon sx={{ fontSize: 16, color: "#0A0A0A" }} />
                    )}
                    <Typography sx={{ fontWeight: 600 }}>{item.title}</Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 14, color: "#6B6B6B" }}>{item.place}</Typography>
                </Box>
              </Stack>
            </motion.div>
          ))}
        </Stack>
      </Container>

      {/* ---------------- AVAILABILITY ---------------- */}
      <Box sx={{ bgcolor: "#0A0A0A", color: "#FAFAFA", py: { xs: 6, md: 7 } }}>
        <Container maxWidth="md">
          <Typography sx={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", color: "rgba(250,250,250,0.6)", mb: 3 }}>
            WEEKLY AVAILABILITY
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 1.5,
            }}
          >
            {SCHEDULE.map((d) => (
              <motion.div key={d.day} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <Paper
                  elevation={0}
                  sx={{
                    textAlign: "center",
                    py: 2,
                    borderRadius: 2,
                    bgcolor: d.open ? "#FAFAFA" : "transparent",
                    border: d.open ? "1px solid #FAFAFA" : "1px solid rgba(250,250,250,0.25)",
                    color: d.open ? "#0A0A0A" : "rgba(250,250,250,0.4)",
                  }}
                >
                  <Typography sx={{ fontSize: { xs: 12, md: 13 }, fontWeight: 600 }}>
                    {d.day}
                  </Typography>
                </Paper>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---------------- REVIEWS ---------------- */}
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography sx={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.12em", color: "#6B6B6B", mb: 3 }}>
          PATIENT FEEDBACK
        </Typography>
        <Grid container spacing={3}>
          {REVIEWS.map((r, i) => (
            <Grid item xs={12} md={4} key={r.name}>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    border: "1px solid #E4E4E4",
                    borderRadius: 3,
                    p: 3,
                    height: "100%",
                  }}
                >
                  <Stack direction="row" spacing={0.5} sx={{ mb: 1.5 }}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Box
                        key={idx}
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          bgcolor: idx < r.rating ? "#0A0A0A" : "#E4E4E4",
                        }}
                      />
                    ))}
                  </Stack>
                  <Typography sx={{ fontSize: 14.5, color: "#3A3A3A", lineHeight: 1.7, mb: 2 }}>
                    “{r.text}”
                  </Typography>
                  <Typography sx={{ fontSize: 13, fontWeight: 600 }}>{r.name}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Divider sx={{ borderColor: "#E4E4E4" }} />

      {/* ---------------- FOOTER CTA ---------------- */}
      <Container maxWidth="md" sx={{ py: { xs: 5, md: 6 }, textAlign: "center" }}>
        <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 26 }, mb: 2 }}>
          Ready to talk to Dr. Rehman?
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<CalendarMonthRoundedIcon />}
          sx={{ bgcolor: "#0A0A0A", "&:hover": { bgcolor: "#1A1A1A" } }}
        >
          Book an appointment
        </Button>
      </Container>
    </Box>
  );
}
