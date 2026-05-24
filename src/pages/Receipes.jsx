import React from 'react'
import UseProducts from '../customHook/UseProducts'

const Recipes = () => {

    const { data, loading, error } =
        UseProducts("https://dummyjson.com/recipes")

    if (loading) return <h2 className="text-center mt-5">Loading...</h2>

    if (error) return <h2 className="text-center mt-5">API Error</h2>

    return (

        <div className="container py-4">

            <h2 className="text-center mb-4 fw-bold">
                Recipes
            </h2>

            <div className="row g-4">

                {
                    data?.recipes?.map((recipe) => (

                        <div
                            className="col-md-4"
                            key={recipe.id}
                        >

                            <div className="card h-100 shadow">

                                <img
                                    src={recipe.image}
                                    alt={recipe.name}
                                    className="card-img-top"
                                    style={{
                                        height: "250px",
                                        objectFit: "cover"
                                    }}
                                />

                                <div className="card-body">

                                    <h5>{recipe.name}</h5>

                                    <p>
                                        Cuisine:
                                        <strong> {recipe.cuisine}</strong>
                                    </p>

                                    <p>
                                        Rating:
                                        <strong> {recipe.rating}</strong>
                                    </p>

                                    <button className="btn btn-primary w-100">
                                        View Recipe
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    )
}

export default Recipes