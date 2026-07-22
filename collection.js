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

var product=document.getElementById("product-container")
var search=document.getElementById("search")
var productlist=document.querySelectorAll("card")

search.addEventListener("onkeyup",function(){
    var enteredvalue=event.target.value.toUpperCase()

    for(count=0;count<productlist.length;count=count+1)
    {
        var productname=productlist[count].querySelector("h3").textContent
        if(productname.toUpperCase().indexOf(enteredvalue)<0)
        {
            productlist[count].style.display="none"
        }
        else{
            productlist[count].style.display="block"
        }
    }
})
