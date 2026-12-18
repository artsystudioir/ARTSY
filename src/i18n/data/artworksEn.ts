import type { Artwork } from '../../data/artworks';
import type { AppLanguage } from '../LanguageContext';

export interface ArtworkEnTranslation {
  title: string;
  artist: string;
  year: string;
  movement: string;
  medium: string;
  museum: string;
  artistBio: string;
  paragraphs: string[];
  cropTitles: [string, string, string];
  tags: string[];
}

export const ARTWORKS_EN: Record<string, ArtworkEnTranslation> = {
  starry_night: {
    title: 'The Starry Night',
    artist: 'Vincent van Gogh',
    year: '1889',
    movement: 'Post-Impressionism',
    medium: 'Oil on canvas',
    museum: 'MoMA, New York',
    artistBio:
      'Dutch Post-Impressionist painter whose expressive brushwork and luminous colors transformed modern art.',
    paragraphs: [
      '"The Starry Night" is one of the most celebrated masterpieces in the world. Painted in June 1889, it depicts a swirling, star-filled sky above an idealized village.',
      'In reality, the scene captures the view from the east-facing window of Van Gogh’s room at the Saint-Paul-de-Mausole asylum in Saint-Rémy-de-Provence just before sunrise.',
      'Shortly after arriving in Arles in February 1888, Van Gogh wrote to his brother Theo: "I need a starry night with cypresses or—perhaps above a field of ripe wheat; there are really wonderful nights here."',
      'That same week, he wrote to his friend Émile Bernard: "A starry sky is something I would like to try to do, just as during the day I try to paint a green meadow speckled with dandelions."',
      'This canvas is the pure realization of Van Gogh’s longing.'
    ],
    cropTitles: [
      'Flame-like cypress and swirling stars',
      'Luminous golden crescent moon',
      'Spire of Saint-Rémy village church'
    ],
    tags: ['The Starry Night', 'Van Gogh', 'Post-Impressionism', 'Sky', 'Cypress', 'Stars']
  },
  pearl_earring: {
    title: 'Girl with a Pearl Earring',
    artist: 'Johannes Vermeer',
    year: '1665',
    movement: 'Dutch Baroque',
    medium: 'Oil on canvas',
    museum: 'Mauritshuis, The Hague',
    artistBio:
      'Master of the Dutch Golden Age renowned for his extraordinary handling of natural daylight and tranquil domestic scenes.',
    paragraphs: [
      'Often called the "Mona Lisa of the North," "Girl with a Pearl Earring" is one of Johannes Vermeer’s most luminous works.',
      'Rather than a formal portrait, it is a Dutch "tronie"—a study of an imagined figure dressed in exotic attire with an ultramarine and gold turban that evoked mystery and elegance.',
      'The most astonishing passage is painted with just two simple brushstrokes: the reflection of a window and white collar across the pearl’s surface, without even drawing a sharp outline.'
    ],
    cropTitles: [
      'Lively gaze and parted lips',
      'Lustrous pearl earring',
      'Ultramarine and gold turban'
    ],
    tags: ['Girl with a Pearl Earring', 'Vermeer', 'Baroque', 'Dutch', 'Pearl']
  },
  great_wave: {
    title: 'The Great Wave off Kanagawa',
    artist: 'Katsushika Hokusai',
    year: '1831',
    movement: 'Ukiyo-e',
    medium: 'Polychrome woodblock print',
    museum: 'Tokyo National Museum',
    artistBio:
      'Master Japanese Edo-period painter and printmaker whose "Thirty-Six Views of Mount Fuji" deeply influenced European Impressionists.',
    paragraphs: [
      '"The Great Wave off Kanagawa" is the most famous print in the series "Thirty-Six Views of Mount Fuji," created by Hokusai at the age of seventy.',
      'A towering wave extends its foaming claws above three determined fishing boats, while snow-capped Mount Fuji rests calmly on the distant horizon.',
      'The use of imported Prussian blue pigment revolutionized traditional Japanese printmaking and later inspired artists such as Monet and Van Gogh.'
    ],
    cropTitles: [
      'Foaming claws of the cresting wave',
      'Sacred Mount Fuji on the horizon',
      'Hokusai’s calligraphic signature seal'
    ],
    tags: ['Great Wave', 'Hokusai', 'Japan', 'Ukiyo-e', 'Mount Fuji']
  },
  potato_eaters: {
    title: 'The Potato Eaters',
    artist: 'Vincent van Gogh',
    year: '1885',
    movement: 'Social Realism',
    medium: 'Oil on canvas',
    museum: 'Van Gogh Museum, Amsterdam',
    artistBio:
      'Dutch painter who depicted the dignity of rural laborers in earthy, dark tones during his early career.',
    paragraphs: [
      'Before moving to France and discovering bright palettes, Van Gogh painted this masterpiece in Nuenen, the Netherlands, and considered it the finest work of his early period.',
      'He wanted the peasants’ faces and bony hands to show that they had truly worked the earth—the same hands that dug the soil now share the warm potatoes.',
      'An oil lamp hanging from the ceiling casts an intimate glow over their faces, highlighting family solidarity and honesty.'
    ],
    cropTitles: [
      'Oil lamp glow on the ceiling',
      'Plate of potatoes and coffee cups',
      'Humble faces of the peasants'
    ],
    tags: ['Potato Eaters', 'Van Gogh', 'Realism', 'Netherlands']
  },
  oath_horatii: {
    title: 'Oath of the Horatii',
    artist: 'Jacques-Louis David',
    year: '1784',
    movement: 'Neoclassicism',
    medium: 'Oil on canvas',
    museum: 'Louvre, Paris',
    artistBio:
      'Founder and foremost painter of French Neoclassicism, celebrated for crisp draftsmanship and heroic civic themes.',
    paragraphs: [
      '"Oath of the Horatii" stands as the visual manifesto of Neoclassicism. David narrates the story of three Roman brothers swearing loyalty before their father prior to a decisive battle with Alba Longa.',
      'Framed within three Roman arches, the composition creates a stark contrast between the rigid masculine resolve on the left and the emotional grief of the women on the right.',
      'At the center, the father raises three swords as the focal point of every gaze and outstretched arm.'
    ],
    cropTitles: [
      'Three swords raised by the father',
      'Steadfast resolve of the Horatii brothers',
      'Grief and sorrow of the women'
    ],
    tags: ['Oath of the Horatii', 'David', 'Neoclassicism', 'Louvre', 'Rome']
  },
  las_meninas: {
    title: 'Las Meninas',
    artist: 'Diego Velázquez',
    year: '1656',
    movement: 'Spanish Baroque',
    medium: 'Oil on canvas',
    museum: 'Museo del Prado, Madrid',
    artistBio:
      'Court painter to King Philip IV of Spain, peerless master of perspective, light, and psychological realism.',
    paragraphs: [
      '"Las Meninas" is one of art history’s cleverest meditations on looking and painting. Young Infanta Margarita stands bathed in light, surrounded by her maids of honor.',
      'Velázquez paints himself on the left holding brush and palette before a monumental canvas. Yet whom is he actually painting?',
      'The answer lies in the small mirror on the back wall: King Philip IV and Queen Mariana, standing right where the viewer stands.'
    ],
    cropTitles: [
      'Infanta Margarita in the central light',
      'Velázquez self-portrait with brush',
      'Mirror reflection of the King and Queen'
    ],
    tags: ['Las Meninas', 'Velazquez', 'Baroque', 'Spain', 'Prado']
  },
  death_of_socrates: {
    title: 'The Death of Socrates',
    artist: 'Jacques-Louis David',
    year: '1787',
    movement: 'Neoclassicism',
    medium: 'Oil on canvas',
    museum: 'The Met, New York',
    artistBio:
      'Renowned French painter who rendered ancient philosophical and historical epics with sculptural authority.',
    paragraphs: [
      'In 399 BCE, Socrates was sentenced to drink hemlock for allegedly corrupting Athenian youth. David immortalized the calm, heroic moment just before he takes the cup.',
      'While his disciples lean against the wall in grief or hide their weeping faces, Socrates reaches steadily for the poison and points upward toward the immortality of the soul.',
      'Plato sits lost in quiet contemplation at the foot of the bed.'
    ],
    cropTitles: [
      'Cup of hemlock and reaching hand',
      'Socrates pointing to the realm of ideas',
      'Thoughtful Plato at the foot of the bed'
    ],
    tags: ['Death of Socrates', 'David', 'Socrates', 'Neoclassicism', 'Hemlock']
  },
  mona_lisa: {
    title: 'Mona Lisa',
    artist: 'Leonardo da Vinci',
    year: '1503',
    movement: 'High Renaissance',
    medium: 'Oil on poplar panel',
    museum: 'Louvre, Paris',
    artistBio:
      'Italian Renaissance polymath—painter, sculptor, engineer, and anatomist—who fused beauty with scientific observation.',
    paragraphs: [
      'The "Mona Lisa" is the world’s most famous portrait, worked on by Leonardo for years and kept beside him until the end of his life.',
      'The secret of her timeless smile lies in his "sfumato" (smoky) technique—imperceptible transitions between shadow and light that make her expression subtly shift depending on the viewer’s angle.',
      'Behind her, winding rivers and misty mountains seem to breathe in harmony with her serene poise.'
    ],
    cropTitles: [
      'Enigmatic sfumato smile',
      'Hands resting gently together',
      'Misty landscape background'
    ],
    tags: ['Mona Lisa', 'Da Vinci', 'Renaissance', 'Louvre', 'Smile']
  },
  sunflowers: {
    title: 'Sunflowers',
    artist: 'Vincent van Gogh',
    year: '1888',
    movement: 'Post-Impressionism',
    medium: 'Oil on canvas',
    museum: 'National Gallery, London',
    artistBio:
      'Master of passionate color and sculpted impasto who saw sunflowers as emblems of friendship and gratitude.',
    paragraphs: [
      'Van Gogh painted this radiant sunflower series in Arles to decorate the guest room for his friend Paul Gauguin.',
      'Using almost exclusively three shades of yellow, he captured the blossoms’ full life cycle—from vibrant bloom to gradual wilting—in thick impasto strokes.',
      'For Van Gogh, sunflowers symbolized gratitude, light, and hope amidst life’s hardships.'
    ],
    cropTitles: [
      'Golden petals and impasto texture',
      'Famous "Vincent" signature on the vase',
      'Blossoms beginning to wilt'
    ],
    tags: ['Sunflowers', 'Van Gogh', 'Post-Impressionism', 'Yellow']
  },
  the_scream: {
    title: 'The Scream',
    artist: 'Edvard Munch',
    year: '1893',
    movement: 'Expressionism',
    medium: 'Oil, tempera, and pastel on cardboard',
    museum: 'National Museum, Oslo',
    artistBio:
      'Norwegian Expressionist pioneer who brought the deepest anxieties and inner emotions of modern humanity onto canvas.',
    paragraphs: [
      '"The Scream" reflects a real sunset walk Munch experienced in Oslo, when the sky suddenly turned blood-red and he felt an endless scream passing through nature.',
      'The undulating lines of the sky and fjord contrast sharply with the rigid diagonal bridge, amplifying the isolation and dread of the central figure.',
      'It has become one of the most enduring icons of human emotion in twentieth-century art.'
    ],
    cropTitles: [
      'Anxious face with hands over ears',
      'Blood-red sky and orange waves',
      'Two calm figures at the end of the bridge'
    ],
    tags: ['The Scream', 'Munch', 'Expressionism', 'Norway']
  },
  the_kiss: {
    title: 'The Kiss',
    artist: 'Gustav Klimt',
    year: '1908',
    movement: 'Art Nouveau / Vienna Secession',
    medium: 'Oil and gold leaf on canvas',
    museum: 'Belvedere, Vienna',
    artistBio:
      'Leading master of early twentieth-century Vienna whose Golden Phase blended Byzantine gold leaf with ornamental symbolism.',
    paragraphs: [
      '"The Kiss" marks the pinnacle of Gustav Klimt’s Golden Period, enshrining love and intimacy in a radiant halo of gold leaf and floral patterns.',
      'The man’s robe features angular black-and-white rectangles while the woman’s gown is adorned with soft colorful circles, uniting at the edge of a flower-strewn meadow.',
      'Real sheets of thin gold leaf applied directly to the canvas impart a living, jewel-like brilliance.'
    ],
    cropTitles: [
      'Gilded glow and embracing faces',
      'Circular motifs on the woman’s gown',
      'Flowery meadow at the cliff edge'
    ],
    tags: ['The Kiss', 'Klimt', 'Gold Leaf', 'Vienna', 'Art Nouveau']
  },
  birth_of_venus: {
    title: 'The Birth of Venus',
    artist: 'Sandro Botticelli',
    year: '1485',
    movement: 'Early Renaissance',
    medium: 'Tempera on canvas',
    museum: 'Uffizi Gallery, Florence',
    artistBio:
      'One of the most poetic Florentine Renaissance painters, bringing classical myths to life with flowing, lyrical lines.',
    paragraphs: [
      'In "The Birth of Venus," Botticelli depicts the Greek myth of the goddess of beauty emerging from sea foam and gliding ashore on a giant scallop shell.',
      'On the left, Zephyr and Aura blow gentle spring breezes scattered with roses to guide her, while on the right an Hora rushes forward with a floral-embroidered cloak.',
      'The sweeping curves of golden hair and poetic grace turned this canvas into an eternal emblem of Renaissance beauty.'
    ],
    cropTitles: [
      'Serene Venus and flowing golden hair',
      'Zephyr and Aura scattering roses',
      'Floral cloak of the Hora of Spring'
    ],
    tags: ['Birth of Venus', 'Botticelli', 'Renaissance', 'Florence']
  },
  night_watch: {
    title: 'The Night Watch',
    artist: 'Rembrandt van Rijn',
    year: '1642',
    movement: 'Dutch Baroque',
    medium: 'Oil on canvas',
    museum: 'Rijksmuseum, Amsterdam',
    artistBio:
      'Greatest painter of the Dutch Golden Age, famed for unmatched chiaroscuro and deep psychological insight.',
    paragraphs: [
      '"The Night Watch" (officially the Militia Company of Captain Frans Banninck Cocq) is Rembrandt’s most famous canvas, revolutionizing group portraiture through its monumental scale and vibrant motion.',
      'Breaking from the convention of stiff, static rows, Rembrandt captured a bustling moment of guardsmen assembling amid golden light and deep velvety shadows.',
      'Spotlighted against the crowd, the young girl in gold and the shadow of the captain’s hand across his lieutenant’s coat pull the viewer’s eye across the entire composition.'
    ],
    cropTitles: [
      'Captain Banninck Cocq and Lieutenant van Ruytenburch',
      'Girl in golden dress in the spotlight',
      'Drummer at the right edge'
    ],
    tags: ['Night Watch', 'Rembrandt', 'Baroque', 'Amsterdam', 'Rijksmuseum']
  },
  liberty_leading_people: {
    title: 'Liberty Leading the People',
    artist: 'Eugène Delacroix',
    year: '1830',
    movement: 'Romanticism',
    medium: 'Oil on canvas',
    museum: 'Louvre, Paris',
    artistBio:
      'Champion of French Romanticism who elevated passionate color and expressive brushwork above rigid Neoclassical lines.',
    paragraphs: [
      'Eugène Delacroix painted this epic tribute in response to the July Revolution of 1830 in Paris. Holding the French tricolor in one hand and a bayoneted musket in the other, the allegorical figure of Liberty surges forward over the barricades.',
      'Its sturdy pyramidal structure, vivid red-white-and-blue accents emerging through gunpowder smoke, and citizens from every walk of life make it Europe’s most enduring symbol of liberty.'
    ],
    cropTitles: [
      'Figure of Liberty with the tricolor flag',
      'Young revolutionary with twin pistols',
      'Comrades advancing through the smoke'
    ],
    tags: ['Liberty Leading the People', 'Delacroix', 'Romanticism', 'Louvre', 'Paris']
  },
  water_lilies: {
    title: 'Water Lilies',
    artist: 'Claude Monet',
    year: '1906',
    movement: 'Impressionism',
    medium: 'Oil on canvas',
    museum: 'Musée de l’Orangerie, Paris',
    artistBio:
      'Founder of Impressionism who spent his life painting outdoors to capture fleeting moments of sunlight and water reflections.',
    paragraphs: [
      'Claude Monet devoted the final three decades of his life to painting the water-lily pond in his private garden at Giverny, producing roughly 250 canvases in the series.',
      'In these late works, the horizon vanishes completely and the water’s surface becomes a living mirror blending clouds, weeping willow branches, and floating blossoms in subtle blues, violets, and greens.'
    ],
    cropTitles: [
      'Floating blossoms on the pond surface',
      'Reflections of sky and drifting clouds',
      'Impressionist brushwork texture'
    ],
    tags: ['Water Lilies', 'Claude Monet', 'Monet', 'Impressionism', 'Giverny']
  },
  last_supper: {
    title: 'The Last Supper',
    artist: 'Leonardo da Vinci',
    year: '1498',
    movement: 'High Renaissance',
    medium: 'Tempera and oil on gesso',
    museum: 'Santa Maria delle Grazie, Milan',
    artistBio:
      'Italian Renaissance polymath—painter, sculptor, engineer, and anatomist—who fused beauty with scientific observation.',
    paragraphs: [
      'Painted on the refectory wall of Santa Maria delle Grazie in Milan, "The Last Supper" captures the dramatic instant after Jesus announces that one of his twelve disciples will betray him.',
      'Leonardo anchored every architectural perspective line to a vanishing point directly behind Christ’s head, arranging the apostles into four expressive groups of three.'
    ],
    cropTitles: [
      'Calm focal center at the table',
      'Shock and discussion on the left',
      'Expressive gestures on the right'
    ],
    tags: ['Last Supper', 'Da Vinci', 'Leonardo', 'Renaissance', 'Milan']
  },
  impression_sunrise: {
    title: 'Impression, Sunrise',
    artist: 'Claude Monet',
    year: '1872',
    movement: 'Impressionism',
    medium: 'Oil on canvas',
    museum: 'Musée Marmottan Monet, Paris',
    artistBio:
      'Founder of Impressionism who spent his life painting outdoors to capture fleeting moments of sunlight and water reflections.',
    paragraphs: [
      'Depicting the harbor of Le Havre shrouded in autumn morning mist, this painting debuted at the first independent artists’ exhibition of 1874 and famously gave the Impressionist movement its name.',
      'A glowing orange sun glides across violet-blue water in rapid brushstrokes while piers, smokestacks, and ship masts fade like silhouettes in the fog.'
    ],
    cropTitles: [
      'Glowing orange sun and water reflection',
      'Rowboats in the morning mist',
      'Ship masts along the harbor horizon'
    ],
    tags: ['Impression Sunrise', 'Claude Monet', 'Monet', 'Impressionism']
  },
  primavera: {
    title: 'Primavera (Spring)',
    artist: 'Sandro Botticelli',
    year: '1482',
    movement: 'Early Renaissance',
    medium: 'Tempera on wood panel',
    museum: 'Uffizi Gallery, Florence',
    artistBio:
      'One of the most poetic Florentine Renaissance painters, bringing classical myths to life with flowing, lyrical lines.',
    paragraphs: [
      '"Primavera" unfolds an enchanting mythological allegory inside an evergreen orange grove where Venus stands at center while the Three Graces dance gracefully to the left.',
      'Across the foreground meadow, Botticelli rendered over 500 plant species and nearly 200 distinct varieties of blossoms with astonishing botanical accuracy.'
    ],
    cropTitles: [
      'Venus at the center of the orange grove',
      'Dance of the Three Graces',
      'Flora in her flower-strewn gown'
    ],
    tags: ['Primavera', 'Spring', 'Botticelli', 'Renaissance', 'Uffizi']
  },
  descent_from_cross: {
    title: 'The Descent from the Cross',
    artist: 'Peter Paul Rubens',
    year: '1614',
    movement: 'Flemish Baroque',
    medium: 'Oil on wood panel',
    museum: 'Cathedral of Our Lady, Antwerp',
    artistBio:
      'Leading Flemish Baroque master famed for dynamic diagonal compositions, warm palettes, and theatrical grandeur.',
    paragraphs: [
      'Rubens painted this monumental triptych centerpiece for Antwerp Cathedral after returning from Italy. The luminous white shroud against a dark sky anchors both the emotional and geometric core of the scene.',
      'Sweeping along a powerful diagonal, the figures collaborate to lower the body, conveying physical weight, tender sorrow, and Baroque drama.'
    ],
    cropTitles: [
      'Luminous white shroud at center',
      'Scarlet robe of Saint John',
      'Grief of Mary and Magdalene'
    ],
    tags: ['Descent from the Cross', 'Rubens', 'Baroque', 'Antwerp']
  },
  the_gleaners: {
    title: 'The Gleaners',
    artist: 'Jean-François Millet',
    year: '1857',
    movement: 'Realism / Barbizon School',
    medium: 'Oil on canvas',
    museum: 'Musée d’Orsay, Paris',
    artistBio:
      'Great French Realist and Barbizon painter who portrayed peasant labor with quiet dignity and epic gravity.',
    paragraphs: [
      'Millet depicts three peasant women bending low to gather stray stalks of grain left behind after the harvest, while golden haystacks of wealthy landowners rise in the sunlit distance.',
      'The rhythmic harmony of their stooping postures transforms humble rural toil into an enduring monument to human dignity.'
    ],
    cropTitles: [
      'Rhythmic hands gathering stray wheat',
      'Golden harvest stacks on the horizon',
      'Gleaner in blue headscarf'
    ],
    tags: ['The Gleaners', 'Millet', 'Realism', 'Barbizon', 'Orsay']
  },
  burial_at_ornans: {
    title: 'A Burial at Ornans',
    artist: 'Gustave Courbet',
    year: '1850',
    movement: 'Realism',
    medium: 'Oil on canvas',
    museum: 'Musée d’Orsay, Paris',
    artistBio:
      'Bold pioneer of French Realism who rejected academic ideals to paint ordinary people and real life unvarnished.',
    paragraphs: [
      'Courbet shocked the Paris Salon by painting an ordinary provincial funeral in his hometown of Ornans on a monumental scale previously reserved for kings and gods.',
      'Portraying actual villagers in plain black-and-white attire beneath rugged limestone cliffs, he declared that everyday life deserves historical grandeur.'
    ],
    cropTitles: [
      'Villagers of Ornans in mourning',
      'Clergy at the graveside service',
      'Limestone cliffs of Ornans behind'
    ],
    tags: ['Burial at Ornans', 'Courbet', 'Realism', 'Orsay']
  },
  persistence_of_memory: {
    title: 'The Persistence of Memory',
    artist: 'Salvador Dalí',
    year: '1931',
    movement: 'Surrealism',
    medium: 'Oil on canvas',
    museum: 'MoMA, New York',
    artistBio:
      'Iconic Spanish Surrealist who rendered dreams, the unconscious, and the relativity of time with razor-sharp precision.',
    paragraphs: [
      '"The Persistence of Memory" is Salvador Dalí’s most celebrated masterpiece and an unmistakable emblem of Surrealism. Painted at age 27 on a surprisingly intimate canvas, it merges the coastal cliffs of his native Catalonia with a silent dreamscape.',
      'Soft, melting pocket watches draped over a dead olive branch, a rectangular plinth, and a slumbering central figure challenge the rigidity of mechanical time—as if within dreams and the unconscious, time bends and dissolves.',
      'In the lower-left corner, a closed orange watch swarms with ants, Dalí’s recurring motif symbolizing decay and the impermanence of material objects.'
    ],
    cropTitles: [
      'Melting yellow watch on the plinth',
      'Pocket watch draped over olive branch',
      'Ants swarming on the orange watch'
    ],
    tags: ['Persistence of Memory', 'Salvador Dali', 'Dali', 'Surrealism', 'Melting Clocks', 'MoMA']
  },
  son_of_man: {
    title: 'The Son of Man',
    artist: 'René Magritte',
    year: '1964',
    movement: 'Surrealism',
    medium: 'Oil on canvas',
    museum: 'Private Collection',
    artistBio:
      'Belgian Surrealist known for calm philosophical paradoxes that question perception, language, and hidden reality.',
    paragraphs: [
      '"The Son of Man" is René Magritte’s iconic symbolic self-portrait showing a man in a neat overcoat, red tie, and bowler hat standing before a low sea wall under a cloudy sky.',
      'A crisp green apple hovers mid-air, concealing most of his face while one eye peeks slyly over the edge of the fruit—provoking immediate curiosity and mystery.',
      'As Magritte explained: "Everything we see hides another thing; we always want to see what is hidden by what we see, and that conflict between the visible that is hidden and the visible that is present fascinates the mind."'
    ],
    cropTitles: [
      'Hovering green apple and peeking eye',
      'Bowler hat and sunlit clouds',
      'Low stone wall and calm horizon'
    ],
    tags: ['Son of Man', 'Rene Magritte', 'Magritte', 'Surrealism', 'Green Apple']
  },
  treachery_of_images: {
    title: 'The Treachery of Images (This Is Not a Pipe)',
    artist: 'René Magritte',
    year: '1929',
    movement: 'Surrealism',
    medium: 'Oil on canvas',
    museum: 'LACMA, Los Angeles',
    artistBio:
      'Belgian Surrealist who fused words and pictures to challenge the boundary between artistic representation and reality.',
    paragraphs: [
      'In "The Treachery of Images," Magritte painted a meticulous, textbook-clear wooden pipe and inscribed neat French cursive directly beneath it: "Ceci n’est pas une pipe"—"This is not a pipe."',
      'His answer to puzzled viewers was disarmingly simple: "Of course it is not a pipe—it is only a painting of a pipe! If I had written under it that it was a pipe, I would have been lying, because you cannot stuff it with tobacco!"',
      'This landmark work helped lay the foundations of twentieth-century conceptual art and semiotics, reminding us that images and words signify reality without being the objects themselves.'
    ],
    cropTitles: [
      'Wood grain and bowl of the pipe',
      'Famous caption "This is not a pipe"',
      'Curved mouthpiece and stem'
    ],
    tags: ['Treachery of Images', 'This Is Not a Pipe', 'Magritte', 'Surrealism', 'LACMA']
  },
  golconda: {
    title: 'Golconda',
    artist: 'René Magritte',
    year: '1953',
    movement: 'Surrealism',
    medium: 'Oil on canvas',
    museum: 'The Menil Collection, Houston',
    artistBio:
      'Belgian Surrealist who placed ordinary bowler-hatted citizens into poetic, mysterious visual enigmas.',
    paragraphs: [
      'In "Golconda," dozens of identical men in dark overcoats and bowler hats float in a crisp diagonal lattice above red-roofed brick houses and a pale blue sky—appearing simultaneously to rain down, ascend, or hover motionless.',
      'Magritte himself lived a quiet suburban life in Belgium wearing formal attire, transforming the anonymity of middle-class conformity into a poetic meditation on modern individuality.',
      'The title evokes the legendary Indian diamond city of Golconda—a metaphor for discovering uncanny wonder hidden inside the most ordinary everyday scenes.'
    ],
    cropTitles: [
      'Suspended men in the blue sky',
      'Red gables and suburban facades',
      'Near and distant scale of figures'
    ],
    tags: ['Golconda', 'Rene Magritte', 'Magritte', 'Surrealism', 'Bowler Hat']
  },
  elephant_celebes: {
    title: 'The Elephant Celebes',
    artist: 'Max Ernst',
    year: '1921',
    movement: 'Surrealism / Dada',
    medium: 'Oil on canvas',
    museum: 'Tate Modern, London',
    artistBio:
      'German pioneer of Dada and Surrealism whose collages, frottage, and mechanical dreamscapes expanded twentieth-century painting.',
    paragraphs: [
      '"The Elephant Celebes" is one of the earliest landmarks bridging Dada and Surrealism, painted by Max Ernst three years before André Breton’s official Surrealist Manifesto.',
      'Inspired by an anthropological photograph of a Sudanese clay grain bin, Ernst turned the cylindrical silo into an iron mechanical beast with a hose-like trunk, bull horns, and a surrealist crest against a smoky sky.',
      'In the bottom right corner, a headless classical mannequin wearing a red surgical glove gestures toward the apparition—blending wartime machine trauma with dreamlike magic.'
    ],
    cropTitles: [
      'Mechanical head and bull horns',
      'Colorful crest and smoky sky',
      'Headless mannequin and gloved hand'
    ],
    tags: ['Elephant Celebes', 'Max Ernst', 'Ernst', 'Surrealism', 'Tate Modern']
  },
  tilled_field: {
    title: 'The Tilled Field',
    artist: 'Joan Miró',
    year: '1924',
    movement: 'Surrealism',
    medium: 'Oil on canvas',
    museum: 'Solomon R. Guggenheim Museum, New York',
    artistBio:
      'Catalan-Spanish painter and sculptor celebrated for poetic biomorphic signs, playful creatures, and vibrant primary palettes.',
    paragraphs: [
      '"The Tilled Field" marks the decisive turning point in Joan Miró’s career, leaving strict realism behind to reimagine his family farm in Mont-roig del Camp, Catalonia, as a wonderland of living symbols.',
      'On the right, a giant pine tree sprouts a watchful eye and a human ear along its trunk—a poetic metaphor showing that nature sees, listens, and converses directly with the artist.',
      'Folkloric farm animals, a lizard, a horse, a snail, and fluttering flags float across warm Catalan ochre, radiating the joyful freshness of early Surrealist imagination.'
    ],
    cropTitles: [
      'Listening tree with eye and human ear',
      'Farmhouse and whimsical horse',
      'Playful creatures and fluttering flags'
    ],
    tags: ['Tilled Field', 'Joan Miro', 'Miro', 'Surrealism', 'Guggenheim']
  },
  inn_dawn_horse: {
    title: 'Self-Portrait (Inn of the Dawn Horse)',
    artist: 'Leonora Carrington',
    year: '1938',
    movement: 'Surrealism',
    medium: 'Oil on canvas',
    museum: 'The Metropolitan Museum of Art, New York',
    artistBio:
      'British-Mexican Surrealist painter and writer who wove mythology, alchemy, and animal symbolism through a fierce feminist lens.',
    paragraphs: [
      'Leonora Carrington painted this breakthrough self-portrait at twenty, immediately establishing herself as a major voice in the Paris Surrealist circle.',
      'Perched in an upholstered blue armchair with flowing hair and a resolute gaze, she reaches toward a lactating hyena—an emblem of nocturnal wit and rebellion against her strict aristocratic upbringing.',
      'Behind her floats a wooden rocking horse while through the curtained window a real white horse gallops freely across a moonlit forest, symbolizing creative freedom and spiritual escape.'
    ],
    cropTitles: [
      'Carrington seated in the blue chair',
      'Wild white horse beyond the window',
      'Symbolic hyena on the tiled floor'
    ],
    tags: ['Inn of the Dawn Horse', 'Self-Portrait', 'Leonora Carrington', 'Surrealism', 'Met Museum']
  },
  composition_viii: {
    title: 'Composition 8',
    artist: 'Wassily Kandinsky',
    year: '1923',
    movement: 'Modern Art / Geometric Abstraction',
    medium: 'Oil on canvas',
    museum: 'Solomon R. Guggenheim Museum, New York',
    artistBio:
      'Pioneer of twentieth-century abstract painting who composed colors and geometric shapes like musical notes in a symphony.',
    paragraphs: [
      '"Composition 8" is the crowning milestone of Wassily Kandinsky’s Bauhaus era and a cornerstone of Modern Art. All recognizable objects from the external world vanish, leaving pure dialogue between circles, lines, angles, and color.',
      'In the upper left, a large black-and-violet circle ringed with crimson anchors the canvas with cosmic gravity, balanced by sharp triangles, checkerboard grids, and rhythmic arcs.',
      'Kandinsky conceived the canvas like a musical symphony where intersecting diagonals and warm-cool contrasts echo the inner vibrations of the soul.'
    ],
    cropTitles: [
      'Cosmic violet circle with crimson halo',
      'Central triangle and rhythmic arcs',
      'Intersecting lines and checkerboard grid'
    ],
    tags: ['Composition 8', 'Kandinsky', 'Modern Art', 'Geometric Abstraction', 'Bauhaus', 'Guggenheim']
  },
  composition_mondrian: {
    title: 'Composition II in Red, Blue, and Yellow',
    artist: 'Piet Mondrian',
    year: '1930',
    movement: 'Modern Art / Neoplasticism (De Stijl)',
    medium: 'Oil on canvas',
    museum: 'Kunsthaus Zürich',
    artistBio:
      'Founder of Neoplasticism and Modern abstract pioneer who pursued universal harmony through pure straight lines and primary colors.',
    paragraphs: [
      '"Composition II in Red, Blue, and Yellow" is among the purest icons of De Stijl and twentieth-century Modern Art. Piet Mondrian stripped away ornament and naturalism to build a universal visual language.',
      'A bold red square in the upper right balances a smaller blue square at lower left, crisp white rectangles, and a sliver of yellow in the corner, all locked into asymmetric equilibrium by thick black verticals and horizontals.',
      'This austere geometry became a foundational blueprint for modern graphic design, typography, and architecture.'
    ],
    cropTitles: [
      'Expansive plane of pure red',
      'Blue square and "P M 30" signature',
      'Black grid intersection and yellow corner'
    ],
    tags: ['Composition', 'Mondrian', 'Piet Mondrian', 'Modern Art', 'Neoplasticism', 'De Stijl']
  },
  the_dance_matisse: {
    title: 'Dance (II)',
    artist: 'Henri Matisse',
    year: '1910',
    movement: 'Fauvism / Modern Art',
    medium: 'Oil on canvas',
    museum: 'Hermitage Museum, St. Petersburg',
    artistBio:
      'Leader of Fauvism and Modern master of color who elevated pure chroma and fluid line to unmatched expressive heights.',
    paragraphs: [
      'Commissioned by Russian collector Sergei Shchukin for his Moscow staircase, "Dance" stands as a foundational monument of Modern Art: five vermilion figures join hands in a whirling ring.',
      'Matisse distilled the entire scene into just three potent colors—deep cobalt sky, emerald green hillside, and fiery terracotta red—radiating primal energy and joy.',
      'At the bottom left, two dancers’ hands slip momentarily apart as the lead figure lunges forward, subtly drawing the viewer’s eye into the painting’s ceaseless circular motion.'
    ],
    cropTitles: [
      'Linked hands against the deep blue sky',
      'Emerald hillside and whirling figures',
      'Forward surge of the leftmost dancer'
    ],
    tags: ['Dance', 'Henri Matisse', 'Matisse', 'Fauvism', 'Modern Art', 'Hermitage']
  },
  portrait_of_picasso_gris: {
    title: 'Portrait of Pablo Picasso',
    artist: 'Juan Gris',
    year: '1912',
    movement: 'Analytical Cubism / Modern Art',
    medium: 'Oil on canvas',
    museum: 'Art Institute of Chicago',
    artistBio:
      'Leading Spanish Cubist who brought crystalline geometric order and luminous clarity to Parisian Modern painting.',
    paragraphs: [
      '"Portrait of Pablo Picasso" is one of the clearest, most rigorously structured masterworks of Analytical Cubism, inscribed at the bottom with the dedication "Hommage à Pablo Picasso."',
      'Breaking from monochrome brown Cubism, Gris fractures Picasso’s face, wide-lapel jacket, and paint palette across a diagonal grid of luminous blue, silver, and ochre facets seen from multiple angles at once.',
      'The canvas reveals how Cubism shattered Renaissance single-point perspective to reshape twentieth-century aesthetics.'
    ],
    cropTitles: [
      'Faceted portrait of Pablo Picasso',
      'Painter’s palette with primary dabs',
      'Coat buttons and geometric planes'
    ],
    tags: ['Portrait of Picasso', 'Juan Gris', 'Pablo Picasso', 'Cubism', 'Modern Art']
  },
  senecio_klee: {
    title: 'Senecio (Head of a Man)',
    artist: 'Paul Klee',
    year: '1922',
    movement: 'Modern Art / Expressionism & Bauhaus',
    medium: 'Oil on gauze mounted on wood',
    museum: 'Kunstmuseum Basel',
    artistBio:
      'Inventive Bauhaus master who blended dreams, musical rhythm, and childlike geometry into poetic Modern paintings.',
    paragraphs: [
      'Painted in 1922 during Paul Klee’s Bauhaus years, "Senecio" reduces a human face into a circular mask divided into warm rectangles and squares of orange, yellow, crimson, and rose.',
      'Asymmetric red eyes, a curving green eyebrow, and a white triangle on the cheek evoke gentle humor, childlike clarity, and musical cadence, poised between portraiture and pure abstraction.',
      'The underlying weave of chalk-primed gauze adds an earthy, handcrafted warmth to Klee’s modern geometric grid.'
    ],
    cropTitles: [
      'Asymmetric eyes and green eyebrow',
      'Colored squares of neck and shoulders',
      'Orange gauze texture and KLEE signature'
    ],
    tags: ['Senecio', 'Paul Klee', 'Modern Art', 'Bauhaus', 'Abstraction', 'Basel']
  },
  mont_sainte_victoire: {
    title: 'Mont Sainte-Victoire',
    artist: 'Paul Cézanne',
    year: '1904',
    movement: 'Post-Impressionism / Pioneer of Modern Art',
    medium: 'Oil on canvas',
    museum: 'Philadelphia Museum of Art',
    artistBio:
      '"Father of Modern Art" who broke nature down into structural color planes, paving the direct path to Cubism.',
    paragraphs: [
      'In his final years, Paul Cézanne painted Mont Sainte-Victoire near his native Aix-en-Provence dozens of times. In this late version, mountain, valley, and sky dissolve into interlocking rectangular facets of green, blue, and ochre.',
      'Cézanne sought not photographic imitation, but an architectural harmony across the flat canvas—his directional brushstrokes weave earth and sky into a single unified tapestry.',
      'This revolutionary treatment of form and space directly guided Pablo Picasso and Georges Braque toward the birth of Cubism and Modern Art.'
    ],
    cropTitles: [
      'Rocky peak of Sainte-Victoire and sky',
      'Block-like mosaic of houses and trees',
      'Constructive green and ochre brushstrokes'
    ],
    tags: ['Mont Sainte-Victoire', 'Paul Cezanne', 'Cezanne', 'Modern Art', 'Post-Impressionism']
  }
};

export function localizeArtwork(artwork: Artwork, lang: AppLanguage): Artwork {
  if (lang === 'fa') return artwork;
  const en = ARTWORKS_EN[artwork.id];
  if (!en) return artwork;
  return {
    ...artwork,
    title: en.title,
    artist: en.artist,
    year: en.year,
    movement: en.movement,
    medium: en.medium,
    museum: en.museum,
    artistBio: en.artistBio,
    paragraphs: en.paragraphs,
    crops: [
      { ...artwork.crops[0], title: en.cropTitles[0] },
      { ...artwork.crops[1], title: en.cropTitles[1] },
      { ...artwork.crops[2], title: en.cropTitles[2] }
    ],
    tags: en.tags
  };
}
