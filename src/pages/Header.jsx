import React,{useState} from 'react'

const Header = () => {
  const [isTechOpen, setIsTechOpen] = useState(false);
  const closeTimeout = React.useRef();
   return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Left - Logo */}
        <div className="text-2xl font-bold text-blue-600 cursor-pointer">
          LankaTech
        </div>

        {/* Middle - Navigation */}
        <nav className="hidden md:flex space-x-8 text-gray-700 font-medium relative">
          <a href="/" className="hover:text-blue-600 font-bold">මුල් පිටුව</a>

          {/* Tech Category with Dropdown - FIXED HOVER */}
          <div
            className="relative"
            onMouseEnter={() => {
              clearTimeout(closeTimeout.current);
              setIsTechOpen(true);
            }}
            onMouseLeave={() => {
              closeTimeout.current = setTimeout(() => setIsTechOpen(false), 300);
            }}
            style={{ display: 'inline-block' }}
          >
            <button
              className="font-bold hover:text-blue-600"
              onClick={e => {
                e.preventDefault();
                setIsTechOpen(prev => !prev);
              }}
            >
              තාක්ෂණික වර්ග ▾
            </button>
            {isTechOpen && (
              <div
                className="absolute top-full left-0 bg-white shadow-lg rounded-md mt-2 w-48"
                style={{ pointerEvents: 'auto' }}
              >
                <a
                  href="/AI"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  කෘත්‍රිම බුද්ධිය
                </a>
                <a
                  href="/Gadget"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  ගැජට්
                </a>
                <a
                  href="/Phone"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  ජංගම
                </a>
                <a
                  href="/Software"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  මෘදුකාංග
                </a>
                <a
                  href="/invention"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  නවෝත්පාදන
                </a>
                <a
                  href="/CyberSecurity"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  සයිබර් ආරක්ෂාව
                </a>
                <a
                  href="/ComputerGames"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  පරිගණක ක්‍රීඩා
                </a>
                <a
                  href="/Other"
                  className="block px-4 py-2 hover:bg-blue-50"
                >
                  වෙනත්
                </a>
              </div>
            )}
          </div>

          <a href="/LatestNews" className="font-bold hover:text-blue-600">නවතම</a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-gray-700 text-2xl">&#9776;</button>
        </div>
      </div>
    </header>
  )
}

export default Header
