import { BrowserRouter as Router,Routes,Route} from "react-router-dom";
import {Home,AddRecipe, ListRecipes,RecipeInfo} from '../pages/index';
import Header from "./Header";
import Footer from "./Footer";


const NavigationComponent = () => {
  return (
    <Router>
      <Header></Header>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
             <Route path='/recipes' element={<ListRecipes/>}></Route>
             <Route path='/recipe/:id' element={<RecipeInfo/>}></Route>
             <Route path='/add-recipe' element={<AddRecipe/>}></Route>
        </Routes>
                    <Footer></Footer>
    </Router>
  )
}

export default NavigationComponent
