export default function Page() {
  return (
    <div>
      {/* 1. BUG: leading space + HTML entity in the same text node → space dropped */}
      <p>
        <b>AAA</b> alpha&rsquo;s tail.
      </p>

      {/* 2. OK: identical shape, no entity → space kept */}
      <p>
        <b>BBB</b> bravo plain tail.
      </p>

      {/* 3. OK: entity, but the space is TRAILING → space kept */}
      <p>
        charlie&rsquo;s tail <b>CCC</b>
      </p>

      {/* 4. OK: workaround — the space is its own expression → space kept */}
      <p>
        <b>DDD</b>{' '}delta&rsquo;s tail.
      </p>
    </div>
  )
}
