import Header from "./pages/header"
import Banner from "./pages/banner"
import Content from "./pages/Content"
import Footer from  "./pages/Footer"

export default function Blogger(){
    const post = 'Number one post'
    return (
    <>
    <Header/>
    <Banner/>
    <Content />
    <Footer/>
    </>
    )
}