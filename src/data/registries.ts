export type Registry = {
  country: string;
  code: string; // ISO 3166-1 alpha-2 for flagcdn.com
  name: string;
  url: string;
  cost: "free" | "paid";
  what: string;
};

export const registries: Registry[] = [
  { country: "France",      code: "fr", name: "Pappers",              url: "https://pappers.fr",                                                    cost: "free", what: "Annual reports, filings, ownership, financials" },
  { country: "UK",          code: "gb", name: "Companies House",      url: "https://find-and-update.company-information.service.gov.uk",            cost: "free", what: "Filings, accounts, directors, ownership" },
  { country: "Germany",     code: "de", name: "Unternehmensregister", url: "https://www.unternehmensregister.de",                                   cost: "free", what: "Annual reports, filings, court register" },
  { country: "Netherlands", code: "nl", name: "KVK",                  url: "https://www.kvk.nl",                                                    cost: "free", what: "Company info, filings, ownership" },
  { country: "Italy",       code: "it", name: "Registro Imprese",     url: "https://www.registroimprese.it",                                        cost: "free", what: "Filings, accounts, company info" },
  { country: "Spain",       code: "es", name: "BORME",                url: "https://www.boe.es/diario_borme/",                                      cost: "free", what: "Official gazette, company registrations, filings" },
  { country: "Sweden",      code: "se", name: "Bolagsverket",         url: "https://bolagsverket.se",                                               cost: "free", what: "Annual reports, filings, company info" },
  { country: "Belgium",     code: "be", name: "CBE",                  url: "https://kbopub.economie.fgov.be",                                       cost: "free", what: "Company info, filings, ownership" },
  { country: "Austria",     code: "at", name: "Firmenbuch",           url: "https://justizonline.gv.at",                                            cost: "free", what: "Court register, filings, company info" },
  { country: "Denmark",     code: "dk", name: "CVR",                  url: "https://cvr.dk",                                                        cost: "free", what: "Filings, accounts, ownership, company info" },
  { country: "Finland",     code: "fi", name: "PRH",                  url: "https://www.prh.fi",                                                    cost: "free", what: "Trade register, filings, annual reports" },
  { country: "Poland",      code: "pl", name: "KRS",                  url: "https://ekrs.ms.gov.pl",                                                cost: "free", what: "Court register, filings, company info" },
  { country: "Norway",      code: "no", name: "Brønnøysund",          url: "https://www.brreg.no",                                                  cost: "free", what: "Filings, accounts, ownership" },
  { country: "Switzerland", code: "ch", name: "Zefix",                url: "https://www.zefix.ch",                                                  cost: "free", what: "Commercial register, company info" },
  { country: "Portugal",    code: "pt", name: "Racius",               url: "https://www.racius.com",                                                cost: "free", what: "Company info, filings, financials" },
  { country: "Luxembourg",  code: "lu", name: "LBR",                  url: "https://www.lbr.lu",                                                    cost: "paid", what: "Official register, filings, accounts — no free alternative" },
  { country: "Ireland",     code: "ie", name: "CRO",                  url: "https://www.cro.ie",                                                    cost: "free", what: "Filings, accounts, directors" },
  { country: "Czechia",     code: "cz", name: "Justice.cz",           url: "https://or.justice.cz",                                                 cost: "free", what: "Court register, filings, annual reports" },
];
