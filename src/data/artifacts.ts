export type Artifact = {
  id: string
  src: string
  alt: string
  title: string
  date: string
  caption: string
  source: string
  creator: string
  license: string
  licenseUrl: string
  status: string
}

const commons = (name: string) => `https://commons.wikimedia.org/wiki/File:${name}`
const pd = 'https://creativecommons.org/publicdomain/mark/1.0/'
const bysa = 'https://creativecommons.org/licenses/by-sa/3.0/'

export const artifacts: Artifact[] = [
  {id:'portrait',src:'/images/portraits/rizal-1890s.jpg',alt:'Archival portrait of José Rizal in a dark coat',title:'José Rizal, portrait',date:'c. 1890s',caption:'An archival portrait of Rizal. The photographer is unidentified.',source:commons('Jose_Rizal_full.jpg'),creator:'Unknown photographer',license:'Public domain',licenseUrl:pd,status:'Identity and license checked on Commons; original photographic provenance remains limited.'},
  {id:'noli-cover',src:'/images/novels/noli-cover-1887.jpg',alt:'Historic illustrated cover of Noli Me Tangere',title:'Noli Me Tangere cover',date:'c. 1887',caption:'A scan identified by Commons as the historic cover of Rizal’s first novel.',source:commons('Noli_Me_Tangere.jpg'),creator:'José Rizal; scan creator unidentified',license:'Public domain',licenseUrl:pd,status:'Commons identifies this as a cover scan; original scan source is not specified.'},
  {id:'calamba-house',src:'/images/childhood/calamba-house-modern.webp',alt:'Modern photograph of a historic house near the Rizal Shrine in Calamba',title:'House near the Rizal Shrine',date:'Photographed 2014',caption:'A modern photograph of an ancestral house in front of the Rizal Shrine. It is not presented as Rizal’s original home.',source:commons('Ancestral_House%2C_Calamba.jpg'),creator:'Elmer B. Domingo',license:'CC BY-SA 3.0',licenseUrl:bysa,status:'Modern photograph; resized by Wikimedia and converted to WebP for web display.'},
  {id:'illustrados',src:'/images/travels/filipino-ilustrados.jpg',alt:'Historical composite of José Rizal, Marcelo H. del Pilar, and Mariano Ponce',title:'Filipino reformists',date:'Late nineteenth century portraits',caption:'A historical composite depicting Rizal, Marcelo H. del Pilar, and Mariano Ponce. It is a composite, not a group photograph.',source:commons('Filipino_Ilustrados_Jose_Rizal_Marcelo_del_Pilar_Mariano_Ponce.jpg'),creator:'Original photographers and composite creator unidentified',license:'Public domain',licenseUrl:pd,status:'Subjects identified on Commons; original source chain is incomplete.'},
  {id:'family-tree',src:'/images/childhood/rizal-family-tree.jpg',alt:'Historical reproduction of a family tree attributed to José Rizal',title:'Rizal family tree',date:'Reproduced 1913',caption:'A family tree attributed to Rizal and reproduced in Austin Craig’s 1913 biography. Original document location requires review.',source:commons('Family_tree_made_by_Jose_Rizal.jpg'),creator:'Attributed to José Rizal; reproduced by Austin Craig',license:'Public domain',licenseUrl:pd,status:'Attribution comes from the 1913 reproduction; original artifact not independently inspected.'},
  {id:'fili-manuscript',src:'/images/manuscripts/fili-first-page.jpg',alt:'Reproduction labeled as the first manuscript page of El Filibusterismo',title:'El Filibusterismo manuscript page',date:'Attributed to c. 1891',caption:'Commons labels this as the opening manuscript page. Its file page lacks original source information; treat the attribution as provisional.',source:commons('First_page_of_El_filibusterismo_manuscript.jpg'),creator:'Attributed to José Rizal; scan provenance unknown',license:'Public domain',licenseUrl:pd,status:'Provisional identification: Commons explicitly flags missing source information.'},
  {id:'ultimo-stanza',src:'/images/manuscripts/ultimo-stanza-one.jpg',alt:'Printed reproduction of the first stanza of Mi Último Adiós',title:'Mi Último Adiós, first stanza',date:'Poem written 1896; reproduction undated',caption:'A reproduction of the poem’s first stanza sourced by Commons to Project Gutenberg. This is not identified as Rizal’s original manuscript.',source:commons('Mi_Ultimo_Adios_stanza_1.jpg'),creator:'Text by José Rizal; reproduction maker unidentified',license:'Public domain',licenseUrl:pd,status:'Text attribution checked; physical manuscript status not claimed.'},
  {id:'dapitan-shrine',src:'/images/dapitan/dapitan-shrine-modern.webp',alt:'Modern photograph of the Rizal Shrine in Dapitan',title:'Rizal Shrine, Dapitan',date:'Photographed 2012',caption:'A modern photograph of the Dapitan heritage site, not a nineteenth century view.',source:commons('Jose_Rizal_Shrine%2C_Dapitan%2C_Zamboanga_del_Norte.JPG'),creator:'Ric Canizares',license:'CC BY-SA 3.0',licenseUrl:bysa,status:'Modern photograph; resized by Wikimedia and converted to WebP for web display.'},
  {id:'monument',src:'/images/legacy/rizal-monument-modern.webp',alt:'Modern photograph of the Rizal Monument at Luneta',title:'Rizal Monument, Luneta',date:'Photographed 2011',caption:'A present-day view of the memorial in Manila.',source:commons('Rizal_Monument_in_Luneta.JPG'),creator:'Danilo O. Victoriano Jr.',license:'CC BY-SA 3.0',licenseUrl:bysa,status:'Modern photograph; resized by Wikimedia and converted to WebP for web display.'},
]

export const artifactById = Object.fromEntries(artifacts.map(a => [a.id, a])) as Record<string, Artifact>
