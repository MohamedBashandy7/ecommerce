import { Route, Routes } from "react-router"
import { Home } from "./components/Main/Pages/Home/Home"
import { Shop } from "./components/Main/Pages/Shop/Shop"

function App() {
    return (
        <>
            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />
                <Route
                    path="/shop"
                    element={<Shop />}
                />
            </Routes>
        </>
    )
}

export default App
