const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-wider">BOOMBURGER</h1>

        <button className="border border-white/10 px-5 py-2 rounded-full">
          Order Now
        </button>
      </div>
    </header>
  );
};

export default Navbar;
