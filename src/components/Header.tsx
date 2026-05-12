import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SvgIcon } from '../assets/icons';
import { business, routes } from '../data/business';
import styles from './Header.module.scss';

const navItems = [
  { label: 'Услуги', href: `${routes.home}#services` },
  { label: 'Цены', href: `${routes.home}#prices` },
  { label: 'Отзывы', href: `${routes.home}#reviews` },
  { label: 'Как записаться', href: `${routes.home}#process` },
  { label: 'Контакты', href: routes.contacts },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link className={styles.logo} to={routes.home} onClick={close} aria-label="Колесо М8 — на главную">
          <span className={styles.logoMark}>М8</span>
          <span>
            Колесо М8
            <small>Автосервис · Мытищи</small>
          </span>
        </Link>

        <nav className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Основная навигация">
          {navItems.map((item) =>
            item.href.includes('#') ? (
              <Link key={item.label} to={item.href} onClick={close}>
                {item.label}
              </Link>
            ) : (
              <NavLink key={item.label} to={item.href} onClick={close}>
                {item.label}
              </NavLink>
            ),
          )}
          <a className={styles.mobilePhone} href={business.phoneHref}>
            {business.phone}
          </a>
        </nav>

        <div className={styles.actions}>
          <a className={styles.phone} href={business.phoneHref}>
            {business.phone}
          </a>
          <Link className="button" to={`${routes.home}#estimate`}>
            Записаться
          </Link>
          <button className={styles.menuButton} type="button" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open}>
            <SvgIcon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
