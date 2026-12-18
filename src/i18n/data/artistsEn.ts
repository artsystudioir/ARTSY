import type { Artist, ArtistNotableWork } from '../../data/artists';
import type { AppLanguage } from '../LanguageContext';
import { ART_STYLES_EN } from './artStylesEn';

export interface ArtistWorkEn {
  title: string;
  year: string;
  medium: string;
  museum: string;
  description: string;
}

export interface ArtistEn {
  name: string;
  lifespan: string;
  origin: string;
  movement: string;
  summary: string;
  biography: string[];
  works: Record<string, ArtistWorkEn>;
  tags: string[];
}

export const ARTISTS_EN: Record<string, ArtistEn> = {
  van_gogh: {
    name: 'Vincent van Gogh',
    lifespan: '1853 – 1890',
    origin: 'Netherlands',
    movement: 'Post-Impressionism',
    summary:
      'Dutch Post-Impressionist painter whose passionate brushwork and radiant colors transformed the course of modern art.',
    biography: [
      'Born in Zundert in 1853, Vincent Willem van Gogh worked in art galleries and served as a lay preacher among Belgian coal miners before dedicating himself to painting at twenty-seven—an experience that forged his lifelong empathy with working people.',
      'His early Dutch period favored dark, earthy Social Realism culminating in "The Potato Eaters." Moving to Paris in 1886 introduced him to Impressionism and Japanese woodblock prints, flooding his palette with vivid light.',
      'Spending his final years in Arles and Saint-Rémy in southern France, he created over 2,000 works—including roughly 860 oils—becoming a cornerstone of modern Expressionism.'
    ],
    works: {
      'vg-starry': {
        title: 'The Starry Night',
        year: '1889',
        medium: 'Oil on canvas',
        museum: 'MoMA, New York',
        description:
          'A swirling starry cosmos rising above an idealized village before dawn, painted in June 1889 from the east-facing window of Van Gogh’s room at the Saint-Rémy asylum.\n\nA dark flame-like cypress links earth and sky in the foreground while the needle spire and rolling Alpilles hills anchor a vision of restless spiritual wonder.'
      },
      'vg-sunflowers': {
        title: 'Sunflowers',
        year: '1888',
        medium: 'Oil on canvas',
        museum: 'National Gallery, London',
        description:
          'A radiant study in golden yellows painted in Arles during the summer of 1888 to welcome Paul Gauguin to the Yellow House.\n\nUsing thick impasto and subtle shifts of yellow, ochre, and green, Van Gogh tracked blossoms from full bloom to wilting and signed "Vincent" plainly across the clay vase.'
      },
      'vg-potato': {
        title: 'The Potato Eaters',
        year: '1885',
        medium: 'Oil on canvas',
        museum: 'Van Gogh Museum, Amsterdam',
        description:
          'Van Gogh’s first major masterpiece celebrating rural dignity and kinship in Nuenen prior to moving to France.\n\nLit by a hanging oil lamp, weathered faces and gnarled hands show peasants eating warm potatoes dug by those very same hands.'
      }
    },
    tags: ['Van Gogh', 'Post-Impressionism', 'Netherlands', 'Starry Night', 'Sunflowers']
  },
  vermeer: {
    name: 'Johannes Vermeer',
    lifespan: '1632 – 1675',
    origin: 'Netherlands (Delft)',
    movement: 'Baroque / Dutch Golden Age',
    summary:
      'Master of the Dutch Golden Age famed for luminous daylight, natural lapis lazuli blue, and serene domestic scenes.',
    biography: [
      'Johannes Vermeer spent his entire life in Delft. Working slowly and meticulously, he left behind only around thirty-six authenticated paintings.',
      'A peerless poet of daylight, he typically placed a soft window to the left so sunlight caresses velvet, earthenware, bread, and pearls—often using costly ultramarine ground from lapis lazuli.',
      'Largely overlooked for two centuries after his death, he was rediscovered in the nineteenth century and is now revered among Europe’s finest painters of light and stillness.'
    ],
    works: {
      'vm-pearl': {
        title: 'Girl with a Pearl Earring',
        year: '1665',
        medium: 'Oil on canvas',
        museum: 'Mauritshuis, The Hague',
        description:
          'A poetic tronie famously dubbed the "Mona Lisa of the North," featuring an ultramarine-and-gold turban and glowing pearl earring against deep shadow.\n\nWith just two deft white highlights reflecting window and collar, Vermeer gives the pearl luminous volume without drawing an outline.'
      },
      'vm-milkmaid': {
        title: 'The Milkmaid',
        year: '1658',
        medium: 'Oil on canvas',
        museum: 'Rijksmuseum, Amsterdam',
        description:
          'A quiet Delft kitchen maid pours milk with absorbed concentration into an earthenware jug.\n\nSoft morning light sparkles across crusty bread, woven basket, yellow bodice, and cobalt apron—turning daily work into timeless serenity.'
      }
    },
    tags: ['Vermeer', 'Dutch Baroque', 'Delft', 'Pearl', 'Johannes Vermeer']
  },
  hokusai: {
    name: 'Katsushika Hokusai',
    lifespan: '1760 – 1849',
    origin: 'Japan (Edo / Tokyo)',
    movement: 'Ukiyo-e',
    summary:
      'Master Japanese Edo-period painter and printmaker whose "Thirty-Six Views of Mount Fuji" deeply influenced European Impressionists.',
    biography: [
      'Born in Edo (modern Tokyo), Katsushika Hokusai drew and designed woodblock prints relentlessly for over seventy years, adopting more than thirty artistic names as he constantly reinvented his style.',
      'Around age seventy, he produced his iconic "Thirty-Six Views of Mount Fuji," harnessing imported Prussian blue pigment to transform ukiyo-e landscape printmaking.',
      'When Japan opened to global trade in the nineteenth century, his prints sparked a revolution in framing and line among Monet, Degas, and Van Gogh.'
    ],
    works: {
      'hk-wave': {
        title: 'The Great Wave off Kanagawa',
        year: '1831',
        medium: 'Polychrome woodblock print',
        museum: 'Tokyo National Museum',
        description:
          'A colossal foaming wave curls its claws above three fragile fishing boats while sacred Mount Fuji stands tranquil on the horizon.\n\nCreated at age seventy using rich Prussian blue, it pits nature’s fury against human perseverance and reshaped European modern art.'
      },
      'hk-red-fuji': {
        title: 'Fine Wind, Clear Morning (Red Fuji)',
        year: '1831',
        medium: 'Polychrome woodblock print',
        museum: 'British Museum / The Met',
        description:
          'A stark, majestic view of Mount Fuji glowing terracotta-red in early autumn sunrise beneath mackerel clouds and crisp cobalt sky.\n\nAlongside "The Great Wave," it exemplifies how pure geometry and bold ungraduated color create breathtaking grandeur.'
      }
    },
    tags: ['Hokusai', 'Japan', 'Ukiyo-e', 'Great Wave', 'Mount Fuji']
  },
  david: {
    name: 'Jacques-Louis David',
    lifespan: '1748 – 1825',
    origin: 'France',
    movement: 'Neoclassicism',
    summary:
      'Founder and foremost painter of French Neoclassicism, celebrated for crisp draftsmanship and civic heroic themes.',
    biography: [
      'Born in Paris, Jacques-Louis David won the Prix de Rome and spent five formative years in Italy studying Greco-Roman sculpture and Renaissance masters.',
      'On the eve of the French Revolution, "Oath of the Horatii" and "The Death of Socrates" made him the visual voice of civic virtue and reason before he later became official painter to Napoleon Bonaparte.',
      'His insistence on crisp contour, anatomical clarity, and sculptural staging shaped French academic painting and pupils such as Jean-Auguste-Dominique Ingres.'
    ],
    works: {
      'dv-horatii': {
        title: 'Oath of the Horatii',
        year: '1784',
        medium: 'Oil on canvas',
        museum: 'Louvre, Paris',
        description:
          'The visual manifesto of Neoclassicism, portraying three Roman brothers swearing loyalty to their father before combat with Alba Longa.\n\nFramed by three severe Roman arches, rigid masculine resolve on the left confronts quiet feminine sorrow on the right.'
      },
      'dv-socrates': {
        title: 'The Death of Socrates',
        year: '1787',
        medium: 'Oil on canvas',
        museum: 'The Met, New York',
        description:
          'Athenian philosopher Socrates reaches steadily for the cup of poison hemlock while grieving disciples hide their faces.\n\nPointing upward toward the immortality of the soul, Socrates teaches calmly to his final breath as Plato sits deep in thought at the foot of the bed.'
      }
    },
    tags: ['David', 'Neoclassicism', 'France', 'Death of Socrates', 'Oath of the Horatii']
  },
  velazquez: {
    name: 'Diego Velázquez',
    lifespan: '1599 – 1660',
    origin: 'Spain (Seville)',
    movement: 'Spanish Baroque',
    summary:
      'Official painter to King Philip IV of Spain and unmatched master of perspective, atmosphere, and psychological realism.',
    biography: [
      'Born in Seville, Diego Rodríguez de Silva y Velázquez drew early acclaim for naturalism and chiaroscuro before becoming court painter in Madrid at age twenty-four.',
      'Two journeys to Italy studying Titian, Raphael, and Caravaggio loosened his brushwork into shimmering optical magic—honoring royal sitters and court jesters alike with quiet human dignity.',
      '"Las Meninas" transformed painting into a philosophical inquiry on vision that later inspired Goya, Manet, and Picasso.'
    ],
    works: {
      'vl-meninas': {
        title: 'Las Meninas',
        year: '1656',
        medium: 'Oil on canvas',
        museum: 'Museo del Prado, Madrid',
        description:
          'Young Infanta Margarita illuminated amid her maids of honor while Velázquez paints at a giant easel and King Philip IV and Queen Mariana appear reflected in the rear mirror.\n\nBy inverting artist, royal subjects, and viewer, Velázquez sparked a meditation on perception that moved Picasso to paint fifty-eight variations centuries later.'
      },
      'vl-breda': {
        title: 'The Surrender of Breda',
        year: '1635',
        medium: 'Oil on canvas',
        museum: 'Museo del Prado, Madrid',
        description:
          'A remarkably humane depiction of the 1625 transfer of Breda’s city keys, painted for Madrid’s Buen Retiro Palace.\n\nBreaking from triumphalist war art, victorious commander Spinola rests a respectful hand on the Dutch governor’s shoulder before a towering forest of vertical lances.'
      }
    },
    tags: ['Velazquez', 'Spain', 'Baroque', 'Las Meninas', 'Prado']
  },
  davinci: {
    name: 'Leonardo da Vinci',
    lifespan: '1452 – 1519',
    origin: 'Italy (Vinci / Florence)',
    movement: 'High Renaissance',
    summary:
      'Italian Renaissance polymath—painter, sculptor, engineer, and anatomist—who fused beauty with scientific inquiry.',
    biography: [
      'Born near Vinci in 1452 and trained in Andrea del Verrocchio’s Florentine workshop, Leonardo paired painting with notebooks spanning anatomy, optics, botany, and engineering.',
      'Across Florence, Milan, and France, his mastery of sfumato ("smoky" tonal blending) and atmospheric perspective infused painted faces with subtle life and breath.',
      'Though few finished paintings survive, "Mona Lisa" and "The Last Supper" remain enduring summits of High Renaissance harmony and human insight.'
    ],
    works: {
      'ldv-mona': {
        title: 'Mona Lisa',
        year: '1503',
        medium: 'Oil on poplar panel',
        museum: 'Louvre, Paris',
        description:
          'The world’s most iconic portrait, famed for its elusive sfumato smile and misty winding valleys.\n\nImperceptible shifts of light around the corners of eyes and lips make her expression seem to change before your eyes; Leonardo kept the panel beside him until his death.'
      },
      'ldv-supper': {
        title: 'The Last Supper',
        year: '1498',
        medium: 'Tempera and oil on gesso',
        museum: 'Santa Maria delle Grazie, Milan',
        description:
          'Monumental refectory mural capturing the explosive emotional ripple among twelve apostles the instant betrayal is foretold.\n\nEvery architectural line converges directly behind Christ’s serene silhouette, contrasting central calm with dramatic groupings.'
      }
    },
    tags: ['Da Vinci', 'Leonardo', 'Renaissance', 'Mona Lisa', 'Last Supper']
  },
  munch: {
    name: 'Edvard Munch',
    lifespan: '1863 – 1944',
    origin: 'Norway',
    movement: 'Expressionism / Symbolism',
    summary:
      'Norwegian Expressionist pioneer who laid bare the deepest anxieties, love, grief, and inner turmoil of modern life.',
    biography: [
      'Born in Norway, Edvard Munch’s youth was scarred by the early deaths of his mother and sister—losses that haunted his lifelong exploration of love, illness, solitude, and death.',
      'Absorbing Van Gogh, Gauguin, and Symbolism in Paris and Berlin, he turned painting away from dry realism toward undulating lines and intense psychological color.',
      'His "Frieze of Life" cycle and "The Scream" established Munch as a founding father of twentieth-century Expressionism.'
    ],
    works: {
      'mn-scream': {
        title: 'The Scream',
        year: '1893',
        medium: 'Oil, tempera, and pastel on cardboard',
        museum: 'National Museum, Oslo',
        description:
          'Eternal emblem of modern existential dread beneath a fiery blood-red sky above the Oslo fjord.\n\nRooted in a sunset memory when Munch sensed a scream tearing through nature, rigid bridge diagonals clash against swirling orange and blue ripples.'
      },
      'mn-madonna': {
        title: 'Madonna',
        year: '1894',
        medium: 'Oil on canvas',
        museum: 'Munch Museum, Oslo',
        description:
          'A haunting Symbolist meditation from the "Frieze of Life" uniting eros, vitality, and mortality.\n\nEyes shut and framed by flowing dark hair and crimson ripples, the figure seems ringed in pulsing waves of inner emotion.'
      }
    },
    tags: ['Munch', 'Edvard Munch', 'Expressionism', 'The Scream', 'Norway']
  },
  klimt: {
    name: 'Gustav Klimt',
    lifespan: '1862 – 1918',
    origin: 'Austria (Vienna)',
    movement: 'Symbolism / Vienna Secession / Art Nouveau',
    summary:
      'Foremost Viennese master of the turn of the twentieth century, fusing real gold leaf and Byzantine ornament with modern sensuality.',
    biography: [
      'Son of a gold engraver outside Vienna, Gustav Klimt gained early acclaim decorating grand civic theaters before co-founding the Vienna Secession in 1897 against academic conservatism.',
      'Seeing Byzantine gold mosaics in Ravenna sparked his celebrated "Golden Phase," uniting flat geometric leaf patterns with lifelike faces and hands.',
      '"The Kiss" and "Portrait of Adele Bloch-Bauer I" embody the radiant twilight of fin-de-siècle Vienna.'
    ],
    works: {
      'kl-kiss': {
        title: 'The Kiss',
        year: '1908',
        medium: 'Oil and gold leaf on canvas',
        museum: 'Belvedere, Vienna',
        description:
          'The crowning triumph of Klimt’s Golden Period, enshrining an embrace inside gleaming sheets of genuine gold leaf.\n\nCrisp black-and-white rectangles on the man’s robe meet spiraling floral circles on the woman’s gown at the brink of a flower meadow.'
      },
      'kl-adele': {
        title: 'Portrait of Adele Bloch-Bauer I',
        year: '1907',
        medium: 'Oil, silver, and gold leaf on canvas',
        museum: 'Neue Galerie, New York',
        description:
          'Opulent portrait of Viennese salon patron Adele Bloch-Bauer immersed in Byzantine gold leaf, Egyptian eye motifs, and shimmering silver.\n\nAcross four years and over a hundred studies, Klimt kept only her face and clasped hands three-dimensional amid flat gilded ornament.'
      }
    },
    tags: ['Klimt', 'Gustav Klimt', 'The Kiss', 'Vienna', 'Gold Leaf']
  },
  botticelli: {
    name: 'Sandro Botticelli',
    lifespan: '1445 – 1510',
    origin: 'Italy (Florence)',
    movement: 'Early Renaissance',
    summary:
      'Among Florence’s most lyrical Renaissance masters, reviving Greco-Roman myths with flowing lines and poetic grace.',
    biography: [
      'Alessandro di Mariano di Vanni Filipepi, called Sandro Botticelli, trained under Filippo Lippi in Florence and flourished within the Neoplatonic circle of Lorenzo de’ Medici.',
      'Preferring musical line, billowing tresses, and transparent draperies over heavy sculptural mass, he forged a dreamlike poetic ideal.',
      '"The Birth of Venus" and "Primavera" stand among the first monumental secular mythological canvases of the Renaissance.'
    ],
    works: {
      'bt-venus': {
        title: 'The Birth of Venus',
        year: '1485',
        medium: 'Tempera on canvas',
        museum: 'Uffizi Gallery, Florence',
        description:
          'Greek myth of the goddess of beauty arriving ashore on a scallop shell guided by Zephyr’s rose-scattered breeze.\n\nExecuted with sweeping contour lines in Medici Florence, it became an enduring emblem of Neoplatonic Renaissance beauty.'
      },
      'bt-primavera': {
        title: 'Primavera (Spring)',
        year: '1482',
        medium: 'Tempera on wood panel',
        museum: 'Uffizi Gallery, Florence',
        description:
          'A mythological spring allegory set in a flowering orange grove where Venus presides beside the dancing Three Graces.\n\nOver 500 plant species and nearly 200 recognizable flowers carpet the meadow beneath Flora’s petal-scattering gown.'
      }
    },
    tags: ['Botticelli', 'Sandro Botticelli', 'Birth of Venus', 'Primavera', 'Renaissance']
  },
  rubens: {
    name: 'Peter Paul Rubens',
    lifespan: '1577 – 1640',
    origin: 'Flanders (Antwerp)',
    movement: 'Flemish Baroque',
    summary:
      'Titan of Northern Baroque painting and seasoned diplomat, renowned for dynamic diagonals, warm palettes, and theatrical grandeur.',
    biography: [
      'Raised in Antwerp, Peter Paul Rubens spent eight years in Italy studying Titian, Michelangelo, and Caravaggio—welding Italian Baroque energy to Flemish precision.',
      'Back in Antwerp, his bustling workshop supplied monumental altarpieces and royal cycles across Spain, France, and England while he negotiated peace as a trusted diplomat.',
      'Sweeping diagonals, glowing flesh tones, and surging motion in "The Elevation" and "Descent from the Cross" defined Baroque drama.'
    ],
    works: {
      'rb-raising': {
        title: 'The Elevation of the Cross',
        year: '1610',
        medium: 'Oil on wood panel',
        museum: 'Cathedral of Our Lady, Antwerp',
        description:
          'A muscular, turbulent triptych marking Rubens’s triumphant return to Antwerp after eight years in Italy.\n\nStraining diagonals and stark Caravaggesque light project physical weight and Baroque drama straight toward the viewer.'
      },
      'rb-descent': {
        title: 'The Descent from the Cross',
        year: '1614',
        medium: 'Oil on wood panel',
        museum: 'Cathedral of Our Lady, Antwerp',
        description:
          'Luminous white shroud against deep nocturnal shadows anchors a tender, balanced diagonal composition for Antwerp Cathedral.\n\nMary, Magdalene, and red-robed Saint John coordinate gracefully in sorrowful physical harmony.'
      },
      'rb-garden': {
        title: 'The Garden of Love',
        year: '1633',
        medium: 'Oil on canvas',
        museum: 'Museo del Prado, Madrid',
        description:
          'A joyous aristocratic celebration in a lush garden painted shortly after Rubens’s second marriage to Hélène Fourment.\n\nWarm late-afternoon gold, fluttering cupids, and shimmering silks praise love, music, and tranquil pleasure.'
      }
    },
    tags: ['Rubens', 'Peter Paul Rubens', 'Baroque', 'Flanders', 'Antwerp']
  },
  rembrandt: {
    name: 'Rembrandt van Rijn',
    lifespan: '1606 – 1669',
    origin: 'Netherlands (Leiden / Amsterdam)',
    movement: 'Baroque / Dutch Golden Age',
    summary:
      'Greatest painter and printmaker of the Dutch Golden Age, probing the human soul through peerless chiaroscuro.',
    biography: [
      'Born in Leiden, Rembrandt Harmenszoon van Rijn rose rapidly to fame in Amsterdam as a sought-after portraitist—documenting his own life from pride to weathered sorrow across roughly forty self-portraits.',
      'In "The Night Watch," he overturned static Dutch group portraiture by plunging militiamen into motion, drama, and golden light.',
      'Despite late financial ruin, masterpieces like "The Return of the Prodigal Son" radiate profound spiritual tenderness and thick tactile warmth.'
    ],
    works: {
      'rm-night': {
        title: 'The Night Watch',
        year: '1642',
        medium: 'Oil on canvas',
        museum: 'Rijksmuseum, Amsterdam',
        description:
          'Captain Frans Banninck Cocq’s civic militia strides outward in vivid motion and spotlighted chiaroscuro, shattering stiff group-portrait conventions.\n\nThe illuminated young girl in gold and the lieutenant’s pale coat draw the eye effortlessly through the bustling ranks.'
      },
      'rm-prodigal': {
        title: 'The Return of the Prodigal Son',
        year: '1669',
        medium: 'Oil on canvas',
        museum: 'Hermitage Museum, St. Petersburg',
        description:
          'Painted in the final year of his life, this deeply moving canvas envisions unconditional forgiveness and warm light amid sorrow.\n\nAn aging father places gentle hands upon his ragged, kneeling son in silent compassion built from thick luminous impasto.'
      },
      'rm-tulp': {
        title: 'The Anatomy Lesson of Dr. Nicolaes Tulp',
        year: '1632',
        medium: 'Oil on canvas',
        museum: 'Mauritshuis, The Hague',
        description:
          'Amsterdam’s surgeons lean attentively around Dr. Tulp’s dissection table—the breakout triumph that launched Rembrandt’s career at twenty-six.\n\nAnimating faces with varied curiosity turned a formal guild record into gripping Baroque theater.'
      }
    },
    tags: ['Rembrandt', 'Night Watch', 'Dutch Baroque', 'Chiaroscuro']
  },
  delacroix: {
    name: 'Eugène Delacroix',
    lifespan: '1798 – 1863',
    origin: 'France',
    movement: 'Romanticism',
    summary:
      'Champion of French Romanticism who elevated passionate color and expressive brushwork above rigid Neoclassical contours.',
    biography: [
      'Born near Paris, Eugène Delacroix drew inspiration from Rubens and Théodore Géricault, defying Neoclassical restraint to make color and imagination supreme.',
      'In 1830 he immortalized the July Revolution in "Liberty Leading the People," while an 1832 journey to Morocco intensified his lifelong fascination with dazzling sun and pure chroma.',
      'His color theories and broken brushwork laid direct groundwork for Renoir, Cézanne, and Van Gogh.'
    ],
    works: {
      'dl-liberty': {
        title: 'Liberty Leading the People',
        year: '1830',
        medium: 'Oil on canvas',
        museum: 'Louvre, Paris',
        description:
          'Icon of the 1830 July Revolution built in a surging pyramid illuminated by the French tricolor amid smoke.\n\nAllegorical Liberty advances alongside worker, student, and street youth over the barricades, fusing Romantic allegory with modern history.'
      },
      'dl-sardanapalus': {
        title: 'The Death of Sardanapalus',
        year: '1827',
        medium: 'Oil on canvas',
        museum: 'Louvre, Paris',
        description:
          'An explosive Romantic cascade of crimson, gold, and diagonal chaos inspired by Lord Byron’s tragedy on the last king of Assyria.\n\nReclining coolly atop his scarlet bed while palace treasures burn, Sardanapalus scandalized the 1827 Paris Salon.'
      }
    },
    tags: ['Delacroix', 'Eugene Delacroix', 'Romanticism', 'Liberty Leading the People']
  },
  giacometti: {
    name: 'Alberto Giacometti',
    lifespan: '1901 – 1966',
    origin: 'Switzerland',
    movement: 'Surrealism / Existentialism',
    summary:
      'Twentieth-century sculptor and painter whose gaunt, elongated bronzes embody modern solitude and fragile resilience.',
    biography: [
      'Born in the Swiss Alps to Post-Impressionist painter Giovanni Giacometti, Alberto moved to Paris in 1922, passing through Surrealism before pursuing his lifelong obsession with perceived human distance.',
      'After World War II he forged his iconic idiom: scarred, wire-thin bronzes anchored by heavy feet striding through emptiness—echoing postwar existentialism.',
      'Close in thought to Jean-Paul Sartre, his "Walking Man" and "Women of Venice" remain touchstones of modern sculpture.'
    ],
    works: {
      'gc-walking': {
        title: 'Walking Man & Standing Bronze Figures',
        year: '1960',
        medium: 'Bronze',
        museum: 'Fondation Giacometti / TMoCA',
        description:
          'Gaunt, scarred dark bronzes embodying postwar fragility and solitary endurance across empty space.\n\nParing plaster down to an almost skeletal core yet planting heavy, striding feet, Giacometti captured fragile tenacity in motion.'
      },
      'gc-woman': {
        title: 'Woman of Venice VII',
        year: '1956',
        medium: 'Bronze',
        museum: 'Art Gallery of New South Wales',
        description:
          'One of nine slender standing bronzes cast from successive reworkings of a single plaster core for the 1956 Venice Biennale.\n\nFrontally poised like archaic idols in heavy silence, they turn spatial distance into an existential encounter.'
      }
    },
    tags: ['Giacometti', 'Alberto Giacometti', 'Sculpture', 'Switzerland', 'Existentialism']
  },
  giotto: {
    name: 'Giotto di Bondone',
    lifespan: 'c. 1267 – 1337',
    origin: 'Italy (Florence)',
    movement: 'Late Gothic / Proto-Renaissance',
    summary:
      'Father of Italian Renaissance painting who replaced flat medieval conventions with real weight, emotion, and three-dimensional space.',
    biography: [
      'Born near Florence and traditionally trained under Cimabue, Giotto became the first European artist since antiquity to break from flat Byzantine formulas and turn directly to nature and human emotion.',
      'His Scrovegni (Arena) Chapel frescoes in Padua brought sculptural drapery, spatial depth, and heartbreaking grief—seen in "The Lamentation"—onto church walls.',
      'Also designer of Florence Cathedral’s bell tower, Giotto paved the way directly for Masaccio and Michelangelo.'
    ],
    works: {
      'gt-lamentation': {
        title: 'The Lamentation (Scrovegni Chapel)',
        year: '1305',
        medium: 'Fresco',
        museum: 'Scrovegni Chapel, Padua',
        description:
          'A groundbreaking fresco uniting grieving mourners, back-turned figures, and weeping angels across a deep lapis sky in convincing space.\n\nA rocky slope pulls the eye straight to Mary embracing Christ, marking Giotto’s historic break from static Byzantine icons.'
      },
      'gt-ognissanti': {
        title: 'Ognissanti Madonna',
        year: '1310',
        medium: 'Tempera and gold on wood panel',
        museum: 'Uffizi Gallery, Florence',
        description:
          'Monumental altarpiece for Florence’s Ognissanti church uniting gold leaf tradition with startling sculptural volume.\n\nNatural drapery folds over knees and a recessed marble throne restore tangible bodily weight, hanging today beside Cimabue in the Uffizi.'
      }
    },
    tags: ['Giotto', 'Proto-Renaissance', 'Florence', 'Scrovegni']
  },
  bernini: {
    name: 'Gian Lorenzo Bernini',
    lifespan: '1598 – 1680',
    origin: 'Italy (Naples / Rome)',
    movement: 'Italian Baroque',
    summary:
      'Genius of Roman Baroque sculpture and architecture who gave hard marble soft skin, split-second motion, and theatrical passion.',
    biography: [
      'Born in Naples and trained by his sculptor father in Rome, Gian Lorenzo Bernini carved breathtaking marble groups for Cardinal Scipione Borghese while barely in his twenties.',
      'In "David" and "Apollo and Daphne," he traded Michelangelo’s calm poise for peak motion—turning fingers mid-metamorphosis into delicate laurel leaves.',
      'Beyond sculpture, Bernini shaped Baroque Rome with St. Peter’s Square, its bronze Baldacchino, and the Fountain of the Four Rivers.'
    ],
    works: {
      'br-david': {
        title: 'David',
        year: '1624',
        medium: 'Marble',
        museum: 'Galleria Borghese, Rome',
        description:
          'Carved at twenty-five for Cardinal Borghese, David twists sharply mid-throw biting his lip in fierce physical exertion.\n\nUnlike Michelangelo’s poised youth, Bernini’s coiled figure pulls the surrounding room directly into the unseen battle.'
      },
      'br-apollo': {
        title: 'Apollo and Daphne',
        year: '1625',
        medium: 'Marble',
        museum: 'Galleria Borghese, Rome',
        description:
          'Virtuoso marble storytelling freezing the instant Daphne transforms into a laurel tree while fleeing Apollo.\n\nBark wraps around her legs, fingers blossom into translucent leaves, and hair whips in the wind—dissolving stone into living motion.'
      },
      'br-teresa': {
        title: 'The Ecstasy of Saint Teresa',
        year: '1652',
        medium: 'Marble and gilded bronze',
        museum: 'Santa Maria della Vittoria, Rome',
        description:
          'A complete Baroque synthesis of sculpture, architecture, hidden daylight, and theater inside Rome’s Cornaro Chapel.\n\nConcealed overhead light illuminates floating marble clouds and golden rays while sculpted patrons watch from side balconies.'
      }
    },
    tags: ['Bernini', 'Baroque', 'Sculpture', 'Rome', 'Apollo and Daphne']
  },
  masaccio: {
    name: 'Masaccio',
    lifespan: '1401 – 1428',
    origin: 'Italy (Tuscany / Florence)',
    movement: 'Early Renaissance',
    summary:
      'First great Early Renaissance painter to apply Brunelleschi’s mathematical perspective and unified natural light.',
    biography: [
      'Despite dying at twenty-six, Tommaso di Ser Giovanni di Simone—nicknamed Masaccio—revolutionized Western painting alongside architect Filippo Brunelleschi and sculptor Donatello.',
      'In "The Holy Trinity," he applied strict one-point linear perspective to carve an astonishing illusion of a deep vaulted chapel into a flat church wall.',
      'His Brancacci Chapel frescoes in Florence served for generations as a living classroom for Leonardo da Vinci, Raphael, and Michelangelo.'
    ],
    works: {
      'ms-tribute': {
        title: 'The Tribute Money (Brancacci Chapel)',
        year: '1425',
        medium: 'Fresco',
        museum: 'Brancacci Chapel, Florence',
        description:
          'Continuous three-episode narrative in one unified landscape marked by atmospheric depth, consistent light, and sculptural gravity.\n\nMasaccio foreshortens halos into ellipses and anchors his apostles firmly on real sunlit ground.'
      },
      'ms-trinity': {
        title: 'The Holy Trinity',
        year: '1427',
        medium: 'Fresco',
        museum: 'Santa Maria Novella, Florence',
        description:
          'The first grand monument of Western painting built upon Brunelleschi’s mathematical linear perspective.\n\nIts coffered barrel vault recedes convincingly into the wall above a stark skeleton reminding viewers of mortality.'
      }
    },
    tags: ['Masaccio', 'Early Renaissance', 'Perspective', 'Florence']
  },
  kollwitz: {
    name: 'Käthe Kollwitz',
    lifespan: '1867 – 1945',
    origin: 'Germany',
    movement: 'Expressionism / Social Realism',
    summary:
      'German printmaker, draftsman, and sculptor who devoted stark black-and-white art to working families, mourning mothers, and peace.',
    biography: [
      'Born in Königsberg and married to a Berlin physician serving working-class neighborhoods, Käthe Kollwitz witnessed poverty, hunger, and grief firsthand.',
      'Print cycles like "A Weavers’ Revolt" and "Peasants’ War" thundered for social justice; after her younger son Peter fell in World War I, her art became a searing anti-war lament.',
      'The first woman elected to the Prussian Academy of Arts, her prints and bronzes rank among the twentieth century’s deepest human testaments.'
    ],
    works: {
      'klw-pieta': {
        title: 'Mother with Her Dead Son (Pietà)',
        year: '1938',
        medium: 'Bronze sculpture',
        museum: 'Neue Wache / Käthe-Kollwitz-Museum, Berlin',
        description:
          'An intimate, heartbreaking bronze born from decades of mourning her son lost in World War I.\n\nEnlarged inside Berlin’s open-roofed Neue Wache memorial, it stands today beneath sun, rain, and snow as Germany’s central monument to victims of war and tyranny.'
      },
      'klw-weavers': {
        title: 'A Weavers’ Revolt (Death)',
        year: '1897',
        medium: 'Etching and aquatint',
        museum: 'Käthe-Kollwitz-Museum, Berlin',
        description:
          'From her breakthrough six-print cycle inspired by Gerhart Hauptmann’s play on the 1844 Silesian weavers’ uprising.\n\nStark black-and-white chiaroscuro depicts hunger and death inside workers’ cottages, winning gold-medal acclaim despite Kaiser Wilhelm II’s objection.'
      }
    },
    tags: ['Kathe Kollwitz', 'Expressionism', 'Germany', 'Printmaking', 'Anti-War']
  },
  monet: {
    name: 'Claude Monet',
    lifespan: '1840 – 1926',
    origin: 'France',
    movement: 'Impressionism',
    summary:
      'Founder and central figure of Impressionism who spent his life painting outdoors to trap fleeting light, weather, and water reflections.',
    biography: [
      'Born in Paris and raised on the coast at Le Havre, Oscar-Claude Monet learned from Eugène Boudin to abandon dim studios and paint directly beneath open sky.',
      'His 1874 painting "Impression, Sunrise" gave Impressionism its name, while serial studies of haystacks, Rouen Cathedral, and Gare Saint-Lazare proved light transforms every hour.',
      'Across forty years in his Giverny garden, even while battling cataracts, his colossal "Water Lilies" opened a gateway to twentieth-century abstraction.'
    ],
    works: {
      'mo-sunrise': {
        title: 'Impression, Sunrise',
        year: '1872',
        medium: 'Oil on canvas',
        museum: 'Musée Marmottan Monet, Paris',
        description:
          'The fateful view of Le Havre harbor in autumn dawn mist whose 1874 exhibition christened the Impressionist movement.\n\nA fiery orange sun glides across violet-blue water while cranes and masts melt like ghosts in the haze.'
      },
      'mo-lilies': {
        title: 'Water Lilies',
        year: '1906',
        medium: 'Oil on canvas',
        museum: 'Musée de l’Orangerie / MoMA',
        description:
          'Horizonless reflections of clouds, willows, and floating blossoms in Monet’s Giverny pond bridging Impressionism and modern abstraction.\n\nAcross roughly 250 canvases, water becomes a shimmering tapestry of pure color and reflection.'
      },
      'mo-parasol': {
        title: 'Woman with a Parasol (Madame Monet and Her Son)',
        year: '1875',
        medium: 'Oil on canvas',
        museum: 'National Gallery of Art, Washington, D.C.',
        description:
          'A breezy summer snapshot of his wife Camille and son Jean atop a grassy slope at Argenteuil.\n\nViewed from below against sweeping clouds, green meadow reflections and violet dress shadows radiate sunlit immediacy.'
      }
    },
    tags: ['Claude Monet', 'Monet', 'Impressionism', 'Water Lilies', 'Giverny']
  },
  kahlo: {
    name: 'Frida Kahlo',
    lifespan: '1907 – 1954',
    origin: 'Mexico (Coyoacán)',
    movement: 'Surrealism / Mexican Folk Modernism',
    summary:
      'Celebrated Mexican painter who turned physical pain, heritage, and unflinching self-portraits into iconic modern art.',
    biography: [
      'Born at the Blue House in Coyoacán, Mexico City, Frida Kahlo began painting self-portraits with an overhead mirror while immobilized after a near-fatal bus crash at eighteen.',
      'Across more than fifty self-portraits, she fused surgical scars, her stormy love for Diego Rivera, and indigenous Tehuana attire—insisting "I never paint dreams; I paint my own reality."',
      'Today Frida Kahlo stands as a global icon of courage, identity, and candid emotional truth.'
    ],
    works: {
      'kh-two': {
        title: 'The Two Fridas',
        year: '1939',
        medium: 'Oil on canvas',
        museum: 'Museo de Arte Moderno, Mexico City',
        description:
          'A poignant double self-portrait expressing Kahlo’s dual European and Mexican heritage shortly after divorcing Diego Rivera.\n\nJoined by a shared exposed artery, the white-gowned Victorian Frida bleeds from clipped forceps while the Tehuana Frida clasps Diego’s miniature amulet.'
      },
      'kh-thorn': {
        title: 'Self-Portrait with Thorn Necklace and Hummingbird',
        year: '1940',
        medium: 'Oil on canvas',
        museum: 'Harry Ransom Center, Austin',
        description:
          'Surrounded by lush tropical leaves, dragonflies, pet monkey, and black cat, Frida stares steadily while a thorny necklace draws blood.\n\nA lifeless hummingbird—a Mexican folk charm for luck in love—hangs silently from the thorns.'
      },
      'kh-column': {
        title: 'The Broken Column',
        year: '1944',
        medium: 'Oil on Masonite',
        museum: 'Museo Dolores Olmedo, Mexico City',
        description:
          'An unflinching portrayal of chronic spinal agony following surgery, splitting her torso open to reveal a crumbling Ionic stone column.\n\nBraced in steel straps and pierced with nails, her tear-stained face gazes out across barren desert with unbroken defiance.'
      }
    },
    tags: ['Frida Kahlo', 'Mexico', 'Self-Portrait', 'Surrealism']
  },
  millet: {
    name: 'Jean-François Millet',
    lifespan: '1814 – 1875',
    origin: 'France (Normandy / Barbizon)',
    movement: 'Realism / Barbizon School',
    summary:
      'Great French Realist and Barbizon painter who dignified rural farm labor with epic calm and compassion.',
    biography: [
      'Raised in a Normandy farming family, Jean-François Millet knew field toil firsthand before studying in Paris and settling permanently in the village of Barbizon beside Fontainebleau forest in 1849.',
      'Dignifying stooped harvesters with heroic classical gravity rather than condescension sparked conservative outrage in Paris—yet deeply moved Van Gogh, Monet, and Pissarro.'
    ],
    works: {
      'ml-gleaners': {
        title: 'The Gleaners',
        year: '1857',
        medium: 'Oil on canvas',
        museum: 'Musée d’Orsay, Paris',
        description:
          'Three peasant women bend in quiet rhythmic unison to collect leftover stalks of grain after harvest.\n\nContrasting their stooped foreground labor against glowing estate haystacks on the horizon yields a silent anthem to dignity and social justice.'
      },
      'ml-angelus': {
        title: 'The Angelus',
        year: '1859',
        medium: 'Oil on canvas',
        museum: 'Musée d’Orsay, Paris',
        description:
          'Two potato harvesters pause in golden twilight as distant church bells ring the evening Angelus prayer.\n\nSilhouetted tenderly over basket and pitchfork, the quiet hush moved Van Gogh to call it "pure poetry and music."'
      }
    },
    tags: ['Millet', 'Jean-Francois Millet', 'Realism', 'Barbizon', 'The Gleaners']
  },
  courbet: {
    name: 'Gustave Courbet',
    lifespan: '1819 – 1877',
    origin: 'France (Ornans)',
    movement: 'Realism',
    summary:
      'Fearless founder of French Realism who spurned academic myths, declaring he would paint only what his own eyes saw.',
    biography: [
      'Born in Ornans in eastern France, Gustave Courbet rebelled against idealized Salon history painting—"Show me an angel, and I’ll paint one!"',
      'When official juries rejected "A Burial at Ornans" and "The Painter’s Studio" in 1855, Courbet erected his own independent "Pavilion of Realism"—launching modern independent exhibitions.',
      'His bold palette-knife textures and unvarnished candor cleared the way for Manet and the Impressionists.'
    ],
    works: {
      'cb-ornans': {
        title: 'A Burial at Ornans',
        year: '1850',
        medium: 'Oil on canvas',
        museum: 'Musée d’Orsay, Paris',
        description:
          'An ordinary rural funeral in Courbet’s hometown painted at the colossal scale of royal history canvases—free of angels or idealization.\n\nPortraying twenty-seven actual villagers in plain black and white beneath limestone cliffs asserted that common life deserves heroic art.'
      },
      'cb-studio': {
        title: 'The Painter’s Studio (A Real Allegory)',
        year: '1855',
        medium: 'Oil on canvas',
        museum: 'Musée d’Orsay, Paris',
        description:
          'Courbet’s vast self-portrait at the center of his Paris studio flanked by poets and intellectuals like Charles Baudelaire on the right and suffering common folk on the left.\n\nWhen the 1855 World’s Fair jury rejected it, his solo "Pavilion of Realism" became modern art’s first declaration of independence.'
      }
    },
    tags: ['Courbet', 'Gustave Courbet', 'Realism', 'Ornans']
  },
  dali: {
    name: 'Salvador Dalí',
    lifespan: '1904 – 1989',
    origin: 'Spain (Figueres / Catalonia)',
    movement: 'Surrealism',
    summary:
      'Celebrated Spanish Surrealist who rendered dreams, the unconscious, and melting watches with razor-sharp academic precision.',
    biography: [
      'Born in Figueres in 1904, Salvador Dalí studied in Madrid alongside Federico García Lorca and Luis Buñuel before joining André Breton’s Paris Surrealists in the late 1920s.',
      'Through his "paranoiac-critical method," he painted hallucinatory double images and melting time across crisp Catalan coastal vistas.',
      'Beyond painting, his work with Buñuel and Hitchcock in cinema, jewelry, and sculpture made him an unmistakable twentieth-century icon.'
    ],
    works: {
      'dl-memory': {
        title: 'The Persistence of Memory',
        year: '1931',
        medium: 'Oil on canvas',
        museum: 'MoMA, New York',
        description:
          'Soft, melting pocket watches draped across a dead olive branch and plinth beside silent Catalan cliffs.\n\nCompleted at twenty-seven, the sleeping central form and ant-covered orange watch meditate on mortality and the fluidity of dream time.'
      },
      'dl-swans': {
        title: 'Swans Reflecting Elephants',
        year: '1937',
        medium: 'Oil on canvas',
        museum: 'Esther Grether Collection, Basel',
        description:
          'Classic "paranoiac-critical" double image in which three swans floating past leafless trees reflect across still water as giant elephants.\n\nIn the corner, a silhouette of Dalí facing away anchors the perceptual riddle between reality and illusion.'
      },
      'dl-bee': {
        title: 'Dream Caused by the Flight of a Bee Around a Pomegranate a Second Before Awakening',
        year: '1944',
        medium: 'Oil on wood panel',
        museum: 'Museo Nacional Thyssen-Bornemisza, Madrid',
        description:
          'Visualizing the split-second before waking when a buzzing bee triggers surreal images from a split giant pomegranate—fish, leaping tigers, and a bayonet rifle suspended above sleeping Gala.'
      }
    },
    tags: ['Salvador Dali', 'Dali', 'Surrealism', 'Persistence of Memory', 'Spain']
  },
  magritte: {
    name: 'René Magritte',
    lifespan: '1898 – 1967',
    origin: 'Belgium (Lessines / Brussels)',
    movement: 'Surrealism',
    summary:
      'Belgian Surrealist master who turned everyday bowler hats, green apples, and pipes into serene philosophical riddles.',
    biography: [
      'Trained in Brussels and experienced in commercial poster design, René Magritte joined the Paris Surrealists briefly before forging an unmistakable deadpan style in Belgium.',
      'Unlike Dalí’s theatrical landscapes, Magritte arranged ordinary urban motifs—apples, clouds, pipes, windows, and bowler-hatted citizens—with crystal clarity to probe language and perception.',
      'Works like "The Treachery of Images," "Golconda," and "The Son of Man" became touchstones for Pop and Conceptual art.'
    ],
    works: {
      'mg-son': {
        title: 'The Son of Man',
        year: '1964',
        medium: 'Oil on canvas',
        museum: 'Private Collection',
        description:
          'Symbolic self-portrait of a bowler-hatted man in overcoat and red tie before a sea wall, his face veiled by a hovering green apple.\n\nAs Magritte remarked, everything visible conceals something else behind it—awakening our desire to see what lies hidden.'
      },
      'mg-pipe': {
        title: 'The Treachery of Images (This Is Not a Pipe)',
        year: '1929',
        medium: 'Oil on canvas',
        museum: 'LACMA, Los Angeles',
        description:
          'A textbook-clear pipe captioned neatly below in French: "Ceci n’est pas une pipe"—"This is not a pipe."\n\nChallenging the link between painted sign and physical object made this canvas a cornerstone of modern semiotics and Conceptual art.'
      },
      'mg-golconda': {
        title: 'Golconda',
        year: '1953',
        medium: 'Oil on canvas',
        museum: 'The Menil Collection, Houston',
        description:
          'Dozens of bowler-hatted men in dark overcoats hover in a crisp geometric grid over Belgian red roofs and pale blue sky.\n\nNamed after India’s fabled diamond city, it transforms uniform bourgeois anonymity into surreal poetic wonder.'
      },
      'mg-mirror': {
        title: 'The False Mirror',
        year: '1929',
        medium: 'Oil on canvas',
        museum: 'MoMA, New York',
        description:
          'An unforgettable close-up of a giant eye whose iris frames drifting clouds across a blue sky around a stark black pupil.\n\nIt poses an enduring riddle: does the eye passively mirror the outer sky, or do we project our inner dreamscape outward?'
      }
    },
    tags: ['Rene Magritte', 'Magritte', 'Surrealism', 'Son of Man', 'Treachery of Images', 'Belgium']
  },
  ernst: {
    name: 'Max Ernst',
    lifespan: '1891 – 1976',
    origin: 'Germany / France',
    movement: 'Surrealism / Dada',
    summary:
      'Co-founder of Cologne Dada and Surrealist pioneer who brought frottage, grattage, and uncanny collages into modern art.',
    biography: [
      'Studying philosophy and psychiatry in Bonn before enduring World War I trenches transformed Max Ernst’s faith in reason, propelling him into Dada and Surrealism.',
      'To bypass conscious control, he invented "frottage" (rubbing pencil over textured wood or leaves) and "grattage" (scraping paint over textured surfaces).',
      'From "The Elephant Celebes" to "Two Children Are Threatened by a Nightingale," his works fuse birds, machines, myth, and wartime trauma.'
    ],
    works: {
      'er-celebes': {
        title: 'The Elephant Celebes',
        year: '1921',
        medium: 'Oil on canvas',
        museum: 'Tate Modern, London',
        description:
          'A towering mechanical horned apparition inspired by a photo of a Sudanese clay granary, painted before the Surrealist Manifesto.\n\nBeside a headless gloved mannequin and fish swimming through smoky sky, it merges wartime machinery with dreamlike dread.'
      },
      'er-ubu': {
        title: 'Ubu Imperator',
        year: '1923',
        medium: 'Oil on canvas',
        museum: 'Centre Pompidou, Paris',
        description:
          'A spinning, brick-red mechanical top balancing precariously in a barren desert with human hands, inspired by Alfred Jarry’s grotesque tyrant Père Ubu.\n\nErnst skewers postwar authoritarianism by turning brute tyranny into an absurd, unstable tower.'
      },
      'er-nightingale': {
        title: 'Two Children Are Threatened by a Nightingale',
        year: '1924',
        medium: 'Oil and wooden elements on panel',
        museum: 'MoMA, New York',
        description:
          'Groundbreaking relief assemblage combining painted dreamscape with a real miniature wooden gate, cottage, and red button mounted onto the inscribed frame—breaking the boundary between picture space and viewer reality.'
      }
    },
    tags: ['Max Ernst', 'Ernst', 'Surrealism', 'Dada', 'Elephant Celebes', 'Frottage']
  },
  miro: {
    name: 'Joan Miró',
    lifespan: '1893 – 1983',
    origin: 'Spain (Barcelona / Catalonia)',
    movement: 'Surrealism / Biomorphic Abstraction',
    summary:
      'Catalan painter, sculptor, and ceramicist whose playful lines, stars, and primary hues forged Surrealism’s most poetic abstract voice.',
    biography: [
      'Born in Barcelona and deeply rooted in the Catalan earth of Mont-roig, Joan Miró moved to Paris in 1920 and joined André Breton’s Surrealist circle.',
      'Breton hailed him as perhaps "the most Surrealist of us all" for his spontaneous drawings tapping directly into childhood wonder, music, and poetry.',
      'His personal vocabulary of ladders, eyes, moons, and radiant blues, yellows, and reds later inspired American Abstract Expressionists.'
    ],
    works: {
      'mr-tilled': {
        title: 'The Tilled Field',
        year: '1924',
        medium: 'Oil on canvas',
        museum: 'Solomon R. Guggenheim Museum, New York',
        description:
          'A lyrical vision of Miró’s family farm in Catalonia populated by creatures, flags, and a pine tree sprouting a giant eye and ear.\n\nMarking his leap into Surrealism, it portrays nature as alive, watchful, and conversing directly with the artist.'
      },
      'mr-harlequin': {
        title: 'Harlequin’s Carnival',
        year: '1925',
        medium: 'Oil on canvas',
        museum: 'Buffalo AKG Art Museum',
        description:
          'A joyful dance of musical notes, ladders, and whimsical biomorphic creatures born from hunger-induced studio visions in Paris.\n\nMiró later recalled tracing patterns from ceiling cracks onto canvas to birth this mustachioed harlequin and festive cosmos.'
      },
      'mr-dog': {
        title: 'Dog Barking at the Moon',
        year: '1926',
        medium: 'Oil on canvas',
        museum: 'Philadelphia Museum of Art',
        description:
          'A stark poetic composition of a colorful little dog on brown earth barking upward at a yellow crescent moon beside a tall ladder.\n\nVast empty space conveys quiet yearning and dialogue between earth and sky, with Miró’s signature ladder symbolizing poetic ascent.'
      }
    },
    tags: ['Joan Miro', 'Miro', 'Surrealism', 'Catalonia', 'Tilled Field']
  },
  carrington: {
    name: 'Leonora Carrington',
    lifespan: '1917 – 2011',
    origin: 'Great Britain / Mexico',
    movement: 'Surrealism',
    summary:
      'Surrealist painter and novelist who wove Celtic myth, alchemy, and Mexican folklore into magical feminist worlds.',
    biography: [
      'Born into a conservative wealthy Lancashire family, Leonora Carrington rebelled to study art in London before fleeing to Paris in 1937 with Max Ernst to join the Surrealists.',
      'Exiled to Mexico City during World War II alongside Remedios Varo and Frida Kahlo, she reached artistic maturity fusing Mexican traditions, alchemy, and childhood legends.',
      '"Self-Portrait (Inn of the Dawn Horse)" stands as a feminist Surrealist landmark, honored today by dedicated museums in San Luis Potosí and Xilitla.'
    ],
    works: {
      'cr-inn': {
        title: 'Self-Portrait (Inn of the Dawn Horse)',
        year: '1938',
        medium: 'Oil on canvas',
        museum: 'The Metropolitan Museum of Art, New York',
        description:
          'Painted at age twenty, Carrington sits poised on a blue armchair beside a lactating hyena while a white horse gallops freely beyond the window.\n\nRocking horse and nocturnal hyena dramatize her bold break from aristocratic England toward creative freedom.'
      },
      'cr-ernst': {
        title: 'Portrait of Max Ernst',
        year: '1939',
        medium: 'Oil on canvas',
        museum: 'Scottish National Gallery of Modern Art, Edinburgh',
        description:
          'A magical, tender portrait of Max Ernst clad in a feathered scarlet coat and striped socks across a frozen landscape carrying a lantern enclosing a tiny horse.\n\nPainted in Saint-Martin-d’Ardèche shortly before war separated them, it brims with Celtic myth and alchemy.'
      }
    },
    tags: ['Leonora Carrington', 'Carrington', 'Surrealism', 'Mexico', 'Dawn Horse']
  },
  kandinsky: {
    name: 'Wassily Kandinsky',
    lifespan: '1866 – 1944',
    origin: 'Russia / Germany / France',
    movement: 'Modern Art / Geometric Abstraction',
    summary:
      'Pioneer of abstract painting and Bauhaus master who composed color and geometric shape like symphonic music.',
    biography: [
      'Born in Moscow, Wassily Kandinsky gave up law at thirty to study painting in Munich, co-founding "Der Blaue Reiter" and pioneering non-representational art.',
      'Believing hues and shapes vibrate directly upon the soul like musical instruments, he published "Concerning the Spiritual in Art" and later taught color theory at the Bauhaus.',
      'Masterworks like "Composition 8" (1923) turn circles, triangles, and sharp lines into dynamic visual symphonies.'
    ],
    works: {
      'kd-comp8': {
        title: 'Composition 8',
        year: '1923',
        medium: 'Oil on canvas',
        museum: 'Solomon R. Guggenheim Museum, New York',
        description:
          'A geometric symphony of circles, crisscrossing rays, checkerboards, and triangles marking the zenith of Kandinsky’s Bauhaus years.\n\nThe heavy black-and-violet circle haloed in red at upper left anchors the rhythm like a deep orchestral chord.'
      }
    },
    tags: ['Wassily Kandinsky', 'Kandinsky', 'Modern Art', 'Abstract', 'Bauhaus']
  },
  mondrian: {
    name: 'Piet Mondrian',
    lifespan: '1872 – 1944',
    origin: 'Netherlands',
    movement: 'Modern Art / Neoplasticism (De Stijl)',
    summary:
      'Dutch theorist and painter who founded De Stijl and distilled art to pure orthogonal black lines and primary colors.',
    biography: [
      'Born in Amersfoort, Piet Mondrian moved from Dutch landscapes through Parisian Cubism until reducing nature to pure geometric essence.',
      'Co-founding "De Stijl" (Neoplasticism) with Theo van Doesburg in 1917, he restricted his language to verticals, horizontals, white/gray planes, and pure red, blue, and yellow.',
      'His pursuit of universal harmony reshaped modern graphic design, architecture, and visual culture.'
    ],
    works: {
      'md-comp2': {
        title: 'Composition II in Red, Blue, and Yellow',
        year: '1930',
        medium: 'Oil on canvas',
        museum: 'Kunsthaus Zürich',
        description:
          'Icon of Neoplasticism balancing a bold red square against smaller blue and yellow planes locked inside crisp black lines.\n\nEliminating curves and literal likeness, Mondrian achieved timeless mathematical equilibrium.'
      }
    },
    tags: ['Piet Mondrian', 'Mondrian', 'Modern Art', 'Neoplasticism', 'De Stijl']
  },
  matisse: {
    name: 'Henri Matisse',
    lifespan: '1869 – 1954',
    origin: 'France',
    movement: 'Fauvism / Modern Art',
    summary:
      'Leader of Fauvism and Modern master who freed color from description to radiate pure joy and rhythmic line.',
    biography: [
      'Born in northern France, Henri Matisse discovered painting at twenty while recovering from appendicitis, going on to ignite Fauvism ("Wild Beasts") in Paris in 1905 with blazing non-natural color.',
      'Across painting, sculpture, and late paper cut-outs, he pursued effortless visual joy, rhythmic line, and bold pure chroma.',
      '"Dance" (1910), spinning five scarlet figures across green hill and deep blue sky, remains a landmark of twentieth-century modernism.'
    ],
    works: {
      'mt-dance': {
        title: 'Dance (II)',
        year: '1910',
        medium: 'Oil on canvas',
        museum: 'Hermitage Museum, St. Petersburg',
        description:
          'Five vermilion dancers whirl hand in hand against cobalt sky and emerald hill, commissioned by Russian patron Sergei Shchukin.\n\nA subtle gap between two hands at lower left pulls the viewer’s eye into perpetual circular motion.'
      }
    },
    tags: ['Henri Matisse', 'Matisse', 'Fauvism', 'Modern Art', 'Dance']
  },
  gris: {
    name: 'Juan Gris',
    lifespan: '1887 – 1927',
    origin: 'Spain / France',
    movement: 'Cubism / Modern Art',
    summary:
      'Spanish Cubist master who brought crystalline geometry, faceted luminosity, and architectural rigor to Paris.',
    biography: [
      'Born José Victoriano González-Pérez in Madrid, Juan Gris settled in Paris in 1906 beside Picasso in the famed Bateau-Lavoir, swiftly rising as a pillar of Cubism.',
      'Across Analytical and Synthetic Cubism, his mathematically ordered diagonal grids and cool blues, silvers, and ochres endowed fractured forms with radiant clarity.',
      'His 1912 "Portrait of Pablo Picasso" stands among the purest monuments of Analytical Cubism.'
    ],
    works: {
      'gr-picasso': {
        title: 'Portrait of Pablo Picasso',
        year: '1912',
        medium: 'Oil on canvas',
        museum: 'Art Institute of Chicago',
        description:
          'A luminous Cubist tribute to his friend and neighbor holding a palette inside crystalline shards of silver, blue, and ochre.\n\nInscribed "Hommage à Pablo Picasso," its strict diagonal grid exemplifies Gris’s crystalline rigor.'
      }
    },
    tags: ['Juan Gris', 'Cubism', 'Picasso', 'Modern Art']
  },
  klee: {
    name: 'Paul Klee',
    lifespan: '1879 – 1940',
    origin: 'Switzerland / Germany',
    movement: 'Modern Art / Expressionism & Bauhaus',
    summary:
      'Poetic Bauhaus master and violinist who fused childlike signs, gentle wit, geometry, and luminous color music.',
    biography: [
      'Born near Bern to a musical family and an accomplished violinist himself, Paul Klee joined Munich’s "Der Blaue Reiter" before a pivotal 1914 trip to Tunisia awakened his mastery of color.',
      'Teaching at the Bauhaus from 1921 for a decade, he produced over 9,000 witty, symbolic works asserting that art makes the invisible visible.',
      '"Senecio" (1922) distilled portraiture into warm colored tiles and gentle humor.'
    ],
    works: {
      'kl-senecio': {
        title: 'Senecio (Head of a Man)',
        year: '1922',
        medium: 'Oil on gauze mounted on wood',
        museum: 'Kunstmuseum Basel',
        description:
          'A circular mask partitioned into glowing orange, yellow, pink, and rose squares with asymmetric crimson eyes and an arched green brow.\n\nPainted over chalked gauze, its playful title ("wise old man") lends handcrafted warmth to Bauhaus geometry.'
      }
    },
    tags: ['Paul Klee', 'Klee', 'Modern Art', 'Bauhaus', 'Senecio']
  },
  cezanne: {
    name: 'Paul Cézanne',
    lifespan: '1839 – 1906',
    origin: 'France (Aix-en-Provence)',
    movement: 'Post-Impressionism / Pioneer of Modern Art',
    summary:
      '"Father of Modern Art" who rebuilt nature out of cylinders, spheres, cones, and constructive color planes, opening the path to Cubism.',
    biography: [
      'Born in Aix-en-Provence, Paul Cézanne exhibited early with the Impressionists before realizing fleeting strokes sacrificed enduring form.',
      'Using disciplined, faceted patches of color, he rebuilt apples, tables, and Provençal peaks from shifting viewpoints—revered by both Picasso and Matisse as "the father of us all."',
      'His late "Mont Sainte-Victoire" series transformed landscape into architectural mosaic, inspiring Cubism and twentieth-century abstraction.'
    ],
    works: {
      'cz-victoire': {
        title: 'Mont Sainte-Victoire',
        year: '1904',
        medium: 'Oil on canvas',
        museum: 'Philadelphia Museum of Art',
        description:
          'Architectural view of Mont Sainte-Victoire built from blocky directional strokes of emerald green, slate blue, and ochre—direct precursor to Cubism.\n\nWeaving earth and sky into one unified tapestry bridged Impressionist color with modern geometric construction.'
      }
    },
    tags: ['Paul Cezanne', 'Cezanne', 'Modern Art', 'Post-Impressionism', 'Mont Sainte-Victoire']
  },
  behzad: {
    name: 'Kamāl ud-Dīn Behzād',
    lifespan: 'c. 1450 – 1535',
    origin: 'Iran / Khorasan (Herat & Tabriz)',
    movement: 'Persian Miniature / Herat School',
    summary:
      'Foremost master of Persian Miniature painting who brought real people, vivid psychology, and dynamic architecture into the Herat and Tabriz schools.',
    biography: [
      'Born in Herat around 1450 and orphaned young, Kamāl ud-Dīn Behzād was raised by royal librarian Mirak Naqqash and championed by Emir Ali-Shir Nava’i at Sultan Husayn Bayqara’s Timurid court.',
      'Behzād sparked a quiet revolution: replacing stiff court formulas with masons, bathhouse attendants, and elders brimming with natural gesture, individualized faces, and intricate architecture.',
      'After Shah Ismail I took Herat, Behzād moved to Safavid Tabriz and was appointed head of the Royal Library in 1522, passing Herat’s luminous craft to Sultan Muhammad and Aqa Mirak.'
    ],
    works: {
      'bz-yusuf': {
        title: 'Yusuf Fleeing Zulaykha',
        year: '1488',
        medium: 'Gouache, watercolor, and gold leaf on paper (Bustan of Sa’di)',
        museum: 'Egyptian National Library, Cairo',
        description:
          'Among Behzād’s most celebrated signed masterworks from Sultan Husayn Bayqara’s Bustan of Sa’di, visualizing Jami and Sa’di’s tale of Zulaykha’s seven-door palace.\n\nSpiraling tiers of locked chambers guide the eye along Yusuf’s urgent flight upward while turquoise tilework, lattice screens, and Nastaliq couplets create an undisputed pinnacle of world miniature art.'
      },
      'bz-kharnaq': {
        title: 'Construction of the Castle of Khawarnaq',
        year: '1494',
        medium: 'Gouache, watercolor, and gold leaf on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'From the 1494 Khamsa of Nizami, this lively folio depicts master architect Sinmar raising the legendary palace of Khawarnaq for Bahram Gur.\n\nInstead of focusing solely on royalty, Behzād fills scaffolding and ladders with stonecutters, plasterers, and brick-passers—turning an epic into a vivid humanist record of Timurid craftsmanship.'
      },
      'bz-battle': {
        title: 'Battle Between Timur and the Egyptian Sultan',
        year: 'c. 1485',
        medium: 'Gouache, watercolor, and gold on paper (Zafarnama)',
        museum: 'Golestan Palace Library, Tehran',
        description:
          'A sweeping kinetic battle from Sharaf al-Din Ali Yazdi’s Zafarnama uniting charging cavalry, tangled lances, and golden hillsides in a tightly choreographed circular swirl.\n\nVivid cinnabar, lapis, and gold keep dozens of riders, trumpeters, and standard-bearers crystal clear.'
      },
      'bz-bathhouse': {
        title: 'Caliph Harun al-Rashid in the Bathhouse',
        year: '1494',
        medium: 'Gouache, watercolor, and gold leaf on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'A witty, true-to-life folio from Nizami’s Makhzan al-Asrar staging the Caliph and an outspoken barber inside a bustling Timurid public bath.\n\nDividing hot room and tiled dressing hall with copper buckets, hanging towels, and attentive attendants creates one of Persian painting’s liveliest urban scenes.'
      }
    },
    tags: ['Kamal ud-Din Behzad', 'Behzad', 'Persian Miniature', 'Herat School', 'Bustan', 'Khamsa']
  },
  sultan_muhammad: {
    name: 'Sultan Muhammad Tabrizi',
    lifespan: 'c. 1470 – 1555',
    origin: 'Iran (Tabriz)',
    movement: 'Persian Miniature / Second Tabriz School',
    summary:
      'Peerless Safavid Tabriz master and chief director of Shah Tahmasp’s Shahnameh, famed for cosmic mountains, swirling clouds, and gentle wit.',
    biography: [
      'Nizam al-Din Sultan Muhammad Tabrizi blended the fiery Turkman imagination of early Tabriz with Herat’s jewel-like discipline at the courts of Shah Ismail and Shah Tahmasp.',
      'Appointed co-director of Shah Tahmasp’s monumental 258-folio Shahnameh alongside Mir Musavvir and Aqa Mirak, he labored for years to complete its supreme crown jewel, "The Court of Gayumars."',
      'Signed folios like his playful tavern allegory in Sam Mirza’s Divan of Hafez rank among the rarest autographed treasures of Safavid painting.'
    ],
    works: {
      'sm-gayumars': {
        title: 'The Court of Gayumars',
        year: 'c. 1525',
        medium: 'Gouache, watercolor, silver, and gold leaf on paper (Shahnameh of Shah Tahmasp)',
        museum: 'Aga Khan Museum, Toronto',
        description:
          'Widely acclaimed as the supreme masterpiece of Persian Miniature painting, envisioning Persia’s mythical first king enthroned at the dawn of creation.\n\nClad in leopard skin amid pastel cliffs and dragon-like gold clouds beside Siamak and Hushang, Gayumars presides over a peaceful garden where lions and deer rest side by side—breaking past the gilded border across gold-sprinkled margins.'
      },
      'sm-sada': {
        title: 'Feast of Sada (Hushang Discovering Fire)',
        year: 'c. 1525',
        medium: 'Gouache, watercolor, and gold leaf on paper (Shahnameh of Shah Tahmasp)',
        museum: 'The Metropolitan Museum of Art, New York',
        description:
          'Shah Hushang kneels atop colorful terraced rocks as the spark struck from stone ignites the first flame, scattering a dark dragon while courtiers rejoice.\n\nHidden animal and spirit faces woven seamlessly into the swirling crags showcase Sultan Muhammad’s inimitable visual imagination.'
      },
      'sm-miraj': {
        title: 'The Night Ascent (Mi’raj) of the Prophet',
        year: '1539–1543',
        medium: 'Gouache, watercolor, and gold leaf on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'One of Islamic art’s most radiant spiritual folios from Shah Tahmasp’s Khamsa, depicting the nocturnal ascent upon Buraq ringed by luminous angels.\n\nDeep Badakhshan lapis sky, gold stars, and swirling white clouds spiral effortlessly around a golden flame halo, conveying weightless transcendence.'
      },
      'sm-drunkenness': {
        title: 'Allegory of Worldly and Otherworldly Drunkenness',
        year: 'c. 1531',
        medium: 'Gouache, watercolor, and gold on paper (Divan of Hafez)',
        museum: 'Harvard Art Museums',
        description:
          'A rare signed Safavid gem from Prince Sam Mirza’s Divan of Hafez bearing "Work of Sultan Muhammad Iraqi" above the tavern door.\n\nWhile earthly revelers dance on rooftops with frame drums and wine jars below, mystical angels sip spiritual wine above the ceiling—capturing Hafez’s double-layered lyricism.'
      }
    },
    tags: ['Sultan Muhammad', 'Persian Miniature', 'Tabriz School', 'Shahnameh', 'Court of Gayumars']
  },
  aqa_mirak: {
    name: 'Aqa Mirak',
    lifespan: 'c. 1490 – 1576',
    origin: 'Iran (Tabriz / Isfahan)',
    movement: 'Persian Miniature / Second Tabriz School',
    summary:
      'Leading Tabriz School master, major illustrator of Shah Tahmasp’s Khamsa of Nizami, and close artistic confidant of the Shah.',
    biography: [
      'Originally from Isfahan, Amir Jalal al-Din Aqa Mirak shone at the Safavid court in Tabriz not only as a painter, but also as an ivory carver, carpet designer, poet, and close companion to Shah Tahmasp.',
      'Working beside Behzād and Sultan Muhammad on the royal Shahnameh and the 1539–1543 Khamsa of Nizami, he crafted stately architectural palaces, flowering orchards, and dignified Qizilbash courtiers.',
      'Folios such as "Majnun in the Wilderness" and "Khusraw Seated on His Throne" set the gold standard of Safavid courtly elegance.'
    ],
    works: {
      'am-majnun': {
        title: 'Majnun in the Wilderness Among the Animals',
        year: '1539–1543',
        medium: 'Gouache, watercolor, and gold on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'A tender, lyrical folio showing gaunt Majnun seated under a plane tree surrounded peacefully by lions, deer, foxes, bears, and hares.\n\nGentle lilac and sage crags and a silver stream turn longing for Layla into serene kinship with wild nature.'
      },
      'am-physicians': {
        title: 'The Duel of the Two Physicians',
        year: '1539–1543',
        medium: 'Gouache, watercolor, and gold on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'Illustrating Nizami’s parable of two rival court doctors: one survives poison with an antidote, yet the other drops dead from terror after smelling a harmless enchanted rose.\n\nBeneath a richly tiled pavilion, poised gestures and wide-eyed courtiers turn a philosophical tale on imagination’s power into gripping visual drama.'
      },
      'am-khusraw': {
        title: 'Khusraw Seated on His Throne',
        year: '1539–1543',
        medium: 'Gouache, watercolor, and gold leaf on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'Opulent Safavid visualization of Sasanian majesty from Nizami’s Khusraw and Shirin beneath almond blossoms and golden muqarnas arches.\n\nLapis carpets, singing courtiers, and jewel-toned crimson and emerald robes display Aqa Mirak’s unmatched courtly polish.'
      }
    },
    tags: ['Aqa Mirak', 'Persian Miniature', 'Tabriz School', 'Khamsa of Nizami', 'Majnun']
  },
  mir_sayyid_ali: {
    name: 'Mir Sayyid Ali Tabrizi',
    lifespan: 'c. 1510 – 1572',
    origin: 'Iran (Tabriz)',
    movement: 'Persian Miniature / Second Tabriz School',
    summary:
      'Master of microscopic realism in the Tabriz School who chronicled craftsmen and nomadic life before founding the Mughal studio in India.',
    biography: [
      'Born in Tabriz as son of celebrated Shahnameh master Mir Musavvir, Mir Sayyid Ali absorbed the finest traditions of Behzād and Sultan Muhammad while cultivating an extraordinary eye for everyday work.',
      'His Tabriz folios—such as "Nomadic Encampment" and "School and Workshop Scene"—portray papermakers, scribes, weavers, and bakers with rare warmth.',
      'Invited in 1549 alongside Abd al-Samad by Mughal Emperor Humayun to Kabul and Delhi, he directed the monumental "Hamzanama," becoming a vital bridge between Persian and Indian painting.'
    ],
    works: {
      'msa-school': {
        title: 'Book Workshop and Daily Life in a Town',
        year: 'c. 1540',
        medium: 'Gouache, watercolor, and gold on paper',
        museum: 'Arthur M. Sackler Gallery, Washington, D.C.',
        description:
          'One of Persian art’s most detailed documentary folios, depicting a bustling Safavid book workshop beneath an autumn plane tree.\n\nScribes write on boards above while cooks stir cauldrons and artisans burnish and dry tinted sheets along the courtyard wall—an invaluable record of Safavid craft.'
      },
      'msa-majnun': {
        title: 'Layla and Majnun at the Nomadic Encampment',
        year: '1539–1543',
        medium: 'Gouache, watercolor, and gold on paper (Khamsa of Nizami)',
        museum: 'British Library, London',
        description:
          'A rich ethnographic panorama from Shah Tahmasp’s Khamsa showing an elderly woman leading chained Majnun into Layla’s tribal camp.\n\nBlack goatskin tents, milking women, tethered goats, and curious onlookers bring nomadic Iranian life alive in warm harmonies.'
      },
      'msa-scholar': {
        title: 'Portrait of a Young Scribe and Scholar',
        year: 'c. 1550',
        medium: 'Gouache, watercolor, and gold on paper',
        museum: 'Los Angeles County Museum of Art (LACMA)',
        description:
          'Poised single-sheet portrait of a young calligrapher seated on a floral carpet holding a poetic tablet.\n\nMicroscopic lacquered pen-case, inkwell, bound volumes, and crisp emerald and scarlet robes trace his transition toward intimate Mughal portraiture.'
      }
    },
    tags: ['Mir Sayyid Ali', 'Persian Miniature', 'Tabriz School', 'Khamsa of Nizami', 'Mughal']
  },
  reza_abbasi: {
    name: 'Reza Abbasi',
    lifespan: 'c. 1565 – 1635',
    origin: 'Iran (Kashan / Isfahan)',
    movement: 'Persian Miniature / Isfahan School',
    summary:
      'Founder of the Isfahan School under Shah Abbas the Great, revolutionizing Persian art with flowing calligraphic lines and intimate single-sheet album drawings.',
    biography: [
      'Son of court painter Ali Asghar Kashani, Aqa Reza rose to fame in Qazvin and Isfahan under Shah Abbas I, earning the honorific surname "Abbasi."',
      'Shifting Persian painting away from crowded royal manuscripts toward standalone album pages (muraqqa), he portrayed youths, cupbearers, dervishes, physicians, and lovers against minimal gilded grounds.',
      'His swelling and tapering calligraphic contours shaped the Isfahan School and pupils like Mu’in Musavvir for over a century; Tehran’s Reza Abbasi Museum honors his legacy.'
    ],
    works: {
      'ra-lovers': {
        title: 'The Lovers',
        year: '1630',
        medium: 'Gouache, watercolor, and gold on paper',
        museum: 'The Metropolitan Museum of Art, New York',
        description:
          'Signed and dated precisely to Shawwal 1039 AH ("by the humble Reza Abbasi"), one of Isfahan’s most celebrated lyrical sheets.\n\nIntertwined curves, rich plum and tangerine silks, and a wine flask and fruit below radiate Safavid warmth against gold clouds.'
      },
      'ra-cupbearer': {
        title: 'Youthful Cupbearer with Carafe and Cup',
        year: 'c. 1609',
        medium: 'Ink, watercolor, and gold on paper',
        museum: 'Hermitage / Private Collection',
        description:
          'Classic Isfahan single-sheet drawing of an elegant youth bearing golden flask and cup amid delicate gold shrubbery.\n\nThick-and-thin calligraphic strokes suggest rustling silk sleeves and languid poise with astonishing economy.'
      },
      'ra-archer': {
        title: 'Nashmi the Archer',
        year: '1630',
        medium: 'Ink, wash, and gold on paper',
        museum: 'Harvard Art Museums',
        description:
          'Candid, affectionate study of a well-known elderly Isfahan marksman drawing bow and arrow with narrowed focus.\n\nForehead wrinkles, bristling mustache, and decorated quiver capture an ordinary bazaar figure with startling human warmth.'
      },
      'ra-shifai': {
        title: 'Portrait of Hakim Shifa’i Isfahani',
        year: 'c. 1630',
        medium: 'Watercolor, ink, and gold on paper',
        museum: 'British Museum, London',
        description:
          'Signed historical portrait of physician and poet Sharaf al-Din Hasan Shifa’i seated cross-legged upon a dark gazelle hide.\n\nIn radiant saffron robe and lapis sash, his calm, wrinkled face showcases Reza Abbasi’s unsparing mastery of real-life likeness.'
      }
    },
    tags: ['Reza Abbasi', 'Persian Miniature', 'Isfahan School', 'The Lovers', 'Nashmi']
  },
  muin_musavvir: {
    name: 'Mu’in Musavvir',
    lifespan: 'c. 1617 – 1697',
    origin: 'Iran (Isfahan)',
    movement: 'Persian Miniature / Isfahan School',
    summary:
      'Most prolific and devoted pupil of Reza Abbasi, uniting fluid Isfahan calligraphy with candid chronicles of real daily events.',
    biography: [
      'Active in Isfahan for nearly seventy years, Mu’in al-Din Muhammad ("Mu’in Musavvir") illustrated Shahnameh manuscripts and standalone sheets often annotated with exact dates and even weather notes.',
      'Forty years after Reza Abbasi’s death, he painted the tender memorial "Portrait of Master Reza Abbasi Wearing Eyeglasses" (1676), a rare visual document of an Iranian artist at work.',
      'From aging shepherds to street incidents in Naqsh-e Jahan Square, his drawings preserve a vivid panorama of seventeenth-century Isfahan.'
    ],
    works: {
      'mm-reza': {
        title: 'Portrait of Master Reza Abbasi Wearing Eyeglasses',
        year: '1676',
        medium: 'Ink, watercolor, and gold on paper',
        museum: 'Princeton University Art Museum',
        description:
          'A deeply affectionate tribute painted forty years after his teacher’s passing, showing Reza Abbasi wearing spectacles while sketching a European portrait.\n\nFramed by Nastaliq inscriptions naming both pupil and late master, it documents seventeenth-century Isfahan painting tools and enduring filial devotion.'
      },
      'mm-shepherd': {
        title: 'Old Shepherd Leaning on His Staff',
        year: '1676',
        medium: 'Ink and watercolor on paper',
        museum: 'Yale University Art Gallery',
        description:
          'Signed and dated 1087 AH, portraying a white-bearded shepherd in crimson tunic resting on his wooden crook beside a resting goat and lamb.\n\nSwirling silver clouds, three flying birds, and a gnarled tree impart gentle poetry to humble rural life.'
      },
      'mm-qizilbash': {
        title: 'Five Qizilbash Amirs Before a Shaykh',
        year: 'c. 1680',
        medium: 'Gouache, watercolor, and gold on paper',
        museum: 'British Museum, London',
        description:
          'Lively narrative folio depicting five Safavid Qizilbash nobles in plumed turbans conversing with a white-bearded village elder.\n\nMud-brick pitched roofs above and expressive hand gestures below highlight Mu’in’s late narrative charm.'
      }
    },
    tags: ['Muin Musavvir', 'Persian Miniature', 'Isfahan School', 'Reza Abbasi']
  }
};

function deriveArtistEnFromStyles(artist: Artist): Artist {
  for (const styleEn of Object.values(ART_STYLES_EN)) {
    const profileEn = styleEn.artists[`st-${artist.id}`];
    if (profileEn) {
      const biography = [
        ...(profileEn.fullBio ?? [profileEn.bio]),
        ...(profileEn.contribution ? [profileEn.contribution] : [])
      ];
      const works: ArtistNotableWork[] = artist.works.map((work, idx) => {
        const kw = profileEn.keyWorks[idx];
        if (!kw) return work;
        return {
          ...work,
          title: kw.title,
          year: kw.year,
          medium: kw.medium ?? work.medium,
          museum: kw.museum ?? work.museum,
          description: kw.description ? `${kw.note}\n\n${kw.description}` : kw.note
        };
      });
      return {
        ...artist,
        name: profileEn.name,
        lifespan: profileEn.lifespan,
        origin: profileEn.origin,
        movement: styleEn.name,
        summary: profileEn.bio,
        biography,
        works,
        tags: [
          profileEn.name,
          artist.englishName,
          styleEn.name,
          profileEn.origin,
          ...works.map((w) => w.title)
        ]
      };
    }
  }
  return artist;
}

export function localizeArtist(artist: Artist, lang: AppLanguage): Artist {
  if (lang === 'fa') return artist;
  const baseEn = ARTISTS_EN[artist.id];
  if (baseEn) {
    return {
      ...artist,
      name: baseEn.name,
      lifespan: baseEn.lifespan,
      origin: baseEn.origin,
      movement: baseEn.movement,
      summary: baseEn.summary,
      biography: baseEn.biography,
      works: artist.works.map((w) => {
        const wEn = baseEn.works[w.id];
        return wEn
          ? {
              ...w,
              title: wEn.title,
              year: wEn.year,
              medium: wEn.medium,
              museum: wEn.museum,
              description: wEn.description
            }
          : w;
      }),
      tags: baseEn.tags
    };
  }
  return deriveArtistEnFromStyles(artist);
}
