import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const NavBar = () => {
  const setLogout = useAuthStore((state) => state.logout);
  return (
    <div className="navbar bg-[#1C1C1C] shadow-sm z-30 text-gray-200">
      <div className="navbar-start"></div>
      <div className="flex-1 navbar-center">
        <Link to={"/dashboard"} className="whitespace-nowrap font-bold text-xl">
          Application dashBoard
        </Link>
      </div>
      <div className="flex gap-4 pr-4 navbar-end">
        <input
          type="text"
          placeholder="Search"
          className="input input-bordered w-24 md:w-auto"
        />
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
          </div>
          <ul
            tabIndex={-1}
            className="menu menu-sm dropdown-content bg-[#1C1C1C] rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li>
              <a>Paramètres</a>
            </li>
            <li>
              <button onClick={setLogout}> Se déconnecter</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
