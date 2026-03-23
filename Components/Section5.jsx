import "../styles/Section5.css";
import tix from "../src/assets/tix.png";
import { Container, Box, Typography, Grid, Card, CardMedia } from "@mui/material";

const Section5 = () => {
  const logos = [
    "../src/assets/giz.png",
    "../src/assets/expertise.png",
    "../src/assets/ey.png",
    "../src/assets/un.png",
    "../src/assets/orange.png",
  ];

  // Duplicate the logos array to create a seamless loop
  const repeatedLogos = [...logos, ...logos];

  return (
    <Container maxWidth="lg" sx={{ mt: 2 }}>
      {/* Video and Description */}
      <Grid container spacing={6} alignItems="center">
        <Grid item xs={12} md={6}>
          <Box sx={{ marginLeft: "-0px" }}>
            <iframe
              className="youtube-video"
              src="https://www.youtube.com/embed/QChCapug_uc?feature=shared"
              title="Evey.live Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                width: "100%",
                height: "330px",
                borderRadius: "15px",
                border: "none",
              }}
            ></iframe>
          </Box>
        </Grid>
        <Grid item xs={12} md={6} sx={{ marginTop: "-70px" }}>
          <Box
            sx={{
              display: "flex",
              height: "100%", // Optional: defines container height
            }}
          >
            <CardMedia
              component="img"
              src={tix}
              alt="Tix Image"
              sx={{ maxWidth: "120px", height: "auto" }}
            />
          </Box>

          <Typography
            variant="h4"
            color="black"
            sx={{ fontWeight: "bold", textAlign: "left" }}
            gutterBottom
          >
            Complete ticketing solution
          </Typography>
          <Typography
            variant="body1"
            color="black"
            sx={{ fontWeight: "bold", fontSize: "1.2rem", marginLeft: "10px" }}
            paragraph
          >
            Complete ticketing solution with payment, check-in management,
            badging generation, and emailing.
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            <ul style={{ listStyle: "none", fontSize: "1.1rem" }}>
              <li>✅ All-in-one: Online shop, box office, and ticket outlets</li>
              <li>✅ Extensible with plug-ins and through a REST API</li>
              <li>
                ✅ Successfully used for conferences, festivals, concerts, shows,
                exhibitions, workshops, and more
              </li>
              <li>✅ Access Back-office with advanced settings</li>
              <li>✅ Payment in Tunisia or international</li>
              <li>✅ Manages Smart Badging with QR Code</li>
            </ul>
          </Typography>
        </Grid>
      </Grid>

      {/* Logo Scrolling Section */}
      <Box sx={{ mt: 8, maxWidth: "1400px", overflow: "hidden" }}>
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12}>
            <div className="logo-container">
              {repeatedLogos.map((logo, index) => (
                <Card
                  key={index}
                  elevation={0}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    p: 0,
                  }}
                >
                  <CardMedia
                    component="img"
                    src={logo}
                    alt={`Partner logo ${index}`}
                    sx={{
                      maxWidth: "200px", // Increased logo size
                      height: "auto",
                      margin: "0 30px", // Increased spacing between logos
                    }}
                    className="card-media"
                  />
                </Card>
              ))}
            </div>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Section5;