import { Logo } from './Logo';
export function Header({ onHome }: { onHome: () => void }) {
  return (
    <header className="top">
      <a href="#" className="brand" onClick={(e) => { e.preventDefault(); onHome(); }}>
        <Logo />
        <span>
          <b>ОҚУ SMART</b>
          <small>Оқы. Түсін. Талда. Ойлан.</small>
        </span>
      </a>
      <nav>
        <a href="#" onClick={(e) => { e.preventDefault(); onHome(); }}>Басты бет</a>
        <a href="#katalog">Каталог</a>
        <a href="#adistemelik">Мұғалімге</a>
      </nav>
    </header>
  );
}
