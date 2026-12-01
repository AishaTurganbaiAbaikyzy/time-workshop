/*
 * Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
 * Student IDs: [to be completed by the group]
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
const sources = {
    journey: ['University of California, Berkeley', 'https://orias.berkeley.edu/resources-teachers/travels-ibn-battuta/journey'],
    printing: ['Library of Congress', 'https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html'],
    khanate: ['History of Kazakhstan', 'https://e-history.kz/media/scorm/220/152/text/text.htm'],
    bastille: ['Presidency of France', 'https://www.elysee.fr/en/french-presidency/bastille-day-14-july'],
    rights: ['Légifrance', 'https://www.legifrance.gouv.fr/Droit-francais/Constitution/Declaration-des-Droits-de-l-Homme-et-du-Citoyen-de-1789'],
    haiti: ['Office of the Historian, US Department of State', 'https://history.state.gov/countries/haiti'],
    suffrage: ['New Zealand History', 'https://nzhistory.govt.nz/politics/womens-suffrage'],
    charter: ['United Nations', 'https://www.un.org/en/about-us/un-charter/'],
    partition: ['The National Archives, UK', 'https://www.nationalarchives.gov.uk/education/teaching-resources/partition-of-british-india/'],
    ghana: ['Library of Congress', 'https://www.loc.gov/item/2008700222/'],
    orbit: ['NASA', 'https://www.nasa.gov/history/remembering-yuri-gagarin-50-years-later/'],
    moon: ['NASA', 'https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/'],
    kz: ['Government of Kazakhstan', 'https://www.gov.kz/org/vko-zaysan/press/news/details/263900'],
    tenge: ['Kazakhstan Ministry of Foreign Affairs', 'https://www.gov.kz/org/mfa-bern/activities/11998?lang=en'],
    members: ['United Nations', 'https://www.un.org/en/about-us/growth-in-un-membership'],
    mandela: ['Nobel Foundation', 'https://www.nobelprize.org/prizes/peace/1993/mandela/facts/'],
    shokan: ['History of Kazakhstan', 'https://e-history.kz/en/prominent-figures/show/12710'],
    selected: ['Selected Works of Chokan Valikhanov', 'https://assets.ctfassets.net/owg0u79eu3xx/Jn6g6p5DMq5C6wR4tcLgC/d500bd381e516e7fae6785ab1b6c3a17/selected_works_valikhanov.pdf'],
    abai: ['Kazakhstan Ministry of Foreign Affairs', 'https://www.gov.kz/org/mfa-riga/activities/4693?lang=en'],
    genji: ['Kyoto National Museum', 'https://www.kyohaku.go.jp/eng/exhibitions/special/2026_genji/'],
    curie: ['Science History Institute', 'https://www.sciencehistory.org/education/scientific-biographies/marie-sklodowska-curie/'],
    johnson: ['NASA', 'https://www.nasa.gov/image-article/katherine-johnson-work-1962/']
  };

  function entry(kind, key, title, wiki, era, aliases, facts, meaning, references) {
    const links = references.map(id => ({ name: sources[id][0], url: sources[id][1] }));
    return { kind, key, title, wiki, era, aliases, facts, meaning,
      sourceName: links[0].name, source: links[0].url, sources: links };
  }

export const ARCHIVE = [
    entry('year', '1325', 'Ibn Battuta leaves Tangier', 'Ibn Battuta', 'Medieval world', [], [
      'A Moroccan law student named Ibn Battuta set out from Tangier on pilgrimage to Mecca.',
      'The pilgrimage became the start of decades of travel through Africa and Asia.'
    ], 'His account helps historians trace the routes, institutions and people that connected distant societies.', ['journey']),
    entry('year', '1455', 'The Gutenberg Bible in Mainz', 'Gutenberg Bible', 'Early printing', [], [
      'A Latin Bible printed with movable metal type was probably completed in Mainz late in 1455.',
      'Johannes Gutenberg’s workshop combined casting, typesetting and presswork to reproduce long texts.'
    ], 'The project demonstrated what printers in Europe could produce at scale. Movable type already had a history in East Asia.', ['printing']),
    entry('year', '1465', 'Founding of the Kazakh Khanate', 'Kazakh Khanate', 'Kazakh Khanate', ['1466'], [
      'Kerei and Janibek led followers into western Zhetysu and established a separate khanate.',
      'A later chronicle dates the beginning of their rule to 870 AH, spanning parts of 1465 and 1466.'
    ], 'Their new political centre brought steppe communities under a distinct Kazakh dynasty.', ['khanate']),
    entry('year', '1789', 'The French Revolution begins', 'French Revolution', 'Age of revolutions', [], [
      'On 14 July, Parisians stormed the Bastille, a royal fortress and prison.',
      'On 26 August, the National Assembly adopted the Declaration of the Rights of Man and of the Citizen.'
    ], 'The attack challenged royal authority. The declaration made rights and national sovereignty central to the revolutionary debate.', ['bastille','rights']),
    entry('year', '1804', 'Haiti declares independence', 'Haitian Revolution', 'Age of revolutions', [], [
      'After a revolution fought largely by formerly enslaved people, Haiti declared independence from France.',
      'International recognition followed unevenly. The United States did not recognize Haitian independence until 1862.'
    ], 'A society built on plantation slavery became an independent state in the Caribbean.', ['haiti']),
    entry('year', '1893', 'New Zealand extends the vote to women', "Women's suffrage in New Zealand", 'Voting rights', [], [
      'An electoral law gave women the right to vote in parliamentary elections in New Zealand.',
      'Organisers led by Kate Sheppard had gathered signatures in successive national petitions.'
    ], 'New Zealand became the first self-governing country to grant women the parliamentary vote.', ['suffrage']),
    entry('year', '1945', 'The United Nations is founded', 'History of the United Nations', 'Postwar world', [], [
      'Delegates signed the UN Charter in San Francisco on 26 June.',
      'The Charter entered into force on 24 October, formally bringing the United Nations into existence.'
    ], 'States created a permanent organisation for negotiating disputes, collective security and international cooperation.', ['charter']),
    entry('year', '1947', 'Independence and partition in South Asia', 'Partition of India', 'Decolonisation', [], [
      'British rule ended in August, and India and Pakistan emerged as independent dominions.',
      'The division of Punjab and Bengal displaced millions of people amid communal violence.'
    ], 'Partition redrew borders while separating families, communities and livelihoods on both sides.', ['partition']),
    entry('year', '1957', 'Ghana gains independence', 'History of Ghana', 'Decolonisation', [], [
      'Ghana gained independence from Britain on 6 March.',
      'Kwame Nkrumah, who had campaigned for independence, served as prime minister.'
    ], 'Ghana became an important example for other African independence movements.', ['ghana']),
    entry('year', '1961', 'The first human orbit of Earth', 'Vostok 1', 'Space age', [], [
      'On 12 April, Yuri Gagarin launched aboard Vostok 1 from Baikonur in what is now Kazakhstan.',
      'The Soviet spacecraft carried him around Earth once before he returned to the surface.'
    ], 'The mission demonstrated that a human could travel in orbit and return alive.', ['orbit']),
    entry('year', '1969', 'Apollo 11 lands on the Moon', 'Apollo 11', 'Space age', [], [
      'On 20 July, Neil Armstrong and Buzz Aldrin landed the lunar module Eagle on the Moon. Michael Collins remained in lunar orbit.',
      'The crew returned to Earth on 24 July with lunar samples.'
    ], 'People examined another world directly and brought material back for laboratories on Earth.', ['moon']),
    entry('year', '1991', 'Kazakhstan declares independence', 'Independence Day (Kazakhstan)', 'End of the Cold War', [], [
      'The Semipalatinsk nuclear test site closed on 29 August.',
      'On 2 October, Toktar Aubakirov became the first ethnic Kazakh to travel into space.',
      'On 16 December, Kazakhstan adopted its law on state independence.'
    ], 'Kazakhstan gained the legal authority to conduct its own domestic and foreign policy.', ['kz']),
    entry('year', '1992', 'New states join the United Nations', 'Enlargement of the United Nations', 'Post-Cold War world', [], [
      'On 2 March, Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan and Uzbekistan were among the states admitted to the United Nations.',
      'Bosnia and Herzegovina, Croatia and Slovenia joined on 22 May.'
    ], 'The UN membership list changed as former Soviet and Yugoslav republics gained international standing.', ['members']),
    entry('year', '1993', 'South Africa’s peace negotiations and Kazakhstan’s tenge', '1993', 'Post-Cold War world', [], [
      'Nelson Mandela and F. W. de Klerk shared the Nobel Peace Prize for their work toward ending apartheid and establishing democratic government.',
      'Kazakhstan introduced its national currency, the tenge, on 15 November.'
    ], 'South Africa was negotiating a new political settlement while Kazakhstan gained a tool for independent monetary policy.', ['mandela','tenge']),
    entry('year', '1994', 'South Africa elects Nelson Mandela', '1994 South African general election', 'Democratic transitions', [], [
      'South Africans of all races voted in the April general election.',
      'Nelson Mandela took office as the country’s first Black president in May.'
    ], 'Universal adult suffrage transformed who could choose the national government after apartheid.', ['mandela']),
    entry('person', 'Ibn Battuta', 'Ibn Battuta', 'Ibn Battuta', 'Medieval world', ['Ibn Batuta','Ибн Баттута'], [
      'Born in Tangier, Morocco, in 1304, Ibn Battuta began his travels with a pilgrimage in 1325.',
      'His journeys took him to places including Delhi, the Maldives and Mali. He recounted them in a travel narrative known as the Rihla.'
    ], 'His observations provide evidence of how people travelled, traded and practised religion across medieval Africa and Asia.', ['journey']),
    entry('person', 'Johannes Gutenberg', 'Johannes Gutenberg', 'Johannes Gutenberg', 'Early printing', ['Gutenberg','Гутенберг'], [
      'Gutenberg worked with movable metal type in Mainz, in present-day Germany.',
      'The large Latin Bible associated with his workshop was probably finished late in 1455.'
    ], 'The book demonstrated that European printers could use reusable type to produce many substantial volumes with consistent lettering.', ['printing']),
    entry('person', 'Murasaki Shikibu', 'Murasaki Shikibu', 'Murasaki Shikibu', 'Heian Japan', ['Murasaki'], [
      'Murasaki Shikibu was a court writer in Heian-period Japan.',
      'She wrote The Tale of Genji, a long prose narrative about relationships and life at the imperial court.'
    ], 'The tale became a central work of Japanese literature and inspired generations of artists.', ['genji']),
    entry('person', 'Kate Sheppard', 'Kate Sheppard', 'Kate Sheppard', 'Voting rights', ['Sheppard'], [
      'Sheppard helped lead the women’s suffrage campaign in New Zealand.',
      'Campaigners organised petitions in 1891, 1892 and 1893. Women gained the parliamentary vote in 1893.'
    ], 'Her organising illustrates how years of petitions and local mobilisation could change national voting law.', ['suffrage']),
    entry('person', 'Kwame Nkrumah', 'Kwame Nkrumah', 'Kwame Nkrumah', 'Decolonisation', ['Nkrumah'], [
      'Nkrumah led a campaign for independence from Britain and served as Ghana’s prime minister when independence came in 1957.',
      'He later became Ghana’s first president and promoted cooperation among African states.'
    ], 'He connected the independence of Ghana with the broader political future of Africa.', ['ghana']),
    entry('person', 'Nelson Mandela', 'Nelson Mandela', 'Nelson Mandela', 'Anti-apartheid movement', ['Mandela'], [
      'Mandela opposed apartheid in South Africa, spent 27 years in prison and was released in 1990.',
      'He shared the 1993 Nobel Peace Prize with F. W. de Klerk and became South Africa’s president in 1994.'
    ], 'Mandela helped negotiate the transition from racial minority rule to a national government elected by citizens of all races.', ['mandela']),
    entry('person', 'Katherine Johnson', 'Katherine Johnson', 'Katherine Johnson', 'Space age', ['Johnson'], [
      'Johnson was a mathematician at NASA’s Langley Research Center.',
      'She checked orbital calculations for John Glenn’s 1962 mission and worked on the trajectory for Apollo 11.'
    ], 'Her mathematics helped mission planners predict where spacecraft would travel and return.', ['johnson']),
    entry('person', 'Marie Curie', 'Marie Curie', 'Marie Curie', 'Modern science', ['Curie','Maria Skłodowska-Curie'], [
      'Curie researched radioactivity and worked with Pierre Curie on the discovery of polonium and radium.',
      'She shared the 1903 Nobel Prize in Physics and received the 1911 Nobel Prize in Chemistry.'
    ], 'Her experiments helped establish radioactivity as a subject connecting physics and chemistry.', ['curie']),
    entry('person', 'Shokan Walikhanov', 'Shokan Walikhanov', 'Shoqan Walikhanov', 'Nineteenth-century Central Asia', ['Shokan','Shoqan','Shokan Ualikhanov','Shoqan Walikhanov','Chokan Valikhanov','Шоқан','Шокан','Уәлиханов','Шоқан Уәлиханов','Шокан Уалиханов','Чокан Валиханов'], [
      'Born in 1835, Shokan Walikhanov was a Kazakh historian, ethnographer and traveller.',
      'He travelled to Kashgar and documented part of the Kyrgyz oral epic Manas.',
      'Shokan Walikhanov died of tuberculosis in April 1865, aged 29, near the Altyn-Emel mountains in present-day Kazakhstan.'
    ], 'His field notes and reports documented oral traditions, geography and daily life across Central Asia.', ['shokan','selected']),
    entry('person', 'Abai', 'Abai Qunanbaiuly', 'Abai Qunanbaiuly', 'Nineteenth-century Central Asia', ['Abay','Abai Qunanbaiuly','Abai Kunanbayev','Abay Kunanbayev','Abai Kunanbaev','Абай','Абай Құнанбайұлы'], [
      'Abai (1845–1904) was a Kazakh poet, composer and translator.',
      'His prose reflections, known as the Book of Words, examine learning, work and human conduct. He also translated works by Pushkin and Lermontov.'
    ], 'His poetry, prose and translations helped shape modern Kazakh written literature.', ['abai'])
];

export default ARCHIVE;
