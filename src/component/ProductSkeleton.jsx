import { CardContent, Grid, Skeleton } from "@mui/material"

function ProductSkeleton() {
    return (
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 5 }}>    
                <Skeleton variant="rectangular" animation="wave" height={400} width="100%"  />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
                <CardContent>
                    <Skeleton animation="wave" height={35} width="60%" />
                    <Skeleton animation="wave" height={30} width="80%" />
                    <Skeleton animation="wave" height={20} width="40%" />
                    <Skeleton animation="wave" height={200} width="100%" />
                    
                    <Skeleton animation="wave" height={20} width="20%" />
                    <Skeleton animation="wave" height={20} width="20%" />
                    <Skeleton animation="wave" height={20} width="20%" />
                </CardContent>
            </Grid>
        </Grid>
    )
}

export default ProductSkeleton