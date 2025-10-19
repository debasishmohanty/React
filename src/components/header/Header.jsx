import { Link } from 'react-router-dom';
import headerStyle from './Header.module.css';
export function Header () {
    return (
        <>
            <header className={headerStyle.appHeader}>
                <nav className={headerStyle.navBar}>
                    <Link to="/chess" className={headerStyle.navLink}>Chess</Link>
                    <Link to="/tictactoe" className={headerStyle.navLink}>Tic-Tac-Toe</Link>
                </nav>
            </header>
        </>
    )
}