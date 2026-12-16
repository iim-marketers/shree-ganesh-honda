// Cache Components blocks prerendering on uncached clock reads.
export async function CurrentYear() {
  "use cache"
  return <>{new Date().getFullYear()}</>
}
