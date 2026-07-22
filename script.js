var sidebare=document.querySelector(".side-bare")
function shownavbare()
{
    sidebare.style.left="0%"
}
function closebare()
{
    sidebare.style.left="-40%"
}

/*head-img*/
fetch("https://fakestoreapi.com/products/category/men's%20clothing")
  .then(res => res.json())
  .then(data => {
    const random = Math.floor(Math.random() * data.length);
    document.getElementById("product").src = data[random].image;
  });

/*boddy-img*/
fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {

    const container = document.getElementById("products");

    data.forEach(product => {

        container.innerHTML += `
        <div class="card">
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>₹${product.price}</p>
            <button class="buy-btn">Buy Now</button>
        </div>
        `;

    });

});