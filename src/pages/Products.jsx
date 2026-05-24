import React from 'react'
import UseProducts from '../customHook/UseProducts'

const Products = () => {

    const { data, loading, error } =
        UseProducts("https://dummyjson.com/products")

    if (loading) return <h2 className="text-center mt-5">Loading...</h2>

    if (error) return <h2 className="text-center mt-5">API Error</h2>

    return (

        <div className="container py-4">

            <h2 className="text-center mb-4 fw-bold">
                Product List
            </h2>

            <div className="row g-4">

                {
                    data?.products?.map((p) => (

                        <div
                            className="col-sm-6 col-md-4 col-lg-3"
                            key={p.id}
                        >

                            <div className="card h-100 shadow-sm border-0 rounded-4">

                                <img
                                    src={p.thumbnail}
                                    alt={p.title}
                                    className="card-img-top p-3"
                                    style={{
                                        height: "220px",
                                        objectFit: "contain"
                                    }}
                                />

                                <div className="card-body d-flex flex-column">

                                    <h5 className="fw-bold">
                                        {p.title}
                                    </h5>

                                    <p
                                        className="text-muted"
                                        style={{
                                            fontSize: "14px",
                                            height: "45px",
                                            overflow: "hidden"
                                        }}
                                    >
                                        {p.description}
                                    </p>

                                    <span className="badge bg-primary mb-2">
                                        {p.category}
                                    </span>

                                    <h4 className="text-success">
                                        ₹{p.price}
                                    </h4>

                                    <p>
                                        Brand:
                                        <strong> {p.brand}</strong>
                                    </p>

                                    <div className="mt-auto d-grid gap-2">

                                        <button className="btn btn-dark rounded-pill">
                                            View Details
                                        </button>

                                        <button className="btn btn-warning rounded-pill">
                                            Add to Cart
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    )
}

export default Products