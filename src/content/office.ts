export const officeLocation = {
  country: "IR",
  region: "گیلان",
  city: "رشت",
  street: "چهارراه میکاییل، جنب کوچهٔ یاس، ساختمان واحدهای فناور",
} as const;

export const officeCopy = {
  fa: {
    title: "دفتر ما در رشت",
    address: `${officeLocation.region}، ${officeLocation.city}، ${officeLocation.street}`,
  },
  en: {
    title: "Our office in Rasht",
    address: "Technology Units Building, next to Yas Alley, Mikaeil Crossroads, Rasht, Gilan, Iran",
  },
  it: {
    title: "Il nostro ufficio a Rasht",
    address: "Edificio delle unità tecnologiche, accanto a vicolo Yas, incrocio Mikaeil, Rasht, Gilan, Iran",
  },
} as const;
