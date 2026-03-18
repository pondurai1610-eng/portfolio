"use client";

import { Box, Typography, Grid, Chip, Container } from "@mui/material";
import AnimatedSection from "./AnimatedSection";

const experienceData = [
  // {
  //   role: "Web Developer",
  //   company: "Scubeco Digital Limited",
  //   location: "Mayiladuthurai",
  //   period: "2025 – Present",
  //   isInternship: false,
  //   summary:
  //     "Frontend developer building high-performance, CMS-driven brand websites using modern React-based technologies.",
  //   highlights: [
  //     "Building a high-performance Next.js website for the Covent Garden brand",
  //     "Implementing SSR and SSG for optimal SEO and faster load times",
  //     "Integrating dynamic content using Storyblok headless CMS",
  //     "Developing reusable UI components and ensuring responsive, accessible design",
  //   ],
  //   projects: [
  //     {
  //       name: "Covent Garden Website",
  //       description:
  //         "CMS-driven brand website built with Next.js, Storyblok CMS, and Material UI.",
  //     },
  //   ],
  // },
 {
  role: "Application Support & Frontend Developer",
  company: "Hudsmer Business Solutions",
  location: "Tirunelveli, Tamil Nadu",
  period: "2024 – 2025",
  isInternship: false,
  summary:
    "Worked on application support and frontend development, resolving internal application issues while improving UI performance and consistency using React.js.",
  highlights: [
    "Resolved 60+ application support tickets with 95% SLA compliance",
    "Reduced issue escalation by 20% through structured documentation",
    "Improved UI consistency by 30% using reusable React components",
    "Collaborated with senior developers on UI enhancements and optimizations",
    "Worked with AWS services including EC2, IAM, S3, RDS, and DynamoDB",
  ],
  projects: [
    {
      name: "Internal Application Support System",
      description:
        "Provided technical support and troubleshooting for internal business applications ensuring high SLA compliance.",
    },
    {
      name: "React UI Enhancement Project",
      description:
        "Enhanced frontend performance and UI consistency by developing reusable and responsive React components.",
    },
    {
      name: "Cloud Infrastructure Support",
      description:
        "Supported AWS-based infrastructure including EC2, IAM, VPC, Load Balancer, and database services.",
    },
  ],
},
  {
    role: "Junior Developer",
    company: "Redbytes Software",
    location: "Thiruvananthapuram, Kerala",
    period: "2023 – 2024",
    isInternship: true,
    summary:
      "Contributed to multiple frontend projects, focusing on responsive UI, performance, and real-world use cases.",
    highlights: [
      "Converted Figma designs into responsive React and Next.js components",
      "Built interactive dashboards and learning platforms",
      "Worked on real-time student and content management systems",
    ],
    projects: [
      {
        name: "Unisys",
        description:
          "Responsive university admissions web application built with ReactJS and Bootstrap.",
      },
      {
        name: "Kids Express",
        description:
          "Interactive learning platform built with Next.js, optimized for performance.",
      },
      {
        name: "School Smart Cards",
        description:
          "Student tracking system with real-time updates and admin dashboard.",
      },
      {
        name: "Music Web",
        description:
          "Modern music streaming website built using ReactJS and Material UI.",
      },
    ],
  },
];

export default function ExperienceSection() {
  return (
    <AnimatedSection id="experiences">
      <Box
        sx={{
          // backgroundColor:"#f5f0f0",
          padding: "50px 0",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              mx: "auto",
              px: { xs: 2, md: 4 },
            }}
          >
            <Typography
              variant="h2"
              sx={{
                color: "var(--highlightColor)",
                mb: 6,
                fontWeight: 700,
              }}
            >
              Experience
            </Typography>

            {/* TIMELINE */}
            <Box sx={{ position: "relative", pl: { xs: 2, md: 4 } }}>
              {/* Vertical line */}
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 6, md: 10 },
                  top: 0,
                  bottom: 0,
                  width: 2,
                  bgcolor: "var(--highlightColor)",
                  opacity: 0.3,
                }}
              />

              {experienceData.map((item, index) => (
                <Box key={index} sx={{ mb: 8, position: "relative" }}>
                  {/* Timeline dot */}
                  <Box
                    sx={{
                      width: 14,
                      height: 14,
                      bgcolor: "var(--highlightColor)",
                      borderRadius: "50%",
                      position: "absolute",
                      left: { xs: 0, md: -28 },
                      top: 4,
                    }}
                  />

                  <Grid container spacing={4}>
                    {/* LEFT: DATE */}
                    <Grid size={{ xs: 12, md: 3 }}>
                      <Typography sx={{ opacity: 0.7, fontSize: 14 }}>
                        {item.period}
                      </Typography>
                    </Grid>

                    {/* RIGHT: CONTENT */}
                    <Grid size={{ xs: 12, md: 9 }}>
                      <Typography variant="h5" fontWeight={700}>
                        {item.role}
                      </Typography>

                      <Typography sx={{ color: "var(--highlightColor)", mb: 1 }}>
                        {item.company} — {item.location}
                      </Typography>

                      {item.isInternship && (
                        <Typography
                          sx={{
                            fontSize: 12,
                            bgcolor: "var(--highlightColor)",
                            color: "#fff",
                            display: "inline-block",
                            px: 1.5,
                            py: 0.3,
                            borderRadius: 1,
                            mb: 1,
                          }}
                        >
                          Internship
                        </Typography>
                      )}

                      {/* Summary */}
                      <Typography sx={{ opacity: 0.85, mt: 1 }}>
                        {item.summary}
                      </Typography>

                      {/* Highlights as Paragraph */}
                      <Typography
                        sx={{
                          mt: 2,
                          opacity: 0.9,
                          lineHeight: 1.7,
                        }}
                      >
                        {item.highlights.join(". ") + "."}
                      </Typography>

                      {/* Projects */}
                      <Box sx={{ mt: 3 }}>
                        <Typography fontWeight={600} sx={{ mb: 1 }}>
                          Highlighted Projects
                        </Typography>

                        {item.projects.map((project, i) => (
                          <Box key={i} sx={{ mb: 1.2 }}>
                            <Typography fontWeight={500}>
                              {project.name}
                            </Typography>
                            <Typography sx={{ opacity: 0.8, fontSize: 14 }}>
                              {project.description}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Box>
          </Box>
        </Container>
      </Box>
    </AnimatedSection>
  );
}
