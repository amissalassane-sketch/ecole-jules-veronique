// Photos of the premises sent by the school (Dec 2026): empty classrooms, no
// children. WhatsApp originals, cropped to 4:5 and exported to WebP (≤ 71 KB).
// Alt texts describe what is visible only — no class level is assumed.
import chaises480 from '../assets/photos/salle-chaises-colorees-480.webp'
import chaises800 from '../assets/photos/salle-chaises-colorees-800.webp'
import tableauBureau480 from '../assets/photos/salle-tableau-bureau-480.webp'
import tableauBureau608 from '../assets/photos/salle-tableau-bureau-608.webp'
import coinColore480 from '../assets/photos/salle-coin-colore-480.webp'
import coinColore608 from '../assets/photos/salle-coin-colore-608.webp'
import tableauDecore480 from '../assets/photos/tableau-decore-480.webp'
import tableauDecore608 from '../assets/photos/tableau-decore-608.webp'
import bancs480 from '../assets/photos/salle-bancs-480.webp'
import bancs608 from '../assets/photos/salle-bancs-608.webp'

const photo = (small, large, largeWidth, alt, altEn) => ({
  src: small,
  srcSet: `${small} 480w, ${large} ${largeWidth}w`,
  alt,
  altEn,
})

export const schoolPhoto = photo(
  chaises480, chaises800, 800,
  'Salle de classe aux petites chaises colorées, guirlandes au plafond',
  'Classroom with small colourful chairs and garlands on the ceiling'
)

export const classroomGallery = [
  photo(tableauBureau480, tableauBureau608, 608,
    'Salle de classe avec tableaux écrits et bureau de l’enseignant',
    'Classroom with written chalkboards and the teacher’s desk'),
  photo(coinColore480, coinColore608, 608,
    'Coin de classe décoré, chaises colorées et tableau vert',
    'Decorated classroom corner with colourful chairs and a green board'),
  photo(tableauDecore480, tableauDecore608, 608,
    'Tableau vert encadré de motifs colorés et de guirlandes',
    'Green board framed with colourful patterns and garlands'),
  photo(bancs480, bancs608, 608,
    'Salle de classe avec bancs en bois et tableau vert',
    'Classroom with wooden benches and a green board'),
]
