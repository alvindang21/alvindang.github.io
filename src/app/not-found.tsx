import { TextLink } from "@/components/text-link";

export default function NotFound() {
  return (
    <>
      <h1 className="heading mb-7">Page not found</h1>
      <p>
        There’s nothing here. <TextLink href="/">Go back home</TextLink>.
      </p>
    </>
  );
}
