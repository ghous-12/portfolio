import { curriculaCaseStudy } from "../../../utils/curriculaCaseStudy.jsx";
import { seo } from "../../../utils/constant.jsx";
import { CaseStudyPage } from "./CaseStudyPage.jsx";

export function CurriculaCaseStudyPage() {
  return (
    <CaseStudyPage
      aboutName="Curricula resume builder case study"
      jsonLdId="curricula-case-study-jsonld"
      pageSeo={seo.curriculaCaseStudy}
      study={curriculaCaseStudy}
    />
  );
}
