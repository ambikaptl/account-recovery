export interface PublishDetails {
  environment: string;
  locale: string;
  time: string;
  user: string;
}

export interface File {
  uid: string;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string;
  content_type: string;
  file_size: string;
  tags: string[];
  filename: string;
  url: string;
  ACL: any[];
  is_dir: boolean;
  parent_uid: string;
  _version: number;
  title: string;
  publish_details: PublishDetails;
  $: any;
}

export type YesNo = "yes" | "no";

export interface SiteHeader {
  uid: string;
  $?: any;
  title: string;
  nav_labels?: string[];
  nav_urls_label?: string[];
  nav_track_labels?: string[];
  sign_up_label?: string;
  log_in_label?: string;
  log_out_label?: string;
  my_account_label?: string;
  search_label?: string;
}

export interface SiteFooter {
  uid: string;
  $?: any;
  title: string;
  first_col_label?: string;
  first_col_nav_labels?: string[];
  first_col_url?: string[];
  first_col_track?: string[];
  second_col_label?: string;
  second_col_nav_labels?: string[];
  second_col_url?: string[];
  second_col_track?: string[];
  third_col_label?: string;
  third_col_nav_labels?: string[];
  third_col_url?: string[];
  third_col_track?: string[];
  follow_atvi_label?: string;
  copyright_label?: string;
}

export interface AlertBarBlock {
  $?: any;
  is_active?: boolean;
  alert_bar_color?: string;
  alert?: {
    $?: any;
    is_item_active?: boolean;
    message?: string;
    learn_more?: string;
    learn_more_color?: string;
    show_link_underline?: boolean;
    event_link?: string;
    external_link?: string;
    new_tab?: YesNo;
  }[];
}

export interface CfCarouselBlock {
  $?: any;
  items?: {
    $?: any;
    hero_image?: File | null;
    logo_image?: File | null;
    title?: string;
    alt?: string;
    first_cta?: YesNo;
    first_cta_icon?: File | null;
    first_cta_txt?: string;
    first_cta_url?: string;
    first_ext_url?: string;
    first_sep_tab?: YesNo;
    second_cta?: YesNo;
    second_cta_icon?: File | null;
    second_cta_txt?: string;
    second_cta_url?: string;
    second_ext_url?: string;
    second_sep_tab?: YesNo;
  }[];
}

export interface CfSixModulesBlock {
  $?: any;
  theme?: "dark" | "light";
  orientation?: "portrait" | "landscape";
  items?: {
    $?: any;
    title?: string;
    url?: string;
    ext_url?: string;
    separate_tab?: YesNo;
    entry_image?: File | null;
    alt?: string;
  }[];
}

export interface WebSurveyBlock {
  $?: any;
  i18n?: { $?: any; cs_survey_message?: string; global_yes?: string; global_no?: string };
}

export interface MaintenanceAlertBlock {
  $?: any;
  items?: { $?: any; maintenance_alert_text?: string; url?: string; url_ext?: string; separate_tab?: YesNo }[];
}

export interface ViewDropdownBlock {
  $?: any;
  items?: { $?: any; view_brand?: string }[];
  i18n?: {
    $?: any;
    cs_view?: string;
    cs_all?: string;
    cs_sort?: string;
    cs_newto_old?: string;
    cs_oldto_new?: string;
    cs_title_az?: string;
    cs_zto_a?: string;
    cs_other?: string;
  };
}

export interface AllGamesListingBlock {
  $?: any;
  items?: {
    $?: any;
    cover_image?: File | null;
    alt?: string;
    url?: string;
    url_ext?: string;
    game_type?: string;
    separate_tab?: YesNo;
    pub_date?: string;
  }[];
  i18n?: { $?: any; cs_all_games?: string };
}

export interface HeroBlock {
  $?: any;
  game_selection?: string;
  hero_img?: File | null;
  blur_bg?: File | null;
  title?: string;
  alt?: string;
  cta_txt?: string;
  url?: string;
  ext_url?: string;
  separate_tab?: YesNo;
  i18n?: { $?: any; cs_online_services?: string };
}

export interface AccountRecoveryAsset {
  uid?: string;
  url?: string;
  filename?: string;
  title?: string;
  content_type?: string;
  file_size?: string;
  created_at?: string;
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
  tags?: string[];
  ACL?: unknown[];
  is_dir?: boolean;
  parent_uid?: string | null;
  _version?: number;
  description?: string;
}

export interface AccountRecoveryGameTitle {
  game_title_name?: string;
  game_title_value?: string;
  show_game_title?: boolean;
  _metadata?: { uid?: string };
}

export interface AccountRecoverySystemLabel {
  system_label?: string;
  system_value?: string;
  _metadata?: { uid?: string };
}

export interface AccountRecoveryAccordionItem {
  accordion_items?: {
    accordion_heading?: string;
    accordion_content?: string;
    _metadata?: { uid?: string };
  };
}

export interface AccountRecoveryDetails {
  title?: string;
  url?: string;
  uid?: string;
  locale?: string;
  tags?: string[];
  created_by?: string;
  updated_by?: string;
  created_at?: string;
  updated_at?: string;
  _version?: number;
  _in_progress?: boolean;
  general?: {
    banner_text?: string;
    banner_bg_image?: AccountRecoveryAsset | null;
    progress_header_title?: string;
    progress_header_back_button?: string;
    progress_header_start_text?: string;
    progress_header_end_text?: string;
    is_ubisoft_enable?: boolean;
  };
  before_you_proceed_model?: {
    modal_header?: string;
    modal_content?: string;
    close_button_text?: string;
    logout_button_text?: string;
    create_temp_account_modal_content?: string;
  };
  step1_unauth?: {
    step_1_content?: string;
    can_t_login_button_text?: string;
    login_button_text?: string;
  };
  step2_fp_accounts?: {
    step_2_first_party_content?: string;
    psn_login_button_text?: string;
    xbox_login_button_text?: string;
    steam_login_button_text?: string;
    battle_net_login_button_text?: string;
    no_linked_accounts_button_text?: string;
    ubisoft_login_button_text?: string;
    nintendo_login_button_text?: string;
  };
  step3_account_confirmed?: {
    step_3_account_confirmed_content?: string;
    warning_content?: string;
  };
  step4_logged_in?: {
    step_4_logged_in_title?: string;
    step_4_attention_box_content?: string;
    accordion_dropdown_text?: string;
    step_4_accordion_content?: string;
    link_different_account_button_text?: string;
    continue_to_form_button_text?: string;
  };
  step5_create_temp_account?: {
    step_5_title_content?: string;
    step_5_small_warning_box_content?: string;
    step_5_attentnion_box_content?: string;
    box_list_content?: string;
    create_a_temp_account_button_text?: string;
    verify_to_continue_button_text?: string;
    account_creation_limit?: number;
    warning_box_title_text?: string;
  };
  step_6_link_accounts?: {
    step_6_warning_box_content?: string;
    attention_box_title?: string;
    step_6_first_attention_box_content?: string;
    step_6_second_attention_box_content?: string;
    link_account_button_text?: string;
    verify_to_continue_button_text?: string;
  };
  step_final_form?: {
    account_details_header?: string;
    account_details_sub_text?: string;
    account_details_note_text?: string;
    required_text?: string;
    required_error_text?: string;
    email_main_label?: string;
    email_sub_label?: string;
    email_error_text?: string;
    date_main_label?: string;
    date_sub_label?: string;
    date_error_text?: string;
    affected_games_label?: string;
    game_title?: AccountRecoveryGameTitle[];
    affected_game_titles_error_text?: string;
    additional_details_label?: string;
    additional_details_sub_label?: string;
    additional_detail_error_text?: string;
    submit_button_text?: string;
    submit_error_text?: string;
  };
  success_step?: {
    success_content?: string;
    case_already_exists_content?: string;
    error_content?: string;
    success_header?: string;
    case_already_exists_header?: string;
    error_header?: string;
  };
  account_box?: {
    atvi_account_title?: string;
    linked_account_title?: string;
    system_labels?: AccountRecoverySystemLabel[];
  };
  assets?: Record<string, AccountRecoveryAsset | undefined>;
  self_service_paths?: {
    account_compromised_action?: { title?: string; href?: string };
    different_account_action?: { title?: string; href?: string };
    info?: string;
    title?: string;
    warning_icon?: AccountRecoveryAsset | null;
  };
  account_compromised_view?: {
    reason_options?: string[];
    acct_compromised_link?: { title?: string; href?: string };
    continue_request?: { title?: string; href?: string };
    sub_title?: string;
    title?: string;
  };
  different_account_view?: {
    "different_account_-issue"?: {
      section_title?: string;
      intro_description?: string;
      _metadata?: { uid?: string };
      accordion_items?: AccountRecoveryAccordionItem[];
    };
  }[];
}

export interface SingleArticleListBlock {
  $?: any;
  heading?: string;
  fragment_path?: ExperienceFragment[];
}

export interface FeaturedCtaBlock {
  $?: any;
  is_active?: boolean;
  image?: File | null;
  alt?: string;
  title?: string;
  entry_text2?: string;
  cta_txt?: string;
  url?: string;
  ext_url?: string;
  separate_tab?: YesNo;
}

export interface ArticlesAggregatorBlock {
  $?: any;
  game_selection?: string;
}

export interface ArticlesListBlock {
  $?: any;
  cat_name?: string;
  items?: { $?: any; page_path?: ArticlePage[] }[];
  i18n?: { $?: any; cs_updated?: string };
}

export interface ExperienceFragment {
  uid: string;
  $?: any;
  title: string;
  responsivegrid?: { articles_list: ArticlesListBlock }[];
}

export interface BasicArticleTextimageEntryBlock {
  $?: any;
  _metadata?: { uid?: string };
  items?: {
    $?: any;
    _metadata?: { uid?: string };
    layout?: string | null;
    image?: File | null;
    alt?: string;
    entry_text3?: string;
  }[];
}

export interface EmailChangeRequestAlertBox {
  $?: any;
  _metadata?: { uid?: string };
  common?: {
    $?: any;
    div_id?: string;
    border_color?: string;
    bg_color?: string;
    txt_color?: string;
    link_color?: string;
    link_hover_color?: string;
  };
  content?: {
    $?: any;
    msg?: string;
  };
  image?: {
    $?: any;
    imagewidth?: string;
  };
}

export interface EmailChangeRequestLink {
  title?: string;
  href?: string;
}

export interface EmailChangeRequestLoginResetBlock {
  $?: any;
  _metadata?: { uid?: string };
  atviloginbutton?: string;
  loginbutton?: string;
  carbutton?: string;
  atvipageurl?: EmailChangeRequestLink;
  fpapageurl?: EmailChangeRequestLink;
  fpapagenoaccessurl?: EmailChangeRequestLink;
  carpageurl?: EmailChangeRequestLink;
}

export interface AppBannerBlock {
  $?: any;
  _metadata?: { uid?: string };
  app_banner?: {
    $?: any;
    banner?: File | null;
    icon?: File | null;
    header?: string;
  };
}

export interface AppContainerBlock {
  $?: any;
  _metadata?: { uid?: string };
  title?: string;
}

export interface SupportArticleAccordionsBlock {
  $?: any;
  items?: { $?: any; header?: string; layout?: string; image?: File | null; alt?: string; entry_text2?: string }[];
}

export interface TableBlock {
  $?: any;
  table_data?: string;
}

export interface SupportArticleResourcesBlock {
  $?: any;
  items?: {
    $?: any;
    icon_image?: File | null;
    alt?: string;
    url?: string;
    url_ext?: string;
    icon_title?: string;
    separate_tab?: YesNo;
  }[];
  i18n?: { $?: any; cs_looking_for_more_help?: string };
}

export interface AtviHtmlBlock {
  $?: any;
  wrapper_el?: string;
  html_id?: string;
  css_classes?: string;
  html_content?: string;
  in_modal?: string;
}

export type Block =
  | {app_container: AppContainerBlock}
  | { alert_bar: AlertBarBlock }
  | { support_article_text: BasicArticleTextimageEntryBlock }
  | { alert_box: EmailChangeRequestAlertBox }
  | { log_in_reset: EmailChangeRequestLoginResetBlock }
  | { app_banner: AppBannerBlock }
  | { app_container: AppContainerBlock }
  | { accountrecovery_details: AccountRecoveryDetails }
  | { cf_carousel: CfCarouselBlock }
  | { cf_six_modules: CfSixModulesBlock }
  | { web_survey: WebSurveyBlock }
  | { maintenance_alert: MaintenanceAlertBlock }
  | { view_dropdown: ViewDropdownBlock }
  | { all_games_listing: AllGamesListingBlock }
  | { hero: HeroBlock }
  | { single_article_list: SingleArticleListBlock }
  | { featured_cta: FeaturedCtaBlock }
  | { articles_aggregator: ArticlesAggregatorBlock }
  | { privacy_banner: AemBlock }
  | { privacy_home: AemBlock }
  | { privacy_request: AemBlock }
  | { privacy_confirmation: AemBlock }
  | { privacy_error: AemBlock }
  | { contact_us_banner: AemBlock }
  | { contact_us_accordion: AemBlock }
  | { results_page_component: AemBlock }
  | { online_status: AemBlock }
  | { status_onlineservices: AemBlock }
  | { event_detail: AemBlock };

export type AemBlock = Record<string, any>;

export type ArticleBlock =
  | { basic_article_textimage_entry: BasicArticleTextimageEntryBlock }
  | { support_article_accordions: SupportArticleAccordionsBlock }
  | { table: TableBlock }
  | { support_article_resources: SupportArticleResourcesBlock }
  | { atvi_html: AtviHtmlBlock };

export interface BasePage {
  uid: string;
  $?: any;
  title: string;
  url?: string;
  page_properties?: {
    page_title?: string;
    twitter_card?: string;
    twitter_image?: File | null;
    facebook_share_image?: File | null;
    sso_enabled?: boolean;
    sso_site_id?: string;
    sso_locale?: string;
  };
  header?: SiteHeader[];
  footer?: SiteFooter[];
}

export interface Page extends BasePage {
  responsivegrid?: Block[];
}

export interface ArticlePage extends BasePage {
  article?: {
    $?: any;
    game_selection?: string;
    game_selection_two?: string;
    dimg?: File | null;
    mimg?: File | null;
    bg_alignment?: string;
    articletitle?: string;
    articlesubtitle?: string;
    author?: string;
    author_url?: string;
    external_url?: string;
    pub_date?: string;
    article_id?: string;
  };
  blogparsys?: ArticleBlock[];
}
