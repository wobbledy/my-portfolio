import Navigation from './Navigation';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="wordmark" href="#about">
          Zach Leone
        </a>
        <Navigation />
      </div>
    </header>
  );
}
