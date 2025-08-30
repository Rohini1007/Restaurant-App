  let container = document.getElementById("container")

    let bag = JSON.parse(localStorage.getItem("bag")) || []

  let menu = [
    { name: "Paneer Tikka", 
      price: 180,
      img: "https://i.pinimg.com/736x/5f/d4/32/5fd4328d6e3d5ad1b01b2c5d132d27e7.jpg" 
    },
    { name: "Veg Manchurian", 
      price: 160,
       img:"https://i.pinimg.com/736x/c9/c7/ba/c9c7ba331f1d8fcec9d1e0e7e226b5a8.jpg" },
    { name: "Butter Chicken",
       price: 250,
      img:"https://i.pinimg.com/1200x/18/e2/3e/18e23ebd4e6150549880665c52b8d80a.jpg" },
    { name: "Chicken Biryani",
       price: 240,
      img:"https://i.pinimg.com/1200x/6a/cc/f3/6accf3cefbe7f9779d151e3696018990.jpg" },
    { name: "Masala Dosa", 
      price: 110,
      img:"https://i.pinimg.com/1200x/61/23/74/612374b37b28b6790d6fbcb2ab5e8f82.jpg" },
    { name: "Mango Shake", 
      price: 70,
      img:"https://i.pinimg.com/736x/00/66/48/00664822dc2d99eef37a7fe3cfc4fd22.jpg"
     },
    { name: "Gulab Jamun", 
      price: 50,
      img:"https://i.pinimg.com/736x/3a/be/47/3abe47631a81db307696c968b1b0b3be.jpg" }
  ];

    
  menu.forEach(function(el){

    let card=document.createElement("div")
    card.setAttribute("class","card")
    
    let name=document.createElement("h3")
    name.setAttribute("class","name")
    name.innerText=el.name
    
    let image=document.createElement("img")
    image.setAttribute("class","prodimage")
    image.src=el.img

    let price=document.createElement("h4")
    price.setAttribute("class","price")
    price.innerText=`Price- ₹${el.price}`

    let btn=document.createElement("button")
    btn.setAttribute("class","btn")
    btn.innerText="Add To Cart"

  btn.addEventListener("click",function(){
    bag.push(el)
    localStorage.setItem("bag",JSON.stringify(bag))
  })

    card.append(image,name,price,btn)
    container.append(card)


  })

  // let itemsdiv = document.createElement("div")
  // itemsdiv.setAttribute("class","itemdiv")

  // menu.forEach(function (item) {
  //   // let itemdiv = document.createElement("div")
  //   // itemdiv.innerText = `${item.name} - ₹${item.price}`
    
  //   // let singlediv=document.createElement("div")
  //   // singlediv.setAttribute("class","singlediv")

  //   // let btn=document.createElement("input")
  //   // btn.setAttribute("type","checkbox")
  //   // btn.setAttribute("class","btn")

  // btn.addEventListener("click", function () {
  //         bag.push(item);
  //         localStorage.setItem("bag", JSON.stringify(bag))
  //       });
  //   itemsdiv.append(itemdiv,btn ,singlediv)

  // });


  // container.append(itemsdiv)
