"use client";

import { Box, Typography, Grid, Container } from "@mui/material";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import Image from "next/image";

const logos = [
  "/assets/logo/react.png",
  // "/assets/logo/next.png",
  // "/assets/logo/mui.png",
  // "/assets/logo/bootstrap.png",
  // "/assets/logo/storyblok.png",
  // "/assets/logo/wordpress.png",
  "/assets/logo/github.png",
  "/assets/logo/canva.png",
   "/assets/logo/aws.png",
   "/assets/logo/Linux.webp",
   "/assets/logo/devopes.png",
   "/assets/logo/ccna.png",
   "/assets/logo/oxygen.png",
];

const skillGroups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Linux", level: 90 },
      { name: "React Native", level: 30 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "HTML & CSS", level: 95 },
    ],
  },
  {
    title: "Cloud computting master programming",
    skills: [
     { name: "AWS", level: 85 },
     { name: "DEVOPES", level: 80 },
      { name: "CCNA", level: 85 },
    ],
  },
  {
    title: "CMS & Tools",
    skills: [
      // { name: "Storyblok CMS", level: 80 },
      // { name: "WordPress", level: 70 },
      { name: "Git & GitHub", level: 85 },
     
    ],
  },
];

export default function SkillSection() {
  return (
    <AnimatedSection id="skills">
      <Box
        sx={{
          py: { xs: 5, sm: 6 }, // ✅ mobile responsive padding
        }}
      >
        <Container maxWidth="xl">
          {/* TITLE */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h2"
              align="center"
              sx={{ color: "var(--highlightColor)", mb: 1 }}
            >
              Skills
            </Typography>

            <Typography
              align="center"
              sx={{
                maxWidth: 600,
                mx: "auto",
                opacity: 0.8,
                mb: { xs: 4, sm: 6 },
              }}
            >
              Technologies and tools I use to build scalable, modern web applications
            </Typography>

            {/* LOGO SLIDER */}
            <Box
              sx={{
                overflow: "hidden",
                mb: { xs: 6, sm: 8 },
                py: 2,
                width: {
                  xs: "100%",
                  sm: "90%",
                  md: "70%",
                },
              }}
            >
              <motion.div
                style={{
                  display: "flex",
                  gap: 30,
                }}
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 20,
                  ease: "linear",
                }}
              >
                {[...logos, ...logos].map((logo, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: 0.85,
                      backgroundColor: "#fff",
                      borderRadius: "5px",
                      px: 1,
                    }}
                  >
                    <Image
                      src={logo}
                      alt="skill-logo"
                      width={120}
                      height={60}
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                ))}
              </motion.div>
            </Box>
          </Box>

          {/* SKILL GROUPS */}
          <Grid container spacing={4}>
            {skillGroups.map((group, index) => (
              <Grid
                key={index}
                size={{
                  xs: 12,
                  sm: 6,
                  lg: 4,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    color: "var(--highlightColor)",
                    fontWeight: 600,
                  }}
                >
                  {group.title}
                </Typography>

                <Box
                  sx={{
                    p: { xs: 2, sm: 3 },
                    mb: 3,
                    borderLeft: "4px solid var(--highlightColor)",
                    borderRadius: 2,
                    background: "rgba(255,255,255,0.05)",
                  }}
                >
                  {group.skills.map((skill, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                    >
                      <Box sx={{ p: 1, mb: 3 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mb: 1,
                          }}
                        >
                          <Typography fontWeight={500}>
                            {skill.name}
                          </Typography>

                          <Typography
                            sx={{
                              color: "var(--highlightColor)",
                              fontWeight: 600,
                            }}
                          >
                            {skill.level}%
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            height: 8,
                            borderRadius: 10,
                            background: "rgba(255,255,255,0.15)",
                            overflow: "hidden",
                            border: "1px solid #e7d3d3ff",
                          }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            style={{
                              height: "100%",
                              background: "var(--highlightColor)",
                            }}
                          />
                        </Box>
                      </Box>
                    </motion.div>
                  ))}
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </AnimatedSection>
  );
}
