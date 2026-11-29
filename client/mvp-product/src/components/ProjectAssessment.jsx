import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useProjects } from "./ProjectsContext";
import {
  MAX_DEMO_SUBMISSION_BYTES,
  submitDemoProject,
} from "../services/projectsService";

const ProjectAssessment = () => {
  const { projects, loading } = useProjects();
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // Keep the dialog open while saving so the selected file cannot be lost.
  const closeSubmissionDialog = () => {
    if (submitting) {
      return;
    }
    setSelectedProject(null);
    setSelectedFile(null);
    setSubmissionError("");
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSubmissionError("");
    if (file && file.size > MAX_DEMO_SUBMISSION_BYTES) {
      setSelectedFile(null);
      setSubmissionError("Demo submissions must be 2 MB or smaller.");
      return;
    }
    setSelectedFile(file);
  };

  const handleSubmit = async () => {
    if (!selectedProject || !selectedFile) {
      setSubmissionError("Choose a file before submitting this project.");
      return;
    }

    setSubmitting(true);
    setSubmissionError("");
    try {
      // The service saves the file and timestamp on the shared Firebase project.
      await submitDemoProject(selectedProject.id, selectedFile);
      setSelectedProject(null);
      setSelectedFile(null);
      setShowSuccess(true);
    } catch (error) {
      console.error("Unable to submit project:", error);
      setSubmissionError(
        error.message || "Unable to submit your project. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress aria-label="Loading projects" />
        </Box>
      ) : (
        projects.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
              Projects from your professors
            </Typography>
            <Grid container spacing={2}>
              {projects.map((project) => (
                <Grid key={project.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Card sx={{ height: "100%", borderRadius: 3 }}>
                    <CardContent>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        spacing={1}
                        sx={{ mb: 1 }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {project.title}
                        </Typography>
                        <Chip
                          label={
                            project.submission ? "Submitted" : "Not submitted"
                          }
                          size="small"
                          color={project.submission ? "success" : "default"}
                        />
                      </Stack>
                      <Typography
                        variant="body2"
                        color="primary"
                        sx={{ mb: 1 }}
                      >
                        {project.course}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ whiteSpace: "pre-wrap" }}
                      >
                        {project.description}
                      </Typography>
                      {project.requirements && (
                        <Typography
                          variant="body2"
                          sx={{ mt: 2, whiteSpace: "pre-wrap" }}
                        >
                          <strong>Requirements:</strong> {project.requirements}
                        </Typography>
                      )}
                      {project.dueDate && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "block", mt: 2 }}
                        >
                          Due {project.dueDate}
                        </Typography>
                      )}
                    </CardContent>
                    <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                      <Button
                        variant="contained"
                        fullWidth
                        onClick={() => {
                          setSelectedProject(project);
                          setSelectedFile(null);
                          setSubmissionError("");
                        }}
                      >
                        {project.submission
                          ? "Edit submission"
                          : "Submit project"}
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )
      )}
      <Dialog
        open={Boolean(selectedProject)}
        onClose={closeSubmissionDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {selectedProject?.submission ? "Edit submission" : "Submit project"}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Typography>
              {selectedProject?.submission
                ? "Choose a replacement file for "
                : "Upload a file for "}
              <strong>{selectedProject?.title}</strong>{" "}
              {selectedProject?.submission
                ? "to update your submission."
                : "before submitting."}
            </Typography>
            {selectedProject?.submission && (
              <Alert severity="warning">
                The current file, {selectedProject.submission.fileName}, will be
                replaced when you save the new submission.
              </Alert>
            )}
            <Alert severity="info">
              This demo stores the file with the project. Maximum file size: 2
              MB.
            </Alert>
            <Button component="label" variant="outlined" disabled={submitting}>
              Choose file
              <input hidden type="file" onChange={handleFileChange} />
            </Button>
            <Typography variant="body2" color="text.secondary">
              {selectedFile ? selectedFile.name : "No file selected"}
            </Typography>
            {submissionError && (
              <Alert severity="error">{submissionError}</Alert>
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeSubmissionDialog} disabled={submitting}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!selectedFile || submitting}
          >
            {submitting
              ? "Saving..."
              : selectedProject?.submission
              ? "Replace submission"
              : "Submit"}
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={showSuccess}
        autoHideDuration={4000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setShowSuccess(false)}
        >
          Project submission saved successfully.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProjectAssessment;
