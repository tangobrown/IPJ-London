import type { MDXComponents } from 'mdx/types'

// Styling for MDX content (used by the Privacy Policy page).
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => (
      <h1
        className="m-0 font-serif text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.2]"
        {...props}
      />
    ),
    // The 242×3px green rule under the H1.
    hr: () => <div className="my-5 h-[3px] w-[242px] bg-green-500" aria-hidden="true" />,
    h2: (props) => (
      <h2
        className="mb-1 mt-8 font-serif text-[clamp(1.6rem,3.5vw,2.25rem)] font-bold leading-[1.25]"
        {...props}
      />
    ),
    h3: (props) => <h3 className="mt-1 text-[17px] font-normal italic" {...props} />,
    p: (props) => <p className="text-[17px] leading-[1.75]" {...props} />,
    a: (props) => <a className="text-green-600 underline-offset-2 hover:text-ink" {...props} />,
    ...components,
  }
}
