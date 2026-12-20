import { spiegelmaxCaseStudy } from "../../../utils/caseStudy.jsx";
import { seo } from "../../../utils/constant.jsx";
import { CaseStudyPage } from "./CaseStudyPage.jsx";

export function SpiegelmaxCaseStudyPage() {
  return (
    <CaseStudyPage
      aboutName="Spiegelmax configurator case study"
      jsonLdId="spiegelmax-case-study-jsonld"
      pageSeo={seo.spiegelmaxCaseStudy}
      study={spiegelmaxCaseStudy}
    />
  );
}
