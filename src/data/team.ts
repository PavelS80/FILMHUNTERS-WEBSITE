export type TeamRole = 'CEO' | 'LM' | 'SCOUT';

export interface TeamMember {
  name: string;
  role: TeamRole;
  email: string;
  phone: string;
  image: string;
}

const portrait = (slug: string) => `/images/team/${slug}.jpg`;

export const team: TeamMember[] = [
  {
    name: 'Pavel Špaček',
    role: 'CEO',
    email: 'pavel@filmhunters.cz',
    phone: '+420 608 966 700',
    image: portrait('pavel-spacek'),
  },
  {
    name: 'Jan Kubát',
    role: 'LM',
    email: 'kubat@filmhunters.cz',
    phone: '+420 775 912 928',
    image: portrait('jan-kubat'),
  },
  {
    name: 'Jan Ramba',
    role: 'LM',
    email: 'jan@filmhunters.cz',
    phone: '+420 737 669 544',
    image: portrait('jan-ramba'),
  },
  {
    name: 'Marie Veverková',
    role: 'LM',
    email: 'marie@filmhunters.cz',
    phone: '+420 778 521 321',
    image: portrait('marie-veverkova'),
  },
  {
    name: 'Matěj Dušek',
    role: 'LM',
    email: 'matej@filmhunters.cz',
    phone: '+420 607 773 593',
    image: portrait('matej-dusek'),
  },
  {
    name: 'Josef Sochor',
    role: 'LM',
    email: 'jo.sochor@gmail.com',
    phone: '+420 774 361 566',
    image: portrait('josef-sochor'),
  },
  {
    name: 'Radek Holub',
    role: 'SCOUT',
    email: 'radek@filmhunters.cz',
    phone: '+420 773 132 132',
    image: portrait('radek-holub'),
  },
  {
    name: 'Michal Šlosárek',
    role: 'SCOUT',
    email: 'mi.slosarek@gmail.com',
    phone: '+420 731 676 922',
    image: portrait('michal-slosarek'),
  },
];

export const company = {
  name: 'Film Hunters s.r.o.',
  address: 'Šimáčkova 1379/4',
  city: '170 00 Prague 7 — Holešovice',
  country: 'Czech Republic',
  email: 'hello@filmhunters.cz',
  phone: '+420 608 966 700',
  id: '28487397',
  vat: 'CZ28487397',
};
