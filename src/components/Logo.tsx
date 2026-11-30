import { LOGO_MARK, LOGO_FULL } from '../logo-data';

/** Шағын белгі (тақырып жолында) */
export function Logo({ size = 44 }: { size?: number }) {
  return <img src={LOGO_MARK} alt="" width={Math.round(size * 1.64)} height={size} className="logomark" />;
}

/** Толық логотип (басты бетте) */
export function LogoFull() {
  return <img src={LOGO_FULL} alt="ОқуSMART – оқу сауаттылығы платформасы" className="logofull" />;
}
