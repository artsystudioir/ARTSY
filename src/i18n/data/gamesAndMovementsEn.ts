import type { ArtMovementInfo } from '../../data/movements';
import type { ColoringTemplate } from '../../data/coloringTemplates';
import type { QuizLevel } from '../../data/quizzes';
import type { JigsawLevelConfig } from '../../utils/gameLogic';
import type { MusicTrack } from '../../utils/musicStorage';
import type { AppLanguage } from '../LanguageContext';

// =========================================================================
// 1. Art Movements (6 Entries)
// =========================================================================

export const MOVEMENTS_EN: Record<
  string,
  Pick<ArtMovementInfo, 'title' | 'era' | 'founder' | 'summary' | 'history' | 'characteristics'>
> = {
  surrealism: {
    title: 'Surrealism',
    era: 'Officially launched in 1924 · Paris & Worldwide',
    founder: 'André Breton, with the first Surrealist Manifesto in October 1924',
    summary:
      'A revolutionary twentieth-century movement in art and literature seeking to liberate the imagination from everyday logic by uniting waking reality and dreams into "surreality."',
    history: [
      'Surrealism emerged in Paris in 1924 from the ashes of World War I and the Dada movement. Inspired deeply by Sigmund Freud’s psychoanalytic writings on the unconscious and dream interpretation, French poet André Breton published the first Surrealist Manifesto, calling on artists to reveal the hidden truths of the mind without rational censorship.',
      'Surrealists believed strict rationalism and bourgeois conventions suppressed human imagination. In painting they forged two signature currents: an abstract, biomorphic vein driven by automatism (seen in Joan Miró and early Max Ernst), and an illusionistically precise vein placing everyday objects inside impossible dreamscapes (championed by Salvador Dalí, René Magritte, and Leonora Carrington).',
      'Following World War II and the migration of many European artists to the Americas and Mexico, Surrealism grew into a global force that left a lasting imprint on modern painting, sculpture, photography, and cinema.'
    ],
    characteristics: [
      {
        title: 'Exploring Dreams & the Unconscious',
        detail:
          'Using timeless horizons, melting clocks, arid deserts, and mythical hybrids to capture the uncanny logic of dreams.'
      },
      {
        title: 'Juxtaposition of Unrelated Objects',
        detail:
          'Placing familiar items in startling settings—a hovering green apple or a pipe captioned "This is not a pipe"—to unsettle habitual seeing.'
      },
      {
        title: 'Automatism & Spontaneous Creation',
        detail:
          'Allowing hand and brush to record raw inner impulses directly before conscious judgment edits them.'
      },
      {
        title: 'Inventive Techniques (Frottage, Decalcomania & Collage)',
        detail:
          'Generating chance textures by rubbing graphite over rough surfaces or pressing wet paint between sheets to spark visual discoveries.'
      }
    ]
  },
  modern_art: {
    title: 'Modern Art',
    era: 'c. 1860s – 1970s · Europe & the Americas',
    founder: 'Pioneered by Édouard Manet, Paul Cézanne, Pablo Picasso & Henri Matisse',
    summary:
      'A sweeping era of artistic experimentation that broke from academic realism to foreground pure form, liberated color, abstraction, and new materials.',
    history: [
      'Modern Art encompasses a century-long wave of movements beginning in the late nineteenth century with Impressionism and running through the late twentieth century. Modern artists rejected the idea that painting had to serve as a literal mirror of nature.',
      'Driven by industrialization, photography, and rapid intellectual shifts, painters and sculptors asserted that art should express inner states, pure formal architecture, psychological insight, and material innovation—spanning Fauvism, Cubism, Abstract Expressionism, and geometric abstraction.'
    ],
    characteristics: [
      {
        title: 'Breaking from Literal Representation',
        detail:
          'Focusing on formal structure, color autonomy, and geometric simplification rather than photographic imitation.'
      },
      {
        title: 'New Materials & Techniques',
        detail:
          'Embracing collage, industrial acrylics, found objects, and nontraditional methods across the canvas.'
      },
      {
        title: 'Individual Vision & Manifestos',
        detail:
          'Movements and artists articulated distinct philosophical manifestos redefining what art could be.'
      },
      {
        title: 'Pure Abstraction & Visual Music',
        detail:
          'Works by Kandinsky and Mondrian where line, plane, and primary hues operate independently of storytelling.'
      }
    ]
  },
  impressionism: {
    title: 'Impressionism',
    era: '1870s – 1880s · France',
    founder: 'Claude Monet, Pierre-Auguste Renoir, Camille Pissarro & Edgar Degas',
    summary:
      'A groundbreaking movement celebrated for rapid brushwork, fleeting sunlight effects, and capturing modern everyday life outdoors (en plein air).',
    history: [
      'In 1874, a group of independent Parisian artists rejected by the conservative official Salon staged their own exhibition. A mocking critic seized upon Claude Monet’s "Impression, Sunrise" to dub the group "Impressionists"—a label they proudly adopted.',
      'Impressionists carried easels out of dim studios into gardens, riverbanks, and boulevards to capture shimmering daylight, colorful shadows, and passing urban moments.'
    ],
    characteristics: [
      {
        title: 'Capturing Fleeting Light & Atmosphere',
        detail:
          'Close attention to how sunlight transforms water, snow, foliage, and fabric across changing hours.'
      },
      {
        title: 'Visible, Rapid Brushstrokes',
        detail:
          'Short dabs of pure color placed side by side that blend optically in the viewer’s eye from a distance.'
      },
      {
        title: 'Colorful Shadows Instead of Black',
        detail:
          'Rendering shadows in luminous violets, blues, and complementary tints rather than flat black.'
      }
    ]
  },
  renaissance: {
    title: 'Renaissance Art',
    era: '14th – 17th Century · Italy & Northern Europe',
    founder: 'Giotto, Leonardo da Vinci, Michelangelo, Raphael & Titian',
    summary:
      'Europe’s great cultural rebirth uniting classical Greek and Roman ideals with geometric perspective, anatomy, and humanist realism.',
    history: [
      'Meaning "rebirth," the Renaissance ignited in Florence and spread across Europe. Humanism placed human reason, inquiry, and dignity at center stage, leading artists to master anatomy, natural light, and spatial depth.',
      'By inventing linear perspective and refining oil glazing and fresco, Renaissance masters created enduring peaks of visual harmony.'
    ],
    characteristics: [
      {
        title: 'Linear Perspective & Spatial Depth',
        detail:
          'Mathematical vanishing points guiding architecture and floors to create convincing three-dimensional space.'
      },
      {
        title: 'Pyramidal Balance & Golden Proportion',
        detail:
          'Stable triangular groupings conveying calm order, grace, and classical dignity.'
      },
      {
        title: 'Anatomical & Psychological Realism',
        detail:
          'Careful study of musculature, bone structure, drapery, and subtle human expressions.'
      }
    ]
  },
  baroque: {
    title: 'Baroque & Classicism',
    era: '17th – Early 18th Century · Europe',
    founder: 'Caravaggio, Peter Paul Rubens, Rembrandt, Diego Velázquez & Jacques-Louis David',
    summary:
      'Dramatic, sumptuous art famed for powerful contrasts of light and shadow (chiaroscuro), sweeping diagonals, and intense human emotion.',
    history: [
      'Emerging amid the religious and political upheavals of seventeenth-century Europe, Baroque art traded Renaissance poise for theatrical energy, surging motion, and spotlighted chiaroscuro.',
      'Later in the eighteenth century, Neoclassicism arose alongside it, reviving Roman civic order and sculptural clarity.'
    ],
    characteristics: [
      {
        title: 'Dramatic Chiaroscuro',
        detail:
          'Focused beams of light striking faces and focal gestures out of deep, velvety darkness.'
      },
      {
        title: 'Sweeping Motion & Diagonals',
        detail:
          'Capturing narratives at their peak climax through dynamic diagonal lines and swirling drapery.'
      },
      {
        title: 'Tactile Opulence & Material Richness',
        detail:
          'Lustrous rendering of velvet, armor, silk, glass, and pearls.'
      }
    ]
  },
  miniature: {
    title: 'Persian Miniature Painting',
    era: '15th – 17th Century CE · Herat, Tabriz & Isfahan Schools',
    founder: 'Master Kamāl ud-Dīn Behzād, Sultan Muhammad Tabrizi & Reza Abbasi',
    summary:
      'Iran’s refined art of illuminated manuscripts and poetic painting, uniting hair-fine brushwork, mineral pigments, multi-tiered space, and classic literature.',
    history: [
      'Persian Miniature painting reached golden maturity in fifteenth-century Herat under Kamāl ud-Dīn Behzād, who infused idealized court scenes with vivid characterization, architectural precision, and everyday laborers.',
      'In the Safavid era at Tabriz (Second Tabriz School), masters such as Sultan Muhammad, Aqa Mirak, and Mir Sayyid Ali achieved cosmic grandeur in the Shahnameh of Shah Tahmasp and Khamsa of Nizami. Later in seventeenth-century Isfahan, Reza Abbasi and Mu’in Musavvir pioneered fluid single-sheet calligraphic drawings celebrating ordinary citizens and lyric intimacy.'
    ],
    characteristics: [
      {
        title: 'Stacked Bird’s-Eye Perspective',
        detail:
          'Arranging gardens, pavilions, streams, and mountains vertically from bottom to top without diminishing distant figures.'
      },
      {
        title: 'Pure Mineral Pigments & Gold Leaf',
        detail:
          'Radiant, shadowless surfaces painted with lapis lazuli, cinnabar, turquoise, and burnished gold that retain their brilliance for centuries.'
      },
      {
        title: 'Unity of Poetry, Calligraphy & Frame-Breaking Detail',
        detail:
          'Weaving Nastaliq couplets and gold illumination into the composition, with treetops or rocks spilling playfully past the gilded border.'
      }
    ]
  }
};

export function localizeMovement(info: ArtMovementInfo, lang: AppLanguage): ArtMovementInfo {
  if (lang === 'fa') return info;
  const en = MOVEMENTS_EN[info.id];
  if (!en) return info;
  return { ...info, ...en };
}

// =========================================================================
// 2. Coloring Templates (4 Entries)
// =========================================================================

const COLORING_EN: Record<string, { title: string; artist: string }> = {
  pearl_earring: { title: 'Girl with a Pearl Earring', artist: 'Johannes Vermeer' },
  starry_night: { title: 'The Starry Night', artist: 'Vincent van Gogh' },
  the_kiss: { title: 'The Kiss', artist: 'Gustav Klimt' },
  monalisa: { title: 'Mona Lisa', artist: 'Leonardo da Vinci' }
};

export function localizeColoringTemplate(
  tpl: ColoringTemplate,
  lang: AppLanguage
): ColoringTemplate {
  if (lang === 'fa') return tpl;
  const en = COLORING_EN[tpl.id];
  return en ? { ...tpl, ...en } : tpl;
}

// =========================================================================
// 3. Jigsaw Levels (5 Stages)
// =========================================================================

const JIGSAW_LEVELS_EN: Record<number, { title: string; artworkTitle: string; artist: string }> = {
  1: { title: 'Stage 1 · Easy', artworkTitle: 'Mona Lisa', artist: 'Leonardo da Vinci' },
  2: {
    title: 'Stage 2 · Medium',
    artworkTitle: 'Girl with a Pearl Earring',
    artist: 'Johannes Vermeer'
  },
  3: {
    title: 'Stage 3 · Challenging',
    artworkTitle: 'The Great Wave off Kanagawa',
    artist: 'Katsushika Hokusai'
  },
  4: {
    title: 'Stage 4 · Master',
    artworkTitle: 'The Starry Night',
    artist: 'Vincent van Gogh'
  },
  5: {
    title: 'Stage 5 · Legendary',
    artworkTitle: 'Las Meninas',
    artist: 'Diego Velázquez'
  }
};

export function localizeJigsawLevel(
  cfg: JigsawLevelConfig,
  lang: AppLanguage
): JigsawLevelConfig {
  if (lang === 'fa') return cfg;
  const en = JIGSAW_LEVELS_EN[cfg.level];
  return en ? { ...cfg, ...en } : cfg;
}

// =========================================================================
// 4. Quiz Levels & Questions (5 Levels, 52 Questions)
// =========================================================================

interface QuizLevelEn {
  title: string;
  subtitle: string;
  questions: Record<
    string,
    {
      prompt: string;
      options: [string, string, string, string];
      explanation: string;
    }
  >;
}

const QUIZ_LEVELS_EN: Record<number, QuizLevelEn> = {
  1: {
    title: 'Beginner',
    subtitle: '10 Questions — Iconic Works, Miniatures & Styles',
    questions: {
      'q1-1': {
        prompt: 'Which masterpiece does this detail belong to?',
        options: ['Oath of the Horatii', 'The Death of Socrates', 'Las Meninas', 'The Last Supper'],
        explanation: 'This shows the cup of hemlock in Jacques-Louis David’s "The Death of Socrates."'
      },
      'q1-2': {
        prompt: 'Who created this iconic artwork?',
        options: ['Claude Monet', 'Katsushika Hokusai', 'Gustav Klimt', 'Vincent van Gogh'],
        explanation: '"The Great Wave off Kanagawa" is Katsushika Hokusai’s 1831 woodblock masterpiece.'
      },
      'q1-3': {
        prompt: 'When and where was "The Starry Night" painted?',
        options: [
          '1889 in Saint-Rémy',
          '1885 in Paris',
          '1893 in Oslo',
          '1874 in London'
        ],
        explanation: 'Van Gogh painted it in June 1889 from his room in Saint-Rémy-de-Provence.'
      },
      'q1-4': {
        prompt: 'In which museum can you view the "Mona Lisa"?',
        options: [
          'Museo del Prado, Madrid',
          'Louvre Museum, Paris',
          'Uffizi Gallery, Florence',
          'MoMA, New York'
        ],
        explanation: 'The Mona Lisa is the most famous painting on display at the Louvre in Paris.'
      },
      'q1-5': {
        prompt: 'What is the famous nickname of "Girl with a Pearl Earring"?',
        options: [
          'The Ultramarine Lady',
          'Mona Lisa of the North',
          'Angel of The Hague',
          'Dutch Sunrise'
        ],
        explanation: 'For her enigmatic gaze and gentle lighting, it is known as the "Mona Lisa of the North."'
      },
      'q1-6': {
        prompt:
          'Which Persian Miniature school and master created "Construction of the Castle of Khawarnaq"?',
        options: [
          'Kamāl ud-Dīn Behzād — Herat School',
          'Reza Abbasi — Isfahan School',
          'Sultan Muhammad — Tabriz School',
          'Mu’in Musavvir — Qazvin School'
        ],
        explanation:
          'In 1494 in Herat, Master Kamāl ud-Dīn Behzād painted masons and laborers at work with lifelike precision.'
      },
      'q1-7': {
        prompt: 'Who painted "Dance at Le Moulin de la Galette" with dappled sunlight, and in which style?',
        options: [
          'Pierre-Auguste Renoir — Impressionism',
          'Pablo Picasso — Cubism',
          'Gustave Courbet — Realism',
          'Honoré Daumier — Romanticism'
        ],
        explanation:
          'In 1876, Renoir captured sunlight filtering through acacia leaves across dancers’ dresses in classic Impressionist style.'
      },
      'q1-8': {
        prompt: 'Which painter launched Cubism in 1907 with "Les Demoiselles d’Avignon"?',
        options: ['Georges Seurat', 'Pablo Picasso', 'Andy Warhol', 'Salvador Dalí'],
        explanation:
          'Inspired by African masks and Cézanne’s geometry, Pablo Picasso shattered classical perspective to spark Cubism.'
      },
      'q1-9': {
        prompt: 'Andy Warhol’s "Campbell’s Soup Cans" is an icon of which movement?',
        options: ['Minimalism', 'Pop Art', 'Baroque', 'Romanticism'],
        explanation:
          'Pop Art, led by Andy Warhol, dissolved the barrier between fine art and mass supermarket culture.'
      },
      'q1-10': {
        prompt:
          'Caspar David Friedrich’s "Wanderer above the Sea of Fog" embodies which Romantic concept?',
        options: [
          'The Sublime and majesty of nature',
          'Scientific color pointillism',
          'Industrial modular geometry',
          'Mass-media repetition'
        ],
        explanation:
          'Standing a lone traveler with his back turned before an ocean of mist, Friedrich visualized the awe-inspiring Sublime.'
      }
    }
  },
  2: {
    title: 'Explorer',
    subtitle: '10 Questions — History of Styles & Masters',
    questions: {
      'q2-1': {
        prompt: 'Who appears reflected in the background mirror of "Las Meninas"?',
        options: [
          'Velázquez and his wife',
          'King Philip IV and Queen Mariana',
          'Court cardinals',
          'Infanta Margarita'
        ],
        explanation: 'The rear-wall mirror reflects King Philip IV and Queen Mariana standing in the viewer’s spot.'
      },
      'q2-2': {
        prompt: 'In which style was "The Potato Eaters" painted?',
        options: ['Social Realism', 'Cubism', 'Surrealism', 'Rococo'],
        explanation: 'Van Gogh painted this early work in dark earthy tones in a Social Realist spirit.'
      },
      'q2-3': {
        prompt: 'What is the central subject of "Oath of the Horatii"?',
        options: [
          'Three brothers swearing loyalty to defend Rome',
          'Alexander’s victory feast',
          'Socrates bidding farewell',
          'Coronation of Napoleon'
        ],
        explanation: 'The three Horatii brothers swear an oath before their father to fight for Rome.'
      },
      'q2-4': {
        prompt: 'What inspired Edvard Munch to create "The Scream"?',
        options: [
          'A stormy North Sea voyage',
          'A blood-red Oslo sunset and inner dread',
          'A Shakespearean tragedy',
          'World War I'
        ],
        explanation: 'Walking in Oslo at sunset, Munch saw the sky turn crimson and sensed an endless scream in nature.'
      },
      'q2-5': {
        prompt: 'Why did Van Gogh paint his Arles "Sunflowers" series?',
        options: [
          'To decorate Paul Gauguin’s room in Arles',
          'As a gift for the Louvre',
          'For a Paris church commission',
          'For a children’s art school'
        ],
        explanation: 'He painted the series in the Yellow House at Arles to welcome his friend Paul Gauguin.'
      },
      'q2-6': {
        prompt:
          'What nineteenth-century innovation enabled Impressionists to leave studios and paint outdoors?',
        options: [
          'Industrial collapsible metal paint tubes',
          'A ban on indoor studios in Paris',
          'Discovery of natural lapis lazuli',
          'Official Paris Salon rules'
        ],
        explanation:
          'Portable premixed paint tubes—alongside the rise of photography—freed artists to set up easels in gardens and harbors.'
      },
      'q2-7': {
        prompt: 'Why did Honoré Daumier paint "The Third-Class Carriage"?',
        options: [
          'Realism — honest depiction of working-class life without flattery',
          'Romanticism — ancient mythological heroes',
          'Futurism — glorifying racing locomotives',
          'Pop Art — advertising luxury rail travel'
        ],
        explanation:
          'Realists like Courbet, Millet, and Daumier countered Romantic idealism by painting ordinary laborers with quiet dignity.'
      },
      'q2-8': {
        prompt:
          'How did Reza Abbasi transform Persian Miniature painting in the Isfahan School with works like "The Lovers"?',
        options: [
          'Popularized fluid single-sheet album drawings beyond royal manuscripts',
          'Eliminated all color in favor of charcoal',
          'Adopted strict European one-point perspective',
          'Painted five-meter oil canvases'
        ],
        explanation:
          'In Safavid Isfahan, Reza Abbasi elevated expressive calligraphy-like line and lyric single-page portraits.'
      },
      'q2-9': {
        prompt:
          'Which technique did Georges Seurat invent in "A Sunday Afternoon on the Island of La Grande Jatte"?',
        options: [
          'Scientific optical dots of pure color (Pointillism)',
          'Newspaper and wallpaper collage',
          'Dripping house paint onto floor canvases',
          'Soft smoky sfumato blending'
        ],
        explanation:
          'Guided by optical color theory, Seurat placed thousands of tiny pure pigment dots side by side to shimmer in the viewer’s eye.'
      },
      'q2-10': {
        prompt:
          'What drove Dadaism’s birth in 1916 and provocative readymades like Marcel Duchamp’s "Fountain"?',
        options: [
          'Anti-art protest against the absurdity and carnage of World War I',
          'Papal commissions to decorate Rome',
          'Glorification of the Roman Empire',
          'Exact reproduction of landscape photography'
        ],
        explanation:
          'Disillusioned by World War I, Dada artists in Zurich and New York wielded humor, chance, and readymades against war-making logic.'
      }
    }
  },
  3: {
    title: 'Art Historian',
    subtitle: '10 Questions — Visual Cues of Schools & Miniatures',
    questions: {
      'q3-1': {
        prompt: 'What precious material did Gustav Klimt apply directly onto "The Kiss"?',
        options: [
          'Genuine gold leaf',
          'Crushed pure lapis lazuli',
          'Ground pearl powder',
          'Liquid silver'
        ],
        explanation: '"The Kiss" stands as the climax of Klimt’s Golden Period with real sheets of gold leaf.'
      },
      'q3-2': {
        prompt: 'What is the soft-blending technique behind Mona Lisa’s subtle smile called?',
        options: ['Sfumato', 'Pointillism', 'Fresco', 'Gouache'],
        explanation: 'Sfumato ("vanished like smoke") creates imperceptible transitions between light and shadow.'
      },
      'q3-3': {
        prompt: 'Which mountain stands calmly in the background of "The Great Wave"?',
        options: ['Mount Fuji', 'The Alps', 'Mount Olympus', 'Mount Ararat'],
        explanation: 'The print belongs to Hokusai’s famous series "Thirty-Six Views of Mount Fuji."'
      },
      'q3-4': {
        prompt: 'To which period does Sandro Botticelli’s "The Birth of Venus" belong?',
        options: [
          'Florentine Early Renaissance',
          'French Impressionism',
          'Spanish Baroque',
          'Modernism'
        ],
        explanation: 'Botticelli painted this Early Renaissance landmark around 1485 in Florence.'
      },
      'q3-5': {
        prompt: 'Which blue pigments power the Dutch Baroque turban and Japanese Great Wave respectively?',
        options: [
          'Lapis Lazuli Ultramarine & Prussian Blue',
          'Turquoise & Saffron',
          'Indigo & Charcoal',
          'Ochre & Lead White'
        ],
        explanation: 'Vermeer prized natural lapis lazuli ultramarine, while Hokusai harnessed synthetic Prussian blue.'
      },
      'q3-6': {
        prompt:
          'How can you visually identify "The Court of Gayumars" and other Persian Miniatures?',
        options: [
          'Stacked bird’s-eye space, shadowless mineral glow, and frame-breaking trees',
          'Single-point perspective with heavy black shadows',
          'Comic-book outlines and Ben-Day print dots',
          'Thick drips of industrial paint across blank canvas'
        ],
        explanation:
          'Persian Miniatures avoid heavy cast shadows, stacking gardens and cliffs upward alongside Nastaliq calligraphy.'
      },
      'q3-7': {
        prompt:
          'What core Futurist idea does Umberto Boccioni’s bronze "Unique Forms of Continuity in Space" embody?',
        options: [
          'Fusing figure and rushing air to sculpt continuous speed',
          'Serene Renaissance pyramidal symmetry',
          'Static industrial Minimalist cubes',
          'Surrealist dream automatism'
        ],
        explanation:
          'Boccioni believed bodies merge with surrounding motion, casting wind-carved velocity directly in bronze.'
      },
      'q3-8': {
        prompt:
          'Jackson Pollock’s "Autumn Rhythm (Number 30)" is a classic example of which Abstract Expressionist mode?',
        options: [
          'All-Over Action Painting',
          'Social Realism',
          'Neo-Impressionist Pointillism',
          'Analytical Cubism'
        ],
        explanation:
          'In Pollock’s action painting, dense skeins of poured paint flow evenly from edge to edge with no single focal center.'
      },
      'q3-9': {
        prompt:
          'The sharp spotlighting across the girl and lieutenant amid darkness in Rembrandt’s "Night Watch" illustrates which Baroque device?',
        options: [
          'Chiaroscuro (dramatic light-dark contrast)',
          'Shadowless flat sfumato',
          'Flat Cloisonnism',
          'Industrial readymade'
        ],
        explanation: 'Chiaroscuro directs theatrical beams of light across velvety shadow for dramatic focus.'
      },
      'q3-10': {
        prompt:
          'What Surrealist strategy do the melting watches in Salvador Dalí’s "The Persistence of Memory" represent?',
        options: [
          'Photographic precision paired with impossible dreamlike situations',
          'Monochrome geometric critique of war',
          'Outdoor observation of shifting sunlight',
          'Complete exclusion of recognizable objects'
        ],
        explanation:
          'Veristic Surrealists like Dalí and Magritte rendered uncanny dreams with hyper-realistic surface detail.'
      }
    }
  },
  4: {
    title: 'Legend',
    subtitle: '10 Questions — Advanced Art Criticism',
    questions: {
      'q4-1': {
        prompt: 'In his letter to Émile Bernard, what did Van Gogh compare a starry sky to?',
        options: [
          'A green meadow speckled with dandelions',
          'A stormy northern ocean',
          'Parisian rose gardens',
          'Snow-capped mountains'
        ],
        explanation:
          'He wrote of wishing to paint a starry night just as he painted a green meadow dotted with dandelions by day.'
      },
      'q4-2': {
        prompt: 'Who is the contemplative disciple seated at the foot of the bed in "The Death of Socrates"?',
        options: ['Plato', 'Aristotle', 'Crito', 'Alexander'],
        explanation: 'David portrayed Plato—though younger in real life—as a reflective elder narrator at the foot of the bed.'
      },
      'q4-3': {
        prompt: 'What inspired the tall, slender church steeple in the village of "The Starry Night"?',
        options: [
          'Churches from Van Gogh’s Dutch homeland',
          'Notre-Dame de Paris',
          'The Parthenon in Athens',
          'The Eiffel Tower'
        ],
        explanation: 'The needle-like spire recalls childhood memories of churches in the Netherlands rather than Provençal towers.'
      },
      'q4-4': {
        prompt: 'Who are the two winged figures flying on the left side of "The Birth of Venus"?',
        options: [
          'Zephyr (West Wind) and Aura',
          'Apollo and Artemis',
          'Zeus and Hera',
          'Mercury and Pallas'
        ],
        explanation: 'Zephyr and Aura blow fragrant spring winds to carry Venus ashore on her shell.'
      },
      'q4-5': {
        prompt: 'How do warm highlights create cosmic motion in "The Starry Night"?',
        options: [
          'Through rhythmic eddies and concentric halos',
          'With rigid straight geometric lines',
          'Through black-and-white framing',
          'With flat monochrome gray'
        ],
        explanation: 'Swirling brushstrokes and concentric halos around the moon and stars generate turbulent cosmic energy.'
      },
      'q4-6': {
        prompt:
          'On what Minimalist principle do Donald Judd’s "Specific Objects" and Dan Flavin’s fluorescent tubes rely?',
        options: [
          'Eliminating metaphor to foreground industrial materials, repetition, and gallery space',
          'Distorted Expressionist brushwork conveying inner torment',
          'Classical perspective illustrating Roman mythology',
          'Silkscreened movie stars repeated in fluorescent ink'
        ],
        explanation:
          'Minimalist works refuse illusion, inviting viewers to experience physical proportion, light, and surrounding architecture directly.'
      },
      'q4-7': {
        prompt: 'What commercial printing motif did Roy Lichtenstein bring to museums in "Whaam!"?',
        options: [
          'Ben-Day print dots and comic-strip speech bubbles',
          'Thin meditative washes of Color Field paint',
          'Byzantine gold leaf and Art Nouveau tendrils',
          'Tilted Japanese woodblock perspective'
        ],
        explanation:
          'Lichtenstein enlarged thick black outlines and Ben-Day halftone dots onto monumental canvases to define Pop Art.'
      },
      'q4-8': {
        prompt:
          'Who created the Berlin Dada photomontage "Cut with the Kitchen Knife through the Last Weimar Beer-Belly Cultural Epoch"?',
        options: [
          'Hannah Höch — sharp satirical critique of postwar politics and gender roles',
          'Leonora Carrington — alchemy and Celtic mythology',
          'Lee Krasner — collaging torn abstract canvases',
          'Agnes Martin — delicate hand-drawn pencil grids'
        ],
        explanation:
          'Hannah Höch pioneered political photomontage, slicing magazine images to satirize Weimar politicians and celebrate the "New Woman."'
      },
      'q4-9': {
        prompt:
          'Why are Mark Rothko’s "Orange, Red, Yellow" and the Rothko Chapel categorized as Color Field painting?',
        options: [
          'Luminous floating rectangles evoke silent emotional contemplation',
          'Rapid jagged outlines depict trains and racing cars',
          'Peasants are rendered in natural French daylight',
          'Violins and bottles fracture into overlapping gray facets'
        ],
        explanation:
          'Using whisper-thin glazes and soft-edged rectangles, Rothko replaced narrative with pure meditative presence.'
      },
      'q4-10': {
        prompt:
          'Which Isfahan master painted the documentary "Portrait of Reza Abbasi Wearing Eyeglasses" (1676)?',
        options: [
          'Mu’in Musavvir — a tender record of painting tools, spectacles, and filial devotion',
          'Kamāl ud-Dīn Behzād — a Timurid construction workshop in Herat',
          'Sultan Muhammad — the crown jewel folio of Shah Tahmasp’s Shahnameh',
          'Aqa Mirak — an illustrated royal scene from Khusraw and Shirin'
        ],
        explanation:
          'Forty years after his teacher’s death, Mu’in Musavvir inscribed and completed this intimate memorial portrait in 1676.'
      }
    }
  },
  5: {
    title: 'Grandmaster',
    subtitle: '12 Questions — Close-Crop Challenge, Tight Timer & High Pass Bar',
    questions: {
      'q5-1': {
        prompt:
          'Which Herat School miniature and master does this ultra-close architectural crown and tile detail belong to?',
        options: [
          'Yusuf Fleeing Zulaykha — Kamāl ud-Dīn Behzād',
          'The Court of Gayumars — Sultan Muhammad',
          'Majnun in the Wilderness — Mir Sayyid Ali',
          'The Prophet’s Ascension — Aqa Mirak'
        ],
        explanation:
          'The intricate seven-door palace with muqarnas vaults and turquoise tilework is Behzād’s signature masterpiece in Sa’di’s Bustan (1488).'
      },
      'q5-2': {
        prompt:
          'In this close-up crop of Renaissance mythology, whose hand and wind-blown floral cloak appear?',
        options: [
          'Primavera — Botticelli',
          'The Birth of Venus — Botticelli',
          'The Last Supper — Da Vinci',
          'The Holy Trinity — Masaccio'
        ],
        explanation:
          'On the right side of "The Birth of Venus," an Hora holds out an embroidered crimson-and-gold mantle to cloak Venus.'
      },
      'q5-3': {
        prompt: 'Who is captured in this extreme left crop of "Las Meninas," and what emblem does he wear?',
        options: [
          'Diego Velázquez himself holding brush, palette, and the Order of Santiago cross',
          'José Nieto, the Queen’s chamberlain, standing in the doorway',
          'King Philip IV beside the giant easel',
          'Rembrandt in his Amsterdam studio'
        ],
        explanation:
          'Velázquez painted himself on the left of "Las Meninas" wearing the red cross of the Knighthood of Santiago.'
      },
      'q5-4': {
        prompt:
          'Which Isfahan School master drew the intimate calligraphic portrait "Hakim Shifa’i" with flowing, tapered ink lines?',
        options: [
          'Sultan Muhammad Tabrizi',
          'Kamāl ud-Dīn Behzād',
          'Reza Abbasi',
          'Mir Sayyid Ali'
        ],
        explanation:
          'Reza Abbasi captured the Safavid court physician and poet Hakim Shifa’i with psychological realism and rhythmic brushwork.'
      },
      'q5-5': {
        prompt:
          'Which Cubist followed Picasso and Braque by painting the crystalline "Portrait of Pablo Picasso" (1912) in luminous blues and ochres?',
        options: ['Paul Klee', 'Juan Gris', 'Fernand Léger', 'Georges Braque'],
        explanation:
          'Juan Gris built a disciplined diagonal grid of shimmering prisms in his 1912 Analytical Cubist homage to Picasso.'
      },
      'q5-6': {
        prompt:
          'These swirling trails of smoke, rain, and rail tracks are the late signature of which British Romantic pioneer?',
        options: [
          'John Constable — The Hay Wain',
          'J. M. W. Turner — Rain, Steam and Speed',
          'Caspar David Friedrich — The Sea of Ice',
          'Claude Monet — Gare Saint-Lazare'
        ],
        explanation:
          'In 1844, Turner dissolved a rushing Great Western Railway locomotive into rainstorm, steam, and golden atmosphere.'
      },
      'q5-7': {
        prompt:
          'Which loyal Isfahan painter created intimate single-sheet ink studies like the "Old Shepherd" around 1676?',
        options: [
          'Mu’in Musavvir — Old Shepherd in the Isfahan School',
          'Aqa Mirak — Khusraw and Shirin',
          'Kamāl ud-Dīn Behzād — Battle of Timur',
          'Mir Sayyid Ali — School Workshop Scene'
        ],
        explanation:
          'Mu’in Musavvir, Reza Abbasi’s devoted pupil, portrayed everyday shepherds and street scenes with fluid grace.'
      },
      'q5-8': {
        prompt:
          'Which Neoplasticist canvas features this strict black grid and pure primary rectangles of red, blue, and yellow?',
        options: [
          'Composition 8 — Wassily Kandinsky',
          'Composition II in Red, Blue, and Yellow — Piet Mondrian',
          'Harran II — Frank Stella',
          'Suprematist Composition — Kazimir Malevich'
        ],
        explanation:
          'Piet Mondrian distilled painting in De Stijl (Neoplasticism) to perpendicular black lines and pure primary colors.'
      },
      'q5-9': {
        prompt:
          'Which Italian Baroque master sculpted this close-cropped marble arm and tense torsion in the midst of action?',
        options: [
          'Michelangelo’s Marble David (calm before the throw)',
          'Bernini’s David (mid-twist releasing the sling)',
          'Walking Man — Alberto Giacometti',
          'Unique Forms of Continuity in Space — Umberto Boccioni'
        ],
        explanation:
          'Unlike Michelangelo’s poised youth, Gian Lorenzo Bernini carved David mid-twist, biting his lip at the peak of motion.'
      },
      'q5-10': {
        prompt:
          'What does "The Fighting Temeraire," showing a majestic warship towed by a steam tugboat, symbolize?',
        options: [
          'Sunset of the age of sail and dawn of the industrial steam era',
          'Naval victory in the Mediterranean',
          'Futurist praise for Italian racing trains',
          'Revival of Renaissance architecture in Venice'
        ],
        explanation:
          'Turner paired the ghostly Trafalgar veteran ship with a fiery dark tugboat to elegize the passing of sailing empires.'
      },
      'q5-11': {
        prompt:
          'With razor-sharp angles and acid greens, Ernst Ludwig Kirchner’s "Street, Berlin" belongs to which Expressionist group?',
        options: [
          'Die Brücke ("The Bridge") in Germany',
          'Der Blaue Reiter ("The Blue Rider")',
          'The French Barbizon School',
          'The Paris Pointillist Society'
        ],
        explanation:
          'Founding Die Brücke, Kirchner used jagged Gothic lines and jarring hues to capture urban tension and alienation.'
      },
      'q5-12': {
        prompt:
          'Who painted the witty Safavid Tabriz miniature "Allegory of Worldly and Otherworldly Drunkenness" from Hafez’s Divan?',
        options: [
          'Kamāl ud-Dīn Behzād',
          'Sultan Muhammad Tabrizi',
          'Mu’in Musavvir',
          'Reza Abbasi'
        ],
        explanation:
          'Sultan Muhammad signed this playful folio blending earthly tavern revelers with mystic angels sipping spiritual wine.'
      }
    }
  }
};

export function localizeQuizLevel(level: QuizLevel, lang: AppLanguage): QuizLevel {
  if (lang === 'fa') return level;
  const enLevel = QUIZ_LEVELS_EN[level.level];
  if (!enLevel) return level;
  return {
    ...level,
    title: enLevel.title,
    subtitle: enLevel.subtitle,
    questions: level.questions.map((q) => {
      const qEn = enLevel.questions[q.id];
      return qEn
        ? {
            ...q,
            prompt: qEn.prompt,
            options: qEn.options,
            explanation: qEn.explanation
          }
        : q;
    })
  };
}

// =========================================================================
// 5. GuessGame Rounds (12 Visual/Emoji + 12 Styles/Artists)
// =========================================================================

export interface VisualGuessEn {
  emojiHint: string;
  correct: string;
  options: [string, string, string, string];
  artistName: string;
  styleName: string;
}

export const VISUAL_GUESS_EN: Record<string, VisualGuessEn> = {
  'g-socrates': {
    emojiHint: 'Greek philosopher and the cup of hemlock',
    correct: 'The Death of Socrates',
    options: ['Oath of the Horatii', 'The Death of Socrates', 'Las Meninas', 'The Last Supper'],
    artistName: 'Jacques-Louis David',
    styleName: 'Neoclassicism'
  },
  'g-starry': {
    emojiHint: 'Swirling night sky above a quiet village',
    correct: 'The Starry Night',
    options: ['The Potato Eaters', 'The Starry Night', 'The Great Wave off Kanagawa', 'The Scream'],
    artistName: 'Vincent van Gogh',
    styleName: 'Post-Impressionism'
  },
  'g-pearl': {
    emojiHint: 'Mona Lisa of the North with a glowing pearl',
    correct: 'Girl with a Pearl Earring',
    options: ['Girl with a Pearl Earring', 'Mona Lisa', 'The Birth of Venus', 'Las Meninas'],
    artistName: 'Johannes Vermeer',
    styleName: 'Baroque'
  },
  'g-wave': {
    emojiHint: 'Towering wave facing a sacred mountain',
    correct: 'The Great Wave off Kanagawa',
    options: ['The Birth of Venus', 'The Great Wave off Kanagawa', 'The Kiss', 'The Starry Night'],
    artistName: 'Katsushika Hokusai',
    styleName: 'Ukiyo-e'
  },
  'g-sunflowers': {
    emojiHint: 'Yellow and golden blossoms in an Arles vase',
    correct: 'Sunflowers',
    options: ['The Kiss', 'Sunflowers', 'The Potato Eaters', 'The Death of Socrates'],
    artistName: 'Vincent van Gogh',
    styleName: 'Post-Impressionism'
  },
  'g-scream': {
    emojiHint: 'Anxious cry beneath a blood-red sky',
    correct: 'The Scream',
    options: ['The Scream', 'Mona Lisa', 'Oath of the Horatii', 'The Kiss'],
    artistName: 'Edvard Munch',
    styleName: 'Expressionism'
  },
  'g-yusuf': {
    emojiHint: 'Seven-door palace scene from Sa’di’s Bustan (Herat School)',
    correct: 'Yusuf Fleeing Zulaykha',
    options: [
      'The Court of Gayumars',
      'Yusuf Fleeing Zulaykha',
      'Castle of Khawarnaq',
      'The Lovers'
    ],
    artistName: 'Kamāl ud-Dīn Behzād',
    styleName: 'Persian Miniature'
  },
  'g-gayumars': {
    emojiHint: 'Shah Tahmasp’s Shahnameh and golden mountain court',
    correct: 'The Court of Gayumars',
    options: [
      'The Court of Gayumars',
      'The Prophet’s Ascension',
      'The Lovers',
      'Feast of Sada'
    ],
    artistName: 'Sultan Muhammad Tabrizi',
    styleName: 'Persian Miniature'
  },
  'g-wanderer': {
    emojiHint: 'Lone traveler seen from behind overlooking clouds and fog',
    correct: 'Wanderer above the Sea of Fog',
    options: [
      'The Sea of Ice',
      'Wanderer above the Sea of Fog',
      'Rain, Steam and Speed',
      'Liberty Leading the People'
    ],
    artistName: 'Caspar David Friedrich',
    styleName: 'Romanticism'
  },
  'g-moulin': {
    emojiHint: 'Dappled sunlight across dancers in a Parisian garden',
    correct: 'Dance at Le Moulin de la Galette',
    options: [
      'Luncheon of the Boating Party',
      'The Dance Class',
      'Dance at Le Moulin de la Galette',
      'Impression, Sunrise'
    ],
    artistName: 'Pierre-Auguste Renoir',
    styleName: 'Impressionism'
  },
  'g-guernica': {
    emojiHint: 'Black-and-white anti-war mural in shattered forms',
    correct: 'Guernica',
    options: [
      'Les Demoiselles d’Avignon',
      'Guernica',
      'Violin and Candlestick',
      'The Persistence of Memory'
    ],
    artistName: 'Pablo Picasso',
    styleName: 'Cubism'
  },
  'g-whaam': {
    emojiHint: 'Comic-book jet explosion with sound lettering and Ben-Day dots',
    correct: 'Whaam!',
    options: ['Drowning Girl', 'Marilyn Diptych', 'Whaam!', 'A Bigger Splash'],
    artistName: 'Roy Lichtenstein',
    styleName: 'Pop Art'
  }
};

export interface StyleGuessEn {
  prompt: string;
  clueTitle: string;
  clueText: string;
  correct: string;
  options: [string, string, string, string];
  explanation: string;
}

export const STYLE_GUESS_EN: Record<string, StyleGuessEn> = {
  'sk-renaissance': {
    prompt: 'Which art style do these visual hallmarks belong to?',
    clueTitle: 'How to Spot It (14th–16th Century)',
    clueText:
      'Linear Perspective & Spatial Depth: Architectural lines converge toward a clear horizon vanishing point · Pyramidal Balance & Calm Proportion: Figures arranged in poised triangular harmony.',
    correct: 'Renaissance',
    options: ['Renaissance', 'Baroque', 'Futurism', 'Expressionism'],
    explanation:
      'During the Renaissance, linear perspective, poised triangular compositions, and soft sfumato replaced flat medieval space.'
  },
  'sk-behzad': {
    prompt: 'Which miniature master was dubbed "Raphael of the East" and led the Herat School?',
    clueTitle: 'Persian Miniature / Herat School · c. 1450 – 1535',
    clueText:
      'The foremost Persian miniature master, who brought real everyday people, vivid psychology, and dynamic architecture into Timurid and early Safavid manuscripts.',
    correct: 'Kamāl ud-Dīn Behzād',
    options: ['Reza Abbasi', 'Kamāl ud-Dīn Behzād', 'Mu’in Musavvir', 'Sultan Muhammad Tabrizi'],
    explanation:
      'In Herat, Kamāl ud-Dīn Behzād transformed Persian painting with lifelike gestures, architectural clarity, and everyday workers.'
  },
  'sk-baroque': {
    prompt:
      'Which style relies on sharp light-dark contrast (chiaroscuro) and sweeping diagonals for emotional impact?',
    clueTitle: 'Origins & Drama (17th Century)',
    clueText:
      'A dramatic spotlight strikes a face or focal gesture while the surrounding scene recedes into deep velvety shadow.',
    correct: 'Baroque',
    options: ['Impressionism', 'Minimalism', 'Baroque', 'Cubism'],
    explanation:
      'Baroque masters—Caravaggio, Bernini, Rubens, Velázquez, Vermeer, and Rembrandt—turned Renaissance poise into theatrical light and motion.'
  },
  'sk-impressionism': {
    prompt: 'This historical backdrop sparked the birth of which movement?',
    clueTitle: 'Historical Background (1860s–1880s)',
    clueText:
      'Photography and portable metal paint tubes enabled young painters to carry easels to gardens and along the Seine, painting shadows in blue and violet instead of black.',
    correct: 'Impressionism',
    options: ['Realism', 'Impressionism', 'Dadaism', 'Romanticism'],
    explanation:
      'Impressionism—led by Monet, Renoir, and Degas—set out outdoors to capture fleeting moments of daylight.'
  },
  'sk-turner': {
    prompt:
      'Which British Romantic "Painter of Light" created "The Fighting Temeraire" and "Rain, Steam and Speed"?',
    clueTitle: 'Romanticism · London, Great Britain',
    clueText:
      'In his late canvases, solid forms dissolve into swirling golden light, sea spray, and steam—deeply inspiring the Impressionists.',
    correct: 'J. M. W. Turner',
    options: [
      'Caspar David Friedrich',
      'Eugène Delacroix',
      'J. M. W. Turner',
      'David Hockney'
    ],
    explanation:
      'J. M. W. Turner melted ships and horizons into luminous storm atmosphere, bridging Romanticism and Impressionism.'
  },
  'sk-seurat': {
    prompt:
      'Which Post-Impressionist invented scientific Pointillism in "A Sunday Afternoon on the Island of La Grande Jatte"?',
    clueTitle: 'Post-Impressionism · 1859 – 1891',
    clueText:
      'Placed thousands of tiny dots of pure pigment side by side so they vibrate optically in the viewer’s eye.',
    correct: 'Georges Seurat',
    options: ['Paul Gauguin', 'Georges Seurat', 'Paul Cézanne', 'Pierre-Auguste Renoir'],
    explanation:
      'Georges Seurat applied optical color physics to arrange countless pure dots into timeless, luminous order.'
  },
  'sk-cubism': {
    prompt:
      'Which style breaks objects into geometric planes to show front and profile views simultaneously?',
    clueTitle: 'How to Spot It (Paris)',
    clueText:
      'A face appears in profile and frontal view at once, or a musical instrument is shown simultaneously from multiple angles.',
    correct: 'Cubism',
    options: ['Cubism', 'Surrealism', 'Abstract Expressionism', 'Persian Miniature'],
    explanation:
      'Pioneered around 1907 by Pablo Picasso and Georges Braque (followed by Juan Gris), Cubism flattened multiple viewpoints onto one surface.'
  },
  'sk-futurism': {
    prompt:
      'Glorifying speed, machinery, electric light, and repeating limbs in motion defines which Italian movement?',
    clueTitle: 'Manifesto & Energy (1909 onward)',
    clueText:
      'Legs, tails, or wheels repeat like rapid film frames to transmit urban noise and velocity—as in Boccioni’s bronze and Balla’s rushing dachshund above.',
    correct: 'Futurism',
    options: ['Dadaism', 'Futurism', 'Realism', 'Minimalism'],
    explanation:
      'Launched in 1909 by Marinetti, Boccioni, Balla, and Severini, Futurism celebrated modern speed and industrial dynamism.'
  },
  'sk-duchamp': {
    prompt:
      'Which Dada artist coined the "readymade" with "Fountain" (1917), proving art is an idea before visual pleasure?',
    clueTitle: 'Dadaism · 1887 – 1968',
    clueText:
      'By signing everyday objects and sketching a mustache onto a Mona Lisa postcard, he shifted art from craft to conceptual thought.',
    correct: 'Marcel Duchamp',
    options: ['Hannah Höch', 'Max Ernst', 'Marcel Duchamp', 'René Magritte'],
    explanation:
      'Marcel Duchamp elevated choice and idea over handcraft, becoming the godfather of twentieth-century Conceptual Art.'
  },
  'sk-miniature-cues': {
    prompt:
      'Stacked bird’s-eye perspective, absence of dark shadows, and trees spilling past gilded borders identify which art?',
    clueTitle: 'How to Spot It (Herat, Tabriz & Isfahan)',
    clueText:
      'Shadowless luminous space, mineral lapis and cinnabar pigments, and poetic harmony with Nastaliq calligraphy.',
    correct: 'Persian Miniature',
    options: ['Neoclassicism', 'Pop Art', 'Persian Miniature', 'Minimalism'],
    explanation:
      'Masters including Behzād, Sultan Muhammad, Aqa Mirak, Mir Sayyid Ali, Reza Abbasi, and Mu’in Musavvir perfected this luminous tradition.'
  },
  'sk-pollock': {
    prompt:
      'Pouring and dripping paint onto floor-spread canvases is the signature of which Abstract Expressionist?',
    clueTitle: 'Abstract Expressionism · New York',
    clueText:
      'Took canvases off the easel onto the studio floor, dancing rhythmically around them to drip industrial enamel across every inch.',
    correct: 'Jackson Pollock',
    options: ['Mark Rothko', 'Jackson Pollock', 'Willem de Kooning', 'Frank Stella'],
    explanation:
      'Jackson Pollock forged New York School Action Painting through rhythmic, full-body drip compositions.'
  },
  'sk-minimalism': {
    prompt:
      '"What you see is what you see" alongside modular industrial boxes and fluorescent tubes defines which style?',
    clueTitle: 'Philosophy (1960s – Present)',
    clueText:
      'Donald Judd, Agnes Martin, Frank Stella, and Dan Flavin stripped away narrative and brushwork to highlight pure proportion and room light.',
    correct: 'Minimalism',
    options: ['Romanticism', 'Minimalism', 'Post-Impressionism', 'Baroque'],
    explanation:
      'Minimalism arose in the 1960s as a cool, geometric counterpoint to Abstract Expressionist drama and Pop Art consumer spectacle.'
  }
};

// =========================================================================
// 6. Default Music Tracks (6 Built-in Tracks)
// =========================================================================

const MUSIC_TRACKS_EN: Record<string, { title: string; artist: string }> = {
  builtin_starry_nocturne: {
    title: 'Starry Night Nocturne',
    artist: 'ARTSY Atelier Orchestra'
  },
  builtin_giverny_morning: {
    title: 'Morning in the Giverny Garden',
    artist: 'Impressionist Trio'
  },
  builtin_atelier_dream: {
    title: 'Painter’s Studio Reverie',
    artist: 'ARTSY Piano & Harp'
  },
  builtin_renaissance_lute: {
    title: 'Lute Echoes in Florence Garden',
    artist: 'ARTSY Lute & Strings Solo'
  },
  builtin_herat_dawn: {
    title: 'Dawn at the Herat Gallery',
    artist: 'ARTSY Traditional Ensemble'
  },
  builtin_paris_waltz: {
    title: 'Rainy Evening in Paris',
    artist: 'ARTSY Instrumental Piano'
  }
};

export function localizeMusicTrack(track: MusicTrack, lang: AppLanguage): MusicTrack {
  if (lang === 'fa') return track;
  const enMeta = MUSIC_TRACKS_EN[track.id];
  let uploaderName = track.uploaderName;
  if (uploaderName === 'سایت آرتزی') uploaderName = 'ARTSY Site';
  else if (uploaderName === 'آپلود شده توسط ادمین') uploaderName = 'Uploaded by Admin';
  else if (uploaderName === 'مهمان آرت‌زی') uploaderName = 'ARTSY Guest';
  else if (uploaderName === 'کاربر آرت‌زی') uploaderName = 'ARTSY User';

  return {
    ...track,
    title: enMeta ? enMeta.title : track.title,
    artist: enMeta ? enMeta.artist : track.artist,
    uploaderName
  };
}
