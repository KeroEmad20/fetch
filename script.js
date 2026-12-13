let products = [];

// fetch
async function getproducts() {
    try {
        let res = await fetch("https://fakestoreapi.com/products");
        let finalRes = await res.json();
        console.log(finalRes);
        products = [...finalRes]
    } catch (err) {
        console.log(err);
    }
}

let productsSection = document.querySelector(".products");
function displayProducts() {
    productsSection.innerHTML = "";

    products.forEach((el, index) => {
        productsSection.innerHTML += `
            <div class="card col-4">
                <img src=${el.image} class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${el.title}</h5>
                    <p class="card-text">${el.price}</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        `;
    })
} 


async function startApp() {
    await getproducts();
    displayProducts();
}
startApp();