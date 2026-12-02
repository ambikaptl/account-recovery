import { isEnglishRegion } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { WebSurveyBlock } from "@/lib/types";
import { SurveyModal } from "./SurveyModal";

export function WebSurvey({ ctx, block }: { ctx: RequestContext; block: WebSurveyBlock }) {
  if (!isEnglishRegion(ctx.locale)) return null;
  const labels = block.i18n;
  return <SurveyModal message={labels?.cs_survey_message} yes={labels?.global_yes} no={labels?.global_no} />;
}
