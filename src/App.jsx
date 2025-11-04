import { useState } from "react";
import "./App.css";
import {
  Container,
  Typography,
  Box,
  TextField,
  InputLabel,
  MenuItem,
  FormControl,
  Select,
  Button,
  CircularProgress,
  Paper,
} from "@mui/material";
import axios from "axios";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [loading, setLoading] = useState(false);
  const [generatedReply, setGeneratedReply] = useState("");

  // ✅ Load backend URL from .env file
  const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/email/generateResponse`,
        {
          mailContent: emailContent,
          tone,
        }
      );

      setGeneratedReply(
        typeof response.data === "string"
          ? response.data
          : JSON.stringify(response.data, null, 2)
      );
    } catch (error) {
      console.error("Error while sending request:", error);
      setGeneratedReply("⚠️ Failed to generate reply. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e3f2fd 0%, #f5f5f5 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        py: 4,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "90%",
          maxWidth: 700,
          borderRadius: 4,
          p: 4,
          backgroundColor: "white",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            component="h1"
            color="primary"
            textAlign="center"
            sx={{ mb: 3, fontWeight: "bold" }}
          >
            Email Reply Generation AI
          </Typography>

          <Box>
            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              label="Original Email Content"
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
              sx={{
                backgroundColor: "#f9fcff",
                borderRadius: 2,
                mb: 3,
              }}
            />

            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel id="tone-select-label">Tone (optional)</InputLabel>
              <Select
                value={tone}
                label="Tone (optional)"
                onChange={(e) => setTone(e.target.value)}
                sx={{ backgroundColor: "#f9fcff", borderRadius: 2 }}
              >
                <MenuItem value="">None</MenuItem>
                <MenuItem value="Professional">Professional</MenuItem>
                <MenuItem value="Casual">Casual</MenuItem>
                <MenuItem value="Formal">Formal</MenuItem>
                <MenuItem value="Anger">Anger</MenuItem>
              </Select>
            </FormControl>

            <Box textAlign="center" sx={{ mb: 3 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                disabled={!emailContent || loading}
                sx={{
                  px: 4,
                  py: 1.2,
                  borderRadius: 3,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Generate"
                )}
              </Button>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              label="Generated Reply"
              value={generatedReply}
              InputProps={{ readOnly: true }}
              sx={{
                backgroundColor: "#f9fcff",
                borderRadius: 2,
                mb: 2,
                "& .MuiInputBase-input": {
                  whiteSpace: "pre-wrap",
                },
              }}
            />
            <Box textAlign="center">
              <Button
                variant="outlined"
                color="primary"
                onClick={() => navigator.clipboard.writeText(generatedReply)}
                sx={{
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  textTransform: "uppercase",
                }}
              >
                Copy to Clipboard
              </Button>
            </Box>
          </Box>
        </Container>
      </Paper>

      <Typography
        variant="body2"
        sx={{
          mt: 3,
          textAlign: "center",
          color: "gray",
        }}
      >
        © {new Date().getFullYear()} <b>Tushar Kalamkar</b> | Contact for suggestions:{" "}
        <a
          href="mailto:tusharkalamkar5132@gmail.com"
          style={{ color: "#1976d2", textDecoration: "none" }}
        >
          tusharkalamkar5132@gmail.com
        </a>
      </Typography>
    </Box>
  );
}

export default App;
