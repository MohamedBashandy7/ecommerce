import { MainHeader } from "../../Shared/Header"
import MainHome from "./Main"
import Features from "./Feature"
import Products from "./Products"
import Banner from "./Banner"
import Product2 from "./Product2"

export function Home() {
    return (
        <>
            <MainHeader />
            <MainHome />
            <Features />
            <Products />
            <Banner />
            <Product2 />
        </>
    )
}
