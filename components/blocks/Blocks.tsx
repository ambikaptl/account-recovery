import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { Block, Page, ViewDropdownBlock } from "@/lib/types";
import { AlertBar } from "./AlertBar/AlertBar";
import { ArticlesAggregator } from "./ArticlesAggregator/ArticlesAggregator";
import { CfCarousel } from "./CfCarousel/CfCarousel";
import { ContactUsAccordion } from "./ContactUsAccordion/ContactUsAccordion";
import { ContactUsBanner } from "./ContactUsBanner/ContactUsBanner";
import { ResultsPage } from "./ResultsPage/ResultsPage";
import { CfSixModules } from "./CfSixModules/CfSixModules";
import { EventDetail } from "./EventDetail/EventDetail";
import { FeaturedCta } from "./FeaturedCta/FeaturedCta";
import { GamesListing } from "./GamesListing/GamesListing";
import { Hero } from "./Hero/Hero";
import { MaintenanceAlert } from "./MaintenanceAlert/MaintenanceAlert";
import { OnlineStatus } from "./OnlineStatus/OnlineStatus";
import { StatusOnlineservices } from "./StatusOnlineservices/StatusOnlineservices";
import { PrivacyBanner } from "./PrivacyBanner/PrivacyBanner";
import { PrivacyConfirmation } from "./PrivacyConfirmation/PrivacyConfirmation";
import { PrivacyError } from "./PrivacyError/PrivacyError";
import { PrivacyHome } from "./PrivacyHome/PrivacyHome";
import { PrivacyRequest } from "./PrivacyRequest/PrivacyRequest";
import { SingleArticleList } from "./SingleArticleList/SingleArticleList";
import { WebSurvey } from "./WebSurvey/WebSurvey";
import AccountRecovery from "./AccountRecovery/AccountRecovery";

function Component({
  ctx,
  page,
  block,
  dropdown,
 
}: {
  ctx: RequestContext;
  page: Page;
  block: Block;
  dropdown?: ViewDropdownBlock;
 
}) {
  if ("alert_bar" in block) return <AlertBar ctx={ctx} block={block.alert_bar} />;
  if ("accountrecovery_details" in block) return <AccountRecovery data={block.accountrecovery_details} />;
  if ("cf_carousel" in block) return <CfCarousel ctx={ctx} block={block.cf_carousel} />;
  if ("cf_six_modules" in block) return <CfSixModules ctx={ctx} block={block.cf_six_modules} />;
  if ("maintenance_alert" in block) return <MaintenanceAlert ctx={ctx} block={block.maintenance_alert} />;
  if ("web_survey" in block) return <WebSurvey ctx={ctx} block={block.web_survey} />;
  if ("all_games_listing" in block) return <GamesListing ctx={ctx} listing={block.all_games_listing} dropdown={dropdown} />;
  if ("hero" in block) return <Hero ctx={ctx} block={block.hero} />;
  if ("single_article_list" in block) return <SingleArticleList ctx={ctx} block={block.single_article_list} />;
  if ("featured_cta" in block) return <FeaturedCta ctx={ctx} block={block.featured_cta} />;
  if ("articles_aggregator" in block) return <ArticlesAggregator ctx={ctx} block={block.articles_aggregator} pageUrl={page.url} />;
  if ("contact_us_banner" in block) return <ContactUsBanner block={block.contact_us_banner} />;
  if ("results_page_component" in block) return <ResultsPage ctx={ctx} block={block.results_page_component} />;
  if ("contact_us_accordion" in block) return <ContactUsAccordion ctx={ctx} block={block.contact_us_accordion} />;
  if ("privacy_banner" in block) return <PrivacyBanner block={block.privacy_banner} lang={ctx.locale} />;
  if ("privacy_error" in block) return <PrivacyError block={block.privacy_error} />;
  if ("online_status" in block) return <OnlineStatus ctx={ctx} block={block.online_status} />;
  if ("status_onlineservices" in block) return <StatusOnlineservices ctx={ctx} block={block.status_onlineservices} />;
  if ("event_detail" in block) return <EventDetail ctx={ctx} block={block.event_detail} />;
  const paths = {
    home: localizedPath(ctx, "/privacy"),
    request: localizedPath(ctx, "/privacy/request"),
    confirmation: localizedPath(ctx, "/privacy/confirmation"),
    error: localizedPath(ctx, "/privacy/error"),
  };
  if ("privacy_home" in block) return <PrivacyHome block={block.privacy_home} lang={ctx.locale} paths={paths} />;
  if ("privacy_request" in block) return <PrivacyRequest block={block.privacy_request} lang={ctx.locale} paths={paths} />;
  if ("privacy_confirmation" in block) return <PrivacyConfirmation block={block.privacy_confirmation} lang={ctx.locale} paths={paths} />;
  return null;
}

export async function Blocks({ ctx, page }: { ctx: RequestContext; page: Page }) {
  const blocks = page.responsivegrid ?? [];
  const dropdown = blocks.find((b): b is { view_dropdown: ViewDropdownBlock } => "view_dropdown" in b)?.view_dropdown;
  return blocks.map((block, i) => (
    <div key={i} {...page.$?.[`responsivegrid__${i}`]}>
      <Component ctx={ctx} page={page} block={block} dropdown={dropdown} />
    </div>
  ));
}
