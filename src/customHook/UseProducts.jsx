import axios from 'axios'
import { useEffect, useState } from 'react'

const UseProducts = (initialURL) => {

    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    async function fetchProducts() {

        try {

            const res = await axios.get(initialURL)

            setData(res.data)

        } catch (error) {

            console.log(error)

            setError(true)

        } finally {

            setLoading(false)
        }
    }

    useEffect(() => {

        fetchProducts()

    }, [initialURL])

    return { data, loading, error }
}

export default UseProducts