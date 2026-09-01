import { Link } from "@/shared/lib/i18n"
import { Button } from "@/shared/ui/button"
import LiveDot from "@/shared/ui/live-dot"
import { ArrowRightIcon } from "lucide-react"
import { useTranslations } from "next-intl"

const MainBanner = () => {
  const t  = useTranslations("Home.Banner")
  return (
    <div className="">
      <div className="flex items-center gap-2"><LiveDot/> {t("status")}</div>
      <h1 className="lg:text-6xl text-4xl font-bold py-4">
        {t("title")}{" "}
        <span className="text-accent-foreground">{t("first-name")}</span>.
      </h1>
      <div className="text-2xl">{t("description")}</div>
      <div className="py-4">{t("about-me")}</div>
      <div className="flex gap-2 pt-4 flex-wrap">
        <Button size="lgBanner">
          <a href='http://localhost:3000/blog'>
             {t("main-button")}
            </a></Button>
        <Button variant="secondary" size="lgBanner" className="group gap-4">
          <Link href="/blog">{t("secondary-button")} </Link> 
          <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  )
}

export default MainBanner
