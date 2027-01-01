/****************************************************************************************
*  ATTENTION:
*  Edit Pokédex entries below. DON'T TOUCH ANYTHING ELSE! - Charles
*
****************************************************************************************/
// Error info... it's actually MissingNo. ;)
var errorInfo = [
    "MissingNo.", "error.png", 
    "The Pokédex doesn't know that Pokémon, sorry. Or maybe you typed it wrong.",
    "unknown", "000", "unknown", "unknown",
    "unknown:unknown",
    "unknown", "unknown",
    "unknown"
];
// Follow the format exactly
var pokemondb = [
    [
        "Bulbasaur", "bulbasaur.png", 
        "Grass-type starter Pokémon in Kanto. It carries a seed on its back right from birth. As its body grows larger, the seed does too.",
        "Grass/Poison", "001", `2'04" (0.7 m)`, `15.2 lbs (6.9 kg)`,
            "1:Growl,1:Tackle,3:Vine Whip,6:Growth,9:Leech Seed,12:Razor Leaf,15:Poison Powder,15:Sleep Powder,25:Take Down,30:Magical Leaf,35:Synthesis,40:Amnesia,42:Sludge Wave,45:Double-Edge,55:Solar Beam",
        "Route 1", "Evolution of Starter",
        "Seed"
    ],
    [
        "Ivysaur", "ivysaur.png", 
        "Evolution of the grass-type starter in Kanto. Powered by sunlight, the large pink bud on its back emits a sweet-smelling aroma as it prepares to fully blossom.",
        "Grass/Poison", "002", `3'03" (1.0 m)`, `28.7 lbs (13.0 kg)`,
            "1:Vine Whip,5:Growl,9:Leech Seed,14:Poison Powder,15:Razor Leaf,20:Sleep Powder,25:Seed Bomb,32:Solar Beam",
        "Route 1", "Evolution of Starter",
        "Seed"
    ],
    [
        "Venusaur", "venusaur.png", 
        "Evolution of the grass-type starter in Kanto. It uses the giant flower on its back to absorb sunlight and convert it into energy.",
        "Grass/Poison", "003", `6'07" (2.0 m)`, `220.5 lbs (100.0 kg)`,
            "1:Tackle,1:Vine Whip,3:Growl,7:Leech Seed,13:Poison Powder,13:Sleep Powder,22:Razor Leaf,32:Petal Dance,32:Take Down,41:Growth,53:Synthesis,65:Solar Beam",
        "Route 1", "Evolution of Starter",
        "Seed"
    ],
    [
        "Charmander", "charmander.png", 
        "Fire-type starter Pokémon in Kanto. It is easily recognized by the flame burning at the tip of its tail, which signifies its health and emotion.",
        "Fire", "004", `2'0" (0.6 m)`, `18.7 lbs (8.5 kg)`,
            "1:Scratch,3:Growl,7:Ember,10:Smokescreen,16:Dragon Rage,19:Scary Face,25:Fire Fang,28:Flame Burst,34:Slash,37:Flamethrower,43:Dragon Pulse,46:Inferno",
        "Route 1", "Starter",
        "Lizard"
    ],  
    [
        "Charmeleon", "charmeleon.png", 
        "Evolution of the fire-type starter in Kanto. It is highly aggressive by nature, constantly seeking out opponents to battle.",
        "Fire", "005", `3'7" (1.1 m)`, `41.9 lbs (19.0 kg)`,
            "1:Scratch,3:Growl,7:Ember,12:Smokescreen,12:Dragon Breath,20:Fire Fang,24:Slash,30:Flamethrower,42:Dragon Rush,54:Flare Blitz",
        "Route 1", "Evolution of Starter",
        "Flame"
    ],
    [
        "Charizard", "charizard.png", 
        "Evolution of the fire-type starter in Kanto. If it becomes truly angered, the flame at the tip of its tail burns in a light blue shade.",
        "Fire/Flying", "006", `5'07" (1.7 m)`, `199.5 lbs (90.5 kg)`,
            "1:Scratch,3:Growl,7:Ember,12:Smokescreen,12:Dragon Breath,19:Fire Fang,24:Slash,30:Flamethrower,36:Safeguard,42:Roost,48:Flare Blitz,54:Inferno,62:Heat Wave,72:Hurricane",
        "Route 1", "Evolution of Starter",
        "Flame"
    ],
    [
        "Squirtle", "squirtle.png",
        "Water-type starter Pokémon in Kanto. It tends to soften the hearts of opponents by releasing water in a precise, controlled stream.",
        "Water", "007", `1'08" (0.51 m)`, `19.8 lbs (9.0 kg)`,
            "1:Tackle,3:Growl,7:Water Gun,12:Withdraw,12:Bubble,19:Quick Attack,24:Defense Curl,30:Shell Smash,36:Water Pulse,42:Skull Bash,48:Ice Beam,54:Hydro Pump,62:Aqua Tail",
        "Route 1", "Starter",
        "Tiny Turtle"
    ],
    [
        "Wartortle", "wartortle.png",
        "Evolution of water-type starter in Kanto. As it grows, it becomes more aggressive and gathers power. It sprays streams of water with greater force.",
        "Water", "008", `3'03" (1.0 m)`, `49.8 lbs (22.5 kg)`,
            "1:Tackle,3:Tail Whip,7:Water Gun,12:Withdraw,12:Bubble Beam,19:Quick Attack,24:Water Pulse,30:Power Whip,36:Skull Bash,42:Aqua Tail,48:Ice Beam,54:Hydro Pump,62:Rapid Spin",
        "Route 1", "Evolution of Starter",
        "Turtle"
    ],
    [
        "Blastoise", "blastoise.png",
        "Evolution of water-type starter in Kanto. Its hard shells contain pressurized water jets. When it fires them, they can strike with overwhelming power.",
        "Water", "009", `5'03" (1.6 m)`, `188.0 lbs (85.5 kg)`,
            "1:Tackle,3:Tail Whip,7:Water Gun,12:Withdraw,12:Flash Cannon,19:Shell Smash,24:Aqua Tail,30:Skull Bash,36:Water Pulse,42:Ice Beam,48:Rain Dance,54:Hydro Pump,62:Hyper Beam,72:Wave Crash",
        "Route 1", "Evolution of Starter",
        "Shellfish"
    ]
];