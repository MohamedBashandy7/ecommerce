import { MainHeader } from "../../Shared/Header"
import MainHome from "./Main"
import Features from "./Feature"
import Products from "./Products"
import Banner from "./Banner"

export function Home() {
    return (
        <>
            <MainHeader />
            <MainHome />
            <Features />
            <Products />
            <Banner />
        </>
    )
}
