import { SUBSTACK_SUBSCRIBE } from "@/data/links";

/** Opens Substack's own subscribe page with the address filled in. */
export function SubscribeForm() {
  return (
    <section className="mt-14 sm:mt-16">
      <p>To stay up to date with what I’m making, join my mailing list.</p>
      <form
        action={SUBSTACK_SUBSCRIBE}
        target="_blank"
        className="my-4 flex max-w-96 border-b border-field focus-within:border-foreground"
      >
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          aria-label="Email address"
          placeholder="Your email address"
          className="h-11 min-w-0 flex-1 bg-transparent outline-none placeholder:text-soft"
        />
        <button
          type="submit"
          aria-label="Subscribe on Substack"
          className="group w-11 cursor-pointer"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="mx-auto size-4 transition-transform duration-150 group-hover:translate-x-0.5"
          >
            <path d="M1.5 8H14.5M9 2.5L14.5 8L9 13.5" />
          </svg>
        </button>
      </form>
      <p className="small">Finishes on Substack. Unsubscribe at any time.</p>
    </section>
  );
}
