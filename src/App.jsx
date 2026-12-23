
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { CartProvider } from "./context/CartContext.jsx";
import { CartProviderUser } from "./context/CartContextUsers.jsx";

import Navbar from "./pages/Navbar.jsx";
import Main from "./pages/Main.jsx";
import DOQNLOADAPP from './pages/DOQNLOADAPP.jsx';
import TRACKORDER from './pages/TRACKORDER.jsx';
import HELP from "./pages/HELP.jsx";

import MenImg from './manImg/MenImg.jsx';
import MenTrousers from './pageAllCoats/MenTrousers.jsx';
import MenJeans from './pageAllCoats/MenJeans.jsx';
import MenPolos from './pageAllCoats/MenPolos.jsx';
import CoatsMen from './pageAllCoats/Coats.jsx';

import Cart from "./context/Parcil.jsx";
import ProductShop from './Shop/Products.jsx';

import Sweaters from "./pageAllCoats/MenSweaters.jsx";
import Shoes from "./pageAllCoats/MenShous.jsx";

import WomenImg from "./womenImg/WomenImg.jsx";
import TrousersWomen from "./allPageWomen/Trousers.jsx";
import JeansWomen from "./allPageWomen/Jeans.jsx";
import WomenShoes from "./allPageWomen/Shoes.jsx";
import WomenSweaters from "./allPageWomen/Sweaters.jsx";
import WomenCoats from "./allPageWomen/Coats.jsx";
import WomenLongSleeve from "./allPageWomen/LongeSleeve.jsx";

import Favorites from "./Shop/Favorites.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

import KidsImg from "./kidsImg/Kids.jsx";
import Beauty from "./beauty/Beauty.jsx";
import BeautyShop from "./Shop/BeautyShop.jsx";
import Models from "./Shop/Models.jsx";

import { AuthProvider } from "./context/LoginContext.jsx";
import Login from "./login/Login.jsx";
import BuyNow from "./pages/BuyNow/BuyNow.jsx";
import BestsellerModel from "./pages/BuyNow/BestsellerModel.jsx";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                    <CartProviderUser>
                        <FavoritesProvider>

                            <Navbar />

                            <Routes>
                                <Route path="/" element={<Main />} />

                                <Route path="/shop/:category/:id" element={<ProductShop />} />
                                <Route path="/models/:category/:id" element={<Models />} />
                                 <Route path="/bestseller/:category/:id" element={<BestsellerModel />} />

                                <Route path="/beauty/:category/:id" element={<BeautyShop />} />
                                <Route path="/beauty" element={<Beauty />} />
                                <Route path="/buynow" element={<BuyNow />} />

                                <Route path="/favorites" element={<Favorites />} />
                                <Route path="/cart" element={<Cart />} />

                                <Route path="/doqnloadapp" element={<DOQNLOADAPP />} />
                                <Route path="/trackorder" element={<TRACKORDER />} />
                                <Route path="/help" element={<HELP />} />

                                <Route path="/kids" element={<KidsImg />} />

                                <Route path="/men" element={<MenImg />} />
                                <Route path="/mentrousers" element={<MenTrousers />} />
                                <Route path="/menjeans" element={<MenJeans />} />
                                <Route path="/mensweaters" element={<Sweaters />} />
                                <Route path="/menpolos" element={<MenPolos />} />
                                <Route path="/menshous" element={<Shoes />} />
                                <Route path="/coats" element={<CoatsMen />} />

                                <Route path="/women" element={<WomenImg />} />
                                <Route path="/girlsweaters" element={<WomenSweaters />} />
                                <Route path="/girllongsleeve" element={<WomenLongSleeve />} />
                                <Route path="/girlcoats" element={<WomenCoats />} />
                                <Route path="/girltrousers" element={<TrousersWomen />} />
                                <Route path="/girljeans" element={<JeansWomen />} />
                                <Route path="/girlshoes" element={<WomenShoes />} />

                                <Route path="/login" element={<Login />} />
                            </Routes>

                        </FavoritesProvider>
                    </CartProviderUser>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
