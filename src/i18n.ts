import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";

export const locales = ["de", "en"];
export const defaultLocale = "de";

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  if (!locale || !locales.includes(locale)) notFound();

  return {
    locale,
    messages: {}
  };
});
