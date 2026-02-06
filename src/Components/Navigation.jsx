import Logo from "../assets/5f582a30fd63de4356dc476c037adbb202ffa6fe.png";
const Navigation = () => {
  return (
    <nav className="h-[72px] flex w-screen justify-around pt-2 ">
      <div className="flex">
        <img src={Logo} alt="" />
      </div>

      <ul className="flex gap-4 items-center text-black ">
        <li href="#" className="cursor-pointer">
          Home
        </li>
        <li href="#" className="cursor-pointer">
          About
        </li>
        <li href="#" className="cursor-pointer">
          Contact
        </li>
      </ul>
    </nav>
  );
};
export default Navigation;
