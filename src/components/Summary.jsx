import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { summarizeFile } from "../api/services";

import {Card,CardContent,Button,Typography,CircularProgress,} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import DescriptionIcon from "@mui/icons-material/Description";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

function SummaryPage() {
  const location = useLocation();
  const fileUrl = location.state?.fileUrl;
  const passedSummary = location.state?.summary;
  const files = location.state?.files;

  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateSummary = async () => {

      //  Already computed summary
      if (passedSummary) {
        setSummary([
          {
            type: "success",
            title: "Summary",
            content: passedSummary,
          },
        ]);
        setLoading(false);
        return;
      }

      //  Single file
      if (fileUrl) {
        try {
          const res = await summarizeFile(fileUrl);
          setSummary([
            {
              type: "success",
              title: fileUrl.split("/").pop(),
              content: res.data.summary,
            },
          ]);
        } catch {
          setSummary([
            {
              type: "error",
              title: fileUrl.split("/").pop(),
              content: "Failed to generate summary",
            },
          ]);
        } finally {
          setLoading(false);
        }
        return;
      }
      //  Multiple files
      if (files) {
        let finalSummary = [];

        for (let f of files) {
          try {
            const res = await summarizeFile(f.file);

            finalSummary.push({
              type: "success",
              title: f.description || f.file.split("/").pop(),
              content: res.data.summary,
            });

          } catch {
            finalSummary.push({
              type: "error",
              title: f.file.split("/").pop(),
              content: "Failed to generate summary",
            });
          }
        }

        setSummary(finalSummary);
        setLoading(false);
        return;
      }

      //  fallback
      setSummary([
        {
          type: "error",
          title: "No Data",
          content: "No file or summary provided",
        },
      ]);
      setLoading(false);
    };
    generateSummary();
  }, [fileUrl, passedSummary, files]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 ">
      <Card elevation={6}  sx={{  width: "60%", borderRadius: "16px" }} >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h6" fontWeight={700}  sx={{ mb: 2 }}> Medical Report Summary </Typography>
          {/*  Loading */}
          {loading ? (
            <div className="flex items-center gap-3">
              <CircularProgress size={18} />
              <Typography variant="body2">  Generating summary... </Typography>
            </div>
          ) : (
            <div>
              {summary.map((item, index) => (
                <div key={index} style={{ marginBottom: "16px" }}>
                  {/*  Title with icon */}
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    {item.type === "success" ? (
                      <DescriptionIcon sx={{ color: "#2563eb", fontSize: 18 }} />
                    ) : (
                      <ErrorOutlineIcon sx={{ color: "red", fontSize: 18 }} />
                    )}
                    <Typography variant="subtitle2" fontWeight={600}> {item.title} </Typography>
                  </div>

                  {/*  Content */}
                  <Typography variant="body2" sx={{  whiteSpace: "pre-line",  color: "#334155",  mt: 1, }} >  {item.content}  </Typography>
                </div>
              ))}
            </div>
          )}

          {/* Back Button */}
          <Button  variant="contained" startIcon={<ArrowBack />}  onClick={() => window.history.back()}
            sx={{  mt: 2,  borderRadius: "8px", textTransform: "none",  fontWeight: 600, }} >
            Go Back
          </Button>

        </CardContent>
      </Card>
    </div>
  );
}
export default SummaryPage;