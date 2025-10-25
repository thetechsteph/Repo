let products = document.querySelectorAll('.product');
let addBtns = document.querySelectorAll('.add-cart');
let cart = document.getElementById('cart');
let cartArray = [];
let cartSummary = document.getElementById('cart-summary');
let totalI = document.getElementById('total-items')
let totalP = document.getElementById('total-price')

const calculateTotal = () => {
  let totalItems = cartArray.length;
  
  let totalPrice = cartArray.reduce((sum, item) =>{ 
    let cleanPrice = item.price.replace(/[₦,]/g , '');
    return sum + Number(cleanPrice)
  }, 0)

  totalI.textContent = (totalItems)
 totalP.textContent ='₦' + totalPrice.toLocaleString()
  
}

const savedCart = localStorage.getItem('cart');

if(savedCart){
  cartArray = JSON.parse(savedCart);
  calculateTotal()
  cartArray.forEach(item => {
    
    let cartProduct =  document.createElement('article');
    let removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove'
    removeBtn.classList.add('remove')
    removeBtn.addEventListener('click',  () => {
      cartProduct.remove()

      cartArray = cartArray.filter(i => i.name !== item.name)
      localStorage.setItem('cart', JSON.stringify(cartArray))
          calculateTotal()
    })
    cartProduct.textContent = item.name + ' - ' + item.price;
    cart.appendChild(cartProduct)
    cartProduct.appendChild(removeBtn)
  })
}


addBtns.forEach((btn)=> {
  btn.addEventListener('click', () => {

    let id = btn.getAttribute('id')
    let cartProduct =  document.createElement('article');
    
    
    let productList = {
  name: products[id].querySelector('h3').textContent,
  price: products[id].querySelector('p').textContent
} 
    
        if (cartArray.some(i => i.name === productList.name)) {
  alert('Item already in cart!');
} else{
  
  
  cartProduct.textContent = productList.name + ' - ' + productList.price;
  cartArray.push(productList)
  cart.appendChild(cartProduct);
  localStorage.setItem('cart', JSON.stringify(cartArray));
    calculateTotal()

}

    
    
  
  let removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.classList.add('remove')
    removeBtn.addEventListener('click',  () => {
      cartProduct.remove()
      
      cartArray = cartArray.filter(i => i.name !== productList.name)
      localStorage.setItem('cart', JSON.stringify(cartArray))
      calculateTotal()
    })
    
  cartProduct.appendChild(removeBtn)
  
  
  })
  
  
})


