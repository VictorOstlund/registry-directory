export type Continent = "Europe" | "North America" | "South America" | "Asia" | "Africa" | "Oceania";

export type Registry = {
  country: string;
  code: string; // ISO 3166-1 alpha-2 for flagcdn.com
  name: string;
  url: string;
  altName?: string;
  altUrl?: string;
  what: string;
  continent: Continent;
};

export const continentOrder: Continent[] = [
  "Europe",
  "North America",
  "South America",
  "Asia",
  "Africa",
  "Oceania",
];

export const continentEmoji: Record<Continent, string> = {
  "Europe": "\u{1F30D}",
  "North America": "\u{1F30E}",
  "South America": "\u{1F30E}",
  "Asia": "\u{1F30F}",
  "Africa": "\u{1F30D}",
  "Oceania": "\u{1F30F}",
};

export const registries: Registry[] = [
  // ─── Europe (42) ───────────────────────────────────────────────────────────
  { country: "Albania",                 code: "al", name: "QKB",                   url: "https://qkb.gov.al",                                            what: "Company registration, filings, ownership",                   continent: "Europe" },
  { country: "Andorra",                 code: "ad", name: "Registre de Societats", url: "https://www.registresocietats.ad",                               what: "Commercial register, company info",                          continent: "Europe" },
  { country: "Austria",                 code: "at", name: "Firmenbuch",            url: "https://justizonline.gv.at",                                     what: "Court register — basic search free, extracts paid",            continent: "Europe" },
  { country: "Belarus",                 code: "by", name: "EGR",                   url: "https://egr.gov.by",                                             what: "Unified state register, company info",                        continent: "Europe" },
  { country: "Belgium",                 code: "be", name: "CBE",                   url: "https://kbopub.economie.fgov.be",                                altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=be", what: "Company info, filings, ownership",                           continent: "Europe" },
  { country: "Bosnia and Herzegovina",  code: "ba", name: "Bizreg",               url: "https://bizreg.pravosudje.ba",                                            what: "Business registry, company info, filings",                    continent: "Europe" },
  { country: "Bulgaria",                code: "bg", name: "\u0422\u044A\u0440\u0433\u043E\u0432\u0441\u043A\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u044A\u0440",    url: "https://portal.registryagency.bg",                               what: "Commercial register, filings, company info",                  continent: "Europe" },
  { country: "Croatia",                 code: "hr", name: "Sudski registar",       url: "https://sudreg.pravosudje.hr",                                   what: "Court register, filings, company info",                       continent: "Europe" },
  { country: "Cyprus",                  code: "cy", name: "DRCOR",                url: "https://efiling.drcor.mcit.gov.cy",                               what: "Company registration, filings, directors",                    continent: "Europe" },
  { country: "Czechia",                 code: "cz", name: "Justice.cz",           url: "https://or.justice.cz",                                           what: "Court register, filings, annual reports",                     continent: "Europe" },
  { country: "Denmark",                 code: "dk", name: "CVR",                  url: "https://cvr.dk",                                                  what: "Filings, accounts, ownership, company info",                  continent: "Europe" },
  { country: "Estonia",                 code: "ee", name: "\u00C4riregister",           url: "https://ariregister.rik.ee",                                      what: "Commercial register, filings, annual reports",                 continent: "Europe" },
  { country: "Finland",                 code: "fi", name: "PRH",                  url: "https://www.prh.fi",                                              what: "Search free, official extracts paid",                     continent: "Europe" },
  { country: "France",                  code: "fr", name: "Pappers",              url: "https://pappers.fr",                                              altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=fr", what: "Annual reports, filings, ownership, financials",               continent: "Europe" },
  { country: "Germany",                 code: "de", name: "Unternehmensregister", url: "https://www.unternehmensregister.de",                             altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=de", what: "Search free, official court extracts paid",                     continent: "Europe" },
  { country: "Greece",                  code: "gr", name: "GEMI",                 url: "https://www.businessregistry.gr",                                 what: "Company register — search free, document downloads paid",     continent: "Europe" },
  { country: "Hungary",                 code: "hu", name: "e-C\u00E9gjegyz\u00E9k",         url: "https://e-cegjegyzek.hu",                                         what: "Court register, company info, filings",                       continent: "Europe" },
  { country: "Iceland",                 code: "is", name: "Fyrirt\u00E6kjaskr\u00E1",       url: "https://www.fyrirtaekjaskra.is",                                  what: "Company register, filings, ownership",                        continent: "Europe" },
  { country: "Ireland",                 code: "ie", name: "CRO",                  url: "https://www.cro.ie",                                              what: "Company search free, document downloads paid",                continent: "Europe" },
  { country: "Italy",                   code: "it", name: "Registro Imprese",     url: "https://www.registroimprese.it",                                  altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=it", what: "Basic search free, document downloads paid",                  continent: "Europe" },
  { country: "Latvia",                  code: "lv", name: "UR",                   url: "https://www.ur.gov.lv",                                           what: "Enterprise register, filings, company info",                  continent: "Europe" },
  { country: "Liechtenstein",           code: "li", name: "Handelsregister",      url: "https://www.handelsregister.li",                                  what: "Commercial register, company info",                          continent: "Europe" },
  { country: "Lithuania",               code: "lt", name: "Registr\u0173 centras",     url: "https://rekvizitai.vz.lt",                                        what: "Company register, filings, financial data",                   continent: "Europe" },
  { country: "Luxembourg",              code: "lu", name: "LBR",                  url: "https://www.lbr.lu",                                              altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=lu", what: "Official register, filings, accounts \u2014 no free alternative",   continent: "Europe" },
  { country: "Malta",                   code: "mt", name: "MBR",                  url: "https://mbr.mt",                                                  what: "Company registration, filings, directors",                    continent: "Europe" },
  { country: "Moldova",                 code: "md", name: "ASP",                  url: "https://www.asp.gov.md",                                          what: "State register, company info, filings",                      continent: "Europe" },
  { country: "Monaco",                  code: "mc", name: "RCI",                  url: "https://rci.gouv.mc",                                             what: "Commercial and industrial register, company info",            continent: "Europe" },
  { country: "Montenegro",              code: "me", name: "CRPS",                 url: "https://www.crps.me",                                             what: "Business registry, company info, filings",                    continent: "Europe" },
  { country: "Netherlands",             code: "nl", name: "KVK",                  url: "https://www.kvk.nl",                                              altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=nl", what: "Basic search free, company extracts paid",                    continent: "Europe" },
  { country: "North Macedonia",         code: "mk", name: "Central Register",    url: "https://www.crm.com.mk",                                          what: "Company register, filings, financial data",                   continent: "Europe" },
  { country: "Norway",                  code: "no", name: "Br\u00F8nn\u00F8ysund",          url: "https://www.brreg.no",                                            what: "Filings, accounts, ownership",                               continent: "Europe" },
  { country: "Poland",                  code: "pl", name: "KRS",                  url: "https://ekrs.ms.gov.pl",                                          what: "Court register, filings, company info",                       continent: "Europe" },
  { country: "Portugal",                code: "pt", name: "Racius",               url: "https://www.racius.com",                                          what: "Company info, filings, financials",                          continent: "Europe" },
  { country: "Romania",                 code: "ro", name: "ONRC",                 url: "https://www.onrc.ro",                                             what: "Basic info free, official documents and extracts paid",       continent: "Europe" },
  { country: "Serbia",                  code: "rs", name: "APR",                  url: "https://www.apr.gov.rs",                                          what: "Business registers, filings, financial reports",              continent: "Europe" },
  { country: "Slovakia",                code: "sk", name: "Obchodn\u00FD register",    url: "https://www.orsr.sk",                                             what: "Commercial register, filings, company info",                  continent: "Europe" },
  { country: "Slovenia",                code: "si", name: "AJPES",                url: "https://www.ajpes.si",                                            what: "Business register, financial data, filings",                  continent: "Europe" },
  { country: "Spain",                   code: "es", name: "BORME",                url: "https://www.boe.es/diario_borme/",                                altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=es", what: "Official gazette, company registrations, filings",            continent: "Europe" },
  { country: "Sweden",                  code: "se", name: "Bolagsverket",         url: "https://bolagsverket.se",                                         what: "Basic lookup free, annual reports and extracts paid",          continent: "Europe" },
  { country: "Switzerland",             code: "ch", name: "Zefix",                url: "https://www.zefix.ch",                                            altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=ch", what: "Commercial register, company info",                          continent: "Europe" },
  { country: "UK",                      code: "gb", name: "Companies House",      url: "https://find-and-update.company-information.service.gov.uk",      altName: "Pappers International", altUrl: "https://www.pappers.in/search?country=gb", what: "Filings, accounts, directors, ownership",                    continent: "Europe" },
  { country: "Ukraine",                 code: "ua", name: "USR",                  url: "https://usr.minjust.gov.ua",                                      what: "Unified state register, company info, filings",               continent: "Europe" },

  // ─── North America ─────────────────────────────────────────────────────────
  { country: "Canada",            code: "ca", name: "Corporations Canada",  url: "https://ised-isde.canada.ca/cc-rc",                   what: "Federal incorporations, directors, filings",        continent: "North America" },
  { country: "Costa Rica",        code: "cr", name: "Registro Nacional",    url: "https://www.rnpdigital.com",                          what: "Company register — search and document fees apply",  continent: "North America" },
  { country: "Dominican Republic",code: "do", name: "DGII",                url: "https://dgii.gov.do",                                 what: "Tax and company register, RNC lookup",              continent: "North America" },
  { country: "El Salvador",       code: "sv", name: "CNR",                 url: "https://www.cnr.gob.sv",                              what: "Commercial register, company filings",              continent: "North America" },
  { country: "Guatemala",         code: "gt", name: "Registro Mercantil",  url: "https://registromercantil.gob.gt",                    what: "Company register, filings",                        continent: "North America" },
  { country: "Honduras",          code: "hn", name: "IP Honduras",         url: "https://ip.gob.hn",                                   what: "Commercial register, company info",                 continent: "North America" },
  { country: "Jamaica",           code: "jm", name: "Companies Office",    url: "https://www.orcjamaica.com",                          what: "Company register, filings, directors",              continent: "North America" },
  { country: "Mexico",            code: "mx", name: "RPP",                 url: "https://rpc.economia.gob.mx",                                  what: "Company registrations — fees for searches and filings", continent: "North America" },
  { country: "Panama",            code: "pa", name: "Registro P\u00FAblico",    url: "https://www.registro-publico.gob.pa",                 what: "Company register — fees for document access",        continent: "North America" },
  { country: "Trinidad and Tobago",code: "tt",name: "Companies Registry",  url: "https://rgd.legalaffairs.gov.tt",                     what: "Company register, filings",                        continent: "North America" },
  { country: "USA (Federal)",     code: "us", name: "SEC EDGAR",           url: "https://edgar.sec.gov",                               what: "Public company filings, 10-K, 10-Q, ownership",    continent: "North America" },
  { country: "USA (States)",      code: "us", name: "OpenCorporates",      url: "https://opencorporates.com",                          what: "Aggregated US state registrations, company data",   continent: "North America" },

  // ─── South America ─────────────────────────────────────────────────────────
  { country: "Argentina",   code: "ar", name: "IGJ",                        url: "https://www.argentina.gob.ar/justicia/igj",                                  what: "Company register, filings",                        continent: "South America" },
  { country: "Bolivia",     code: "bo", name: "SEPREC",                     url: "https://www.seprec.gob.bo",                           what: "Commercial register, company info",                 continent: "South America" },
  { country: "Brazil",      code: "br", name: "Receita Federal (CNPJ)",     url: "https://solucoes.receita.fazenda.gov.br/Servicos/cnpjreva/cnpjreva_solicitacao.asp", what: "Company register, CNPJ lookup, filings", continent: "South America" },
  { country: "Chile",       code: "cl", name: "Registro de Comercio",       url: "https://www.conservador.cl/portal/indice_comercio",                       what: "Company register — document access requires fees",  continent: "South America" },
  { country: "Colombia",    code: "co", name: "RUES",                       url: "https://rues.org.co",                        what: "Unified business register, company info",           continent: "South America" },
  { country: "Ecuador",     code: "ec", name: "Superintendencia",           url: "https://appscvs.supercias.gob.ec",                    what: "Company filings, financial data",                   continent: "South America" },
  { country: "Paraguay",    code: "py", name: "SUACE",                      url: "https://www.suace.gov.py",                            what: "Business registration portal",                     continent: "South America" },
  { country: "Peru",        code: "pe", name: "SUNARP",                     url: "https://sunarp.gob.pe",                               what: "Company register — search and document fees apply",  continent: "South America" },
  { country: "Uruguay",     code: "uy", name: "RPU",                        url: "https://www.dgr.gub.uy",                                  what: "Company register, filings",                        continent: "South America" },
  { country: "Venezuela",   code: "ve", name: "SAREN",                      url: "https://www.saren.gob.ve",                            what: "Commercial register, company info",                 continent: "South America" },

  // ─── Asia ──────────────────────────────────────────────────────────────────
  { country: "Bangladesh",   code: "bd", name: "RJSC",                url: "https://roc.portal.gov.bd",                       what: "Company register, filings, directors",               continent: "Asia" },
  { country: "China",        code: "cn", name: "SAMR",                url: "https://gsxt.samr.gov.cn",                        what: "Business registration, credit info",                 continent: "Asia" },
  { country: "Hong Kong",    code: "hk", name: "CR eSearch",          url: "https://icris.cr.gov.hk",                         what: "Basic search free, document downloads paid",       continent: "Asia" },
  { country: "India",        code: "in", name: "MCA21",               url: "https://www.mca.gov.in",                        what: "Basic info free, document downloads paid",          continent: "Asia" },
  { country: "Indonesia",    code: "id", name: "AHU",                 url: "https://ahu.go.id",                               what: "Company register, legal entity data",               continent: "Asia" },
  { country: "Israel",       code: "il", name: "Rasham",              url: "https://ica.justice.gov.il",                       what: "Company register, filings",                        continent: "Asia" },
  { country: "Japan",        code: "jp", name: "NTA Corporate",       url: "https://houjin-bangou.nta.go.jp",                 what: "Corporate number, company info",                   continent: "Asia" },
  { country: "Kazakhstan",   code: "kz", name: "E-Gov Business",      url: "https://egov.kz",                                 what: "Business register, company info",                   continent: "Asia" },
  { country: "Malaysia",     code: "my", name: "SSM",                 url: "https://ssm.com.my",                              what: "Company info and extracts require payment",         continent: "Asia" },
  { country: "Pakistan",     code: "pk", name: "SECP",                url: "https://eservices.secp.gov.pk",                   what: "Company register, filings, directors",              continent: "Asia" },
  { country: "Philippines",  code: "ph", name: "SEC Philippines",     url: "https://www.sec.gov.ph",                          what: "Company register, filings, reports",                continent: "Asia" },
  { country: "Saudi Arabia", code: "sa", name: "MC",                  url: "https://mc.gov.sa",                               what: "Commercial register, company info",                 continent: "Asia" },
  { country: "Singapore",    code: "sg", name: "ACRA BizFile",        url: "https://bizfile.acra.gov.sg",                     what: "Basic search free, company profiles paid",          continent: "Asia" },
  { country: "South Korea",  code: "kr", name: "DART",                url: "https://dart.fss.or.kr",                          what: "Listed company filings, financial data",            continent: "Asia" },
  { country: "Sri Lanka",    code: "lk", name: "DRCR",                url: "https://www.drc.gov.lk",                          what: "Company register, filings",                        continent: "Asia" },
  { country: "Taiwan",       code: "tw", name: "GCIS",                url: "https://gcis.nat.gov.tw",                         what: "Company register, business info",                   continent: "Asia" },
  { country: "Thailand",     code: "th", name: "DBD",                 url: "https://dbdregistry.dbd.go.th",                   what: "Business register, company info",                   continent: "Asia" },
  { country: "Turkey",       code: "tr", name: "MERSIS",              url: "https://mersis.gtb.gov.tr",                       what: "Central trade register, company info",              continent: "Asia" },
  { country: "UAE",          code: "ae", name: "UAE Business Register",url: "https://ner.economy.ae",                what: "Business register — fees for detailed company info", continent: "Asia" },
  { country: "Uzbekistan",   code: "uz", name: "My.Gov.uz",           url: "https://my.gov.uz",                               what: "Business register, company info",                   continent: "Asia" },
  { country: "Vietnam",      code: "vn", name: "NBRS",                url: "https://dangkykinhdoanh.gov.vn",                  what: "Business register, company info",                   continent: "Asia" },

  // ─── Africa ────────────────────────────────────────────────────────────────
  { country: "Botswana",     code: "bw", name: "CIPA",              url: "https://www.cipa.co.bw",                           what: "Company register, IP filings",                     continent: "Africa" },
  { country: "Egypt",        code: "eg", name: "GAFI",              url: "https://investinegypt.gov.eg",                     what: "Company register, investment data",                 continent: "Africa" },
  { country: "Ethiopia",     code: "et", name: "Trade Register",    url: "https://trade.gov.et",                             what: "Business register (limited online)",                continent: "Africa" },
  { country: "Ghana",        code: "gh", name: "ORC",               url: "https://orc.gov.gh",                               what: "Company register, filings",                        continent: "Africa" },
  { country: "Kenya",        code: "ke", name: "BRS",               url: "https://brs.go.ke",                                what: "Business register — search and extract fees apply", continent: "Africa" },
  { country: "Mauritius",    code: "mu", name: "CBRD",              url: "https://companies.govmu.org",                      what: "Company register, filings, directors",              continent: "Africa" },
  { country: "Morocco",      code: "ma", name: "RC",                url: "https://rc.ompic.ma",                              what: "Commercial register, company info",                 continent: "Africa" },
  { country: "Nigeria",      code: "ng", name: "CAC",               url: "https://search.cac.gov.ng",                        what: "Company register — search and document fees apply", continent: "Africa" },
  { country: "Rwanda",       code: "rw", name: "RDB",               url: "https://rdb.rw",                                   what: "Business registration, company info",               continent: "Africa" },
  { country: "Senegal",      code: "sn", name: "APIX",              url: "https://www.apix.sn",                              what: "Business register, investment info",                continent: "Africa" },
  { country: "South Africa", code: "za", name: "CIPC",              url: "https://www.cipc.co.za",                               what: "Basic search free, company extracts paid",          continent: "Africa" },
  { country: "Tanzania",     code: "tz", name: "BRELA",             url: "https://www.brela.go.tz",                              what: "Business register, company info",                   continent: "Africa" },
  { country: "Tunisia",      code: "tn", name: "Registre National", url: "https://www.registre-entreprises.tn",              what: "Company register, filings",                        continent: "Africa" },
  { country: "Uganda",       code: "ug", name: "URSB",              url: "https://ursb.go.ug",                               what: "Business register, company info",                   continent: "Africa" },

  // ─── Oceania ───────────────────────────────────────────────────────────────
  { country: "Australia",    code: "au", name: "ASIC",               url: "https://connectonline.asic.gov.au",                what: "Basic search free, company extracts and filings paid", continent: "Oceania" },
  { country: "Fiji",         code: "fj", name: "Registrar of Companies", url: "https://www.fiji.gov.fj",                     what: "Company register, filings",                        continent: "Oceania" },
  { country: "New Zealand",  code: "nz", name: "Companies Office",  url: "https://companies-register.companiesoffice.govt.nz", what: "Company register, filings, directors, shareholders", continent: "Oceania" },
  { country: "Papua New Guinea", code: "pg", name: "IPA",           url: "https://www.ipa.gov.pg",                           what: "Company register, business names",                  continent: "Oceania" },
];
