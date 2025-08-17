alert(`Assalamualikum`)

alert (`Can I take your order`)


alert("Welcome to our Restaurant my Restaurant name is HF restaurent! we are excited to serve you.")


let menu = prompt("Plese check our restaurant's menu: \nPress 1 for Burger. \nPress 2 for Broast \nPress 3 for Pizza \nPress 4 for Biryani \nPress 5 for Icecream")
let price1= "450"
let price2 = "Rs.500"
let price3 = "Rs.350"
let price4 = "Rs.430"
let price5 = "Rs.600"
let price6 =  "Rs.1000"

//burger coding
if (menu==1) {
    alert("You placed Burger... Select your burger type.")
    let choice = prompt("Enter your burger type: \nPress 1 for chicken burger \nPress 2 for Zinger Burger \n Press 3 for beef burger.")
    if (choice==1) {
        alert("Chicken burger placed...Press enter to see your bill")
        alert("Your total bill is "+ price)
    }
     if (choice==2) {
        alert("Zinger burger placed...Press enter to see your bill")
        alert("Yor total bill is "+ price2)
    }
    if (choice==3) {
        alert("Beef burger placed...Press enter to see your bill")
        alert("Yor total bill is "+ price2)
    }
}


//broast coding
if (menu==2) {
    alert("You placed broast... Selct your broast type")
    let choice2 = prompt("Enter your broast type: \nPress 1 for Normal broast \nPress 2 for Arabian broast \nPress 3 for Classic broast")
    if (choice2==1) {
        alert("Normal broast selected...Press enter to see your bill")
        alert("Yor total bill is "+ price3)
    }
     if (choice2==2) {
        alert("Arabian broast selected...Press enter to see your bill")
        alert("Yor total bill is "+ price4)
    }
    if (choice2==3) {
        alert("Classic broast selected...Press enter to see your bill")
        alert("Yor total bill is "+ price4)
}
}

//pizza coding
if (menu==3) {
    alert("You placed Pizza... Select your pizza's type:")
    let choice5 = prompt("Select your pizza type: \nPress 1 for small pizza \nPress 2 for large pizza \nPress 3 for jumbo pizza")
    if (choice5==1) {
        alert("Small pizza selected..")
    }
      if (choice5==2) {
        alert("Large pizza selected..")
    }
      if (choice5==3) {
        alert("Jumbo pizza selected..")
    }
    let choice3 = prompt("Enter your pizza flavour: \nPress 1 for vegeterian pizza \nPress 2 for tikka pizza \nPress 3 for chicken fajita pizza \n Press 4 for exotic pizza")
     if (choice3==1 && choice5==1) {
        alert("Vegeterian pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price1)
    }
    if (choice3==1 && choice5==2) {
        alert("Vegeterian pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price5)
    }
    if (choice3==1 && choice5==3) {
        alert("Vegeterian pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price6)
    }
    //pizza 2 starts
     if (choice3==2 && choice5==1) {
        alert("Tikka pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price1)
    }
      if (choice3==2 && choice5==2) {
        alert("Tikka pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price5)
    }
      if (choice3==2 && choice5==3) {
        alert("Tikka pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price6)
    }
    //pizza 3 starts
    if (choice3==3 && choice5==1) {
        alert("Chicken Fajita pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price1)
}
 if (choice3==3 && choice5==2) {
        alert("Chicken Fajita pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price5)
 }
  if (choice3==3 && choice5==3) {
        alert("Chicken Fajita pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price6)
  }      
//pizza 4 starts
if (choice3==4 && choice5==1) {
        alert("Exotic pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price1)
}
if (choice3==4 && choice5==2) {
        alert("Exotic pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price5)
}
if (choice3==4 && choice5==3) {
        alert("Exotic pizza selected...Press enter to see your bill")
        alert("Yor total bill is "+ price6)
}
}

//biryani coding
let price7 = "Rs.300"
let price8 = "Rs.420"
if (menu==4) {
    alert("You placed Biryani...Select your biryani type:")
    let quantity = prompt("Select your biryani size.. \nPress 1 for single plate. \nPress 2 for double plate")
    if (quantity==1) {
        alert("You selected single plate.")
     }
     if (quantity==2) {
        alert("You selected double plate.")
     }
   let biryani = prompt ("Select your biryani type: \nPress 1 for Normal biryani \nPress 2 for chicken biryani \n Press 3 for Potato biryani.")
   if (biryani==1 && quantity==1) {
    alert("You selected Normal biryani...Press enter to see your bill.")
    alert("Your total bill is " + price7)
   }
     if (biryani==1 && quantity==2) {
    alert("You selected Normal biryani...Press enter to see your bill.")
    alert("Your total bill is " + price8)
   }
    if (biryani==2 && quantity==1) {
    alert("You selected Chicken biryani...Press enter to see your bill.")
    alert("Your total bill is " + price7)
   }
     if (biryani==2 && quantity==2) {
    alert("You selected Chicken biryani...Press enter to see your bill.")
    alert("Your total bill is " + price8)
   }
    if (biryani==3 && quantity==1) {
    alert("You selected Potato biryani...Press enter to see your bill.")
    alert("Your total bill is " + price7)
   }
     if (biryani==3 && quantity==2) {
    alert("You selected Potato biryani...Press enter to see your bill.")
    alert("Your total bill is " + price8)
   }
}

//ice-cream coding
let price9 = "Rs.90"
let price10 = "Rs.160"
let price11 = "Rs.400"
if (menu==5) {
    alert("You have selected ice-cream... PLease select your ice-cream quantity:")
    let size = prompt("Please select your ice-cream quantity: \nPress 1 for single scoop \nPress 2 for double scoops \nPress 3 for ice-cream tub")
    if (size==1) {
        alert("You have selected single scoop...Now select your ice-cream flavour")
    }
    if (size==2) {
        alert("You have selected double scoop...Now select your ice-cream flavour")
    }
    if (size==1) {
        alert("You have selected ice-cream's tub...Now select your ice-cream flavour")
    }
    let flavour = prompt("Please select you ice-cream flavours: \nPress 1 for strawberry flavour \nPress 2 for chocolate flavour \nPress 3 for mango flavour \nPress 4 for pistachio flavour \nPress 5 for Kulfa flavour.")
    if (flavour==1 && size==1) {
        alert("You have selected strawberry flavour... Press enter to see your bill")
        alert("Your total bill is " + price9)
    }
     if (flavour==1 && size==2) {
        alert("You have selected strawberry flavour... Press enter to see your bill")
        alert("Your total bill is " + price10)
    }
     if (flavour==1 && size==3) {
        alert("You have selected strawberry flavour... Press enter to see your bill")
        alert("Your total bill is " + price11)
    }
    if (flavour==2 && size==1) {
        alert("You have selected chocolate flavour... Press enter to see your bill")
        alert("Your total bill is " + price9)
    }
     if (flavour==2 && size==2) {
        alert("You have selected chocolate flavour... Press enter to see your bill")
        alert("Your total bill is " + price10)
    }
     if (flavour==2 && size==3) {
        alert("You have selected chocolate flavour flavour... Press enter to see your bill")
        alert("Your total bill is " + price11)
    }
    if (flavour==4 && size==1) {
        alert("You have selected pistachio flavour... Press enter to see your bill")
        alert("Your total bill is " + price9)
    }
     if (flavour==4 && size==2) {
        alert("You have selected pistachio flavour... Press enter to see your bill")
        alert("Your total bill is " + price10)
    }
     if (flavour==4 && size==3) {
        alert("You have selected pistachio flavour... Press enter to see your bill")
        alert("Your total bill is " + price11)
    }
    if (flavour==5 && size==1) {
        alert("You have selected Kulfa flavour... Press enter to see your bill")
        alert("Your total bill is " + price9)
    }
     if (flavour==5 && size==2) {
        alert("You have selected Kulfa flavour... Press enter to see your bill")
        alert("Your total bill is " + price10)
    }
     if (flavour==5 && size==3) {
        alert("You have selected Kulfa flavour... Press enter to see your bill")
        alert("Your total bill is " + price11)
    }
}
alert("Thank for visiting our restaurant's website...")


    

