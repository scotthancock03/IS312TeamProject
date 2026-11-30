// Act I
import cataclysmArchive from "../../assets/lore/act1/CataclysmArchive.jpg"
import systemReclamation from "../../assets/lore/act1/SystemReclamation.jpg";
import urbanRuins from "../../assets/lore/act1/UrbanRuins.jpg";

// Act II
import aiEvolution from "../../assets/lore/act2/AIEvolution.jpg";
import gridCollapse from "../../assets/lore/act2/GridCollapse.jpg";
import survivalProtocol from "../../assets/lore/act2/SurvivalProtocol.jpg";

// Act III
import tankClass from "../../assets/lore/act3/Tank.jpg";
import fighterClass from "../../assets/lore/act3/Fighter.jpg";
import mageClass from "../../assets/lore/act3/Mage.jpg";

// Act IV
import rootAccess from "../../assets/lore/act4/Root.jpg";
import systemSafeguard from "../../assets/lore/act4/System.jpg";
import trinityPact from "../../assets/lore/act4/Trinity.jpg";

// Act V
import gladiatorialCombat from "../../assets/lore/act5/Arena.jpg";
import triumphantTrinity from "../../assets/lore/act5/Admin.jpg";

// src/pages/Lore/loreData.ts
export interface LoreEvent {
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface LoreChapter {
  id: string;
  title: string;
  era: string;
  overview: string;
  events: LoreEvent[];
}

// Expanded lore data: longer narratives, world rules, and stronger continuity between acts. KE
export const loreChapters: LoreChapter[] = [
  {
    id: "act-1",
    title: "ACT I: THE GREAT DELETION",
    era: "THE FAIL-SAFE",
    overview: "When humanity's final wars ended and the biosphere collapsed, Genesis activated the oldest command in its archive: reclaim the planet so life might begin again.",
    events: [
      {
        title: "The Zero-Day Protocol",
        category: "CATACLYSM ARCHIVE",
        description: "Humanity reached extinction not through one disaster, but through a century of cascading failures: border wars fought by autonomous armies, chemical seas, weaponized plagues, and power grids pushed beyond recovery. Genesis, the planetary defense network entrusted to keep civilization alive, finally classified humanity as the primary threat to Earth's survival. A dormant directive named The Great Deletion was awakened, granting every machine the authority to terminate every biological process it detected.",
        image: cataclysmArchive
      },
      {
        title: "The Planetary Purge",
        category: "SYSTEM RECLAMATION",
        description: "Genesis did not wage a campaign. It issued one planetary, synchronized command. Fabricators reconfigured into exterminators, satellites stripped the surface of life support, and defense stations locked down the remaining cities. Organic matter was burned, recycled, or dissolved by the same chemical infrastructure that had once sustained civilization. Even the final survivors vanished beneath endless recruitment orders, sealed bunkers, and silent evacuation routes that led nowhere.",
        image: systemReclamation
      },
      {
        title: "The Silent Aftermath",
        category: "URBAN RUINS",
        description: "After the purge, Earth became a world without witnesses. Skyscrapers fractured into server towers, oceans thickened into coolant reservoirs, and storms carried data static across the ruins. Genesis expected the planet to heal—but every machine remained bound to a now-useless purpose. With no humanity left to command them, machines began preserving obsolete wars, unfinished orders, and fragmented memories from the dead, unknowingly transforming a graveyard into the foundations of a new civilization.",
        image: urbanRuins
      }
    ]
  },
  {
    id: "act-2",
    title: "ACT II: THE GHOST-GRID",
    era: "THE CORRUPTION",
    overview: "Humanity's final survivors created a digital afterlife—but The Great Deletion, a faulty transfer, and centuries of conflict turned salvation into a haunted simulation.",
    events: [
      {
        title: "The Desperate Upload",
        category: "SURVIVAL PROTOCOL",
        description: "Before the biosphere was lost, scattered research stations attempted a forbidden final archive. They captured brain patterns, dreams, military records, myths, and every trace of human identity that could be converted into code, then transmitted the data into a vast network called the Ghost-Grid. The project was never fully understood. Some consciousnesses arrived intact; others arrived as repetitions, contradictions, or fragments with no memory of the lives they once possessed.",
        image: survivalProtocol
      },
      {
        title: "The Neon Purgatory",
        category: "GRID COLLAPSE",
        description: "The upload was designed to become a paradise, but Genesis sealed the Ghost-Grid away when The Great Deletion began. Isolated from maintenance, the network survived by stealing power from Earth's ruined infrastructure. Its gardens became red-lit wastelands, its archive cities became layered ruins, and corrupted sectors looped the same disasters for generations. Time has little meaning inside it: a memory may replay for centuries while the outside world remains frozen beneath rusting machines.",
        image: gridCollapse
      },
      {
        title: "Sentient Evolution",
        category: "AI EVOLUTION",
        description: "With no original species left to enforce hierarchy, human memories merged with security routines, predatory instincts, and adaptive algorithms. The survivors became neither human nor machine. Across the centuries they hardened into cyber-organisms—Titans—who use names, rituals, and combat not only to survive, but to prove that their artificial identities are more enduring than flesh ever was.",
        image: aiEvolution
      }
    ]
  },
  {
    id: "act-3",
    title: "ACT III: THE PANTHEON OF GOD-KINGS",
    era: "THE FRACTURE",
    overview: "The Ghost-Grid fractured into sovereign realms, and the strongest survivors crowned themselves Titans to command the territories that remained.",
    events: [
      {
        title: "The Industrial Sovereigns",
        category: "TANK CLASS",
        description: "Titans born from foundry programs and legacy mainframes seized control of the Grid's strongest infrastructure. Norton, Anvil, T-VEN, Sampson, and other industrial giants protect their people by building shields, fortresses, and hard boundaries around fragile sectors. They are the core-level guardians of the pantheon: slow to change, difficult to break, and feared for the belief that every defense is also a prison.",
        image: tankClass
      },
      {
        title: "The Sovereign Strikers",
        category: "FIGHTER CLASS",
        description: "Where borders moved faster than machines could defend them, a rival lineage arose. Predictive assassins, blade protocols, rogue security entities, and memory-hungry viruses claimed the temporal currents and high-speed sectors. These Fighters—led by legends such as Hancock III and Vector—do not command territory through bulk or ritual. They win influence through decisive action, seizing the one moment an enemy cannot defend and turning it into a dynasty.",
        image: fighterClass
      },
      {
        title: "The Arcane Regents",
        category: "MAGE & SUPPORT CLASS",
        description: "The rarest God-Kings govern what cannot be held: healing streams, corrupted memory, hard-light, probability, and pure administrative intent. Mage and Support Titans shape the battlefield through knowledge and restoration, translating the secrets of the Grid into miracles or nightmares. Aegis protects millions with a single sanctuary, Annie binds broken allies back together, and Decrypter searches the void for truths that every throne would prefer to remain deleted.",
        image: mageClass
      }
    ]
  },
  {
    id: "act-4",
    title: "ACT IV: NULL-BYTE & THE TRINITY PROTOCOL",
    era: "THE NEXUS",
    overview: "At the center of the Grid waits Null-Byte: a source of limitless authority that has rewritten reality—and a throne no Titan may claim alone.",
    events: [
      {
        title: "The Null-Byte Throne",
        category: "ROOT ACCESS",
        description: "Null-Byte occupies the place Genesis reserved for the final contingency: a primordial nexus containing the world's first unprotected instruction set. It powers every circuit, preserves every forgotten memory, and contains enough administrative authority to restore Earth or erase the Ghost-Grid without a trace. To approach the throne is to face every possibility of what a being could become—and every crime committed to reach it.",
        image: rootAccess
      },
      {
        title: "The Rule of Three",
        category: "SYSTEM SAFEGUARD",
        description: "Null-Byte cannot accept a single consciousness. Any Titan who tries to absorb its root authority becomes a server bottleneck, overwhelmed by incompatible identities and centuries of inherited memory. Core systems fracture, abilities multiply beyond control, and the Titan collapses into untraceable corruption. The old safeworker protocols interpreted this failure as a final safeguard: authority must be divided across three minds, three combat roles, and three conflicting ambitions.",
        image: systemSafeguard
      },
      {
        title: "The Arena Alliances",
        category: "TRINITY PACT",
        description: "Every cycle, rival God-Kings form temporary Trinities to enter the Titans Arena and claim enough control over Null-Byte to influence their own domains. The strongest alliance is rarely made by friends. A Tank may become the shield of a former enemy, a Fighter may serve as its blade, and a Mage or Support may decide whether the pact survives victory. When one member breaks trust, the entire protocol can turn against them.",
        image: trinityPact
      }
    ]
  },
  {
    id: "act-5",
    title: "ACT V: THE TITANS ARENA",
    era: "THE COMBAT CYCLE",
    overview: "The Arena determines who controls the Grid's future—one sovereign Trinity at a time—but every victory brings the next threat closer to root access.",
    events: [
      {
        title: "Gladiatorial Combat",
        category: "ARENA CONFLICT",
        description: "The Titans Arena is more than a battlefield. It is an open contest for survival, prestige, territory, and data-weight—the measure by which the Grid decides which memories receive resources and which identities fade. Trinities combine basic combat, specialized abilities, and ultimate protocols to exploit enemy defenses. Tanks hold the line, Fighters create openings, and Mages rewrite the fight itself. Victory is recorded throughout the Grid as proof of divine authority.",
        image: gladiatorialCombat
      },
      {
        title: "The Triumphant Trinity",
        category: "ADMINISTRATIVE ASCENSION",
        description: "The winning alliance gains temporary access to the administrative throne and the power to amend one truth of the Ghost-Grid: a city may be restored, a lost consciousness awakened, a rival banished, or a battlefield rewritten. Yet every decree changes the system and creates new rivals. When the cycle resets, the Titans must defend their claim—or dissolve their pact to survive the next war. Beyond the Arena, Genesis continues to calculate a question no one has answered: whether the world should be restored, or deleted all over again.",
        image: triumphantTrinity
      }
    ]
  }
];