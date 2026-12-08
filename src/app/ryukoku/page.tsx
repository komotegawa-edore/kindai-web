import UniversityBookPage, { universityBookMetadata } from "@/components/UniversityBookPage";
import { additionalBooks } from "@/lib/additional-books";

const book = additionalBooks[0];
export const metadata = universityBookMetadata(book);

export default function RyukokuPage() {
  return <UniversityBookPage book={book} />;
}
