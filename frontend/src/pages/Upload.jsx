import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Typography,
  LinearProgress,
  Snackbar,
  Alert,
  Container,
  Paper,
  Grid,
  Divider,
  Stack,
} from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DescriptionIcon from '@mui/icons-material/Description';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RefreshIcon from '@mui/icons-material/Refresh';
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const FACULTIES = [
  {
    name: "Faculty of Business and Communication",
    departments: ["Business and Management", "Communication and Language"],
  },
  {
    name: "Faculty of Applied Science",
    departments: ["Physical Science", "Computer Science"],
  },
  { name: "Faculty of Siddha Medicine", departments: ["Siddha Medicine"] },
];
const YEARS = [1, 2, 3, 4];
const ACCEPTED = ".pdf,.ppt,.pptx,.xls,.xlsx,.doc,.docx,.zip";

export default function Upload() {
  const [form, setForm] = useState({
    title: "",
    faculty: "",
    department: "",
    year: "",
    courseCode: "",
    description: "",
  });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/login");
    else api.setAuthToken(token);
  }, [token]);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!file)
      return setSnack({
        open: true,
        message: "Please select a file",
        severity: "error",
      });
    if (file.size > 30 * 1024 * 1024)
      return setSnack({
        open: true,
        message: "File too large (max 30MB)",
        severity: "error",
      });

    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k] || ""));
    fd.append("file", file);
    try {
      setUploading(true);
      setProgress(0);
      await api.upload(fd, (ev) => {
        if (ev.total) setProgress(Math.round((ev.loaded / ev.total) * 100));
      });
      setSnack({
        open: true,
        message: "Upload successful",
        severity: "success",
      });
      setFile(null);
      setForm({
        title: "",
        faculty: "",
        department: "",
        year: "",
        courseCode: "",
        description: "",
      });
    } catch (err) {
      setSnack({
        open: true,
        message: err?.response?.data?.error || "Upload failed",
        severity: "error",
      });
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              mb: 1,
              background: 'linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Upload Past Paper
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Share academic resources with the community
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            background: 'linear-gradient(135deg, hsl(220, 20%, 16%) 0%, hsl(220, 20%, 14%) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <Box component="form" onSubmit={onSubmit}>
            <Grid container spacing={3}>
              {/* Title */}
              <Grid item xs={12}>
                <TextField
                  label="Paper Title"
                  name="title"
                  value={form.title}
                  onChange={onChange}
                  fullWidth
                  required
                  placeholder="e.g., Mathematics Final Exam 2023"
                />
              </Grid>

              {/* Faculty */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Faculty</InputLabel>
                  <Select
                    label="Faculty"
                    name="faculty"
                    value={form.faculty}
                    onChange={(e) => {
                      onChange(e);
                      setForm((f) => ({ ...f, department: "" }));
                    }}
                  >
                    {FACULTIES.map((f) => (
                      <MenuItem key={f.name} value={f.name}>
                        {f.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Department */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Department</InputLabel>
                  <Select
                    label="Department"
                    name="department"
                    value={form.department}
                    onChange={onChange}
                    disabled={!form.faculty}
                  >
                    {(
                      FACULTIES.find((f) => f.name === form.faculty)?.departments || []
                    ).map((d) => (
                      <MenuItem key={d} value={d}>
                        {d}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Year */}
              <Grid item xs={12} md={6}>
                <FormControl fullWidth required>
                  <InputLabel>Year</InputLabel>
                  <Select label="Year" name="year" value={form.year} onChange={onChange}>
                    {YEARS.map((y) => (
                      <MenuItem key={y} value={y}>
                        Year {y}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              {/* Course Code */}
              <Grid item xs={12} md={6}>
                <TextField
                  label="Course Code"
                  name="courseCode"
                  value={form.courseCode}
                  onChange={onChange}
                  fullWidth
                  placeholder="e.g., MATH101"
                />
              </Grid>

              {/* Description */}
              <Grid item xs={12}>
                <TextField
                  label="Description"
                  name="description"
                  value={form.description}
                  onChange={onChange}
                  multiline
                  rows={4}
                  fullWidth
                  placeholder="Add any relevant details about this paper..."
                />
              </Grid>

              {/* Divider */}
              <Grid item xs={12}>
                <Divider sx={{ my: 1 }} />
              </Grid>

              {/* File Upload */}
              <Grid item xs={12}>
                <Box
                  sx={{
                    border: '2px dashed rgba(255, 255, 255, 0.2)',
                    borderRadius: 3,
                    p: 4,
                    textAlign: 'center',
                    background: 'rgba(255, 255, 255, 0.02)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      background: 'rgba(255, 255, 255, 0.05)',
                    }
                  }}
                >
                  <CloudUploadIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {file ? 'File Selected' : 'Choose a file to upload'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    Accepted formats: {ACCEPTED} • Maximum size: 30MB
                  </Typography>

                  <input
                    accept={ACCEPTED}
                    onChange={(e) => setFile(e.target.files[0])}
                    type="file"
                    id="file-input"
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="file-input">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<DescriptionIcon />}
                      size="large"
                    >
                      Select File
                    </Button>
                  </label>

                  {file && (
                    <Box
                      sx={{
                        mt: 3,
                        p: 2,
                        borderRadius: 2,
                        background: 'rgba(34, 197, 94, 0.1)',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <CheckCircleIcon sx={{ color: 'success.main' }} />
                        <Typography variant="body2">
                          {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                        </Typography>
                      </Stack>
                    </Box>
                  )}
                </Box>
              </Grid>

              {/* Progress Bar */}
              {uploading && (
                <Grid item xs={12}>
                  <Box sx={{ width: "100%" }}>
                    <LinearProgress
                      variant="determinate"
                      value={progress}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        background: 'rgba(255, 255, 255, 0.1)',
                      }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                      Uploading: {progress}%
                    </Typography>
                  </Box>
                </Grid>
              )}

              {/* Action Buttons */}
              <Grid item xs={12}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={uploading}
                    size="large"
                    startIcon={uploading ? null : <CloudUploadIcon />}
                    fullWidth
                    sx={{ py: 1.5 }}
                  >
                    {uploading ? `Uploading... ${progress}%` : "Upload Paper"}
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setForm({
                        title: "",
                        faculty: "",
                        department: "",
                        year: "",
                        courseCode: "",
                        description: "",
                      });
                      setFile(null);
                    }}
                    disabled={uploading}
                    size="large"
                    startIcon={<RefreshIcon />}
                    sx={{ minWidth: { sm: 150 } }}
                  >
                    Reset
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Box>

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          severity={snack.severity}
          sx={{ width: "100%" }}
          variant="filled"
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
