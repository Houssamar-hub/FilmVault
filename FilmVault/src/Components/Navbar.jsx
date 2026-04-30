
function Navbar({onAddCLick}) {
    return(
        <nav className="navbar">
            <h2 className="logo">FilmVault</h2>
            <ul>
                    <button className="btn"
                    onClick={onAddCLick}>
                        Ajouter

                    </button>

            </ul>
        </nav>
    );
    
}
export default Navbar