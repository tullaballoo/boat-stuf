import { useState } from 'react'
import styles from '../styles/NavBar.module.css'

const LOGO = 'http://localhost:3845/assets/05b1c44f048688d503be031e92bc697716c2f4e7.png'
const IMG_INSTA = 'http://localhost:3845/assets/2b7172a69bf69d66181efcb1a3b21299742882af.png'
const IMG_FB = 'http://localhost:3845/assets/bb2a1db952af81fdf047b1db49a9795cfb923bd5.png'
const IMG_TIKTOK = 'http://localhost:3845/assets/91c08d1cddfe52b104e323ad880d0f4fa545cca9.png'
const IMG_YT = 'http://localhost:3845/assets/df34a338757853bfce3d57f70efdab5119e7c84c.png'
const IMG_SEARCH = 'http://localhost:3845/assets/c266ffe20ad73a0543e23cc4deef2a9ed2405e42.svg'
const IMG_COLLAPSED = 'http://localhost:3845/assets/f1c463cc6daa62d5d0f26d1baca3e190342d00f3.svg'
const IMG_COLLAPSED_SMALL = 'http://localhost:3845/assets/3fc50bd725f8e5a814a16e3a140957b4ba6aa4fa.svg'

export default function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <a href="/" className={styles.logoLink} aria-label="Boat Stuf home">
            <img src={LOGO} alt="Boat Stuf" className={styles.logo} />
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
            <img src={IMG_SEARCH} alt="Search" className={styles.iconImage} />
          </button>
          <div className={styles.socials}>
            <a className={styles.social} href="#" aria-label="Instagram">
              <img src={IMG_INSTA} alt="Instagram" className={styles.socialIcon} />
            </a>
            <a className={styles.social} href="#" aria-label="Facebook">
              <img src={IMG_FB} alt="Facebook" className={styles.socialIcon} />
            </a>
            <a className={styles.social} href="#" aria-label="TikTok">
              <img src={IMG_TIKTOK} alt="TikTok" className={styles.socialIcon} />
            </a>
            <a className={styles.social} href="#" aria-label="YouTube">
              <img src={IMG_YT} alt="YouTube" className={styles.socialIcon} />
            </a>
          </div>

          <button
            className={styles.hamburger}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <img src={IMG_COLLAPSED} alt="Menu" className={styles.collapsedDesktop} />
            <img src={IMG_COLLAPSED_SMALL} alt="Menu" className={styles.collapsedMobile} />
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
