import { Button, CardContent, CardMedia, Grid, List, ListItem, ListItemIcon, ListItemText, Typography } from "@mui/material"
import BubbleChartIcon from '@mui/icons-material/BubbleChart'
import { LazyLoadImage } from "react-lazy-load-image-component"
import { useNavigate } from "react-router"

function Product({id, name, cath, alco, glass, desc, img, ingr, measure, setRefresh, setLoading}) {
    const navigate = useNavigate()
    return (
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 5 }}>    
                <LazyLoadImage src={img} alt={name} width="100%" effect="blur" wrapperProps={{ style: {transitionDelay: "1s"}}} />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">{name}</Typography>
                    <Typography gutterBottom variant="h6" component="div">{cath} ({alco})</Typography>
                    <Typography gutterBottom variant="div" component="div">{glass}</Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>{desc}</Typography>
                    <List>
                        {ingr?.map((ing, i) => <ListItem key={i}>
                            <ListItemIcon>
                                <BubbleChartIcon />
                            </ListItemIcon>
                            <ListItemText  >
                                {ing} ({measure[i]})
                            </ListItemText>
                        </ListItem>
                        )}
                    </List>
                    <Typography align="end">
                        {
                            setRefresh ? 
                                <Button onClick={() => {
                                    setLoading(true)
                                    setRefresh(Math.random()) }} variant="outlined" color="error">Refresh</Button> :
                                <Button onClick={() => navigate('/')}
                                    variant="outlined" color="error">Back</Button>
                        }
                    </Typography>
                </CardContent>
            </Grid>
        </Grid>
    )
}

export default Product