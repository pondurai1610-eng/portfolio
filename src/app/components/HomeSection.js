"use client";

import { Box, Button, Typography, IconButton, Tooltip, Grid, Container } from "@mui/material";
import Image from "next/image";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { homeData } from "../data";
import AnimatedSection from "./AnimatedSection";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";

export default function HomeSection() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const socialLinks = [
    { label: "LinkedIn", icon: <LinkedInIcon />, link: "https://www.linkedin.com/in/shobisha03-l/" },
    { label: "Portfolio", icon: <LanguageIcon />, link: "https://shobisha.netlify.app/" },
    { label: "Phone", icon: <PhoneIcon />, link: "tel:+919025728617" },
    { label: "GitHub", icon: <GitHubIcon />, link: "https://github.com/shobisha" },
    { label: "Email", icon: <EmailIcon />, link: "mailto:shobisha2001@gmail.com" },
  ];
  return (

    <AnimatedSection id="home">
      <Box
        sx={{
          // backgroundColor:"#f5f0f0",
          padding: "50px 0",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4} alignItems="center">
            <Grid
              size={{ lg: 4, md: 6, sm: 6, xs: 12 }}
              order={{ xs: 1, sm: 1, md: 2 }}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 280, sm: 320, md: 350 },
                  height: { xs: 380, sm: 420, md: 480 },
                }}
              >
                {/* BACKGROUND STEPPED CARD */}
                <Box
                  sx={{
                    position: "absolute",
                    top: -20,
                    right: -20,
                    width: "100%",
                    height: "100%",
                    bgcolor: "var(--highlightColor)",
                    borderRadius: 4,
                    zIndex: 1,
                  }}
                />

                {/* IMAGE CARD */}
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: 4,
                    overflow: "hidden",
                    border: "4px solid var(--highlightColor)",
                    zIndex: 2,
                    transition: "transform 0.4s ease, box-shadow 0.4s ease",
                    "&:hover": {
                      transform: "translate(-6px, 6px)",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                    },
                  }}
                >
                  <Image
                    src="/assets/pondurai.jpeg"
                    alt="pondurai"
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </Box>
              </Box>
            </Grid>

            <Grid
              size={{ lg: 8, md: 6, sm: 6, xs: 12 }}
              order={{ xs: 2, sm: 2, md: 1 }}
            >
              <Typography component="h4">
                Welcome to My Portfolio
              </Typography>

              <Typography component="h4" sx={{ mt: 1 }}>
                Hi, I’m
              </Typography>

              <Typography variant="h3" sx={{ fontWeight: 800 }}>
              Pondurai T
              </Typography>

              <Typography variant="h6" sx={{ mt: 1 }}>
               Cloud Architect & React Developer{" "}
                <span style={{ color: "var(--highlightColor)", fontWeight: 600 }}>
                  React & cloud management &XML code editor & Canva.
                </span>
              </Typography>

              <Typography sx={{ mt: 2, lineHeight: 1.8, color: "text.secondary" }}>
               I’m an Application Support and Frontend Developer with 6 months of hands-on experience resolving 60+ internal
                application issues with 95% SLA compliance while improving UI consistency and performance using React.js. 
               I have experience working with AWS Cloud services and building responsive, user-friendly web interfaces.
              </Typography>

              {/* BUTTONS */}
              <Box sx={{ mt: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  className="defaultButton"
                  sx={{ px: 4, py: 1.2, fontWeight: 600 }}
                  endIcon={<ArrowDropDownIcon />}
                  onClick={(e) => setAnchorEl(e.currentTarget)}
                  disableRipple
                  disableFocusRipple
                >
                  Resume
                </Button>

                <Menu
                  anchorEl={anchorEl}
                  open={open}
                  onClose={() => setAnchorEl(null)}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                  }}
                ><MenuItem
  component="a"
  href="/pdf/Pondurai-CV.pdf"
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => setAnchorEl(null)}
>
  View
</MenuItem>

<MenuItem
  component="a"
  href="/pdf/Pondurai-CV.pdf"
  download
  onClick={() => setAnchorEl(null)}
>
  Download
</MenuItem>
                </Menu>
                <Button
                  // variant="outlined"
                  className="defaultButton"
                  href="mailto:pondurait1610@gmail.com "
                  disableRipple
                  disableFocusRipple
                  sx={{
                    px: 4,
                    py: 1.2,
                    fontWeight: 600,
                  }}
                >
                  Let’s Talk
                </Button>
              </Box>

              {/* SOCIAL ICONS */}
              <Box sx={{ mt: 4, display: "flex", gap: 1 }}>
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
                          color: "var(--colorWhite) !important",
                        },
                      }}
                    >
                      {item.icon}
                    </IconButton>
                  </Tooltip>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </AnimatedSection>
  );
}
