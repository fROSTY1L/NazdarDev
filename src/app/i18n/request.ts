import { defaultLocale, Locale, locales } from "@/shared/lib/i18n";
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ requestLocale }) => {
    let locale = await requestLocale;
    
    if (!locale || !locales.includes(locale as Locale)) {
        locale = defaultLocale;
    }

    const messages = await import(`../../shared/lib/i18n/messages/${locale}.json`);

    return {
        locale,
        messages: messages.default,
    };
});