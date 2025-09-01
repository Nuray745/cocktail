import { useEffect, useState } from "react"
import CocktailAPI from "../provider/CocktailAPI"
import Product from "./Product"
import ProductError from "./ProductError"
import ProductSkeleton from "./ProductSkeleton"

const cocktail = new CocktailAPI()

function Random() {
    const [random, setRandom] = useState({})
    const [refresh, setRefresh] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        cocktail.randomCocktail().then(obj => {
            setRandom(obj)
            setLoading(false)
            setError(false)
        },
        err => setError(true))
    }, [refresh])

    return (
        error ? <ProductError /> :
        loading ? <ProductSkeleton /> : 
        <Product {...random} setRefresh={setRefresh} setLoading={setLoading} />
    )
}

export default Random