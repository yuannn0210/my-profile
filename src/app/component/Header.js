const menus = ["home", "about", "experience"];

export default function Header() {
  return (
    <header className="bg-black/40 py-4">
      <nav className="flex justify-center items-center">
        {menus.map((menu, index) => (
          <a key={index} href={`#${menu}`} className="uppercase font-semibold text-base text-white px-4">
            {menu}
          </a>
        ))}
      </nav>
    </header>
  );
}
