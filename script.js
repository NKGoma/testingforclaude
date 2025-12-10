// NO API KEY NEEDED! All movies are built-in.

// Built-in Movie Database
const MOVIES_DATABASE = [
    // Action Movies (genre: 28)
    { id: 1, title: "The Dark Knight", year: 2008, genre: 28, rating: 9.0, overview: "Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice when the menace known as the Joker wreaks havoc on Gotham City.", keywords: ["superhero", "crime", "vigilante", "dark", "intense"], onNetflix: true },
    { id: 2, title: "Mad Max: Fury Road", year: 2015, genre: 28, rating: 8.1, overview: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners and a drifter.", keywords: ["post-apocalyptic", "desert", "chase", "intense", "survival"], onNetflix: false },
    { id: 3, title: "John Wick", year: 2014, genre: 28, rating: 7.4, overview: "An ex-hit-man comes out of retirement to track down the gangsters that killed his dog and took everything from him.", keywords: ["assassin", "revenge", "stylish", "gun-fu", "action"], onNetflix: true },
    { id: 4, title: "Die Hard", year: 1988, genre: 28, rating: 8.2, overview: "An NYPD officer tries to save his wife and several others taken hostage by German terrorists during a Christmas party at the Nakatomi Plaza in Los Angeles.", keywords: ["terrorist", "building", "christmas", "classic", "hero"], onNetflix: false },
    { id: 5, title: "The Matrix", year: 1999, genre: 28, rating: 8.7, overview: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.", keywords: ["cyberpunk", "philosophical", "action", "sci-fi", "mind-bending"], onNetflix: true },
    { id: 6, title: "Gladiator", year: 2000, genre: 28, rating: 8.5, overview: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.", keywords: ["rome", "revenge", "epic", "historical", "warrior"], onNetflix: false },
    { id: 7, title: "Terminator 2", year: 1991, genre: 28, rating: 8.5, overview: "A cyborg is sent from the future to protect a boy from an advanced killing machine.", keywords: ["cyborg", "future", "chase", "sci-fi", "classic"], onNetflix: true },
    { id: 8, title: "Mission: Impossible", year: 1996, genre: 28, rating: 7.1, overview: "An American agent, under false suspicion of disloyalty, must discover and expose the real spy without the help of his organization.", keywords: ["spy", "espionage", "heist", "thrilling", "stunts"], onNetflix: false },
    { id: 9, title: "The Bourne Identity", year: 2002, genre: 28, rating: 7.9, overview: "A man is picked up by a fishing boat with a bullet in his back and amnesia. His search for his identity takes him across Europe.", keywords: ["amnesia", "spy", "chase", "mystery", "intense"], onNetflix: true },
    { id: 10, title: "Kill Bill: Vol. 1", year: 2003, genre: 28, rating: 8.1, overview: "After awakening from a four-year coma, a former assassin wreaks vengeance on the team that betrayed her.", keywords: ["revenge", "samurai", "stylish", "violent", "martial-arts"], onNetflix: false },

    // Comedy Movies (genre: 35)
    { id: 11, title: "The Grand Budapest Hotel", year: 2014, genre: 35, rating: 8.1, overview: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years.", keywords: ["whimsical", "quirky", "stylish", "caper", "charming"], onNetflix: true },
    { id: 12, title: "Superbad", year: 2007, genre: 35, rating: 7.6, overview: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.", keywords: ["teen", "friendship", "party", "coming-of-age", "funny"], onNetflix: false },
    { id: 13, title: "The Hangover", year: 2009, genre: 35, rating: 7.7, overview: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing.", keywords: ["vegas", "party", "mystery", "buddy", "wild"], onNetflix: true },
    { id: 14, title: "Groundhog Day", year: 1993, genre: 35, rating: 8.0, overview: "A weatherman finds himself living the same day over and over again.", keywords: ["time-loop", "romantic", "philosophical", "classic", "heartwarming"], onNetflix: false },
    { id: 15, title: "Anchorman", year: 2004, genre: 35, rating: 7.2, overview: "Ron Burgundy is San Diego's top-rated newsman in the male-dominated 1970s, but that changes when an ambitious woman arrives.", keywords: ["satire", "absurd", "quotable", "silly", "70s"], onNetflix: true },
    { id: 16, title: "The Big Lebowski", year: 1998, genre: 35, rating: 8.1, overview: "Jeff 'The Dude' Lebowski is mistaken for a millionaire and seeks restitution for his ruined rug.", keywords: ["quirky", "cult", "caper", "bowling", "laid-back"], onNetflix: false },
    { id: 17, title: "Bridesmaids", year: 2011, genre: 35, rating: 6.8, overview: "Competition between the maid of honor and a bridesmaid threatens to ruin the life of an out-of-work pastry chef.", keywords: ["wedding", "friendship", "female-led", "funny", "heartfelt"], onNetflix: true },
    { id: 18, title: "Hot Fuzz", year: 2007, genre: 35, rating: 7.8, overview: "A skilled London police officer is transferred to a village where accidents frequently occur.", keywords: ["british", "action-comedy", "satire", "clever", "buddy-cop"], onNetflix: false },
    { id: 19, title: "Step Brothers", year: 2008, genre: 35, rating: 6.9, overview: "Two aimless middle-aged losers still living at home are forced to become roommates when their parents marry.", keywords: ["absurd", "silly", "family", "quotable", "ridiculous"], onNetflix: true },
    { id: 20, title: "Mean Girls", year: 2004, genre: 35, rating: 7.0, overview: "Cady Heron is a hit with The Plastics, but when she falls for Aaron Samuels, she becomes entangled in their world.", keywords: ["teen", "high-school", "satire", "quotable", "popular"], onNetflix: false },

    // Drama Movies (genre: 18)
    { id: 21, title: "The Shawshank Redemption", year: 1994, genre: 18, rating: 9.3, overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.", keywords: ["prison", "hope", "friendship", "inspiring", "timeless"], onNetflix: true },
    { id: 22, title: "Forrest Gump", year: 1994, genre: 18, rating: 8.8, overview: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.", keywords: ["inspiring", "heartwarming", "historical", "life", "touching"], onNetflix: false },
    { id: 23, title: "The Godfather", year: 1972, genre: 18, rating: 9.2, overview: "The aging patriarch of an organized crime dynasty transfers control of his empire to his reluctant son.", keywords: ["mafia", "family", "crime", "classic", "epic"], onNetflix: true },
    { id: 24, title: "Schindler's List", year: 1993, genre: 18, rating: 8.9, overview: "In German-occupied Poland, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution.", keywords: ["holocaust", "historical", "powerful", "emotional", "heroic"], onNetflix: false },
    { id: 25, title: "12 Years a Slave", year: 2013, genre: 18, rating: 8.1, overview: "In the antebellum United States, Solomon Northup, a free black man, is abducted and sold into slavery.", keywords: ["slavery", "historical", "powerful", "true-story", "emotional"], onNetflix: true },
    { id: 26, title: "Moonlight", year: 2016, genre: 18, rating: 7.4, overview: "A young African-American man grapples with his identity and sexuality while experiencing the hardships of his childhood and adulthood.", keywords: ["coming-of-age", "identity", "intimate", "beautiful", "poignant"], onNetflix: false },
    { id: 27, title: "The Green Mile", year: 1999, genre: 18, rating: 8.6, overview: "The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder who has a mysterious gift.", keywords: ["prison", "supernatural", "emotional", "moral", "touching"], onNetflix: true },
    { id: 28, title: "Good Will Hunting", year: 1997, genre: 18, rating: 8.3, overview: "Will Hunting, a janitor at MIT, has a gift for mathematics, but needs help from a psychologist to find direction in his life.", keywords: ["genius", "therapy", "friendship", "boston", "emotional"], onNetflix: false },
    { id: 29, title: "A Beautiful Mind", year: 2001, genre: 18, rating: 8.2, overview: "After John Nash, a brilliant but asocial mathematician, accepts secret work in cryptography, his life takes a turn for the worse.", keywords: ["genius", "mental-illness", "biography", "inspiring", "mathematical"], onNetflix: true },
    { id: 30, title: "The Pianist", year: 2002, genre: 18, rating: 8.5, overview: "A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto of World War II.", keywords: ["holocaust", "survival", "music", "historical", "powerful"], onNetflix: false },

    // Horror Movies (genre: 27)
    { id: 31, title: "The Shining", year: 1980, genre: 27, rating: 8.4, overview: "A family heads to an isolated hotel for the winter where a sinister presence influences the father into violence.", keywords: ["psychological", "hotel", "madness", "classic", "haunted"], onNetflix: true },
    { id: 32, title: "Get Out", year: 2017, genre: 27, rating: 7.7, overview: "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness becomes a nightmare.", keywords: ["social-commentary", "thriller", "suspenseful", "mind-bending", "modern"], onNetflix: false },
    { id: 33, title: "The Conjuring", year: 2013, genre: 27, rating: 7.5, overview: "Paranormal investigators work to help a family terrorized by a dark presence in their farmhouse.", keywords: ["haunted", "paranormal", "scary", "based-on-true", "demons"], onNetflix: true },
    { id: 34, title: "A Quiet Place", year: 2018, genre: 27, rating: 7.5, overview: "In a post-apocalyptic world, a family is forced to live in silence while hiding from monsters with ultra-sensitive hearing.", keywords: ["survival", "suspenseful", "family", "creatures", "tension"], onNetflix: false },
    { id: 35, title: "Hereditary", year: 2018, genre: 27, rating: 7.3, overview: "A grieving family is haunted by tragic and disturbing occurrences after the death of their secretive grandmother.", keywords: ["psychological", "disturbing", "family", "cult", "dark"], onNetflix: true },
    { id: 36, title: "The Exorcist", year: 1973, genre: 27, rating: 8.0, overview: "When a young girl is possessed by a demon, her mother seeks the help of two priests to save her.", keywords: ["possession", "demon", "classic", "terrifying", "religious"], onNetflix: false },
    { id: 37, title: "It", year: 2017, genre: 27, rating: 7.3, overview: "A group of bullied kids band together when a shapeshifting monster comes to town to prey on children.", keywords: ["clown", "coming-of-age", "friendship", "scary", "stephen-king"], onNetflix: true },
    { id: 38, title: "Halloween", year: 1978, genre: 27, rating: 7.7, overview: "Fifteen years after murdering his sister, Michael Myers escapes and returns to kill again.", keywords: ["slasher", "classic", "suspenseful", "mask", "killer"], onNetflix: false },
    { id: 39, title: "The Ring", year: 2002, genre: 27, rating: 7.1, overview: "A journalist must investigate a mysterious videotape which seems to cause the death of anyone one week after watching.", keywords: ["supernatural", "curse", "investigation", "eerie", "twist"], onNetflix: true },
    { id: 40, title: "Scream", year: 1996, genre: 27, rating: 7.3, overview: "A year after her mother's murder, a teenage girl is terrorized by a masked killer targeting her and her friends.", keywords: ["slasher", "meta", "suspenseful", "teen", "twist"], onNetflix: false },

    // Romance Movies (genre: 10749)
    { id: 41, title: "The Notebook", year: 2004, genre: 10749, rating: 7.8, overview: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom, but they are soon separated.", keywords: ["love", "tearjerker", "passionate", "period", "heartbreaking"], onNetflix: true },
    { id: 42, title: "Eternal Sunshine of the Spotless Mind", year: 2004, genre: 10749, rating: 8.3, overview: "When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.", keywords: ["mind-bending", "unique", "emotional", "philosophical", "bittersweet"], onNetflix: false },
    { id: 43, title: "La La Land", year: 2016, genre: 10749, rating: 8.0, overview: "A jazz pianist falls for an aspiring actress in Los Angeles, but their relationship is tested by their ambitions.", keywords: ["musical", "dreamy", "bittersweet", "artistic", "hollywood"], onNetflix: true },
    { id: 44, title: "Pride and Prejudice", year: 2005, genre: 10749, rating: 7.8, overview: "Sparks fly when spirited Elizabeth Bennet meets single, rich Mr. Darcy, but she finds him arrogant and judgmental.", keywords: ["period", "classic", "witty", "england", "jane-austen"], onNetflix: false },
    { id: 45, title: "Crazy, Stupid, Love", year: 2011, genre: 10749, rating: 7.4, overview: "A middle-aged husband's life changes dramatically when his wife asks him for a divorce.", keywords: ["ensemble", "funny", "heartfelt", "modern", "romance"], onNetflix: true },
    { id: 46, title: "Before Sunrise", year: 1995, genre: 10749, rating: 8.1, overview: "A young man and woman meet on a train in Europe, and spend one romantic evening together in Vienna.", keywords: ["dialogue", "intimate", "romantic", "european", "philosophical"], onNetflix: false },
    { id: 47, title: "500 Days of Summer", year: 2009, genre: 10749, rating: 7.7, overview: "An offbeat romantic comedy about a man who believes he's finally found the woman of his dreams, but he must rethink that belief.", keywords: ["non-linear", "bittersweet", "modern", "realistic", "quirky"], onNetflix: true },
    { id: 48, title: "Titanic", year: 1997, genre: 10749, rating: 7.8, overview: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.", keywords: ["epic", "tragic", "classic", "historical", "tearjerker"], onNetflix: false },
    { id: 49, title: "When Harry Met Sally", year: 1989, genre: 10749, rating: 7.6, overview: "Harry and Sally have known each other for years, and debate whether men and women can ever truly be friends.", keywords: ["friendship", "witty", "classic", "romantic-comedy", "new-york"], onNetflix: true },
    { id: 50, title: "About Time", year: 2013, genre: 10749, rating: 7.8, overview: "At age 21, Tim discovers he can travel in time and change what happens in his own life.", keywords: ["time-travel", "heartwarming", "family", "bittersweet", "charming"], onNetflix: false },

    // Sci-Fi Movies (genre: 878)
    { id: 51, title: "Inception", year: 2010, genre: 878, rating: 8.8, overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.", keywords: ["mind-bending", "complex", "heist", "dreams", "philosophical"], onNetflix: true },
    { id: 52, title: "Interstellar", year: 2014, genre: 878, rating: 8.6, overview: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", keywords: ["space", "time", "emotional", "epic", "complex"], onNetflix: false },
    { id: 53, title: "Blade Runner 2049", year: 2017, genre: 878, rating: 8.0, overview: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.", keywords: ["dystopian", "cyberpunk", "visually-stunning", "philosophical", "noir"], onNetflix: true },
    { id: 54, title: "The Martian", year: 2015, genre: 878, rating: 8.0, overview: "An astronaut becomes stranded on Mars and must find a way to survive while waiting for rescue.", keywords: ["survival", "optimistic", "space", "problem-solving", "humorous"], onNetflix: false },
    { id: 55, title: "Arrival", year: 2016, genre: 878, rating: 7.9, overview: "A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.", keywords: ["alien", "intellectual", "emotional", "time", "language"], onNetflix: true },
    { id: 56, title: "Ex Machina", year: 2014, genre: 878, rating: 7.7, overview: "A young programmer is selected to participate in a breakthrough experiment in synthetic intelligence by evaluating an AI.", keywords: ["artificial-intelligence", "philosophical", "thriller", "intimate", "thought-provoking"], onNetflix: false },
    { id: 57, title: "Gravity", year: 2013, genre: 878, rating: 7.7, overview: "Two astronauts work together to survive after an accident leaves them stranded in space.", keywords: ["space", "survival", "intense", "visually-stunning", "tension"], onNetflix: true },
    { id: 58, title: "District 9", year: 2009, genre: 878, rating: 7.9, overview: "Violence ensues after an extraterrestrial race is forced to live in slum-like conditions on Earth.", keywords: ["alien", "social-commentary", "action", "unique", "south-africa"], onNetflix: false },
    { id: 59, title: "Edge of Tomorrow", year: 2014, genre: 878, rating: 7.9, overview: "A soldier fighting aliens gets caught in a time loop, reliving his last day over and over.", keywords: ["time-loop", "action", "alien-invasion", "exciting", "groundhog-day"], onNetflix: true },
    { id: 60, title: "2001: A Space Odyssey", year: 1968, genre: 878, rating: 8.3, overview: "After discovering a mysterious artifact buried beneath the moon's surface, mankind embarks on a journey to find its origins.", keywords: ["philosophical", "visionary", "classic", "space", "kubrick"], onNetflix: false },

    // Thriller Movies (genre: 53)
    { id: 61, title: "Se7en", year: 1995, genre: 53, rating: 8.6, overview: "Two detectives hunt a serial killer who uses the seven deadly sins as his motives.", keywords: ["serial-killer", "dark", "detective", "psychological", "twist"], onNetflix: true },
    { id: 62, title: "Gone Girl", year: 2014, genre: 53, rating: 8.1, overview: "With his wife's disappearance having become the focus of an intense media circus, a man sees the spotlight turned on him.", keywords: ["mystery", "twist", "psychological", "marriage", "dark"], onNetflix: false },
    { id: 63, title: "Shutter Island", year: 2010, genre: 53, rating: 8.2, overview: "In 1954, a U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.", keywords: ["psychological", "mystery", "twist", "island", "mind-bending"], onNetflix: true },
    { id: 64, title: "Prisoners", year: 2013, genre: 53, rating: 8.1, overview: "When his daughter and her friend go missing, a desperate father takes matters into his own hands.", keywords: ["kidnapping", "intense", "moral", "dark", "suspenseful"], onNetflix: false },
    { id: 65, title: "The Silence of the Lambs", year: 1991, genre: 53, rating: 8.6, overview: "A young FBI cadet must receive the help of a cannibal serial killer to catch another serial killer.", keywords: ["serial-killer", "psychological", "classic", "cat-and-mouse", "iconic"], onNetflix: true },
    { id: 66, title: "Zodiac", year: 2007, genre: 53, rating: 7.7, overview: "A political cartoonist, reporter, and police detective search for the Zodiac Killer in San Francisco.", keywords: ["serial-killer", "investigation", "obsession", "true-story", "70s"], onNetflix: false },
    { id: 67, title: "Nightcrawler", year: 2014, genre: 53, rating: 7.8, overview: "When Louis Bloom enters the world of L.A. crime journalism, he blurs the line between observer and participant.", keywords: ["dark", "character-study", "morality", "journalism", "intense"], onNetflix: true },
    { id: 68, title: "No Country for Old Men", year: 2007, genre: 53, rating: 8.1, overview: "Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and takes millions of dollars.", keywords: ["neo-western", "cat-and-mouse", "violent", "coen-brothers", "tense"], onNetflix: false },
    { id: 69, title: "The Prestige", year: 2006, genre: 53, rating: 8.5, overview: "After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything.", keywords: ["magicians", "rivalry", "twist", "victorian", "complex"], onNetflix: true },
    { id: 70, title: "Memento", year: 2000, genre: 53, rating: 8.4, overview: "A man with short-term memory loss attempts to track down his wife's murderer.", keywords: ["amnesia", "non-linear", "mind-bending", "noir", "puzzle"], onNetflix: false },

    // Animation Movies (genre: 16)
    { id: 71, title: "Spirited Away", year: 2001, genre: 16, rating: 8.6, overview: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods and spirits.", keywords: ["japanese", "fantasy", "magical", "coming-of-age", "beautiful"], onNetflix: true },
    { id: 72, title: "Inside Out", year: 2015, genre: 16, rating: 8.1, overview: "After young Riley is uprooted from her life, her emotions conflict on how best to navigate a new city and school.", keywords: ["emotions", "creative", "heartwarming", "family", "clever"], onNetflix: false },
    { id: 73, title: "Toy Story", year: 1995, genre: 16, rating: 8.3, overview: "A cowboy doll is profoundly threatened when a new spaceman figure supplants him as top toy in a boy's room.", keywords: ["toys", "friendship", "adventure", "classic", "pixar"], onNetflix: true },
    { id: 74, title: "WALL-E", year: 2008, genre: 16, rating: 8.4, overview: "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey that will decide the fate of mankind.", keywords: ["robot", "environmental", "romance", "space", "heartwarming"], onNetflix: false },
    { id: 75, title: "Coco", year: 2017, genre: 16, rating: 8.4, overview: "Aspiring musician Miguel enters the Land of the Dead to find his great-great-grandfather, a legendary singer.", keywords: ["family", "music", "mexican", "colorful", "emotional"], onNetflix: true },
    { id: 76, title: "How to Train Your Dragon", year: 2010, genre: 16, rating: 8.1, overview: "A hapless young Viking who aspires to hunt dragons befriends a young dragon himself.", keywords: ["dragons", "friendship", "adventure", "heartwarming", "flying"], onNetflix: false },
    { id: 77, title: "The Lion King", year: 1994, genre: 16, rating: 8.5, overview: "Lion prince Simba flees his kingdom after the murder of his father, but returns as an adult to reclaim his throne.", keywords: ["disney", "classic", "coming-of-age", "africa", "emotional"], onNetflix: true },
    { id: 78, title: "Up", year: 2009, genre: 16, rating: 8.2, overview: "An elderly man travels to Paradise Falls in his house equipped with balloons, inadvertently taking a boy with him.", keywords: ["adventure", "emotional", "heartwarming", "elderly", "balloons"], onNetflix: false },
    { id: 79, title: "Finding Nemo", year: 2003, genre: 16, rating: 8.1, overview: "After his son is captured, a timid clownfish sets out on a journey to bring him home.", keywords: ["ocean", "adventure", "family", "colorful", "heartwarming"], onNetflix: true },
    { id: 80, title: "Ratatouille", year: 2007, genre: 16, rating: 8.0, overview: "A rat who can cook makes an unusual alliance with a young kitchen worker at a famous restaurant.", keywords: ["cooking", "paris", "dreams", "charming", "food"], onNetflix: false },

    // Documentary Movies (genre: 99)
    { id: 81, title: "Planet Earth", year: 2006, genre: 99, rating: 9.4, overview: "A documentary series on the wildlife found on Earth, capturing never-before-seen moments.", keywords: ["nature", "wildlife", "educational", "beautiful", "attenborough"], onNetflix: true },
    { id: 82, title: "13th", year: 2016, genre: 99, rating: 8.2, overview: "An in-depth look at the prison system in the United States and how it reveals the nation's history of racial inequality.", keywords: ["social-justice", "history", "important", "eye-opening", "race"], onNetflix: true },
    { id: 83, title: "Won't You Be My Neighbor?", year: 2018, genre: 99, rating: 8.4, overview: "An exploration of the life, lessons, and legacy of Fred Rogers, the beloved host of the show Mister Rogers' Neighborhood.", keywords: ["heartwarming", "inspiring", "childhood", "kindness", "emotional"], onNetflix: false },
    { id: 84, title: "Free Solo", year: 2018, genre: 99, rating: 8.1, overview: "Follow Alex Honnold as he becomes the first person to free solo climb Yosemite's El Capitan.", keywords: ["climbing", "intense", "inspiring", "adventure", "death-defying"], onNetflix: true },
    { id: 85, title: "Jiro Dreams of Sushi", year: 2011, genre: 99, rating: 7.9, overview: "A documentary on 85-year-old sushi master Jiro Ono, his renowned Tokyo restaurant, and his relationship with his son.", keywords: ["food", "perfection", "japanese", "inspiring", "craft"], onNetflix: false },
    { id: 86, title: "The Act of Killing", year: 2012, genre: 99, rating: 8.2, overview: "A documentary which challenges former Indonesian death squad leaders to reenact their mass-killings in the style of different film genres.", keywords: ["dark", "controversial", "powerful", "history", "uncomfortable"], onNetflix: true },
    { id: 87, title: "March of the Penguins", year: 2005, genre: 99, rating: 7.5, overview: "In the Antarctic, every March, emperor penguins travel to breeding grounds to procreate.", keywords: ["nature", "penguins", "family-friendly", "beautiful", "heartwarming"], onNetflix: false },
    { id: 88, title: "My Octopus Teacher", year: 2020, genre: 99, rating: 8.1, overview: "A filmmaker forges an unusual friendship with an octopus living in a South African kelp forest.", keywords: ["nature", "emotional", "beautiful", "ocean", "connection"], onNetflix: true },
    { id: 89, title: "The Social Dilemma", year: 2020, genre: 99, rating: 7.6, overview: "Explores the dangerous human impact of social networking, with tech experts sounding the alarm on their own creations.", keywords: ["technology", "social-media", "modern", "eye-opening", "alarming"], onNetflix: true },
    { id: 90, title: "Blackfish", year: 2013, genre: 99, rating: 8.1, overview: "A documentary following the controversial captivity of killer whales, and its dangers for both humans and whales.", keywords: ["whales", "captivity", "controversial", "emotional", "environmental"], onNetflix: false },

    // Fantasy Movies (genre: 14)
    { id: 91, title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, genre: 14, rating: 8.8, overview: "A meek Hobbit and eight companions set out on a journey to destroy a powerful ring.", keywords: ["epic", "adventure", "fantasy", "quest", "middle-earth"], onNetflix: true },
    { id: 92, title: "Harry Potter and the Sorcerer's Stone", year: 2001, genre: 14, rating: 7.6, overview: "An orphaned boy enrolls in a school of wizardry, where he learns about his heritage and destiny.", keywords: ["magic", "school", "coming-of-age", "adventure", "wizards"], onNetflix: false },
    { id: 93, title: "Pan's Labyrinth", year: 2006, genre: 14, rating: 8.2, overview: "In 1944 Spain, a girl living with her stepfather escapes into an eerie but captivating fantasy world.", keywords: ["dark", "fairy-tale", "war", "beautiful", "haunting"], onNetflix: true },
    { id: 94, title: "The Princess Bride", year: 1987, genre: 14, rating: 8.0, overview: "While home sick, a young boy's grandfather reads him the story of a farmboy-turned-pirate who encounters adventure and true love.", keywords: ["adventure", "romance", "fairy-tale", "quotable", "classic"], onNetflix: false },
    { id: 95, title: "Big Fish", year: 2003, genre: 14, rating: 8.0, overview: "A son tries to learn more about his dying father by reliving stories and myths he told about his life.", keywords: ["magical-realism", "father-son", "whimsical", "emotional", "tall-tales"], onNetflix: true },
    { id: 96, title: "Stardust", year: 2007, genre: 14, rating: 7.6, overview: "A young man journeys into a magical realm to retrieve a fallen star and win the heart of his beloved.", keywords: ["adventure", "romance", "magical", "charming", "quest"], onNetflix: false },
    { id: 97, title: "The Shape of Water", year: 2017, genre: 14, rating: 7.3, overview: "At a top secret research facility, a lonely janitor forms a unique relationship with an amphibious creature.", keywords: ["romance", "creature", "cold-war", "unique", "beautiful"], onNetflix: true },
    { id: 98, title: "Edward Scissorhands", year: 1990, genre: 14, rating: 7.9, overview: "An artificial man with scissors for hands is taken in by a suburban family and falls in love with their daughter.", keywords: ["gothic", "romantic", "quirky", "tim-burton", "emotional"], onNetflix: false },
    { id: 99, title: "Labyrinth", year: 1986, genre: 14, rating: 7.4, overview: "Teenage Sarah journeys through a maze to recover her baby brother from a goblin king.", keywords: ["puppets", "musical", "80s", "adventure", "cult"], onNetflix: true },
    { id: 100, title: "The NeverEnding Story", year: 1984, genre: 14, rating: 7.4, overview: "A troubled boy dives into a fantasy book about a young hero and an ancient empire.", keywords: ["children", "adventure", "80s", "magical", "nostalgic"], onNetflix: false },

    // Mystery Movies (genre: 9648)
    { id: 101, title: "Knives Out", year: 2019, genre: 9648, rating: 7.9, overview: "A detective investigates the death of a patriarch of an eccentric, combative family.", keywords: ["whodunit", "clever", "ensemble", "fun", "twist"], onNetflix: true },
    { id: 102, title: "The Usual Suspects", year: 1995, genre: 9648, rating: 8.5, overview: "A sole survivor tells the twisted tale of events that led to a horrific gunfight on a boat.", keywords: ["twist", "crime", "clever", "iconic", "mystery"], onNetflix: false },
    { id: 103, title: "Chinatown", year: 1974, genre: 9648, rating: 8.2, overview: "A private detective hired to expose an adulterer finds himself caught up in a web of deceit and corruption.", keywords: ["noir", "classic", "70s", "detective", "dark"], onNetflix: true },
    { id: 104, title: "L.A. Confidential", year: 1997, genre: 9648, rating: 8.2, overview: "Three police officers investigate a series of murders in 1950s Los Angeles.", keywords: ["noir", "50s", "corrupt", "complex", "ensemble"], onNetflix: false },
    { id: 105, title: "The Girl with the Dragon Tattoo", year: 2011, genre: 9648, rating: 7.8, overview: "A journalist aided by a young computer hacker investigates a family's dark past.", keywords: ["investigation", "hacker", "dark", "sweden", "thriller"], onNetflix: true },
    { id: 106, title: "Mystic River", year: 2003, genre: 9648, rating: 7.9, overview: "The lives of three childhood friends are shattered when one of their daughters is murdered.", keywords: ["dark", "emotional", "boston", "tragedy", "friendship"], onNetflix: false },
    { id: 107, title: "The Secret in Their Eyes", year: 2009, genre: 9648, rating: 8.2, overview: "A retired legal counselor writes a novel hoping to find closure for an unsolved homicide case.", keywords: ["argentinian", "cold-case", "emotional", "twist", "obsession"], onNetflix: true },
    { id: 108, title: "Clue", year: 1985, genre: 9648, rating: 7.3, overview: "Six guests are anonymously invited to a mansion for dinner, but murders begin when their host turns up dead.", keywords: ["comedy", "whodunit", "board-game", "ensemble", "fun"], onNetflix: false },
    { id: 109, title: "Rear Window", year: 1954, genre: 9648, rating: 8.5, overview: "A wheelchair-bound photographer spies on his neighbors and becomes convinced one of them has committed murder.", keywords: ["hitchcock", "voyeurism", "suspense", "classic", "apartment"], onNetflix: true },
    { id: 110, title: "Murder on the Orient Express", year: 2017, genre: 9648, rating: 6.5, overview: "A detective tries to solve a murder on the famous European train.", keywords: ["whodunit", "train", "ensemble", "period", "agatha-christie"], onNetflix: false }
];

// Genre mapping
const GENRE_NAMES = {
    28: "Action",
    35: "Comedy",
    18: "Drama",
    27: "Horror",
    10749: "Romance",
    878: "Sci-Fi",
    53: "Thriller",
    16: "Animation",
    99: "Documentary",
    14: "Fantasy",
    9648: "Mystery"
};

// State Management
let state = {
    selectedGenre: null,
    selectedMovie: null,
    recommendedMovies: [],
    currentRotation: 0
};

// DOM Elements
const steps = {
    step1: document.getElementById('step1'),
    step2: document.getElementById('step2'),
    step3: document.getElementById('step3'),
    step4: document.getElementById('step4')
};

// Initialize
document.addEventListener('DOMContentLoaded', init);

function init() {
    setupEventListeners();
    console.log('✅ Movie Roulette loaded with ' + MOVIES_DATABASE.length + ' movies!');
    console.log('🎬 No API key needed - everything works offline!');
}

function setupEventListeners() {
    // Step 1: Mood selection
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', handleMoodSelection);
    });

    // Step 2: Movie search
    const movieInput = document.getElementById('movieInput');
    movieInput.addEventListener('input', debounce(handleMovieSearch, 300));
    document.getElementById('searchBtn').addEventListener('click', handleSearchSubmit);
    document.getElementById('skipBtn').addEventListener('click', skipMovieSelection);

    // Step 4: Wheel controls
    document.getElementById('spinBtn').addEventListener('click', spinWheel);
    document.getElementById('spinAgainBtn').addEventListener('click', resetWheel);
    document.getElementById('startOverBtn').addEventListener('click', startOver);

    // Click outside suggestions to close
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            document.getElementById('suggestions').classList.remove('show');
        }
    });
}

// Utility: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Step Navigation
function showStep(stepNumber) {
    Object.values(steps).forEach(step => step.classList.remove('active'));
    steps[`step${stepNumber}`].classList.add('active');
}

// Step 1: Handle Mood Selection
function handleMoodSelection(e) {
    const genreId = parseInt(e.target.dataset.genre);
    state.selectedGenre = genreId;

    if (genreId === 0) {
        // "I Don't Know" - get popular/random movies
        state.selectedMovie = null;
        showStep(3);
        setTimeout(() => {
            getPopularMovies();
        }, 500);
    } else {
        // Show movie input step
        showStep(2);
    }
}

// Step 2: Handle Movie Search
function handleMovieSearch(e) {
    const query = e.target.value.trim().toLowerCase();
    const suggestionsDiv = document.getElementById('suggestions');

    if (query.length < 2) {
        suggestionsDiv.classList.remove('show');
        return;
    }

    // Search in our database
    const results = MOVIES_DATABASE.filter(movie => {
        return movie.title.toLowerCase().includes(query) ||
               movie.keywords.some(keyword => keyword.includes(query)) ||
               movie.overview.toLowerCase().includes(query);
    }).slice(0, 5);

    displaySuggestions(results);
}

function displaySuggestions(movies) {
    const suggestionsDiv = document.getElementById('suggestions');

    if (movies.length === 0) {
        suggestionsDiv.innerHTML = '<div style="padding: 15px; color: #999;">No movies found. Try different keywords!</div>';
        suggestionsDiv.classList.add('show');
        return;
    }

    suggestionsDiv.innerHTML = movies.map(movie => `
        <div class="suggestion-item" data-movie-id="${movie.id}">
            <div style="width: 40px; height: 60px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 20px;">
                🎬
            </div>
            <div class="suggestion-info">
                <div class="suggestion-title">${movie.title}</div>
                <div class="suggestion-year">${movie.year} • ${GENRE_NAMES[movie.genre]}</div>
            </div>
        </div>
    `).join('');

    suggestionsDiv.classList.add('show');

    // Add click handlers to suggestions
    suggestionsDiv.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', handleSuggestionClick);
    });
}

function handleSuggestionClick(e) {
    const movieId = parseInt(e.currentTarget.dataset.movieId);
    const movie = MOVIES_DATABASE.find(m => m.id === movieId);

    if (movie) {
        state.selectedMovie = movie;
        document.getElementById('movieInput').value = movie.title;
        document.getElementById('suggestions').classList.remove('show');
    }
}

function handleSearchSubmit() {
    const input = document.getElementById('movieInput').value.trim();

    if (!input) {
        alert('Please enter a movie name or description');
        return;
    }

    // If no movie selected from suggestions, search for the best match
    if (!state.selectedMovie) {
        const query = input.toLowerCase();
        const match = MOVIES_DATABASE.find(movie =>
            movie.title.toLowerCase() === query
        ) || MOVIES_DATABASE.find(movie =>
            movie.title.toLowerCase().includes(query)
        );

        if (match) {
            state.selectedMovie = match;
        }
    }

    showStep(3);
    setTimeout(() => {
        getSimilarMovies();
    }, 500);
}

function skipMovieSelection() {
    state.selectedMovie = null;
    showStep(3);
    setTimeout(() => {
        getMoviesByGenre();
    }, 500);
}

// Get Movies Functions
function getSimilarMovies() {
    if (!state.selectedMovie) {
        getMoviesByGenre();
        return;
    }

    // Find similar movies based on genre and keywords
    const baseMovie = state.selectedMovie;
    const similarMovies = MOVIES_DATABASE.filter(movie => {
        if (movie.id === baseMovie.id) return false;

        // Check if same genre or shares keywords
        const sameGenre = movie.genre === baseMovie.genre;
        const sharedKeywords = movie.keywords.filter(keyword =>
            baseMovie.keywords.includes(keyword)
        ).length;

        return sameGenre || sharedKeywords >= 2;
    });

    // Sort by relevance and rating
    similarMovies.sort((a, b) => {
        const aScore = (a.genre === baseMovie.genre ? 10 : 0) +
                      a.keywords.filter(k => baseMovie.keywords.includes(k)).length;
        const bScore = (b.genre === baseMovie.genre ? 10 : 0) +
                      b.keywords.filter(k => baseMovie.keywords.includes(k)).length;

        if (aScore !== bScore) return bScore - aScore;
        return b.rating - a.rating;
    });

    state.recommendedMovies = similarMovies.slice(0, 10);

    // If not enough similar movies, add more from the same genre
    if (state.recommendedMovies.length < 10) {
        const genreMovies = MOVIES_DATABASE.filter(movie =>
            movie.genre === baseMovie.genre &&
            !state.recommendedMovies.includes(movie) &&
            movie.id !== baseMovie.id
        );
        state.recommendedMovies = [...state.recommendedMovies, ...genreMovies].slice(0, 10);
    }

    showWheelStep();
}

function getMoviesByGenre() {
    let movies;

    if (state.selectedGenre && state.selectedGenre !== 0) {
        // Filter by selected genre
        movies = MOVIES_DATABASE.filter(movie => movie.genre === state.selectedGenre);
    } else {
        // Get all movies
        movies = [...MOVIES_DATABASE];
    }

    // Sort by rating and shuffle a bit for variety
    movies.sort((a, b) => b.rating - a.rating);

    // Take top rated movies
    state.recommendedMovies = movies.slice(0, 10);

    showWheelStep();
}

function getPopularMovies() {
    // Get highest rated movies across all genres
    const topMovies = [...MOVIES_DATABASE].sort((a, b) => b.rating - a.rating);
    state.recommendedMovies = topMovies.slice(0, 10);

    showWheelStep();
}

// Wheel Drawing and Animation
function showWheelStep() {
    document.getElementById('movieCount').textContent = state.recommendedMovies.length;
    showStep(4);
    drawWheel();
}

function drawWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const numSegments = state.recommendedMovies.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;

    // Colors for segments
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
                    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52B788'];

    // Draw segments
    state.recommendedMovies.forEach((movie, index) => {
        const startAngle = index * anglePerSegment + state.currentRotation;
        const endAngle = startAngle + anglePerSegment;

        // Draw segment
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + anglePerSegment / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 14px Arial';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 3;

        // Truncate long titles
        let title = movie.title;
        if (title.length > 20) {
            title = title.substring(0, 17) + '...';
        }

        ctx.fillText(title, radius - 20, 5);
        ctx.restore();
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#667eea';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function spinWheel() {
    const spinBtn = document.getElementById('spinBtn');
    spinBtn.disabled = true;
    spinBtn.textContent = 'SPINNING...';

    // Random number of spins (5-8 full rotations)
    const minSpins = 5;
    const maxSpins = 8;
    const spins = Math.random() * (maxSpins - minSpins) + minSpins;

    // Random final position
    const randomAngle = Math.random() * (2 * Math.PI);
    const totalRotation = (spins * 2 * Math.PI) + randomAngle;

    const duration = 4000; // 4 seconds
    const startTime = Date.now();
    const startRotation = state.currentRotation;

    function animate() {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);

        state.currentRotation = startRotation + (totalRotation * easeOut);
        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            // Normalize rotation
            state.currentRotation = state.currentRotation % (2 * Math.PI);

            // Calculate winning segment
            const winningIndex = calculateWinningSegment();
            displayWinningMovie(winningIndex);

            spinBtn.disabled = false;
            spinBtn.textContent = 'SPIN THE WHEEL!';
        }
    }

    animate();
}

function calculateWinningSegment() {
    const numSegments = state.recommendedMovies.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;

    // The pointer is at the top, but we need to check the bottom position
    // because the visual segments are drawn from a different reference point
    const pointerAngle = Math.PI / 2; // 90 degrees (6 o'clock position)

    // Calculate which segment is at the pointer position
    let angle = (pointerAngle - state.currentRotation) % (2 * Math.PI);

    // JavaScript modulo can return negative, so ensure positive angle
    if (angle < 0) angle += 2 * Math.PI;

    const segmentIndex = Math.floor(angle / anglePerSegment);
    return segmentIndex % numSegments;
}

function displayWinningMovie(index) {
    const movie = state.recommendedMovies[index];

    // Create a movie poster placeholder with emoji
    const posterDiv = document.getElementById('resultPoster');
    posterDiv.src = 'data:image/svg+xml,' + encodeURIComponent(`
        <svg width="200" height="300" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
                </linearGradient>
            </defs>
            <rect width="200" height="300" fill="url(#grad)"/>
            <text x="100" y="130" font-size="60" text-anchor="middle" fill="white">🎬</text>
            <text x="100" y="200" font-size="16" text-anchor="middle" fill="white" font-weight="bold">${movie.title.substring(0, 20)}</text>
            <text x="100" y="220" font-size="14" text-anchor="middle" fill="white">${movie.year}</text>
        </svg>
    `);

    document.getElementById('resultTitle').textContent = movie.title;
    document.getElementById('resultYear').textContent = movie.year + ' • ' + GENRE_NAMES[movie.genre];
    document.getElementById('resultRating').textContent = movie.rating.toFixed(1);
    document.getElementById('resultOverview').textContent = movie.overview;

    const netflixBadge = document.getElementById('netflixBadge');
    if (movie.onNetflix) {
        netflixBadge.classList.remove('hidden');
    } else {
        netflixBadge.classList.add('hidden');
    }

    document.getElementById('selectedMovie').classList.remove('hidden');
    document.getElementById('selectedMovie').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetWheel() {
    document.getElementById('selectedMovie').classList.add('hidden');
}

function startOver() {
    state = {
        selectedGenre: null,
        selectedMovie: null,
        recommendedMovies: [],
        currentRotation: 0
    };

    document.getElementById('movieInput').value = '';
    document.getElementById('selectedMovie').classList.add('hidden');
    showStep(1);
}
