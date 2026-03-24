import { MainHeader } from "../../Shared/Header"
import MainHome from "./Main"
import Features from "./Feature"
import Products from "./Products"

export function Home() {
    return (
        <>
            <MainHeader />
            <MainHome />
            <Features />
            <Products />
        </>
    )
}
