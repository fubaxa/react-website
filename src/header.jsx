function Header() {
    return (
        <div className="flex justify-center items-center pt-5 pb-4 pl-30 pr-30 border-b-1 border-gray-600">
            <h1 className="flex text-4xl">Website.</h1>
            <div className="flex-grow"></div>
            <nav className="flex space-x-6 text-2xl border-1 p-3 border-gray-500 rounded-xl">
                <a href="home" className="hover:text-gray-400 pl-3 pr-3">Home</a>
                <a href="about" className="hover:text-gray-400 pl-3 pr-3">About me</a>
                <a href="contact" className="hover:text-gray-400 pl-3 pr-3">Contact</a>
            </nav>
        </div>
    )
}

export default Header