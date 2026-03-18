"use client";

import { Box, Button, TextField, Typography, Divider, Container, IconButton, Tooltip } from "@mui/material";
import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

export default function ContactSection() {
  const socialLinks = [
    { label: "LinkedIn", icon: <LinkedInIcon />, link: "https://www.linkedin.com/in/shobisha03-l/" },
    { label: "Portfolio", icon: <LanguageIcon />, link: "https://shobisha.netlify.app/" },
    { label: "Phone", icon: <PhoneIcon />, link: "tel:+919025728617" },
    { label: "GitHub", icon: <GitHubIcon />, link: "https://github.com/pondurai1610-eng" },
    { label: "Email", icon: <EmailIcon />, link: "mailto:shobisha2001@gmail.com" },
  ];

  return (
    <AnimatedSection id="contact me">
      <Box 
           sx={{
          // backgroundColor:"#f5f0f0",
          padding: "50px 0",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              px: { xs: 2, md: 8 },
              gap: 6,
            }}
          >
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Typography variant="h2" sx={{ color: "var(--highlightColor)", mb: 2 }}>
                Let’s Work Together
              </Typography>

              <Divider
                sx={{
                  width: 100,
                  height: 4,
                  bgcolor: "var(--highlightColor)",
                  mb: 3
                }}
              />

              <Typography sx={{ mb: 2, mt: 1, maxWidth: 520, lineHeight: 1.6 }}>
                I’m actively looking for <strong>frontend development roles</strong>. 
                If you’re hiring for React,XML Ozygen code editor,Cloud Computting or web applications, I’d love to connect.
              </Typography>

              <Typography sx={{ mb: 2, maxWidth: 520, lineHeight: 1.6 }}>
                With 6 months of experience building responsive and user-friendly interfaces, I specialize in improving UI consistency and performance using React.js while providing efficient application support with 95% SLA compliance. I’m open to full-time, freelance, or remote opportunities.
              </Typography>

              <Typography sx={{ mt: 3, fontWeight: 600, mb: 1 }}>
                Connect with me:
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                {socialLinks.map((item, index) => (
                  <Tooltip key={index} title={item.label}>
                    <IconButton
                      component="a"
                      href={item.link}
                      target="_blank"
                      sx={{
                        color: "var(--highlightColor)",
                        border: "1px solid var(--highlightColor)",
                        "&:hover": {
                          bgcolor: "var(--highlightColor)",
                          color: "var(--colorWhite)",
                        },
                      }}
                    >
                      {item.icon}
                    </IconButton>
                  </Tooltip>
                ))}
              </Box>
            </motion.div>

            {/* RIGHT FORM */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <Box
                sx={{
                  p: 4,
                  borderRadius: 3,
                  backdropFilter: "blur(10px)",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
                }}
              >
                <TextField fullWidth label="Your Name" sx={{ mb: 2 }} />
                <TextField fullWidth label="Email Address" sx={{ mb: 2 }} />
                <TextField
                  fullWidth
                  label="Write your message or job inquiry"
                  multiline
                  rows={4}
                  sx={{ mb: 3 }}
                />

                <Button
                  fullWidth
                  size="large"
                  sx={{
                    bgcolor: "var(--highlightColor)",
                    color: "var(--colorWhite)",
                    py: 1.4,
                    "&:hover": { opacity: 0.9 },
                  }}
                >
                  Send Message
                </Button>
              </Box>
            </motion.div>
          </Box>
        </Container>
      </Box>
    </AnimatedSection>
  );
}
