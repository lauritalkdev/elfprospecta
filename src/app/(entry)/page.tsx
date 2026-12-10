
import { permanentRedirect } from "next/navigation";

import {
  DEFAULT_LOCALE,
  localizePath,
} from "@/config/locales";

export default function EntryPage() {
  permanentRedirect(
    localizePath(DEFAULT_LOCALE, "/")
  );
}
