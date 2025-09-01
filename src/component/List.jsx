import { useEffect, useState } from "react"
import { Grid, Typography } from "@mui/material"
import Item from "./Item"
import CocktailAPI from "../provider/CocktailAPI"
import LetterNav from "./LetterNav"

const cocktail = new CocktailAPI()

function List() {
    const [cocktailList, setCocktailList] = useState([])
    const [letter, setLetter] = useState('a')

    useEffect(() => {
        cocktail.cocktailListByLetter(letter).then(arr => setCocktailList(arr))
    }, [letter])

    return (
        <>
            <LetterNav setLetter={setLetter} />
            <Grid container spacing={3}>
                { cocktailList.length ?
                cocktailList.map((item, i) => (
                    <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                        <Item item={item} />
                    </Grid>
                )) : 
                <Typography component="h5" variant="h6">
                    There are no some cocktails started with '{letter}'
                </Typography>
            }
            </Grid>
        </>
    )
}

export default List