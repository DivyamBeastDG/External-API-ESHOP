const loadAPI = () =>{
    fetch('https://fakestoreapi.com/products')
    .then( (res)=>res.json() )
    .then((data)=>getProducts(data))
}

const displayProducts = (product) => {
    return `
        <div class="product">
            <img src="${product.image}" alt="">
            <h2>Title:${product.title}</h2>
            <h2>Price: ${product.price}</h2>
            <h3>Rating: ${product.rating.rate}</h3>
            <h3>Reviewed by${product.rating.count}</h3>
        </div>
    `
}


const getProducts = (products) =>{
    const displayUI = products.map((product) => displayProducts(product))
    const container = document.getElementById('products')
    container.innerHTML = displayUI.join(" ")
} 
loadAPI()