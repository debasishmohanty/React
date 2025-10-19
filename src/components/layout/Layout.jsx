import { Footer } from "../footer/Footer";
import { Header } from "../header/Header";

export function Layout({ children }) {
    return (
        <>
            <Header />
            <div className="layout-container">
                <main>{children}</main>
            </div>
            <Footer />
        </>
    );
}