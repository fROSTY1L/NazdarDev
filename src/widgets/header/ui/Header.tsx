import NavBar from "./NavBar"

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-2 px-3">
      <div className="w-full lg:w-250">
        <NavBar />
      </div>
    </header>
  )
}

export default Header