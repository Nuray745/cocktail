import { Box, Typography } from "@mui/material";

function Footer() {
    return (
        <Box sx={{p: 2,  background: 'red'}} component="footer">
            <Typography color="white" align="center">
                Copyright &copy; {new Date().getFullYear()}
            </Typography>
        </Box>
    )
}

export default Footer