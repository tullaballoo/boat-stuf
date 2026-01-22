import '../styles/globals.css'
import NavBar from '../components/NavBar'
import Head from 'next/head'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=BenchNine:wght@400;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.15.4/css/all.css" integrity="sha384-jLKHWMZB+Yd3p2J5jE6C6B0P1Q9f1Vf5q5e1r8mK1Z0Z6h5Q6Zl5q4f3p2r1s0d" crossOrigin="anonymous" />
      </Head>
      <NavBar />
      <Component {...pageProps} />
    </>
  )
}
