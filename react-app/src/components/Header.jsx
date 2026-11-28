
import { NavLink } from 'react-router-dom'

function Header({ isAuthenticated, onLogout }) {
    return (
        <header className="site-header">
            <div className="brand">
                <span className="brand-indicator"></span>

                <div>
                    <h1>IRON SIGHT CODEX</h1>
                    <p>// DIGITAL FIREARMS ARCHIVE</p>
                </div>
            </div>

            {isAuthenticated && (
                <nav className="site-nav">
                    <NavLink to="/" end>
                        HOME
                    </NavLink>

                    <NavLink to="/archive" end>
                        ARCHIVE
                    </NavLink>

                    <NavLink to="/add-collection" end>
                        ADD COLLECTION
                    </NavLink>

                    <button className="nav-logout" onClick={onLogout}>
                        LOGOUT
                    </button>
                </nav>
            )}
        </header>
    )
}

export default Header
