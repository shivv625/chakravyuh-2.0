export interface Patron {
  id: number;
  serial: string;
  name: string;
  designation: string;
  institution: string;
  photoUrl: string;
  photoPosition?: string;
}

export const PATRONS: Patron[] = [
  {
    id: 1,
    serial: 'PATRON 01',
    name: 'Prof. (Dr.) Satya Prakash Panda',
    designation: 'Honorable Chairman',
    institution: 'GITA Autonomous College',
    photoUrl: '/patronage/01-satya-prakash-panda.png',
    photoPosition: '50% 18%',
  },
  {
    id: 2,
    serial: 'PATRON 02',
    name: 'Prof. (Dr.) Chandradhwaj Panda',
    designation: 'Honorable Secretary',
    institution: 'GITA Autonomous College',
    photoUrl: '/patronage/02-chandradhwaj-panda.png',
    photoPosition: '50% 18%',
  },
  {
    id: 3,
    serial: 'PATRON 03',
    name: 'Prof. Dr. M.K. Roul',
    designation: 'Principal',
    institution: 'GITA Autonomous College',
    photoUrl: '/patronage/03-mk-roul.png',
    photoPosition: '50% 20%',
  },
  {
    id: 4,
    serial: 'PATRON 04',
    name: 'Prof. Dr. P.K. Rautray',
    designation: 'Dean Administration',
    institution: 'GITA Autonomous College',
    photoUrl: '/patronage/04-pk-rautray.jpg',
    photoPosition: '36% 18%',
  },
];
