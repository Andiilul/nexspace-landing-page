import Hero from "@sections/1.Hero";


import './App.css'
import ProductShowcase from "@sections/2.ProductShowcase";
import ProductIntroduction from "@sections/3.ProductIntroduction";
import ProjectManagement from "@sections/4.ProjectManagement";
import DeveloperWorkspace from "@sections/5.DeveloperWorkspace";
import InteractiveCanvas from "@sections/6.InteractiveCanvas";
import Personalization from "@sections/7.Personalization";
import OfflineFirstPrivacy from "@sections/8.OfflineFirstPrivacy";
import Download from "@sections/9.Download";
import { Stack } from "@mui/material";

function App() {

  return (
    <>
      <Stack direction="column" spacing={0} sx={{ width: '100%', bgcolor: '#ffffff' }}>
        <Hero />
        <ProductShowcase />
        <ProductIntroduction />
        <ProjectManagement />
        <DeveloperWorkspace />
        <InteractiveCanvas />
        <Personalization />
        <OfflineFirstPrivacy />
        <Download />
      </Stack>
    </>
  )
}

export default App
