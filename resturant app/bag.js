  let container = document.getElementById("container");

  let bagitem = JSON.parse(localStorage.getItem("bag")) || [];
  
   let total=0


  let heading = document.createElement("h2");
  heading.setAttribute("class","heading")
  heading.innerText = "Bill";
  
  let headingdiv=document.createElement("div")
  headingdiv.setAttribute("class","headiv")

  let lefthead=document.createElement("div")
  lefthead.setAttribute("class","lefthead")
  lefthead.innerText="Item Name"

  let righthead=document.createElement("div")
  righthead.setAttribute("class","righthead")
  headingdiv.append(lefthead,righthead)
  righthead.innerText="Price"

  let itemdiv=document.createElement("div")
  itemdiv.setAttribute("class","itemdiv")
 
  bagitem.forEach(function(el){
    
  let namediv=document.createElement("div")
  namediv.setAttribute("class","namediv")
  namediv.innerText=el.name

  let pricediv=document.createElement("div")
  pricediv.setAttribute("class","pricediv")
  pricediv.innerText=el.price

  total += +(el.price)

  itemdiv.append(namediv,pricediv)
  })

    let totalLabel = document.createElement("div");
totalLabel.setAttribute("class", "namediv");
totalLabel.innerText = "Total";

let totalValue = document.createElement("div");
totalValue.setAttribute("class", "pricediv");
totalValue.innerText = total;

  itemdiv.append(totalLabel,totalValue)
  container.append(heading,itemdiv,headingdiv)


  // localStorage.clear()

