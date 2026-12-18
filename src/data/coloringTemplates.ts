export interface ColoringTemplate {
  id: string;
  title: string;
  artist: string;
  image: string;
  width: number;
  height: number;
}

/**
 * Exclusively user-attached painting vector templates for «دست به قلم شو!»
 * All previous default templates (Great Wave, Sunflowers, The Scream, etc.) are removed.
 */
export const COLORING_TEMPLATES: ColoringTemplate[] = [
  {
    id: 'pearl_earring',
    title: 'دختری با گوشواره مروارید',
    artist: 'یوهانس ورمیر',
    image: '/assets/aistudio/photo_2026-12-05_19-23-35_675ccfbd.jpg',
    width: 800,
    height: 1140
  },
  {
    id: 'starry_night',
    title: 'شب پر ستاره',
    artist: 'وینسنت ون گوگ',
    image: '/assets/aistudio/photo_2026-12-05_19-23-34_78c0d512.jpg',
    width: 800,
    height: 634
  },
  {
    id: 'the_kiss',
    title: 'بوسه',
    artist: 'گوستاو کلیمت',
    image: '/assets/aistudio/photo_2026-12-05_19-23-32_1599ae50.jpg',
    width: 800,
    height: 1152
  },
  {
    id: 'monalisa',
    title: 'مونالیزا',
    artist: 'لئوناردو داوینچی',
    image: '/assets/aistudio/photo_2026-12-05_19-23-37_6d02451b.jpg',
    width: 800,
    height: 1135
  }
];
