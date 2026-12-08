import type { ComponentProps } from "react";
import { publicBooks, publicUniversities } from "@/lib/catalog";
import AmazonLink from "./AmazonLink";

type Props = Pick<ComponentProps<typeof AmazonLink>, "children" | "className" | "style" | "aria-label" | "bookId" | "placement">;

export default function CatalogAmazonLink({ bookId, placement, ...props }: Props) {
  const book = publicBooks.find(({ id }) => id === bookId);
  const university = publicUniversities.find(({ id }) => id === book?.universityId);
  if (!book?.amazon || !university) return null;
  return <AmazonLink {...props} bookId={book.id} bookTitle={book.title} universityId={university.id}
    universityName={university.name} href={book.amazon.url} asin={book.amazon.asin} placement={placement} />;
}
