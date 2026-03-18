"use client";

import { Box, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { aboutData } from "../data";

export default function AboutSection() {
  const { title, description, personalInfo, education } = aboutData;

  return (
    <AnimatedSection id="about me">
      <Box
        sx={{
          py: { xs: 6, sm: 10 },
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={6}>
            {/* LEFT SIDE */}
            <Grid size={{ xs: 12, md: 6, lg: 5 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h2"      // styling
                  component="h2"    // HTML element
                  sx={{ color: "var(--highlightColor)", mb: 3 }}
                >
                  {title}
                </Typography>

                {description.map((text, index) => (
                  <Typography
                    key={index}
                    sx={{
                      lineHeight: 1.9,
                      mb: 2,
                      fontWeight:
                        index === description.length - 1 ? 600 : 400,
                    }}
                  >
                    {text}
                  </Typography>
                ))}
              </motion.div>
            </Grid>

            {/* RIGHT SIDE */}
            <Grid size={{ xs: 12, md: 6, lg: 7 }}>
              {/* PERSONAL INFO */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h5"
                  sx={{ color: "var(--highlightColor)", mb: 2 }}
                >
                  {personalInfo.title}
                </Typography>

                <Box
                  sx={{
                    p: { xs: 2, sm: 3 }, // ✅ mobile padding tweak
                    mb: 3,
                    borderLeft: "4px solid var(--highlightColor)",
                    borderRadius: 2,
                    background: "rgba(255,255,255,0.05)",
                  }}
                >
                  {personalInfo.items.map((item, index) => (
                    <Typography key={index} sx={{ mb: 1 }}>
                      <strong>{item.label}:</strong> {item.value}
                    </Typography>
                  ))}
                </Box>
              </motion.div>

              {/* EDUCATION */}
              <Typography
                variant="h5"
                sx={{ color: "var(--highlightColor)", mb: 2 }}
              >
                {education.title}
              </Typography>

              {education.list.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <Box
                    sx={{
                      p: { xs: 2, sm: 3 }, // ✅ responsive
                      mb: 3,
                      borderLeft: "4px solid var(--highlightColor)",
                      borderRadius: 2,
                      background: "rgba(255,255,255,0.05)",
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: edu.degree.includes("Bachelor")
                          ? 600
                          : 500,
                      }}
                    >
                      {edu.degree}
                    </Typography>

                    <Typography sx={{ opacity: 0.8 }}>
                      {edu.place} • {edu.year}
                    </Typography>
                  </Box>
                </motion.div>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </AnimatedSection>
  );
}
