export type Race = {
  name: string
  date: string
  displayDate?: string
  location: string
  type: "road" | "trail" | "ultra" | "multi-stage-trail"
  distance?: string
  link?: string
}

export const races: Race[] = [
  { name: "Kapetanov Trail", date: "2027-01-17", displayDate: "17 Jan 2027", location: "Kumbor, HN", type: "trail", distance: "8K", link: "https://live.3hercegnovi.me/event/CPT27/register" },

  { name: "Podgorička Desetka", date: "2026-01-25", displayDate: "25 Jan 2026", location: "Podgorica", type: "road", distance: "10K", link: "https://live.3hercegnovi.me/event/PD26/register" },

  { name: "LoveRun Podgorica", date: "2027-02-7", displayDate: "7 Feb 2027", location: "Podgorica", type: "road", distance: "5K / 10K", link: "https://live.3hercegnovi.me/event/LR27/register" },

  { name: "Durmitor Winter Run", date: "2027-02-27", displayDate: "27 Feb 2027", location: "Žabljak", type: "trail", distance: "11K", link: "https://durmitorsky.run/course/winter-race" },

  { name: "Ultra-maraton Montenegro 2026", date: "2026-03-29", displayDate: "29 Mar 2026", location: "Podgorica", type: "ultra", distance: "3K / 5K / 10K / 21K / 50K", link: "https://live.3hercegnovi.me/event/PUM26/register" },

  { name: "Riverside Run", date: "2026-04-05", displayDate: "5 Apr 2026", location: "Danilovgrad", type: "road", distance: "21K", link: "https://live.3hercegnovi.me/event/DG26/register" },

  { name: "Ostrog Half Marathon", date: "2027-04-11", displayDate: "11 Apr 2027", location: "Nikšić", type: "road", distance: "21K", link: "https://ostroskipolumaraton.com/" },

  { name: "BU2 Island Mini Trail", date: "2026-04-19", displayDate: "19 Apr 2026", location: "Budva", type: "trail", distance: "2.88K / 5.8K", link: "https://budva3.me/bu2-island-mini-trail-2026/" },

  { name: "Boka Bay Trail", date: "2027-04-24", displayDate: "24–25 Apr 2027", location: "Kotor", type: "trail", distance: "7.5K / 16K / 34K / 60K / 83K", link: "https://www.bokabaytrail.com" },

  { name: "Last One Standing", date: "2026-05-09", displayDate: "9 May 2026", location: "Podgorica", type: "ultra", distance: "Backyard", link: "https://lastonestanding.run/" },

  { name: "Bijelo Polje Half Marathon", date: "2026-05-21", displayDate: "21 May 2026", location: "Bijelo Polje", type: "road", distance: "Kids / 21.1K", link: "https://runtrace.net/?event=bp2026" },

  { name: "One Run Montenegro", date: "2026-05-23", displayDate: "23 May 2026", location: "Herceg Novi", type: "road", distance: "1K / 5K / 10K / 21K", link: "https://onerunmontenegro.com/" },

  { name: "Plav Run", date: "2026-05-30", displayDate: "30 May 2026", location: "Plav", type: "road", distance: "5K / 10K / 21K", link: "https://plav.run/" },

  { name: "Lovćen Trail Run", date: "2026-05-30", displayDate: "30 May 2026", location: "Cetinje", type: "trail", distance: "6K / 20K / 38K", link: "https://cetinjetravel.wixstudio.com/website-24/blank" },

  { name: "Sinjavina Skyrace", date: "2026-06-06", displayDate: "6 Jun 2026", location: "Mojkovac", type: "trail", distance: "10K / 40K", link: "https://sinjavinaskyrace.me/" },

  { name: "Summer Race Plužine", date: "2026-06-27", displayDate: "27 Jun 2026", location: "Plužine", type: "road", distance: "6K", link: "https://live.3hercegnovi.me/event/SR26" },

  { name: "Last One Alive", date: "2026-06-27", displayDate: "27 Jun 2026", location: "Gusinje", type: "ultra", distance: "Backyard", link: "https://www.facebook.com/profile.php?id=61560225414312&ref=PROFILE_EDIT_xav_ig_profile_page_web#" },

  { name: "Durmitor Trail Run", date: "2026-07-10", displayDate: "11–12 Jul 2026", location: "Žabljak", type: "trail", distance: "5K / 10K / 21K / 42K / 65K", link: "https://www.durmitortrail.run/" },

  { name: "Bjelasica Trail", date: "2026-08-08", displayDate: "8–9 Aug 2026", location: "Kolašin", type: "trail", distance: "12K / 23K / 40K / 60K", link: "https://bjelasicatrail.me" },

  { name: "Berane Run", date: "2026-08-15", displayDate: "16 Aug 2026", location: "Berane", type: "road", distance: "3K / 6K / 21K", link: "https://berane.run/" },

  { name: "Vučje Mountain Run", date: "2026-08-23", displayDate: "23 Aug 2026", location: "Vučje", type: "trail", distance: "6K / 8K", link: "https://live.3hercegnovi.me/event/VMR26/register" },

  { name: "Durmitor Sky Race", date: "2026-09-05", displayDate: "5 Sep 2026", location: "Žabljak", type: "trail", distance: "16K / 33K", link: "https://durmitorsky.run/" },

  { name: "Durrador Urban OCR", date: "2026-09-05", displayDate: "5 Sep 2026", location: "Nikšić", type: "trail", distance: "10K", link: "https://www.facebook.com/durrador/?locale=sr_RS" },

  { name: "Global Limits - Peaks of the Balkan", date: "2026-09-11", displayDate: "11–19 Sep 2026", location: "Plav", type: "multi-stage-trail", distance: "200K (6 Stages)", link: "https://www.global-limits.com/peaks-of-the-balkan" },

  { name: "Nikšić Liberation Race", date: "2026-09-13", displayDate: "13 Sep 2026", location: "Nikšić", type: "road", distance: "3.2K / 6.5K", link: "https://www.3hn.live/event/NK26/participants" },

  { name: "Prokletije Trail", date: "2026-09-19", displayDate: "19 Sep 2026", location: "Plav", type: "trail", distance: "10K / 29K / 50K", link: "https://www.avaibooksports.com/inscripcion/prokletije-trail-2026/" },

  { name: "Croatia–Montenegro Trail Challenge", date: "2026-09-20", displayDate: "20–26 Sep 2026", location: "Dubrovnik", type: "multi-stage-trail", distance: "96K (5 Stages)", link: "https://www.trailtobealive.fr/croatie-montenegro-trail-challenge/" },

  { name: "Fun Run Gorica", date: "2026-10-04", displayDate: "4 Oct 2026", location: "Podgorica", type: "road", distance: "10K", link: "https://live.3hercegnovi.me/event/FRG26/register" },

  { name: "Herceg Novi Liberation Race", date: "2026-10-25", displayDate: "25 Oct 2026", location: "Herceg Novi", type: "road", distance: "5K", link: "https://api.3hn.live/event/TO26/register" },

  { name: "Podgorica Millennium Run", date: "2027-11-07", displayDate: "7 Nov 2027", location: "Podgorica", type: "road", distance: "5K / 10K / 21K / 42K", link: "https://www.podgorica.run/" },

  { name: "Cetinje Liberation Race", date: "2026-11-12", displayDate: "12 Nov 2026", location: "Cetinje", type: "road", distance: "4K", link: "https://www.cetinje.me/cetinje/site_mne/public/index.php/index/artikli?id=3521" },

  { name: "Lovćen SkyRace", date: "2026-11-28", displayDate: "28 Nov 2026", location: "Kotor", type: "trail", distance: "30K / 2200m+", link: "https://ssklovcenkotor.com/" },

  { name: "Festive Run 2026", date: "2026-12-06", displayDate: "6 Dec 2026", location: "Luštica Bay, Tivat", type: "road", distance: "Kids / 5K", link: "https://live.3hercegnovi.me/event/FR26/register" },

  { name: "Boka Marathon", date: "2027-11-12", displayDate: "11–12 Dec 2027", location: "Tivat–Kotor", type: "road", distance: "5K / 10K / 21K / 42K", link: "https://bokamarathon.com/" },

  { name: "Podgorica Liberation Race", date: "2026-12-18", displayDate: "18 Dec 2026", location: "Podgorica", type: "road", distance: "3K / 5K", link: "https://sport.podgorica.me/decembar-u-podgorici-jos-jednom-u-znaku-sporta/" },

  { name: "Adria Motion", date: "2026-12-27", displayDate: "27 Dec 2026", location: "Budva", type: "road", distance: "5K / 10K", link: "https://www.avaibooksports.com/inscripcion/adria-motion-2026/" },

  { name: "Portonovi New Year's Run", date: "2027-01-02", displayDate: "2 Jan 2027", location: "Portonovi, HN", type: "road", distance: "Kids / 5K", link: "https://live.3hercegnovi.me/event/NY27/register" },
]
export function getRaceSlug(race: Race) {
  return race.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}