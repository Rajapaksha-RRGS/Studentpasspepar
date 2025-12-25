import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Button,
  CircularProgress,
  Chip,
  Stack,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import SchoolIcon from "@mui/icons-material/School";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { Document, Page, pdfjs } from "react-pdf";
import api from "../services/api";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PaperViewer({ open, onClose, paperId }) {
  const [paper, setPaper] = useState(null);
  const [fileUrl, setFileUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!open) return;
    let url = null;
    setLoading(true);
    setPaper(null);
    setFileUrl(null);
    api
      .getPaper(paperId)
      .then((res) => {
        setPaper({ ...res.data.paper, fileInfo: res.data.fileInfo });
        const info = res.data.fileInfo;
        // If pdf, fetch blob for viewer
        if (res.data.paper.contentType === "application/pdf") {
          fetch(
            `${import.meta.env.VITE_API_BASE || "http://localhost:4000"
            }/api/papers/${paperId}/download`
          )
            .then((r) => r.blob())
            .then((blob) => {
              url = URL.createObjectURL(blob);
              setFileUrl(url);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
        } else {
          setLoading(false);
        }
      })
      .catch(() => {
        setLoading(false);
      });

    return () => {
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [open, paperId]);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPage(1);
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="lg"
      PaperProps={{
        sx: {
          borderRadius: 4,
          background: 'linear-gradient(135deg, hsl(220, 20%, 16%) 0%, hsl(220, 20%, 14%) 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          py: 2.5,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Paper Viewer
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.1)',
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        {loading && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              py: 8,
            }}
          >
            <CircularProgress />
          </Box>
        )}

        {paper && (
          <Box sx={{ display: "flex", flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
            {/* Sidebar with paper info */}
            <Box
              sx={{
                flex: { xs: '1 1 auto', md: '0 0 300px' },
                p: 3,
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  mb: 2,
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {paper.title}
              </Typography>

              <Stack spacing={2} sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <SchoolIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {paper.faculty}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <MenuBookIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {paper.department}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarTodayIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    Year {paper.year}
                  </Typography>
                </Box>
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Stack spacing={1.5} sx={{ mb: 3 }}>
                <Typography variant="caption" color="text.secondary">
                  Uploaded: {new Date(paper.uploadedAt).toLocaleDateString()}
                </Typography>
                {paper.fileInfo && (
                  <>
                    <Typography variant="caption" color="text.secondary">
                      Size: {(paper.fileInfo.length / 1024 / 1024).toFixed(2)} MB
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Upload by: {paper.fileInfo.uploader || "Anonymous"}
                    </Typography>
                  </>
                )}
              </Stack>

              <Button
                href={`${import.meta.env.VITE_API_BASE || "http://localhost:4000"
                  }/api/papers/${paper._id}/download`}
                target="_blank"
                variant="contained"
                startIcon={<DownloadIcon />}
                fullWidth
                size="large"
              >
                Download
              </Button>
            </Box>

            {/* PDF Viewer */}
            <Box sx={{ flex: 1 }}>
              {paper.contentType === "application/pdf" ? (
                fileUrl ? (
                  <Box>
                    <Box
                      sx={{
                        borderRadius: 2,
                        overflow: 'hidden',
                        background: 'rgba(255, 255, 255, 0.9)',
                        p: 2,
                      }}
                    >
                      <Document
                        file={fileUrl}
                        onLoadSuccess={onDocumentLoadSuccess}
                      >
                        <Page
                          pageNumber={page}
                          width={Math.min(window.innerWidth * 0.5, 600)}
                        />
                      </Document>
                    </Box>

                    {numPages > 1 && (
                      <Box
                        sx={{
                          display: "flex",
                          gap: 2,
                          mt: 2,
                          alignItems: "center",
                          justifyContent: 'center',
                          p: 2,
                          borderRadius: 2,
                          background: 'rgba(255, 255, 255, 0.05)',
                        }}
                      >
                        <Button
                          disabled={page <= 1}
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          variant="outlined"
                          startIcon={<NavigateBeforeIcon />}
                        >
                          Prev
                        </Button>
                        <Chip
                          label={`${page} / ${numPages}`}
                          sx={{
                            fontWeight: 600,
                            minWidth: 80,
                          }}
                        />
                        <Button
                          disabled={page >= numPages}
                          onClick={() => setPage((p) => Math.min(numPages, p + 1))}
                          variant="outlined"
                          endIcon={<NavigateNextIcon />}
                        >
                          Next
                        </Button>
                      </Box>
                    )}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      textAlign: 'center',
                      py: 8,
                      px: 2,
                    }}
                  >
                    <CircularProgress sx={{ mb: 2 }} />
                    <Typography>Preparing viewer…</Typography>
                  </Box>
                )
              ) : (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 8,
                    px: 2,
                    borderRadius: 3,
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Preview Not Available
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    This file type ({paper.contentType}) cannot be previewed.
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Click the Download button to access the file.
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}
