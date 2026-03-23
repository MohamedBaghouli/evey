import "../styles/Section6.css";
import { Container, Typography, Grid, Card, CardContent, Button, Box } from "@mui/material";

const Section6 = () =>{

    return (
        <Box
        sx={{
          backgroundImage: 'url("../src/assets/background1.png")', // Replace with your image path
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          py: 8, // Padding top and bottom
          width: "100%", // Ensure the Box spans the full width
        }}
      >
        <Container maxWidth="lg">
          {/* Header Section */}
          <Typography variant="h2" align="center" gutterBottom sx={{ fontWeight: "bold", color: "primary.main" }}>
            Streamlined Networking
          </Typography>
          <Typography variant="h4" align="center" sx={{ color: "text.secondary", mb: 4 }}>
            Matchmaking Simplified!
          </Typography>
  
          {/* Features Section */}
          <Grid container spacing={4}>
            {/* Feature 1: User-friendly Platform */}
            <Grid item xs={12} md={6}>
              <Card elevation={3} sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
                    User-friendly B2B Matchmaking Platform
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Designed for seamless networking, our platform ensures a smooth experience for all users.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
  
            {/* Feature 2: Calendar Management */}
            <Grid item xs={12} md={6}>
              <Card elevation={3} sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
                    Optimized Calendar Management
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Schedule meetings and appointments effortlessly with our intuitive calendar system.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
  
            {/* Feature 3: Automated Confirmation */}
            <Grid item xs={12} md={6}>
              <Card elevation={3} sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
                    Automated Confirmation Process
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Streamline participant coordination with automated confirmations.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
  
            {/* Feature 4: Manual Confirmation */}
            <Grid item xs={12} md={6}>
              <Card elevation={3} sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
                    Manual Confirmation Option
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Maintain personalized control over meetings with manual confirmation.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
  
          {/* Call to Action Section */}
          <Box sx={{ textAlign: "center", mt: 6 }}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
              Ready to Simplify Your Networking?
            </Typography>
            <Button variant="contained" size="large" sx={{ mt: 2 }}>
              Get Started
            </Button>
          </Box>
        </Container>
      </Box>
    );
  };

export default Section6;