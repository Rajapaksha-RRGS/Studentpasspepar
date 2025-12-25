import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Container,
  InputAdornment,
  Chip,
  Stack,
} from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SchoolIcon from '@mui/icons-material/School';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import api from "../services/api";
import PaperViewer from "../components/PaperViewer";

const FACULTIES = [
  "Faculty of Business and Communication",
  "Faculty of Applied Science",
  "Faculty of Siddha Medicine",
];
const YEARS = [1, 2, 3, 4];

export default function Browse() {
  const [list, setList] = useState([]);
  const [filters, setFilters] = useState({ faculty: "", year: "", q: "" });
  const [viewerId, setViewerId] = useState(null);

  async function fetch() {
    const res = await api.list(filters);
    setList(res.data.papers || []);
  }

  useEffect(() => {
    fetch();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
          py: 8,
          mb: 4,
          borderRadius: 4,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                mb: 2,
                background: 'linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Discover Past Papers
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 4, maxWidth: 700, mx: 'auto' }}>
              Access a comprehensive collection of academic resources to enhance your learning journey
            </Typography>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Filters Section */}
        <Box
          sx={{
            mb: 4,
            p: 3,
            borderRadius: 4,
            background: 'linear-gradient(135deg, hsl(220, 20%, 16%) 0%, hsl(220, 20%, 14%) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField
              placeholder="Search papers..."
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            <FormControl sx={{ minWidth: { xs: '100%', md: 250 } }}>
              <InputLabel>Faculty</InputLabel>
              <Select
                value={filters.faculty}
                label="Faculty"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, faculty: e.target.value }))
                }
              >
                <MenuItem value="">All Faculties</MenuItem>
                {FACULTIES.map((f) => (
                  <MenuItem key={f} value={f}>
                    {f}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: { xs: '100%', md: 150 } }}>
              <InputLabel>Year</InputLabel>
              <Select
                value={filters.year}
                label="Year"
                onChange={(e) =>
                  setFilters((f) => ({ ...f, year: e.target.value }))
                }
              >
                <MenuItem value="">All Years</MenuItem>
                {YEARS.map((y) => (
                  <MenuItem key={y} value={y}>
                    Year {y}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              variant="contained"
              onClick={fetch}
              sx={{
                minWidth: { xs: '100%', md: 120 },
                height: 56,
              }}
            >
              Filter
            </Button>
          </Stack>
        </Box>

        {/* Results Section */}
        {list.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              px: 2,
            }}
          >
            <MenuBookIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2, opacity: 0.5 }} />
            <Typography variant="h5" color="text.secondary">
              No papers found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Try adjusting your filters or search query
            </Typography>
          </Box>
        ) : (
          <>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
              {list.length} {list.length === 1 ? 'Paper' : 'Papers'} Found
            </Typography>
            <Grid container spacing={3}>
              {list.map((p, index) => (
                <Grid item xs={12} md={6} lg={4} key={p._id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      animation: `fadeInUp 0.5s ease ${index * 0.1}s both`,
                      '@keyframes fadeInUp': {
                        from: {
                          opacity: 0,
                          transform: 'translateY(30px)',
                        },
                        to: {
                          opacity: 1,
                          transform: 'translateY(0)',
                        },
                      },
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          mb: 2,
                          fontWeight: 700,
                          background: 'linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                        }}
                      >
                        {p.title}
                      </Typography>

                      <Stack spacing={1.5} sx={{ mb: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <SchoolIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {p.faculty}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <MenuBookIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {p.department}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarTodayIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            Year {p.year}
                          </Typography>
                        </Box>
                      </Stack>

                      <Chip
                        label={`Uploaded ${new Date(p.uploadedAt).toLocaleDateString()}`}
                        size="small"
                        sx={{
                          mb: 2,
                          background: 'rgba(255, 255, 255, 0.1)',
                        }}
                      />

                      <Stack direction="row" spacing={1.5}>
                        <Button
                          href={`${import.meta.env.VITE_API_BASE || "http://localhost:4000"
                            }/api/papers/${p._id}/download`}
                          target="_blank"
                          variant="outlined"
                          startIcon={<DownloadIcon />}
                          fullWidth
                        >
                          Download
                        </Button>
                        <Button
                          variant="contained"
                          onClick={() => setViewerId(p._id)}
                          startIcon={<VisibilityIcon />}
                          fullWidth
                        >
                          View
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Container>

      <PaperViewer
        open={!!viewerId}
        onClose={() => setViewerId(null)}
        paperId={viewerId}
      />
    </>
  );
}
