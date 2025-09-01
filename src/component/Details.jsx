import { useParams } from "react-router"
import CocktailAPI from "../provider/CocktailAPI"
import { useEffect, useState } from "react"
import ProductError from "./ProductError"
import ProductSkeleton from "./ProductSkeleton"
import Product from "./Product"

const cocktail = new CocktailAPI()

function Details() {
    const {id} = useParams()
    const [detail, setDetail] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        cocktail.getCocktailById(id).then(obj => { 
            setDetail(obj)
            setLoading(false)
            setError(false)
        },
        err => {
            setError(true)
            console.log(err)
        }
    )
    }, [])

    return (
        error ? <ProductError /> :
        loading ? <ProductSkeleton /> : 
        <Product {...detail} setLoading={setLoading} />
    )
}

export default Details