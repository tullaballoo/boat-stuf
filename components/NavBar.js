import { useState } from 'react'
import styles from '../styles/NavBar.module.css'
import { ASSETS } from '../lib/figma-assets'

export default function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <a href="/" className={styles.logoLink} aria-label="Boat Stuf home">
            <img src={ASSETS.LOGO} alt="Boat Stuf" className={styles.logo} />
          </a>
        </div>

        <nav className={styles.center}>
          <ul className={styles.links} data-open={open}>
            <li><a href="#">Inventory</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Brands</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Financing</a></li>
            <li><a href="#">Company</a></li>
          </ul>
        </nav>

        <div className={styles.right}>
          <button className={styles.search} aria-label="Search">
            <img src={ASSETS.ICONS.SEARCH} alt="Search" className={styles.iconImage} />
          </button>
          <div className={styles.socials}>
            <a className={styles.social} href="#" aria-label="Instagram">
              <img src={ASSETS.ICONS.INSTAGRAM} alt="Instagram" className={styles.socialIcon} />
            </a>
            <a className={styles.social} href="#" aria-label="Facebook">
              <img src={ASSETS.ICONS.FACEBOOK} alt="Facebook" className={styles.socialIcon} />
            </a>
            <a className={styles.social} href="#" aria-label="TikTok">
              <img src={ASSETS.ICONS.TIKTOK} alt="TikTok" className={styles.socialIcon} />
            </a>
            <a className={styles.social} href="#" aria-label="YouTube">
              <img src={ASSETS.ICONS.YOUTUBE} alt="YouTube" className={styles.socialIcon} />
            </a>
          </div>

          <button
            className={styles.hamburger}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <img src={ASSETS.ICONS.MENU} alt="Menu" className={styles.collapsedDesktop} />
            <img src={ASSETS.ICONS.MENU_SMALL} alt="Menu" className={styles.collapsedMobile} />
          </button>
        </div>
      </div>

      {/* Collapsible menu for small screens */}
      <div className={`${styles.mobileMenu} ${open ? styles.open : ''}`}>
        <ul>
          <li><a href="#">Inventory</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Brands</a></li>
          <li><a href="#">Events</a></li>
          <li><a href="#">Financing</a></li>
          <li><a href="#">Company</a></li>
        </ul>
      </div>
    </header>
  )
}
