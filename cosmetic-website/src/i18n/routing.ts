import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ko", "en"],
  defaultLocale: "ko",
  localePrefix: "as-needed", // ko => "/", en => "/en"
  localeDetection: false, // always start in Korean; English only through the language button
});