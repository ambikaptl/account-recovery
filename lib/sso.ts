
const REGIONAL = new Set(["en-gb", "en-au", "fr-be", "pt-br", "zh-cn", "zh-tw"]);

export function ssoLocale(code = "en-us") {
  const locale = code.toLowerCase();
  if (REGIONAL.has(locale)) return locale.replace("-", "_");
  const language = locale.split("-")[0];
  return language === "nb" ? "no" : language;
}

function ssoOrigin(href: string) {
  return "https://dev-xo-client.activision.com";

}

export function ssoLinks(href: string, locale?: string) {
  const origin = ssoOrigin(href);
  const redirectUrl = encodeURIComponent(href);
  return {
    logIn: `${origin}/auth/v1/xLogin/init?redirectUrl=${redirectUrl}&locale=${ssoLocale(locale)}`,
    logOut: `${origin}/auth/v1/xLogout?redirectUrl=${redirectUrl}`,
    myAccount: href.includes("test") ? "https://profile-dev.callofduty.com/" : "https://profile.callofduty.com/",
  };
}

const SESSION_COOKIES = ["psapi", "X-xo-vtkn"];

export const isLoggedIn = (cookie: string) =>
  cookie.split(";").some((pair) => {
    const [name, value] = pair.trim().split("=");
    return SESSION_COOKIES.includes(name) && Boolean(value);
  });

export function clearSsoCookies() {
  for (const name of [...SESSION_COOKIES, "ACT_SSO_COOKIE", "X-xo-atkn", "X-xo-rtkn"]) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.activision.com;`;
  }
}

export const psApiOrigin = (href: string) =>
   "https://stage-psapi.infra-ext.activision.com";
