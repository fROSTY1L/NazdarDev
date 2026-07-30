import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "@/shared/lib/i18n";

export default createMiddleware({
    locales,
    defaultLocale,
});

export const config = {
    matcher: ['/', '/(ru|en):path*']
};