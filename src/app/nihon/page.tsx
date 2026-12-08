import UniversityBookPage, { universityBookMetadata } from "@/components/UniversityBookPage";
import { additionalBooks } from "@/lib/additional-books";

const book = additionalBooks[1];
export const metadata = universityBookMetadata(book);

export default function NihonPage() {
  return <UniversityBookPage book={book} />;
}
