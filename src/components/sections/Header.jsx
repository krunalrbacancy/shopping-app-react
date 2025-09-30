import Logo from "../common/Logo";
import Navbar from "../common/Navbar";

const Header = () => {
  return (
    <header>
      <div className="container mx-auto py-4 flex items-center justify-between gap-6">
        <div className="w-1/6">
          <Logo />
        </div>
        <div className="w-5/6 flex justify-end">
          <Navbar />
        </div>
      </div>
    </header>
  );
};

export default Header;
