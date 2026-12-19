import { LayoutContainer, LayoutWrapper } from "@component/layouts/commonLayout"
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { ArrowOutward, Download } from "@mui/icons-material";
import { Typography } from "@mui/material";


const DownloadSection = () => {
  return (
    <LayoutWrapper sx={{
      backgroundColor: "background.paper"
    }}>
      <LayoutContainer>
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          width: "100%",
          alignItems: "center",
          justifyContent: "Center",
          // backgroundColor: "red"
        }}>
          <Box component={"img"}
            src="/logo/Logo%20Icon%20+%20BG.png"
            draggable={false}
            sx={{
              width: "64px",
              height: "64px",
              userSelect: "none",
            }}>
          </Box>
          <Typography variant="h3">
            Download < Typography variant="h3" component={"span"} sx={{
              letterSpacing: "-4px"
            }}
              color="primary"
            >
              NexSpace.
            </Typography>
          </Typography>
          <Box>
            <Button startIcon={<Download />} variant="contained" size="large" sx={{
            }}>Download Now</Button>
          </Box>
          <Typography variant="caption" color="textSecondary">Windows 64-Bit</Typography>
          <Button href="/releases">
            <Typography variant="caption">
              Release Notes <ArrowOutward fontSize="inherit" />
            </Typography>
          </Button>
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  )
}

export default DownloadSection
