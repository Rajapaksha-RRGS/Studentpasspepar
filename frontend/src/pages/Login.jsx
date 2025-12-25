import React, { useState } from "react";
import { Box, TextField, Button, Typography, Container, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import LoginIcon from '@mui/icons-material/Login';

export default function Login() {
  const [values, setValues] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await login(values);
      navigate("/upload");
    } catch (err) {
      setMsg(err?.response?.data?.error || "Login failed");
    }
  }

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: 'calc(100vh - 200px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: '100%',
            p: 5,
            borderRadius: 4,
            background: 'linear-gradient(135deg, hsl(220, 20%, 16%) 0%, hsl(220, 20%, 14%) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '5px',
              background: 'linear-gradient(90deg, hsl(220, 85%, 57%) 0%, hsl(280, 70%, 60%) 100%)',
            }
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                display: 'inline-flex',
                p: 2,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, hsl(220, 85%, 57%) 0%, hsl(280, 70%, 60%) 100%)',
                mb: 2,
              }}
            >
              <LockIcon sx={{ fontSize: 40, color: 'white' }} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1,
                background: 'linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Admin Login
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to access the upload portal
            </Typography>
          </Box>

          <Box component="form" onSubmit={submit} sx={{ display: 'grid', gap: 3 }}>
            <TextField
              label="Username"
              value={values.username}
              onChange={(e) => setValues((v) => ({ ...v, username: e.target.value }))}
              fullWidth
              InputProps={{
                startAdornment: (
                  <PersonIcon sx={{ mr: 1, color: 'text.secondary' }} />
                ),
              }}
            />
            <TextField
              label="Password"
              type="password"
              value={values.password}
              onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
              fullWidth
              InputProps={{
                startAdornment: (
                  <LockIcon sx={{ mr: 1, color: 'text.secondary' }} />
                ),
              }}
            />

            {msg && (
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2,
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                }}
              >
                <Typography color="error" variant="body2">
                  {msg}
                </Typography>
              </Box>
            )}

            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              fullWidth
              sx={{
                py: 1.5,
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              Sign In
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
