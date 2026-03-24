import { MainHeader } from "../../Shared/Header"
import MainHome from "./Main"
import Features from "./Feature"
import Products from "./Products"
import Banner from "./Banner"
import Product2 from "./Product2"
import SmallBanner from "./SmallBanner"
import Banner2 from "./Banner2"
import NewsLetter from "./NewsLetter"
import Footer from "../../Shared/Footer"

export function Home() {
    return (
        <>
            <MainHeader />
            <MainHome />
            <Features />
            <Products />
            <Banner />
            <Product2 />
            <SmallBanner />
            <Banner2 />
            <NewsLetter />
            <Footer />
        </>
    )
}
