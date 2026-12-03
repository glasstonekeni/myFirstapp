import { Component, EventEmitter, Output } from '@angular/core';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../service/cart.service'

@Component({
  imports: [MatButtonToggleModule],
  selector: 'app-viewrestaurant',
  styleUrl: './viewrestaurant.scss',
  templateUrl: './viewrestaurant.html',
})
export class Viewrestaurant {
   resturantname = '';
  ratings = '';
  location = '';
  opensat = '';
  logo :any;
  Categories:any=[];
  recommand:any=[];
  foodtype:any=[];
  addCart:any=[];

    @Output() messageSent = new EventEmitter<number>();

  constructor(private route: ActivatedRoute, private cartservice:CartService) {}

  ngOnInit() {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id === 1) {
      this.resturantname = 'Aachi Biryani House';
      this.ratings = "4.5 (1.2k+ ratings) - 30-35 mins - 2.5 km";
      this.location ="Main Road, Nagercoil, Tamil Nadu";
      this.opensat="Open now - 9:00AM - 10:00PM";
      this.logo="biriyanii.jpg";
      this.Categories=[
        {
          catname:"vegbriyani",
          foodimage:"biriyani.png"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
      ]
      this.recommand=[
    {
      id:1,
      image:"1.png",
      cardtitle:"Chicken Biryani",
      delivery:"Aromatic basmati rice cooked with tender chicken and spices",
      min:"₹199"
    },
      {
        id:2,
      image:"2.png",
      cardtitle:"Mutton Biryani",
      delivery:"Rich and flavorful mutton biryani with traditional spices",
      min:"₹249"
    },
      {
        id:3,
      image:"3.png",
      cardtitle:"Chicken 65",
      delivery:"Crispy fried chicken with special spices",
      min:"₹179"
    },
          {
            id:4,
      image:"4.png",
      cardtitle:"Paneer Butter Masala",
      delivery:"Creamy and rich paneer curry with butter and cashew gravy",
      min:"₹189"
    },
  ]
  this.foodtype=[
    {
      imagee:"1.png",
      biriyaniname:"Chicken Biriyani",
      caption:"Aromatic basmati rice with tender chicken pieces and special spices.",
      price:"₹199"
    },
    {
      imagee:"1.png",
      biriyaniname:"Mutton Biryani",
      caption:"Rice and flavorful mutton biryani cooked with traditional spices.",
      price:"₹249"
    },
    {
      imagee:"1.png",
      biriyaniname:"Egg Biryani",
      caption:"Delicious egg biryani with aromatic rice and spices",
      price:"₹149"
    },
    {
      imagee:"1.png",
      biriyaniname:"Chicken Tikka Biryani",
      caption:"Grilled chicken tikka with flavored biryani rice.",
      price:"₹229"
    }
  ]
    }
    else if (id === 2) {
      this.resturantname = 'Pizza Palace';
      this.ratings = "4.2 (1k+ ratings) - 20-25 mins - 1.1 km";
      this.location ="Anna salai, parvathipuram, Tamil Nadu";
      this.opensat="Open now - 10:00AM - 11:00PM";
            this.logo="pizzalogo.jpg";
            this.Categories=[
        {
          catname:"vegbriyani",
          foodimage:"biriyani.png"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
      ]
      this.recommand=[
    {
      id:1,
      image:"1.png",
      cardtitle:"Chicken Biryani",
      delivery:"Aromatic basmati rice cooked with tender chicken and spices",
      min:"₹199"
    },
      {
        id:2,
      image:"2.png",
      cardtitle:"Mutton Biryani",
      delivery:"Rich and flavorful mutton biryani with traditional spices",
      min:"₹249"
    },
      {
        id:3,
      image:"3.png",
      cardtitle:"Chicken 65",
      delivery:"Crispy fried chicken with special spices",
      min:"₹179"
    },
          {
            id:4,
      image:"4.png",
      cardtitle:"Paneer Butter Masala",
      delivery:"Creamy and rich paneer curry with butter and cashew gravy",
      min:"₹189"
    },
  ]
  this.foodtype=[
    {
      imagee:"1.png",
      biriyaniname:"Chicken Biriyani",
      caption:"Aromatic basmati rice with tender chicken pieces and special spices.",
      price:"₹199"
    },
    {
      imagee:"1.png",
      biriyaniname:"Mutton Biryani",
      caption:"Rice and flavorful mutton biryani cooked with traditional spices.",
      price:"₹249"
    },
    {
      imagee:"1.png",
      biriyaniname:"Egg Biryani",
      caption:"Delicious egg biryani with aromatic rice and spices",
      price:"₹149"
    },
    {
      imagee:"1.png",
      biriyaniname:"Chicken Tikka Biryani",
      caption:"Grilled chicken tikka with flavored biryani rice.",
      price:"₹229"
    }
  ]
    }
    else if (id === 3) {
      this.resturantname = 'Ariya Bhavan';
      this.ratings = "3.9 (990+ ratings) - 30-40 mins - 2.8 km";
      this.location ="Near JJ.cafe, Nagercoil, Tamil Nadu";
      this.opensat="Open now - 10:00AM - 11:00PM";
            this.logo="ariyalogo.jpg";
            this.Categories=[
        {
          catname:"vegbriyani",
          foodimage:"biriyani.png"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
      ]
      this.recommand=[
    {
      id:1,
      image:"1.png",
      cardtitle:"Chicken Biryani",
      delivery:"Aromatic basmati rice cooked with tender chicken and spices",
      min:"₹199"
    },
      {
        id:2,
      image:"2.png",
      cardtitle:"Mutton Biryani",
      delivery:"Rich and flavorful mutton biryani with traditional spices",
      min:"₹249"
    },
      {
        id:3,
      image:"3.png",
      cardtitle:"Chicken 65",
      delivery:"Crispy fried chicken with special spices",
      min:"₹179"
    },
          {
            id:4,
      image:"4.png",
      cardtitle:"Paneer Butter Masala",
      delivery:"Creamy and rich paneer curry with butter and cashew gravy",
      min:"₹189"
    },
  ]
  this.foodtype=[
    {
      imagee:"1.png",
      biriyaniname:"Chicken Biriyani",
      caption:"Aromatic basmati rice with tender chicken pieces and special spices.",
      price:"₹199"
    },
    {
      imagee:"1.png",
      biriyaniname:"Mutton Biryani",
      caption:"Rice and flavorful mutton biryani cooked with traditional spices.",
      price:"₹249"
    },
    {
      imagee:"1.png",
      biriyaniname:"Egg Biryani",
      caption:"Delicious egg biryani with aromatic rice and spices",
      price:"₹149"
    },
    {
      imagee:"1.png",
      biriyaniname:"Chicken Tikka Biryani",
      caption:"Grilled chicken tikka with flavored biryani rice.",
      price:"₹229"
    }
  ]

    }
    else if (id === 4) {
      this.resturantname = 'Burger King';
      this.ratings = "4.6 (1.8k+ ratings) - 20-25 mins - 0.5 km";
      this.location ="Opp. to bus stand, Mondaymarket, Tamil Nadu";
      this.opensat="Open now - 11:00AM - 12:00PM";
            this.logo="kinglogo.jpg";
            this.Categories=[
        {
          catname:"vegbriyani",
          foodimage:"biriyani.png"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
      ]
      this.recommand=[
    {
      id:1,
      image:"1.png",
      cardtitle:"Chicken Biryani",
      delivery:"Aromatic basmati rice cooked with tender chicken and spices",
      min:"₹199"
    },
      {
        id:2,
      image:"2.png",
      cardtitle:"Mutton Biryani",
      delivery:"Rich and flavorful mutton biryani with traditional spices",
      min:"₹249"
    },
      {
        id:3,
      image:"3.png",
      cardtitle:"Chicken 65",
      delivery:"Crispy fried chicken with special spices",
      min:"₹179"
    },
          {
            id:4,
      image:"4.png",
      cardtitle:"Paneer Butter Masala",
      delivery:"Creamy and rich paneer curry with butter and cashew gravy",
      min:"₹189"
    },
  ]
  this.foodtype=[
    {
      imagee:"1.png",
      biriyaniname:"Chicken Biriyani",
      caption:"Aromatic basmati rice with tender chicken pieces and special spices.",
      price:"₹199"
    },
    {
      imagee:"1.png",
      biriyaniname:"Mutton Biryani",
      caption:"Rice and flavorful mutton biryani cooked with traditional spices.",
      price:"₹249"
    },
    {
      imagee:"1.png",
      biriyaniname:"Egg Biryani",
      caption:"Delicious egg biryani with aromatic rice and spices",
      price:"₹149"
    },
    {
      imagee:"1.png",
      biriyaniname:"Chicken Tikka Biryani",
      caption:"Grilled chicken tikka with flavored biryani rice.",
      price:"₹229"
    }
  ]

    }
    else if (id === 5) {
      this.resturantname = 'Sea Foods';
      this.ratings = "3.5 (1.1k+ ratings) - 30-35 mins - 3.5 km";
      this.location ="Bumi Nagar, nagercoil, Tamil Nadu";
      this.opensat="Open now - 9:00AM - 10:00PM";
            this.logo="seafoodlogo.jpg";
            this.Categories=[
        {
          catname:"vegbriyani",
          foodimage:"biriyani.png"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
        {
          catname:"vegbriyani"
        },
         {
          catname:"chickenbriyani"
        },
      ]
      this.recommand=[
    {
      id:1,
      image:"1.png",
      cardtitle:"Chicken Biryani",
      delivery:"Aromatic basmati rice cooked with tender chicken and spices",
      min:"₹199"
    },
      {
        id:2,
      image:"2.png",
      cardtitle:"Mutton Biryani",
      delivery:"Rich and flavorful mutton biryani with traditional spices",
      min:"₹249"
    },
      {
        id:3,
      image:"3.png",
      cardtitle:"Chicken 65",
      delivery:"Crispy fried chicken with special spices",
      min:"₹179"
    },
          {
            id:4,
      image:"4.png",
      cardtitle:"Paneer Butter Masala",
      delivery:"Creamy and rich paneer curry with butter and cashew gravy",
      min:"₹189"
    },
  ]
  this.foodtype=[
    {
      imagee:"1.png",
      biriyaniname:"Chicken Biriyani",
      caption:"Aromatic basmati rice with tender chicken pieces and special spices.",
      price:"₹199"
    },
    {
      imagee:"1.png",
      biriyaniname:"Mutton Biryani",
      caption:"Rice and flavorful mutton biryani cooked with traditional spices.",
      price:"₹249"
    },
    {
      imagee:"1.png",
      biriyaniname:"Egg Biryani",
      caption:"Delicious egg biryani with aromatic rice and spices",
      price:"₹149"
    },
    {
      imagee:"1.png",
      biriyaniname:"Chicken Tikka Biryani",
      caption:"Grilled chicken tikka with flavored biryani rice.",
      price:"₹229"
    }
  ]

    }
  }
  

  card=[
    {
      orderedfood:"biriyani",
      cartimage:"cartbiriyani.jpg"
    },
    {
      orderedfood:"biriyani",
      cartimage:"chicken.jpg"
    },
    {
      orderedfood:"biriyani",
      cartimage:"paneer.jpg"
    },
    
  ]

  type=[
    {
      imagee:"1.png",
      biriyaniname:"Chicken Biriyani",
      caption:"Aromatic basmati rice with tender chicken pieces and special spices.",
      price:"₹199"
    },
    {
      imagee:"1.png",
      biriyaniname:"Mutton Biryani",
      caption:"Rice and flavorful mutton biryani cooked with traditional spices.",
      price:"₹249"
    },
    {
      imagee:"1.png",
      biriyaniname:"Egg Biryani",
      caption:"Delicious egg biryani with aromatic rice and spices",
      price:"₹149"
    },
    {
      imagee:"1.png",
      biriyaniname:"Chicken Tikka Biryani",
      caption:"Grilled chicken tikka with flavored biryani rice.",
      price:"₹229"
    }
  ]

  
addcart(id: number) {
  if(this.addCart.some((x: any) => x.id === id)){
    const data = this.recommand.find((x: any) => x.id === id);
    data.count += 1;
  }else{
  const data = this.recommand.find((x: any) => x.id === id);
    data.count = 1;
 this.cartservice.addcart(id);
 this.addCart.push(data);
 
  }

}
dlt(id:number){
  const data = this.recommand.find((x: any) => x.id === id);
  data.count -= 1;
}

clearcart() {
  this.addCart = [];
}
trash(id:number){
  const main= this.addCart.findIndex((x: any) => x.id === id);
  this.addCart.splice(main,1)
}

fav(id: number) {
  
  const data = this.recommand.find((x: any) => x.id === id);

  if (data) {
        console.log("data sended : ",data);

    this.cartservice.addFav(data);
  }
}
}

