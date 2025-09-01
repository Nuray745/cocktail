import { Outlet } from "react-router"
import Footer from "./Footer"
import Header from "./Header"
import { Box, Container } from "@mui/material"

function App() {
  return (
    <>
      <Header />
      <Box component="main" sx={{py: 5}}>
        <Container>
          <Outlet />
        </Container>
      </Box>
      <Footer />
    </>
  )
}

export default App
