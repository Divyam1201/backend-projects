import {
  cake,
  dosa,
  dumplings,
  paneer,
  pasta,
  pizza,
  ramen,
  strawberryShake
} from '../assets/index'

export const FoodCardSlider = [
  {
    img: cake,
    name: "Chocolate Cake",
    prepTime: "50 min",
    difficulty: "Easy"
  },
  {
    img: dosa,
    name: "Masala Dosa",
    prepTime: "30 min",
    difficulty: "Medium"
  },
  {
    img: dumplings,
    name: "Dumplings",
    prepTime: "45 min",
    difficulty: "Medium"
  },
  {
    img: paneer,
    name: "Paneer Butter Masala",
    prepTime: "40 min",
    difficulty: "Easy"
  },
  {
    img: pasta,
    name: "White Sauce Pasta",
    prepTime: "25 min",
    difficulty: "Easy"
  },
  {
    img: pizza,
    name: "Veg Pizza",
    prepTime: "35 min",
    difficulty: "Medium"
  },
  {
    img: ramen,
    name: "Ramen",
    prepTime: "60 min",
    difficulty: "Hard"
  },
  {
    img: strawberryShake,
    name: "Strawberry Shake",
    prepTime: "10 min",
    difficulty: "Easy"
  }
]

export const HomeRecipeInfo = [
 { icon:"chef-hat",
  desc:"No overcomplicated steps.\nJust food that works.",
heading:"Simple Recipes"},
  {
    icon:"salad",
    desc:'No "1tsp of something you\'ll\nnever buy again".',
    heading:"Real Ingredients"
  },
  {
icon:"smile",
desc:"Straight to the point.\nCook, eat, repeat.",
heading:"No Nonsense"
  }
]

export const HomeWeOffer=[
  {icon:"beaker",desc:"guessing measurements"},{icon:"arrow-right-left",desc:"swapping ingredients\nlast minute"},{icon:"concierge-bell",desc:"and calling it a win\nif it tastes good!"}
]

export const siteMap=[{
  name:"Home",
  goTo:"/"
},
{
  name:"Recipes",
  goTo:"/recipes"
},{
  name:"Categories",
  goTo:"/categories"
},{
  name:"About Us",
  goTo:"/about-us"
}]

export const iconFooterList = [{icon:"instagram",goTo:"instagram.com"},{icon:"facebook",goTo:"facebook.com"},{icon:"pinterest",goTo:"pinterest.com"},{icon:"whatsapp",goTo:"whatsapp.com"}]