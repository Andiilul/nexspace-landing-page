import { LayoutContainer, LayoutWrapper } from "@component/layouts/commonLayout"
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';


const Download = () => {
  return (
    <LayoutWrapper>
      <LayoutContainer>
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}>
          <Button><Download /> Download Now</Button>
        </Box>
      </LayoutContainer>
    </LayoutWrapper>
  )
}

export default Download