import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const saved = (await cookies()).get("samurai_lang")?.value;
  redirect(saved === "ru" ? "/ru" : "/en");
}
