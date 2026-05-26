function ProductCard({ product }) {

    return (

        <div className="card p-3 shadow">

            <h4>{product.productName}</h4>

            <h5>₹ {product.price}</h5>

            <p>{product.description}</p>

        </div>

    );
}

export default ProductCard;