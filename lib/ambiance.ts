import type { SalonClient } from "@/data/clients";

interface AmbianceStyles {
  cardRadius: string;
  titleWeight: string;
  titleExtra: string;
  sectionPadding: string;
  backgroundTexture: React.CSSProperties | null;
}

export function getAmbianceStyles(ambiance: SalonClient["ambiance"]): AmbianceStyles {
  switch (ambiance) {
    case "moderne":
      return {
        cardRadius: "rounded-none",
        titleWeight: "font-bold",
        titleExtra: "",
        sectionPadding: "py-12 md:py-24",
        backgroundTexture: null,
      };
    case "bohème":
      return {
        cardRadius: "rounded-2xl",
        titleWeight: "font-normal",
        titleExtra: "",
        sectionPadding: "py-12 md:py-24",
        backgroundTexture: {
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='10' fill='%23000' fill-opacity='0.03'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
        },
      };
    case "luxe":
      return {
        cardRadius: "rounded-sm",
        titleWeight: "font-light",
        titleExtra: "uppercase tracking-[0.1em]",
        sectionPadding: "py-16 md:py-32",
        backgroundTexture: null,
      };
    case "urbain":
      return {
        cardRadius: "rounded-lg",
        titleWeight: "font-extrabold",
        titleExtra: "",
        sectionPadding: "py-12 md:py-24",
        backgroundTexture: null,
      };
    case "naturel":
      return {
        cardRadius: "rounded-xl",
        titleWeight: "font-normal",
        titleExtra: "",
        sectionPadding: "py-12 md:py-24",
        backgroundTexture: {
          backgroundImage: "linear-gradient(180deg, rgba(27,67,50,0.02) 0%, transparent 100%)",
        },
      };
    case "minimaliste":
      return {
        cardRadius: "rounded-none",
        titleWeight: "font-light",
        titleExtra: "",
        sectionPadding: "py-12 md:py-24",
        backgroundTexture: null,
      };
  }
}
