import Link from 'next/link'

/** Also shown for a form that takes no more responses. */
export default function FormNotFound() {
  return (
    <main style={{ maxWidth: 480, margin: '0 auto', padding: '20vh 24px', textAlign: 'center' }}>
      <h1>This form isn’t available</h1>
      <p>It may have closed, or the link may be wrong.</p>
      <Link href="/">Go to the homepage</Link>
    </main>
  )
}
