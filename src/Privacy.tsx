import policy from './data/privacy-policy.html?raw'

export function Privacy() {
  return (
    <div className="px-3 sm:px-7">
      <article className="mx-auto my-8 max-w-4xl rounded-panel border border-brand bg-paper p-6 shadow-panel sm:p-12">
        <p className="mb-3 text-xs font-bold tracking-widest text-brand uppercase">
          Draft · December 24, 2026
        </p>
        <h1>Privacy Policy</h1>
        {/* Only the bundled, locally authored WordPress blocks belong here. */}
        <div
          className="text-base leading-relaxed wrap-anywhere [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:text-xl [&_p]:mt-3"
          dangerouslySetInnerHTML={{ __html: policy }}
        />
      </article>
    </div>
  )
}
