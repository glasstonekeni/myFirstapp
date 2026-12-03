import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule],
  selector: 'app-biryanitypes',
  styleUrl: './biryanitypes.scss',
  templateUrl: './biryanitypes.html',
})
export class Biryanitypes {
  dishname: string = '';
about: string = '';
  alltype: string = '';
  typeone: string = '';
  typetwo: string = '';
  typethree: string = '';
  typefour: string = '';
  typefive: string = '';

  product: any[] = [];
  constructor(private route: ActivatedRoute) {}
  ngOnInit() {

  const name =this.route.snapshot.paramMap.get('name');

    if(name === 'biriyani') {
      this.dishname='Biriyani';
      this.about='A perfect blend of Aromatic rice and flavorful spices';
      this.alltype = 'All Biryani';
      this.typeone = "Chicken biriyani";
      this.typetwo ="Mutton biriyani";
      this.typethree="Veg biriyani";
      this.typefour="Fish biriyani";
      this.typefive='Special biriyani'
      this.product = [
    {
      image: "21.png",
      cardtitle: "Chicken Biryani",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "22.png",
      cardtitle: "Mutton Biryani",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "23.png",
      cardtitle: "Hyderabadi Biryani",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "21.png",
      cardtitle: "Chicken Biryani",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "22.png",
      cardtitle: "Mutton Biryani",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "23.png",
      cardtitle: "Hyderabadi Biryani",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "23.png",
      cardtitle: "Hyderabadi Biryani",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "23.png",
      cardtitle: "Hyderabadi Biryani",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
    else if(name === 'South Indian'){
      this.dishname='South Indian';
      this.about='Traditional taste, served with love.';
      this.alltype = 'All South Indian';
      this.typeone = "Idli";
      this.typetwo ="Dosa";
      this.typethree="Vada";
      this.typefour="Uttapam";
      this.typefive="Pongal";
      this.product = [
    {
      image: "3.png",
      cardtitle: "Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "3.png",
      cardtitle: "Masal Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "3.png",
      cardtitle: "Hyderabadi Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "3.png",
      cardtitle: "Special Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "3.png",
      cardtitle: "Vada",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "3.png",
      cardtitle: "Pongal",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "3.png",
      cardtitle: "Curd rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "3.png",
      cardtitle: "Lemon Rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
    else if(name === 'Chinese'){
      this.dishname='Chinese';
      this.about='A delicious blend of taste and traditional.';
      this.alltype = 'All Chinese';
      this.typeone = "Fried rice";
      this.typetwo ="Noodles";
      this.typethree="Spring rolls";
      this.typefour="Chilli chicken";
      this.typefive="Others";
      this.product = [
    {
      image: "noodles.jpeg",
      cardtitle: "Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Masal Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Hyderabadi Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Special Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Vada",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Pongal",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Curd rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "noodles.jpeg",
      cardtitle: "Lemon Rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
    else if(name === 'cake'){
      this.dishname='Cake';
      this.about='A delicious blend of taste and traditional.';
      this.alltype = 'All cake';
      this.typeone = "Idli";
      this.typetwo ="Dosa";
      this.typethree="Vada";
      this.typefour="Uttapam";
      this.typefive="Pongal";
      this.product = [
    {
      image: "cake.png",
      cardtitle: "Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Masal Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Hyderabadi Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Special Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Vada",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Pongal",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Curd rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Lemon Rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
    else if(name === 'Sea Foods'){
      this.dishname='Sea Foods';
      this.about='A delicious blend of taste and traditional.';
      this.alltype = 'All cake';
      this.typeone = "Idli";
      this.typetwo ="Dosa";
      this.typethree="Vada";
      this.typefour="Uttapam";
      this.typefive="Pongal";
      this.product = [
    {
      image: "cake.png",
      cardtitle: "Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Masal Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Hyderabadi Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Special Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Vada",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Pongal",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Curd rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Lemon Rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
    else if(name === 'Pizza'){
      this.dishname='Pizza';
      this.about='A delicious blend of taste and traditional.';
      this.alltype = 'All cake';
      this.typeone = "Idli";
      this.typetwo ="Dosa";
      this.typethree="Vada";
      this.typefour="Uttapam";
      this.typefive="Pongal";
      this.product = [
    {
      image: "cake.png",
      cardtitle: "Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Masal Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Hyderabadi Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Special Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Vada",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Pongal",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Curd rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Lemon Rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
    else if(name === 'Desert'){
      this.dishname='Desert';
      this.about='A delicious blend of taste and traditional.';
      this.alltype = 'All cake';
      this.typeone = "Idli";
      this.typetwo ="Dosa";
      this.typethree="Vada";
      this.typefour="Uttapam";
      this.typefive="Pongal";
      this.product = [
    {
      image: "cake.png",
      cardtitle: "Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Masal Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Hyderabadi Dosa",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Special Dosa",
      delivery: "South Indian",
      free: "Free Delivery",
      min: "₹199"
    },
    {
      image: "cake.png",
      cardtitle: "Vada",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹249"
    },
    {
      image: "cake.png",
      cardtitle: "Pongal",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Curd rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    },
    {
      image: "cake.png",
      cardtitle: "Lemon Rice",
      delivery: "Indian",
      free: "Free Delivery",
      min: "₹149"
    }

  ];
    }
  }

  
  

}