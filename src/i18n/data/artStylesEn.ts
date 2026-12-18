import type { ArtStyleEntry, StyleArtistProfile, StyleArtistWork } from '../../data/artStyles';
import type { AppLanguage } from '../LanguageContext';

export interface StyleWorkEn {
  title: string;
  year: string;
  note: string;
  medium?: string;
  museum?: string;
  description?: string;
}

export interface StyleArtistEn {
  name: string;
  lifespan: string;
  origin: string;
  role: string;
  bio: string;
  contribution?: string;
  fullBio?: string[];
  keyWorks: StyleWorkEn[];
}

export interface ArtStyleEn {
  name: string;
  era: string;
  region: string;
  tagline: string;
  background: string[];
  historyAndOrigins: string[];
  recognitionGuide: {
    intro: string;
    pillars: { title: string; detail: string }[];
    quickChecklist: string[];
  };
  artists: Record<string, StyleArtistEn>;
}

export const ART_STYLES_EN: Record<string, ArtStyleEn> = {
  renaissance: {
    name: 'Renaissance',
    era: '14th – 16th Century CE (c. 1400 – 1600)',
    region: 'Italy (Florence, Rome & Venice) and Northern Europe',
    tagline: 'Rebirth of science, humanism, linear perspective, and classical harmony',
    background: [
      'Before the Renaissance, medieval European art largely served the Church through flat spaces, gilded backdrops, and symbolic rather than anatomical proportions. In the fourteenth century, flourishing trade in Italian city-states such as Florence and Venice—alongside wealthy patrons like the Medici family—created fertile ground for artists and scholars.',
      'At the same time, the rediscovery of ancient Greek and Roman manuscripts and sculptures sparked the philosophy of Humanism, placing reason, empirical observation, and human dignity at the heart of culture.'
    ],
    historyAndOrigins: [
      'Meaning "rebirth," the Renaissance began in the late thirteenth century with Giotto, who brought weight and genuine human emotion back into painting. In early fifteenth-century Florence, architects like Brunelleschi formulated linear perspective, which Masaccio, Botticelli, Leonardo da Vinci, Michelangelo, and Raphael soon carried to mastery.',
      'Artists sought to break free from rigid medieval symbolism and unite art with science—studying anatomy, optics, and geometry to build living three-dimensional worlds on panels and walls.'
    ],
    recognitionGuide: {
      intro:
        'To recognize a Renaissance work at a glance, look for geometric order, believable spatial depth, and poised, balanced human figures:',
      pillars: [
        {
          title: 'Linear Perspective & Scientific Depth',
          detail:
            'Architectural cornices, tiled floors, and columns converge toward a single vanishing point on the horizon to convey believable three-dimensional space.'
        },
        {
          title: 'Pyramidal Composition & Serene Balance',
          detail:
            'Figures are frequently grouped into stable triangular forms that radiate poise, clarity, and classical harmony.'
        },
        {
          title: 'Accurate Anatomy & Soft Sfumato Shading',
          detail:
            'Musculature, hands, and drapery follow real anatomical structure, with smooth tonal transitions replacing harsh outlines.'
        },
        {
          title: 'Mythology & Human Portraiture Alongside Sacred Themes',
          detail:
            'Classical Greco-Roman myths and lifelike portraits set before sweeping natural landscapes appear alongside biblical scenes.'
        }
      ],
      quickChecklist: [
        'Clear vanishing point in architectural backgrounds',
        'Smooth transitions of light and shadow on skin and faces',
        'Balanced, symmetrical poise without exaggerated drama',
        'Natural landscapes visible behind portraits'
      ]
    },
    artists: {
      'st-davinci': {
        name: 'Leonardo da Vinci',
        lifespan: '1452 – 1519',
        origin: 'Vinci, Italy',
        role: 'Polymath and supreme master of sfumato in the High Renaissance',
        bio: 'Painter, engineer, anatomist, and inventor who fused scientific observation of nature with subtle psychological portraiture.',
        keyWorks: [
          {
            title: 'Mona Lisa (La Gioconda)',
            year: '1503–1519',
            note: 'Peerless icon of smoky sfumato and an enigmatic smile before a misty landscape.'
          },
          {
            title: 'The Last Supper',
            year: '1495–1498',
            note: 'Masterwork of one-point perspective and vivid reactions among twelve apostles.'
          }
        ]
      },
      'st-botticelli': {
        name: 'Sandro Botticelli',
        lifespan: '1445 – 1510',
        origin: 'Florence, Italy',
        role: 'Poet of flowing line and reviver of classical myths in the Early Renaissance',
        bio: 'Supported by the Medici court, he painted lyrical allegories filled with rhythmic contour lines and poetic grace.',
        keyWorks: [
          {
            title: 'The Birth of Venus',
            year: 'c. 1485',
            note: 'Graceful mythological vision with rippling golden hair and spring breezes.'
          },
          {
            title: 'Primavera (Spring)',
            year: 'c. 1482',
            note: 'Allegory of spring in an orange grove rendered with hundreds of botanical species.'
          }
        ]
      },
      'st-masaccio': {
        name: 'Masaccio',
        lifespan: '1401 – 1428',
        origin: 'Florence, Italy',
        role: 'First Renaissance painter to master scientific perspective and sculptural volume',
        bio: 'Despite dying at twenty-six, he transformed Western painting by unifying Brunelleschi’s linear perspective with directional natural light.',
        keyWorks: [
          {
            title: 'The Holy Trinity',
            year: 'c. 1427',
            note: 'First monumental fresco built on strict mathematical perspective illusion.'
          },
          {
            title: 'The Tribute Money',
            year: 'c. 1425',
            note: 'Continuous three-part narrative anchored by weighty, shadowed figures.'
          }
        ]
      },
      'st-giotto': {
        name: 'Giotto di Bondone',
        lifespan: 'c. 1267 – 1337',
        origin: 'Tuscany, Italy',
        role: 'Pioneering bridge from flat Byzantine art to Renaissance naturalism',
        bio: 'Freed figures from stiff medieval conventions, restoring physical weight, deep grief, and real stage depth to frescoes.',
        keyWorks: [
          {
            title: 'Lamentation (Scrovegni Chapel)',
            year: 'c. 1305',
            note: 'Milestone in raw human emotion and foreshortened figures turned from the viewer.'
          }
        ]
      }
    }
  },
  baroque: {
    name: 'Baroque',
    era: '17th – Mid-18th Century CE (c. 1600 – 1750)',
    region: 'Rome, Spain, Flanders, and the Netherlands',
    tagline: 'Theatrical grandeur, stark chiaroscuro lighting, heightened emotion, and motion',
    background: [
      'By the late sixteenth century, the serene symmetry of the High Renaissance gave way to religious upheaval across Europe. During the Counter-Reformation, the Catholic Church championed art that would stir ordinary viewers directly through emotion and awe rather than detached intellect.',
      'Meanwhile in Protestant territories such as the Dutch Republic, prosperous merchants fueled demand for group portraits, quiet domestic scenes, and dazzling still lifes.'
    ],
    historyAndOrigins: [
      'Spearheaded in Rome by Caravaggio in painting and Bernini in sculpture and architecture, Baroque art spread rapidly across Spain, France, Flanders, and Holland. Artists shattered Renaissance stillness to thrust the viewer straight into the climax of action.',
      'Dramatic "chiaroscuro" and "tenebrism" became essential tools for sculpting tension, mystery, and psychological depth out of velvet darkness.'
    ],
    recognitionGuide: {
      intro:
        'Baroque artworks announce themselves immediately through theatrical staging, spotlighted illumination, and surging movement:',
      pillars: [
        {
          title: 'High-Contrast Light & Shadow (Chiaroscuro)',
          detail:
            'A focused beam illuminates faces or key gestures while surrounding areas sink into deep velvety darkness.'
        },
        {
          title: 'Diagonal Compositions & Intense Motion',
          detail:
            'In place of calm Renaissance triangles, slanted axes, reaching hands, and billowing fabric capture peak action.'
        },
        {
          title: 'Dazzling Textures & Material Opulence',
          detail:
            'Gleaming armor, velvet, silk, blown glass, pearls, and living skin rendered with startling tactile realism.'
        },
        {
          title: 'Drawing the Viewer Inside the Scene',
          detail:
            'Figures seem to spill out past the picture frame or lock eyes directly with the observer.'
        }
      ],
      quickChecklist: [
        'Dramatic spotlighting against very dark backgrounds',
        'Diagonal lines capturing peak narrative action',
        'Intense facial emotion and theatrical gestures',
        'Masterful sheen on fabrics, metals, and pearls'
      ]
    },
    artists: {
      'st-rembrandt': {
        name: 'Rembrandt van Rijn',
        lifespan: '1606 – 1669',
        origin: 'Leiden & Amsterdam, Netherlands',
        role: 'Supreme master of inner light, psychological portraiture, and self-portraits',
        bio: 'With golden chiaroscuro and richly impastoed brushwork, he laid bare not just likenesses, but the inner sorrow and humanity of his subjects.',
        keyWorks: [
          {
            title: 'The Night Watch',
            year: '1642',
            note: 'Revolutionized group portraiture by turning stiff militia rows into a bustling march.'
          },
          {
            title: 'The Return of the Prodigal Son',
            year: 'c. 1669',
            note: 'Tender masterpiece of forgiveness bathed in warm golden shadows.'
          }
        ]
      },
      'st-vermeer': {
        name: 'Johannes Vermeer',
        lifespan: '1632 – 1675',
        origin: 'Delft, Netherlands',
        role: 'Poet of soft window daylight and tranquil domestic interiors',
        bio: 'Using precious lapis lazuli ultramarine and optical clarity, he turned fleeting everyday chores into luminous jewels.',
        keyWorks: [
          {
            title: 'Girl with a Pearl Earring',
            year: 'c. 1665',
            note: 'Luminous eyes, parted lips, and pearl highlight against a deep dark backdrop.'
          },
          {
            title: 'The Milkmaid',
            year: 'c. 1658',
            note: 'Soft morning window light sparkling across bread crusts, earthenware, and yellow bodice.'
          }
        ]
      },
      'st-velazquez': {
        name: 'Diego Velázquez',
        lifespan: '1599 – 1660',
        origin: 'Seville & Madrid, Spain',
        role: 'Spanish court painter famed for mirrored spatial depth and fluid brushwork',
        bio: 'Achieved effortless realism and atmospheric depth with brushstrokes that read as abstract up close yet startlingly alive from afar.',
        keyWorks: [
          {
            title: 'Las Meninas',
            year: '1656',
            note: 'Ingenious interplay of gazes, rear mirror reflection, and the artist inside his own canvas.'
          }
        ]
      },
      'st-rubens': {
        name: 'Peter Paul Rubens',
        lifespan: '1577 – 1640',
        origin: 'Antwerp, Flanders (Belgium)',
        role: 'Champion of passionate Flemish Baroque color and surging energy',
        bio: 'Blended Italian Renaissance grandeur with Northern vitality in monumental canvases brimming with warmth and movement.',
        keyWorks: [
          {
            title: 'The Descent from the Cross',
            year: '1612–1614',
            note: 'Sweeping diagonal composition contrasting a bright white shroud against stormy darkness.'
          }
        ]
      },
      'st-bernini': {
        name: 'Gian Lorenzo Bernini',
        lifespan: '1598 – 1680',
        origin: 'Naples & Rome, Italy',
        role: 'Foremost Italian Baroque sculptor and architect who set marble in motion',
        bio: 'Carved hard Carrara marble so fluidly that stone appears to breathe, twist, and erupt with living emotion.',
        keyWorks: [
          {
            title: 'Apollo and Daphne',
            year: '1622–1625',
            note: 'Fingertips sprouting delicate laurel leaves at the climax of mythical pursuit.'
          }
        ]
      }
    }
  },
  romanticism: {
    name: 'Romanticism',
    era: 'Late 18th – Mid-19th Century CE (c. 1780 – 1850)',
    region: 'France, Germany, Britain, and Spain',
    tagline: 'Surge of emotion, untamed majesty of nature, imagination, and individual freedom',
    background: [
      'Romanticism emerged amid historic turbulence: the French Revolution, Napoleonic Wars, and early industrialization transforming quiet landscapes with factory smoke and machinery. Meanwhile, Enlightenment rationalism and Neoclassicism insisted on cool reason and strict academic rules.',
      'Young poets and painters felt cold logic and mechanization caged the human spirit, deep feeling, nature’s mystery, and untamed imagination.'
    ],
    historyAndOrigins: [
      'Rooted in late eighteenth-century German and British literature, Romanticism peaked in painting through Théodore Géricault and Eugène Delacroix in France, Caspar David Friedrich in Germany, J. M. W. Turner in Britain, and Francisco Goya in Spain.',
      'Born directly against Neoclassical rigidity and industrial conformity, Romantics declared intuition and emotion higher guides than academic rules—elevating awe, storm, melancholy, and human smallness before the "Sublime."'
    ],
    recognitionGuide: {
      intro:
        'Romantic canvases pulse with emotional intensity, turbulent skies, and impassioned color:',
      pillars: [
        {
          title: 'Untamed Power & Majesty of Nature',
          detail:
            'Raging seas, mist-shrouded peaks, fiery sunsets, and ancient ruins dwarfing solitary onlookers.'
        },
        {
          title: 'Color & Expressive Brushwork Over Crisp Line',
          detail:
            'Trading smooth Neoclassical edges for bold strokes, rough impasto, and blazing warm palettes.'
        },
        {
          title: 'Epic, Revolutionary & Mythic Themes',
          detail:
            'Struggles for liberty, nightmares, medieval lore, exotic lands, and solitary contemplation.'
        }
      ],
      quickChecklist: [
        'Wild nature, storms, thick mist, or dramatic skies',
        'A lone figure seen from behind facing vast scenery',
        'Heightened emotion, tragedy, heroism, or revolutionary zeal',
        'Free brushwork and thrilling warm-cool color clashes'
      ]
    },
    artists: {
      'st-delacroix': {
        name: 'Eugène Delacroix',
        lifespan: '1798 – 1863',
        origin: 'France',
        role: 'Leader of French Romanticism and master of impassioned color',
        bio: 'Placed vivid color and sweeping movement ahead of academic line, paving the way for Impressionism and Modern Art.',
        keyWorks: [
          {
            title: 'Liberty Leading the People',
            year: '1830',
            note: 'Enduring vision of the July Revolution raising the tricolor amid gunpowder smoke.'
          },
          {
            title: 'The Death of Sardanapalus',
            year: '1827',
            note: 'Turbulent diagonal storm of crimson and gold.'
          }
        ]
      },
      'st-friedrich': {
        name: 'Caspar David Friedrich',
        lifespan: '1774 – 1840',
        origin: 'Greifswald & Dresden, Germany',
        role: 'Voice of German spiritual Romanticism and painter of the Sublime landscape',
        bio: 'Turned solitary travelers before seas of fog, polar ice, and winter oaks into mirrors of human contemplation.',
        contribution:
          'Friedrich elevated landscape from decorative backdrop to spiritual philosophy, using the "Rückenfigur" (figure seen from behind) to place viewers inside his travelers’ awe.',
        fullBio: [
          'Born in the Baltic port of Greifswald, Caspar David Friedrich endured the early loss of his mother and brother—a quiet melancholy that lingered across his art. Trained in Copenhagen before settling in Dresden, he spent decades sketching silent forests, Rügen’s chalk cliffs, and misty valleys.',
          'Rather than battlefields or classical gods, Friedrich painted silent encounters between mortal solitude and infinite nature, turning geography into inward meditations on awe (the Sublime).'
        ],
        keyWorks: [
          {
            title: 'Wanderer above the Sea of Fog',
            year: 'c. 1818',
            note: 'A lone traveler atop a rocky crag gazing across a boundless ocean of mist.',
            medium: 'Oil on canvas',
            museum: 'Hamburger Kunsthalle, Germany',
            description:
              'One of European Romanticism’s defining images: a man in a dark coat stands back-turned atop a crag with his walking stick, overlooking swirling mist swallowing distant Saxon peaks. Hiding his face invites every viewer to step into his shoes and feel solitude, awe, and an uncertain future.'
          },
          {
            title: 'The Sea of Ice',
            year: '1823–1824',
            note: 'Jagged ice plates crushing a shipwrecked Arctic expedition.',
            medium: 'Oil on canvas',
            museum: 'Hamburger Kunsthalle, Germany',
            description:
              'Inspired by William Edward Parry’s polar expedition and childhood grief over his brother’s drowning under ice, Friedrich painted towering shards of Arctic ice swallowing broken ship masts on the right—a chilling reminder of nature’s indifference to human ambition.'
          }
        ]
      },
      'st-turner': {
        name: 'J. M. W. Turner',
        lifespan: '1775 – 1851',
        origin: 'London, Great Britain',
        role: '"Painter of Light" and pioneer of abstraction born from Romantic sea storms',
        bio: 'Dissolved solid ships and horizons into golden light, sea spray, and steam, profoundly inspiring the Impressionists.',
        contribution:
          'By melting linear detail into radiant atmospheric vortices, Turner built a vital bridge between Romantic landscape painting and twentieth-century abstraction.',
        fullBio: [
          'Born in Covent Garden to a modest London family, Joseph Mallord William Turner entered the Royal Academy Schools at fourteen and became its youngest full Academician.',
          'Traveling endlessly across the Alps, Italy, and stormy coasts, he sought moments where sea, earth, and sky blur in mist and sunset—famously tying himself to a ship’s mast in a blizzard to experience a storm firsthand.'
        ],
        keyWorks: [
          {
            title: 'The Fighting Temeraire',
            year: '1839',
            note: 'Poignant golden sunset elegy as a tall warship is towed away by a dark steam tug.',
            medium: 'Oil on canvas',
            museum: 'National Gallery, London',
            description:
              'Trafalgar veteran HMS Temeraire glides ghost-like in pale cream toward the scrapyard, pulled by a squat soot-belching steam tug beneath a blazing red-gold sunset—a mournful farewell to the age of sail at the dawn of steam.'
          },
          {
            title: 'Rain, Steam and Speed',
            year: '1844',
            note: 'Speeding Great Western locomotive dissolving into rain and golden mist.',
            medium: 'Oil on canvas',
            museum: 'National Gallery, London',
            description:
              'Late in life, Turner painted an express train thundering across Maidenhead Viaduct through driving rain and golden glare—dissolving crisp engineering into pure velocity, steam, and light.'
          }
        ]
      }
    }
  },
  realism: {
    name: 'Realism',
    era: 'Mid-19th Century CE (c. 1848 – 1880)',
    region: 'France, Russia, and across Europe',
    tagline: 'Unvarnished fidelity to everyday work, peasants, laborers, and social truth',
    background: [
      'After the 1848 European revolutions, rapid urbanization, industrial labor, positivist philosophy, and photography reshaped how society viewed reality—even while official Salons still prized idealized myths and Romantic melodrama.',
      'Forward-looking painters saw that the daily lives of stonebreakers, gleaners, rail passengers, and market workers were either ignored or overly sentimentalized in academic art.'
    ],
    historyAndOrigins: [
      'When official juries rejected his monumental canvases of provincial life in the 1850s, Gustave Courbet launched his independent "Pavilion of Realism" in Paris, joined in spirit by Jean-François Millet at Barbizon and satirist Honoré Daumier.',
      'Realists rebelled against Romantic escapism and academic polish alike—"Show me an angel and I will paint one," Courbet famously challenged—insisting ordinary people deserved unvarnished artistic truth.'
    ],
    recognitionGuide: {
      intro:
        'Realist works stand out for earthy honesty, unglamorous subjects, and natural, un-theatrical light:',
      pillars: [
        {
          title: 'Workers, Peasants & Everyday Citizens',
          detail:
            'Ordinary people caught in real labor—gleaning wheat, breaking stones, burying neighbors, or riding third-class rail cars.'
        },
        {
          title: 'Zero Heroic Idealization or Polish',
          detail:
            'Worn hands, weathered faces, torn clothes, mud, and exhaustion are painted candidly without flattery.'
        },
        {
          title: 'Earthy, Natural Palette & Even Daylight',
          detail:
            'Browns, ochres, olive greens, and slate grays rooted in real daylight rather than dreamlike glows.'
        },
        {
          title: 'History-Painting Scale for Humble Scenes',
          detail:
            'Devoting vast, museum-sized canvases traditionally reserved for kings to a simple village funeral.'
        }
      ],
      quickChecklist: [
        'Candid depiction of laborers, peasants, or everyday commuters',
        'No angels, classical myths, or palace grandeur',
        'Earthy palette true to everyday surroundings',
        'Honest details of fatigue, grime, and lived dignity'
      ]
    },
    artists: {
      'st-courbet': {
        name: 'Gustave Courbet',
        lifespan: '1819 – 1877',
        origin: 'Ornans & Paris, France',
        role: 'Founder and outspoken standard-bearer of French Realism',
        bio: 'Rejected academic myths to paint rural neighbors from his hometown with bold palette-knife textures on monumental canvases.',
        keyWorks: [
          {
            title: 'The Painter’s Studio',
            year: '1855',
            note: 'Monumental "Real Allegory" summing up seven years of his artistic and social world.'
          },
          {
            title: 'A Burial at Ornans',
            year: '1849–1850',
            note: 'Giant canvas dignifying an unembellished village funeral.'
          }
        ]
      },
      'st-millet': {
        name: 'Jean-François Millet',
        lifespan: '1814 – 1875',
        origin: 'Normandy & Barbizon, France',
        role: 'Chronicler of the quiet dignity and toil of French peasants',
        bio: 'Portrayed field workers and gleaners not as picturesque curiosities, but with epic gravity bathed in golden dusk.',
        keyWorks: [
          {
            title: 'The Gleaners',
            year: '1857',
            note: 'Three stooping peasant women gathering stray stalks under warm harvest sunlight.'
          },
          {
            title: 'The Angelus',
            year: '1857–1859',
            note: 'Farm couple pausing in prayer at dusk over a potato field.'
          }
        ]
      },
      'st-daumier': {
        name: 'Honoré Daumier',
        lifespan: '1808 – 1879',
        origin: 'Marseille & Paris, France',
        role: 'Sharp-eyed chronicler of Parisian streets, courtrooms, and working-class travelers',
        bio: 'Brought biting social satire and deep compassion for ordinary citizens to thousands of prints and expressive oil paintings.',
        contribution:
          'Through over four thousand lithographs and candid paintings of rail commuters and washerwomen, Daumier fused fierce political critique with compassionate Realism and expressive modern brushwork.',
        fullBio: [
          'Born in Marseille and raised in Paris, Honoré Daumier mastered lithography early and became France’s sharpest political caricaturist—even serving six months in prison for lampooning King Louis-Philippe.',
          'When press censorship tightened, he turned to Paris courtrooms, theater balconies, and crowded third-class train carriages, capturing the quiet endurance of working citizens in warm Rembrandtesque chiaroscuro.'
        ],
        keyWorks: [
          {
            title: 'The Third-Class Carriage',
            year: 'c. 1862–1864',
            note: 'Quiet weariness and dignity of a poor family crowded inside a dimly lit train car.',
            medium: 'Oil on canvas',
            museum: 'The Metropolitan Museum of Art, New York',
            description:
              'In cool slanted window light, an elderly grandmother sits upright beside a nursing young mother and a sleeping boy amid packed wooden benches. Without melodrama or slogans, Daumier imparts monumental dignity to urban working families.'
          }
        ]
      }
    }
  },
  impressionism: {
    name: 'Impressionism',
    era: '1860s – 1880s',
    region: 'Paris and the Seine Valley, France',
    tagline: 'Capturing fleeting daylight, outdoor painting, and vibrant colored shadows',
    background: [
      'Two nineteenth-century breakthroughs transformed painting: photography—which claimed the task of literal likeness—and factory-made collapsible metal paint tubes, letting artists carry easels outdoors into gardens, harbors, and boulevards.',
      'New optical color science and expanding rail travel into the suburbs inspired young painters to capture shifting weather, reflections, and modern leisure.'
    ],
    historyAndOrigins: [
      'In 1874, young artists repeatedly rejected by the conservative Paris Salon—Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, and Berthe Morisot—organized their own independent show. Critic Louis Leroy mocked Monet’s "Impression, Sunrise," unintentionally coining the name "Impressionism."',
      'Rather than outlining static studio objects in black, Impressionists sought to paint raw visual sensation—the instant flash of sun and air upon the eye.'
    ],
    recognitionGuide: {
      intro:
        'Impressionist canvases radiate freshness, shimmering light, and split-second life through four hallmarks:',
      pillars: [
        {
          title: 'Short, Rapid, Visible Brushstrokes',
          detail:
            'Unblended dabs of pure color sit side by side—fragmented up close, merging optically from a few paces back.'
        },
        {
          title: 'Colored Shadows Free of Flat Black',
          detail:
            'Shadows across snow, water, and skin glow with blues, violets, greens, and complementary hues.'
        },
        {
          title: 'Plein-Air Scenes & Rippling Reflections',
          detail:
            'Sunlit gardens, morning fog, cafés, and riverboats celebrating how light fractures across water.'
        },
        {
          title: 'Candid Snapshot Framing',
          detail:
            'Off-center edges and unposed figures caught mid-step, inspired by photography and Japanese prints.'
        }
      ],
      quickChecklist: [
        'Loose, visible dabs without smooth academic blending',
        'Blue and violet shadows instead of pure black',
        'Sparkling light rippling over water, leaves, or dresses',
        'Joyful everyday life in parks, cafés, harbors, and gardens'
      ]
    },
    artists: {
      'st-monet': {
        name: 'Claude Monet',
        lifespan: '1840 – 1926',
        origin: 'Paris & Giverny, France',
        role: 'Founder and lifelong standard-bearer of Impressionism',
        bio: 'Painted repeated series of haystacks, Rouen Cathedral, and water lilies at different hours to track light’s endless transformations.',
        keyWorks: [
          {
            title: 'Impression, Sunrise',
            year: '1872',
            note: 'The misty harbor sunrise that gave the Impressionist movement its name.'
          },
          {
            title: 'Water Lilies',
            year: '1914–1926',
            note: 'Dissolving horizons into shimmering reflections of sky and floating blooms.'
          }
        ]
      },
      'st-renoir': {
        name: 'Pierre-Auguste Renoir',
        lifespan: '1841 – 1919',
        origin: 'Limoges & Paris, France',
        role: 'Master of dappled sunlight on faces and joyful Parisian gatherings',
        bio: 'Filtered warm sunshine through tree canopies onto glowing skin, straw hats, and whirling dance floors.',
        contribution:
          'While peers focused on rivers and weather, Renoir placed human warmth, dappled sunlight across skin and fabric, and Parisian joy at the center of Impressionism.',
        fullBio: [
          'Born to a working-class family in Limoges, Pierre-Auguste Renoir began painting porcelain at thirteen, honing a lifelong love for luminous glazes before meeting Monet, Sisley, and Bazille in Gleyre’s studio.',
          'Convinced art should bring "lovable, joyous, and pretty things" into life, Renoir kept painting flowers, portraits, and southern gardens even when severe arthritis forced brushes to be strapped to his hand.'
        ],
        keyWorks: [
          {
            title: 'Dance at Le Moulin de la Galette',
            year: '1876',
            note: 'Sunbeams dappling dancers in a lively Montmartre garden café.',
            medium: 'Oil on canvas',
            museum: 'Musée d’Orsay, Paris',
            description:
              'Sunlight filtering through acacia leaves turns jackets and dresses into shimmering pools of violet, rose, and gold—making the whole canvas pulse with music, chatter, and summer warmth.'
          },
          {
            title: 'Luncheon of the Boating Party',
            year: '1881',
            note: 'Warm camaraderie beneath a striped awning beside the Seine.',
            medium: 'Oil on canvas',
            museum: 'The Phillips Collection, Washington, D.C.',
            description:
              'Renoir gathered real friends, models, and writers around a wine-laden table overlooking the Seine at Chatou—uniting sparkling still life, candid portraits, and sunlit foliage in a joyous farewell to classic Impressionism.'
          }
        ]
      },
      'st-degas': {
        name: 'Edgar Degas',
        lifespan: '1834 – 1917',
        origin: 'Paris, France',
        role: 'Master of arrested motion and tilted framing in ballet and racetrack scenes',
        bio: 'Working largely indoors under stage lights, he fused classical draftsmanship with Japanese asymmetric crops to capture dancers off-guard.',
        contribution:
          'Degas merged rigorous line drawing with snapshot-like diagonal cropping, transforming how modern art depicted bodies in motion backstage and at the races.',
        fullBio: [
          'Born into a cultured Parisian banking family, Edgar Degas briefly studied law before copying Renaissance masters in Italy. Though a central organizer of Impressionist exhibitions, he preferred indoor studios and stage rehearsals to open fields.',
          'Over half his oeuvre explored ballet rehearsals, laundresses, and racehorses—shifting boldly to vibrant pastels and wax sculptures as his eyesight faded.'
        ],
        keyWorks: [
          {
            title: 'The Dance Class',
            year: '1874',
            note: 'Steep floorboards, fleeting movement, and candid backstage rehearsal.',
            medium: 'Oil on canvas',
            museum: 'Musée d’Orsay, Paris',
            description:
              'Inside the Paris Opera rehearsal room, elderly ballet master Jules Perrot leans on his cane while ballerinas stretch, adjust ribbons, and scratch their shoulders—drawn deep into space along steeply angled floorboards.'
          }
        ]
      }
    }
  },
  post_impressionism: {
    name: 'Post-Impressionism',
    era: '1886 – 1905 CE',
    region: 'France (Paris, Arles, Provence & Tahiti)',
    tagline: 'Moving beyond fleeting light toward geometric structure, symbolic color, and inner expression',
    background: [
      'By the eighth and final Impressionist group show in 1886, a new generation admired Impressionism’s bright palette yet felt it remained too tied to passing surface appearances, sacrificing solid form, deep emotion, and symbolic meaning.',
      'Widespread enthusiasm for Japanese ukiyo-e woodblock prints introduced flattened color planes, bold dark outlines, and daring asymmetric layouts.'
    ],
    historyAndOrigins: [
      'Coined in 1910 by English critic Roger Fry, "Post-Impressionism" gathers wildly individual pioneers who followed Monet: Vincent van Gogh, Paul Cézanne, Paul Gauguin, and Georges Seurat.',
      'Each forged a distinct path beyond natural light—Cézanne sought geometric permanence, Van Gogh turned color and swirling paint into raw emotion, Gauguin pursued flat symbolic hues, and Seurat invented scientific Pointillism—laying the direct foundation for Cubism, Fauvism, and Expressionism.'
    ],
    recognitionGuide: {
      intro:
        'Post-Impressionism distinguishes itself from Impressionism through stronger structure, bold outlines, or heightened emotional color:',
      pillars: [
        {
          title: 'Expressive or Symbolic Non-Natural Color',
          detail:
            'Blazing yellows, deep cobalt blues, and vivid greens chosen for psychological intensity rather than literal accuracy.'
        },
        {
          title: 'Directional, Rhythmic, or Pointillist Strokes',
          detail:
            'Thick swirling impasto (Van Gogh), constructive blocky patches (Cézanne), or uniform optical dots (Seurat).'
        },
        {
          title: 'Return of Bold Outlines & Flattened Space',
          detail:
            'Dark contours enclosing simplified forms and tilted tabletops inspired by Japanese woodcuts.'
        }
      ],
      quickChecklist: [
        'Heightened, emotive color contrasts',
        'Distinctly patterned brushwork (swirls, facets, or dots)',
        'Solid architectural weight or tilted personal perspective',
        'Outer nature fused with psychological or symbolic vision'
      ]
    },
    artists: {
      'st-vangogh': {
        name: 'Vincent van Gogh',
        lifespan: '1853 – 1890',
        origin: 'Netherlands / France',
        role: 'Master of vibrant impasto and turbulent, heartfelt color',
        bio: 'Used pure color and swirling brushwork not to copy appearances, but to radiate human longing, sorrow, and cosmic wonder.',
        keyWorks: [
          {
            title: 'The Starry Night',
            year: '1889',
            note: 'Cobalt and golden eddies channeling inner restlessness across the Provençal sky.'
          },
          {
            title: 'Sunflowers',
            year: '1888',
            note: 'Symphony of yellows and ochres celebrating warmth and gratitude.'
          }
        ]
      },
      'st-cezanne': {
        name: 'Paul Cézanne',
        lifespan: '1839 – 1906',
        origin: 'Aix-en-Provence, France',
        role: '"Father of us all"—bridging Impressionism and Cubism through geometric order',
        bio: 'Treating apples, still lifes, and Mont Sainte-Victoire from shifting angles, he proved a canvas obeys its own architectural logic.',
        keyWorks: [
          {
            title: 'Mont Sainte-Victoire',
            year: '1902–1904',
            note: 'Building mountain and plain out of interlocking geometric color facets.'
          }
        ]
      },
      'st-gauguin': {
        name: 'Paul Gauguin',
        lifespan: '1848 – 1903',
        origin: 'Paris / Brittany & Tahiti',
        role: 'Founder of Synthetism and flat symbolic color planes',
        bio: 'Left European bourgeois life behind to paint bold, flat realms of myth, memory, and spiritual questioning.',
        contribution:
          'Through Cloisonnism—framing flat fields of vivid pigment with dark outlines—Gauguin freed color from realistic description and opened the door to Fauvism and Expressionism.',
        fullBio: [
          'After spending part of his childhood in Peru and thriving as a Paris stockbroker, Paul Gauguin abandoned finance in his mid-thirties to devote himself wholly to painting.',
          'Seeking primal honesty away from industrial Europe, he painted in rural Brittany before sailing to Tahiti and the Marquesas Islands, creating symbolic canvases saturated with violet, orange, and gold.'
        ],
        keyWorks: [
          {
            title: 'Where Do We Come From? What Are We? Where Are We Going?',
            year: '1897',
            note: 'Monumental philosophical frieze meditating on the cycle of life.',
            medium: 'Oil on coarse sackcloth',
            museum: 'Museum of Fine Arts, Boston',
            description:
              'Painted in Tahiti during illness and despair as his artistic testament, the frieze reads right to left—from a sleeping infant to a fruit-picking youth and an aged crouching figure beside a silent white bird beneath deep emerald and sapphire hues.'
          }
        ]
      },
      'st-seurat': {
        name: 'Georges Seurat',
        lifespan: '1859 – 1891',
        origin: 'Paris, France',
        role: 'Pioneer of Neo-Impressionism and scientific Pointillism',
        bio: 'Arranged thousands of tiny pure color dots side by side so optical mixing creates luminous stillness.',
        contribution:
          'Grounded in optical physics, Seurat transformed spontaneous Impressionist brushwork into disciplined Divisionism, anchoring modern color with geometric poise.',
        fullBio: [
          'Quiet and methodical, Parisian-born Georges Seurat studied Chevreul’s color theory and optical treatises, convinced that placing tiny dots of unmixed pigment side by side produces purer light in the viewer’s eye than mixing on a palette.',
          'Before dying at just thirty-one, he created serene monumental paintings that defined Neo-Impressionism and deeply influenced Van Gogh, Matisse, and Mondrian.'
        ],
        keyWorks: [
          {
            title: 'A Sunday Afternoon on the Island of La Grande Jatte',
            year: '1884–1886',
            note: 'Timeless architecture of stillness built from millions of shimmering dots.',
            medium: 'Oil on canvas',
            museum: 'Art Institute of Chicago',
            description:
              'Across two years and fifty preparatory studies, Seurat arranged nearly fifty Parisians resting along the sunlit Seine in sculptural calm—a surface vibrating with tiny blue, yellow, and orange dots up close that fuses into glowing serenity from afar.'
          }
        ]
      }
    }
  },
  expressionism: {
    name: 'Expressionism',
    era: 'c. 1905 – 1920s',
    region: 'Germany, Norway, and Austria',
    tagline: 'Deliberate distortion and explosive color voicing inner dread, outcry, and emotion',
    background: [
      'At the turn of the twentieth century, Europe simmered with psychological and social strain—ruthless urbanization, modern alienation, pre-WWI tensions, and new ideas from Nietzsche and Freud.',
      'Young artists across Germany and Scandinavia felt pleasant Impressionist sunlight could no longer convey existential fear, poverty, or inner anguish.'
    ],
    historyAndOrigins: [
      'Anticipated by Edvard Munch ("The Scream") and James Ensor, Expressionism crystallized in Germany in 1905 around two landmark collectives: "Die Brücke" (The Bridge) led by Ernst Ludwig Kirchner in Dresden, and "Der Blaue Reiter" (The Blue Rider) led by Wassily Kandinsky and Franz Marc in Munich.',
      'Turning completely from outward observation to inner eruption, Expressionists twisted proportions, bent city streets, and slashed acid hues onto canvas so viewers would feel the artist’s raw psychological tremor.'
    ],
    recognitionGuide: {
      intro:
        'Expressionist works project fierce psychological energy through jagged lines and deliberate distortion:',
      pillars: [
        {
          title: 'Deliberate Distortion of Faces & Bodies',
          detail:
            'Elongated hands, skull-like features, and tilting avenues amplifying anxiety, grief, or fury.'
        },
        {
          title: 'Clashing, Non-Naturalistic Hues',
          detail:
            'Blood-red skies, acid-green faces, jarring violets, and heavy woodcut blacks.'
        },
        {
          title: 'Raw, Angular Lines & Coarse Marks',
          detail:
            'Nervous brushstrokes and jagged woodcut gouges preserving the urgent speed of the artist’s hand.'
        }
      ],
      quickChecklist: [
        'Heavy emotional charge (dread, solitude, protest, or ecstasy)',
        'Vivid, jarring, unnatural colors',
        'Elongated, angular, or distorted figures',
        'Rough brushwork or sharp printmaking grooves'
      ]
    },
    artists: {
      'st-munch': {
        name: 'Edvard Munch',
        lifespan: '1863 – 1944',
        origin: 'Norway',
        role: 'Expressionist forerunner who painted modern anxiety, love, and grief',
        bio: 'Transformed childhood bereavement into haunting visual rhythms where sky and fjord tremble in sympathy with the human soul.',
        keyWorks: [
          {
            title: 'The Scream',
            year: '1893',
            note: 'Universal emblem of existential dread under a blood-red undulating sky.'
          },
          {
            title: 'Madonna',
            year: '1894–1895',
            note: 'Passionate union of life force and mortality ringed in rippling aura.'
          }
        ]
      },
      'st-kollwitz': {
        name: 'Käthe Kollwitz',
        lifespan: '1867 – 1945',
        origin: 'Germany',
        role: 'Fierce Expressionist conscience defending mothers, workers, and war victims',
        bio: 'In searing charcoal drawings, woodcuts, and bronzes, she immortalized maternal grief, poverty, and anti-war resistance.',
        keyWorks: [
          {
            title: 'Mother with Her Dead Son (Pietà)',
            year: '1937–1938',
            note: 'Compact bronze monument to twentieth-century maternal sorrow.'
          },
          {
            title: 'A Weavers’ Revolt',
            year: '1893–1897',
            note: 'Historic print cycle honoring impoverished Silesian textile workers.'
          }
        ]
      },
      'st-kirchner': {
        name: 'Ernst Ludwig Kirchner',
        lifespan: '1880 – 1938',
        origin: 'Aschaffenburg, Berlin & Davos, Germany/Switzerland',
        role: 'Founder of Die Brücke and chronicler of Berlin’s tense boulevards',
        bio: 'Painted spear-sharp figures and acid tones capturing the glitter, haste, and alienation of prewar Berlin streets.',
        contribution:
          'Driving force behind Die Brücke, Kirchner fused jagged Gothic rhythms, raw woodcuts, and clashing colors to map the nervous pulse of the modern metropolis.',
        fullBio: [
          'After studying architecture in Dresden, Ernst Ludwig Kirchner co-founded Die Brücke in 1905—named after Nietzsche’s philosophy—to bridge academic tradition and raw emotional immediacy.',
          'Moving to Berlin in 1911 sharpened his angular style across famous street scenes before WWI trauma and Nazi persecution as "degenerate art" shattered his final years.'
        ],
        keyWorks: [
          {
            title: 'Street, Berlin',
            year: '1913',
            note: 'Jagged figures and electric colors crowding a bustling urban sidewalk.',
            medium: 'Oil on canvas',
            museum: 'Neue Galerie, New York',
            description:
              'Razor-sharp brushstrokes of green, rose, black, and cobalt compress elongated, feathered passersby onto a tilting Berlin pavement—capturing metropolitan glamour and isolation on the brink of World War I.'
          }
        ]
      }
    }
  },
  cubism: {
    name: 'Cubism',
    era: '1907 – 1920s',
    region: 'Paris, France',
    tagline: 'Fracturing objects into geometric planes to show multiple viewpoints at once',
    background: [
      'Early twentieth-century discoveries—Einstein’s relativity, X-rays, and modern psychology—shook faith in fixed single-point Renaissance space. Two art events hit young Paris painters simultaneously: Paul Cézanne’s 1907 memorial retrospective and the discovery of African masks’ bold geometry.',
      'Pablo Picasso and Georges Braque realized human vision never observes an object through a frozen keyhole, but moves around it, weaving together memories from multiple angles.'
    ],
    historyAndOrigins: [
      'Sparked by Picasso’s radical "Les Demoiselles d’Avignon" in 1907, Cubism evolved through intense collaboration between Picasso and Braque (later joined by Juan Gris and Fernand Léger) in two phases: monochrome "Analytical Cubism" (1909–1912) shattering forms into faceted planes, and brighter "Synthetic Cubism" (from 1912) rebuilding images with real newspaper, wallpaper, and collage.',
      'Cubism’s breakthrough was embracing the canvas as a flat two-dimensional plane capable of displaying front, side, and overhead views simultaneously.'
    ],
    recognitionGuide: {
      intro:
        'Look for shattered crystal-like facets and faces or instruments shown from multiple angles at once:',
      pillars: [
        {
          title: 'Simultaneous Multiple Viewpoints',
          detail:
            'A face combines frontal eye and side profile in one head, or a cup is seen both edge-on and from above.'
        },
        {
          title: 'Faceted Geometric Planes',
          detail:
            'Sharp overlapping, translucent planes blur the divide between foreground subject and background.'
        },
        {
          title: 'Collage, Printed Letters & Musical Scores',
          detail:
            'Newspaper clippings, bottle labels, and stenciled letters assert the physical flatness of the picture surface.'
        }
      ],
      quickChecklist: [
        'Cube-like shards resembling fractured glass',
        'Frontal and profile features merged in a single face',
        'Muted gray/ochre facets (Analytical) or vivid cutouts (Synthetic)',
        'Classic motifs: guitars, violins, bottles, newspapers, pipes'
      ]
    },
    artists: {
      'st-picasso': {
        name: 'Pablo Picasso',
        lifespan: '1881 – 1973',
        origin: 'Málaga, Spain / Paris, France',
        role: 'Co-founder of Cubism and towering force of twentieth-century art',
        bio: 'Guided by African masks and Cézanne’s geometry, he shattered traditional perspective to reinvent form and pictorial space.',
        contribution:
          'Together with Georges Braque, Picasso dismantled 500 years of single-point perspective through Analytical and Synthetic Cubism and pioneered fine-art collage.',
        fullBio: [
          'Trained by his art-teacher father in Spain, Pablo Picasso mastered academic drawing in childhood before moving through his poignant Blue and Rose Periods in Paris.',
          'With "Les Demoiselles d’Avignon" in 1907 he unleashed a visual revolution, innovating ceaselessly across painting, sculpture, ceramics, and printmaking for six decades.'
        ],
        keyWorks: [
          {
            title: 'Les Demoiselles d’Avignon',
            year: '1907',
            note: 'Sharp rupture with classical perspective that ignited Cubism.',
            medium: 'Oil on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Five angular figures with mask-like faces inspired by Iberian sculpture and African art flatten pictorial depth into razor-sharp geometric shards—universally hailed as the birthplace of Cubism.'
          },
          {
            title: 'Guernica',
            year: '1937',
            note: 'Monumental black-and-white anti-war outcry in fractured Cubist forms.',
            medium: 'Oil on canvas',
            museum: 'Museo Reina Sofía, Madrid',
            description:
              'Created in outrage over the bombing of the Basque town of Guernica during the Spanish Civil War, Picasso restricted his palette to newsprint black, white, and gray—uniting screaming horse, bull, grieving mother, and outstretched hands into history’s fiercest anti-war mural.'
          }
        ]
      },
      'st-braque': {
        name: 'Georges Braque',
        lifespan: '1882 – 1963',
        origin: 'Argenteuil & Paris, France',
        role: 'Co-creator of Cubism alongside Picasso and inventor of papier collé',
        bio: 'Composed musical still lifes with architectural poise and became the first to glue real paper cutouts directly onto canvas.',
        contribution:
          'Braque supplied Cubism’s poetic architectural discipline, introducing monochrome facet grids and papier collé (pasted paper) into fine painting.',
        fullBio: [
          'Raised in a family of house-painters and decorators, Georges Braque brought rare mastery of faux wood grain, marbleizing, and typography to Paris avant-garde painting.',
          'Between 1909 and 1914, Braque and Picasso worked so closely they compared themselves to "two mountaineers roped together," transforming quiet violins, pitchers, and café tables into luminous geometric harmonies.'
        ],
        keyWorks: [
          {
            title: 'Violin and Candlestick',
            year: '1910',
            note: 'Pinnacle of Analytical Cubism balancing translucent planes and subtle light.',
            medium: 'Oil on canvas',
            museum: 'San Francisco Museum of Modern Art (SFMOMA)',
            description:
              'Across muted grays, ochres, and olive greens, Braque fractures a violin, sheet music, and candlestick into delicate faceted shards—while painting a crisp illusionistic nail at the top to playfully tease reality against abstraction.'
          }
        ]
      },
      'st-gris': {
        name: 'Juan Gris',
        lifespan: '1887 – 1927',
        origin: 'Madrid / Paris',
        role: 'Architect of Cubism’s clearest, most luminous and colorful compositions',
        bio: 'Imbued Synthetic Cubism with mathematical clarity and vibrant blues, greens, and warm ochres.',
        keyWorks: [
          {
            title: 'Portrait of Pablo Picasso',
            year: '1912',
            note: 'Constructing the master of Cubism inside a disciplined diagonal grid of luminous facets.'
          }
        ]
      }
    }
  },
  futurism: {
    name: 'Futurism',
    era: '1909 – 1940s',
    region: 'Italy (Milan, Turin & Rome)',
    tagline: 'Glorifying speed, machines, electric light, modern cities, and breaking from the past',
    background: [
      'Early twentieth-century Italy remained overshadowed by ancient Roman ruins and Renaissance museums while racing cars, express trains, aircraft, cinema, and electric streetlamps transformed industrial cities like Milan.',
      'Passionate young Italians felt museums had turned into cemeteries holding back modern creativity from racing into the future.'
    ],
    historyAndOrigins: [
      'Launched on February 20, 1909 when poet Filippo Tommaso Marinetti published the "Futurist Manifesto" in Le Figaro, Futurism soon drew painters and sculptors Umberto Boccioni, Giacomo Balla, Carlo Carrà, and Gino Severini.',
      'Borrowing Cubism’s fractured planes and chronophotography’s motion blur, they strove to capture continuous velocity, urban clamor, and kinetic energy on canvas and in bronze.'
    ],
    recognitionGuide: {
      intro:
        'Even hanging still on a wall, Futurist art vibrates with rushing motion, repeated limbs, and city energy:',
      pillars: [
        {
          title: 'Force Lines & Multiplied Limbs in Motion',
          detail:
            'Legs, paws, wheels, and skirts multiply like rapid overlapping film frames to visualize speed.'
        },
        {
          title: 'Sharp Diagonals & Prismatic Energy',
          detail:
            'Unlike calm Cubist still lifes, jagged chevrons and intersecting arcs slice dynamically across space.'
        },
        {
          title: 'Modern Technology & Urban Spectacle',
          detail:
            'Trains, trams, racing cars, factories, electric lamps, bustling nightlife, and rioting crowds.'
        }
      ],
      quickChecklist: [
        'Sequential overlapping limbs (e.g., many blurred legs on a running dog)',
        'Slashing diagonal lines conveying wind and acceleration',
        'Machines, electric lights, trains, or loud nightlife',
        'Vibrant, turbulent color rhythms'
      ]
    },
    artists: {
      'st-boccioni': {
        name: 'Umberto Boccioni',
        lifespan: '1882 – 1916',
        origin: 'Reggio Calabria & Milan, Italy',
        role: 'Chief theorist of Futurist painting and sculpture',
        bio: 'Argued bodies are never isolated from rushing air, sculpting figures fused dynamically with surrounding space.',
        contribution:
          'Boccioni was Futurism’s intellectual and visual dynamo, uniting Divisionist light with Cubist geometry to cast continuous motion in painting and bronze.',
        fullBio: [
          'Trained under Giacomo Balla in Rome before joining Marinetti in Milan, Umberto Boccioni authored the core manifestos of Futurist painting and sculpture, drawing endless inspiration from Milan’s construction sites and factories.',
          'Killed at thirty-three in World War I, he left behind one of the twentieth century’s most iconic sculptures and foundational modern paintings.'
        ],
        keyWorks: [
          {
            title: 'Unique Forms of Continuity in Space',
            year: '1913',
            note: 'Iconic bronze figure striding forward, sculpted by wind and speed.',
            medium: 'Bronze (cast from original plaster)',
            museum: 'MoMA, New York / Tate Modern, London',
            description:
              'An armless figure lunges forward so powerfully that muscle and rushing air fuse into sweeping aerodynamic fins—proving sculpture can capture time and velocity rather than static mass.'
          },
          {
            title: 'The City Rises',
            year: '1910',
            note: 'Surging red draft horses and builders raising an industrial metropolis.',
            medium: 'Oil on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Futurism’s first full-scale masterpiece depicts construction of an electric power plant in Milan’s suburbs, dominated by a massive fiery red horse straining amid swirling builders and smoke.'
          }
        ]
      },
      'st-balla': {
        name: 'Giacomo Balla',
        lifespan: '1871 – 1958',
        origin: 'Turin & Rome, Italy',
        role: 'Investigator of light, time, and motion sequences in Futurist painting',
        bio: 'Inspired by high-speed chronophotography, he translated walking, speeding cars, and swallows’ flight into rhythmic visual echoes.',
        contribution:
          'Merging luminous Divisionist brushwork with motion photography, Balla was the first to map speeding cars, scurrying paws, and blazing electric arc lamps as simultaneous motion frames.',
        fullBio: [
          'Born in Turin and established in Rome as mentor to Boccioni and Severini, Giacomo Balla joined his younger pupils’ Futurist movement with infectious enthusiasm.',
          'Beyond his famous kinetic studies, he explored pure abstract lines of speed and designed colorful Futurist clothing and furniture.'
        ],
        keyWorks: [
          {
            title: 'Dynamism of a Dog on a Leash',
            year: '1912',
            note: 'Turning brisk scurrying paws, tail, and hem into kinetic blur.',
            medium: 'Oil on canvas',
            museum: 'Buffalo AKG Art Museum, New York',
            description:
              'Rather than freezing one instant, Balla overlays rapid sequential silhouettes of a dachshund’s tiny feet, wagging tail, swinging silver leash, and owner’s heels—creating Futurism’s wittiest visual portrait of speed.'
          },
          {
            title: 'Street Light',
            year: '1909',
            note: 'Blazing electric streetlamp outshining a pale crescent moon.',
            medium: 'Oil on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Sharp V-shaped chevrons of white, yellow, blue, and crimson erupt from a modern arc lamp, overpowering a dim crescent moon to celebrate electricity’s triumph over nocturnal Romanticism.'
          }
        ]
      },
      'st-severini': {
        name: 'Gino Severini',
        lifespan: '1883 – 1966',
        origin: 'Cortona, Italy / Paris, France',
        role: 'Bridge between Parisian Cubist structure and vibrant Futurist rhythm',
        bio: 'Captured swirling cabarets, dancers, and electric Paris nightlife with kaleidoscope color shards.',
        contribution:
          'Serving as Futurism’s ambassador in Paris, Severini welded French Cubist geometry to Italian kinetic sparkle in shimmering nightlife scenes.',
        fullBio: [
          'A pupil of Balla in Rome, Gino Severini moved to Paris in 1906, befriending Picasso, Braque, and Apollinaire while championing Italian Futurism.',
          'His greatest Futurist works throb with dance-hall rhythms and stage lights before he turned toward classical murals and mosaics later in life.'
        ],
        keyWorks: [
          {
            title: 'Dynamic Hieroglyphic of the Bal Tabarin',
            year: '1912',
            note: 'Whirling Montmartre cabaret painted with fragments of words and real sequins.',
            medium: 'Oil and sequins on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Severini fractures a central dancer, revelers, words like VALSE and POLKA, and real glittering sequins into kaleidoscopic shards so sound, stage lights, and dizzying motion pulse across the canvas.'
          },
          {
            title: 'Dancer at Pigalle (Dynamism of a Dancer)',
            year: '1912',
            note: 'Spinning dance broken into luminous, rhythmic mirror facets.',
            medium: 'Oil on canvas',
            museum: 'Pinacoteca di Brera, Milan',
            description:
              'Triangular and curved facets dissolve the spinning figure into warm-cool contrasts and mosaic cadence, transmitting the vibration of music and stage light directly to the eye.'
          }
        ]
      }
    }
  },
  dadaism: {
    name: 'Dadaism',
    era: '1916 – 1924 CE',
    region: 'Zurich, Berlin, Cologne, Hanover, and New York',
    tagline: 'Anti-art protest, bitter satire, creative chance, and revolt against war-making logic',
    background: [
      'When World War I erupted in 1914, millions perished in trenches built by Europe’s proudest "industrial rationality, bourgeois order, and modern science." Exiled artists and pacifists in neutral Switzerland grew disgusted by the culture that produced such slaughter.',
      'If polite logic and museum beauty led to poison gas and trenches, they asked, what value did traditional art still hold?'
    ],
    historyAndOrigins: [
      'In February 1916 at Zurich’s Cabaret Voltaire, Hugo Ball, Tristan Tzara, Hans Arp, and companions launched "Dada"—choosing a nonsensical babble word at random to mock solemn reason. Simultaneously in New York, Marcel Duchamp overturned art with "readymades," while Hannah Höch, Raoul Hausmann, and Max Ernst forged biting political photomontages in Germany.',
      'Turning art into "anti-art," Dada proved that an artist’s idea and choice matter more than manual craft—sowing the seeds of Surrealism and contemporary Conceptual Art.'
    ],
    recognitionGuide: {
      intro:
        'Dada does not aim to please gracefully; it jolts, teases, and questions through everyday objects and collage:',
      pillars: [
        {
          title: 'Found Objects & Readymades',
          detail:
            'Turning a bicycle wheel, snow shovel, or signed urinal into gallery art to challenge museum definitions.'
        },
        {
          title: 'Disruptive Photomontage & Collage',
          detail:
            'Splicing magazine photos, machine gears, newspaper headlines, and cut-out heads into sharp satire.'
        },
        {
          title: 'Chance, Absurdity & Wordplay',
          detail:
            'Chaotic typography, nonsense poetry, punning titles, and irreverent graffiti on classic icons.'
        }
      ],
      quickChecklist: [
        'Mass-produced industrial objects presented in place of painting',
        'Chaotic collages of newsprint clippings and photos',
        'Bitter humor, shock value, or anti-war critique',
        'Playful, irregular typography and slogans'
      ]
    },
    artists: {
      'st-duchamp': {
        name: 'Marcel Duchamp',
        lifespan: '1887 – 1968',
        origin: 'Blainville, France / New York, USA',
        role: 'Most revolutionary mind of Dada and father of Conceptual Art via the readymade',
        bio: 'By signing ordinary industrial objects and penciling a mustache on Mona Lisa, he proved art begins as thought before eye-pleasing craft.',
        contribution:
          'Introducing industrial "readymades," Duchamp laid the foundation of twentieth-century Conceptual Art, posing the eternal question: what turns an ordinary object into art?',
        fullBio: [
          'Born into an artistic Normandy family, Marcel Duchamp painted Impressionist, Fauvist, and Cubist works before shocking New York with "Nude Descending a Staircase"—then abruptly abandoning "retinal painting" to put art back at the service of the mind.',
          'Revered as a mythic pioneer in New York Dada, he later devoted decades to chess, enigmatic notes, and cryptic installations whose conceptual influence remains unmatched.'
        ],
        keyWorks: [
          {
            title: 'Fountain',
            year: '1917',
            note: 'The provocative readymade that altered the course of twentieth-century art.',
            medium: 'Glazed porcelain urinal and paint (photographed by Alfred Stieglitz)',
            museum: 'Original lost; authorized replicas at Tate Modern & Centre Pompidou',
            description:
              'Duchamp bought a standard porcelain urinal, tipped it on its back, signed it "R. Mutt 1917," and submitted it to an unjuried New York exhibition. Its rejection sparked lasting debate—demonstrating that selection, naming, and shifting context create artistic meaning.'
          },
          {
            title: 'L.H.O.O.Q.',
            year: '1919',
            note: 'Mona Lisa postcard given a mustache and goatee—witty jab at art-world idolatry.',
            medium: 'Pencil on printed Mona Lisa postcard',
            museum: 'Philadelphia Museum of Art & Centre Pompidou',
            description:
              'Drawing a pencil mustache and beard on a cheap Mona Lisa reproduction with five playful letters underneath, Duchamp poked sharp Dada fun at mindless museum worship.'
          }
        ]
      },
      'st-hoch': {
        name: 'Hannah Höch',
        lifespan: '1889 – 1978',
        origin: 'Gotha & Berlin, Germany',
        role: 'Pioneer of Berlin Dada political photomontage and critic of gender norms',
        bio: 'Sheared fashion magazines and machine catalogs into razor-sharp collages exposing postwar Weimar turmoil.',
        contribution:
          'Among the earliest innovators of photomontage, Hannah Höch sliced magazine photos and political portraits to unmask Weimar Germany’s hypocrisies and stereotypes of the "New Woman."',
        fullBio: [
          'Trained in applied arts in Berlin, Hannah Höch joined Berlin Dada in 1918 and created some of the movement’s sharpest visual and political critiques despite condescension from male peers.',
          'Working in illustrated German publishing gave her vast visual archives to cut and reassemble into biting collages—continuing privately outside Berlin even after the Nazi regime banned her work.'
        ],
        keyWorks: [
          {
            title: 'Cut with the Kitchen Knife through the Last Weimar Beer-Belly Cultural Epoch',
            year: '1919',
            note: 'Frenzied satirical panorama of Weimar politics, machinery, and modern women.',
            medium: 'Photomontage and watercolor on paper',
            museum: 'Neue Nationalgalerie, Berlin',
            description:
              'Heads of politicians, generals, dancers, athletes, and gears swirl across a dense collage—serving both as an ironic chronicle of post-WWI Germany and a fierce manifesto for women’s suffrage.'
          }
        ]
      },
      'st-ernst-dada': {
        name: 'Max Ernst',
        lifespan: '1891 – 1976',
        origin: 'Cologne, Germany / France',
        role: 'Master of Cologne Dada machine collages and bridge into Surrealism',
        bio: 'Sliced and recombined science catalogs and engravings to conjure unsettling postwar mechanical nightmares.',
        keyWorks: [
          {
            title: 'The Elephant Celebes',
            year: '1921',
            note: 'Mechanical boiler-beast born from wartime memory and Dada wit.'
          }
        ]
      }
    }
  },
  surrealism: {
    name: 'Surrealism',
    era: 'Officially launched in 1924 – 1960s',
    region: 'Paris, Belgium, Spain, Mexico, and the USA',
    tagline: 'Uniting dream and waking life, probing the unconscious, and startling juxtapositions',
    background: [
      'After Dada tore down exhausted rationalism through mockery, Parisian poets and painters felt destruction alone was not enough—a positive creative force had to take its place.',
      'André Breton’s encounter with Sigmund Freud’s psychoanalysis on dreams, free association, and the unconscious supplied the key to unlocking hidden mental truth.'
    ],
    historyAndOrigins: [
      'Launched in Paris in October 1924 with Breton’s "First Surrealist Manifesto," Surrealism developed two twin currents: hyper-detailed dream realism creating impossible vistas (Dalí, Magritte, Carrington) and spontaneous automatism filled with biomorphic signs (Miró, Max Ernst).',
      'Its driving goal was liberating suppressed imagination by reconciling outer reality with timeless dreams to attain "surreality."'
    ],
    recognitionGuide: {
      intro:
        'Surrealist paintings often look deceptively crisp and familiar at first glance before surprising your sense of logic a moment later:',
      pillars: [
        {
          title: 'Startling Juxtapositions & Impossible Settings',
          detail:
            'Melting watches draped on an olive branch, a green apple hovering before a face, or a train emerging from a fireplace.'
        },
        {
          title: 'Photographic Detail Serving Dream Worlds',
          detail:
            'Long desert shadows and razor-sharp textures making impossible dreams feel uncannily real.'
        },
        {
          title: 'Biomorphic Signs, Frottage & Automatism',
          detail:
            'Floating stars, mythical hybrids, and textures born from graphite rubbings or pressed paint.'
        }
      ],
      quickChecklist: [
        'Dreamlike, uncanny, nightmarish, or puzzle-like atmosphere',
        'Everyday objects placed in impossible scales or locations',
        'Metamorphosis blending humans, animals, and objects',
        'Witty clash between painting and title (e.g., "This is not a pipe")'
      ]
    },
    artists: {
      'st-dali': {
        name: 'Salvador Dalí',
        lifespan: '1904 – 1989',
        origin: 'Figueres, Spain',
        role: 'Master of meticulous "hand-painted dream photographs" and melting time',
        bio: 'With Old Master skill and his "paranoiac-critical" method, he turned Catalan shores into stages for soft watches and long-legged elephants.',
        keyWorks: [
          {
            title: 'The Persistence of Memory',
            year: '1931',
            note: 'Melting watches mocking mechanical time’s hold over the mind.'
          }
        ]
      },
      'st-magritte': {
        name: 'René Magritte',
        lifespan: '1898 – 1967',
        origin: 'Belgium',
        role: 'Philosopher of visual riddles turning everyday scenes into quiet mysteries',
        bio: 'Through bowler-hatted figures and deadpan clarity, he questioned how words, pictures, and reality relate.',
        keyWorks: [
          {
            title: 'The Son of Man',
            year: '1964',
            note: 'Crisp green apple floating in front of a bowler-hatted man.'
          },
          {
            title: 'The Treachery of Images',
            year: '1929',
            note: 'Realistic pipe captioned "Ceci n’est pas une pipe" (This is not a pipe).'
          }
        ]
      },
      'st-miro': {
        name: 'Joan Miró',
        lifespan: '1893 – 1983',
        origin: 'Barcelona, Spain',
        role: 'Poet of biomorphic signs, stars, and playful automatism',
        bio: 'Created a luminous vocabulary of dancing lines, eyes, moons, and primary colors speaking straight to childhood imagination.',
        keyWorks: [
          {
            title: 'Harlequin’s Carnival',
            year: '1924–1925',
            note: 'Whirling celebration of floating musical notes and playful creatures.'
          }
        ]
      },
      'st-carrington': {
        name: 'Leonora Carrington',
        lifespan: '1917 – 2011',
        origin: 'England / Mexico',
        role: 'Alchemist of Celtic myths, spectral horses, and feminist Surrealist worlds',
        bio: 'Wove alchemy, Celtic folklore, and Mexican mysticism into mysterious inner visions.',
        keyWorks: [
          {
            title: 'The Inn of the Dawn Horse (Self-Portrait)',
            year: '1937–1938',
            note: 'Linking liberated female identity with a galloping white horse and hyena.'
          }
        ]
      }
    }
  },
  modern_art: {
    name: 'Modern Art',
    era: 'c. 1860s – 1970s',
    region: 'Europe and the Americas',
    tagline: 'Century of bold experimentation—freeing form and color from imitation to birth abstraction',
    background: [
      'As industry, photography, cinema, railways, and psychology transformed society in the late nineteenth century, painters asked a fundamental question: if a camera captures nature accurately, what is painting’s unique calling?',
      'Breaking from rigid aristocratic salons, supportive collectors and modern galleries encouraged each generation to reinvent visual language anew.'
    ],
    historyAndOrigins: [
      'Rather than one narrow style, "Modern Art" spans a century-long arc—from Manet and Impressionism in the 1860s through Fauvism, Expressionism, Cubism, Geometric Abstraction (Kandinsky and Mondrian), and the Bauhaus up to contemporary art.',
      'Its core philosophy was artistic autonomy: acknowledging that a canvas is a living flat surface of line, color, and rhythm capable of moving the spirit directly, much like music.'
    ],
    recognitionGuide: {
      intro:
        'Modern artworks are marked by simplified space, autonomous color, and daring experimentation with materials:',
      pillars: [
        {
          title: 'Simplification, Flatness & Freedom from Photography',
          detail:
            'Trading traditional three-dimensional illusion for pure color planes, sweeping outlines, or geometric grids.'
        },
        {
          title: 'Pure Non-Representational Abstraction',
          detail:
            'Removing recognizable people and scenery in favor of circles, squares, grids, and visual rhythm.'
        },
        {
          title: 'Manifestos & Experimental Materials',
          detail:
            'Working with industrial paints, cut paper, collage, and welded metal or wire sculpture.'
        }
      ],
      quickChecklist: [
        'Deliberate departure from photographic realism',
        'Pure line, plane, rhythm, and color treated as primary subjects',
        'Bold experimentation with media, viewpoints, and forms',
        'Movement toward geometric purity or visual music'
      ]
    },
    artists: {
      'st-kandinsky': {
        name: 'Wassily Kandinsky',
        lifespan: '1866 – 1944',
        origin: 'Moscow, Russia / Germany & France',
        role: 'Pioneer of abstract painting and author of "Concerning the Spiritual in Art"',
        bio: 'Heard colors like orchestral instruments, creating landmark non-objective compositions freed from recognizable objects.',
        keyWorks: [
          {
            title: 'Composition 8',
            year: '1923',
            note: 'Symphonic interplay of circles, triangles, and checkerboards.'
          }
        ]
      },
      'st-matisse': {
        name: 'Henri Matisse',
        lifespan: '1869 – 1954',
        origin: 'France',
        role: 'Leader of Fauvism and master of vibrant, liberated color and fluid line',
        bio: 'Replaced literal colors with radiant reds, greens, and blues, infusing modern painting with joy and rhythmic clarity.',
        keyWorks: [
          {
            title: 'The Dance',
            year: '1910',
            note: 'Five whirling figures rendered in three pure planes of green, cobalt, and vermilion.'
          }
        ]
      },
      'st-mondrian': {
        name: 'Piet Mondrian',
        lifespan: '1872 – 1944',
        origin: 'Netherlands / Paris & New York',
        role: 'Founder of Neoplasticism (De Stijl) and strict horizontal-vertical geometry',
        bio: 'Seeking universal equilibrium, he distilled visual art to intersecting black lines and red, yellow, blue, and white rectangles.',
        keyWorks: [
          {
            title: 'Composition II in Red, Blue, and Yellow',
            year: '1930',
            note: 'Mathematical and visual harmony distilled to utmost simplicity.'
          }
        ]
      },
      'st-klee': {
        name: 'Paul Klee',
        lifespan: '1879 – 1940',
        origin: 'Switzerland & Germany',
        role: 'Poetic Bauhaus master and explorer of color theory and enigmatic signs',
        bio: 'Famously wrote "Art does not reproduce the visible; rather, it makes visible," blending gentle wit with jewel-like palettes.',
        keyWorks: [
          {
            title: 'Senecio (Head of a Man)',
            year: '1922',
            note: 'Playful geometric mask built from warm orange, pink, and yellow squares.'
          }
        ]
      }
    }
  },
  abstract_expressionism: {
    name: 'Abstract Expressionism',
    era: '1940s – 1950s',
    region: 'New York City, United States',
    tagline: 'Monumental canvases, all-over action painting, dripped paint, and meditative color fields',
    background: [
      'During World War II, occupied Paris scattered European avant-garde masters—Mondrian, Ernst, Breton, Duchamp—to New York. Alongside the Great Depression and postwar nuclear dread, young American artists wrestled with tragedy, myth, and the collective unconscious.',
      'For the first time, New York eclipsed Paris as the capital of avant-garde art, forging a heroic abstract language scaled to towering city walls.'
    ],
    historyAndOrigins: [
      'Known as the "New York School," the movement flourished in two major veins: "Action Painting" (Jackson Pollock, Willem de Kooning, Franz Kline), turning the canvas into a physical arena of movement; and "Color Field" painting (Mark Rothko, Barnett Newman), summoning silence and spiritual awe via vast glowing rectangles.',
      'Both rejected small easel storytelling so painting itself—body velocity or immersive hue—could envelop the viewer’s entire field of vision.'
    ],
    recognitionGuide: {
      intro:
        'Abstract Expressionist works command wall-sized scale in two unmistakable visual modes:',
      pillars: [
        {
          title: 'All-Over Composition with No Single Focal Center',
          detail:
            'In Action Painting, dense webs of flung and dripped enamel weave evenly from edge to edge.'
        },
        {
          title: 'Luminous, Hovering Color Fields',
          detail:
            'In Rothko and Newman, whisper-thin stained rectangles with feathered edges glow from within.'
        },
        {
          title: 'Monumental Scale & Physical Gesture',
          detail:
            'Canvases often span meters, preserving drips, scrapes, sticks, and sweeping arm movements.'
        }
      ],
      quickChecklist: [
        'Huge, immersive canvases enveloping the viewer',
        'Absence of scenery or clear figures (or slashed abstractions in De Kooning)',
        'Tangled skeins of dripped paint (Pollock) or misty blocks of hue (Rothko)',
        'Direct emotional impact without linear narrative'
      ]
    },
    artists: {
      'st-pollock': {
        name: 'Jackson Pollock',
        lifespan: '1912 – 1956',
        origin: 'Cody, Wyoming / New York, USA',
        role: 'Pioneer of Drip Painting and full-body Action Painting on the studio floor',
        bio: 'Unrolled giant canvases onto the floor and danced around them, pouring and flinging industrial enamel in rhythmic skeins.',
        contribution:
          'Pollock redefined the canvas as an arena in which to act, dissolving center and edge through all-over dripping and shifting modern art’s center of gravity from Paris to New York.',
        fullBio: [
          'Born in Wyoming and trained in New York under Thomas Hart Benton, Jackson Pollock absorbed Mexican muralists, Native American sand painting, and Surrealist automatism to unleash unconscious energy on monumental scale.',
          'By 1947 in his Springs, Long Island barn, he laid raw canvas flat on the floor and worked from all four sides with sticks, hardened brushes, and fluid household enamels.'
        ],
        keyWorks: [
          {
            title: 'Number 5, 1948',
            year: '1948',
            note: 'Dense bird’s-nest web of golden, gray, brown, and black enamel.',
            medium: 'Oil and enamel on fiberboard',
            museum: 'Private Collection',
            description:
              'Across an eight-foot fiberboard panel, Pollock layered thousands of tangled filaments of gray, brown, white, and yellow paint—balancing apparent chaos with astonishing rhythmic control.'
          },
          {
            title: 'Autumn Rhythm (Number 30)',
            year: '1950',
            note: 'Five-meter symphony of controlled velocity and pure kinetic grace.',
            medium: 'Enamel on canvas',
            museum: 'The Metropolitan Museum of Art, New York',
            description:
              'Across seventeen feet of unprimed canvas, sweeping black arcs, white flicks, and teal-ochre webs pulse like jazz improvisation—inviting viewers to experience time and motion at cinematic scale.'
          }
        ]
      },
      'st-rothko': {
        name: 'Mark Rothko',
        lifespan: '1903 – 1970',
        origin: 'Dvinsk, Latvia / New York, USA',
        role: 'Master of Color Field painting and spaces of tragic, quiet contemplation',
        bio: 'Stained monumental vertical canvases with whisper-thin layers of radiant pigment that appear to glow from within.',
        contribution:
          'Rothko proved pure color stripped of figures or stories could summon the same tragic awe and spiritual depth once expected only from myth or symphonic music.',
        fullBio: [
          'Born Marcus Rothkowitz in Latvia before immigrating to America at age ten, Mark Rothko evolved through figurative and Surrealist phases in New York until reaching his signature language around 1949: two or three soft-edged rectangles floating in luminous space.',
          'Insisting his canvases expressed basic human emotions—"tragedy, ecstasy, doom"—he urged viewers to stand close so color flooded their entire peripheral vision.'
        ],
        keyWorks: [
          {
            title: 'Orange, Red, Yellow',
            year: '1961',
            note: 'Warm glowing blocks hovering over a radiant crimson ground.',
            medium: 'Oil on canvas',
            museum: 'Private Collection',
            description:
              'Three soft-edged bands of orange and saffron float above warm crimson; whisper-thin glazes make light appear to breathe outward from deep inside the canvas.'
          },
          {
            title: 'No. 61 (Rust and Blue)',
            year: '1953',
            note: 'Hushed harmony of deep blues, rust-brown, and muted ochre.',
            medium: 'Oil on canvas',
            museum: 'Museum of Contemporary Art (MOCA), Los Angeles',
            description:
              'Moving toward darker, more meditative harmonies in the mid-1950s, Rothko balances rust, deep cobalt, and charcoal blocks like silent dusk settling over dark water.'
          },
          {
            title: 'Rothko Chapel',
            year: '1971',
            note: 'Fourteen dark, brooding murals built for silence and interfaith contemplation.',
            medium: 'Fourteen monumental canvases in an octagonal sanctuary',
            museum: 'Rothko Chapel, Houston, Texas',
            description:
              'Opened one year after his death, Rothko’s culminating sanctuary surrounds an octagonal hall with fourteen deep plum, indigo, and black panels whose subtle tonal depths awaken slowly as natural daylight shifts overhead.'
          }
        ]
      },
      'st-dekooning': {
        name: 'Willem de Kooning',
        lifespan: '1904 – 1997',
        origin: 'Rotterdam, Netherlands / New York, USA',
        role: 'Master of fierce brushwork bridging pure abstraction and fractured figuration',
        bio: 'Slashed, scraped, and repainted canvases endlessly to keep abstraction and the human figure locked in raw struggle.',
        contribution:
          'At a moment when peers banished figuration altogether, De Kooning boldly fused ferocious abstract brushwork with iconic, teeth-baring human figures.',
        fullBio: [
          'Trained classically in Rotterdam before stowing away on a freighter to America in 1926, Willem de Kooning painted commercial signs in New York before rising alongside Arshile Gorky and Jackson Pollock at the heart of the New York School.',
          'Working obsessively for months on a single canvas—scraping paint down and pressing newsprint into wet oil—he achieved shimmering, pared-back ribbons of red, white, and blue late in life.'
        ],
        keyWorks: [
          {
            title: 'Woman I',
            year: '1950–1952',
            note: 'Volcanic burst of fierce strokes, wide-eyed grin, and raw painterly energy.',
            medium: 'Oil and metallic paint on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Reworked countless times over nearly two years, this grinning idol built of slashing pink, yellow, green, and white strokes merges ancient fertility goddesses with sharp satire of 1950s advertising.'
          }
        ]
      },
      'st-krasner': {
        name: 'Lee Krasner',
        lifespan: '1908 – 1984',
        origin: 'Brooklyn, New York, USA',
        role: 'Trailblazing Abstract Expressionist uniting calligraphic rhythm and torn-canvas collage',
        bio: 'Reinvented her style repeatedly with dense calligraphic cadence, collaged earlier paintings, and joyous full-scale canvases.',
        contribution:
          'One of the vital women at the core of the New York School, Krasner fearlessly tore up past works into surging collages and late canvases pulsing with organic vitality.',
        fullBio: [
          'Born Lena Krassner in Brooklyn, she studied rigorously under Hans Hofmann and was an early champion of Jackson Pollock, whom she married in 1945.',
          'Yet Krasner always forged an independent voice—moving into Pollock’s larger barn studio after his death in 1956 to paint the boldest, most radiant monumental canvases of her career.'
        ],
        keyWorks: [
          {
            title: 'Rising Green',
            year: '1972',
            note: 'Crisp organic rhythms of emerald green, tangerine, and crimson.',
            medium: 'Oil on canvas',
            museum: 'The Metropolitan Museum of Art, New York',
            description:
              'In the 1970s Krasner turned toward sharp, crisp edges and radiant chroma—sending emerald, tangerine, magenta, and violet leaf-like forms surging across the canvas in a hymn to renewal.'
          }
        ]
      }
    }
  },
  pop_art: {
    name: 'Pop Art',
    era: 'Mid-1950s – Late 1960s',
    region: 'United Kingdom (London) & United States (New York)',
    tagline: 'Bringing billboards, comics, soup cans, and film stars into fine-art museums',
    background: [
      'Postwar Western life surged with consumer prosperity, television, glossy supermarkets, billboards, Hollywood cinema, and comic books. Younger artists raised on mass media found Abstract Expressionist angst remote from everyday reality.',
      'Real visual culture was thriving not in brooding studios, they saw, but on soup-can labels, neon storefronts, and newsprint comics.'
    ],
    historyAndOrigins: [
      'Sparked in mid-1950s London by Richard Hamilton and the Independent Group, Pop Art exploded in early 1960s New York through Andy Warhol, Roy Lichtenstein, Claes Oldenburg, and James Rosenquist.',
      'Determined to erase the wall between "High Art" and "Popular Culture," Pop artists embraced silkscreen printing, Ben-Day halftone dots, and factory repetition to mirror consumer society with cool irony.'
    ],
    recognitionGuide: {
      intro:
        'Pop Art jumps off the wall with crisp edges, vivid commercial hues, and unmistakable icons of everyday culture:',
      pillars: [
        {
          title: 'Consumer Goods, Ads & Celebrities',
          detail:
            'Campbell’s soup cans, soda bottles, oversized burgers, comic panels, and film stars like Marilyn Monroe.'
        },
        {
          title: 'Serial Repetition & Silkscreen Printing',
          detail:
            'Grids repeating a single image in vivid neon variations evoking factory assembly lines and grocery aisles.'
        },
        {
          title: 'Commercial Print & Comic-Book Style',
          detail:
            'Thick black ink outlines, speech balloons, and enlarged Ben-Day halftone dots.'
        }
      ],
      quickChecklist: [
        'Supermarket products, brand logos, or famous media icons',
        'Flat, bright, cheerful commercial colors (yellow, magenta, cyan)',
        'Halftone comic dots or grid-repeated imagery',
        'Cool, witty, or ironic stance toward consumer culture'
      ]
    },
    artists: {
      'st-warhol': {
        name: 'Andy Warhol',
        lifespan: '1928 – 1987',
        origin: 'Pittsburgh & New York, USA',
        role: 'Central icon of Pop Art and founder of "The Factory"',
        bio: 'Elevated silkscreen printing to turn soup cans, dollar bills, and movie stars into modern secular icons.',
        contribution:
          'Warhol erased the divide between commercial workshop, mass media, and museum—reflecting consumer abundance, celebrity worship, and endless image reproduction.',
        fullBio: [
          'Born Andrew Warhola in Pittsburgh, Andy Warhol became one of 1950s New York’s top commercial shoe and magazine illustrators before pivoting in 1962 to exhibit his landmark Campbell’s Soup Cans.',
          'Inside his silver-foil-lined studio "The Factory," he produced silkscreens, underground films, and music collaborations, famously predicting a future when everyone would be famous for fifteen minutes.'
        ],
        keyWorks: [
          {
            title: 'Campbell’s Soup Cans',
            year: '1962',
            note: 'Thirty-two flavor canvases equating the gallery wall with a supermarket shelf.',
            medium: 'Synthetic polymer paint on thirty-two canvases',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Thirty-two identical-sized canvases, each depicting one flavor of Campbell’s soup then sold in stores, lined up side by side like grocery inventory—playfully mocking the aura of the unique artistic masterpiece.'
          },
          {
            title: 'Marilyn Diptych',
            year: '1962',
            note: 'Neon glamour pitted against fading black-and-white mortality.',
            medium: 'Acrylic and silkscreen ink on canvas',
            museum: 'Tate Modern, London',
            description:
              'Created weeks after Marilyn Monroe’s tragic death from a single publicity photograph, twenty-five glowing neon screens on the left confront twenty-five smudged monochrome prints fading toward mortality on the right.'
          }
        ]
      },
      'st-lichtenstein': {
        name: 'Roy Lichtenstein',
        lifespan: '1923 – 1997',
        origin: 'New York, USA',
        role: 'Master of blowing up comic-strip panels and Ben-Day dots to museum scale',
        bio: 'Transformed melodramatic war and romance comic frames into cool, razor-sharp graphic paintings.',
        contribution:
          'Lichtenstein elevated cheap comic-book printing conventions—heavy black outlines, flat primary hues, speech bubbles, and Ben-Day dots—to heroic museum scale.',
        fullBio: [
          'Raised in New York and an army veteran of WWII, Roy Lichtenstein taught university art and painted abstract canvases before sketching Mickey Mouse for his son in 1961 and discovering the ironic punch of comics.',
          'Despite their machine-stamped look, Lichtenstein meticulously hand-painted every halftone dot on his giant canvases using perforated metal stencils.'
        ],
        keyWorks: [
          {
            title: 'Whaam!',
            year: '1963',
            note: 'Monumental diptych comic explosion with towering sound lettering.',
            medium: 'Acrylic and oil on two canvas panels',
            museum: 'Tate Modern, London',
            description:
              'Spanning over thirteen feet across two panels adapted from a 1962 war comic, a fighter jet fires a rocket that detonates an enemy plane in blazing yellow and red beneath booming "WHAAM!" lettering.'
          },
          {
            title: 'Drowning Girl',
            year: '1963',
            note: 'Soap-opera romance trapped in crisp black outlines and Ben-Day dots.',
            medium: 'Oil and synthetic polymer paint on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Zooming tightly onto a melodramatic romance comic frame, a tearful heroine sinks beneath stylized waves declaring she would rather drown than call Brad for help—pairing breathless pathos with cool geometric irony.'
          }
        ]
      },
      'st-hamilton': {
        name: 'Richard Hamilton',
        lifespan: '1922 – 2011',
        origin: 'London, Great Britain',
        role: 'Pioneer of British Pop Art and creator of the movement’s defining collage',
        bio: 'Showed how television, appliances, cinema, and glossy magazines reshaped postwar domestic dreams.',
        contribution:
          'Years before New York Pop exploded, Hamilton defined the movement’s manifesto in London: "popular, transient, expendable, low-cost, witty, and big business."',
        fullBio: [
          'Trained in engineering draftsmanship and fine art in London, Richard Hamilton co-founded the Independent Group in the 1950s to scrutinize American advertising, cars, and pop culture seriously.',
          'His tiny 1956 collage for the Whitechapel Gallery’s "This Is Tomorrow" show crystallized Pop Art’s visual vocabulary—and he later designed the iconic minimalist cover for The Beatles’ White Album.'
        ],
        keyWorks: [
          {
            title: 'Just what is it that makes today’s homes so different, so appealing?',
            year: '1956',
            note: 'Landmark magazine collage that coined Pop Art’s visual vocabulary.',
            medium: 'Collage on paper',
            museum: 'Kunsthalle Tübingen, Germany',
            description:
              'Assembled from clipped American magazine ads, this compact living room packs television, tape recorder, vacuum cleaner, canned ham, Ford emblem, cinema marquee, and a lollipop emblazoned "POP"—serving as Pop Art’s founding visual manifesto.'
          }
        ]
      },
      'st-hockney': {
        name: 'David Hockney',
        lifespan: 'Born 1937',
        origin: 'Bradford, Great Britain / California',
        role: 'Painter of sun-drenched California pools uniting Pop clarity with personal intimacy',
        bio: 'Brought crisp lines, turquoise light, and quiet human warmth to Pop-era realism.',
        contribution:
          'Blending Pop Art’s bright flat clarity with tender portraiture and lived observation, Hockney turned sunlight, swimming pools, and modern architecture into warm visual poetry.',
        fullBio: [
          'Born in industrial Bradford and acclaimed at London’s Royal College of Art, David Hockney relocated to Los Angeles in 1964, captivated by California’s endless sun, palm trees, and shimmering backyard pools.',
          'Unlike Warhol’s detached factory aesthetic, Hockney’s work stays warm and autobiographical—evolving seamlessly from acrylics and Polaroid photo-collages to iPad drawings.'
        ],
        keyWorks: [
          {
            title: 'A Bigger Splash',
            year: '1967',
            note: 'Sudden burst of pool spray erupting inside a serene geometric California patio.',
            medium: 'Acrylic on canvas',
            museum: 'Tate Britain, London',
            description:
              'In the crisp geometric calm of a glass modernist home flanked by two slender palms beneath a flat cobalt sky, a white explosion of water marks a diver who has already vanished underwater—Hockney spent two weeks meticulously painting two seconds of splash.'
          }
        ]
      }
    }
  },
  minimalism: {
    name: 'Minimalism',
    era: '1960s – Present',
    region: 'New York, California, and worldwide',
    tagline: 'Utmost clarity and reduction—stripping emotion and illusion down to pure form and space',
    background: [
      'By the early 1960s, younger American artists grew weary of both Abstract Expressionist angst and Pop Art’s noisy commercialism, yearning instead for calm, honest works that made no pretense beyond their own physical presence.',
      'Advances in modern architecture, industrial fabrication in aluminum and Plexiglas, and phenomenology (experiencing objects directly with the body in space) fueled the shift.'
    ],
    historyAndOrigins: [
      'Crystallized in the 1960s by Frank Stella in painting ("What you see is what you see") alongside Donald Judd, Dan Flavin, Carl Andre, and Agnes Martin in sculpture and gridded canvases.',
      'Eliminating metaphor, storytelling, and visible handwork, Minimalists invited viewers to engage directly with mathematical proportion, raw materials (steel, brick, neon, plywood), and the light of the gallery itself.'
    ],
    recognitionGuide: {
      intro:
        'Minimalist works strip art to bare essentials—clean geometry, modular repetition, and honest industrial or monochrome materials:',
      pillars: [
        {
          title: 'Basic Geometry & Modular Repetition',
          detail:
            'Cubes, wall-mounted boxes, delicate pencil grids, or identical units spaced with mathematical precision.'
        },
        {
          title: 'Absence of Brushstrokes & Personal Drama',
          detail:
            'Sleek, factory-fabricated or evenly matte surfaces free of expressive splatter or illusion.'
        },
        {
          title: 'Dialogue with Room Light & Architecture',
          detail:
            'Gallery walls, cast shadows, and the viewer walking around the piece complete the artwork.'
        }
      ],
      quickChecklist: [
        'Extreme simplicity with very few elements and zero ornament',
        'Primary geometric forms (square, cube, straight line, rectangle)',
        'Identical units repeated at exact intervals',
        'Monochrome planes, industrial metals, or commercial fluorescent tubes'
      ]
    },
    artists: {
      'st-judd': {
        name: 'Donald Judd',
        lifespan: '1928 – 1994',
        origin: 'Excelsior Springs, Missouri / New York & Marfa, Texas',
        role: 'Leading Minimalist theorist and creator of "Specific Objects"',
        bio: 'Bridged painting and sculpture with precise rows of aluminum, copper, and Plexiglas boxes activating real room space.',
        contribution:
          'With his landmark 1965 essay "Specific Objects" and factory-built serial boxes, Judd dismantled traditional boundaries between painting and sculpture to center proportion, material truth, and space.',
        fullBio: [
          'Trained in philosophy and art history at Columbia University while writing sharp art criticism, Donald Judd left flat painting in the early 1960s to design crisp three-dimensional objects in galvanized iron, anodized aluminum, plywood, and colored Plexiglas.',
          'Eliminating brushwork and metaphor, he later founded the Chinati Foundation in remote Marfa, Texas, preserving monumental installations in real desert daylight.'
        ],
        keyWorks: [
          {
            title: 'Untitled (Outdoor Concrete Works)',
            year: 'Late Minimalist Period',
            note: 'Precision cast-concrete forms engaging desert-like daylight and open space.',
            medium: 'Cast concrete in open-air installation',
            museum: 'Art Gallery of South Australia, Adelaide',
            description:
              'Applying the modular logic of his wall boxes outdoors, Judd turns sunlight, shifting shadows, and the viewer’s walk around clean concrete walls into an ever-changing spatial experience.'
          },
          {
            title: 'Untitled (Plywood Wall Installation)',
            year: '1974',
            note: 'Rhythmic series of open birch plywood boxes activating light and wall intervals.',
            medium: 'Plywood',
            museum: 'Saatchi Gallery, London',
            description:
              'Identical unpainted plywood boxes sit spaced at exact mathematical intervals—making the empty wall gaps between them as sculptural and vivid as the wood itself.'
          }
        ]
      },
      'st-martin': {
        name: 'Agnes Martin',
        lifespan: '1912 – 2004',
        origin: 'Macklin, Canada / New Mexico, USA',
        role: 'Poet of serenity and whisper-fine pencil grids bridging Minimalism and meditation',
        bio: 'Although Minimalist in grid form, her square canvases evoke quiet joy, innocence, and the stillness of desert horizons.',
        contribution:
          'Through hand-drawn graphite grids and pale horizontal bands on six-foot square canvases, Martin brought tenderness, quiet spirit, and deeply human poetry into Minimalism.',
        fullBio: [
          'Raised on the Canadian prairies before living among New York artists such as Ellsworth Kelly and Robert Indiana, Agnes Martin abruptly left noisy Manhattan in 1967 for the quiet mesas of New Mexico.',
          'Though grouped with Minimalists, Martin aligned her art closer to Abstract Expressionism and Zen—drawing trembling hand-ruled lines to awaken feelings of "innocence, stillness, and pure happiness."'
        ],
        keyWorks: [
          {
            title: 'White Flower',
            year: '1960',
            note: 'Infinitely delicate handmade grid of pale horizontal and vertical marks.',
            medium: 'Oil on canvas',
            museum: 'Solomon R. Guggenheim Museum, New York',
            description:
              'From afar it reads as a tranquil gray mist; up close, hundreds of hand-painted white dashes across a finely ruled grid breathe like woven linen.'
          },
          {
            title: 'The Tree',
            year: '1964',
            note: 'Visual meditation in fine pencil lines across a crisp white square.',
            medium: 'Oil and pencil on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'Rather than drawing bark or leaves, Martin captures the quiet inner order and serenity felt standing before a tree—turning delicate pencil lines into silent musical notation.'
          },
          {
            title: 'Friendship',
            year: '1963',
            note: 'Warm golden radiance across an incised geometric grid.',
            medium: 'Incised gold leaf and gesso on canvas',
            museum: 'Museum of Modern Art (MoMA), New York',
            description:
              'A rare use of incised gold leaf lends celestial warmth and luminous calm to Martin’s precise geometry, evoking quiet companionship and timeless presence.'
          }
        ]
      },
      'st-stella': {
        name: 'Frank Stella',
        lifespan: '1936 – 2024',
        origin: 'Malden, Massachusetts / New York, USA',
        role: 'Pioneer bridging Abstract Expressionism to hard-edge striped and shaped canvases',
        bio: 'With stark black pinstripe canvases, he insisted a painting is simply a flat object of paint and pattern—nothing more.',
        contribution:
          'Coined the Minimalist motto "What you see is what you see," abandoning deep illusion for striped patterns and shaped canvases whose outer frames echo their inner lines.',
        fullBio: [
          'Born in Massachusetts and educated in history at Princeton, Frank Stella was only twenty-three when his austere "Black Paintings" stunned MoMA and redirected American art.',
          'During the 1960s he burst into neon-bright "Protractor" shaped canvases before leaping off the wall into exuberant three-dimensional metal reliefs.'
        ],
        keyWorks: [
          {
            title: 'Harran II',
            year: '1967',
            note: 'Soaring semicircular arches from the famed Protractor series.',
            medium: 'Polymer and fluorescent paint on shaped canvas',
            museum: 'Solomon R. Guggenheim Museum, New York',
            description:
              'Named after the ancient city of Harran and inspired by circular Islamic gates, dazzling fluorescent arcs lock tightly into the semicircular edges of a colossal shaped canvas.'
          },
          {
            title: 'Jasper’s Dilemma',
            year: '1962–1963',
            note: 'Twin nested squares pitting cool grayscale rigor against vibrant spectrum.',
            medium: 'Alkyd on canvas',
            museum: 'National Gallery of Art, Washington, D.C.',
            description:
              'Dedicated to Jasper Johns, this diptych sets vibrant rainbow squares beside austere black-and-white tones—proving strict geometric symmetry still generates optical pulse and depth.'
          }
        ]
      },
      'st-flavin': {
        name: 'Dan Flavin',
        lifespan: '1933 – 1996',
        origin: 'New York, USA',
        role: 'Pioneer of light sculpture built from off-the-shelf fluorescent tubes',
        bio: 'Placed hardware-store fluorescent fixtures in corners and corridors, transforming gallery architecture with glowing halos of colored light.',
        contribution:
          'Without touching brush or chisel, Flavin turned standard store-bought fluorescent tubes into poetic Minimalist installations where room architecture itself becomes the canvas.',
        fullBio: [
          'Born in Queens, New York, Dan Flavin served as an Air Force weather technician before studying art history at Columbia. From 1963 onward, he worked exclusively with standard commercial fluorescent bulbs in white, yellow, green, blue, and pink.',
          'While insisting his work was simply "situational light in real space," the colored glow washing over walls and ceilings evokes the quiet radiance of stained glass.'
        ],
        keyWorks: [
          {
            title: '"monument" for V. Tatlin',
            year: '1964–1990',
            note: 'Stepped spire of cool white fluorescent tubes honoring Constructivism.',
            medium: 'White fluorescent light and metal fixtures',
            museum: 'Major modern collections (incl. Tate & Guggenheim)',
            description:
              'Honoring Russian avant-garde architect Vladimir Tatlin’s unbuilt spiral tower, stepped commercial white bulbs bathe surrounding walls in crisp, futuristic radiance.'
          },
          {
            title: 'Untitled (Permanent Installation at The Menil)',
            year: '1996',
            note: 'Architectural corridor installation bathed in colored fluorescent light.',
            medium: 'Blue, green, yellow, and pink fluorescent light',
            museum: 'Dan Flavin Installation, Richmond Hall, Menil Collection, Houston',
            description:
              'Completed two days before his death, Flavin’s crowning installation floods Houston’s Richmond Hall in luminous turquoise, rose, and gold—inviting visitors to walk inside living light.'
          }
        ]
      }
    }
  },
  miniature: {
    name: 'Persian Miniature',
    era: '15th – 17th Century CE (9th – 11th Century AH)',
    region: 'Iran & Greater Khorasan (Herat, Tabriz & Isfahan Schools)',
    tagline: 'Poetic visionary realm, hair-fine brushwork, mineral radiance, and harmony of verse and image',
    background: [
      'Across Persianate culture, book arts held sacred prestige through their bond with poetry, philosophy, and literary epics like Ferdowsi’s Shahnameh, Nizami’s Khamsa, and Sa’di’s Bustan. Royal workshops under the Timurids in Herat and Safavids in Tabriz, Qazvin, and Isfahan united calligraphers, illuminators, binders, and miniaturists.',
      'Guided by mystical aesthetics rather than photographic shadows, Persian masters crafted an idealized, timeless world of clarity and grace.'
    ],
    historyAndOrigins: [
      'Following Seljuk, Ilkhanid, and Jalayirid foundations, Persian miniature painting reached sublime maturity in fifteenth-century Herat under Kamāl ud-Dīn Behzād, who infused manuscripts with architectural precision, individualized faces, and ordinary laborers.',
      'In sixteenth-century Safavid Tabriz ("Second Tabriz School"), Sultan Muhammad, Aqa Mirak, and Mir Sayyid Ali achieved cosmic splendor in Shah Tahmasp’s Shahnameh and Khamsa. By the seventeenth century in Isfahan, Reza Abbasi and Mu’in Musavvir liberated miniature painting into expressive single-sheet drawings of everyday urban life.'
    ],
    recognitionGuide: {
      intro:
        'Recognize Persian Miniature painting by its shadowless multi-tiered space, hair-fine ink lines, and harmony with gold illumination and calligraphy:',
      pillars: [
        {
          title: 'Stacked Bird’s-Eye Space Instead of Linear Perspective',
          detail:
            'Scenes climb vertically from bottom to top so garden, pavilion, stream, and mountain peak all remain crisp without shrinking.'
        },
        {
          title: 'Shadowless Glow & Pure Mineral Pigments',
          detail:
            'Even spiritual light fills the scene while ground lapis lazuli, cinnabar, turquoise, and gold leaf shine vibrantly after centuries.'
        },
        {
          title: 'Frame-Breaking Details & Nastaliq Poetry',
          detail:
            'Plane-tree tops, banners, cliffs, or architectural domes spill past the gold margin alongside Nastaliq couplets.'
        }
      ],
      quickChecklist: [
        'Elevated bird’s-eye view stacking space upward',
        'Shadowless clarity glowing with lapis, gold, and vermilion',
        'Nastaliq verses, illuminated borders, and image sharing one page',
        'Microscopic finesse in leaves, swirling clouds, tiles, and carpets'
      ]
    },
    artists: {
      'st-behzad': {
        name: 'Kamāl ud-Dīn Behzād',
        lifespan: 'c. 1450 – 1535',
        origin: 'Herat & Tabriz',
        role: '"Raphael of the East"—architectural and humanist pioneer of the Herat School',
        bio: 'Breathed life into static conventions with warm balanced palettes and vivid everyday workers and masons.',
        keyWorks: [
          {
            title: 'Construction of the Castle of Khawarnaq',
            year: '1494',
            note: 'Vivid portrait of masons, stonecutters, ladders, and scaffolding at work.'
          },
          {
            title: 'Yusuf Fleeing Zulaykha',
            year: '1488',
            note: 'Labyrinthine seven-door palace and dramatic motion from Sa’di’s Bustan.'
          }
        ]
      },
      'st-sultan-muhammad': {
        name: 'Sultan Muhammad Tabrizi',
        lifespan: 'c. 1470 – 1555',
        origin: 'Tabriz, Iran',
        role: 'Chief director of Shah Tahmasp’s Shahnameh and visionary of the Tabriz School',
        bio: 'Wove golden skies, animated rocks teeming with hidden faces, and soaring angels into unmatched splendor.',
        keyWorks: [
          {
            title: 'The Court of Gayumars',
            year: 'c. 1525–1535',
            note: 'Crowning paradisiacal folio of the Shahnameh uniting humans, beasts, and cosmic light.'
          }
        ]
      },
      'st-reza-abbasi': {
        name: 'Reza Abbasi',
        lifespan: 'c. 1565 – 1635',
        origin: 'Isfahan, Iran',
        role: 'Master of the Isfahan School and fluid single-sheet calligraphic drawings',
        bio: 'Blended sweeping calligraphic lines with rich purples, ochres, and yellows across intimate single-page portraits.',
        keyWorks: [
          {
            title: 'The Lovers',
            year: '1630',
            note: 'Lyrical curving contours and warm Safavid palette against gold clouds.'
          },
          {
            title: 'Portrait of Hakim Shifa’i',
            year: 'c. 1634',
            note: 'Psychological, lifelike study of the Safavid court physician and poet.'
          }
        ]
      },
      'st-muin': {
        name: 'Mu’in Musavvir',
        lifespan: 'c. 1617 – 1697',
        origin: 'Isfahan, Iran',
        role: 'Reza Abbasi’s most devoted pupil and meticulous chronicler of 17th-century Isfahan',
        bio: 'Signed and dated hundreds of folios with lively daily observations—including an affectionate portrait of his master wearing eyeglasses.',
        keyWorks: [
          {
            title: 'Portrait of Master Reza Abbasi Wearing Eyeglasses',
            year: '1676',
            note: 'Tender documentary tribute showing his aging teacher painting at work.'
          }
        ]
      }
    }
  }
};

function localizeStyleWork(work: StyleArtistWork, enWork?: StyleWorkEn): StyleArtistWork {
  if (!enWork) return work;
  return {
    ...work,
    title: enWork.title,
    year: enWork.year,
    note: enWork.note,
    medium: enWork.medium ?? work.medium,
    museum: enWork.museum ?? work.museum,
    description: enWork.description ?? work.description
  };
}

function localizeStyleArtist(
  artist: StyleArtistProfile,
  enArtist?: StyleArtistEn
): StyleArtistProfile {
  if (!enArtist) return artist;
  return {
    ...artist,
    name: enArtist.name,
    lifespan: enArtist.lifespan,
    origin: enArtist.origin,
    role: enArtist.role,
    bio: enArtist.bio,
    contribution: enArtist.contribution ?? artist.contribution,
    fullBio: enArtist.fullBio ?? artist.fullBio,
    keyWorks: artist.keyWorks.map((w, idx) => localizeStyleWork(w, enArtist.keyWorks[idx]))
  };
}

export function localizeArtStyle(style: ArtStyleEntry, lang: AppLanguage): ArtStyleEntry {
  if (lang === 'fa') return style;
  const en = ART_STYLES_EN[style.id];
  if (!en) return style;
  return {
    ...style,
    name: en.name,
    era: en.era,
    region: en.region,
    tagline: en.tagline,
    background: en.background,
    historyAndOrigins: en.historyAndOrigins,
    recognitionGuide: en.recognitionGuide,
    artists: style.artists.map((a) => localizeStyleArtist(a, en.artists[a.id]))
  };
}
