const {
  useState,
  useEffect,
  useMemo
} = React;
const ROLES = {
  LOUP: {
    name: 'Loup-Garou',
    emoji: '🐺',
    team: 'loups',
    desc: "Se réveille chaque nuit avec les autres loups pour dévorer un villageois."
  },
  GRAND_MECHANT_LOUP: {
    name: 'Grand Méchant Loup',
    emoji: '👹',
    team: 'loups',
    desc: "Chasse avec les Loups, puis se réveille seul : tant qu'aucun loup n'est mort, il peut dévorer une 2e victime. La mort du Loup Vegan ne compte pas."
  },
  INFECT_PERE: {
    name: 'Infect Père des Loups',
    emoji: '🦠',
    team: 'loups',
    desc: "Une fois par partie, transforme la victime des Loups en loup au lieu de la tuer : elle garde sa carte mais perd son pouvoir et joue avec les Loups. Si la victime était protégée ou piégée, rien ne se passe et le pouvoir est perdu."
  },
  VILLAGEOIS: {
    name: 'Simple Villageois',
    emoji: '👨‍🌾',
    team: 'village',
    desc: "Aucun pouvoir. Vote le jour pour éliminer les suspects."
  },
  VOYANTE: {
    name: 'Voyante',
    emoji: '🔮',
    team: 'village',
    desc: "Chaque nuit, espionne la carte d'un joueur pour connaître son identité."
  },
  CUPIDON: {
    name: 'Cupidon',
    emoji: '💘',
    team: 'village',
    desc: "La 1ère nuit, désigne 2 amoureux (il peut se choisir). Si l'un meurt, l'autre meurt de chagrin. S'ils restent les deux derniers en vie, ils gagnent ensemble, même de camps différents."
  },
  SORCIERE: {
    name: 'Sorcière',
    emoji: '🧪',
    team: 'village',
    desc: "Possède 2 potions, une fois chacune : vie (sauve la victime des Loups) et mort (tue un joueur). Peut utiliser les deux la même nuit. Elle voit seulement la victime de la meute. Si la victime était déjà protégée, piégée ou infectée, la potion de vie est perdue pour rien."
  },
  CHASSEUR: {
    name: 'Chasseur',
    emoji: '🏹',
    team: 'village',
    desc: "Quand il meurt, de nuit comme de jour, désigne un joueur qui meurt immédiatement avec lui."
  },
  SALVATORE: {
    name: 'Salvateur',
    emoji: '🛡️',
    team: 'village',
    desc: "Chaque nuit, protège un joueur (lui compris) contre toutes les attaques de Loups, mais pas contre les potions. Jamais le même joueur 2 nuits de suite."
  },
  ANCIEN: {
    name: 'Ancien',
    emoji: '👴',
    team: 'village',
    desc: "Deux vies contre les Loups : il survit à leur première attaque, la deuxième le tue. Potion, poison ou vote le tuent du premier coup. S'il est éliminé par le vote du village, les villageois à pouvoir perdent leur pouvoir."
  },
  IDIOT: {
    name: 'Idiot du village',
    emoji: '🤪',
    team: 'village',
    desc: "La première fois qu'il est éliminé par le vote, révèle sa carte et reste en vie, mais ne vote plus."
  },
  PETITE_FILLE: {
    name: 'Petite Fille',
    emoji: '👧',
    team: 'village',
    desc: "Peut espionner les loups la nuit. Si repérée, peut être tuée immédiatement."
  },
  RENARD: {
    name: 'Renard',
    emoji: '🦊',
    team: 'village',
    desc: "Chaque nuit, peut désigner 3 joueurs côte à côte : le meneur lui dit s'il y a au moins un loup parmi eux. S'il n'y en a aucun, il perd son pouvoir."
  },
  CORBEAU: {
    name: 'Corbeau',
    emoji: '🦅',
    team: 'village',
    desc: "Chaque nuit, désigne un joueur qui aura +2 voix au vote suivant."
  },
  MONTREUR_OURS: {
    name: "Montreur d'Ours",
    emoji: '🐻',
    team: 'village',
    desc: "Son ours grogne chaque matin si son plus proche voisin vivant, à gauche ou à droite, est un loup."
  },
  VOLEUR: {
    name: 'Voleur',
    emoji: '🃏',
    team: 'village',
    desc: "La 1ère nuit, choisit une des 2 cartes non distribuées et prend ce rôle."
  },
  BOUC: {
    name: 'Bouc Émissaire',
    emoji: '🐐',
    team: 'village',
    desc: "En cas d'égalité au vote, c'est lui qui meurt à la place."
  },
  TROIS_FRERES: {
    name: 'Trois Frères',
    emoji: '👨‍👨‍👦',
    team: 'village',
    desc: "Se reconnaissent la 1ère nuit. Savent qu'ils sont tous du village."
  },
  DEUX_SOEURS: {
    name: 'Deux Sœurs',
    emoji: '👭',
    team: 'village',
    desc: "Se reconnaissent la 1ère nuit. Savent qu'elles sont toutes du village."
  },
  COMEDIEN: {
    name: 'Comédien',
    emoji: '🎭',
    team: 'village',
    desc: "Chaque nuit, choisit une des 3 cartes posées au centre et utilise son pouvoir jusqu'à la nuit suivante. Chaque carte ne sert qu'une fois : 3 nuits en tout."
  },
  CHEVALIER: {
    name: "Chevalier à l'épée rouillée",
    emoji: '⚔️',
    team: 'village',
    desc: "S'il est dévoré par les Loups, le premier loup assis à sa gauche mourra la nuit suivante."
  },
  JUGE_BEGUE: {
    name: 'Juge Bègue',
    emoji: '⚖️',
    team: 'village',
    desc: "Une fois, annule le vote et impose un nouveau vote immédiat."
  },
  CHIEN_LOUP: {
    name: 'Chien-Loup',
    emoji: '🐕',
    team: 'variable',
    desc: "La 1ère nuit, choisit de rejoindre les loups ou le village."
  },
  ENFANT_SAUVAGE: {
    name: 'Enfant Sauvage',
    emoji: '🧒',
    team: 'variable',
    desc: "Choisit un modèle la 1ère nuit en pointant du doigt. Tant que le modèle vit, il joue villageois. Si le modèle meurt, il devient immédiatement loup-garou."
  },
  ANGE: {
    name: 'Ange',
    emoji: '😇',
    team: 'solo',
    desc: "S'il est éliminé par le vote du village dès le premier jour, il gagne immédiatement. Une autre mort ne compte pas. Ensuite, il joue comme un simple villageois."
  },
  ANGE_DECHU: {
    name: 'Ange Déchu',
    emoji: '😈',
    team: 'solo',
    desc: "La 1ère nuit, désigne une victime secrète. Si elle meurt pendant la 1ère nuit ou le premier jour, quelle qu'en soit la cause, et qu'il est encore en vie, il gagne."
  },
  COLOSSE: {
    name: 'Colosse',
    emoji: '💪',
    team: 'village',
    desc: "S'il est dévoré par les Loups pendant la nuit, le meneur lui montre les Loups-Garous et il en emporte un avec lui."
  },
  SINGE_SAVANT: {
    name: 'Singe Savant',
    emoji: '🐒',
    team: 'village',
    desc: "Une seule nuit dans la partie, découvre le rôle d'un joueur. Tant qu'il tombe sur des Villageois, il peut continuer. S'il découvre un Loup-Garou, il meurt."
  },
  MARIONNETTISTE: {
    name: 'Marionnettiste',
    emoji: '🪆',
    team: 'village',
    desc: "La première fois que les Loups (ou le Loup Blanc seul) le désignent, sa marionnette meurt à sa place : il reste en jeu mais ne peut plus parler, seulement voter. Désigné une seconde fois, il est éliminé."
  },
  SERVANTE: {
    name: 'Servante Dévouée',
    emoji: '🧹',
    team: 'village',
    desc: "Quand le Village élimine un joueur, avant que son rôle soit révélé, elle peut prendre sa place et son rôle jusqu'à la fin de la partie."
  },
  PUISSANTE_MERE: {
    name: 'Puissante Mère des Loups',
    emoji: '👑',
    team: 'loups',
    desc: "Chasse avec les Loups. Les 2 premières nuits, se réveille aussi seule et retire définitivement son pouvoir à un villageois. Ce qu'il a déjà fait plus tôt dans la nuit reste valable. Sans effet sur les Loups, les rôles solo et l'amour."
  },
  LOUP_BLANC: {
    name: 'Loup Blanc',
    emoji: '🤍',
    team: 'solo',
    desc: "Se réveille avec les Loups mais joue seul. Une nuit sur deux à partir de la 2e, se réveille aussi seul et peut tuer le joueur de son choix, loup ou villageois. Gagne seul s'il est le dernier survivant."
  },
  JOUEUR_FLUTE: {
    name: 'Joueur de Flûte',
    emoji: '🎵',
    team: 'solo',
    desc: "Chaque nuit, enchante 2 joueurs ; il peut s'enchanter lui-même pour brouiller les pistes. Gagne quand tous les autres survivants sont enchantés."
  },
  NOCTAMBULE: {
    name: 'Noctambule',
    emoji: '🌙',
    team: 'village',
    desc: "Appelé en premier. Chaque nuit, va dormir chez un joueur : celui-ci découvre son identité mais n'a aucun pouvoir cette nuit-là (ni action, ni 2e vie, ni riposte). Seuls les choix uniques de la 1ère nuit (Cupidon, Chien-Loup, modèle…) sont gardés. Si ce joueur est tué, le Noctambule s'en sort indemne."
  },
  TRAPPEUR: {
    name: 'Trappeur',
    emoji: '🪤',
    team: 'village',
    desc: "Chaque nuit, pose son unique piège devant une maison (jamais la même deux nuits de suite). Si les Loups attaquent cette maison, la victime survit et le loup assis le plus près de cette maison meurt dans le piège (le Loup Vegan ne compte pas). Si le Grand Méchant Loup ou le Loup Blanc l'attaque seul pendant son tour, c'est lui qui meurt. Une fois déclenché, il n'a plus de piège."
  },
  LOUP_VEGAN: {
    name: 'Loup Vegan',
    emoji: '🥬',
    team: 'village',
    desc: "Joue pour le Village mais se réveille avec les Loups. Puis se réveille seul pour lécher un joueur : le meneur touche la main de ce joueur du côté où se trouve le loup le plus proche. Ne peut pas dénoncer les loups. Vu comme un Loup par la Voyante, le Renard et l'Ours. Une fois dans la partie, les Loups peuvent dévorer l'un des leurs pour tenter de l'éliminer."
  }
};
const TEAMS = {
  loups: {
    label: '⚔ Loups',
    keys: ['LOUP', 'GRAND_MECHANT_LOUP', 'INFECT_PERE', 'PUISSANTE_MERE']
  },
  village: {
    label: '🌿 Village',
    keys: ['VILLAGEOIS', 'VOYANTE', 'CUPIDON', 'SORCIERE', 'CHASSEUR', 'SALVATORE', 'ANCIEN', 'IDIOT', 'PETITE_FILLE', 'RENARD', 'CORBEAU', 'MONTREUR_OURS', 'VOLEUR', 'BOUC', 'TROIS_FRERES', 'DEUX_SOEURS', 'COMEDIEN', 'CHEVALIER', 'JUGE_BEGUE', 'COLOSSE', 'SINGE_SAVANT', 'MARIONNETTISTE', 'SERVANTE', 'NOCTAMBULE', 'LOUP_VEGAN', 'TRAPPEUR']
  },
  variable: {
    label: '🌀 Variables',
    keys: ['CHIEN_LOUP', 'ENFANT_SAUVAGE']
  },
  solo: {
    label: '⭐ Solo',
    keys: ['ANGE', 'ANGE_DECHU', 'LOUP_BLANC', 'JOUEUR_FLUTE']
  }
};
const VARIANTS = {
  CHASSEUR: {
    key: 'TIREUR',
    label: "Tireur d'élite",
    rename: "Tireur d'élite",
    emoji: '🎯',
    desc: "Peut tirer une seule fois, à n'importe quel moment pendant le débat. S'il abat un Loup (Loup de l'Aurore compris), il reste en vie. S'il abat quelqu'un d'autre, il meurt avec lui. Aucun tir s'il est tué."
  },
  CUPIDON: {
    key: 'REVEIL',
    label: 'Amoureux réveillés',
    rename: null,
    emoji: '💞',
    desc: "La première nuit, les amoureux ont 30 secondes pour se parler par gestes, sans bruit. Les nuits suivantes, ils se réveillent sans se parler, juste pour divorcer s'ils le veulent : si l'un fait une croix avec ses mains, pierre-feuille-ciseaux, le perdant meurt."
  },
  PETITE_FILLE: {
    key: 'ANNABELLE',
    label: 'Annabelle',
    rename: 'Annabelle',
    emoji: '🧸',
    team: 'solo',
    note: "Donne la poupée au joueur de son choix. Le meneur touche l'épaule du porteur pour le prévenir.",
    desc: "Doit gagner seule. La 1ère nuit, elle donne une poupée à quelqu'un ; chaque nuit suivante, en tout début de nuit, le porteur la donne à quelqu'un d'autre. Annabelle gagne si elle est toujours en vie quand le porteur de la poupée meurt."
  },
  SALVATORE: {
    key: 'AVOCAT',
    label: "L'Avocat",
    rename: "L'Avocat",
    emoji: '💼',
    note: "Choisit un client : il ne pourra pas être éliminé lors du vote de jour.",
    desc: "Se réveille chaque nuit pour défendre un joueur : celui-ci ne pourra pas être éliminé lors du vote du lendemain. Pas le même joueur deux nuits de suite. Ne protège pas des Loups."
  },
  CHEVALIER: {
    key: 'PORC_EPIC',
    label: 'Le Porc-Épic',
    rename: 'Le Porc-Épic',
    emoji: '🦔',
    desc: "S'il est dévoré par les Loups, ses piquants les blessent : la nuit suivante, les Loups ne tuent personne."
  },
  VOLEUR: {
    key: 'MIROIR',
    label: 'Le Miroir',
    rename: 'Le Miroir',
    emoji: '🪞',
    note: "N'agit que la 3e nuit : copie le rôle d'un joueur.",
    desc: "Pas de cartes en plus au centre. Les deux premières nuits, il n'a aucun pouvoir. La 3e nuit, il se réveille et désigne un joueur : il devient une copie de son rôle et rejoint son camp (s'il copie un loup, il rejoint la meute). Le joueur copié garde son rôle. Les pouvoirs copiés sont neufs (potions pleines, etc.). S'il copie un rôle solo, lui et le joueur copié gagnent ensemble, et seulement eux deux."
  },
  RENARD: {
    key: 'FOUINE',
    label: 'La Fouine',
    rename: 'La Fouine',
    emoji: '🦡',
    note: "Désigne 2 joueurs : le meneur lui dit s'ils sont dans le même camp ou non.",
    desc: "Chaque nuit, désigne 2 joueurs. Le meneur lui indique par un signe s'ils sont dans le même camp ou non (pouce levé : même camp). Ne perd jamais son pouvoir."
  },
  CORBEAU: {
    key: 'MESSAGER',
    label: 'Le Corbeau Messager',
    rename: 'Le Corbeau Messager',
    emoji: '✉️',
    note: "Désigne un joueur qui ne pourra pas voter demain.",
    desc: "Chaque nuit, désigne un joueur qui ne pourra pas voter le lendemain (à la place des +2 voix du Corbeau)."
  },
  ANCIEN: {
    key: 'SAGE',
    label: 'Le Sage',
    rename: 'Le Sage',
    emoji: '🦉',
    desc: "Une fois dans la partie, pendant le jour, il désigne 3 joueurs à voix haute et le meneur dit devant tout le monde s'il y a un loup parmi eux. Si oui, le vote du jour se fait uniquement entre ces 3 joueurs. Sinon, le Sage perd sa voix pour ce vote."
  },
  LOUP_BLANC: {
    key: 'AURORE',
    label: "Loup de l'Aurore",
    rename: "Loup de l'Aurore",
    emoji: '🌅',
    team: 'solo',
    desc: "Loup solitaire : ne se réveille jamais avec les autres Loups. Se réveille seul une nuit sur deux à partir de la 2e nuit et tue le joueur de son choix. Deux vies contre les Loups (la première attaque ne le tue pas), une seule s'il est brûlé au vote ou empoisonné. Indétectable par la Voyante, le Renard et l'Ours. Gagne seul s'il est le dernier survivant."
  },
  SORCIERE: [{
    key: 'EMPOISONNEUSE',
    label: "L'Empoisonneuse",
    rename: "L'Empoisonneuse",
    emoji: '☠️',
    note: "Peut utiliser une ou ses deux potions de mort.",
    desc: "Possède deux potions qui tuent toutes les deux. Joue chaque nuit, après les Loups-Garous et avant le Loup Blanc. Peut utiliser les deux la même nuit."
  }, {
    key: 'ALCHIMISTE',
    label: "L'Alchimiste",
    rename: "L'Alchimiste",
    emoji: '⚗️',
    note: "Voit la victime des Loups. Peut boire une ou deux de ses quatre potions.",
    desc: "Possède 4 potions : Vie (sauve la victime des Loups), Mort (tue un joueur), Sommeil (le joueur ne vote pas le lendemain) et Vérité (découvre le rôle d'un joueur). Elle n'a droit qu'à 2 potions dans toute la partie, les autres sont perdues. Peut en boire 2 la même nuit."
  }, {
    key: 'GUERISSEUSE',
    label: 'La Guérisseuse',
    rename: 'La Guérisseuse',
    emoji: '💚',
    note: "Voit les victimes des Loups. Peut utiliser une ou ses deux potions de vie.",
    desc: "Possède deux potions de vie. Joue chaque nuit, après les Loups-Garous et avant le Loup Blanc. Peut utiliser les deux la même nuit."
  }]
};
const varList = rk => {
  const v = VARIANTS[rk];
  return !v ? [] : Array.isArray(v) ? v : [v];
};
const getVar = (rk, v) => {
  if (!v || !v[rk]) return null;
  const L = varList(rk);
  if (!L.length) return null;
  return v[rk] === true ? L[0] : L.find(x => x.key === v[rk]) || L[0];
};
const hasVar = (rk, v, key) => {
  const g = getVar(rk, v);
  return !!g && (!key || g.key === key);
};
const roleName = (rk, v) => getVar(rk, v)?.rename || ROLES[rk]?.name;
const roleEmoji = (rk, v) => getVar(rk, v)?.emoji || ROLES[rk]?.emoji;
const roleDesc = (rk, v) => getVar(rk, v)?.desc || ROLES[rk]?.desc;
const roleTeam = (rk, v) => getVar(rk, v)?.team || ROLES[rk]?.team;
let CURV = {};
const ALCH_POTIONS = [{
  k: 'VIE',
  f: 'alchLife',
  e: '💚',
  l: 'Vie'
}, {
  k: 'MORT',
  f: 'alchDeath',
  e: '☠️',
  l: 'Mort'
}, {
  k: 'SOMMEIL',
  f: 'alchSleep',
  e: '💤',
  l: 'Sommeil'
}, {
  k: 'VERITE',
  f: 'alchTruth',
  e: '🔍',
  l: 'Vérité'
}];
const alchLabel = k => ALCH_POTIONS.find(x => x.k === k)?.l || k;
const campOf = p => {
  if (isWolf(p)) return 'loups';
  if (p && p.role === 'LOUP_BLANC') return 'village';
  return roleTeam(p.role, CURV) === 'solo' ? 'solo-' + p.id : 'village';
};
const CARD_FIELDS = ['role', 'team', 'potionLifeUsed', 'potionDeathUsed', 'potionsUsed', 'alchUsed', 'foxPower', 'infectUsed', 'singeUsed', 'marionnetteUsed', 'trapUsed', 'lastTrap', 'vegHuntUsed', 'shotUsed', 'angelTarget', 'model', 'turnedWolf', 'sageUsed', 'quillHit', 'aurLifeUsed', 'ancienLifeUsed'];
const sorcEarly = v => ['EMPOISONNEUSE', 'GUERISSEUSE'].includes(getVar('SORCIERE', v)?.key);
const EVERY_NIGHT = [{
  role: 'POUPEE',
  name: 'Poupée',
  emoji: '🧸'
}, {
  role: 'NOCTAMBULE',
  name: 'Noctambule'
}, {
  role: 'LOVER',
  name: 'Amoureux',
  emoji: '💞'
}, {
  role: 'VOLEUR',
  name: 'Miroir',
  pick: true
}, {
  role: 'COMEDIEN',
  name: 'Comédien'
}, {
  role: 'SINGE_SAVANT',
  name: 'Singe Savant'
}, {
  role: 'VOYANTE',
  name: 'Voyante'
}, {
  role: 'CORBEAU',
  name: 'Corbeau'
}, {
  role: 'SALVATORE',
  name: 'Salvateur'
}, {
  role: 'TRAPPEUR',
  name: 'Trappeur'
}, {
  role: 'LOUP',
  name: 'Tous les Loups'
}, {
  role: 'LOUP_VEGAN',
  name: 'Loup Vegan'
}, {
  role: 'PUISSANTE_MERE',
  name: 'Mère des Loups'
}, {
  role: 'INFECT_PERE',
  name: 'Infect Père'
}, {
  role: 'GRAND_MECHANT_LOUP',
  name: 'Grand Méchant Loup'
}, {
  role: 'SORCIERE',
  name: 'Sorcière',
  pos: 'early'
}, {
  role: 'LOUP_BLANC',
  name: 'Loup Blanc'
}, {
  role: 'RENARD',
  name: 'Renard'
}, {
  role: 'SORCIERE',
  name: 'Sorcière',
  pos: 'late'
}, {
  role: 'JOUEUR_FLUTE',
  name: 'Joueur de Flûte'
}, {
  role: 'CHARMED',
  name: 'Joueurs Charmés'
}, {
  role: 'COLOSSE',
  name: 'Colosse (si dévoré)'
}];
const FIRST_NIGHT = [{
  role: 'NOCTAMBULE',
  name: 'Noctambule',
  note: 'Choisit chez qui il va dormir cette nuit.'
}, {
  role: 'VILLAGEOIS',
  name: 'Simple Villageois',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'ANCIEN',
  name: 'Ancien',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'CHASSEUR',
  name: 'Chasseur',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'ANGE',
  name: 'Ange',
  note: 'Objectif : se faire éliminer par vote au 1er tour.'
}, {
  role: 'ANGE_DECHU',
  name: 'Ange Déchu',
  note: 'Désigne secrètement une victime.'
}, {
  role: 'CHEVALIER',
  name: "Chevalier à l'épée rouillée",
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'BOUC',
  name: 'Bouc Émissaire',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'PETITE_FILLE',
  name: 'Petite Fille',
  note: 'Elle peut espionner les loups en entrouvrant les yeux.'
}, {
  role: 'IDIOT',
  name: 'Idiot du village',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'MARIONNETTISTE',
  name: 'Marionnettiste',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'SERVANTE',
  name: 'Servante Dévouée',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'COLOSSE',
  name: 'Colosse',
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'CHIEN_LOUP',
  name: 'Chien-Loup',
  note: 'Choisit son camp : loups ou village.'
}, {
  role: 'VOLEUR',
  name: 'Voleur',
  note: 'Choisit une des 2 cartes non distribuées.'
}, {
  role: 'COMEDIEN',
  name: 'Comédien',
  note: 'Choisit un pouvoir parmi les cartes au centre.'
}, {
  role: 'CUPIDON',
  name: 'Cupidon',
  note: 'Désigne 2 amoureux. Ils se réveilleront ensuite.'
}, {
  role: 'LOVER',
  name: 'Les Amoureux',
  note: 'Les deux amoureux se reconnaissent mutuellement.'
}, {
  role: 'JUGE_BEGUE',
  name: 'Juge Bègue',
  note: 'Fait un signe secret au meneur.'
}, {
  role: 'DEUX_SOEURS',
  name: 'Deux Sœurs',
  note: 'Se reconnaissent. Elles sont toutes du village.'
}, {
  role: 'TROIS_FRERES',
  name: 'Trois Frères',
  note: 'Se reconnaissent. Ils sont tous du village.'
}, {
  role: 'ENFANT_SAUVAGE',
  name: 'Enfant Sauvage',
  note: 'Choisit son modèle en pointant du doigt.'
}, {
  role: 'MONTREUR_OURS',
  name: "Montreur d'Ours",
  note: 'Se réveille et prend connaissance de son rôle.'
}, {
  role: 'CORBEAU',
  name: 'Corbeau',
  note: 'Désigne un joueur qui aura +2 voix au prochain vote.'
}, {
  role: 'SALVATORE',
  name: 'Salvateur',
  note: 'Désigne un joueur à protéger cette nuit.'
}, {
  role: 'TRAPPEUR',
  name: 'Trappeur',
  note: 'Pose son piège devant une maison.'
}, {
  role: 'LOUP',
  name: 'Tous les Loups-Garous',
  note: 'Se réveillent, se reconnaissent, et choisissent leur victime.'
}, {
  role: 'LOUP_VEGAN',
  name: 'Loup Vegan',
  note: 'Se réveille seul et lèche un joueur.'
}, {
  role: 'PUISSANTE_MERE',
  name: 'Puissante Mère des Loups',
  note: 'Se réveille seule et retire son pouvoir à un Villageois.'
}, {
  role: 'INFECT_PERE',
  name: 'Infect Père des Loups',
  note: 'Peut transformer la victime en loup (1 fois par partie).'
}, {
  role: 'LEURRE_INFECT',
  name: 'Réveil Infecté',
  note: 'Réveillez discrètement la personne infectée par l\'Infect Père.',
  emoji: '🦠'
}, {
  role: 'GRAND_MECHANT_LOUP',
  name: 'Grand Méchant Loup',
  note: "Peut désigner une 2ème victime tant qu'aucun loup n'est mort."
}, {
  role: 'SORCIERE',
  name: 'Sorcière',
  note: 'Voit la victime des loups. Peut utiliser ses potions.',
  pos: 'early'
}, {
  role: 'LOUP_BLANC',
  name: 'Loup Blanc',
  note: 'Se réveille seul pour découvrir son rôle. Il pourra tuer un joueur de son choix une nuit sur deux, à partir de la 2e nuit.'
}, {
  role: 'SORCIERE',
  name: 'Sorcière',
  note: 'Voit la victime des loups. Peut utiliser ses potions.',
  pos: 'late'
}, {
  role: 'JOUEUR_FLUTE',
  name: 'Joueur de Flûte',
  note: 'Enchante 2 joueurs de son choix.'
}, {
  role: 'CHARMED',
  name: 'Joueurs Charmés',
  note: 'Les joueurs charmés se reconnaissent.'
}, {
  role: 'VOYANTE',
  name: 'Voyante',
  note: "Regarde secrètement la carte d'un joueur."
}, {
  role: 'RENARD',
  name: 'Renard',
  note: 'Peut inspecter 3 joueurs adjacents.'
}, {
  role: 'SINGE_SAVANT',
  name: 'Singe Savant',
  note: 'Sort-il de sa cage cette nuit ? Une seule fois dans la partie.'
}, {
  role: 'COLOSSE_RIPOSTE',
  name: 'Colosse',
  note: "Uniquement s'il a été dévoré par les Loups cette nuit."
}];
const isWolf = p => !!p && (ROLES[p.role]?.team === 'loups' || p.role === 'LOUP_BLANC' && !hasVar('LOUP_BLANC', CURV) || p.role === 'LOUP_VEGAN' || p.isInfected || p.role === 'CHIEN_LOUP' && p.team === 'loups' || p.role === 'ENFANT_SAUVAGE' && p.turnedWolf);
const PACK_ROLES = ['LOUP', 'GRAND_MECHANT_LOUP', 'INFECT_PERE', 'PUISSANTE_MERE', 'LOUP_BLANC', 'LOUP_VEGAN'];
const SPECIAL_WOLVES = PACK_ROLES.filter(r => r !== 'LOUP');
const packRoles = () => hasVar('LOUP_BLANC', CURV) ? PACK_ROLES.filter(r => r !== 'LOUP_BLANC') : PACK_ROLES;
const isAurore = p => !!p && p.role === 'LOUP_BLANC' && hasVar('LOUP_BLANC', CURV);
const isRealWolf = p => isWolf(p) && (p.role !== 'LOUP_VEGAN' || !!p.isInfected);
const mkP = id => ({
  id,
  name: `Joueur ${id}`,
  role: null,
  alive: true,
  isInfected: false,
  team: null,
  turnedWolf: false,
  lover: false,
  loverId: null,
  bearGrowl: false,
  protected: false,
  enchanted: false,
  model: null,
  potionLifeUsed: false,
  potionDeathUsed: false,
  foxPower: true,
  angelTarget: null,
  infectUsed: false,
  singeUsed: false,
  marionnetteUsed: false,
  mute: false,
  powerless: false,
  doll: false,
  voteImmune: false,
  potionsUsed: 0,
  vegHuntUsed: false,
  trapUsed: false,
  lastTrap: null,
  alchUsed: [],
  noVote: false,
  noVoteBy: null,
  sageUsed: false,
  sageSuspect: false,
  quillHit: null,
  aurLifeUsed: false
});
const mkNA = () => ({
  rustyWolf: null,
  wolfVictim: null,
  corbeauTarget: null,
  salvateurTarget: null,
  potionLifeUsed: false,
  potionDeathTarget: null,
  voyanteTarget: null,
  loupBlancTarget: null,
  renardTargets: [null, null, null],
  infectTransform: false,
  gmgVictim: null,
  newEnchanted: [null, null],
  singeOut: false,
  singeTargets: [],
  mereTarget: null,
  colosseTarget: null,
  divorce: false,
  divorceLoser: null,
  dollTo: null,
  noctTarget: null,
  poisonTargets: [],
  healTargets: [],
  vegLick: null,
  trapTarget: null,
  trapWolf: null,
  alchLife: null,
  alchDeath: null,
  alchSleep: null,
  alchTruth: null,
  fouineTargets: [],
  pickTarget: null,
  pickUndo: null
});
const hasVillagePower = p => !!p && !!p.role && roleTeam(p.role, CURV) === 'village' && p.role !== 'VILLAGEOIS' && !isWolf(p);
const lostPower = (p, na) => !!p && (!!p.powerless || !!na && na.mereTarget === p.id && hasVillagePower(p));
const isPowerless = (p, na) => !!p && (p.powerless || !!na && na.mereTarget === p.id && hasVillagePower(p) || !!na && !!na.noctTarget && na.noctTarget === p.id);
const actor = (players, rk) => {
  const L = players.filter(p => p.role === rk && p.alive),
    ok = p => !p.powerless && !p.isInfected;
  return L.find(p => ok(p) && !p.pickFrom) || L.find(ok) || L.find(p => !p.pickFrom) || L[0] || null;
};
const cantAct = (p, na) => !!p && (!!p.powerless || !!p.isInfected || !!na.noctTarget && na.noctTarget === p.id && p.role !== 'NOCTAMBULE' || na.mereTarget === p.id && hasVillagePower(p) && ['SORCIERE', 'RENARD'].includes(p.role));
const cleanNA = (players, na0) => {
  const na = {
    ...mkNA(),
    ...na0
  };
  const live = id => players.some(p => p.id === id && p.alive);
  const off = rk => {
    const a = actor(players, rk);
    return !!a && cantAct(a, na);
  };
  const one = ks => ks.forEach(k => {
    if (na[k] && !live(na[k])) na[k] = null;
  });
  one(['wolfVictim', 'corbeauTarget', 'salvateurTarget', 'potionDeathTarget', 'voyanteTarget', 'loupBlancTarget', 'gmgVictim', 'mereTarget', 'colosseTarget', 'divorceLoser', 'dollTo', 'noctTarget', 'vegLick', 'trapTarget', 'alchLife', 'alchDeath', 'alchSleep', 'alchTruth']);
  na.renardTargets = (na.renardTargets || []).map(id => id && live(id) ? id : null);
  na.newEnchanted = (na.newEnchanted || []).map(id => id && live(id) ? id : null);
  na.fouineTargets = (na.fouineTargets || []).filter(live);
  na.singeTargets = (na.singeTargets || []).filter(t => live(t.id));
  na.poisonTargets = (na.poisonTargets || []).filter(live);
  if (off('NOCTAMBULE')) na.noctTarget = null;
  if (off('PUISSANTE_MERE')) na.mereTarget = null;
  if (off('SALVATORE')) na.salvateurTarget = null;
  if (off('TRAPPEUR')) na.trapTarget = null;
  if (off('CORBEAU')) na.corbeauTarget = null;
  if (off('VOYANTE')) na.voyanteTarget = null;
  if (off('RENARD')) {
    na.renardTargets = [null, null, null];
    na.fouineTargets = [];
  }
  if (off('INFECT_PERE') || !na.wolfVictim) na.infectTransform = false;
  if (off('GRAND_MECHANT_LOUP') || na.gmgVictim === na.wolfVictim) na.gmgVictim = null;
  if (off('LOUP_BLANC')) na.loupBlancTarget = null;
  if (off('LOUP_VEGAN')) na.vegLick = null;
  if (off('JOUEUR_FLUTE')) na.newEnchanted = [null, null];
  if (off('SINGE_SAVANT')) {
    na.singeOut = false;
    na.singeTargets = [];
  }
  if (off('SORCIERE')) Object.assign(na, {
    potionLifeUsed: false,
    potionDeathTarget: null,
    poisonTargets: [],
    healTargets: [],
    alchLife: null,
    alchDeath: null,
    alchSleep: null,
    alchTruth: null
  });
  const eaten = [na.wolfVictim, na.gmgVictim].filter(Boolean);
  if (!na.wolfVictim) na.potionLifeUsed = false;
  na.healTargets = (na.healTargets || []).filter(id => eaten.includes(id));
  if (!eaten.includes(na.alchLife)) na.alchLife = null;
  if (!na.divorce) na.divorceLoser = null;
  return na;
};
const killDay = (prev, id, day) => {
  const pl = prev.find(p => p.id === id);
  if (!pl || !pl.alive) return prev;
  const gone = new Set([id]);
  if (pl.lover && pl.loverId && prev.find(p => p.id === pl.loverId)?.alive) gone.add(pl.loverId);
  return prev.map(p => gone.has(p.id) ? {
    ...p,
    alive: false,
    diedNight: null,
    diedDay: day,
    killedBy: p.id === id ? null : id
  } : p.role === 'ENFANT_SAUVAGE' && p.alive && !p.turnedWolf && gone.has(p.model) ? {
    ...p,
    turnedWolf: true,
    team: 'loups',
    turnedBy: id
  } : p);
};
const parceQue = r => (/^[aeiouéèêh]/i.test(r) ? "Parce qu'" : 'Parce que ') + r;
const lifeUseless = (players, na, id) => {
  if (!id) return null;
  const o = computeNight(players, {
    ...na,
    potionLifeUsed: false,
    alchLife: null,
    healTargets: []
  });
  if (id === na.wolfVictim) {
    if (o.wolfTrapped) return 'sa maison est piégée par le Trappeur';
    if (o.saved) return 'il est protégé par le Salvateur';
    if (o.infected) return "il a été infecté par l'Infect Père (il ne meurt pas, il devient loup)";
  }
  if (id === na.gmgVictim && o.gmgHealed) return o.trapTriggered && o.trapAt === id ? 'sa maison est piégée par le Trappeur' : 'il est protégé par le Salvateur';
  return null;
};
const infectBlock = (players, na) => {
  if (!na.wolfVictim) return null;
  const o = computeNight(players, {
    ...na,
    infectTransform: true
  });
  if (o.infected) return null;
  const v = na.wolfVictim;
  if (o.trapTriggered && o.trapAt === v) return "sa maison est piégée par le Trappeur : l'attaque échoue";
  if (na.salvateurTarget === v && !hasVar('SALVATORE', CURV)) return 'il est protégé par le Salvateur';
  return "l'attaque des loups échoue";
};
const computeNight = (players, na0) => {
  const na = cleanNA(players, na0);
  const passive = p => !!p && !p.isInfected && !isPowerless(p, na);
  const find = id => players.find(p => p.id === id);
  const avocat = hasVar('SALVATORE', CURV);
  const heals = [...(na.healTargets || []), ...(na.alchLife ? [na.alchLife] : [])];
  const trapper = (a => a && !a.trapUsed ? a : null)(actor(players, 'TRAPPEUR'));
  const trapAt = trapper && na.trapTarget ? na.trapTarget : null;
  const packAttack = !!trapAt && na.wolfVictim === trapAt;
  const gmgAttack = !!trapAt && !packAttack && na.gmgVictim === trapAt;
  const lbAttack = !!trapAt && !packAttack && !gmgAttack && na.loupBlancTarget === trapAt;
  let trapWolf = null,
    trapTies = [];
  if (packAttack) {
    const alive = players.filter(p => p.alive),
      n = alive.length,
      i = alive.findIndex(p => p.id === trapAt);
    const cands = alive.filter(p => isRealWolf(p) && p.id !== trapAt).map(p => {
      const j = alive.findIndex(x => x.id === p.id);
      const d = Math.abs(j - i);
      return {
        id: p.id,
        d: Math.min(d, n - d)
      };
    });
    if (cands.length) {
      const m = Math.min(...cands.map(c => c.d));
      trapTies = cands.filter(c => c.d === m).map(c => c.id);
      trapWolf = trapTies.includes(na.trapWolf) ? na.trapWolf : trapTies[0];
    }
  }
  if (gmgAttack) trapWolf = actor(players, 'GRAND_MECHANT_LOUP')?.id || null;
  if (lbAttack) trapWolf = actor(players, 'LOUP_BLANC')?.id || null;
  const trapTriggered = packAttack || gmgAttack || lbAttack;
  const wolfTrapped = packAttack && na.wolfVictim === trapAt;
  const saved = !avocat && !wolfTrapped && !!(na.salvateurTarget && na.wolfVictim && na.salvateurTarget === na.wolfVictim);
  const psaved = !!(na.wolfVictim && (na.potionLifeUsed || heals.includes(na.wolfVictim)));
  const infected = !!(na.infectTransform && na.wolfVictim && !saved && !wolfTrapped);
  const dead = new Set();
  const isMarion = id => {
    const p = find(id);
    return p.role === 'MARIONNETTISTE' && !p.marionnetteUsed && passive(p);
  };
  const puppets = [];
  const wolfKill = na.wolfVictim && !saved && !psaved && !na.infectTransform && !wolfTrapped ? na.wolfVictim : null;
  if (wolfKill) {
    if (isMarion(wolfKill)) puppets.push(wolfKill);else dead.add(wolfKill);
  }
  const prot = !avocat && na.salvateurTarget ? na.salvateurTarget : null;
  const gmgHealed = !!(na.gmgVictim && (heals.includes(na.gmgVictim) || gmgAttack && na.gmgVictim === trapAt || na.gmgVictim === prot));
  if (na.gmgVictim && !gmgHealed) {
    if (isMarion(na.gmgVictim) && !puppets.includes(na.gmgVictim)) puppets.push(na.gmgVictim);else dead.add(na.gmgVictim);
  }
  const aur = players.find(p => isAurore(p) && !p.aurLifeUsed && passive(p) && dead.has(p.id));
  let aurHit = null;
  if (aur) {
    dead.delete(aur.id);
    aurHit = aur.id;
  }
  if (na.potionDeathTarget) dead.add(na.potionDeathTarget);
  (na.poisonTargets || []).forEach(id => {
    if (id) dead.add(id);
  });
  if (na.alchDeath) dead.add(na.alchDeath);
  const lbSaved = !!(na.loupBlancTarget && !lbAttack && na.loupBlancTarget === prot);
  const lbPuppet = !!(na.loupBlancTarget && !lbAttack && !lbSaved && isMarion(na.loupBlancTarget) && !puppets.includes(na.loupBlancTarget));
  if (lbPuppet) puppets.push(na.loupBlancTarget);else if (na.loupBlancTarget && !lbAttack && !lbSaved) dead.add(na.loupBlancTarget);
  if (trapWolf) dead.add(trapWolf);
  const anc = !hasVar('ANCIEN', CURV) ? players.find(p => p.role === 'ANCIEN' && dead.has(p.id) && !p.ancienLifeUsed && passive(p)) : null;
  let ancHit = null;
  if (anc && dead.has(anc.id)) {
    const eaten = anc.id === wolfKill || anc.id === na.gmgVictim && !gmgHealed || anc.id === na.loupBlancTarget && !lbAttack && !lbSaved;
    const poisoned = anc.id === na.potionDeathTarget || (na.poisonTargets || []).includes(anc.id) || anc.id === na.alchDeath || anc.id === trapWolf;
    if (eaten && !poisoned) {
      dead.delete(anc.id);
      ancHit = anc.id;
    }
  }
  const rustyDead = players.filter(p => p.alive && p.rustyDoom).map(p => p.id);
  rustyDead.forEach(id => dead.add(id));
  const divLoser = na.divorce && na.divorceLoser ? find(na.divorceLoser) : null;
  const divorced = divLoser && divLoser.lover ? [divLoser.id, divLoser.loverId] : [];
  if (divLoser) dead.add(divLoser.id);
  const singe = actor(players, 'SINGE_SAVANT');
  let singeDied = null;
  if (singe && na.singeOut && (na.singeTargets || []).some(t => t.wolf === true)) {
    dead.add(singe.id);
    singeDied = singe.id;
  }
  const colosse = players.find(p => p.role === 'COLOSSE' && dead.has(p.id) && passive(p) && (p.id === wolfKill || p.id === na.gmgVictim && !gmgHealed));
  const colosseDevoured = !!colosse;
  let colosseKill = null;
  if (colosseDevoured && na.colosseTarget) {
    dead.add(na.colosseTarget);
    colosseKill = na.colosseTarget;
  }
  const lovers = [];
  [...dead].forEach(id => {
    const p = find(id);
    if (p && p.lover && p.loverId && !divorced.includes(p.id)) {
      const o = find(p.loverId);
      if (o && o.alive && !dead.has(o.id)) {
        dead.add(o.id);
        lovers.push(o.id);
      }
    }
  });
  const eatenBy = id => id === wolfKill || id === na.gmgVictim && !gmgHealed;
  const chev = players.find(p => p.role === 'CHEVALIER' && dead.has(p.id) && eatenBy(p.id) && passive(p));
  const quillHit = chev && hasVar('CHEVALIER', CURV) ? chev.id : null;
  let rustyTarget = null,
    rustyCands = [];
  if (chev && !quillHit) {
    const alive = players.filter(p => p.alive),
      n = alive.length,
      i = alive.findIndex(p => p.id === chev.id);
    rustyCands = alive.filter(p => isRealWolf(p) && !dead.has(p.id)).map(p => p.id);
    let near = null;
    for (let k = 1; k < n && !near; k++) {
      const q = alive[(i + k) % n];
      if (rustyCands.includes(q.id)) near = q.id;
    }
    rustyTarget = rustyCands.includes(na.rustyWolf) ? na.rustyWolf : near;
  }
  const hunter = !hasVar('CHASSEUR', CURV) ? players.find(p => p.role === 'CHASSEUR' && dead.has(p.id) && passive(p)) : null;
  return {
    dead: [...dead],
    quillHit,
    hunter: hunter?.id || null,
    aurHit,
    ancHit,
    rustyDead,
    rustyTarget,
    rustyCands,
    lbSaved,
    saved,
    psaved,
    gmgHealed,
    wolfTrapped,
    trapTriggered,
    trapWolf,
    trapTies,
    trapAt,
    infected,
    wolfKill,
    puppets,
    lbPuppet,
    singeDied,
    colosse: colosse?.id || null,
    colosseDevoured,
    colosseKill,
    loverDeaths: lovers,
    divorceLoser: divLoser?.id || null,
    divorcedIds: divorced
  };
};
const computeWinner = (players, nightCount) => {
  if (nightCount <= 1 || !players.some(p => p.role)) return null;
  const alive = players.filter(p => p.alive);
  const names = l => l.map(p => p.name).join(', ');
  const anns = hasVar('PETITE_FILLE', CURV) ? players.filter(p => p.role === 'PETITE_FILLE' && !p.isInfected) : [];
  const holder = players.find(p => p.doll);
  if (anns.some(a => a.alive) && holder && !holder.alive) return {
    key: 'ann',
    cls: 'solo',
    emoji: '🧸',
    title: anns.length > 1 ? "Victoire des Annabelle" : "Victoire d'Annabelle",
    sub: `${holder.name}, porteur de la poupée, est mort alors qu'${names(anns.filter(a => a.alive))} ${anns.filter(a => a.alive).length > 1 ? 'sont' : 'est'} en vie.`
  };
  const ange = players.find(p => p.role === 'ANGE');
  if (ange && !ange.alive && ange.diedDay === 2 && ange.votedOut) return {
    key: 'ange',
    cls: 'solo',
    emoji: '😇',
    title: "Victoire de l'Ange",
    sub: `${ange.name} a été éliminé par le vote dès le premier jour.`
  };
  const dechu = players.find(p => p.role === 'ANGE_DECHU' && p.alive && !p.isInfected && p.angelTarget);
  const cible = dechu && players.find(p => p.id === dechu.angelTarget);
  if (cible && !cible.alive && (cible.diedNight === 1 || cible.diedDay === 2)) return {
    key: 'dechu',
    cls: 'solo',
    emoji: '😈',
    title: "Victoire de l'Ange Déchu",
    sub: `Sa victime secrète, ${cible.name}, est morte au premier tour.`
  };
  const campSolo = rk => {
    const h = alive.filter(p => p.role === rk && !p.isInfected);
    const ids = new Set(h.map(p => p.id));
    h.forEach(p => {
      if (p.lover && p.loverId) ids.add(p.loverId);
    });
    return ids;
  };
  const flutes = alive.filter(p => p.role === 'JOUEUR_FLUTE' && !p.isInfected);
  const fluteCamp = campSolo('JOUEUR_FLUTE');
  if (flutes.length && alive.length > flutes.length && alive.filter(p => !fluteCamp.has(p.id)).every(p => p.enchanted)) return {
    key: 'flute',
    cls: 'solo',
    emoji: '🎵',
    title: flutes.length > 1 ? 'Victoire des Joueurs de Flûte' : 'Victoire du Joueur de Flûte',
    sub: `Tous les survivants sont enchantés par ${names(flutes)}.`
  };
  if (alive.length === 0) return {
    key: 'none',
    cls: 'none',
    emoji: '🪦',
    title: 'Personne ne survit',
    sub: 'Tout le village a péri.'
  };
  if (alive.length === 2 && alive[0].lover && alive[0].loverId === alive[1].id) return {
    key: 'lovers',
    cls: 'lovers',
    emoji: '💞',
    title: 'Victoire des Amoureux',
    sub: `${names(alive)} sont les derniers survivants.`
  };
  const lb = alive.find(p => p.role === 'LOUP_BLANC' && !p.isInfected);
  const lbCamp = campSolo('LOUP_BLANC');
  if (lb && alive.every(p => lbCamp.has(p.id))) {
    const n = alive.filter(p => p.role === 'LOUP_BLANC').length,
      withLover = alive.some(p => p.role !== 'LOUP_BLANC');
    const who = n > 1 ? hasVar('LOUP_BLANC', CURV) ? "Loups de l'Aurore" : 'Loups Blancs' : roleName('LOUP_BLANC', CURV);
    return {
      key: 'lb',
      cls: 'solo',
      emoji: roleEmoji('LOUP_BLANC', CURV),
      title: `Victoire ${n > 1 ? 'des' : 'du'} ${who}${withLover ? n > 1 ? ' et de leur amoureux' : ' et de son amoureux' : ''}`,
      sub: alive.length > 1 ? `${names(alive)} sont les derniers survivants.` : `${lb.name} est le dernier survivant.`
    };
  }
  if (!players.some(isRealWolf) && !players.some(isAurore)) return null;
  const wolves = alive.filter(isRealWolf);
  if (wolves.length === 0 && !lb) return {
    key: 'village',
    cls: 'village',
    emoji: '🌿',
    title: 'Victoire du Village',
    sub: 'Tous les Loups-Garous ont été éliminés.'
  };
  if (wolves.length === alive.length && !lb) return {
    key: 'wolves',
    cls: 'wolves',
    emoji: '🐺',
    title: 'Victoire des Loups-Garous',
    sub: 'Il ne reste plus aucun villageois.'
  };
  return null;
};
const PX_LOGO = 'data:image/png;base64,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';
function BrandLogo({
  theme,
  onTap
}) {
  return React.createElement("div", {
    className: "brand"
  }, React.createElement("div", {
    onClick: onTap,
    style: {
      cursor: 'default'
    }
  }, theme === 'arcade' ? React.createElement("img", {
    src: PX_LOGO,
    className: "brand-art brand-px",
    alt: ""
  }) : React.createElement("svg", {
    viewBox: "30 30 452 470",
    className: "brand-art",
    "aria-hidden": "true"
  }, React.createElement("defs", null, React.createElement("radialGradient", {
    id: "bl-mn",
    cx: "40%",
    cy: "36%",
    r: "72%"
  }, React.createElement("stop", {
    offset: "0",
    style: {
      stopColor: 'var(--moon1)'
    }
  }), React.createElement("stop", {
    offset: ".62",
    style: {
      stopColor: 'var(--moon2)'
    }
  }), React.createElement("stop", {
    offset: "1",
    style: {
      stopColor: 'var(--moon3)'
    }
  })), React.createElement("radialGradient", {
    id: "bl-gl",
    cx: "50%",
    cy: "50%",
    r: "50%"
  }, React.createElement("stop", {
    offset: ".5",
    style: {
      stopColor: 'var(--mglow1)',
      stopOpacity: .5
    }
  }), React.createElement("stop", {
    offset: "1",
    style: {
      stopColor: 'var(--mglow2)',
      stopOpacity: 0
    }
  })), React.createElement("radialGradient", {
    id: "bl-re",
    cx: "50%",
    cy: "50%",
    r: "50%"
  }, React.createElement("stop", {
    offset: "0",
    stopColor: "#ffe3e8"
  }), React.createElement("stop", {
    offset: ".45",
    stopColor: "#ff6b81"
  }), React.createElement("stop", {
    offset: "1",
    stopColor: "#ff6b81",
    stopOpacity: "0"
  })), React.createElement("linearGradient", {
    id: "bl-fd",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "0"
  }, React.createElement("stop", {
    offset: "0",
    stopColor: "#fff",
    stopOpacity: "0"
  }), React.createElement("stop", {
    offset: ".18",
    stopColor: "#fff"
  }), React.createElement("stop", {
    offset: ".82",
    stopColor: "#fff"
  }), React.createElement("stop", {
    offset: "1",
    stopColor: "#fff",
    stopOpacity: "0"
  })), React.createElement("mask", {
    id: "bl-mk"
  }, React.createElement("rect", {
    x: "0",
    y: "0",
    width: "512",
    height: "512",
    fill: "url(#bl-fd)"
  }))), React.createElement("g", {
    mask: "url(#bl-mk)"
  }, React.createElement("circle", {
    cx: "262",
    cy: "232",
    r: "200",
    fill: "url(#bl-gl)"
  }), React.createElement("circle", {
    cx: "262",
    cy: "232",
    r: "152",
    fill: "url(#bl-mn)"
  }), React.createElement("circle", {
    cx: "318",
    cy: "170",
    r: "22",
    fill: "var(--moon3)",
    opacity: ".35"
  }), React.createElement("circle", {
    cx: "352",
    cy: "252",
    r: "13",
    fill: "var(--moon3)",
    opacity: ".3"
  }), React.createElement("circle", {
    cx: "292",
    cy: "300",
    r: "10",
    fill: "var(--moon3)",
    opacity: ".28"
  }), React.createElement("circle", {
    cx: "160",
    cy: "262",
    r: "9",
    fill: "var(--moon3)",
    opacity: ".25"
  }), React.createElement("path", {
    d: "M54 512 L54 470 L76 446 L104 428 L132 410 L156 398 L184.0 376.4 L187.0 375.4 L188.2 375.4 L189.4 375.4 L190.6 375.1 L191.8 375.1 L193.0 375.1 L194.2 379.9 L195.4 380.8 L196.6 380.5 L197.8 380.5 L199.0 380.5 L200.2 381.1 L201.4 380.8 L202.6 380.5 L203.8 380.5 L205.0 380.2 L206.2 380.2 L207.4 380.2 L208.6 380.2 L209.8 380.2 L211.0 379.9 L212.2 379.6 L213.4 379.6 L214.6 379.6 L215.8 381.4 L217.0 381.7 L218.2 382.0 L219.4 385.9 L220.6 385.9 L221.8 386.2 L223.0 386.2 L224.2 386.2 L225.4 386.2 L226.6 386.5 L227.8 388.0 L229.0 388.6 L230.2 388.9 L231.4 389.2 L232.6 389.5 L233.8 389.8 L235.0 389.8 L236.2 390.1 L237.4 390.1 L238.6 390.1 L239.8 389.8 L241.0 389.5 L242.2 389.2 L243.4 388.9 L244.6 388.6 L245.8 388.6 L247.0 388.6 L248.2 388.6 L249.4 388.6 L250.6 388.6 L251.8 388.6 L253.0 388.6 L254.2 390.7 L255.4 390.7 L256.6 390.7 L257.8 390.7 L259.0 391.0 L260.2 391.0 L261.4 391.0 L262.6 390.7 L263.8 390.7 L265.0 390.4 L266.2 390.4 L267.4 390.1 L268.6 390.1 L269.8 389.8 L271.0 389.8 L272.2 389.5 L273.4 389.5 L274.6 389.2 L275.8 388.9 L277.0 388.9 L278.2 388.9 L279.4 390.1 L280.6 390.1 L281.8 390.1 L283.0 390.4 L284.2 390.1 L285.4 389.8 L286.6 389.5 L287.8 388.9 L289.0 388.6 L290.2 388.3 L291.4 387.7 L292.6 387.4 L293.8 387.1 L295.0 387.1 L296.2 387.1 L297.4 387.7 L298.6 388.3 L299.8 388.0 L301.0 387.7 L302.2 387.7 L303.4 387.4 L304.6 387.1 L305.8 386.8 L307.0 386.5 L308.2 386.2 L309.4 385.6 L310.6 385.3 L311.8 385.0 L313.0 384.7 L314.2 384.4 L315.4 383.8 L316.6 383.5 L317.8 382.9 L319.0 382.9 L320.2 382.9 L321.4 381.7 L322.6 381.7 L323.8 381.7 L325.0 379.6 L326.2 379.6 L327.4 378.7 L328.6 376.9 L329.8 374.5 L331.0 372.1 L332.2 371.8 L333.4 370.9 L334.6 368.8 L335.8 368.8 L337.0 368.8 L343.0 370.8 L368 394 L390 404 L414 416 L440 432 L462 452 L462 512 Z",
    fill: "rgba(var(--deep-rgb),1)"
  }), React.createElement("g", {
    transform: "translate(185.8 154.6) scale(0.3)"
  }, React.createElement("path", {
    d: "M240.0 797.5C240.0 797.1 238.9 797.0 231.7 797.0C223.5 797.0 223.4 797.0 222.7 796.2C222.3 795.8 222.0 795.2 222.0 795.0C222.0 794.3 223.4 793.0 224.1 793.0C224.4 793.0 224.8 792.8 225.0 792.5C225.2 792.3 225.7 792.0 226.1 791.9C226.6 791.9 226.8 791.6 226.8 791.0L226.8 790.2L213.6 790.1C202.2 790.0 200.4 790.1 200.0 790.5C199.7 790.8 199.0 791.0 198.0 791.0C197.0 791.0 196.3 791.2 196.0 791.5C195.7 791.8 195.0 792.0 194.0 792.0C193.0 792.0 192.3 792.2 192.0 792.5C191.7 792.9 190.9 793.0 189.0 793.0C187.1 793.0 186.3 793.1 186.0 793.5C185.7 793.8 184.9 794.0 183.5 794.0C182.1 794.0 181.3 794.2 181.0 794.5C180.7 794.9 179.2 795.0 172.0 795.0C164.8 795.0 163.3 794.9 163.0 794.5C162.7 794.1 161.7 794.0 158.5 794.0C155.3 794.0 154.3 793.9 154.0 793.5C153.7 793.2 152.9 793.0 151.5 793.0C150.1 793.0 149.3 792.8 149.0 792.5C148.8 792.2 148.3 792.0 148.0 792.0C147.7 792.0 147.2 791.8 147.0 791.5C146.7 791.2 146.0 791.0 145.0 791.0C144.0 791.0 143.3 790.8 143.0 790.5C142.7 790.2 142.0 790.0 141.0 790.0C140.0 790.0 139.3 789.8 139.0 789.5C138.8 789.2 138.3 789.0 138.0 789.0C137.7 789.0 137.2 788.8 137.0 788.5C136.8 788.2 136.1 788.0 135.5 788.0C134.6 788.0 133.0 787.0 133.0 786.5C133.0 786.1 134.5 785.0 135.0 785.0C135.6 785.0 137.0 783.8 137.0 783.4C137.0 783.1 136.0 783.0 134.2 783.0C132.1 783.0 131.3 782.9 131.0 782.5C130.7 782.1 129.2 782.0 122.0 782.0C114.8 782.0 113.3 781.9 113.0 781.5C112.7 781.2 111.9 781.0 110.5 781.0C109.1 781.0 108.3 780.8 108.0 780.5C107.8 780.2 107.2 780.0 106.8 780.0C105.9 780.0 105.7 779.2 106.5 778.9C106.8 778.8 107.0 778.4 107.0 778.1C107.0 777.7 107.4 777.0 108.0 776.5C108.5 776.0 109.0 775.3 109.0 775.0C109.0 774.7 109.5 774.0 110.0 773.5C110.5 773.0 111.0 772.3 111.0 772.0C111.0 771.3 109.6 770.0 108.9 770.0C108.6 770.0 108.2 769.8 108.0 769.5C107.8 769.2 107.3 769.0 107.0 769.0C106.7 769.0 106.2 768.8 106.0 768.5C105.7 768.2 104.9 768.0 103.5 768.0C102.1 768.0 101.3 767.8 101.0 767.5C100.7 767.2 100.0 767.0 99.0 767.0C97.8 767.0 97.3 766.8 96.7 766.2C95.9 765.3 95.8 764.4 96.5 764.1C96.8 764.0 97.0 763.6 97.0 763.2C97.0 762.7 97.9 761.6 99.5 760.0C100.9 758.7 102.0 757.5 102.0 757.3C102.0 756.8 101.1 757.0 100.9 757.5C100.8 757.8 100.4 758.0 100.1 758.0C99.7 758.0 99.2 758.2 99.0 758.5C98.8 758.8 98.3 759.0 98.0 759.0C97.7 759.0 97.2 759.2 97.0 759.5C96.7 759.9 95.9 760.0 94.0 760.0C92.1 760.0 91.3 760.1 91.0 760.5C90.7 760.9 89.9 761.0 88.0 761.0C86.1 761.0 85.3 761.1 85.0 761.5C84.7 761.9 83.3 762.0 76.5 762.0C69.7 762.0 68.3 762.1 68.0 762.5C67.7 762.9 66.7 763.0 63.5 763.0C60.3 763.0 59.3 763.1 59.0 763.5C58.7 763.8 57.9 764.0 56.5 764.0C55.1 764.0 54.3 764.2 54.0 764.5C53.7 764.8 52.9 765.0 51.5 765.0C50.1 765.0 49.3 765.2 49.0 765.5C48.7 765.8 47.9 766.0 46.5 766.0C45.0 766.0 44.3 766.2 44.0 766.5C43.8 766.8 43.2 767.0 42.9 766.9C42.3 766.8 42.1 766.5 42.0 765.0C41.9 763.5 41.7 763.2 41.1 763.1C40.8 763.0 40.2 763.2 40.0 763.5C39.7 763.9 38.5 764.0 33.0 764.0C26.6 764.0 26.4 764.0 25.7 763.2C25.3 762.8 25.0 762.2 25.0 762.0C25.0 761.7 24.5 761.0 24.0 760.5C23.4 760.0 23.0 759.3 23.0 759.0C23.0 758.7 22.8 758.2 22.5 758.0C22.2 757.8 22.0 757.1 22.0 756.5C22.0 755.9 21.8 755.2 21.5 755.0C21.2 754.7 21.0 753.9 21.0 752.5C21.0 751.1 21.2 750.3 21.5 750.0C21.8 749.8 22.0 749.0 22.0 748.3C22.0 747.5 22.2 747.0 22.5 746.9C22.8 746.8 23.0 746.4 22.9 745.9C22.8 745.3 22.6 745.2 21.2 745.1C20.1 745.0 19.4 745.1 19.0 745.5C18.5 745.9 17.3 746.0 9.8 745.9L1.2 745.8L1.1 740.1C1.0 735.4 1.1 734.4 1.5 734.0C1.9 733.7 2.0 732.9 2.0 731.0C2.0 729.1 2.1 728.3 2.5 728.0C2.8 727.8 3.0 727.1 3.0 726.5C3.0 725.9 3.2 725.2 3.5 725.0C3.8 724.8 4.0 724.1 4.0 723.5C4.0 722.9 4.2 722.2 4.5 722.0C4.8 721.8 5.0 721.3 5.0 721.0C5.0 720.7 5.2 720.2 5.5 720.0C5.8 719.8 6.0 719.3 6.0 719.0C6.0 718.7 6.2 718.2 6.5 718.0C6.8 717.8 7.0 717.3 7.0 717.0C7.0 716.7 7.2 716.2 7.5 716.0C7.8 715.8 8.0 715.3 8.0 715.0C8.0 714.7 8.2 714.2 8.5 714.0C8.8 713.8 9.0 713.3 9.0 713.0C9.0 712.7 9.2 712.2 9.5 712.0C9.8 711.8 10.0 711.3 10.0 711.0C10.0 710.1 11.4 709.0 12.6 709.0C13.1 709.0 13.8 708.8 14.0 708.5C14.2 708.2 14.9 708.0 15.5 708.0C16.2 708.0 16.8 707.7 17.5 707.0C18.0 706.4 18.7 706.0 19.0 706.0C19.3 706.0 20.0 705.6 20.5 705.0C21.4 704.0 21.5 704.0 25.0 704.0C27.8 704.0 28.7 703.9 29.0 703.5C29.2 703.2 29.7 703.0 30.0 703.0C30.3 703.0 30.8 702.8 31.0 702.5C31.4 702.1 32.9 702.0 41.5 702.0C50.1 702.0 51.6 701.9 52.0 701.5C52.3 701.2 53.0 701.0 54.0 701.0C55.0 701.0 55.7 700.8 56.0 700.5C56.3 700.2 57.0 700.0 58.0 700.0C59.0 700.0 59.7 699.8 60.0 699.5C60.2 699.2 60.9 699.0 61.5 699.0C62.1 699.0 62.8 698.8 63.0 698.5C63.2 698.2 63.7 698.0 64.0 698.0C64.3 698.0 65.0 697.6 65.5 697.0C66.0 696.4 66.7 696.0 67.0 696.0C67.3 696.0 68.7 694.8 70.3 693.2L73.0 690.5L73.0 683.5C73.0 677.6 73.1 676.3 73.5 676.0C73.8 675.7 74.0 675.0 74.0 674.0C74.0 673.0 74.2 672.3 74.5 672.0C74.8 671.7 75.0 671.0 75.0 670.0C75.0 669.0 75.2 668.3 75.5 668.0C75.9 667.7 76.0 666.8 76.0 664.5C76.0 662.2 76.1 661.3 76.5 661.0C76.9 660.7 77.0 659.9 77.0 658.0C77.0 656.1 77.1 655.3 77.5 655.0C77.8 654.8 78.0 654.1 78.0 653.5C78.0 652.9 78.2 652.2 78.5 652.0C78.8 651.8 79.0 651.1 79.0 650.5C79.0 649.9 79.2 649.2 79.5 649.0C79.8 648.8 80.0 648.3 80.0 648.0C80.0 647.7 80.2 647.2 80.5 647.0C80.9 646.6 81.0 642.0 81.0 609.0C81.0 576.0 81.1 571.4 81.5 571.0C82.2 570.4 82.2 563.6 81.5 563.0C81.1 562.7 81.0 561.8 81.0 559.5C81.0 557.2 80.9 556.3 80.5 556.0C80.1 555.7 80.0 554.8 80.0 552.5C80.0 550.2 79.9 549.3 79.5 549.0C79.1 548.7 79.0 547.9 79.0 546.0C79.0 544.1 78.9 543.3 78.5 543.0C78.1 542.7 78.0 541.9 78.0 540.0C78.0 538.1 77.9 537.3 77.5 537.0C77.2 536.7 77.0 536.0 77.0 535.0C77.0 534.0 76.8 533.3 76.5 533.0C76.2 532.8 76.0 532.1 76.0 531.5C76.0 530.9 75.8 530.2 75.5 530.0C75.2 529.7 75.0 529.0 75.0 528.0C75.0 527.0 74.8 526.3 74.5 526.0C74.2 525.8 74.0 525.1 74.0 524.5C74.0 523.9 73.8 523.2 73.5 523.0C73.2 522.7 73.0 522.0 73.0 521.0C73.0 520.0 72.8 519.3 72.5 519.0C72.2 518.8 72.0 518.1 72.0 517.5C72.0 516.9 71.8 516.2 71.5 516.0C71.2 515.7 71.0 515.0 71.0 514.0C71.0 513.0 70.8 512.3 70.5 512.0C70.2 511.8 70.0 511.1 70.0 510.5C70.0 509.9 69.8 509.2 69.5 509.0C69.2 508.8 69.0 508.3 69.0 508.0C69.0 507.7 68.3 506.8 67.5 506.0C66.7 505.2 66.0 504.3 66.0 504.0C66.0 503.7 65.3 502.8 64.5 502.0C63.7 501.2 63.0 500.3 63.0 500.0C63.0 499.7 62.6 499.0 62.0 498.5C61.4 498.0 61.0 497.3 61.0 497.0C61.0 496.7 60.6 496.0 60.0 495.5C59.4 495.0 59.0 494.3 59.0 494.0C59.0 493.7 58.8 493.2 58.5 493.0C58.2 492.8 58.0 492.3 58.0 492.0C58.0 491.7 57.8 491.2 57.5 491.0C57.2 490.8 57.0 490.3 57.0 490.0C57.0 489.7 56.8 489.2 56.5 489.0C56.2 488.8 56.0 488.3 56.0 488.0C56.0 487.7 55.8 487.2 55.5 487.0C55.2 486.8 55.0 486.3 55.0 486.0C55.0 485.7 54.8 485.2 54.5 485.0C54.2 484.8 54.0 484.3 54.0 484.0C54.0 483.7 53.8 483.2 53.5 483.0C53.2 482.8 53.0 482.3 53.0 482.0C53.0 481.7 52.8 481.2 52.5 481.0C52.2 480.8 52.0 480.3 52.0 480.0C52.0 479.7 51.8 479.2 51.5 479.0C51.2 478.8 51.0 478.3 51.0 478.0C51.0 477.7 50.8 477.2 50.5 477.0C50.2 476.8 50.0 476.3 50.0 476.0C50.0 475.7 49.8 475.2 49.5 475.0C49.2 474.8 49.0 474.3 49.0 474.0C49.0 473.7 48.8 473.2 48.5 473.0C48.2 472.8 48.0 472.3 48.0 472.0C48.0 471.7 47.8 471.2 47.5 471.0C47.2 470.8 47.0 470.3 47.0 470.0C47.0 469.7 46.8 469.2 46.5 469.0C46.2 468.8 46.0 468.3 46.0 468.0C46.0 467.7 45.8 467.2 45.5 467.0C45.2 466.8 45.0 466.1 45.0 465.5C45.0 464.9 44.8 464.2 44.5 464.0C44.2 463.8 44.0 463.3 44.0 463.0C44.0 462.7 43.8 462.2 43.5 462.0C43.2 461.8 43.0 461.3 43.0 461.0C43.0 460.7 42.8 460.2 42.5 460.0C42.2 459.8 42.0 459.1 42.0 458.5C42.0 457.9 41.8 457.2 41.5 457.0C41.2 456.8 41.0 456.3 41.0 456.0C41.0 455.7 40.8 455.2 40.5 455.0C40.2 454.8 40.0 454.1 40.0 453.5C40.0 452.9 39.8 452.2 39.5 452.0C39.2 451.8 39.0 451.1 39.0 450.5C39.0 449.9 38.8 449.2 38.5 449.0C38.2 448.8 38.0 448.1 38.0 447.5C38.0 446.9 37.8 446.2 37.5 446.0C37.2 445.8 37.0 445.1 37.0 444.5C37.0 443.9 36.8 443.2 36.5 443.0C36.2 442.8 36.0 442.1 36.0 441.5C36.0 440.9 35.8 440.2 35.5 440.0C35.2 439.7 35.0 439.0 35.0 438.0C35.0 437.0 34.8 436.3 34.5 436.0C34.2 435.7 34.0 435.0 34.0 434.0C34.0 433.0 33.8 432.3 33.5 432.0C33.2 431.7 33.0 430.9 33.0 429.5C33.0 428.1 32.8 427.3 32.5 427.0C32.1 426.7 32.0 425.6 32.0 421.3C32.0 418.1 31.9 416.0 31.7 416.0C31.5 416.0 30.7 416.7 29.9 417.5C28.7 418.8 28.4 419.0 27.4 418.9C26.2 418.8 26.2 418.8 26.1 417.1C26.0 416.1 25.8 415.2 25.5 415.0C24.8 414.4 24.8 396.6 25.5 396.0C25.9 395.7 26.0 394.5 26.0 389.5C26.0 384.4 26.1 383.3 26.5 383.0C26.9 382.6 27.0 381.9 26.9 378.9C26.8 375.4 26.8 375.2 26.1 375.1C25.8 375.0 25.2 375.2 25.0 375.5C24.8 375.8 24.1 376.0 23.4 376.0C22.7 376.0 22.2 376.2 22.1 376.5C22.0 376.8 21.7 377.0 21.5 377.0C20.8 377.0 20.8 372.6 21.5 372.0C21.9 371.7 22.0 370.9 22.0 369.0C22.0 367.1 22.1 366.3 22.5 366.0C22.8 365.7 23.0 365.0 23.0 364.0C23.0 363.0 23.2 362.3 23.5 362.0C23.8 361.7 24.0 360.9 24.0 359.5C24.0 358.1 24.2 357.3 24.5 357.0C24.8 356.8 25.0 356.1 25.0 355.5C25.0 354.9 25.2 354.2 25.5 354.0C25.8 353.8 26.0 353.1 26.0 352.5C26.0 351.9 26.2 351.2 26.5 351.0C26.8 350.7 27.0 350.0 27.0 349.0C27.0 348.0 27.2 347.3 27.5 347.0C27.8 346.7 28.0 345.9 28.0 344.5C28.0 343.1 28.2 342.3 28.5 342.0C28.8 341.8 29.0 341.2 29.0 340.8C29.0 340.4 29.2 340.0 29.5 339.9C29.8 339.8 30.0 339.4 30.0 339.1C30.0 338.7 30.2 338.2 30.5 338.0C31.1 337.5 31.2 336.0 30.6 336.0C30.4 336.0 29.9 336.5 29.4 337.0C29.0 337.6 28.3 338.0 28.0 338.0C27.7 338.0 27.0 338.5 26.5 339.0C25.6 339.9 25.3 340.0 23.8 339.9C22.4 339.8 22.2 339.7 22.1 339.1C22.0 338.6 22.2 338.2 22.5 338.1C22.8 338.0 23.0 337.5 23.0 336.7C23.0 336.0 23.2 335.2 23.5 335.0C23.8 334.8 24.0 334.3 24.0 334.0C24.0 333.7 24.2 333.2 24.5 333.0C24.8 332.8 25.0 332.3 25.0 332.0C25.0 331.7 25.2 331.2 25.5 331.0C25.8 330.8 26.0 330.1 26.0 329.5C26.0 328.9 26.2 328.2 26.5 328.0C26.8 327.8 27.0 327.3 27.0 327.0C27.0 326.7 27.2 326.2 27.5 326.0C27.8 325.8 28.0 325.1 28.0 324.5C28.0 323.9 28.2 323.2 28.5 323.0C28.8 322.8 29.0 322.1 29.0 321.5C29.0 320.9 29.2 320.2 29.5 320.0C29.8 319.8 30.0 319.1 30.0 318.5C30.0 317.9 30.2 317.2 30.5 317.0C30.8 316.8 31.0 316.1 31.0 315.5C31.0 314.9 31.2 314.2 31.5 314.0C31.8 313.8 32.0 313.1 32.0 312.5C32.0 311.9 32.2 311.2 32.5 311.0C32.8 310.8 33.0 310.1 33.0 309.5C33.0 308.9 33.2 308.2 33.5 308.0C33.8 307.8 34.0 307.1 34.0 306.5C34.0 305.9 34.2 305.2 34.5 305.0C34.8 304.8 35.0 304.1 35.0 303.5C35.0 302.9 35.2 302.2 35.5 302.0C35.8 301.7 36.0 301.0 36.0 300.0C36.0 299.0 36.2 298.3 36.5 298.0C36.8 297.8 37.0 297.3 37.0 297.0C37.0 296.7 37.2 296.2 37.5 296.0C37.8 295.8 38.0 295.3 38.0 295.0C38.0 294.7 38.2 294.2 38.5 294.0C38.8 293.8 39.0 293.3 39.0 293.0C39.0 292.7 39.2 292.2 39.5 292.0C39.8 291.8 40.0 291.3 40.0 291.0C40.0 290.7 40.2 290.2 40.5 290.0C40.8 289.8 41.0 289.3 41.0 289.0C41.0 288.7 41.2 288.2 41.5 288.0C41.8 287.8 42.0 287.3 42.0 287.0C42.0 286.7 42.2 286.2 42.5 286.0C42.8 285.8 43.0 285.3 43.0 285.0C43.0 284.7 43.2 284.2 43.5 284.0C43.8 283.8 44.0 283.3 44.0 283.0C44.0 282.7 44.2 282.2 44.5 282.0C44.8 281.8 45.0 281.1 45.0 280.5C45.0 279.9 45.2 279.2 45.5 279.0C45.8 278.8 46.0 278.1 46.0 277.5C46.0 276.9 46.2 276.2 46.5 276.0C47.1 275.5 47.1 274.5 46.5 274.0C46.2 273.8 46.0 273.1 46.0 272.5C46.0 271.9 45.8 271.2 45.5 271.0C45.2 270.7 45.0 270.0 45.0 269.0C45.0 268.0 44.8 267.3 44.5 267.0C43.7 266.4 43.7 239.6 44.5 239.0C45.2 238.4 45.2 228.6 44.5 228.0C44.2 227.8 44.0 227.3 44.0 227.0C44.0 226.7 43.6 226.0 43.0 225.5C42.5 225.0 42.0 224.3 42.0 224.0C42.0 223.7 41.8 223.2 41.5 223.0C41.2 222.8 41.0 222.1 41.0 221.5C41.0 220.9 40.8 220.2 40.5 220.0C40.1 219.7 40.0 218.7 40.0 215.5C40.0 212.3 39.9 211.3 39.5 211.0C39.1 210.7 39.0 209.6 39.0 205.0C39.0 200.4 38.9 199.3 38.5 199.0C38.2 198.8 38.0 198.3 38.0 198.0C38.0 197.7 37.8 197.2 37.5 197.0C37.2 196.8 37.0 196.3 37.0 196.0C37.0 195.7 36.8 195.2 36.5 195.0C36.2 194.8 36.0 194.1 36.0 193.5C36.0 192.9 35.8 192.2 35.5 192.0C35.2 191.8 35.0 191.3 35.0 191.0C35.0 190.7 34.8 190.2 34.5 190.0C34.2 189.8 34.0 189.1 34.0 188.5C34.0 187.9 33.8 187.2 33.5 187.0C33.2 186.8 33.0 186.3 33.0 186.0C33.0 185.7 32.8 185.2 32.5 185.0C32.2 184.7 32.0 184.0 32.0 183.0C32.0 182.0 31.8 181.3 31.5 181.0C31.2 180.7 31.0 180.0 31.0 179.0C31.0 178.0 30.8 177.3 30.5 177.0C30.2 176.7 30.0 176.0 30.0 175.0C30.0 174.0 29.8 173.3 29.5 173.0C29.1 172.7 29.0 171.8 29.0 169.5C29.0 167.2 28.9 166.3 28.5 166.0C27.8 165.4 27.8 155.6 28.5 155.0C29.2 154.4 29.2 146.6 28.5 146.0C28.1 145.7 28.0 144.8 28.0 142.0C28.0 139.2 27.9 138.3 27.5 138.0C27.1 137.7 27.0 136.8 27.0 134.5C27.0 132.2 26.9 131.3 26.5 131.0C26.1 130.7 26.0 129.8 26.0 127.5C26.0 125.2 25.9 124.3 25.5 124.0C25.2 123.7 25.0 123.0 25.0 122.0C25.0 121.0 24.8 120.3 24.5 120.0C24.2 119.8 24.0 119.1 24.0 118.5C24.0 117.9 23.8 117.2 23.5 117.0C23.2 116.7 23.0 116.0 23.0 115.0C23.0 114.0 22.8 113.3 22.5 113.0C22.2 112.8 22.0 112.1 22.0 111.5C22.0 110.9 21.8 110.2 21.5 110.0C21.2 109.7 21.0 109.0 21.0 108.0C21.0 107.0 20.8 106.3 20.5 106.0C20.2 105.8 20.0 105.1 20.0 104.5C20.0 103.9 19.8 103.2 19.5 103.0C19.2 102.8 19.0 102.3 19.0 102.0C19.0 101.7 18.8 101.2 18.5 101.0C18.2 100.8 18.0 100.3 18.0 100.0C18.0 99.7 17.8 99.2 17.5 99.0C17.2 98.8 17.0 98.1 17.0 97.5C17.0 96.9 16.8 96.2 16.5 96.0C16.2 95.8 16.0 95.3 16.0 95.0C16.0 94.7 15.8 94.2 15.5 94.0C15.2 93.8 15.0 93.3 15.0 93.0C15.0 92.7 14.8 92.2 14.5 92.0C14.2 91.8 14.0 91.3 14.0 91.0C14.0 90.7 13.8 90.2 13.5 90.0C13.2 89.8 13.0 89.3 13.0 89.0C13.0 88.7 12.8 88.2 12.5 88.0C12.2 87.8 12.0 87.3 12.0 87.0C12.0 86.7 11.8 86.2 11.5 86.0C11.2 85.8 11.0 85.3 11.0 85.0C11.0 84.7 10.8 84.2 10.5 84.0C10.2 83.8 10.0 83.3 10.0 83.0C10.0 82.7 9.8 82.2 9.5 82.0C9.2 81.8 9.0 81.3 9.0 81.0C9.0 80.7 8.8 80.2 8.5 80.0C8.2 79.8 8.0 79.3 8.0 79.0C8.0 78.7 7.8 78.2 7.5 78.0C7.2 77.8 7.0 77.3 7.0 77.0C7.0 76.7 6.8 76.2 6.5 76.0C6.2 75.8 6.0 75.3 6.0 75.0C6.0 74.7 5.8 74.2 5.5 74.0C5.2 73.8 5.0 73.3 5.0 73.0C5.0 72.7 4.6 72.0 4.0 71.5C3.5 71.0 3.0 70.3 3.0 70.0C3.0 69.7 2.6 69.0 2.0 68.5C1.1 67.6 1.0 67.4 1.0 65.3C1.0 63.5 0.9 63.0 0.5 63.0C0.1 63.0 0.0 62.6 0.0 61.0C0.0 59.4 0.1 59.0 0.5 59.0C0.9 59.0 1.0 58.6 1.0 57.2L1.0 55.5L3.8 52.7C5.3 51.2 6.8 50.0 7.0 50.0C7.3 50.0 7.8 49.8 8.0 49.5C8.2 49.2 8.9 49.0 9.5 49.0C10.1 49.0 10.8 48.8 11.0 48.5C11.5 47.9 13.5 47.9 14.0 48.5C14.3 48.8 15.0 49.0 16.0 49.0C17.0 49.0 17.7 49.2 18.0 49.5C18.3 49.9 19.3 50.0 22.6 50.0C25.9 50.0 26.7 49.9 26.9 49.5C27.1 48.9 28.0 48.8 28.0 49.5C28.0 49.7 27.8 50.0 27.5 50.1C27.2 50.2 27.0 50.6 27.0 51.0C27.0 51.4 26.8 51.8 26.5 51.9C26.2 52.0 26.0 52.4 26.0 52.8C26.0 53.2 25.8 53.8 25.5 54.0C25.2 54.2 25.0 54.7 25.0 55.0C25.0 55.3 24.8 55.8 24.5 56.0C24.2 56.2 24.0 56.7 24.0 57.0C24.0 57.3 23.8 57.8 23.5 58.0C23.2 58.2 23.0 58.7 23.0 59.0C23.0 59.3 22.8 59.8 22.5 60.0C22.2 60.2 22.0 60.7 22.0 61.0C22.0 61.3 21.8 61.8 21.5 62.0C20.8 62.6 20.8 66.4 21.5 67.0C21.8 67.2 22.0 67.7 22.0 68.0C22.0 68.3 22.2 68.8 22.5 69.0C22.8 69.2 23.0 69.7 23.0 70.0C23.0 70.3 23.2 70.8 23.5 71.0C23.8 71.2 24.0 71.7 24.0 72.0C24.0 72.3 24.2 72.8 24.5 73.0C24.8 73.2 25.0 73.7 25.0 74.0C25.0 74.3 25.9 75.4 27.0 76.5C28.3 77.8 29.0 78.8 29.0 79.2C29.0 79.8 29.2 80.0 29.8 80.0C30.2 80.0 31.0 80.4 31.5 81.0C32.0 81.5 32.7 82.0 33.0 82.0C33.3 82.0 33.8 82.2 34.0 82.5C34.2 82.8 34.7 83.0 35.0 83.0C35.3 83.0 35.8 83.2 36.0 83.5C36.8 84.4 38.4 84.1 39.8 82.7C40.8 81.7 41.0 81.3 41.0 79.9C41.0 79.0 41.2 78.3 41.5 78.0C42.2 77.4 42.2 62.6 41.5 62.0C41.1 61.6 41.0 60.1 41.0 52.0C41.0 43.9 40.9 42.4 40.5 42.0C39.8 41.4 39.8 27.6 40.5 27.0C40.8 26.8 41.0 26.1 41.0 25.5C41.0 24.9 41.2 24.2 41.5 24.0C41.8 23.8 42.0 23.3 42.0 23.0C42.0 22.3 44.3 20.0 45.0 20.0C45.3 20.0 46.2 19.3 47.0 18.5C47.8 17.7 48.7 17.0 49.0 17.0C49.3 17.0 51.1 15.4 53.0 13.5C55.9 10.6 56.7 10.0 57.5 10.0C58.6 10.0 60.0 8.9 60.0 8.0C60.0 7.3 63.4 4.0 64.0 4.0C64.3 4.0 65.0 3.6 65.5 3.0C66.0 2.4 66.7 2.0 67.0 2.0C67.3 2.0 67.8 1.8 68.0 1.5C68.6 0.8 74.4 0.8 75.0 1.5C75.2 1.8 75.7 2.0 76.0 2.0C76.7 2.0 80.0 5.3 80.0 6.1C80.0 6.3 80.2 6.8 80.5 7.0C80.8 7.2 81.0 7.7 81.0 8.0C81.0 8.3 81.2 8.8 81.5 9.0C81.8 9.3 82.0 10.0 82.0 11.0C82.0 12.0 82.2 12.7 82.5 13.0C82.8 13.3 83.0 14.1 83.0 15.5C83.0 16.9 83.2 17.7 83.5 18.0C83.8 18.3 84.0 19.1 84.0 20.5C84.0 21.9 84.2 22.7 84.5 23.0C84.8 23.2 85.0 23.9 85.0 24.5C85.0 25.1 85.2 25.8 85.5 26.0C85.8 26.2 86.0 26.7 86.0 27.0C86.0 27.3 86.2 27.8 86.5 28.0C86.8 28.2 87.0 28.9 87.0 29.5C87.0 30.1 87.2 30.8 87.5 31.0C87.8 31.2 88.0 31.9 88.0 32.5C88.0 33.1 88.2 33.8 88.5 34.0C88.8 34.2 89.0 34.7 89.0 35.0C89.0 35.3 89.2 35.8 89.5 36.0C89.8 36.2 90.0 36.7 90.0 37.0C90.0 37.3 90.2 37.8 90.5 38.0C90.8 38.2 91.0 38.9 91.0 39.5C91.0 40.1 91.2 40.8 91.5 41.0C91.8 41.2 92.0 41.7 92.0 42.0C92.0 42.3 92.2 42.8 92.5 43.0C92.8 43.2 93.0 43.7 93.0 44.0C93.0 44.3 93.2 44.8 93.5 45.0C93.8 45.2 94.0 45.7 94.0 46.0C94.0 46.3 94.2 46.8 94.5 47.0C94.8 47.2 95.0 47.9 95.0 48.5C95.0 49.1 95.2 49.8 95.5 50.0C95.8 50.2 96.0 50.7 96.0 51.0C96.0 51.3 96.2 51.8 96.5 52.0C96.8 52.2 97.0 52.7 97.0 53.0C97.0 53.3 97.2 53.8 97.5 54.0C97.8 54.2 98.0 54.7 98.0 55.0C98.0 55.3 98.2 55.8 98.5 56.0C98.8 56.2 99.0 56.7 99.0 57.0C99.0 57.3 99.2 57.8 99.5 58.0C99.8 58.2 100.0 58.7 100.0 59.0C100.0 59.3 100.2 59.8 100.5 60.0C100.8 60.2 101.0 60.7 101.0 61.0C101.0 61.3 101.2 61.8 101.5 62.0C101.8 62.2 102.0 62.7 102.0 63.0C102.0 63.3 102.2 63.8 102.5 64.0C102.8 64.2 103.0 64.7 103.0 65.0C103.0 65.3 103.2 65.8 103.5 66.0C103.8 66.2 104.0 66.7 104.0 67.0C104.0 67.3 104.2 67.8 104.5 68.0C104.8 68.2 105.0 68.7 105.0 69.0C105.0 69.3 105.2 69.8 105.5 70.0C105.8 70.2 106.0 70.7 106.0 71.0C106.0 71.3 106.5 72.0 107.0 72.5C107.6 73.0 108.0 73.7 108.0 74.0C108.0 74.7 111.4 78.0 112.0 78.0C112.3 78.0 113.0 78.5 113.5 79.0L114.5 80.0L119.0 80.0C122.7 80.0 123.7 80.1 124.0 80.5C124.3 80.8 125.0 81.0 126.0 81.0C127.5 81.0 127.6 81.1 130.0 83.5C131.4 84.9 132.7 86.0 133.0 86.0C133.7 86.0 148.0 100.3 148.0 101.0C148.0 101.3 149.1 102.6 150.5 104.0C151.9 105.4 153.0 106.7 153.0 107.0C153.0 107.3 153.7 108.2 154.5 109.0C155.3 109.8 156.0 110.7 156.0 111.0C156.0 111.3 156.7 112.2 157.5 113.0C158.3 113.8 159.0 114.7 159.0 115.0C159.0 115.3 159.7 116.2 160.5 117.0C161.3 117.8 162.0 118.7 162.0 119.0C162.0 119.3 162.2 119.8 162.5 120.0C162.8 120.2 163.0 120.7 163.0 121.0C163.0 121.3 163.2 121.8 163.5 122.0C163.8 122.2 164.0 122.7 164.0 123.0C164.0 123.3 164.2 123.8 164.5 124.0C164.8 124.2 165.0 124.7 165.0 125.0C165.0 125.3 165.5 126.0 166.0 126.5C166.6 127.0 167.0 127.7 167.0 128.0C167.0 128.3 167.2 128.8 167.5 129.0C167.8 129.2 168.0 129.7 168.0 130.0C168.0 130.3 168.2 130.8 168.5 131.0C168.8 131.2 169.0 131.7 169.0 132.0C169.0 132.3 169.2 132.8 169.5 133.0C169.8 133.2 170.0 133.7 170.0 134.0C170.0 134.3 170.2 134.8 170.5 135.0C170.8 135.2 171.0 135.9 171.0 136.5C171.0 137.1 171.2 137.8 171.5 138.0C171.8 138.2 172.0 138.7 172.0 139.0C172.0 139.3 172.2 139.8 172.5 140.0C172.8 140.2 173.0 140.7 173.0 141.0C173.0 141.3 173.2 141.8 173.5 142.0C173.8 142.2 174.0 142.9 174.0 143.5C174.0 144.1 174.2 144.8 174.5 145.0C174.8 145.2 175.0 145.7 175.0 146.0C175.0 146.3 175.2 146.8 175.5 147.0C175.8 147.2 176.0 147.9 176.0 148.5C176.0 149.1 176.2 149.8 176.5 150.0C176.8 150.2 177.0 150.9 177.0 151.5C177.0 152.1 177.2 152.8 177.5 153.0C177.8 153.2 178.0 153.9 178.0 154.5C178.0 155.1 178.2 155.8 178.5 156.0C178.8 156.2 179.0 156.7 179.0 157.0C179.0 157.3 179.2 157.8 179.5 158.0C179.8 158.3 180.0 159.1 180.0 160.5C180.0 161.9 180.2 162.7 180.5 163.0C180.8 163.3 181.0 164.1 181.0 165.5C181.0 166.9 181.2 167.7 181.5 168.0C181.8 168.3 182.0 169.1 182.0 170.5C182.0 171.9 182.2 172.7 182.5 173.0C182.8 173.2 183.0 173.9 183.0 174.5C183.0 175.1 183.2 175.8 183.5 176.0C183.8 176.2 184.0 176.9 184.0 177.5C184.0 178.1 184.2 178.8 184.5 179.0C184.8 179.2 185.0 179.9 185.0 180.5C185.0 181.1 185.2 181.8 185.5 182.0C185.8 182.2 186.0 182.7 186.0 183.0C186.0 183.3 186.2 183.8 186.5 184.0C186.8 184.2 187.0 184.7 187.0 185.0C187.0 185.7 190.3 189.0 191.0 189.0C191.3 189.0 192.0 189.5 192.5 190.0C193.0 190.5 193.7 191.0 194.0 191.0C194.3 191.0 195.0 191.4 195.5 192.0C196.0 192.5 196.7 193.0 197.0 193.0C197.3 193.0 198.0 193.4 198.5 194.0C199.0 194.5 199.7 195.0 200.0 195.0C200.3 195.0 201.0 195.4 201.5 196.0C202.0 196.5 202.7 197.0 203.0 197.0C203.3 197.0 204.0 197.4 204.5 198.0C205.0 198.5 205.7 199.0 206.0 199.0C206.3 199.0 207.6 200.1 209.0 201.5C210.4 202.9 211.7 204.0 212.0 204.0C212.3 204.0 213.4 204.9 214.5 206.0C215.6 207.1 216.7 208.0 217.0 208.0C217.3 208.0 218.2 208.7 219.0 209.5C219.8 210.3 220.7 211.0 221.0 211.0C221.3 211.0 222.4 211.9 223.5 213.0C224.6 214.1 225.7 215.0 226.0 215.0C226.7 215.0 236.0 224.4 236.0 225.0C236.0 225.3 236.5 226.0 237.0 226.5C237.6 227.0 238.0 227.7 238.0 228.0C238.0 228.3 238.5 229.0 239.0 229.5C239.5 230.0 240.0 230.7 240.0 231.0C240.0 231.3 240.5 232.0 241.0 232.5C241.6 233.0 242.0 233.7 242.0 234.0C242.0 234.3 242.5 235.0 243.0 235.5C243.6 236.0 244.0 236.7 244.0 237.0C244.0 237.3 244.2 237.8 244.5 238.0C244.8 238.2 245.0 238.7 245.0 239.0C245.0 239.3 245.5 240.0 246.0 240.4C247.1 241.4 247.2 241.8 246.5 242.1C246.2 242.2 246.0 242.6 246.0 242.9C246.0 243.6 241.7 248.0 241.0 248.0C240.7 248.0 240.0 248.4 239.5 249.0C239.0 249.5 238.3 250.0 238.0 250.0C237.7 250.0 237.2 250.2 237.0 250.5C236.8 250.8 236.3 251.0 236.0 251.0C235.7 251.0 235.2 251.2 235.0 251.5C234.8 251.8 234.3 252.0 234.0 252.0C233.7 252.0 233.2 252.2 233.0 252.5C232.8 252.8 232.3 253.0 232.0 253.0C231.7 253.0 231.2 253.2 231.0 253.5C230.8 253.8 230.1 254.0 229.5 254.0C228.9 254.0 228.2 254.2 228.0 254.5C227.7 254.8 227.0 255.0 226.0 255.0C225.0 255.0 224.3 255.2 224.0 255.5C223.7 255.8 223.0 256.0 222.0 256.0C221.0 256.0 220.3 256.2 220.0 256.5C219.8 256.8 219.0 257.0 218.3 257.0C217.6 257.0 217.0 257.1 217.0 257.3C217.0 257.8 220.5 261.0 221.0 261.0C221.7 261.0 236.0 275.4 236.0 276.0C236.0 276.3 236.2 276.8 236.5 277.0C236.8 277.2 237.0 277.7 237.0 278.0C237.0 278.3 237.5 279.0 238.0 279.5C238.6 280.0 239.0 280.7 239.0 281.0C239.0 281.3 239.2 281.8 239.5 282.0C239.8 282.2 240.0 282.7 240.0 283.0C240.0 283.3 240.2 283.8 240.5 284.0C240.8 284.2 241.0 284.7 241.0 285.0C241.0 285.3 241.2 285.8 241.5 286.0C241.8 286.2 242.0 286.7 242.0 287.0C242.0 287.3 242.2 287.8 242.5 288.0C242.8 288.2 243.0 288.7 243.0 289.0C243.0 289.3 243.2 289.8 243.5 290.0C243.8 290.2 244.0 290.7 244.0 291.0C244.0 291.3 244.5 292.0 245.0 292.5C245.5 293.0 246.0 293.7 246.0 294.0C246.0 294.3 246.5 295.0 247.0 295.5C247.6 296.0 248.0 296.7 248.0 297.0C248.0 297.3 248.7 298.2 249.5 299.0C250.3 299.8 251.0 300.7 251.0 301.0C251.0 301.3 251.9 302.4 253.0 303.5C254.1 304.6 255.0 305.7 255.0 306.0C255.0 306.7 263.3 315.0 264.0 315.0C264.3 315.0 265.4 315.9 266.5 317.0C267.6 318.1 268.7 319.0 269.0 319.0C269.7 319.0 273.0 322.4 273.0 323.0C273.0 323.3 273.9 324.4 275.0 325.5C276.1 326.6 277.0 327.7 277.0 328.0C277.0 328.3 277.2 328.8 277.5 329.0C277.8 329.2 278.0 329.7 278.0 330.0C278.0 330.3 278.2 330.8 278.5 331.0C278.8 331.2 279.0 331.7 279.0 332.0C279.0 332.3 279.2 332.8 279.5 333.0C279.8 333.2 280.0 333.9 280.0 334.5C280.0 335.1 280.2 335.8 280.5 336.0C280.8 336.2 281.0 336.9 281.0 337.5C281.0 338.1 281.2 338.8 281.5 339.0C281.8 339.2 282.0 339.7 282.0 340.0C282.0 340.3 282.2 340.8 282.5 341.0C282.8 341.2 283.0 341.9 283.0 342.5C283.0 343.1 283.2 343.8 283.5 344.0C283.8 344.2 284.0 344.9 284.0 345.5C284.0 346.1 284.2 346.8 284.5 347.0C284.8 347.2 285.0 347.7 285.0 348.0C285.0 348.3 285.2 348.8 285.5 349.0C285.8 349.2 286.0 349.9 286.0 350.5C286.0 351.1 286.2 351.8 286.5 352.0C286.8 352.2 287.0 352.9 287.0 353.5C287.0 354.1 287.2 354.8 287.5 355.0C287.8 355.2 288.0 355.9 288.0 356.5C288.0 357.1 288.2 357.8 288.5 358.0C288.8 358.2 289.0 358.9 289.0 359.5C289.0 360.1 289.2 360.8 289.5 361.0C289.8 361.2 290.0 361.9 290.0 362.5C290.0 363.1 290.2 363.8 290.5 364.0C290.8 364.2 291.0 364.9 291.0 365.5C291.0 366.1 291.2 366.8 291.5 367.0C291.8 367.2 292.0 367.7 292.0 368.0C292.0 368.3 292.2 368.8 292.5 369.0C292.8 369.2 293.0 369.7 293.0 370.0C293.0 370.3 293.2 370.8 293.5 371.0C293.8 371.2 294.0 371.7 294.0 372.0C294.0 372.3 294.2 372.8 294.5 373.0C294.8 373.2 295.0 373.9 295.0 374.5C295.0 375.2 295.3 375.8 296.0 376.5C296.6 377.0 297.0 377.7 297.0 378.0C297.0 378.3 297.4 379.0 298.0 379.5C298.6 380.0 299.0 380.7 299.0 381.0C299.0 381.3 299.5 382.0 300.0 382.5C300.6 383.0 301.0 383.7 301.0 384.0C301.0 384.3 301.5 385.0 302.0 385.5C302.6 386.0 303.0 386.7 303.0 387.0C303.0 387.3 303.4 388.0 304.0 388.5C304.6 389.0 305.0 389.7 305.0 390.0C305.0 390.3 306.3 391.9 308.0 393.5C309.7 395.1 311.0 396.7 311.0 397.0C311.0 397.7 324.4 411.0 325.0 411.0C325.3 411.0 325.8 411.2 326.0 411.5C326.2 411.8 326.9 412.0 327.5 412.0C328.1 412.0 328.8 412.2 329.0 412.5C329.2 412.8 329.9 413.0 330.5 413.0C331.1 413.0 331.8 413.2 332.0 413.5C332.2 413.8 332.7 414.0 333.0 414.0C333.3 414.0 333.8 414.2 334.0 414.5C334.2 414.8 334.7 415.0 335.0 415.0C335.3 415.0 335.8 415.2 336.0 415.5C336.2 415.8 336.7 416.0 337.0 416.0C337.3 416.0 337.8 416.2 338.0 416.5C338.2 416.8 338.7 417.0 339.0 417.0C339.3 417.0 339.8 417.2 340.0 417.5C340.2 417.7 340.7 418.0 341.0 418.1C341.7 418.2 348.0 424.2 348.0 424.7C348.0 425.2 345.4 425.0 345.0 424.5C344.5 423.9 342.0 423.8 342.0 424.4C342.0 424.9 343.4 426.0 344.0 426.0C344.3 426.0 345.0 426.5 345.5 427.0C346.0 427.6 346.7 428.0 347.0 428.0C347.3 428.0 348.0 428.4 348.5 429.0C349.0 429.5 349.7 430.0 350.0 430.0C350.3 430.0 351.0 430.4 351.5 431.0C352.0 431.6 352.7 432.0 353.0 432.0C353.3 432.0 354.0 432.4 354.5 433.0C355.0 433.5 355.7 434.0 356.0 434.0C356.3 434.0 357.0 434.4 357.5 435.0C358.0 435.5 358.7 436.0 359.0 436.0C359.3 436.0 359.8 436.2 360.0 436.5C360.2 436.8 360.7 437.0 361.0 437.0C361.3 437.0 361.8 437.2 362.0 437.5C362.2 437.8 362.7 438.0 363.0 438.0C363.3 438.0 363.8 438.2 364.0 438.5C364.2 438.8 364.7 439.0 365.0 439.0C365.3 439.0 365.8 439.2 366.0 439.5C366.2 439.8 366.8 440.0 367.2 440.0C367.8 440.0 368.0 440.2 368.0 440.8C368.0 441.3 368.5 442.1 369.5 443.0C370.3 443.7 371.0 444.5 371.0 444.7C371.0 444.8 369.9 445.0 368.6 445.1C366.3 445.2 366.2 445.2 366.2 446.0C366.2 446.6 366.4 446.9 366.9 446.9C367.2 447.0 368.2 447.7 369.0 448.5C369.8 449.3 370.7 450.0 371.0 450.0C371.3 450.0 372.4 450.9 373.5 452.0C374.6 453.1 375.7 454.0 376.0 454.0C376.3 454.0 377.2 454.7 378.0 455.5C378.8 456.3 379.7 457.0 380.0 457.0C380.3 457.0 381.2 457.7 382.0 458.5C382.8 459.3 383.7 460.0 384.0 460.0C384.7 460.0 390.0 465.3 390.0 466.0C390.0 466.3 391.6 468.1 393.5 470.0C395.4 471.9 397.0 473.7 397.0 474.0C397.0 474.3 397.9 475.4 399.0 476.5C400.1 477.6 401.0 478.7 401.0 479.0C401.0 479.3 401.9 480.4 403.0 481.5C404.1 482.6 405.0 483.7 405.0 484.0C405.0 484.3 405.7 485.2 406.5 486.0C407.3 486.8 408.0 487.7 408.0 488.0C408.0 488.3 408.4 489.0 409.0 489.5C409.6 490.0 410.0 490.7 410.0 491.0C410.0 491.3 410.7 492.2 411.5 493.0C412.3 493.8 413.0 494.7 413.0 495.0C413.0 495.3 413.4 496.0 414.0 496.5C414.6 497.0 415.0 497.7 415.0 498.0C415.0 498.3 415.2 498.8 415.5 499.0C415.8 499.2 416.0 499.7 416.0 500.0C416.0 500.3 416.4 501.0 417.0 501.5C417.5 502.0 418.0 502.7 418.0 503.0C418.0 503.3 418.5 504.0 419.0 504.5C419.6 505.0 420.0 505.7 420.0 506.0C420.0 506.3 420.2 506.8 420.5 507.0C420.8 507.2 421.0 507.7 421.0 508.0C421.0 508.3 421.4 509.0 422.0 509.5C422.6 510.0 423.0 510.7 423.0 511.0C423.0 511.3 423.2 511.8 423.5 512.0C423.8 512.2 424.0 512.7 424.0 513.0C424.0 513.3 424.2 513.8 424.5 514.0C424.8 514.2 425.0 514.7 425.0 515.0C425.0 515.3 425.2 515.8 425.5 516.0C425.8 516.2 426.0 516.9 426.0 517.5C426.0 518.1 426.2 518.8 426.5 519.0C426.8 519.2 427.0 519.7 427.0 520.0C427.0 520.3 427.2 520.8 427.5 521.0C427.8 521.2 428.0 521.9 428.0 522.5C428.0 523.1 428.2 523.8 428.5 524.0C428.8 524.2 429.0 524.9 429.0 525.5C429.0 526.1 429.2 526.8 429.5 527.0C429.8 527.2 430.0 527.7 430.0 528.0C430.0 528.3 430.2 528.8 430.5 529.0C430.8 529.2 431.0 529.7 431.0 530.0C431.0 530.3 431.2 530.8 431.5 531.0C431.8 531.2 432.0 531.7 432.0 532.0C432.0 532.3 432.2 532.8 432.5 533.0C432.8 533.2 433.0 533.9 433.0 534.5C433.0 535.1 433.2 535.8 433.5 536.0C433.8 536.2 434.0 536.7 434.0 537.0C434.0 537.3 434.2 537.8 434.5 538.0C434.8 538.2 435.0 538.7 435.0 539.0C435.0 539.3 435.2 539.8 435.5 540.0C435.8 540.2 436.0 540.7 436.0 541.0C436.0 541.3 436.2 541.8 436.5 542.0C436.8 542.2 437.0 542.7 437.0 543.0C437.0 543.3 437.2 543.8 437.5 544.0C437.8 544.2 438.0 544.7 438.0 545.0C438.0 545.3 438.2 545.8 438.5 546.0C438.8 546.2 439.0 546.7 439.0 547.0C439.0 547.3 439.2 547.8 439.5 548.0C439.8 548.2 440.0 548.7 440.0 549.0C440.0 549.3 440.2 549.8 440.5 550.0C440.8 550.3 441.0 551.0 441.0 552.0C441.0 553.0 441.2 553.7 441.5 554.0C441.8 554.2 442.0 554.9 442.0 555.5C442.0 556.1 442.2 556.8 442.5 557.0C442.8 557.2 443.0 557.9 443.0 558.5C443.0 559.1 443.2 559.8 443.5 560.0C443.8 560.2 444.0 560.9 444.0 561.5C444.0 562.1 444.2 562.8 444.5 563.0C444.8 563.2 445.0 563.7 445.0 564.0C445.0 564.3 445.2 564.8 445.5 565.0C445.8 565.2 446.0 565.7 446.0 566.0C446.0 566.3 446.2 566.8 446.5 567.0C446.8 567.2 447.0 567.7 447.0 568.0C447.0 568.3 447.2 568.8 447.5 569.0C447.8 569.2 448.0 569.9 448.0 570.5C448.0 571.1 448.2 571.8 448.5 572.0C448.8 572.2 449.0 572.7 449.0 573.0C449.0 573.3 449.2 573.8 449.5 574.0C449.8 574.2 450.0 574.7 450.0 575.0C450.0 575.3 450.2 575.8 450.5 576.0C450.8 576.2 451.0 576.9 451.0 577.5C451.0 578.1 451.2 578.8 451.5 579.0C451.8 579.2 452.0 579.9 452.0 580.5C452.0 581.1 452.2 581.8 452.5 582.0C452.8 582.2 453.0 582.9 453.0 583.5C453.0 584.1 453.2 584.8 453.5 585.0C453.8 585.3 454.0 586.1 454.0 587.5C454.0 588.9 454.2 589.7 454.5 590.0C454.8 590.3 455.0 591.1 455.0 592.5C455.0 593.9 455.2 594.7 455.5 595.0C455.8 595.3 456.0 596.1 456.0 597.5C456.0 598.9 456.2 599.7 456.5 600.0C456.8 600.3 457.0 601.1 457.0 602.5C457.0 603.9 457.2 604.7 457.5 605.0C457.9 605.3 458.0 606.3 458.0 610.0C458.0 613.7 458.1 614.7 458.5 615.0C458.9 615.3 459.0 616.4 459.0 621.0C459.0 625.6 459.1 626.7 459.5 627.0C459.9 627.3 460.0 628.4 460.0 632.5C460.0 636.6 460.1 637.7 460.5 638.0C460.8 638.2 461.0 638.9 461.0 639.5C461.0 640.1 461.2 640.8 461.5 641.0C461.8 641.2 462.0 641.8 462.0 642.2C462.0 642.8 462.2 643.0 462.8 643.0C463.2 643.0 463.8 643.2 464.0 643.5C464.2 643.8 464.7 644.0 465.0 644.0C465.3 644.0 465.8 644.2 466.0 644.5C466.2 644.8 466.7 645.0 467.0 645.0C467.3 645.0 467.8 645.2 468.0 645.5C468.2 645.8 468.7 646.0 469.0 646.0C469.3 646.0 469.8 646.2 470.0 646.5C470.2 646.8 470.7 647.0 471.0 647.0C471.3 647.0 471.8 647.2 472.0 647.5C472.2 647.8 472.7 648.0 473.0 648.0C473.3 648.0 473.8 648.2 474.0 648.5C474.2 648.8 474.7 649.0 475.0 649.0C475.3 649.0 475.8 649.2 476.0 649.5C476.2 649.8 476.7 650.0 477.0 650.0C477.3 650.0 477.8 650.2 478.0 650.5C478.2 650.8 478.9 651.0 479.5 651.0C480.1 651.0 480.8 651.2 481.0 651.5C481.2 651.8 481.7 652.0 482.0 652.0C482.3 652.0 482.8 652.2 483.0 652.5C483.2 652.8 483.7 653.0 484.0 653.0C484.3 653.0 484.8 653.2 485.0 653.5C485.2 653.8 485.8 654.0 486.2 654.0C486.8 654.0 487.0 654.2 487.0 654.9C487.0 655.6 487.3 656.0 488.0 656.5C489.6 657.6 489.3 658.0 487.0 658.0C485.9 658.0 485.0 658.1 485.0 658.3C485.0 658.4 486.8 660.3 489.0 662.5C491.5 665.0 493.0 666.7 493.0 667.1C493.0 667.5 493.4 668.1 494.0 668.5C495.5 669.5 495.3 670.0 493.5 670.0C492.7 670.0 492.0 670.1 492.0 670.3C492.0 670.8 494.4 673.0 495.0 673.0C495.7 673.0 500.0 677.4 500.0 678.0C500.0 678.3 500.7 679.2 501.5 680.0C502.3 680.8 503.0 681.7 503.0 682.0C503.0 682.3 503.7 683.2 504.5 684.0C505.7 685.1 506.0 685.7 506.0 686.5C506.0 687.1 506.2 687.8 506.5 688.0C507.1 688.5 507.2 690.0 506.5 690.0C506.3 690.0 506.0 689.8 505.9 689.5C505.8 689.2 505.4 689.0 504.9 689.1C504.3 689.1 504.1 689.4 504.1 690.4C504.0 691.1 504.1 691.7 504.5 692.0C504.8 692.2 505.0 692.7 505.0 693.0C505.0 693.3 505.2 693.8 505.5 694.0C506.2 694.6 506.2 699.0 505.5 699.0C505.3 699.0 505.0 698.8 504.9 698.5C504.8 698.2 504.4 698.0 504.1 698.0C503.7 698.0 503.2 697.8 503.0 697.5C502.8 697.2 502.3 697.0 502.0 697.0C501.7 697.0 501.0 696.6 500.6 696.0C500.1 695.4 499.6 695.0 499.4 695.0C498.8 695.0 498.9 696.5 499.5 697.0C499.8 697.2 500.0 697.7 500.0 698.0C500.0 698.3 500.2 698.8 500.5 699.0C500.8 699.2 501.0 699.9 501.0 700.5C501.0 701.1 501.2 701.8 501.5 702.0C501.8 702.2 502.0 702.9 502.0 703.5C502.0 704.1 502.2 704.8 502.5 705.0C502.8 705.3 503.0 706.0 503.0 707.0C503.0 708.0 503.2 708.7 503.5 709.0C503.8 709.2 504.0 709.9 504.0 710.5C504.0 711.1 504.2 711.8 504.5 712.0C504.8 712.3 505.0 713.1 505.0 714.5C505.0 715.9 505.2 716.7 505.5 717.0C505.9 717.3 506.0 718.3 506.0 722.0C506.0 725.9 505.9 726.6 505.4 727.2C505.0 727.7 504.6 728.0 504.4 728.0C504.3 727.9 503.2 726.8 502.0 725.5C500.8 724.2 499.6 723.1 499.4 723.0C499.2 723.0 499.0 723.4 499.0 724.0C499.0 724.5 498.8 725.0 498.5 725.1C498.2 725.2 498.0 725.7 498.0 726.4C498.0 727.1 497.8 727.8 497.5 728.0C497.2 728.2 497.0 728.9 497.0 729.5C497.0 730.1 496.8 730.8 496.5 731.0C496.2 731.2 496.0 731.9 496.0 732.6C496.0 733.3 495.8 733.8 495.5 733.9C495.2 734.0 495.0 734.5 495.0 735.0C495.0 735.6 494.9 736.0 494.7 736.0C494.5 736.0 493.7 735.3 492.9 734.5C491.7 733.2 491.4 733.0 490.4 733.1C489.4 733.1 489.1 733.3 489.1 733.9C489.0 734.3 488.7 734.8 488.5 735.0C488.2 735.2 488.0 735.7 488.0 736.0C488.0 736.3 487.8 736.8 487.5 737.0C487.2 737.2 487.0 737.7 487.0 738.0C487.0 738.3 486.8 738.8 486.5 739.0C486.2 739.2 486.0 739.9 486.0 740.5C486.0 741.2 485.7 741.8 485.0 742.5C484.4 743.0 484.0 743.7 484.0 744.0C484.0 744.3 483.8 744.8 483.5 745.0C483.2 745.2 483.0 745.7 483.0 746.0C483.0 746.3 482.8 746.8 482.5 747.0C482.2 747.2 482.0 747.7 482.0 748.0C482.0 748.3 481.8 748.8 481.5 749.0C481.2 749.2 481.0 749.7 481.0 750.0C481.0 750.3 480.6 751.0 480.0 751.5C479.4 752.0 479.0 752.7 479.0 753.0C479.0 753.3 478.8 753.8 478.5 754.0C478.2 754.2 478.0 754.7 478.0 755.0C478.0 755.3 477.6 756.0 477.0 756.5C476.4 757.0 476.0 757.7 476.0 758.0C476.0 758.4 471.8 763.0 471.4 763.0C470.9 763.0 470.0 761.3 470.0 760.2C470.0 759.6 469.8 759.0 469.6 759.0C469.1 759.0 468.0 760.4 468.0 761.1C468.0 761.4 467.6 762.1 467.0 762.6C466.4 763.0 466.0 763.7 466.0 764.0C466.0 764.3 465.8 764.8 465.5 765.0C465.2 765.2 465.0 765.7 465.0 766.0C465.0 766.3 464.2 767.3 463.2 768.3C461.1 770.4 460.2 770.5 460.1 768.7C460.0 768.0 459.8 767.3 459.5 767.2C459.3 767.0 459.0 766.4 458.9 766.0C458.8 764.9 457.2 764.8 457.1 765.9C457.0 766.5 446.8 777.0 446.3 777.0C446.1 777.0 446.0 775.4 446.0 773.5C446.0 770.7 445.9 770.0 445.5 770.0C445.3 770.0 445.0 770.2 444.9 770.5C444.8 770.8 444.4 771.0 444.1 771.0C443.7 771.0 443.2 771.2 443.0 771.5C442.8 771.8 442.3 772.0 442.0 772.0C441.7 772.0 441.2 772.2 441.0 772.5C440.8 772.8 440.1 773.0 439.5 773.0C438.9 773.0 438.2 773.2 438.0 773.5C437.8 773.8 437.3 774.0 437.0 774.0C436.7 774.0 436.2 774.2 436.0 774.5C435.8 774.8 435.3 775.0 435.0 775.0C434.7 775.0 434.2 775.2 434.0 775.5C433.8 775.8 433.1 776.0 432.5 776.0C431.9 776.0 431.2 776.2 431.0 776.5C430.7 776.8 430.0 777.0 429.0 777.0C428.0 777.0 427.3 777.2 427.0 777.5C426.7 777.8 426.0 778.0 425.0 778.0C424.0 778.0 423.3 778.2 423.0 778.5C422.8 778.8 422.1 779.0 421.5 779.0C420.9 779.0 420.2 779.2 420.0 779.5C419.7 779.8 419.0 780.0 418.0 780.0C417.0 780.0 416.3 780.2 416.0 780.5C415.8 780.8 415.1 781.0 414.5 781.0C413.9 781.0 413.2 781.2 413.0 781.5C412.8 781.8 412.1 782.0 411.5 782.0C410.9 782.0 410.2 782.2 410.0 782.5C409.7 782.8 409.0 783.0 408.0 783.0C407.0 783.0 406.3 783.2 406.0 783.5C405.8 783.8 405.1 784.0 404.5 784.0C403.9 784.0 403.2 784.2 403.0 784.5C402.7 784.8 402.0 785.0 401.0 785.0C400.0 785.0 399.3 785.2 399.0 785.5C398.7 785.9 397.9 786.0 396.0 786.0C394.1 786.0 393.3 786.1 393.0 786.5C392.7 786.8 391.9 787.0 390.5 787.0C389.1 787.0 388.3 787.2 388.0 787.5C387.7 787.8 387.0 788.0 386.0 788.0C385.0 788.0 384.3 788.2 384.0 788.5C383.7 788.8 383.0 789.0 382.0 789.0C381.0 789.0 380.3 789.2 380.0 789.5C379.7 789.8 378.9 790.0 377.5 790.0C376.1 790.0 375.3 790.2 375.0 790.5C374.5 791.1 370.0 791.2 370.0 790.7C370.0 790.5 370.9 789.5 372.0 788.5C373.1 787.4 374.0 786.3 374.0 785.9C374.0 785.6 374.2 785.2 374.5 785.1C375.1 784.9 375.2 784.0 374.6 784.0C374.5 784.0 373.7 784.7 372.9 785.5C371.7 786.9 371.4 787.0 370.0 787.0C369.0 787.0 368.3 787.2 368.0 787.5C367.8 787.8 367.2 788.0 366.9 787.9C366.0 787.8 365.7 786.4 366.5 786.1C366.8 786.0 367.0 785.7 367.0 785.5C367.0 784.8 364.5 784.8 364.0 785.5C363.7 785.8 363.0 786.0 362.0 786.0C361.0 786.0 360.3 786.2 360.0 786.5C359.7 786.8 359.0 787.0 358.0 787.0C357.0 787.0 356.3 787.2 356.0 787.5C355.8 787.8 355.1 788.0 354.5 788.0C353.9 788.0 353.2 788.2 353.0 788.5C352.8 788.8 352.1 789.0 351.5 789.0C350.9 789.0 350.2 789.2 350.0 789.5C349.8 789.8 349.1 790.0 348.5 790.0C347.9 790.0 347.2 790.2 347.0 790.5C346.8 790.8 346.1 791.0 345.5 791.0C344.9 791.0 344.2 791.2 344.0 791.5C343.8 791.8 343.1 792.0 342.5 792.0C341.9 792.0 341.2 792.2 341.0 792.5C340.7 792.8 340.0 793.0 339.0 793.0C338.0 793.0 337.3 793.2 337.0 793.5C336.8 793.8 336.1 794.0 335.5 794.0C334.9 794.0 334.2 794.2 334.0 794.5C333.7 794.8 333.0 795.0 332.0 795.0C331.0 795.0 330.3 795.2 330.0 795.5C329.7 795.8 329.0 796.0 328.0 796.0C327.0 796.0 326.3 796.2 326.0 796.5C325.7 796.8 324.9 797.0 323.4 797.0C321.9 797.0 321.3 797.1 321.1 797.5C320.9 798.1 320.0 798.2 320.0 797.6C320.0 797.4 320.5 796.8 321.0 796.3C321.6 795.9 322.0 795.3 322.0 794.9C322.0 794.6 322.2 794.2 322.5 794.1C322.8 794.0 323.0 793.7 323.0 793.5C323.0 792.8 321.5 792.9 321.0 793.5C320.8 793.8 320.3 794.0 320.0 794.0C319.7 794.0 319.2 794.2 319.0 794.5C318.6 794.9 317.7 795.0 313.4 794.9L308.2 794.8L308.2 794.0C308.2 793.5 308.4 793.1 308.9 793.0C309.7 792.8 312.0 790.8 312.0 790.3C312.0 789.8 310.5 789.9 310.0 790.5C309.7 790.9 308.9 791.0 307.0 791.0C305.1 791.0 304.3 791.1 304.0 791.5C303.7 791.9 302.9 792.0 301.0 792.0C299.1 792.0 298.3 792.1 298.0 792.5C297.7 792.9 296.8 793.0 294.0 793.0C291.2 793.0 290.3 793.1 290.0 793.5C289.7 793.9 288.8 794.0 286.0 794.0C283.2 794.0 282.3 794.1 282.0 794.5C281.7 794.9 280.8 795.0 278.5 795.0C276.2 795.0 275.3 795.1 275.0 795.5C274.7 795.9 273.8 796.0 271.0 796.0C268.2 796.0 267.3 796.1 267.0 796.5C266.7 796.9 265.8 797.0 263.3 797.0C260.6 797.0 260.0 797.1 260.0 797.5C260.0 797.9 258.7 798.0 250.0 798.0C241.3 798.0 240.0 797.9 240.0 797.5ZM113.3 748.2C114.8 746.7 116.0 745.3 116.0 745.0C116.0 744.7 116.2 744.2 116.5 744.0C116.8 743.8 117.0 743.3 117.0 743.0C117.0 742.7 118.8 740.7 121.0 738.5C124.8 734.7 125.6 733.5 124.5 733.1C124.2 733.0 124.0 732.6 124.0 732.2C124.0 731.8 123.5 731.0 123.0 730.5C122.5 730.0 122.0 729.2 122.0 728.8C122.0 728.4 121.8 728.0 121.5 727.9C121.2 727.8 121.0 727.4 121.1 726.9C121.2 726.2 121.4 726.2 123.9 726.1C125.8 726.0 126.7 725.8 127.0 725.5C127.3 725.2 128.1 725.0 129.5 725.0C130.9 725.0 131.7 724.8 132.0 724.5C132.3 724.2 133.0 724.0 134.0 724.0C135.0 724.0 135.7 723.8 136.0 723.5C136.2 723.2 136.7 723.0 137.0 723.0C137.3 723.0 137.8 722.8 138.0 722.5C138.2 722.2 138.7 722.0 139.0 722.0C139.3 722.0 139.8 721.8 140.0 721.5C140.2 721.2 140.9 721.0 141.5 721.0C142.1 721.0 142.8 720.8 143.0 720.5C143.2 720.2 143.9 720.0 144.5 720.0C145.1 720.0 145.8 719.8 146.0 719.5C146.3 719.1 147.2 719.0 149.5 719.0C152.4 719.0 152.6 719.0 153.5 718.0C154.0 717.4 154.7 717.0 155.0 717.0C155.2 717.0 155.8 716.7 156.2 716.3C156.9 715.6 157.0 715.2 157.0 713.0C157.0 711.1 157.1 710.3 157.5 710.0C157.8 709.7 158.0 709.0 158.0 708.1C158.0 706.7 158.2 706.4 159.7 704.8C160.7 703.8 161.7 703.0 162.0 703.0C162.3 703.0 162.8 702.8 163.0 702.5C163.2 702.2 163.7 702.0 164.0 702.0C164.3 702.0 164.8 701.8 165.0 701.5C165.2 701.2 165.7 701.0 166.0 701.0C166.3 701.0 167.2 700.3 168.0 699.5C168.8 698.7 169.7 698.0 170.0 698.0C170.3 698.0 171.0 697.6 171.5 697.0C172.0 696.4 172.7 696.0 173.0 696.0C173.3 696.0 173.8 695.8 174.0 695.5C174.3 695.2 175.1 695.0 176.5 695.0C177.9 695.0 178.7 694.8 179.0 694.5C179.3 694.1 180.7 694.0 187.0 694.0C193.3 694.0 194.7 694.1 195.0 694.5C195.3 694.8 196.0 695.0 197.0 695.0C198.0 695.0 198.7 694.8 199.0 694.5C199.2 694.2 199.9 694.0 200.5 694.0C201.3 694.0 201.9 693.7 203.0 692.5C203.8 691.7 204.7 691.0 205.0 691.0C205.3 691.0 206.2 690.3 207.0 689.5C207.8 688.7 208.7 688.0 209.0 688.0C209.3 688.0 210.2 687.3 211.0 686.5C211.8 685.7 212.7 685.0 213.0 685.0C213.3 685.0 214.2 684.3 215.0 683.5C215.8 682.7 216.7 682.0 217.0 682.0C217.3 682.0 218.0 681.6 218.5 681.0C219.0 680.4 219.7 680.0 220.0 680.0C220.3 680.0 221.2 679.3 222.0 678.5C222.8 677.7 223.7 677.0 224.0 677.0C224.3 677.0 224.8 676.8 225.0 676.5C225.2 676.2 225.7 676.0 226.0 676.0C226.3 676.0 227.0 675.6 227.5 675.0C228.0 674.4 228.7 674.0 229.0 674.0C229.2 674.0 230.3 673.2 231.2 672.3L233.0 670.5L233.0 667.0C233.0 664.2 232.9 663.3 232.5 663.0C232.1 662.7 232.0 661.4 232.0 655.5C232.0 649.6 232.1 648.3 232.5 648.0C232.8 647.7 233.0 646.9 233.0 645.5C233.0 644.1 233.2 643.3 233.5 643.0C233.8 642.7 234.0 642.0 234.0 641.0C234.0 640.0 234.2 639.3 234.5 639.0C234.8 638.8 235.0 638.1 235.0 637.5C235.0 636.9 235.2 636.2 235.5 636.0C235.8 635.8 236.0 635.1 236.0 634.5C236.0 633.9 236.2 633.2 236.5 633.0C236.8 632.8 237.0 632.1 237.0 631.5C237.0 630.8 237.3 630.2 238.0 629.5C238.5 629.0 239.0 628.3 239.0 628.0C239.0 627.7 239.5 627.0 240.0 626.5C240.5 626.0 241.0 625.3 241.0 625.0C241.0 624.7 241.2 624.2 241.5 624.0C241.8 623.8 242.0 623.3 242.0 623.0C242.0 622.7 242.5 622.0 243.0 621.5C243.5 621.0 244.0 620.3 244.0 620.0C244.0 619.3 247.3 616.0 248.0 616.0C248.3 616.0 248.8 615.8 249.0 615.5C249.2 615.3 249.7 615.0 250.1 614.9C250.6 614.9 250.8 614.6 250.8 614.0C250.8 613.4 250.6 613.1 250.1 613.1C249.7 613.0 249.2 612.7 249.0 612.5C248.8 612.2 248.3 612.0 248.0 612.0C247.7 612.0 247.0 611.6 246.5 611.0C246.0 610.4 245.3 610.0 245.0 610.0C244.7 610.0 244.2 609.8 244.0 609.5C243.8 609.2 243.3 609.0 243.0 609.0C242.7 609.0 242.0 608.6 241.5 608.0C241.0 607.4 240.3 607.0 240.0 607.0C239.7 607.0 239.0 606.6 238.5 606.0C238.0 605.4 237.3 605.0 237.0 605.0C236.7 605.0 236.2 604.8 236.0 604.5C235.8 604.2 235.3 604.0 235.0 604.0C234.7 604.0 234.0 603.5 233.5 603.0C233.0 602.4 232.3 602.0 232.0 602.0C231.7 602.0 231.2 601.8 231.0 601.5C230.8 601.2 230.3 601.0 230.0 601.0C229.7 601.0 229.0 600.6 228.5 600.0C228.0 599.4 227.3 599.0 227.0 599.0C226.7 599.0 226.2 598.8 226.0 598.5C225.8 598.2 225.3 598.0 225.0 598.0C224.7 598.0 224.0 597.6 223.5 597.0C223.0 596.4 222.3 596.0 222.0 596.0C221.7 596.0 221.2 595.8 221.0 595.5C220.8 595.2 220.3 595.0 220.0 595.0C219.7 595.0 219.0 594.6 218.5 594.0C218.0 593.4 217.3 593.0 217.0 593.0C216.7 593.0 216.2 592.8 216.0 592.5C215.8 592.2 215.3 592.0 215.0 592.0C214.7 592.0 214.0 591.6 213.5 591.0C213.0 590.4 212.3 590.0 212.0 590.0C211.7 590.0 211.2 589.8 211.0 589.5C210.8 589.2 210.3 589.0 210.0 589.0C209.7 589.0 209.0 588.6 208.5 588.0C208.0 587.4 207.3 587.0 207.0 587.0C206.7 587.0 206.0 586.6 205.5 586.0C205.0 585.4 204.3 585.0 204.0 585.0C203.7 585.0 203.0 584.6 202.5 584.0C202.0 583.4 201.3 583.0 201.0 583.0C200.7 583.0 199.8 582.3 199.0 581.5C198.2 580.7 197.3 580.0 197.0 580.0C196.7 580.0 196.0 579.6 195.5 579.0C195.0 578.4 194.3 578.0 194.0 578.0C193.7 578.0 193.0 577.6 192.5 577.0C192.0 576.4 191.3 576.0 191.0 576.0C190.7 576.0 189.8 575.3 189.0 574.5C188.2 573.7 187.3 573.0 187.0 573.0C186.7 573.0 185.8 572.3 185.0 571.5C184.2 570.7 183.3 570.0 183.0 570.0C182.7 570.0 180.0 567.5 177.0 564.5C174.0 561.5 171.3 559.0 171.0 559.0C170.7 559.0 169.1 557.6 167.5 556.0C165.9 554.4 164.3 553.0 164.0 553.0C163.7 553.0 161.9 551.4 160.0 549.5C158.1 547.6 156.3 546.0 156.0 546.0C155.7 546.0 154.6 545.1 153.5 544.0C152.5 542.9 151.5 542.0 151.3 542.0C151.1 542.0 151.0 542.4 151.0 543.0C151.0 543.5 150.8 544.0 150.5 544.1C150.1 544.3 150.0 544.8 150.0 545.9C150.0 547.0 149.8 547.7 149.5 548.0C149.1 548.3 149.0 549.4 149.0 554.0C149.0 558.6 148.9 559.7 148.5 560.0C148.1 560.4 148.0 562.3 148.0 573.5C148.0 584.7 147.9 586.6 147.5 587.0C147.1 587.3 147.0 588.4 147.0 592.5C147.0 596.6 146.9 597.7 146.5 598.0C146.1 598.3 146.0 599.7 146.0 606.0C146.0 612.3 146.1 613.7 146.5 614.0C146.9 614.3 147.0 615.5 147.0 620.5C147.0 625.5 146.9 626.7 146.5 627.0C146.1 627.3 146.0 628.5 146.0 633.5C146.0 638.5 145.9 639.7 145.5 640.0C145.1 640.3 145.0 641.6 145.0 647.0C145.0 652.4 144.9 653.7 144.5 654.0C144.1 654.4 144.0 656.0 144.0 665.0C144.0 674.0 144.1 675.6 144.5 676.0C144.8 676.3 145.0 677.1 145.0 678.5C145.0 679.9 145.2 680.7 145.5 681.0C145.8 681.3 146.0 682.1 146.0 683.5C146.0 684.9 146.2 685.7 146.5 686.0C146.9 686.3 147.0 687.2 147.0 690.0L147.0 693.5L145.0 695.5C143.9 696.6 143.0 697.7 143.0 698.0C143.0 698.3 142.1 699.4 141.0 700.5C139.9 701.6 139.0 702.7 139.0 703.0C139.0 703.3 138.8 703.8 138.5 704.0C138.2 704.2 138.0 704.7 138.0 705.0C138.0 705.3 137.5 706.0 137.0 706.5C136.5 707.0 136.0 707.7 136.0 708.0C136.0 708.3 135.8 708.8 135.5 709.0C135.2 709.2 135.0 709.7 135.0 710.0C135.0 710.3 134.8 710.8 134.5 711.0C134.2 711.2 134.0 711.7 134.0 712.0C134.0 712.3 132.9 713.6 131.5 715.0C130.1 716.4 129.0 717.7 129.0 718.0C129.0 718.7 127.7 719.9 126.9 720.1C126.1 720.2 116.0 730.3 116.0 731.0C116.0 731.3 115.5 732.0 115.0 732.5C114.3 733.2 114.0 733.8 114.0 734.5C114.0 735.1 113.8 735.8 113.5 736.0C113.1 736.3 113.0 737.2 113.0 740.0C113.0 742.8 112.9 743.7 112.5 744.0C112.2 744.3 112.0 745.0 112.0 746.0C112.0 747.0 111.8 747.7 111.5 748.0C111.2 748.2 111.0 748.7 111.0 749.1C111.0 749.4 110.8 749.8 110.5 749.9C110.0 750.1 109.8 751.0 110.3 751.0C110.5 751.0 111.8 749.8 113.3 748.2Z",
    fill: "rgba(var(--deep-rgb),1)",
    fillRule: "evenodd"
  })), React.createElement("path", {
    d: "M0 512 V412 L0 410 L20 390 L40 410 L40 404 L60 380 L84 402 L84 372 L98 318 L112 372 L112 414 L130 396 L150 414 L150 430 L160 430 L178 414 L196 430 L196 444 L206 444 L206 432 L214 432 L214 444 L246 444 L246 440 L272 424 L298 440 L298 448 L318 448 L318 432 L340 418 L362 432 L362 420 L372 420 L372 410 L380 410 L380 418 L392 418 L414 392 L436 414 L436 406 L454 390 L472 406 L472 400 L490 382 L512 400 V512 Z",
    fill: "rgba(var(--deep-rgb),1)"
  }), React.createElement("rect", {
    x: "14",
    y: "414",
    width: "10",
    height: "12",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "1"
  }), React.createElement("rect", {
    x: "53",
    y: "398",
    width: "13",
    height: "15",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "1"
  }), React.createElement("rect", {
    x: "66",
    y: "412",
    width: "8",
    height: "10",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.7"
  }), React.createElement("rect", {
    x: "94",
    y: "384",
    width: "8",
    height: "13",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.9"
  }), React.createElement("rect", {
    x: "124",
    y: "416",
    width: "10",
    height: "11",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.8"
  }), React.createElement("rect", {
    x: "172",
    y: "432",
    width: "9",
    height: "10",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.75"
  }), React.createElement("rect", {
    x: "228",
    y: "450",
    width: "10",
    height: "9",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.6"
  }), React.createElement("rect", {
    x: "266",
    y: "436",
    width: "10",
    height: "11",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.85"
  }), React.createElement("rect", {
    x: "334",
    y: "434",
    width: "9",
    height: "11",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.7"
  }), React.createElement("rect", {
    x: "406",
    y: "402",
    width: "12",
    height: "14",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "1"
  }), React.createElement("rect", {
    x: "420",
    y: "420",
    width: "8",
    height: "9",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.6"
  }), React.createElement("rect", {
    x: "448",
    y: "404",
    width: "10",
    height: "12",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.85"
  }), React.createElement("rect", {
    x: "486",
    y: "398",
    width: "11",
    height: "13",
    rx: "2.5",
    fill: "var(--amber)",
    opacity: "0.9"
  })))), React.createElement("div", {
    className: "brand-k"
  }, "Loups-Garous \xB7 Aide au meneur"), React.createElement("div", {
    className: "brand-t"
  }, "Le Village s'endort"), React.createElement(OfflineBadge, null));
}
function OfflineBadge() {
  const [st, setSt] = useState(window.__ptgOffline || null);
  useEffect(() => {
    const f = e => setSt(e.detail);
    window.addEventListener('ptg-offline', f);
    return () => window.removeEventListener('ptg-offline', f);
  }, []);
  if (!st) return null;
  return React.createElement("div", {
    className: `offl ${st}`
  }, st === 'ready' ? '✓ Fonctionne sans réseau' : 'Préparation du mode hors ligne… gardez l\'appli ouverte avec du réseau');
}
function App() {
  const clearSave = () => {
    ['ptg_screen', 'ptg_count', 'ptg_activeRoles', 'ptg_players', 'ptg_nightCount', 'ptg_lastNight', 'ptg_voleurRole', 'ptg_lastSalvateur', 'ptg_variants', 'ptg_na', 'ptg_nightIdx', 'ptg_undo'].forEach(k => {
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    });
  };
  React.useEffect(() => {
    const prevent = e => e.preventDefault();
    document.addEventListener('contextmenu', prevent);
    const beforeUnload = e => {
      e.preventDefault();
      e.returnValue = 'La partie en cours sera perdue. Continuer ?';
      return e.returnValue;
    };
    window.addEventListener('beforeunload', beforeUnload);
    window.history.pushState(null, '', window.location.href);
    const blockBack = e => {
      window.history.pushState(null, '', window.location.href);
    };
    window.addEventListener('popstate', blockBack);
    let touchStartX = 0;
    const onTouchStart = e => {
      touchStartX = e.touches[0].clientX;
    };
    const onTouchMove = e => {
      const dx = e.touches[0].clientX - touchStartX;
      if (touchStartX < 30 && dx > 0 || touchStartX > window.innerWidth - 30 && dx < 0) {
        e.preventDefault();
      }
    };
    document.addEventListener('touchstart', onTouchStart, {
      passive: true
    });
    document.addEventListener('touchmove', onTouchMove, {
      passive: false
    });
    return () => {
      document.removeEventListener('contextmenu', prevent);
      window.removeEventListener('beforeunload', beforeUnload);
      window.removeEventListener('popstate', blockBack);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
    };
  }, []);
  const loadSave = key => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch (e) {
      return null;
    }
  };
  const save = (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  };
  const [screen, setScreen] = useState(() => loadSave('ptg_screen') || 'count');
  const [staleAsk, setStaleAsk] = useState(() => {
    const t = loadSave('ptg_lastActive'),
      sc = loadSave('ptg_screen');
    return sc === 'game' && t && Date.now() - t > 3 * 3600e3 ? Date.now() - t : null;
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeConfirm, setHomeConfirm] = useState(false);
  const [count, setCount] = useState(() => loadSave('ptg_count') || 8);
  const [activeRoles, setActiveRoles] = useState(() => loadSave('ptg_activeRoles') || {});
  const [players, setPlayers] = useState(() => loadSave('ptg_players') || Array.from({
    length: 8
  }, (_, i) => mkP(i + 1)));
  const [selId, setSelId] = useState(null);
  const [showNight, setShowNight] = useState(false);
  const [nightIdx, setNightIdx] = useState(() => (loadSave('ptg_nightIdx') || [0, 0])[0]);
  const [showEveryNight, setShowEveryNight] = useState(false);
  const [everyNightIdx, setEveryNightIdx] = useState(() => (loadSave('ptg_nightIdx') || [0, 0])[1]);
  const [nightCount, setNightCount] = useState(() => loadSave('ptg_nightCount') || 1);
  const [na, setNaState] = useState(() => ({
    ...mkNA(),
    ...(loadSave('ptg_na') || {})
  }));
  const [undoNight, setUndoNight] = useState(() => loadSave('ptg_undo') || null);
  const [undoAsk, setUndoAsk] = useState(false);
  const [huntPick, setHuntPick] = useState(null);
  const [lastNight, setLastNight] = useState(() => loadSave('ptg_lastNight') || null);
  const [lastSalvateurTarget, setLastSalvateurTarget] = useState(() => loadSave('ptg_lastSalvateur') || null);
  const [voleurChosenRole, setVoleurChosenRole] = useState(() => loadSave('ptg_voleurRole') || null);
  const [dragIdx, setDragIdx] = useState(null);
  const [showReorder, setShowReorder] = useState(false);
  const [playersFolded, setPlayersFolded] = useState(false);
  const [servanteAsk, setServanteAsk] = useState(null);
  const [variants, setVariants] = useState(() => loadSave('ptg_variants') || {});
  CURV = variants;
  const [theme, setTheme] = useState(() => loadSave('ptg_theme') || 'nuit');
  const eggRef = React.useRef({
    n: 0,
    t: 0,
    prev: 'nuit'
  });
  const [egg, setEgg] = useState(null);
  const eggTimer = React.useRef(null);
  const showEgg = (txt, ms = 900) => {
    setEgg(txt);
    clearTimeout(eggTimer.current);
    eggTimer.current = setTimeout(() => setEgg(null), ms);
  };
  const ensureArcadeFont = () => {
    if (document.getElementById('arcfont')) return;
    const l = document.createElement('link');
    l.id = 'arcfont';
    l.rel = 'stylesheet';
    l.href = 'fonts/arcade.css';
    document.head.appendChild(l);
  };
  const chiptune = up => {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      const a = new C();
      const notes = up ? [523.25, 659.25, 783.99, 1046.5] : [1046.5, 783.99, 659.25, 523.25];
      notes.forEach((f, i) => {
        const o = a.createOscillator(),
          g = a.createGain(),
          t0 = a.currentTime + i * .09;
        o.type = 'square';
        o.frequency.value = f;
        g.gain.setValueAtTime(.05, t0);
        g.gain.exponentialRampToValueAtTime(.001, t0 + .12);
        o.connect(g);
        g.connect(a.destination);
        o.start(t0);
        o.stop(t0 + .13);
      });
      setTimeout(() => a.close(), 900);
    } catch (e) {}
  };
  const logoTap = () => {
    const r = eggRef.current,
      now = Date.now();
    r.n = now - r.t < 1500 ? r.n + 1 : 1;
    r.t = now;
    if (r.n === 4) ensureArcadeFont();
    if (r.n >= 4 && r.n < 8) {
      showEgg(`${8 - r.n}…`);
      return;
    }
    if (r.n >= 8) {
      r.n = 0;
      const on = theme !== 'arcade';
      if (on) {
        r.prev = theme;
        ensureArcadeFont();
        setTheme('arcade');
      } else setTheme(r.prev && r.prev !== 'arcade' ? r.prev : 'nuit');
      showEgg(on ? 'MODE ARCADE ACTIVÉ' : 'MODE ARCADE DÉSACTIVÉ', 2200);
      chiptune(on);
      try {
        navigator.vibrate && navigator.vibrate(on ? [30, 40, 30, 40, 60] : [60]);
      } catch (e) {}
    }
  };
  const [variantAsk, setVariantAsk] = useState(null);
  const [shotTarget, setShotTarget] = useState('');
  const [shotResult, setShotResult] = useState(null);
  const [sagePick, setSagePick] = useState([]);
  const [sageResult, setSageResult] = useState(null);
  const [immuneAsk, setImmuneAsk] = useState(null);
  const [voteAsk, setVoteAsk] = useState(null);
  const [showRecap, setShowRecap] = useState(false);
  const [winSeen, setWinSeen] = useState(null);
  const svgRef = React.useRef(null);
  const [tooltip, setTooltip] = useState(null);
  const [showReset, setShowReset] = useState(false);
  const [resetKeep, setResetKeep] = useState([]);
  React.useEffect(() => {
    save('ptg_theme', theme);
    if (theme === 'gold' || theme === 'arcade') document.documentElement.setAttribute('data-theme', theme);else document.documentElement.removeAttribute('data-theme');
    const col = '#050508';
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', col);
    document.documentElement.style.backgroundColor = col;
  }, [theme]);
  React.useEffect(() => {
    save('ptg_screen', screen);
    save('ptg_count', count);
    save('ptg_activeRoles', activeRoles);
    save('ptg_players', players);
    save('ptg_nightCount', nightCount);
    save('ptg_lastNight', lastNight);
    save('ptg_voleurRole', voleurChosenRole);
    save('ptg_lastSalvateur', lastSalvateurTarget);
    save('ptg_variants', variants);
    save('ptg_lastActive', Date.now());
  }, [screen, count, activeRoles, players, nightCount, lastNight, voleurChosenRole, lastSalvateurTarget, variants]);
  React.useEffect(() => {
    save('ptg_na', na);
    save('ptg_nightIdx', [nightIdx, everyNightIdx]);
  }, [na, nightIdx, everyNightIdx]);
  React.useEffect(() => {
    save('ptg_undo', undoNight);
  }, [undoNight]);
  useEffect(() => {
    setPlayers(prev => {
      if (count > prev.length) return [...prev, ...Array.from({
        length: count - prev.length
      }, (_, i) => mkP(prev.length + i + 1))];
      return prev.slice(0, count);
    });
  }, [count]);
  const totalR = Object.entries(activeRoles).reduce((s, [k, v]) => s + v * (k === 'TROIS_FRERES' ? 3 : k === 'DEUX_SOEURS' ? 2 : 1), 0);
  const voleurBonus2 = (activeRoles['VOLEUR'] || 0) * (hasVar('VOLEUR', variants) ? 0 : 2);
  const rem = count + voleurBonus2 - totalR;
  const roleWeight = rk => rk === 'TROIS_FRERES' ? 3 : rk === 'DEUX_SOEURS' ? 2 : 1;
  const voleurBonus = (activeRoles['VOLEUR'] || 0) * (hasVar('VOLEUR', variants) ? 0 : 2);
  const totalRSlots = Object.entries(activeRoles).reduce((s, [k, v]) => s + v * roleWeight(k), 0);
  const toggleRole = rk => {
    const w = roleWeight(rk);
    setActiveRoles(prev => {
      const cur = prev[rk] || 0;
      const tot = Object.entries(prev).reduce((s, [k, v]) => s + v * roleWeight(k), 0);
      if (tot + w <= count) return {
        ...prev,
        [rk]: (cur || 0) + 1
      };
      if (cur > 0) {
        const next = cur - 1;
        if (next === 0) {
          const {
            [rk]: _,
            ...rest
          } = prev;
          return rest;
        }
        return {
          ...prev,
          [rk]: next
        };
      }
      return prev;
    });
  };
  const bearGrowl = useMemo(() => {
    const s = {};
    players.forEach(p => {
      if (p.role !== 'MONTREUR_OURS') return;
      if (p.powerless || p.isInfected) {
        s[p.id] = false;
        return;
      }
      const idx = players.findIndex(x => x.id === p.id);
      let L = null,
        R = null;
      for (let i = 1; i <= players.length; i++) {
        const ci = (idx - i + players.length) % players.length;
        if (players[ci].alive && players[ci].id !== p.id) {
          L = players[ci];
          break;
        }
      }
      for (let i = 1; i <= players.length; i++) {
        const ci = (idx + i) % players.length;
        if (players[ci].alive && players[ci].id !== p.id) {
          R = players[ci];
          break;
        }
      }
      s[p.id] = L && isWolf(L) || R && isWolf(R);
    });
    return s;
  }, [players.map(p => `${p.id}-${p.alive}-${p.role}-${p.team}-${p.turnedWolf}-${p.isInfected}-${p.powerless}`).join(',')]);
  useEffect(() => {
    setPlayers(prev => prev.map(p => {
      if (p.role !== 'MONTREUR_OURS') return p;
      const g = !!bearGrowl[p.id];
      return p.bearGrowl !== g ? {
        ...p,
        bearGrowl: g
      } : p;
    }));
  }, [bearGrowl]);
  const stats = useMemo(() => {
    const alive = players.filter(p => p.alive);
    return {
      alive: alive.length,
      solo: alive.filter(p => !isRealWolf(p) && p.role && roleTeam(p.role, variants) === 'solo').length,
      wolves: alive.filter(isRealWolf).length,
      village: alive.filter(p => !isRealWolf(p) && (roleTeam(p.role, variants) === 'village' || roleTeam(p.role, variants) === 'variable')).length
    };
  }, [variants, players.map(p => `${p.id}-${p.alive}-${p.role}-${p.team}-${p.isInfected}-${p.turnedWolf}`).join(',')]);
  const toggleAlive = id => {
    setPlayers(prev => {
      const pl = prev.find(p => p.id === id);
      if (pl.alive) return killDay(prev, id, nightCount);
      return prev.map(p => {
        let u = p;
        if (p.id === id || !p.alive && p.killedBy === id) u = {
          ...u,
          alive: true,
          diedNight: null,
          diedDay: null,
          killedBy: null,
          votedOut: false,
          huntDone: false
        };
        if (p.turnedBy === id) u = {
          ...u,
          turnedWolf: false,
          team: 'variable',
          turnedBy: null
        };
        if (pl.role === 'ANCIEN' && p.powerlessBy === 'ancien') u = {
          ...u,
          powerless: false,
          powerlessBy: null
        };
        return u;
      });
    });
  };
  const servanteTakes = deadId => {
    setPlayers(prev => {
      const dead = prev.find(p => p.id === deadId);
      const serv = prev.find(p => p.role === 'SERVANTE' && p.alive && p.id !== deadId);
      if (!dead || !serv) return prev;
      const r = dead.role;
      const keep = r === 'MARIONNETTISTE' || r === 'IDIOT' || r === 'COMEDIEN';
      const blank = Object.fromEntries(CARD_FIELDS.map(k => [k, mkP(0)[k]]));
      return killDay(prev, deadId, nightCount).map(p => {
        if (p.id === deadId) return {
          ...p,
          votedOut: false,
          huntDone: true
        };
        if (p.id !== serv.id || !p.alive) return p;
        return {
          ...p,
          ...blank,
          role: r,
          team: r === 'CHIEN_LOUP' ? dead.team : roleTeam(r, variants) || null,
          isInfected: false,
          powerless: false,
          powerlessBy: null,
          marionnetteUsed: keep ? !!dead.marionnetteUsed : false,
          mute: keep ? !!dead.mute : false,
          comedienCards: r === 'COMEDIEN' ? dead.comedienCards : undefined,
          model: r === 'ENFANT_SAUVAGE' ? dead.model : null,
          turnedWolf: r === 'ENFANT_SAUVAGE' ? !!dead.turnedWolf : false,
          angelTarget: r === 'ANGE_DECHU' ? dead.angelTarget : null
        };
      });
    });
  };
  const tireurShoot = (shooterId, targetId) => {
    const shooter = players.find(p => p.id === shooterId),
      target = players.find(p => p.id === targetId);
    if (!shooter || !target) return;
    const aurore = isAurore(target);
    const wolf = isWolf(target) || aurore;
    const day = nightCount;
    let next = killDay(players.map(p => p.id === shooterId ? {
      ...p,
      shotUsed: true
    } : p), targetId, day);
    if (!wolf) next = killDay(next, shooterId, day);
    const chain = next.filter(p => !p.alive && players.find(x => x.id === p.id)?.alive && p.id !== targetId && p.id !== shooterId).map(p => p.id);
    if (wolf && !next.find(p => p.id === shooterId).alive) chain.push(shooterId);
    setPlayers(next);
    setShotResult({
      shooterId,
      targetId,
      wolf,
      aurore,
      chain
    });
    setShotTarget('');
  };
  const setNA = u => setNaState(prev => ({
    ...prev,
    ...u
  }));
  const wolvesHurt = hasVar('CHEVALIER', variants) && players.some(p => p.role === 'CHEVALIER' && p.quillHit != null && p.quillHit === nightCount - 1);
  const sageAsk = (sageId, ids) => {
    const wolf = ids.some(id => isWolf(players.find(p => p.id === id)));
    setPlayers(prev => prev.map(p => {
      let u = p;
      if (p.id === sageId) u = {
        ...u,
        sageUsed: true
      };
      if (wolf && ids.includes(p.id)) u = {
        ...u,
        sageSuspect: true
      };
      if (!wolf && p.id === sageId) u = {
        ...u,
        noVote: true,
        noVoteBy: p.noVote ? 'both' : 'sage'
      };
      return u;
    }));
    setSageResult({
      sageId,
      ids,
      wolf
    });
    setSagePick([]);
  };
  const nightSlides = useMemo(() => {
    const slides = FIRST_NIGHT.filter(s => {
      if (s.role === 'LOVER') return activeRoles['CUPIDON'] > 0;
      if (s.role === 'CHARMED') return activeRoles['JOUEUR_FLUTE'] > 0;
      if (s.role === 'LEURRE_INFECT') return activeRoles['INFECT_PERE'] > 0;
      if (s.role === 'COLOSSE_RIPOSTE') return activeRoles['COLOSSE'] > 0;
      if (s.role === 'LOUP') return players.some(p => p.alive && isWolf(p)) || Object.keys(activeRoles).some(k => ROLES[k]?.team === 'loups');
      if (s.role === 'SORCIERE' && s.pos) return activeRoles['SORCIERE'] > 0 && s.pos === 'early' === sorcEarly(variants);
      return activeRoles[s.role] > 0;
    });
    const fixed = slides.map(s => s.role === 'LOUP_BLANC' && hasVar('LOUP_BLANC', variants) ? {
      ...s,
      note: "Se réveille seul pour découvrir son rôle. Il ne se réveille jamais avec les Loups et jouera à partir de la 2e nuit."
    } : s);
    return [...fixed, {
      role: 'RECAP',
      name: 'Récap de la Nuit',
      note: ''
    }];
  }, [activeRoles, variants]);
  const everyNightSlides = useMemo(() => {
    const loupBlancActif = nightCount % 2 === 0;
    const EVERY_NIGHT_DETAIL = [{
      role: 'POUPEE',
      name: 'La Poupée',
      note: "Réveillez le porteur de la poupée : il la donne à un autre joueur. Touchez l'épaule du nouveau porteur.",
      emoji: '🧸'
    }, {
      role: 'NOCTAMBULE',
      name: 'Noctambule',
      note: 'Choisit chez qui il va dormir cette nuit.'
    }, {
      role: 'LOVER',
      name: 'Les Amoureux',
      note: 'Se réveillent sans se parler : veulent-ils divorcer ?'
    }, {
      role: 'VOLEUR',
      name: 'Le Miroir',
      note: "Copie le rôle d'un joueur.",
      pick: true
    }, {
      role: 'COMEDIEN',
      name: 'Comédien',
      note: 'Choisit un pouvoir parmi les cartes au centre.'
    }, {
      role: 'SINGE_SAVANT',
      name: 'Singe Savant',
      note: 'Sort-il de sa cage cette nuit ? Une seule fois dans la partie.'
    }, {
      role: 'VOYANTE',
      name: 'Voyante',
      note: "Regarde secrètement la carte d'un joueur."
    }, {
      role: 'CORBEAU',
      name: 'Corbeau',
      note: 'Désigne un joueur qui aura +2 voix au prochain vote.'
    }, {
      role: 'SALVATORE',
      name: 'Salvateur',
      note: 'Désigne un joueur à protéger cette nuit.'
    }, {
      role: 'TRAPPEUR',
      name: 'Trappeur',
      note: 'Pose son piège devant une maison (pas la même que la nuit dernière).'
    }, {
      role: 'LOUP',
      name: 'Tous les Loups-Garous',
      note: 'Choisissent leur victime.'
    }, {
      role: 'LOUP_VEGAN',
      name: 'Loup Vegan',
      note: 'Se réveille seul et lèche un joueur.'
    }, {
      role: 'PUISSANTE_MERE',
      name: 'Puissante Mère des Loups',
      note: 'Se réveille seule et retire son pouvoir à un Villageois.'
    }, {
      role: 'INFECT_PERE',
      name: 'Infect Père des Loups',
      note: 'Peut transformer la victime en loup.'
    }, {
      role: 'LEURRE_INFECT',
      name: 'Réveil Infecté',
      note: 'Réveillez discrètement la personne infectée par l\'Infect Père.',
      emoji: '🦠'
    }, {
      role: 'GRAND_MECHANT_LOUP',
      name: 'Grand Méchant Loup',
      note: "Peut désigner une 2ème victime."
    }, {
      role: 'SORCIERE',
      name: 'Sorcière',
      note: 'Voit la victime. Peut utiliser ses potions.',
      pos: 'early'
    }, {
      role: 'LOUP_BLANC',
      name: 'Loup Blanc',
      note: hasVar('LOUP_BLANC', variants) ? loupBlancActif ? 'Se réveille seul et tue le joueur de son choix (non obligatoire).' : "Nuit de repos — le Loup de l'Aurore ne se réveille pas cette nuit." : loupBlancActif ? 'Cette nuit, il peut tuer le joueur de son choix, loup ou villageois (non obligatoire).' : 'Nuit de repos — le Loup Blanc ne se réveille pas cette nuit.',
      actif: loupBlancActif
    }, {
      role: 'RENARD',
      name: 'Renard',
      note: 'Inspecte 3 joueurs adjacents.'
    }, {
      role: 'SORCIERE',
      name: 'Sorcière',
      note: 'Voit la victime. Peut utiliser ses potions.',
      pos: 'late'
    }, {
      role: 'JOUEUR_FLUTE',
      name: 'Joueur de Flûte',
      note: 'Enchante 2 joueurs de son choix.'
    }, {
      role: 'CHARMED',
      name: 'Joueurs Charmés',
      note: 'Les joueurs charmés se reconnaissent.'
    }, {
      role: 'COLOSSE_RIPOSTE',
      name: 'Colosse',
      note: "Uniquement s'il a été dévoré par les Loups cette nuit."
    }];
    const hasAlivePlayers = rk => {
      if (rk === 'LOUP') return players.some(p => p.alive && isWolf(p));
      if (rk === 'CHARMED') return players.some(p => p.alive && p.enchanted);
      return players.some(p => p.alive && p.role === rk);
    };
    const NEEDS_ALIVE_PLAYER = ['VOYANTE', 'CORBEAU', 'SALVATORE', 'SORCIERE', 'RENARD', 'COMEDIEN', 'INFECT_PERE', 'GRAND_MECHANT_LOUP', 'JOUEUR_FLUTE', 'SINGE_SAVANT', 'NOCTAMBULE', 'LOUP_VEGAN'];
    const slides = EVERY_NIGHT_DETAIL.filter(s => {
      if (s.role === 'LOVER') return activeRoles['CUPIDON'] > 0 && !!variants.CUPIDON && players.filter(p => p.alive && p.lover).length === 2;
      if (s.role === 'POUPEE') return activeRoles['PETITE_FILLE'] > 0 && hasVar('PETITE_FILLE', variants) && players.some(p => p.alive && p.role === 'PETITE_FILLE') && players.some(p => p.alive && p.doll);
      if (s.role === 'SORCIERE' && s.pos === 'early' !== sorcEarly(variants)) return false;
      if (s.role === 'TRAPPEUR') return activeRoles['TRAPPEUR'] > 0 && players.some(p => p.alive && p.role === 'TRAPPEUR' && !p.trapUsed);
      if (s.role === 'VOLEUR') return nightCount === 3 && activeRoles['VOLEUR'] > 0 && hasVar('VOLEUR', variants) && players.some(p => p.alive && (p.role === 'VOLEUR' || p.pickNight === 3));
      if (s.role === 'CHARMED') return activeRoles['JOUEUR_FLUTE'] > 0 && players.some(p => p.alive && p.enchanted);
      if (s.role === 'LEURRE_INFECT') return activeRoles['INFECT_PERE'] > 0 && players.some(p => p.alive && p.role === 'INFECT_PERE');
      if (s.role === 'LOUP') return players.some(p => p.alive && isWolf(p));
      if (s.role === 'LOUP_BLANC') return activeRoles['LOUP_BLANC'] > 0 && players.some(p => p.alive && p.role === 'LOUP_BLANC');
      if (s.role === 'PUISSANTE_MERE') return nightCount <= 2 && activeRoles['PUISSANTE_MERE'] > 0 && players.some(p => p.alive && p.role === 'PUISSANTE_MERE');
      if (s.role === 'COLOSSE_RIPOSTE') return activeRoles['COLOSSE'] > 0 && players.some(p => p.alive && p.role === 'COLOSSE');
      if (NEEDS_ALIVE_PLAYER.includes(s.role)) return activeRoles[s.role] > 0 && hasAlivePlayers(s.role);
      return activeRoles[s.role] > 0;
    });
    return [...slides, {
      role: 'RECAP',
      name: 'Récap de la Nuit',
      note: ''
    }];
  }, [activeRoles, nightCount, variants, players.map(p => `${p.id}-${p.alive}-${p.role}-${p.lover}-${p.doll}-${p.trapUsed}-${p.pickNight}-${p.isInfected}-${p.turnedWolf}-${p.enchanted}-${p.team}`).join(',')]);
  const applyNight = () => applyNightWith(cleanNA(players, na));
  const applyNightWith = na => {
    setUndoNight({
      players,
      nightCount,
      lastNight,
      lastSalvateurTarget,
      voleurChosenRole,
      na
    });
    const out = computeNight(players, na);
    const act = rk => actor(players, rk)?.id;
    const oneLover = players.filter(p => p.lover).length === 1;
    setPlayers(prev => {
      const justDied = new Set(out.dead);
      const mereT = prev.find(p => p.id === na.mereTarget);
      const mereHits = hasVillagePower(mereT);
      const avocatOn = hasVar('SALVATORE', variants);
      const sorcVar = getVar('SORCIERE', variants)?.key || null;
      const wolfAteWolf = !!(na.wolfVictim && isWolf(prev.find(x => x.id === na.wolfVictim)));
      return prev.map(p => {
        let u = {
          ...p
        };
        if (oneLover && p.lover) {
          u.lover = false;
          u.loverId = null;
        }
        if (p.role === 'CHASSEUR' && justDied.has(p.id) && out.hunter !== p.id) u.huntDone = true;
        u.cursed = false;
        if (na.dollTo) u.doll = p.id === na.dollTo;
        if (justDied.has(p.id)) {
          u.alive = false;
          u.diedNight = nightCount;
        }
        if (out.aurHit === p.id) u.aurLifeUsed = true;
        if (out.ancHit === p.id) u.ancienLifeUsed = true;
        if (out.rustyTarget === p.id) u.rustyDoom = true;
        u.voteImmune = avocatOn && p.id === na.salvateurTarget;
        if (p.id === act('SORCIERE') && sorcVar === 'ALCHIMISTE') {
          const used = [['VIE', na.alchLife], ['MORT', na.alchDeath], ['SOMMEIL', na.alchSleep], ['VERITE', na.alchTruth]].filter(x => x[1]).map(x => x[0]);
          u.alchUsed = [...(p.alchUsed || []), ...used];
        }
        const sleepIt = sorcVar === 'ALCHIMISTE' && !!na.alchSleep && p.id === na.alchSleep;
        const msgIt = hasVar('CORBEAU', variants) && !!na.corbeauTarget && p.id === na.corbeauTarget;
        u.noVote = sleepIt || msgIt;
        u.sageSuspect = false;
        u.noVoteBy = sleepIt && msgIt ? 'both' : sleepIt ? 'alch' : msgIt ? 'corbeau' : null;
        if (out.quillHit === p.id) u.quillHit = nightCount;
        if (p.id === act('TRAPPEUR')) {
          u.lastTrap = na.trapTarget || null;
          if (out.trapTriggered) u.trapUsed = true;
        }
        if (p.id === act('SORCIERE') && sorcVar && sorcVar !== 'ALCHIMISTE') u.potionsUsed = (p.potionsUsed || 0) + (sorcVar === 'EMPOISONNEUSE' ? (na.poisonTargets || []).filter(Boolean).length : (na.healTargets || []).filter(Boolean).length);
        if (p.role === 'LOUP_VEGAN' && wolfAteWolf) u.vegHuntUsed = true;
        if (out.divorcedIds.includes(p.id)) {
          u.lover = false;
          u.loverId = null;
        }
        if (out.infected && p.id === na.wolfVictim) {
          u.isInfected = true;
          u.team = 'loups';
        }
        if (out.puppets.includes(p.id)) {
          u.marionnetteUsed = true;
          u.mute = true;
        }
        if (mereHits && p.id === na.mereTarget) u.powerless = true;
        if (p.id === act('SINGE_SAVANT') && na.singeOut) u.singeUsed = true;
        if (p.id === na.corbeauTarget && !hasVar('CORBEAU', variants)) u.cursed = true;
        if (na.newEnchanted && na.newEnchanted.includes(p.id)) u.enchanted = true;
        if (p.id === na.salvateurTarget && !avocatOn) u.protected = true;
        if (p.role === 'COMEDIEN' && p.comedienCard) {
          u.comedienCards = [...(p.comedienCards || []), p.comedienCard];
          u.comedienCard = '';
        }
        if (p.id === act('INFECT_PERE') && na.infectTransform) u.infectUsed = true;
        if (p.id === act('SORCIERE')) {
          if (na.potionLifeUsed) u.potionLifeUsed = true;
          if (na.potionDeathTarget) u.potionDeathUsed = true;
        }
        if (p.id === act('RENARD') && !hasVar('RENARD', variants) && na.renardTargets.some(id => id !== null)) {
          const hasWolf = na.renardTargets.some(id => {
            const t = prev.find(x => x.id === id);
            return t && isWolf(t);
          });
          if (!hasWolf) u.foxPower = false;
        }
        if (u.role === 'ENFANT_SAUVAGE' && u.alive && u.model && !u.turnedWolf && justDied.has(u.model)) {
          u.turnedWolf = true;
          u.team = 'loups';
        }
        return u;
      });
    });
    const salSaved2 = out.saved;
    const psaved2 = out.psaved && !out.infected;
    const wasted = id => !!(id && lifeUseless(players, na, id));
    const enchantedThisNight = players.filter(p => p.enchanted && p.alive);
    const chienLoupPlayer = players.find(p => p.role === 'CHIEN_LOUP');
    const angeDechuPlayer = players.find(p => p.role === 'ANGE_DECHU');
    const renardPlayer2 = players.find(p => p.role === 'RENARD' && p.alive);
    const cupidonPlayer = players.find(p => p.role === 'CUPIDON');
    const lovers = players.filter(p => p.lover);
    const voleurPlayer = players.find(p => p.role === 'VOLEUR' || voleurChosenRole);
    const comedienPlayer = players.find(p => p.role === 'COMEDIEN');
    const ancienPlayer = players.find(p => p.role === 'ANCIEN');
    const sorcierePlayer = players.find(p => p.role === 'SORCIERE');
    const esPlayer = players.find(p => p.role === 'ENFANT_SAUVAGE');
    const flutePlayer = players.find(p => p.role === 'JOUEUR_FLUTE');
    setLastNight({
      nightNumber: nightCount,
      isFirstNight: nightCount === 1,
      wolfVictimId: na.wolfVictim,
      wolfVictimSaved: salSaved2 || psaved2 || out.wolfTrapped,
      saviorType: out.wolfTrapped ? 'piege' : salSaved2 ? 'salvateur' : psaved2 ? 'potion' : null,
      gmgVictimId: na.gmgVictim,
      gmgBySalv: out.gmgHealed && !(na.healTargets || []).includes(na.gmgVictim),
      infectTransformed: out.infected ? na.wolfVictim : null,
      loupBlancId: na.loupBlancTarget,
      salvateurId: na.salvateurTarget,
      corbeauId: na.corbeauTarget,
      potionDeathId: na.potionDeathTarget,
      potionLifeUsed: na.potionLifeUsed && !!na.wolfVictim,
      potionLifeTargetId: na.potionLifeUsed ? na.wolfVictim : null,
      potionLifeWasted: na.potionLifeUsed && wasted(na.wolfVictim),
      alchLifeWasted: wasted(na.alchLife),
      healWastedIds: (na.healTargets || []).filter(wasted),
      voyanteTargetId: na.voyanteTarget,
      voyanteTargetIsWolf: na.voyanteTarget ? isWolf(players.find(p => p.id === na.voyanteTarget) || {}) : null,
      renardTargetIds: na.renardTargets.filter(Boolean),
      renardResult: na.renardTargets.some(id => id !== null) ? na.renardTargets.some(id => {
        const t = players.find(p => p.id === id);
        return t && isWolf(t);
      }) : null,
      renardLostPower: renardPlayer2 && na.renardTargets.some(id => id !== null) && !na.renardTargets.some(id => {
        const t = players.find(p => p.id === id);
        return t && isWolf(t);
      }),
      newEnchantedIds: na.newEnchanted.filter(Boolean),
      enchantedIds: [...new Set([...enchantedThisNight.map(p => p.id), ...na.newEnchanted.filter(Boolean)])],
      flutePlayerId: flutePlayer?.id,
      cupidonId: cupidonPlayer?.id,
      loversIds: lovers.map(p => p.id),
      voleurId: players.find(p => p.role === 'VOLEUR')?.id,
      voleurChosenRole: voleurChosenRole || null,
      comedienId: comedienPlayer?.id,
      chienLoupId: chienLoupPlayer?.id,
      chienLoupCamp: chienLoupPlayer?.team,
      enfantSauvageId: esPlayer?.id,
      enfantSauvageModelId: esPlayer?.model,
      angeDechuId: angeDechuPlayer?.id,
      angeDechuTargetId: angeDechuPlayer?.angelTarget,
      deadIds: out.dead,
      puppetIds: out.puppets,
      lbPuppet: out.lbPuppet,
      lbSaved: out.lbSaved,
      singeOut: !!na.singeOut,
      singeTargets: (na.singeTargets || []).map(t => ({
        id: t.id,
        wolf: t.wolf
      })),
      singeDied: out.singeDied,
      mereTargetId: na.mereTarget,
      mereEffective: hasVillagePower(players.find(p => p.id === na.mereTarget)),
      colosseKillId: out.colosseKill,
      loverDeaths: out.loverDeaths,
      divorceLoserId: out.divorceLoser,
      divorceWinnerId: out.divorcedIds.find(id => id !== out.divorceLoser) || null,
      avocat: hasVar('SALVATORE', variants),
      dollToId: na.dollTo,
      noctId: na.noctTarget,
      poisonIds: (na.poisonTargets || []).filter(Boolean),
      healIds: (na.healTargets || []).filter(Boolean),
      gmgHealed: out.gmgHealed,
      vegLickId: na.vegLick,
      wolvesHurt: !!wolvesHurt,
      aurHitId: out.aurHit || null,
      ancHitId: out.ancHit || null,
      rustyTargetId: out.rustyTarget || null,
      rustyDeadIds: out.rustyDead || [],
      chasseurDeadId: out.hunter,
      aurore: hasVar('LOUP_BLANC', variants),
      quillHitId: out.quillHit,
      corbeauMessager: hasVar('CORBEAU', variants),
      fouineIds: hasVar('RENARD', variants) ? (na.fouineTargets || []).filter(Boolean) : [],
      fouineSame: (na.fouineTargets || []).filter(Boolean).length === 2 ? (() => {
        const [a, b] = na.fouineTargets.map(id => players.find(p => p.id === id));
        return campOf(a) === campOf(b);
      })() : null,
      pickId: na.pickTarget ? players.find(p => p.pickFrom === na.pickTarget)?.id || null : null,
      pickTargetId: na.pickTarget || null,
      pickRole: na.pickTarget ? players.find(p => p.pickFrom === na.pickTarget)?.role || null : null,
      trapTargetId: out.trapAt || null,
      trapTriggered: out.trapTriggered,
      trapWolfId: out.trapWolf,
      alchimiste: getVar('SORCIERE', variants)?.key === 'ALCHIMISTE',
      alchLifeId: na.alchLife,
      alchDeathId: na.alchDeath,
      alchSleepId: na.alchSleep,
      alchTruthId: na.alchTruth,
      wolfAteWolf: !!(na.wolfVictim && isWolf(players.find(p => p.id === na.wolfVictim) || {}))
    });
    setLastSalvateurTarget(na.salvateurTarget || null);
    setNaState(mkNA());
    setNightIdx(0);
    setEveryNightIdx(0);
    setHuntPick(null);
    setShowNight(false);
    setShowEveryNight(false);
  };
  const redoNight = () => {
    const u = undoNight;
    if (!u) return;
    setPlayers(u.players);
    setNightCount(u.nightCount);
    setLastNight(u.lastNight);
    setLastSalvateurTarget(u.lastSalvateurTarget);
    setVoleurChosenRole(u.voleurChosenRole);
    setNaState({
      ...mkNA(),
      ...u.na
    });
    setUndoNight(null);
    setUndoAsk(false);
    setShowRecap(false);
    setSelId(null);
    setHuntPick(null);
    if (u.nightCount <= 1) {
      setNightIdx(0);
      setShowNight(true);
    } else {
      setEveryNightIdx(0);
      setShowEveryNight(true);
    }
  };
  const assignRole = (pid, rk) => setPlayers(prev => {
    const max = Math.max(1, (activeRoles[rk] || 1) * roleWeight(rk));
    const others = prev.filter(p => p.role === rk && p.id !== pid);
    const drop = others.length >= max ? others[others.length - 1].id : null;
    return prev.map(p => p.id === pid ? {
      ...p,
      role: rk,
      team: roleTeam(rk, variants) || null
    } : p.id === drop ? {
      ...p,
      role: null,
      team: null
    } : p);
  });
  const goHome = () => {
    clearSave();
    setPlayers(prev => prev.map((p, i) => ({
      ...mkP(i + 1),
      name: p.name
    })));
    setActiveRoles({});
    setNightCount(1);
    setNaState(mkNA());
    setNightIdx(0);
    setEveryNightIdx(0);
    setUndoNight(null);
    setVoleurChosenRole(null);
    setLastSalvateurTarget(null);
    setLastNight(null);
    setVariants({});
    setShowRecap(false);
    setWinSeen(null);
    setMenuOpen(false);
    setHomeConfirm(false);
    setStaleAsk(null);
    setScreen('count');
  };
  const openReset = () => {
    setMenuOpen(false);
    setHomeConfirm(false);
    setStaleAsk(null);
    setResetKeep(players.map(p => ({
      id: p.id,
      name: p.name,
      keep: true
    })));
    setShowReset(true);
  };
  const confirmReset = () => {
    clearSave();
    const kept = resetKeep.filter(p => p.keep);
    setPlayers(kept.map((p, i) => ({
      ...mkP(i + 1),
      name: p.name
    })));
    setCount(kept.length);
    setActiveRoles({});
    setNightCount(1);
    setNaState(mkNA());
    setNightIdx(0);
    setEveryNightIdx(0);
    setUndoNight(null);
    setVoleurChosenRole(null);
    setLastSalvateurTarget(null);
    setLastNight(null);
    setVariants({});
    setShowRecap(false);
    setWinSeen(null);
    setShowReset(false);
    setScreen('roles');
  };
  if (screen === 'count') return React.createElement("div", {
    className: "cs"
  }, egg && React.createElement("div", {
    className: "egg"
  }, egg), React.createElement("div", {
    className: "ph"
  }, React.createElement(BrandLogo, {
    theme: theme,
    onTap: logoTap
  })), React.createElement("div", {
    className: "orn"
  }, "\u2726"), React.createElement("div", {
    className: "cs-card"
  }, React.createElement("div", {
    className: "thm-l"
  }, "Ambiance"), React.createElement("div", {
    className: "thm"
  }, React.createElement("button", {
    className: `thm-o${theme === 'nuit' ? ' on' : ''}`,
    onClick: () => setTheme('nuit')
  }, React.createElement("span", {
    className: "thm-s nuit"
  }), "Nuit \xE9toil\xE9e"), React.createElement("button", {
    className: `thm-o${theme === 'gold' ? ' on' : ''}`,
    onClick: () => setTheme('gold')
  }, React.createElement("span", {
    className: "thm-s gold"
  }), "Noir & or"), theme === 'arcade' && React.createElement("button", {
    className: "thm-o on"
  }, React.createElement("span", {
    className: "thm-s arc"
  }), "Arcade")), React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      letterSpacing: '.24em',
      textTransform: 'uppercase',
      color: 'var(--gold-bright)',
      textAlign: 'center',
      marginBottom: '22px'
    }
  }, "Combien de joueurs\xA0?"), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '14px',
      marginBottom: '24px'
    }
  }, React.createElement("button", {
    className: "stepbtn",
    disabled: count <= 5,
    onClick: () => setCount(n => Math.max(5, n - 1))
  }, "\u2212"), React.createElement("div", {
    className: "cn-num"
  }, count), React.createElement("button", {
    className: "stepbtn",
    disabled: count >= 24,
    onClick: () => setCount(n => Math.min(24, n + 1))
  }, "+")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px',
      justifyContent: 'center',
      flexWrap: 'wrap',
      marginBottom: '28px'
    }
  }, [8, 10, 12, 15, 18].map(n => React.createElement("button", {
    key: n,
    className: `preset${count === n ? ' on' : ''}`,
    onClick: () => setCount(n)
  }, n))), React.createElement("button", {
    className: "btn-p",
    onClick: () => setScreen('roles')
  }, "Choisir les r\xF4les \u2192")), React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      letterSpacing: '.25em',
      color: 'rgba(var(--ink-rgb),.45)',
      marginTop: '30px',
      textTransform: 'uppercase',
      textAlign: 'center'
    }
  }, "Play Thau'Gether"));
  const reorderPlayers = (fromIdx, toIdx, keepIds) => {
    if (fromIdx === toIdx || fromIdx == null || toIdx < 0 || toIdx >= players.length) return;
    setPlayers(prev => {
      const arr = [...prev];
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);
      return keepIds ? arr : arr.map((p, i) => ({
        ...p,
        id: i + 1
      }));
    });
  };
  const incRole = rk => {
    const w = roleWeight(rk);
    setActiveRoles(prev => {
      const bonus = (prev['VOLEUR'] || 0) * (hasVar('VOLEUR', variants) ? 0 : 2);
      const tot = Object.entries(prev).reduce((s, [k, v]) => s + v * roleWeight(k), 0);
      if (tot + w > count + bonus) return prev;
      return {
        ...prev,
        [rk]: (prev[rk] || 0) + 1
      };
    });
  };
  const decRole = rk => {
    setActiveRoles(prev => {
      const cur = prev[rk] || 0;
      if (cur === 0) return prev;
      const next = cur - 1;
      if (next === 0) {
        const {
          [rk]: _,
          ...rest
        } = prev;
        return rest;
      }
      return {
        ...prev,
        [rk]: next
      };
    });
  };
  if (screen === 'roles') return React.createElement("div", {
    className: "rs",
    onClick: () => setTooltip(null)
  }, egg && React.createElement("div", {
    className: "egg"
  }, egg), React.createElement("div", {
    className: "ph"
  }, React.createElement(BrandLogo, {
    theme: theme,
    onTap: logoTap
  }), React.createElement("p", {
    style: {
      fontSize: '14px',
      letterSpacing: '.24em',
      color: 'rgba(var(--ink-rgb),.70)',
      textTransform: 'uppercase'
    }
  }, "S\xE9lection des r\xF4les")), React.createElement("div", {
    className: "orn"
  }, "\u2726"), React.createElement("div", {
    className: "rs-grid"
  }, React.createElement("div", {
    className: "rcol"
  }, React.createElement("div", {
    className: "rcol-hdr"
  }, React.createElement("span", {
    className: "rcol-t"
  }, "Joueurs"), React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      color: 'rgba(var(--acc-rgb),.50)'
    }
  }, players.length), React.createElement("button", {
    className: "pfold",
    onClick: e => {
      e.stopPropagation();
      setPlayersFolded(f => !f);
    },
    "aria-label": "Replier la liste"
  }, playersFolded ? '\u25be' : '\u25b4'))), React.createElement("div", {
    className: `plist-body${playersFolded ? ' folded' : ''}`
  }, players.map((p, i) => {
    const unset = /^Joueur \d+$/.test(p.name);
    return React.createElement("div", {
      key: p.id,
      className: `plist-row${dragIdx === i ? ' dragging' : ''}`,
      draggable: "true",
      onContextMenu: e => e.preventDefault(),
      onDragStart: e => {
        e.dataTransfer.effectAllowed = 'move';
        setDragIdx(i);
      },
      onDragEnd: () => setDragIdx(null),
      onDragOver: e => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
      },
      onDrop: e => {
        e.preventDefault();
        reorderPlayers(dragIdx, i);
        setDragIdx(null);
      }
    }, React.createElement("span", {
      className: "drag-handle no-select"
    }, "\u282F"), React.createElement("span", {
      className: "plist-i"
    }, i + 1), React.createElement("input", {
      className: `plist-in${unset ? ' unset' : ''}`,
      value: p.name,
      onClick: e => e.stopPropagation(),
      onChange: e => setPlayers(prev => prev.map(x => x.id === p.id ? {
        ...x,
        name: e.target.value
      } : x)),
      onFocus: e => e.target.select()
    }));
  }))), React.createElement("div", {
    className: "rcol"
  }, React.createElement("div", {
    className: "rcol-hdr"
  }, React.createElement("span", {
    className: "rcol-t"
  }, "R\xF4les"), React.createElement("span", {
    className: `rcol-n ${rem === 0 ? 'ok' : 'warn'}`
  }, totalR, " ", React.createElement("span", {
    style: {
      opacity: .45,
      fontWeight: '400'
    }
  }, "/ ", count + voleurBonus2))), Object.entries(TEAMS).map(([team, {
    label,
    keys
  }]) => React.createElement("div", {
    key: team,
    className: "team-blk"
  }, React.createElement("div", {
    className: `team-hdr ${team}`
  }, label), React.createElement("div", {
    className: "rgrid"
  }, [...keys].sort((a, b) => ROLES[a]?.name.localeCompare(ROLES[b]?.name, 'fr')).map(rk => {
    const r = ROLES[rk];
    if (!r) return null;
    const cnt = activeRoles[rk] || 0,
      on = cnt > 0;
    const hv = !!VARIANTS[rk],
      isV = on && hasVar(rk, variants),
      cv = isV ? getVar(rk, variants) : null;
    return React.createElement("div", {
      key: rk,
      className: `rcard${on ? ` on on-${r.team}` : ''}${hv ? ' hasv' : ''}${isV ? ' isv' : ''}`,
      onClick: e => {
        e.stopPropagation();
        if (on) return;
        if (hv) {
          setVariantAsk(rk);
          return;
        }
        incRole(rk);
      }
    }, React.createElement("button", {
      className: "rinfo",
      onClick: e => {
        e.stopPropagation();
        setTooltip(tooltip === rk ? null : rk);
      },
      "aria-label": "Description"
    }, "\u2139"), hv && !on && React.createElement("span", {
      className: "rvdot",
      title: "Variante maison disponible"
    }, "\u2726"), React.createElement("div", {
      className: "rcard-body"
    }, React.createElement("div", {
      className: "rcard-emo"
    }, isV ? cv.emoji : r.emoji), React.createElement("div", {
      className: "rcard-nm"
    }, isV && cv.rename ? cv.rename : r.name), on && hv && React.createElement("button", {
      className: `rcard-var${isV ? ' on' : ''}`,
      onClick: e => {
        e.stopPropagation();
        setVariantAsk(rk);
      }
    }, isV ? cv.rename ? '✦ Variante' : `✦ ${cv.label}` : 'Version normale', " \u25BE")), on && React.createElement("div", {
      className: "rbar",
      onClick: e => e.stopPropagation()
    }, React.createElement("button", {
      onClick: () => decRole(rk),
      "aria-label": "Retirer"
    }, "\u2212"), React.createElement("div", {
      className: "rbar-n"
    }, cnt), React.createElement("button", {
      onClick: () => incRole(rk),
      "aria-label": "Ajouter"
    }, "+")));
  })))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      marginTop: '10px'
    }
  }, React.createElement("button", {
    className: "btn-g",
    onClick: () => setScreen('count')
  }, "\u2190 Retour"), React.createElement("button", {
    className: "btn-p",
    style: {
      flex: 1
    },
    disabled: rem !== 0,
    onClick: () => setScreen('game')
  }, rem === 0 ? '\u2694 Commencer la partie \u2694' : rem > 0 ? `Encore ${rem} r\u00f4le${rem > 1 ? 's' : ''}` : `${Math.abs(rem)} r\u00f4le${Math.abs(rem) > 1 ? 's' : ''} en trop`)))), tooltip && React.createElement("div", {
    className: "ov",
    style: {
      zIndex: 300,
      alignItems: 'center'
    },
    onClick: () => setTooltip(null)
  }, React.createElement("div", {
    className: "pmod",
    style: {
      maxWidth: '400px'
    },
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: '12px'
    }
  }, React.createElement("div", {
    className: "nse",
    style: {
      width: '96px',
      height: '96px',
      fontSize: '46px',
      margin: '0 auto 12px'
    }
  }, ROLES[tooltip]?.emoji), React.createElement("div", {
    style: {
      fontSize: '24px',
      fontWeight: '700',
      color: 'var(--ink)',
      marginBottom: '4px'
    }
  }, ROLES[tooltip]?.name), React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '12px',
      letterSpacing: '.2em',
      textTransform: 'uppercase',
      color: {
        loups: 'var(--blood)',
        village: 'var(--green)',
        solo: 'var(--purple)',
        variable: 'var(--amber)'
      }[ROLES[tooltip]?.team] || 'var(--ink)'
    }
  }, {
    loups: '\u2694 Loups',
    village: '\ud83c\udf3f Village',
    solo: '\u2b50 Solo',
    variable: '\ud83c\udf00 Variable'
  }[ROLES[tooltip]?.team])), React.createElement("div", {
    style: {
      width: '100%',
      height: '1px',
      background: 'linear-gradient(to right,transparent,rgba(255,255,255,.18),transparent)',
      marginBottom: '12px'
    }
  }), React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '15px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.90)',
      lineHeight: 1.6,
      textAlign: 'center'
    }
  }, ROLES[tooltip]?.desc), varList(tooltip).map(v => React.createElement("div", {
    key: v.key,
    className: "vinfo"
  }, React.createElement("div", {
    className: "vinfo-t"
  }, "\u2726 Variante maison : ", v.emoji, " ", v.label), React.createElement("div", {
    className: "vinfo-d"
  }, v.desc))), React.createElement("button", {
    className: "mb cls",
    style: {
      marginTop: '16px',
      width: '100%'
    },
    onClick: () => setTooltip(null)
  }, "Fermer"))), variantAsk && VARIANTS[variantAsk] && (() => {
    const rk = variantAsk,
      r = ROLES[rk];
    const on = (activeRoles[rk] || 0) > 0;
    const cur = on ? getVar(rk, variants) : null;
    const pick = key => {
      setVariants(prev => ({
        ...prev,
        [rk]: key
      }));
      if (!on) incRole(rk);
      setVariantAsk(null);
    };
    return React.createElement("div", {
      className: "ov",
      style: {
        zIndex: 310
      },
      onClick: () => setVariantAsk(null)
    }, React.createElement("div", {
      className: "vmod",
      onClick: e => e.stopPropagation()
    }, React.createElement("div", {
      className: "vmod-t"
    }, r.emoji, " ", r.name), React.createElement("div", {
      className: "vmod-s"
    }, "Quelle version jouez-vous\xA0?"), React.createElement("button", {
      className: `vopt${on && !hasVar(rk, variants) ? ' sel' : ''}`,
      onClick: () => pick(false)
    }, React.createElement("span", {
      className: "vopt-e"
    }, r.emoji), React.createElement("span", {
      className: "vopt-b"
    }, React.createElement("span", {
      className: "vopt-n"
    }, "Version normale"), React.createElement("span", {
      className: "vopt-d"
    }, r.desc))), varList(rk).map(v => React.createElement("button", {
      key: v.key,
      className: `vopt v${cur && cur.key === v.key ? ' sel' : ''}`,
      onClick: () => pick(v.key)
    }, React.createElement("span", {
      className: "vopt-e"
    }, v.emoji), React.createElement("span", {
      className: "vopt-b"
    }, React.createElement("span", {
      className: "vopt-n"
    }, "\u2726 Variante : ", v.label), React.createElement("span", {
      className: "vopt-d"
    }, v.desc)))), React.createElement("button", {
      className: "mb cls",
      style: {
        width: '100%',
        marginTop: '4px'
      },
      onClick: () => setVariantAsk(null)
    }, "Annuler")));
  })(), React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      letterSpacing: '.2em',
      color: 'rgba(var(--ink-rgb),.40)',
      padding: '14px',
      textTransform: 'uppercase',
      textAlign: 'center'
    }
  }, "Play Thau'Gether"));
  const n = players.length,
    cx = 50,
    cy = 50;
  const rv = n <= 10 ? 38 : n <= 14 ? 42 : n <= 18 ? 46 : 50;
  const arcSpace = 2 * Math.PI * rv / Math.max(n, 1);
  const nodeR = Math.max(4, Math.min(6.6, arcSpace * 0.36));
  const nameMax = n <= 10 ? 9 : n <= 16 ? 7 : 5;
  const nameFS = Math.max(2.4, Math.min(3.3, nodeR * 0.5));
  const emojiFS = nodeR * 1.12;
  const nameDY = nodeR + nameFS + 1.2;
  const svgHalf = rv + nodeR + 9;
  const viewBox = `${cx - svgHalf} ${cy - svgHalf} ${svgHalf * 2} ${svgHalf * 2}`;
  const NEEDS_ALIVE = ['VOYANTE', 'CORBEAU', 'SALVATORE', 'SORCIERE', 'RENARD', 'COMEDIEN', 'INFECT_PERE', 'GRAND_MECHANT_LOUP', 'JOUEUR_FLUTE', 'LOUP_BLANC', 'SINGE_SAVANT', 'PUISSANTE_MERE', 'COLOSSE', 'NOCTAMBULE', 'LOUP_VEGAN'];
  const nightBarItems = EVERY_NIGHT.filter(it => {
    if (it.role === 'POUPEE') return activeRoles['PETITE_FILLE'] > 0 && hasVar('PETITE_FILLE', variants) && players.some(p => p.alive && p.role === 'PETITE_FILLE') && players.some(p => p.alive && p.doll);
    if (it.role === 'SORCIERE' && it.pos === 'early' !== sorcEarly(variants)) return false;
    if (it.role === 'TRAPPEUR') return activeRoles['TRAPPEUR'] > 0 && players.some(p => p.alive && p.role === 'TRAPPEUR' && !p.trapUsed);
    if (it.role === 'VOLEUR') return nightCount === 3 && activeRoles['VOLEUR'] > 0 && hasVar('VOLEUR', variants) && players.some(p => p.alive && p.role === 'VOLEUR');
    if (it.role === 'LOVER') return activeRoles['CUPIDON'] > 0 && !!variants.CUPIDON && players.filter(p => p.alive && p.lover).length === 2;
    if (it.role === 'CHARMED') return activeRoles['JOUEUR_FLUTE'] > 0 && players.some(p => p.alive && p.enchanted);
    if (it.role === 'LOUP') return players.some(p => p.alive && isWolf(p));
    if (it.role === 'PUISSANTE_MERE' && nightCount > 2) return false;
    if (it.role === 'LOUP_BLANC' && nightCount % 2 === 1) return false;
    if (NEEDS_ALIVE.includes(it.role)) return activeRoles[it.role] > 0 && players.some(p => p.alive && p.role === it.role);
    return activeRoles[it.role] > 0;
  }).map(it => ({
    ...it,
    name: getVar(it.role, variants)?.rename || it.name,
    emoji: it.emoji || roleEmoji(it.role, variants)
  }));
  const bear = players.find(p => p.role === 'MONTREUR_OURS' && p.alive);
  const annabelle = hasVar('PETITE_FILLE', variants) ? players.find(p => p.role === 'PETITE_FILLE') : null;
  const dollHolder = players.find(p => p.doll);
  const annabelleWins = !!(annabelle && annabelle.alive && dollHolder && !dollHolder.alive);
  const hunter = !hasVar('CHASSEUR', variants) && nightCount > 1 ? players.find(p => p.role === 'CHASSEUR' && !p.alive && !p.huntDone && !p.powerless && !p.isInfected) : null;
  const hunterAsk = hunter && !showRecap && !showNight && !showEveryNight && !selId && !undoAsk;
  const winRaw = hunter ? null : computeWinner(players, nightCount);
  const win = winRaw ? {
    ...winRaw,
    sig: winRaw.key + ':' + players.filter(p => p.alive).map(p => p.id).join('-')
  } : null;
  const availRoles = Object.keys(activeRoles);
  const lastNightVictim = lastNight?.wolfVictimId ? players.find(p => p.id === lastNight.wolfVictimId) : null;
  const lastNightPoisoned = lastNight?.potionDeathId ? players.find(p => p.id === lastNight.potionDeathId) : null;
  const lastNightCorbeau = lastNight?.corbeauId ? players.find(p => p.id === lastNight.corbeauId) : null;
  const lastNightLB = lastNight?.loupBlancId ? players.find(p => p.id === lastNight.loupBlancId) : null;
  const recapDead = () => {
    if (!lastNight) return [];
    const nd = [];
    if (Array.isArray(lastNight.deadIds)) nd.push(...lastNight.deadIds);else {
      if (lastNight.wolfVictimId && !lastNight.wolfVictimSaved && !lastNight.infectTransformed) nd.push(lastNight.wolfVictimId);
      if (lastNight.gmgVictimId) nd.push(lastNight.gmgVictimId);
      if (lastNight.potionDeathId) nd.push(lastNight.potionDeathId);
      if (lastNight.loupBlancId) nd.push(lastNight.loupBlancId);
    }
    return [...new Set(nd)];
  };
  const renderRecap = () => {
    const S = ({
      children
    }) => {
      const t = typeof children === 'string' ? children : '';
      const k = t.indexOf(' ');
      return k > 0 ? React.createElement(React.Fragment, null, React.createElement("span", {
        className: "gev-i"
      }, t.slice(0, k)), React.createElement("div", {
        className: "gev-l"
      }, t.slice(k + 1))) : React.createElement("div", {
        className: "gev-l"
      }, children);
    };
    const V = ({
      children,
      bold
    }) => React.createElement("div", {
      className: `gev-v${bold ? ' b' : ''}`
    }, children);
    const Bloc = ({
      children
    }) => React.createElement("div", {
      className: "gev"
    }, children);
    const N = id => players.find(p => p.id === id)?.name || '?';
    const events = [];
    const lnv = lastNight?.wolfVictimId ? players.find(p => p.id === lastNight.wolfVictimId) : null;
    if (lnv) events.push(React.createElement(Bloc, {
      key: "w"
    }, React.createElement(S, null, "\uD83D\uDC3A D\xE9vor\xE9 par les loups"), React.createElement(V, {
      bold: true
    }, lnv.name, " ", React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .6
      }
    }, "(", roleName(lnv.role, variants), ")")), (lastNight.puppetId === lnv.id || (lastNight.puppetIds || []).includes(lnv.id) && !(lastNight.lbPuppet && lastNight.loupBlancId === lnv.id)) && React.createElement(V, null, React.createElement("span", {
      style: {
        color: 'var(--green)',
        fontSize: '13px'
      }
    }, "\uD83E\uDE86 Sa marionnette meurt \xE0 sa place")), lastNight.wolfVictimSaved && React.createElement(V, null, React.createElement("span", {
      style: {
        color: 'var(--green)',
        fontSize: '13px'
      }
    }, lastNight.saviorType === 'piege' ? '🪤 Sauvé par le piège du Trappeur' : lastNight.saviorType === 'salvateur' ? '🛡️ Sauvé par le Salvateur' : '🧪 Sauvé par la potion'))));else events.push(React.createElement(Bloc, {
      key: "nw"
    }, React.createElement(S, null, "\uD83D\uDC3A Les loups"), React.createElement(V, null, lastNight.wolvesHurt ? 'Blessés par le Porc-Épic : aucune victime' : 'Aucune victime')));
    if (lastNight.rustyDeadIds && lastNight.rustyDeadIds.length) events.push(React.createElement(Bloc, {
      key: "rustyd"
    }, React.createElement(S, null, "\u2694\uFE0F \xC9p\xE9e rouill\xE9e"), React.createElement(V, {
      bold: true
    }, lastNight.rustyDeadIds.map(N).join(', '), " meurt du t\xE9tanos")));
    if (lastNight.rustyTargetId) events.push(React.createElement(Bloc, {
      key: "rusty"
    }, React.createElement(S, null, "\u2694\uFE0F Le Chevalier a \xE9t\xE9 d\xE9vor\xE9"), React.createElement(V, null, "Le loup \xE0 sa gauche, ", React.createElement("b", null, N(lastNight.rustyTargetId)), ", mourra la nuit prochaine")));
    if (lastNight.chasseurDeadId) events.push(React.createElement(Bloc, {
      key: "chas"
    }, React.createElement(S, null, "\uD83C\uDFF9 Le Chasseur est mort"), React.createElement(V, null, N(lastNight.chasseurDeadId), " d\xE9signe un joueur qui meurt avec lui")));
    if (lastNight.ancHitId) events.push(React.createElement(Bloc, {
      key: "anc"
    }, React.createElement(S, null, "\uD83D\uDC74 L'Ancien a \xE9t\xE9 attaqu\xE9 par les Loups"), React.createElement(V, {
      bold: true
    }, N(lastNight.ancHitId), " survit"), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Il perd une vie : la prochaine attaque des Loups le tuera"))));
    if (lastNight.aurHitId) events.push(React.createElement(Bloc, {
      key: "aur"
    }, React.createElement(S, null, "\uD83C\uDF05 Loup de l'Aurore attaqu\xE9 par les Loups"), React.createElement(V, {
      bold: true
    }, N(lastNight.aurHitId), " survit"), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Il perd une vie : la prochaine attaque le tuera"))));
    if (lastNight.quillHitId) events.push(React.createElement(Bloc, {
      key: "quill"
    }, React.createElement(S, null, "\uD83E\uDD94 Le Porc-\xC9pic a \xE9t\xE9 d\xE9vor\xE9"), React.createElement(V, null, "Ses piquants blessent les loups : ", React.createElement("b", null, "aucune victime la nuit prochaine"))));
    if (lastNight.pickTargetId) events.push(React.createElement(Bloc, {
      key: "pick"
    }, React.createElement(S, null, "\uD83E\uDE9E Le Miroir a copi\xE9 un r\xF4le"), React.createElement(V, {
      bold: true
    }, N(lastNight.pickId), " devient ", roleName(lastNight.pickRole, variants) || '?'), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Copi\xE9 sur ", N(lastNight.pickTargetId)))));
    if (lastNight.fouineIds?.length === 2) events.push(React.createElement(Bloc, {
      key: "fouine"
    }, React.createElement(S, null, "\uD83E\uDDA1 La Fouine a compar\xE9"), React.createElement(V, {
      bold: true
    }, lastNight.fouineIds.map(id => N(id)).join(' et ')), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        color: lastNight.fouineSame ? 'var(--green)' : 'var(--blood)'
      }
    }, lastNight.fouineSame ? 'Même camp' : 'Camps différents'))));
    if (lastNight.gmgVictimId) events.push(React.createElement(Bloc, {
      key: "g"
    }, React.createElement(S, null, "\uD83D\uDC79 2\xE8me victime (Grand M\xE9chant Loup)"), React.createElement(V, {
      bold: true
    }, N(lastNight.gmgVictimId), " ", React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .6
      }
    }, "(", roleName(players.find(p => p.id === lastNight.gmgVictimId)?.role, variants), ")")), lastNight.gmgHealed && React.createElement(V, null, React.createElement("span", {
      style: {
        color: 'var(--green)',
        fontSize: '13px'
      }
    }, lastNight.trapTriggered && lastNight.trapTargetId === lastNight.gmgVictimId ? '🪤 Sauvé par le piège du Trappeur' : lastNight.alchLifeId === lastNight.gmgVictimId ? '⚗️ Sauvé par la potion de vie' : lastNight.gmgBySalv ? '🛡️ Sauvé par le Salvateur' : '💚 Sauvé par la Guérisseuse')), (lastNight.puppetIds || []).includes(lastNight.gmgVictimId) && !(lastNight.lbPuppet && lastNight.loupBlancId === lastNight.gmgVictimId) && React.createElement(V, null, React.createElement("span", {
      style: {
        color: 'var(--green)',
        fontSize: '13px'
      }
    }, "\uD83E\uDE86 Sa marionnette meurt \xE0 sa place"))));
    if (lastNight.infectTransformed) events.push(React.createElement(Bloc, {
      key: "inf"
    }, React.createElement(S, null, "\uD83E\uDDA0 Transform\xE9 en loup (Infect P\xE8re)"), React.createElement(V, {
      bold: true
    }, N(lastNight.infectTransformed))));
    const lbLives = Array.isArray(lastNight.deadIds) && !lastNight.deadIds.includes(lastNight.loupBlancId);
    if (lastNight.loupBlancId && !(lastNight.trapTriggered && lastNight.loupBlancId === lastNight.trapTargetId)) events.push(React.createElement(Bloc, {
      key: "lb"
    }, React.createElement(S, null, `${lastNight.aurore ? '🌅' : '🤍'} ${lbLives ? 'Attaqué' : 'Tué'} par le ${lastNight.aurore ? "Loup de l'Aurore" : 'Loup Blanc'}`), React.createElement(V, {
      bold: true
    }, N(lastNight.loupBlancId), lbLives ? ' — survit' : ''), lastNight.lbPuppet && React.createElement(V, null, React.createElement("span", {
      style: {
        color: 'var(--green)',
        fontSize: '13px'
      }
    }, "\uD83E\uDE86 Sa marionnette meurt \xE0 sa place")), lastNight.lbSaved && React.createElement(V, null, React.createElement("span", {
      style: {
        color: 'var(--green)',
        fontSize: '13px'
      }
    }, "\uD83D\uDEE1\uFE0F Prot\xE9g\xE9 par le Salvateur"))));
    const lnp = lastNight?.potionDeathId ? players.find(p => p.id === lastNight.potionDeathId) : null;
    if (lnp) events.push(React.createElement(Bloc, {
      key: "pd"
    }, React.createElement(S, {
      color: "var(--purple)"
    }, "\u2620\uFE0F Tu\xE9 par la potion de mort"), React.createElement(V, {
      bold: true
    }, lnp.name)));
    if (lastNight.potionLifeUsed && lastNight.potionLifeTargetId) events.push(React.createElement(Bloc, {
      key: "pv"
    }, React.createElement(S, {
      color: "var(--green)"
    }, "\uD83E\uDDEA Potion de vie utilis\xE9e"), React.createElement(V, {
      bold: true
    }, N(lastNight.potionLifeTargetId), lastNight.potionLifeWasted ? ' — gâchée' : (lastNight.deadIds || []).includes(lastNight.potionLifeTargetId) ? ' — meurt quand même' : ' — survit')));
    if (lastNight.poisonIds?.length) events.push(React.createElement(Bloc, {
      key: "pois"
    }, React.createElement(S, null, "\u2620\uFE0F Empoisonn\xE9"), React.createElement(V, {
      bold: true
    }, lastNight.poisonIds.map(id => N(id)).join(', '))));
    if (lastNight.healIds?.length) events.push(React.createElement(Bloc, {
      key: "heal"
    }, React.createElement(S, null, "\uD83D\uDC9A Soign\xE9 par la Gu\xE9risseuse"), React.createElement(V, {
      bold: true
    }, lastNight.healIds.map(id => N(id) + ((lastNight.healWastedIds || []).includes(id) ? ' (gâchée)' : '')).join(', '))));
    if (lastNight.trapTriggered) events.push(React.createElement(Bloc, {
      key: "trap"
    }, React.createElement(S, null, "\uD83E\uDEA4 Le pi\xE8ge du Trappeur s'est referm\xE9"), React.createElement(V, null, "Devant la maison de ", React.createElement("b", null, N(lastNight.trapTargetId))), lastNight.trapWolfId ? React.createElement(V, {
      bold: true
    }, N(lastNight.trapWolfId), " ", React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .6
      }
    }, "(", roleName(players.find(p => p.id === lastNight.trapWolfId)?.role, variants), ")"), " \u2014 mort dans le pi\xE8ge") : React.createElement(V, null, "Aucun loup n'a pu \xEAtre pris"), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Le Trappeur n'a plus de pi\xE8ge"))));else if (lastNight.trapTargetId) events.push(React.createElement(Bloc, {
      key: "trap0"
    }, React.createElement(S, null, "\uD83E\uDEA4 Pi\xE8ge pos\xE9 devant"), React.createElement(V, {
      bold: true
    }, N(lastNight.trapTargetId)), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Personne n'est tomb\xE9 dedans"))));
    if (lastNight.alchLifeId) events.push(React.createElement(Bloc, {
      key: "alv"
    }, React.createElement(S, null, "\u2697\uFE0F Potion de vie (Alchimiste)"), React.createElement(V, {
      bold: true
    }, N(lastNight.alchLifeId), lastNight.alchLifeWasted ? ' — gâchée' : (lastNight.deadIds || []).includes(lastNight.alchLifeId) ? ' — meurt quand même' : ' — survit')));
    if (lastNight.alchDeathId) events.push(React.createElement(Bloc, {
      key: "ald"
    }, React.createElement(S, null, "\u2697\uFE0F Potion de mort (Alchimiste)"), React.createElement(V, {
      bold: true
    }, N(lastNight.alchDeathId))));
    if (lastNight.alchSleepId) events.push(React.createElement(Bloc, {
      key: "als"
    }, React.createElement(S, null, "\uD83D\uDCA4 Potion de sommeil (Alchimiste)"), React.createElement(V, {
      bold: true
    }, N(lastNight.alchSleepId)), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Ne vote pas aujourd'hui"))));
    if (lastNight.alchTruthId) events.push(React.createElement(Bloc, {
      key: "alt"
    }, React.createElement(S, null, "\uD83D\uDD0D Potion de v\xE9rit\xE9 (Alchimiste)"), React.createElement(V, {
      bold: true
    }, N(lastNight.alchTruthId), " ", React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .6
      }
    }, "(", roleName(players.find(p => p.id === lastNight.alchTruthId)?.role, variants), ")"))));
    if (lastNight.noctId) events.push(React.createElement(Bloc, {
      key: "noct"
    }, React.createElement(S, null, "\uD83C\uDF19 Le Noctambule a dormi chez"), React.createElement(V, {
      bold: true
    }, N(lastNight.noctId)), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Pouvoir supprim\xE9 pour la nuit"))));
    if (lastNight.dollToId) events.push(React.createElement(Bloc, {
      key: "doll"
    }, React.createElement(S, null, "\uD83E\uDDF8 La poup\xE9e est chez"), React.createElement(V, {
      bold: true
    }, N(lastNight.dollToId))));
    if (lastNight.vegLickId) events.push(React.createElement(Bloc, {
      key: "veg"
    }, React.createElement(S, null, "\uD83E\uDD6C L\xE9ch\xE9 par le Loup Vegan"), React.createElement(V, {
      bold: true
    }, N(lastNight.vegLickId))));
    if (lastNight.wolfAteWolf) events.push(React.createElement(Bloc, {
      key: "cann"
    }, React.createElement(S, null, "\uD83D\uDC3A Les loups ont d\xE9vor\xE9 l'un des leurs"), React.createElement(V, null, "Pouvoir utilis\xE9 (une fois par partie)")));
    if (lastNight.salvateurId && lastNight.avocat) events.push(React.createElement(Bloc, {
      key: "avoc"
    }, React.createElement(S, null, "\uD83D\uDCBC D\xE9fendu par l'Avocat"), React.createElement(V, {
      bold: true
    }, N(lastNight.salvateurId)), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Ne peut pas \xEAtre \xE9limin\xE9 au vote"))));
    if (lastNight.salvateurId && !lastNight.avocat) events.push(React.createElement(Bloc, {
      key: "salv"
    }, React.createElement(S, {
      color: "var(--green)"
    }, "\uD83D\uDEE1\uFE0F Prot\xE9g\xE9 par le Salvateur"), React.createElement(V, {
      bold: true
    }, N(lastNight.salvateurId))));
    if (lastNight.corbeauId && lastNight.corbeauMessager) events.push(React.createElement(Bloc, {
      key: "corbm"
    }, React.createElement(S, null, "\u2709\uFE0F Corbeau Messager"), React.createElement(V, {
      bold: true
    }, N(lastNight.corbeauId)), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, "Ne vote pas aujourd'hui"))));else if (lastNight.corbeauId) events.push(React.createElement(Bloc, {
      key: "corb"
    }, React.createElement(S, {
      color: "rgba(var(--ink-rgb),1)"
    }, "\uD83E\uDD85 Curseur Corbeau (+2 votes)"), React.createElement(V, {
      bold: true
    }, N(lastNight.corbeauId))));
    if (lastNight.voyanteTargetId) events.push(React.createElement(Bloc, {
      key: "voy"
    }, React.createElement(S, {
      color: "rgba(196,181,255,1)"
    }, "\uD83D\uDD2E Voyante a inspect\xE9"), React.createElement(V, {
      bold: true
    }, N(lastNight.voyanteTargetId)), React.createElement(V, null, React.createElement("span", {
      style: {
        color: lastNight.voyanteTargetIsWolf ? 'var(--blood)' : 'var(--green)',
        fontSize: '13px'
      }
    }, lastNight.voyanteTargetIsWolf ? "🐺 C'est un loup !" : '✅ Pas un loup'))));
    if (lastNight.renardTargetIds?.length) events.push(React.createElement(Bloc, {
      key: "ren"
    }, React.createElement(S, {
      color: "var(--amber)"
    }, "\uD83E\uDD8A Renard a inspect\xE9"), React.createElement(V, null, lastNight.renardTargetIds.map(id => N(id)).join(', ')), React.createElement(V, null, React.createElement("span", {
      style: {
        color: lastNight.renardResult ? 'var(--blood)' : 'var(--green)',
        fontSize: '13px'
      }
    }, lastNight.renardResult ? "🐺 Loup détecté !" : 'Aucun loup', lastNight.renardLostPower ? ' — pouvoir perdu' : ''))));
    if (lastNight.newEnchantedIds?.length) events.push(React.createElement(Bloc, {
      key: "flute"
    }, React.createElement(S, {
      color: "var(--purple)"
    }, "\uD83C\uDFB5 Nouveaux enchant\xE9s (Fl\xFBte)"), React.createElement(V, {
      bold: true
    }, lastNight.newEnchantedIds.map(id => N(id)).join(' & ')), lastNight.enchantedIds?.length > lastNight.newEnchantedIds?.length && React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .6
      }
    }, "Total : ", lastNight.enchantedIds.map(id => N(id)).join(', ')))));
    if (lastNight.colosseKillId) events.push(React.createElement(Bloc, {
      key: "col"
    }, React.createElement(S, null, "\uD83D\uDCAA Riposte du Colosse"), React.createElement(V, {
      bold: true
    }, N(lastNight.colosseKillId), " ", React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .6
      }
    }, "(emport\xE9)"))));
    if (lastNight.singeOut) events.push(React.createElement(Bloc, {
      key: "singe"
    }, React.createElement(S, {
      color: "var(--amber)"
    }, "\uD83D\uDC12 Singe Savant est sorti"), React.createElement(V, null, (lastNight.singeTargets || []).map(t => N(t.id)).join(', ') || '—'), React.createElement(V, null, React.createElement("span", {
      style: {
        color: lastNight.singeDied ? 'var(--blood)' : 'var(--green)',
        fontSize: '13px'
      }
    }, lastNight.singeDied ? '🐺 A découvert un Loup — mort' : 'Que des Villageois'))));
    if (lastNight.mereTargetId) events.push(React.createElement(Bloc, {
      key: "mere"
    }, React.createElement(S, null, "\uD83D\uDC51 M\xE8re des Loups a cibl\xE9"), React.createElement(V, {
      bold: true
    }, N(lastNight.mereTargetId)), React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        color: lastNight.mereEffective ? 'var(--blood)' : 'rgba(var(--ink-rgb),.62)'
      }
    }, lastNight.mereEffective ? 'Pouvoir supprimé' : 'Aucun effet'))));
    if (lastNight.divorceLoserId) events.push(React.createElement(Bloc, {
      key: "div"
    }, React.createElement(S, {
      color: "#ff8fd0"
    }, "\uD83D\uDC94 Divorce des amoureux"), React.createElement(V, {
      bold: true
    }, N(lastNight.divorceLoserId), " \u2014 perd au chifoumi et meurt"), lastNight.divorceWinnerId && React.createElement(V, null, React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .65
      }
    }, N(lastNight.divorceWinnerId), " n'est plus amoureux", (lastNight.deadIds || []).includes(lastNight.divorceWinnerId) ? '' : ' et survit'))));
    if (lastNight.loverDeaths?.length) events.push(React.createElement(Bloc, {
      key: "chag"
    }, React.createElement(S, {
      color: "#ff8fd0"
    }, "\uD83D\uDC94 Mort de chagrin"), React.createElement(V, {
      bold: true
    }, lastNight.loverDeaths.map(id => N(id)).join(', '))));
    if (lastNight.isFirstNight) {
      if (lastNight.loversIds?.length === 2) events.push(React.createElement(Bloc, {
        key: "cup"
      }, React.createElement(S, {
        color: "#ff8fd0"
      }, "\uD83D\uDC98 Amoureux (Cupidon)"), React.createElement(V, {
        bold: true
      }, lastNight.loversIds.map(id => N(id)).join(' & '))));
      if (lastNight.chienLoupId) events.push(React.createElement(Bloc, {
        key: "cl"
      }, React.createElement(S, {
        color: "var(--amber)"
      }, "\uD83D\uDC15 Chien-Loup a choisi"), React.createElement(V, {
        bold: true
      }, React.createElement("span", {
        style: {
          color: lastNight.chienLoupCamp === 'loups' ? 'var(--blood)' : 'var(--green)'
        }
      }, lastNight.chienLoupCamp === 'loups' ? '🐺 Camp des Loups' : '🌿 Camp Village'))));
      if (lastNight.enfantSauvageId && lastNight.enfantSauvageModelId) events.push(React.createElement(Bloc, {
        key: "es"
      }, React.createElement(S, {
        color: "var(--green)"
      }, "\uD83E\uDDD2 Mod\xE8le Enfant Sauvage"), React.createElement(V, {
        bold: true
      }, N(lastNight.enfantSauvageModelId))));
      if (lastNight.voleurId && lastNight.voleurChosenRole) events.push(React.createElement(Bloc, {
        key: "vol"
      }, React.createElement(S, {
        color: "var(--amber)"
      }, "\uD83C\uDCCF Voleur a pris le r\xF4le"), React.createElement(V, {
        bold: true
      }, ROLES[lastNight.voleurChosenRole]?.emoji, " ", ROLES[lastNight.voleurChosenRole]?.name)));
    }
    return React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))',
        gap: '0 18px',
        alignItems: 'start'
      }
    }, events);
  };
  return React.createElement("div", {
    className: "gs"
  }, React.createElement("div", {
    className: "gtop"
  }, React.createElement("div", {
    className: "gbrand"
  }, React.createElement("div", null, React.createElement("div", {
    className: "gbrand-t"
  }, "Le Village s'endort"), React.createElement("div", {
    className: "gbrand-s"
  }, "Play Thau'Gether"))), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px'
    }
  }, React.createElement("button", {
    className: "ibtn",
    title: "R\xE9organiser les joueurs",
    "aria-label": "R\xE9organiser les joueurs",
    onClick: () => setShowReorder(true)
  }, React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, React.createElement("path", {
    d: "M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"
  }))), React.createElement("button", {
    className: "ibtn",
    title: "Menu",
    "aria-label": "Menu",
    onClick: () => {
      setHomeConfirm(false);
      setMenuOpen(true);
    }
  }, React.createElement("svg", {
    viewBox: "0 0 24 24"
  }, React.createElement("path", {
    d: "M4 7h16M4 12h16M4 17h16"
  }))))), React.createElement("div", {
    className: "gstats"
  }, React.createElement("span", {
    className: "gstat w"
  }, React.createElement("i", null), stats.wolves, " loup", stats.wolves > 1 ? 's' : ''), React.createElement("span", {
    className: "gstat v"
  }, React.createElement("i", null), stats.village, " villageois"), stats.solo > 0 && React.createElement("span", {
    className: "gstat"
  }, React.createElement("i", {
    style: {
      background: 'var(--purple)'
    }
  }), stats.solo, " solo"), players.some(p => !p.alive) && React.createElement("span", {
    className: "gstat d"
  }, React.createElement("i", null), players.filter(p => !p.alive).length, " mort", players.filter(p => !p.alive).length > 1 ? 's' : '')), win && winSeen === win.sig && React.createElement("button", {
    className: `winbar ${win.cls}`,
    onClick: () => setWinSeen(null)
  }, React.createElement("span", {
    style: {
      fontSize: '26px'
    }
  }, win.emoji), React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, React.createElement("b", null, "Partie termin\xE9e \xB7 ", win.title), React.createElement("small", null, win.sub)), React.createElement("span", {
    className: "winbar-v"
  }, "Voir")), bear && bear.bearGrowl && React.createElement("div", {
    className: "bear growl"
  }, React.createElement("span", {
    className: "bear-e"
  }, "\uD83D\uDC3B"), React.createElement("div", null, React.createElement("div", {
    className: "bear-t"
  }, "L'ours grogne\xA0!"), React.createElement("div", {
    className: "bear-s"
  }, "Un voisin de ", bear.name, " est un loup"))), bear && !bear.bearGrowl && React.createElement("div", {
    className: "bear calm"
  }, React.createElement("span", {
    className: "bear-e"
  }, "\uD83D\uDC3B"), React.createElement("span", {
    className: "bear-s"
  }, "L'ours de ", bear.name, " est calme")), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, React.createElement("div", {
    className: "board",
    style: {
      margin: 0,
      width: 'min(100vw, 100vh - 200px)',
      maxWidth: '680px'
    }
  }, React.createElement("svg", {
    ref: svgRef,
    viewBox: viewBox,
    className: "csvg"
  }, React.createElement("defs", null, React.createElement("radialGradient", {
    id: "tbg",
    cx: "50%",
    cy: "50%",
    r: "50%"
  }, React.createElement("stop", {
    offset: "0%",
    stopColor: "#ffffff",
    stopOpacity: ".06"
  }), React.createElement("stop", {
    offset: "100%",
    stopColor: "#ffffff",
    stopOpacity: "0"
  })), React.createElement("radialGradient", {
    id: "moon",
    cx: "38%",
    cy: "34%",
    r: "70%"
  }, React.createElement("stop", {
    offset: "0%",
    style: {
      stopColor: 'var(--moon1)'
    }
  }), React.createElement("stop", {
    offset: "55%",
    style: {
      stopColor: 'var(--moon2)'
    }
  }), React.createElement("stop", {
    offset: "100%",
    style: {
      stopColor: 'var(--moon3)'
    }
  })), React.createElement("radialGradient", {
    id: "mglow",
    cx: "50%",
    cy: "50%",
    r: "50%"
  }, React.createElement("stop", {
    offset: "40%",
    style: {
      stopColor: 'var(--mglow1)',
      stopOpacity: .55
    }
  }), React.createElement("stop", {
    offset: "100%",
    style: {
      stopColor: 'var(--mglow2)',
      stopOpacity: 0
    }
  })), React.createElement("linearGradient", {
    id: "ndg",
    x1: "0",
    y1: "0",
    x2: ".6",
    y2: "1"
  }, React.createElement("stop", {
    offset: "0%",
    stopColor: "#ffffff",
    stopOpacity: ".22"
  }), React.createElement("stop", {
    offset: "100%",
    stopColor: "#ffffff",
    stopOpacity: ".04"
  }))), React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: rv,
    fill: "url(#tbg)",
    stroke: "rgba(255,255,255,.09)",
    strokeWidth: ".3"
  }), React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: rv * .62,
    fill: "url(#mglow)"
  }), React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: rv * .34,
    fill: "url(#moon)"
  }), React.createElement("text", {
    x: cx,
    y: cy - rv * .1,
    textAnchor: "middle",
    style: {
      fontSize: `${rv * .075}px`,
      fill: 'var(--moon-t1)',
      fontWeight: 600,
      letterSpacing: '.3em'
    }
  }, "NUIT"), React.createElement("text", {
    x: cx,
    y: cy + rv * .2,
    textAnchor: "middle",
    style: {
      fontSize: `${rv * .3}px`,
      fill: 'var(--moon-t2)',
      fontWeight: 700
    }
  }, nightCount), players.filter(p => p.lover && p.loverId && p.id < p.loverId).map(p => {
    const pi = players.findIndex(x => x.id === p.id),
      li = players.findIndex(x => x.id === p.loverId);
    const a1 = 360 / n * pi - 90,
      a2 = 360 / n * li - 90;
    const x1 = cx + rv * Math.cos(a1 * Math.PI / 180),
      y1 = cy + rv * Math.sin(a1 * Math.PI / 180);
    const x2 = cx + rv * Math.cos(a2 * Math.PI / 180),
      y2 = cy + rv * Math.sin(a2 * Math.PI / 180);
    return React.createElement("line", {
      key: p.id,
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      stroke: "#ff8fd0",
      strokeWidth: ".45",
      strokeDasharray: "1.2,1.2",
      strokeLinecap: "round",
      opacity: ".85"
    });
  }), players.filter(p => p.role === 'ENFANT_SAUVAGE' && p.model && p.alive).map(p => {
    const es = players.find(x => x.id === p.id),
      mo = players.find(x => x.id === p.model);
    if (!mo) return null;
    const pi = players.findIndex(x => x.id === es.id),
      mi = players.findIndex(x => x.id === mo.id);
    const a1 = 360 / n * pi - 90,
      a2 = 360 / n * mi - 90;
    const x1 = cx + rv * Math.cos(a1 * Math.PI / 180),
      y1 = cy + rv * Math.sin(a1 * Math.PI / 180);
    const x2 = cx + rv * Math.cos(a2 * Math.PI / 180),
      y2 = cy + rv * Math.sin(a2 * Math.PI / 180);
    return React.createElement("g", {
      key: `es-${p.id}`
    }, React.createElement("line", {
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      stroke: "#5eeaa9",
      strokeWidth: ".45",
      strokeDasharray: "1.2,1.2",
      strokeLinecap: "round",
      opacity: ".8"
    }), React.createElement("text", {
      x: (x1 + x2) / 2,
      y: (y1 + y2) / 2 - 1,
      textAnchor: "middle",
      style: {
        fontSize: '3px'
      }
    }, "\uD83E\uDDD2"));
  }), players.map((p, i) => {
    const angle = 360 / n * i - 90,
      rad = angle * Math.PI / 180;
    const px = cx + rv * Math.cos(rad),
      py = cy + rv * Math.sin(rad);
    const dead = !p.alive,
      wolf = isRealWolf(p),
      role = p.role ? {
        ...ROLES[p.role],
        emoji: roleEmoji(p.role, variants),
        team: roleTeam(p.role, variants)
      } : null;
    const tcol = wolf ? '#ff6b81' : role?.team === 'village' ? '#5eeaa9' : role?.team === 'solo' ? '#c4b5ff' : role?.team === 'variable' ? '#ffc46b' : 'var(--accent)';
    const label = p.name.length > nameMax ? p.name.slice(0, nameMax - 1) + '…' : p.name;
    const pillW = label.length * nameFS * .56 + nameFS * 1.5,
      pillH = nameFS * 1.75;
    return React.createElement("g", {
      key: p.id,
      className: "pnode",
      transform: `translate(${px},${py})`,
      onClick: () => setSelId(selId === p.id ? null : p.id),
      style: {
        cursor: 'pointer'
      },
      opacity: dead ? .4 : 1
    }, p.bearGrowl && p.alive && React.createElement(React.Fragment, null, React.createElement("circle", {
      r: nodeR + 2.2,
      fill: "none",
      stroke: "#ff6b81",
      strokeWidth: nodeR * .18
    }), React.createElement("circle", {
      r: nodeR + 2,
      fill: "none",
      stroke: "#ff6b81",
      strokeWidth: nodeR * .16
    }, React.createElement("animate", {
      attributeName: "r",
      values: `${nodeR + 2};${nodeR + 6};${nodeR + 2}`,
      dur: "1.2s",
      repeatCount: "indefinite"
    }), React.createElement("animate", {
      attributeName: "opacity",
      values: ".8;0;.8",
      dur: "1.2s",
      repeatCount: "indefinite"
    })), React.createElement("text", {
      textAnchor: "middle",
      y: -(nodeR + 3.6),
      style: {
        fontSize: `${nameFS * 1.1}px`,
        fill: '#ff9aaa',
        fontWeight: 700
      }
    }, "\uD83D\uDC3B!")), !dead && React.createElement("circle", {
      r: nodeR * 1.25,
      fill: tcol,
      opacity: wolf ? .2 : .1
    }), React.createElement("circle", {
      r: nodeR,
      fill: "rgba(var(--deep-rgb),.92)"
    }), React.createElement("circle", {
      r: nodeR,
      fill: "url(#ndg)",
      stroke: dead ? 'rgba(var(--ink-rgb),.35)' : tcol,
      strokeWidth: nodeR * .085,
      strokeOpacity: wolf ? 1 : .75
    }), React.createElement("text", {
      textAnchor: "middle",
      y: "0",
      dominantBaseline: "central",
      style: {
        fontSize: `${emojiFS * .92}px`
      }
    }, role?.emoji || '❓'), React.createElement("rect", {
      x: -pillW / 2,
      y: nameDY - nameFS * 1.18,
      width: pillW,
      height: pillH,
      rx: pillH / 2,
      fill: "rgba(var(--deep-rgb),.86)",
      stroke: "rgba(255,255,255,.12)",
      strokeWidth: ".15"
    }), React.createElement("text", {
      textAnchor: "middle",
      y: nameDY - nameFS * .05,
      style: {
        fontSize: `${nameFS}px`,
        fill: 'var(--ink)',
        fontWeight: 600,
        textDecoration: dead ? 'line-through' : 'none'
      }
    }, label), !dead && (p.doll || p.voteImmune || p.noVote || p.sageSuspect || p.cursed) && React.createElement("text", {
      x: -nodeR * .8,
      y: -nodeR * .7,
      textAnchor: "middle",
      dominantBaseline: "central",
      style: {
        fontSize: `${nameFS * 1.1}px`
      }
    }, p.doll ? '🧸' : p.voteImmune ? '💼' : p.noVoteBy === 'corbeau' ? '✉️' : p.noVoteBy === 'sage' ? '🦉' : p.noVote ? '💤' : p.sageSuspect ? '⚖️' : '🦅'), !dead && (p.mute || p.powerless) && React.createElement("text", {
      x: nodeR * .8,
      y: -nodeR * .7,
      textAnchor: "middle",
      dominantBaseline: "central",
      style: {
        fontSize: `${nameFS * 1.1}px`
      }
    }, p.powerless ? '⛔' : '🤐'), dead && React.createElement("text", {
      x: nodeR * .8,
      y: -nodeR * .7,
      textAnchor: "middle",
      dominantBaseline: "central",
      style: {
        fontSize: `${nameFS * 1.1}px`
      }
    }, "\uD83D\uDC80"));
  })))), React.createElement("div", {
    style: {
      width: '100%',
      marginTop: '4px',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px'
    }
  }, React.createElement("div", {
    className: "gbtns"
  }, nightCount > 1 && undoNight && React.createElement("button", {
    className: "gbtn",
    onClick: () => setUndoAsk(true)
  }, "\u21A9 Refaire la nuit ", nightCount - 1), nightCount <= 1 ? React.createElement("button", {
    className: "gbtn pri",
    onClick: () => setShowNight(true)
  }, nightIdx > 0 ? 'Reprendre la 1ère nuit →' : 'Lancer la 1ère nuit →') : React.createElement("button", {
    className: "gbtn pri",
    onClick: () => setShowEveryNight(true)
  }, everyNightIdx > 0 ? `Reprendre la nuit ${nightCount} →` : `Lancer la nuit ${nightCount} →`)), React.createElement("div", {
    className: "gpanels"
  }, lastNight && React.createElement("div", {
    className: "gcard",
    style: {
      flex: 2,
      maxHeight: '320px',
      overflowY: 'auto'
    }
  }, React.createElement("div", {
    className: "gcard-h"
  }, React.createElement("div", {
    className: "gcard-t"
  }, "R\xE9sum\xE9 \xB7 Nuit ", lastNight.nightNumber), React.createElement("button", {
    className: "gzoom",
    onClick: () => setShowRecap(true)
  }, "Agrandir \u2922"), React.createElement("div", {
    className: `gpill ${recapDead().length === 0 ? 'ok' : 'bad'}`
  }, recapDead().length === 0 ? 'Aucun mort' : `${recapDead().length} mort${recapDead().length > 1 ? 's' : ''}`)), renderRecap()), React.createElement("div", {
    className: "gcard gorder"
  }, React.createElement("div", {
    className: "gorder-t"
  }, "Ordre de nuit"), nightBarItems.map((it, i) => React.createElement("div", {
    key: i,
    className: "gorder-i"
  }, React.createElement("span", {
    className: "gorder-n"
  }, i + 1), React.createElement("span", {
    style: {
      fontSize: '17px'
    }
  }, it.emoji || ROLES[it.role]?.emoji || '✦'), React.createElement("span", {
    className: "gorder-l"
  }, it.name)))))), selId && (() => {
    const p = players.find(x => x.id === selId);
    if (!p) return null;
    const role = p.role ? {
      ...ROLES[p.role],
      name: roleName(p.role, variants),
      emoji: roleEmoji(p.role, variants),
      desc: roleDesc(p.role, variants)
    } : null;
    const isTireur = p.role === 'CHASSEUR' && hasVar('CHASSEUR', variants);
    const closeMod = () => {
      setSelId(null);
      setServanteAsk(null);
      setShotTarget('');
      setImmuneAsk(null);
      setVoteAsk(null);
    };
    const killFlow = () => {
      if (p.voteImmune) {
        setImmuneAsk(p.id);
        return;
      }
      const serv = players.find(x => x.role === 'SERVANTE' && x.alive && x.id !== p.id && !x.powerless && !x.isInfected);
      if (serv) {
        setServanteAsk(p.id);
        return;
      }
      toggleAlive(p.id);
      setSelId(null);
    };
    return React.createElement("div", {
      className: "ov",
      onClick: closeMod
    }, React.createElement("div", {
      className: "pmod",
      onClick: e => e.stopPropagation()
    }, React.createElement("div", {
      className: "mod-name"
    }, p.name), React.createElement("div", {
      className: "mod-rl"
    }, React.createElement("span", {
      style: {
        fontSize: '20px'
      }
    }, role?.emoji || '❓'), React.createElement("span", null, role?.name || 'Sans rôle'), p.role && hasVar(p.role, variants) && React.createElement("span", {
      className: "vtag"
    }, "\u2726 Variante"), p.alive ? React.createElement("span", {
      className: "gpill ok",
      style: {
        marginLeft: 'auto'
      }
    }, "Vivant") : React.createElement("span", {
      className: "gpill bad",
      style: {
        marginLeft: 'auto'
      }
    }, "Mort")), role?.desc && React.createElement("p", {
      className: "mod-desc"
    }, role.desc), p.lover && React.createElement("div", {
      className: "minfo",
      style: {
        color: '#ff8fd0'
      }
    }, "\uD83D\uDC98 Amoureux de ", players.find(x => x.id === p.loverId)?.name || '?', hasVar('CUPIDON', variants) ? ' — se réveillent chaque nuit, divorce possible' : ''), p.role === 'ENFANT_SAUVAGE' && p.model && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--green)'
      }
    }, "\uD83C\uDF3F Mod\xE8le : ", players.find(x => x.id === p.model)?.name || '?'), p.enchanted && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--purple)'
      }
    }, "\uD83C\uDFB5 Joueur charm\xE9"), isRealWolf(p) && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--blood)'
      }
    }, "\uD83D\uDC3A Camp des Loups"), p.role === 'LOUP_VEGAN' && !p.isInfected && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--green)'
      }
    }, "\uD83E\uDD6C Se r\xE9veille avec les Loups mais joue pour le Village", p.vegHuntUsed ? ' · les loups ont déjà dévoré l\'un des leurs' : ''), p.doll && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--purple)'
      }
    }, "\uD83E\uDDF8 Porte la poup\xE9e d'Annabelle"), p.voteImmune && p.alive && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, "\uD83D\uDCBC D\xE9fendu par l'Avocat : ne peut pas \xEAtre \xE9limin\xE9 au vote aujourd'hui"), p.role === 'SORCIERE' && hasVar('SORCIERE', variants) && getVar('SORCIERE', variants).key !== 'ALCHIMISTE' && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--muted)'
      }
    }, getVar('SORCIERE', variants).emoji, " Potions restantes : ", Math.max(0, 2 - (p.potionsUsed || 0)), " / 2"), p.role === 'SORCIERE' && getVar('SORCIERE', variants)?.key === 'ALCHIMISTE' && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--muted)'
      }
    }, "\u2697\uFE0F Potions \xE0 boire : ", Math.max(0, 2 - (p.alchUsed || []).length), " / 2", (p.alchUsed || []).length ? ` · déjà bu : ${(p.alchUsed || []).map(alchLabel).join(', ')}` : ''), p.role === 'ANCIEN' && !hasVar('ANCIEN', variants) && p.alive && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--muted)'
      }
    }, "\uD83D\uDC74 ", p.ancienLifeUsed ? 'Plus qu\'une vie : la prochaine attaque des Loups le tuera' : 'Deux vies contre les Loups'), isAurore(p) && p.alive && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--muted)'
      }
    }, "\uD83C\uDF05 ", p.aurLifeUsed ? 'Plus qu\'une vie : la prochaine attaque des Loups le tuera' : 'Deux vies contre les Loups', " \xB7 une seule s'il est br\xFBl\xE9 ou empoisonn\xE9"), p.role === 'TRAPPEUR' && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--muted)'
      }
    }, "\uD83E\uDEA4 ", p.trapUsed ? 'Piège déjà déclenché — plus de piège' : 'Piège disponible'), p.cursed && p.alive && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, "\uD83E\uDD85 D\xE9sign\xE9 par le Corbeau : +2 voix contre lui au vote d'aujourd'hui"), p.noVote && p.alive && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, p.noVoteBy === 'sage' ? "🦉 Le Sage s'est trompé — il ne vote pas aujourd'hui" : p.noVoteBy === 'corbeau' ? "✉️ Désigné par le Corbeau Messager — ne vote pas aujourd'hui" : p.noVoteBy === 'both' ? "💤 Endormi et désigné par le Corbeau Messager — ne vote pas aujourd'hui" : "💤 Endormi par la potion de sommeil — ne vote pas aujourd'hui"), p.sageSuspect && p.alive && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, "\u2696\uFE0F D\xE9sign\xE9 par le Sage : le vote du jour se fait uniquement entre ", players.filter(x => x.sageSuspect && x.alive).map(x => x.name).join(', ')), p.role === 'CHEVALIER' && hasVar('CHEVALIER', variants) && !p.alive && p.quillHit != null && p.quillHit === nightCount - 1 && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, "\uD83E\uDD94 Les loups sont bless\xE9s : ils ne tueront personne la nuit prochaine"), p.role === 'ANCIEN' && hasVar('ANCIEN', variants) && p.alive && (p.sageUsed ? React.createElement("div", {
      className: "shot used"
    }, "\uD83E\uDD89 Question d\xE9j\xE0 pos\xE9e") : p.powerless ? React.createElement("div", {
      className: "shot used"
    }, "\uD83E\uDD89 Pouvoir supprim\xE9 : il ne peut plus poser sa question") : React.createElement("div", {
      className: "shot"
    }, React.createElement("div", {
      className: "shot-t"
    }, "\uD83E\uDD89 Poser la question du Sage"), React.createElement("div", {
      className: "shot-s"
    }, "Il d\xE9signe 3 joueurs \xE0 voix haute. S'il y a un loup parmi eux, le vote du jour se fait uniquement entre ces 3. Sinon, il perd sa voix pour ce vote."), React.createElement("div", {
      style: {
        marginTop: '8px'
      }
    }, React.createElement(MultiPick, {
      options: players.filter(x => x.alive && x.id !== p.id).map(x => ({
        id: x.id,
        label: x.name
      })),
      selected: sagePick,
      max: 3,
      onToggle: id => setSagePick(L => L.includes(id) ? L.filter(x => x !== id) : L.length < 3 ? [...L, id] : L)
    })), React.createElement("button", {
      className: "mb kill",
      style: {
        width: '100%',
        marginTop: '8px',
        padding: '10px 14px'
      },
      disabled: sagePick.length !== 3,
      onClick: () => sageAsk(p.id, sagePick)
    }, "Donner la r\xE9ponse"))), p.role === 'COMEDIEN' && (p.comedienCards || []).length > 0 && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--muted)'
      }
    }, "\uD83C\uDFAD Cartes d\xE9j\xE0 jou\xE9es : ", p.comedienCards.join(', ')), p.role === 'IDIOT' && p.idiotRevealed && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, "\uD83E\uDD2A Idiot r\xE9v\xE9l\xE9 : reste en vie mais ne vote plus"), p.mute && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--amber)'
      }
    }, "\uD83E\uDE86 Marionnette utilis\xE9e \u2014 ne peut plus parler, seulement voter"), p.powerless && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'var(--blood)'
      }
    }, p.powerlessBy === 'ancien' ? "👴 Pouvoir perdu : l'Ancien a été éliminé par le village" : '👑 Pouvoir supprimé par la Mère des Loups'), p.role === 'SINGE_SAVANT' && p.singeUsed && React.createElement("div", {
      className: "minfo",
      style: {
        color: 'rgba(var(--ink-rgb),.69)'
      }
    }, "\uD83D\uDC12 Pouvoir d\xE9j\xE0 utilis\xE9"), isTireur && p.alive && (p.shotUsed ? React.createElement("div", {
      className: "shot used"
    }, "\uD83C\uDFAF Tir d\xE9j\xE0 utilis\xE9") : p.powerless ? React.createElement("div", {
      className: "shot used"
    }, "\uD83C\uDFAF Pouvoir supprim\xE9 : il ne peut plus tirer") : React.createElement("div", {
      className: "shot"
    }, React.createElement("div", {
      className: "shot-t"
    }, "\uD83C\uDFAF Tirer pendant le d\xE9bat"), React.createElement("div", {
      className: "shot-s"
    }, "Loup abattu (Loup de l'Aurore compris) : le Tireur reste en vie. Sinon il meurt avec sa cible."), React.createElement("div", {
      style: {
        display: 'flex',
        gap: '8px',
        marginTop: '8px'
      }
    }, React.createElement("select", {
      value: shotTarget,
      onChange: e => setShotTarget(e.target.value),
      className: "shot-sel"
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Cible \u2014"), players.filter(x => x.alive && x.id !== p.id).map(x => React.createElement("option", {
      key: x.id,
      value: x.id
    }, x.name, x.role ? ` (${roleName(x.role, variants)})` : ''))), React.createElement("button", {
      className: "mb kill",
      style: {
        padding: '10px 14px'
      },
      disabled: !shotTarget,
      onClick: () => tireurShoot(p.id, parseInt(shotTarget))
    }, "Tirer")))), React.createElement("div", {
      style: {
        marginTop: '12px',
        borderTop: '1px solid rgba(255,255,255,.09)',
        paddingTop: '12px'
      }
    }, React.createElement("div", {
      className: "mlbl"
    }, "Changer le r\xF4le"), React.createElement("select", {
      value: p.role || '',
      onChange: e => {
        const rk = e.target.value;
        if (!rk) return;
        setPlayers(prev => prev.map(x => x.id === p.id ? {
          ...x,
          role: rk,
          team: roleTeam(rk, variants) || x.team,
          isInfected: false
        } : x));
      },
      className: "msel"
    }, React.createElement("option", {
      value: ""
    }, "\u2014 S\xE9lectionner un r\xF4le \u2014"), Object.keys(activeRoles).filter(rk => activeRoles[rk] > 0).sort((a, b) => ROLES[a]?.name.localeCompare(ROLES[b]?.name, 'fr')).map(rk => React.createElement("option", {
      key: rk,
      value: rk
    }, roleEmoji(rk, variants), " ", roleName(rk, variants), p.role === rk ? ' ✓' : '')))), servanteAsk === p.id && (() => {
      const serv = players.find(x => x.role === 'SERVANTE' && x.alive && x.id !== p.id);
      if (!serv) return null;
      return React.createElement("div", {
        className: "servq"
      }, React.createElement("div", {
        className: "servq-t"
      }, "\uD83E\uDDF9 La Servante D\xE9vou\xE9e prend-elle la place de ", p.name, "\xA0?"), React.createElement("div", {
        className: "servq-s"
      }, "Seulement en cas d'\xE9limination par le vote du village. Servante : ", serv.name), React.createElement("div", {
        style: {
          display: 'flex',
          gap: '8px',
          marginTop: '10px'
        }
      }, React.createElement("button", {
        className: "mb cls",
        style: {
          flex: 1
        },
        onClick: () => {
          toggleAlive(p.id);
          setServanteAsk(null);
          setSelId(null);
        }
      }, "Non, ", p.name, " meurt"), React.createElement("button", {
        className: "mb rev",
        style: {
          flex: 1
        },
        onClick: () => {
          servanteTakes(p.id);
          setServanteAsk(null);
          setSelId(null);
        }
      }, "Oui, elle prend son r\xF4le")));
    })(), voteAsk === p.id && React.createElement("div", {
      className: "servq"
    }, React.createElement("div", {
      className: "servq-t"
    }, p.role !== 'ANCIEN' ? `${p.role === 'ANGE' ? '😇' : '🤪'} ${p.name} est-il éliminé par le vote du village\u00a0?` : "👴 L'Ancien est éliminé par le village\u00a0: les villageois perdent leurs pouvoirs\u00a0?"), React.createElement("div", {
      className: "servq-s"
    }, p.role === 'ANGE' ? "Si oui, l'Ange gagne immédiatement la partie. Une autre mort (tir du Chasseur, chagrin…) ne compte pas." : p.role === 'IDIOT' ? "Si oui, il révèle sa carte et reste en vie, mais ne vote plus." : (() => {
      const v = players.filter(x => x.id !== p.id && x.alive && !x.powerless && hasVillagePower(x));
      return React.createElement(React.Fragment, null, v.length ? React.createElement(React.Fragment, null, "Perdraient leur pouvoir\xA0: ", React.createElement("b", null, v.map(x => `${x.name} (${roleName(x.role, variants)})`).join(', ')), ".") : 'Aucun villageois à pouvoir encore en jeu.', " Les loups et les r\xF4les solo gardent le leur.");
    })()), React.createElement("div", {
      style: {
        display: 'flex',
        gap: '8px',
        marginTop: '10px'
      }
    }, React.createElement("button", {
      className: "mb cls",
      style: {
        flex: 1
      },
      onClick: () => {
        setVoteAsk(null);
        if (p.role !== 'ANCIEN') {
          toggleAlive(p.id);
          setSelId(null);
        } else killFlow();
      }
    }, p.role !== 'ANCIEN' ? 'Autre cause' : 'Non, ils les gardent'), React.createElement("button", {
      className: "mb kill",
      style: {
        flex: 1
      },
      onClick: () => {
        setVoteAsk(null);
        if (p.role === 'IDIOT') {
          setPlayers(prev => prev.map(x => x.id === p.id ? {
            ...x,
            idiotRevealed: true
          } : x));
          setSelId(null);
          return;
        }
        if (p.role === 'ANGE') {
          setPlayers(prev => prev.map(x => x.id === p.id ? {
            ...x,
            votedOut: true
          } : x));
          killFlow();
          return;
        }
        setPlayers(prev => prev.map(x => x.id !== p.id && x.alive && !x.powerless && hasVillagePower(x) ? {
          ...x,
          powerless: true,
          powerlessBy: 'ancien'
        } : x));
        killFlow();
      }
    }, p.role !== 'ANCIEN' ? 'Oui, par le vote' : 'Oui, ils les perdent'))), immuneAsk === p.id && React.createElement("div", {
      className: "servq",
      style: {
        background: 'rgba(255,196,107,.1)',
        borderColor: 'rgba(255,196,107,.45)'
      }
    }, React.createElement("div", {
      className: "servq-t"
    }, "\uD83D\uDCBC ", p.name, " est d\xE9fendu par l'Avocat"), React.createElement("div", {
      className: "servq-s"
    }, "Il ne peut pas \xEAtre \xE9limin\xE9 par le vote du village aujourd'hui."), React.createElement("div", {
      style: {
        display: 'flex',
        gap: '8px',
        marginTop: '10px'
      }
    }, React.createElement("button", {
      className: "mb cls",
      style: {
        flex: 1
      },
      onClick: () => setImmuneAsk(null)
    }, "Annuler"), React.createElement("button", {
      className: "mb kill",
      style: {
        flex: 1
      },
      onClick: () => {
        toggleAlive(p.id);
        closeMod();
      }
    }, "Il meurt pour une autre raison"))), React.createElement("div", {
      className: "mod-btns",
      style: {
        marginTop: '8px'
      }
    }, p.alive ? servanteAsk === p.id || immuneAsk === p.id || voteAsk === p.id ? null : React.createElement("button", {
      className: "mb kill",
      onClick: () => {
        if (!p.voteImmune && (p.role === 'ANCIEN' && !hasVar('ANCIEN', variants) || p.role === 'IDIOT' && !p.idiotRevealed && !p.powerless && !p.isInfected || p.role === 'ANGE' && nightCount === 2 && !p.isInfected)) {
          setVoteAsk(p.id);
          return;
        }
        killFlow();
      }
    }, "\uD83D\uDDE1\uFE0F Tuer le joueur") : React.createElement("button", {
      className: "mb rev",
      onClick: () => {
        toggleAlive(p.id);
        setSelId(null);
      }
    }, "\u21A9 Ressusciter"), p.alive && !isWolf(p) && p.role !== 'LOUP_VEGAN' && React.createElement("button", {
      className: "mb kill",
      style: {
        background: 'linear-gradient(135deg,rgba(255,107,129,.18),rgba(80,5,5,.25))',
        borderColor: 'rgba(255,107,129,.45)',
        color: 'var(--blood)'
      },
      onClick: () => {
        setPlayers(prev => prev.map(x => x.id === p.id ? {
          ...x,
          isInfected: true,
          team: 'loups'
        } : x));
        setSelId(null);
      }
    }, "\uD83D\uDC3A Transformer en Loup-Garou"), p.alive && (p.isInfected || p.role === 'ENFANT_SAUVAGE' && p.turnedWolf || p.role === 'CHIEN_LOUP' && p.team === 'loups') && React.createElement("button", {
      className: "mb cls",
      style: {
        borderColor: 'rgba(94,234,169,.32)',
        color: 'var(--green)'
      },
      onClick: () => {
        setPlayers(prev => prev.map(x => x.id === p.id ? {
          ...x,
          isInfected: false,
          turnedWolf: false,
          team: x.role === 'CHIEN_LOUP' ? 'village' : roleTeam(x.role, variants) || 'village'
        } : x));
        setSelId(null);
      }
    }, "\uD83C\uDF3F Retirer du camp Loups"), React.createElement("button", {
      className: "mb cls",
      onClick: closeMod
    }, "Fermer"))));
  })(), shotResult && (() => {
    const N = id => players.find(x => x.id === id)?.name || '?';
    const close = () => {
      setShotResult(null);
      setSelId(null);
    };
    return React.createElement("div", {
      className: "ov",
      style: {
        zIndex: 320
      },
      onClick: close
    }, React.createElement("div", {
      className: "pmod",
      style: {
        textAlign: 'center'
      },
      onClick: e => e.stopPropagation()
    }, React.createElement("div", {
      style: {
        fontSize: '44px'
      }
    }, shotResult.wolf ? '🐺' : '💀'), React.createElement("div", {
      className: "mod-name",
      style: {
        marginTop: '4px'
      }
    }, N(shotResult.targetId), " est abattu"), React.createElement("div", {
      className: `shotres ${shotResult.wolf ? 'g' : 'r'}`
    }, shotResult.wolf ? React.createElement(React.Fragment, null, "C'\xE9tait ", shotResult.aurore ? "le Loup de l'Aurore" : 'un Loup', "\xA0! ", N(shotResult.shooterId), " reste en vie (plus de tir).") : React.createElement(React.Fragment, null, "Ce n'\xE9tait pas un Loup\xA0: ", N(shotResult.shooterId), " meurt avec lui.")), shotResult.chain.length > 0 && React.createElement("div", {
      className: "shotres p"
    }, "\uD83D\uDC94 Mort de chagrin : ", shotResult.chain.map(N).join(', ')), React.createElement("button", {
      className: "mb cls",
      style: {
        width: '100%',
        marginTop: '12px'
      },
      onClick: close
    }, "OK")));
  })(), sageResult && (() => {
    const N = id => players.find(x => x.id === id)?.name || '?';
    const close = () => {
      setSageResult(null);
      setSelId(null);
    };
    return React.createElement("div", {
      className: "ov",
      style: {
        zIndex: 320
      },
      onClick: close
    }, React.createElement("div", {
      className: "pmod",
      style: {
        textAlign: 'center'
      },
      onClick: e => e.stopPropagation()
    }, React.createElement("div", {
      style: {
        fontSize: '44px'
      }
    }, sageResult.wolf ? '🐺' : '🦉'), React.createElement("div", {
      className: "mod-name",
      style: {
        marginTop: '4px'
      }
    }, sageResult.ids.map(N).join(', ')), React.createElement("div", {
      className: `shotres ${sageResult.wolf ? 'g' : 'r'}`
    }, sageResult.wolf ? React.createElement(React.Fragment, null, "Annoncez \xE0 tous : ", React.createElement("b", null, "OUI, il y a au moins un loup"), " parmi ces 3 joueurs. Le vote d'aujourd'hui se fait ", React.createElement("b", null, "uniquement entre eux"), ".") : React.createElement(React.Fragment, null, "Annoncez \xE0 tous : ", React.createElement("b", null, "NON, aucun loup"), " parmi ces 3 joueurs. ", N(sageResult.sageId), " perd sa voix pour le vote d'aujourd'hui.")), React.createElement("button", {
      className: "mb cls",
      style: {
        width: '100%',
        marginTop: '12px'
      },
      onClick: close
    }, "OK")));
  })(), (menuOpen || staleAsk) && (() => {
    const close = () => {
      setMenuOpen(false);
      setStaleAsk(null);
      setHomeConfirm(false);
    };
    const alive = players.filter(p => p.alive).length;
    const h = staleAsk ? Math.floor(staleAsk / 3600e3) : 0;
    const ago = !staleAsk ? '' : h >= 48 ? `il y a ${Math.floor(h / 24)} jours` : h >= 24 ? 'hier' : `il y a ${h} h`;
    const item = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '2px',
      width: '100%',
      textAlign: 'left',
      padding: '14px 16px'
    };
    return React.createElement("div", {
      className: "ov",
      onClick: close
    }, React.createElement("div", {
      className: "pmod",
      onClick: e => e.stopPropagation()
    }, React.createElement("div", {
      className: "mod-name",
      style: {
        marginBottom: '4px'
      }
    }, staleAsk ? 'Partie en cours' : 'Menu'), React.createElement("div", {
      style: {
        fontSize: '14px',
        color: 'var(--muted)',
        marginBottom: '14px'
      }
    }, `Nuit ${nightCount} · ${alive} joueur${alive > 1 ? 's' : ''} en vie`, ago ? ` · dernière activité ${ago}` : ''), React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, React.createElement("button", {
      className: "mb cls",
      style: item,
      onClick: close
    }, React.createElement("span", null, "Reprendre la partie"), React.createElement("span", {
      style: {
        fontSize: '12px',
        fontWeight: 400,
        opacity: .7
      }
    }, "Continuer l\xE0 o\xF9 vous en \xE9tiez")), React.createElement("button", {
      className: "mb rev",
      style: item,
      onClick: openReset
    }, React.createElement("span", null, "Nouvelle partie"), React.createElement("span", {
      style: {
        fontSize: '12px',
        fontWeight: 400,
        opacity: .8
      }
    }, "Garder les joueurs et rechoisir les r\xF4les")), !homeConfirm ? React.createElement("button", {
      className: "mb kill",
      style: item,
      onClick: () => setHomeConfirm(true)
    }, React.createElement("span", null, "Retour \xE0 l'accueil"), React.createElement("span", {
      style: {
        fontSize: '12px',
        fontWeight: 400,
        opacity: .8
      }
    }, "Terminer cette partie et revenir au premier \xE9cran")) : React.createElement("button", {
      className: "mb kill",
      style: {
        ...item,
        alignItems: 'center',
        textAlign: 'center'
      },
      onClick: goHome
    }, React.createElement("span", null, "Confirmer : effacer la partie"), React.createElement("span", {
      style: {
        fontSize: '12px',
        fontWeight: 400,
        opacity: .8
      }
    }, "Les pr\xE9noms des joueurs sont gard\xE9s")))));
  })(), showReorder && React.createElement("div", {
    className: "ov",
    onClick: () => setShowReorder(false)
  }, React.createElement("div", {
    className: "pmod",
    style: {
      maxWidth: '420px',
      maxHeight: '82vh'
    },
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    className: "mod-name",
    style: {
      textAlign: 'center'
    }
  }, "R\xE9organiser les joueurs"), React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.62)',
      textAlign: 'center',
      marginBottom: '14px'
    }
  }, "Fl\xE8ches ou glisser-d\xE9poser pour changer leur place \xE0 la table"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    }
  }, players.map((p, i) => React.createElement("div", {
    key: p.id,
    className: `player-row${dragIdx === i ? ' dragging' : ''}`,
    draggable: "true",
    onContextMenu: e => e.preventDefault(),
    onDragStart: e => {
      e.dataTransfer.effectAllowed = 'move';
      setDragIdx(i);
    },
    onDragEnd: () => setDragIdx(null),
    onDragOver: e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    },
    onDrop: e => {
      e.preventDefault();
      reorderPlayers(dragIdx, i, true);
      setDragIdx(null);
    },
    style: {
      background: dragIdx === i ? 'rgba(var(--acc-rgb),.10)' : 'transparent',
      borderRadius: '16px',
      transition: 'background .15s'
    }
  }, React.createElement("span", {
    className: "drag-handle no-select",
    style: {
      fontSize: '16px'
    }
  }, "\u283F"), React.createElement("span", {
    className: "plist-i"
  }, i + 1), React.createElement("span", {
    style: {
      fontFamily: "inherit",
      fontSize: '16px',
      color: 'var(--ink)',
      flex: 1
    }
  }, p.name), p.role && React.createElement("span", {
    style: {
      fontSize: '18px'
    }
  }, roleEmoji(p.role, variants)), React.createElement("span", {
    className: `gpill ${p.alive ? 'ok' : 'bad'}`
  }, p.alive ? 'vivant' : 'mort'), React.createElement("button", {
    className: "pfold",
    disabled: i === 0,
    style: i === 0 ? {
      opacity: .3
    } : null,
    "aria-label": "Monter",
    onClick: () => reorderPlayers(i, i - 1, true)
  }, "\u25B4"), React.createElement("button", {
    className: "pfold",
    disabled: i === players.length - 1,
    style: i === players.length - 1 ? {
      opacity: .3
    } : null,
    "aria-label": "Descendre",
    onClick: () => reorderPlayers(i, i + 1, true)
  }, "\u25BE")))), React.createElement("button", {
    className: "btn-p",
    style: {
      marginTop: '16px'
    },
    onClick: () => setShowReorder(false)
  }, "Confirmer"))), showReset && React.createElement("div", {
    className: "ov",
    onClick: () => setShowReset(false)
  }, React.createElement("div", {
    className: "pmod",
    style: {
      maxWidth: '460px',
      maxHeight: '80vh',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    },
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '14px'
    }
  }, React.createElement("div", {
    className: "mod-name",
    style: {
      margin: 0
    }
  }, "Nouvelle partie"), React.createElement("button", {
    onClick: () => setShowReset(false),
    style: {
      background: 'none',
      border: 'none',
      color: 'rgba(var(--ink-rgb),.50)',
      fontSize: '20px',
      cursor: 'pointer'
    }
  }, "\u2715")), React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.62)',
      marginBottom: '12px',
      lineHeight: 1.4
    }
  }, "Qui joue la prochaine partie ? Clique pour retirer un joueur."), React.createElement("div", {
    style: {
      overflowY: 'auto',
      flex: 1,
      marginBottom: '12px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, resetKeep.map(p => React.createElement("div", {
    key: p.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '12px 14px',
      borderRadius: '14px',
      border: `1px solid ${p.keep ? 'rgba(94,234,169,.32)' : 'rgba(255,107,129,.27)'}`,
      background: p.keep ? 'rgba(94,234,169,.06)' : 'rgba(255,107,129,.05)',
      cursor: 'pointer',
      transition: 'all .15s'
    },
    onClick: () => setResetKeep(prev => prev.map(x => x.id === p.id ? {
      ...x,
      keep: !x.keep
    } : x))
  }, React.createElement("span", {
    style: {
      fontSize: '16px'
    }
  }, p.keep ? '✓' : '✗'), React.createElement("span", {
    style: {
      fontFamily: "inherit",
      fontSize: '15px',
      color: p.keep ? 'var(--ink)' : 'rgba(var(--ink-rgb),.47)',
      flex: 1,
      textDecoration: p.keep ? 'none' : 'line-through'
    }
  }, p.name), React.createElement("span", {
    style: {
      fontFamily: "inherit",
      fontSize: '12px',
      letterSpacing: '.1em',
      color: p.keep ? 'var(--green)' : 'var(--blood)'
    }
  }, p.keep ? 'JOUE' : 'PART'))), React.createElement("button", {
    style: {
      padding: '12px',
      background: 'transparent',
      border: '1px dashed rgba(var(--ink-rgb),.28)',
      borderRadius: '14px',
      fontSize: '15px',
      fontWeight: 600,
      color: 'var(--muted)',
      cursor: 'pointer'
    },
    onClick: () => setResetKeep(prev => [...prev, {
      id: Date.now(),
      name: `Joueur ${prev.length + 1}`,
      keep: true
    }])
  }, "+ Ajouter un joueur")), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px'
    }
  }, React.createElement("button", {
    className: "btn-g",
    style: {
      flex: 1
    },
    onClick: () => setShowReset(false)
  }, "Annuler"), React.createElement("button", {
    className: "btn-p",
    style: {
      flex: 2
    },
    disabled: resetKeep.filter(p => p.keep).length < 5,
    onClick: confirmReset
  }, "Valider (", resetKeep.filter(p => p.keep).length, " joueurs)")), resetKeep.filter(p => p.keep).length < 5 && React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      fontStyle: 'normal',
      color: 'var(--blood)',
      textAlign: 'center',
      marginTop: '6px'
    }
  }, "Minimum 5 joueurs requis"))), showRecap && lastNight && React.createElement("div", {
    className: "bigov"
  }, React.createElement("div", {
    className: "bigov-in"
  }, React.createElement("div", {
    className: "bigov-h"
  }, React.createElement("div", null, React.createElement("div", {
    className: "bigov-k"
  }, "Fin de la nuit ", lastNight.nightNumber), React.createElement("h1", {
    className: "bigov-t"
  }, "R\xE9cap de la nuit")), React.createElement("button", {
    className: "nscls",
    onClick: () => setShowRecap(false),
    "aria-label": "Fermer"
  }, "\u2715")), React.createElement("div", {
    className: `bigdead ${recapDead().length ? 'ko' : 'ok'}`
  }, React.createElement("div", {
    className: "bigdead-n"
  }, recapDead().length), React.createElement("div", {
    className: "bigdead-b"
  }, React.createElement("div", {
    className: "bigdead-l"
  }, recapDead().length === 0 ? 'Personne n\'est mort cette nuit' : recapDead().length > 1 ? 'morts cette nuit' : 'mort cette nuit'), recapDead().map(id => {
    const p = players.find(x => x.id === id);
    return p && React.createElement("div", {
      key: id,
      className: "bigdead-p"
    }, roleEmoji(p.role, variants) || '❓', " ", React.createElement("b", null, p.name), " ", React.createElement("span", null, roleName(p.role, variants) || 'Rôle inconnu'));
  }))), React.createElement("div", {
    className: "bigrecap"
  }, renderRecap()), (() => {
    const A = rk => players.find(p => p.role === rk && p.alive);
    const L = [];
    const so = A('SORCIERE');
    if (so) {
      const v = getVar('SORCIERE', variants);
      if (v?.key === 'ALCHIMISTE') {
        const u = so.alchUsed || [];
        L.push(['⚗️', "L'Alchimiste", u.length >= 2 ? `Plus de potion (bu : ${u.map(alchLabel).join(', ')})` : `${2 - u.length} potion(s) à boire${u.length ? ` · déjà bu : ${u.map(alchLabel).join(', ')}` : ''}`]);
      } else if (v) L.push([v.emoji, v.rename, `${Math.max(0, 2 - (so.potionsUsed || 0))} potion(s) restante(s)`]);else L.push(['🧪', 'Sorcière', `Vie : ${so.potionLifeUsed ? 'utilisée' : 'disponible'} · Mort : ${so.potionDeathUsed ? 'utilisée' : 'disponible'}`]);
    }
    const rn = A('RENARD');
    if (rn) L.push(hasVar('RENARD', variants) ? ['🦡', 'La Fouine', 'Compare 2 joueurs chaque nuit'] : ['🦊', 'Renard', rn.foxPower === false ? 'Pouvoir perdu' : 'Pouvoir actif']);
    const ip = A('INFECT_PERE');
    if (ip) L.push(['🦠', 'Infect Père', ip.infectUsed ? 'Infection déjà utilisée' : 'Infection disponible']);
    const sg = A('SINGE_SAVANT');
    if (sg) L.push(['🐒', 'Singe Savant', sg.singeUsed ? 'Déjà sorti' : 'Peut encore sortir']);
    const mn = A('MARIONNETTISTE');
    if (mn) L.push(['🪆', 'Marionnettiste', mn.marionnetteUsed ? 'Marionnette utilisée (muet)' : 'Marionnette disponible']);
    const tr = A('CHASSEUR');
    if (tr && hasVar('CHASSEUR', variants)) L.push(['🎯', "Tireur d'élite", tr.shotUsed ? 'Tir utilisé' : 'Tir disponible']);
    const tp = A('TRAPPEUR');
    if (tp) L.push(['🪤', 'Trappeur', tp.trapUsed ? 'Piège déjà déclenché' : `Piège disponible${tp.lastTrap ? ` · pas devant ${players.find(p => p.id === tp.lastTrap)?.name || '?'} la nuit prochaine` : ''}`]);
    const cz = players.find(p => p.cursed && p.alive);
    if (cz) L.push(['🦅', 'Corbeau', `${cz.name} a +2 voix contre lui au vote d'aujourd'hui`]);
    const nv = players.filter(p => (p.noVote || p.idiotRevealed) && p.alive);
    if (nv.length) L.push(['🚫', 'Pas de vote', `${nv.map(p => p.name).join(', ')} ne vote${nv.length > 1 ? 'nt' : ''} pas aujourd'hui`]);
    const sg2 = A('ANCIEN');
    if (sg2 && hasVar('ANCIEN', variants)) L.push(['🦉', 'Le Sage', sg2.sageUsed ? 'Question déjà posée' : 'Question disponible (pendant le jour)']);
    const sus = players.filter(p => p.sageSuspect && p.alive);
    if (sus.length) L.push(['⚖️', 'Vote limité', `Le vote du jour se fait uniquement entre ${sus.map(p => p.name).join(', ')}`]);
    const au = players.find(p => isAurore(p) && p.alive);
    if (au) L.push(['🌅', "Loup de l'Aurore", `${au.aurLifeUsed ? 'Une seule vie restante' : 'Deux vies contre les Loups'} · ${nightCount % 2 === 0 ? 'se réveille la nuit prochaine' : 'ne se réveille pas la nuit prochaine'}`]);
    if (wolvesHurt) L.push(['🦔', 'Porc-Épic', 'Les loups sont blessés : aucune victime la nuit prochaine']);
    const pk = A('VOLEUR');
    if (pk && hasVar('VOLEUR', variants)) L.push(['🪞', 'Le Miroir', nightCount <= 3 ? 'Copiera un rôle la 3e nuit' : 'N\'a copié aucun rôle']);
    const vg = A('LOUP_VEGAN');
    if (vg) L.push(['🥬', 'Loup Vegan', vg.vegHuntUsed ? 'Les loups ont déjà dévoré un des leurs' : 'Les loups peuvent encore dévorer un des leurs']);
    const sv = A('SALVATORE');
    if (sv && lastSalvateurTarget) L.push([hasVar('SALVATORE', variants) ? '💼' : '🛡️', roleName('SALVATORE', variants), `Ne peut pas choisir ${players.find(p => p.id === lastSalvateurTarget)?.name || '?'} la nuit prochaine`]);
    const holder = players.find(p => p.doll && p.alive);
    if (holder) L.push(['🧸', 'Poupée', `Chez ${holder.name}`]);
    const lv = players.filter(p => p.lover && p.alive);
    if (lv.length) L.push(['💘', 'Amoureux', lv.map(p => p.name).join(' & ')]);
    const ch = players.filter(p => p.enchanted && p.alive);
    if (ch.length) L.push(['🎵', 'Enchantés', ch.map(p => p.name).join(', ')]);
    const pw = players.filter(p => p.powerless && p.alive);
    if (pw.length) L.push(['⛔', 'Sans pouvoir', pw.map(p => p.name).join(', ')]);
    if (!L.length) return null;
    return React.createElement("div", {
      className: "bigsec"
    }, React.createElement("div", {
      className: "bigsec-t"
    }, "Pouvoirs et effets en cours"), React.createElement("div", {
      className: "bigpow"
    }, L.map(([e, n, t], i) => React.createElement("div", {
      key: i,
      className: "bigpow-i"
    }, React.createElement("span", {
      className: "gev-i"
    }, e), React.createElement("div", null, React.createElement("div", {
      className: "gev-l"
    }, n), React.createElement("div", {
      className: "gev-v"
    }, t))))));
  })(), React.createElement("div", {
    className: "bigsec"
  }, React.createElement("div", {
    className: "bigsec-t"
  }, "Tous les joueurs"), React.createElement("div", {
    className: "bigpl"
  }, players.map(p => React.createElement("div", {
    key: p.id,
    className: `bigpl-i${p.alive ? '' : ' dead'}${isRealWolf(p) ? ' w' : ''}`
  }, React.createElement("span", {
    className: "bigpl-e"
  }, p.role ? roleEmoji(p.role, variants) : '❓'), React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, React.createElement("div", {
    className: "bigpl-n"
  }, p.name, p.lover ? ' 💘' : '', p.enchanted ? ' 🎵' : '', p.doll ? ' 🧸' : '', p.voteImmune && p.alive ? ' 💼' : '', p.noVote && p.alive ? p.noVoteBy === 'corbeau' ? ' ✉️' : p.noVoteBy === 'sage' ? ' 🦉' : ' 💤' : '', p.sageSuspect && p.alive ? ' ⚖️' : '', p.mute ? ' 🤐' : '', p.powerless ? ' ⛔' : ''), React.createElement("div", {
    className: "bigpl-r"
  }, p.role ? roleName(p.role, variants) : 'Rôle inconnu', p.isInfected ? ' · infecté' : '', !p.alive ? ' · mort' : '')))))), React.createElement("div", {
    className: "bigov-stats"
  }, React.createElement("span", {
    className: "gstat w"
  }, React.createElement("i", null), stats.wolves, " loup", stats.wolves > 1 ? 's' : ''), React.createElement("span", {
    className: "gstat v"
  }, React.createElement("i", null), stats.village, " villageois"), stats.solo > 0 && React.createElement("span", {
    className: "gstat"
  }, React.createElement("i", {
    style: {
      background: 'var(--purple)'
    }
  }), stats.solo, " solo"), React.createElement("span", {
    className: "gstat d"
  }, React.createElement("i", null), players.filter(p => p.alive).length, " en vie")), React.createElement("button", {
    className: "btn-p",
    onClick: () => setShowRecap(false)
  }, win && winSeen !== win.sig ? 'Voir la suite →' : 'Retour à la table'))), hunterAsk && (() => {
    const end = target => {
      setPlayers(prev => {
        const n = prev.map(p => p.id === hunter.id ? {
          ...p,
          huntDone: true
        } : p);
        return target ? killDay(n, target, nightCount) : n;
      });
      setHuntPick(null);
    };
    return React.createElement("div", {
      className: "ov",
      style: {
        zIndex: 330
      }
    }, React.createElement("div", {
      className: "pmod hunt"
    }, React.createElement("div", {
      className: "mod-name",
      style: {
        textAlign: 'center'
      }
    }, "\uD83C\uDFF9 Le Chasseur est mort"), React.createElement("p", {
      className: "mod-desc",
      style: {
        textAlign: 'center'
      }
    }, hunter.name, " d\xE9signe un joueur qui meurt avec lui."), React.createElement(MultiPick, {
      swap: true,
      max: 1,
      selected: huntPick ? [huntPick] : [],
      onToggle: id => setHuntPick(id === huntPick ? null : id),
      options: players.filter(p => p.alive).map(p => ({
        id: p.id,
        label: p.name,
        sub: p.role ? roleName(p.role, variants) : null
      }))
    }), React.createElement("div", {
      style: {
        display: 'flex',
        gap: '8px',
        marginTop: '12px'
      }
    }, React.createElement("button", {
      className: "mb cls",
      style: {
        flex: 1
      },
      onClick: () => end(null)
    }, "Il ne tire pas"), React.createElement("button", {
      className: "mb kill",
      style: {
        flex: 1
      },
      disabled: !huntPick,
      onClick: () => end(huntPick)
    }, "Il l'emporte"))));
  })(), undoAsk && undoNight && React.createElement("div", {
    className: "ov",
    style: {
      zIndex: 330
    },
    onClick: () => setUndoAsk(false)
  }, React.createElement("div", {
    className: "pmod",
    onClick: e => e.stopPropagation()
  }, React.createElement("div", {
    className: "mod-name",
    style: {
      textAlign: 'center'
    }
  }, "Refaire la nuit ", undoNight.nightCount, " ?"), React.createElement("p", {
    className: "mod-desc",
    style: {
      textAlign: 'center'
    }
  }, "La partie revient juste avant la fin de cette nuit, avec vos choix. Tout ce qui s'est pass\xE9 depuis (morts de la nuit, vote du jour) est annul\xE9."), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      marginTop: '12px'
    }
  }, React.createElement("button", {
    className: "mb cls",
    style: {
      flex: 1
    },
    onClick: () => setUndoAsk(false)
  }, "Annuler"), React.createElement("button", {
    className: "mb kill",
    style: {
      flex: 1
    },
    onClick: redoNight
  }, "Refaire la nuit")))), win && winSeen !== win.sig && !showRecap && !showNight && !showEveryNight && React.createElement("div", {
    className: `winov ${win.cls}`
  }, React.createElement("div", {
    className: "win-in"
  }, React.createElement("div", {
    className: "win-k"
  }, "Fin de la partie"), React.createElement("div", {
    className: "win-e"
  }, win.emoji), React.createElement("div", {
    className: "win-t"
  }, win.title), React.createElement("div", {
    className: "win-s"
  }, win.sub), players.some(p => p.alive) && React.createElement("div", {
    className: "win-a"
  }, React.createElement("span", null, "Survivants"), players.filter(p => p.alive).map(p => React.createElement("b", {
    key: p.id
  }, roleEmoji(p.role, variants), " ", p.name))), React.createElement("div", {
    className: "win-btns"
  }, React.createElement("button", {
    className: "btn-g",
    onClick: () => setWinSeen(win.sig)
  }, "Voir la table"), React.createElement("button", {
    className: "btn-p",
    onClick: () => {
      setWinSeen(win.sig);
      openReset();
    }
  }, "Nouvelle partie")))), showNight && React.createElement(NightSlide, {
    slides: nightSlides,
    idx: nightIdx,
    setIdx: setNightIdx,
    players: players,
    setPlayers: setPlayers,
    na: na,
    setNA: setNA,
    onClose: () => setShowNight(false),
    onFinish: () => {
      applyNight();
      setNightCount(n => n + 1);
    },
    assignRole: assignRole,
    title: "Premi\xE8re nuit",
    isFirstNight: true,
    voleurChosenRole: voleurChosenRole,
    setVoleurChosenRole: setVoleurChosenRole,
    activeRoles: activeRoles,
    setPlayers: setPlayers,
    lastSalvateurTarget: null,
    variants: variants,
    wolvesHurt: false
  }), showEveryNight && React.createElement(NightSlide, {
    slides: everyNightSlides,
    idx: everyNightIdx,
    setIdx: setEveryNightIdx,
    players: players,
    setPlayers: setPlayers,
    na: na,
    setNA: setNA,
    onClose: () => setShowEveryNight(false),
    onFinish: () => {
      applyNight();
      setNightCount(n => n + 1);
      setShowEveryNight(false);
    },
    assignRole: assignRole,
    title: `Nuit ${nightCount}`,
    isFirstNight: false,
    activeRoles: activeRoles,
    lastSalvateurTarget: lastSalvateurTarget,
    variants: variants,
    wolvesHurt: wolvesHurt
  }));
}
function MultiPick({
  options,
  selected,
  max,
  onToggle,
  swap
}) {
  const full = !swap && selected.length >= max;
  return React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, max > 1 && React.createElement("div", {
    className: `nscfm ${selected.length === max ? 'g' : 'a'}`
  }, selected.length, " / ", max, " s\xE9lectionn\xE9", max > 1 ? 's' : '', full && selected.length > 0 ? ' — décochez un joueur pour en changer' : ''), React.createElement("div", {
    className: "chs"
  }, options.map(o => {
    const on = selected.includes(o.id);
    return React.createElement("button", {
      type: "button",
      key: o.id,
      className: `chs-o dim${on ? ' on' : ''}`,
      disabled: !on && (full || o.disabled),
      onClick: () => onToggle(o.id)
    }, React.createElement("span", null, o.label, o.sub && React.createElement("small", null, o.sub)));
  })));
}
function ChipSelect({
  value,
  onChange,
  children,
  style
}) {
  const opts = [];
  const walk = ch => React.Children.forEach(ch, c => {
    if (!c || typeof c !== 'object') return;
    if (c.type === 'option') {
      opts.push(c);
      return;
    }
    if (c.props && c.props.children) walk(c.props.children);
  });
  walk(children);
  const txt = ch => React.Children.toArray(ch).map(x => typeof x === 'string' || typeof x === 'number' ? String(x) : '').join('');
  const cur = value == null ? '' : String(value);
  const hasEmpty = opts.some(o => String(o.props.value ?? '') === '');
  const locked = cur !== '' && hasEmpty && opts.some(o => String(o.props.value ?? '') === cur);
  const fire = v => onChange && onChange({
    target: {
      value: String(v)
    }
  });
  return React.createElement("div", {
    className: "chs",
    style: style
  }, opts.filter(o => String(o.props.value ?? '') !== '').map(o => {
    const v = String(o.props.value),
      t = txt(o.props.children).trim();
    const m = t.match(/^(.*?)\s*\(([^()]*)\)\s*(✓)?$/);
    const on = cur === v;
    return React.createElement("button", {
      type: "button",
      key: v,
      className: `chs-o${locked ? ' dim' : ''}${on ? ' on' : ''}`,
      disabled: !!o.props.disabled || locked && !on,
      onClick: () => fire(on && hasEmpty ? '' : v)
    }, React.createElement("span", null, m ? m[1] : t, m && React.createElement("small", null, m[2])));
  }));
}
function NightSlide({
  slides,
  idx: rawIdx,
  setIdx,
  players,
  setPlayers,
  na,
  setNA,
  onClose,
  onFinish,
  assignRole,
  title,
  isFirstNight,
  voleurChosenRole,
  setVoleurChosenRole,
  activeRoles,
  lastSalvateurTarget,
  variants,
  wolvesHurt
}) {
  const idx = Math.min(rawIdx, slides.length - 1);
  const slide = slides[idx];
  const [tLeft, setTLeft] = React.useState(null);
  const [descOpen, setDescOpen] = React.useState(false);
  const [editRole, setEditRole] = React.useState(null);
  React.useEffect(() => {
    setDescOpen(false);
    setEditRole(null);
  }, [idx]);
  React.useEffect(() => {
    setTLeft(null);
  }, [idx]);
  React.useEffect(() => {
    if (tLeft === null) return;
    if (tLeft <= 0) {
      try {
        navigator.vibrate && navigator.vibrate([300, 150, 300]);
      } catch (e) {}
      return;
    }
    const t = setTimeout(() => setTLeft(x => x - 1), 1000);
    return () => clearTimeout(t);
  }, [tLeft]);
  const isRecap = slide.role === 'RECAP';
  const role = slide.role;
  const ri = ROLES[role];
  const team = role === 'LOUP' ? 'loups' : role === 'LOVER' ? 'solo' : role === 'CHARMED' ? 'variable' : role === 'RECAP' ? 'recap' : role === 'POUPEE' ? 'solo' : roleTeam(role, variants);
  const sv = role === 'SORCIERE' ? getVar('SORCIERE', variants)?.key || null : null;
  const maxFor = rk => Math.max(1, (activeRoles?.[rk] || 1) * (rk === 'TROIS_FRERES' ? 3 : rk === 'DEUX_SOEURS' ? 2 : 1));
  const unassignRole = rk => setPlayers(prev => prev.map(p => p.role === rk ? {
    ...p,
    role: null,
    team: null
  } : p));
  const isSpecialWolf = rk => SPECIAL_WOLVES.includes(rk) && packRoles().includes(rk);
  const canTake = (p, rk) => p.role === rk || (isSpecialWolf(rk) ? p.role === 'LOUP' : !p.role);
  const toggleAssign = (id, rk) => setPlayers(prev => {
    const p = prev.find(x => x.id === id);
    if (!p) return prev;
    const back = isSpecialWolf(rk) ? {
      role: 'LOUP',
      team: 'loups'
    } : {
      role: null,
      team: null
    };
    if (p.role === rk) return prev.map(x => x.id === id ? {
      ...x,
      ...back
    } : x);
    if (!canTake(p, rk)) return prev;
    if (prev.filter(x => x.role === rk).length >= maxFor(rk)) return prev;
    return prev.map(x => x.id === id ? {
      ...x,
      role: rk,
      team: roleTeam(rk, variants) || null
    } : x);
  });
  const pickOpts = rk => players.filter(p => p.alive).map(p => ({
    id: p.id,
    label: p.name,
    sub: p.role && p.role !== rk ? roleName(p.role, variants) : null,
    disabled: !canTake(p, rk)
  }));
  const packMax = packRoles().reduce((n, r) => n + (activeRoles?.[r] || 0), 0);
  const togglePack = id => setPlayers(prev => {
    const p = prev.find(x => x.id === id);
    if (!p) return prev;
    if (packRoles().includes(p.role)) return prev.map(x => x.id === id ? {
      ...x,
      role: null,
      team: null
    } : x);
    if (p.role) return prev;
    if (prev.filter(x => packRoles().includes(x.role)).length >= packMax) return prev;
    return prev.map(x => x.id === id ? {
      ...x,
      role: 'LOUP',
      team: 'loups'
    } : x);
  });
  const toggleIn = (arr, id, max, len) => {
    const c = (arr || []).filter(Boolean);
    const n = c.includes(id) ? c.filter(x => x !== id) : c.length < max ? [...c, id] : c;
    return len ? [...n, ...Array(Math.max(0, len - n.length)).fill(null)] : n;
  };
  const rolePicker = rk => {
    const sel = players.filter(p => p.role === rk);
    if (sel.length && sel.length >= maxFor(rk) && editRole !== rk) return React.createElement("div", {
      className: "nspicked"
    }, React.createElement("span", null, "\u2713 ", sel.map(p => p.name).join(', ')), React.createElement("button", {
      type: "button",
      onClick: () => setEditRole(rk)
    }, "Changer"));
    return React.createElement(MultiPick, {
      options: pickOpts(rk),
      selected: sel.map(p => p.id),
      max: maxFor(rk),
      onToggle: id => toggleAssign(id, rk)
    });
  };
  const avoc = hasVar('SALVATORE', variants);
  const trapOn = id => {
    const tp = (a => a && !a.trapUsed && !cantAct(a, na) ? a : null)(actor(players, 'TRAPPEUR'));
    return !!id && !!tp && na.trapTarget === id;
  };
  const TrapHint = ({
    id
  }) => trapOn(id) ? React.createElement("div", {
    className: "nscfm a"
  }, "\uD83E\uDEA4 Maison pi\xE9g\xE9e ! L'attaque \xE9chouera et un loup tombera dans le pi\xE8ge (voir le r\xE9cap)") : null;
  const tc = {
    loups: 'tl',
    village: 'tv',
    solo: 'ts',
    variable: 'ta',
    recap: 'tr'
  }[team] || 'tv';
  const getAssigned = r => {
    if (r === 'LOUP') return players.filter(p => isWolf(p) && p.alive);
    if (r === 'LOVER') return players.filter(p => p.lover && p.alive);
    if (r === 'CHARMED') return players.filter(p => p.enchanted && p.alive);
    return players.filter(p => p.role === r && p.alive);
  };
  const wolfVP = players.find(p => p.id === na.wolfVictim);
  const corbP = players.find(p => p.id === na.corbeauTarget);
  const salSaved = na.salvateurTarget && na.wolfVictim && na.salvateurTarget === na.wolfVictim;
  const potSaved = na.potionLifeUsed && na.wolfVictim;
  const uselessWarn = (id, who = 'elle') => {
    const r = lifeUseless(players, na, id);
    return r && React.createElement("div", {
      className: "nsblock"
    }, React.createElement("div", {
      className: "nsblock-t"
    }, "La potion de vie ne sert \xE0 rien sur ", players.find(p => p.id === id)?.name), React.createElement("div", {
      className: "nsblock-s"
    }, parceQue(r), ". Laissez-", who === 'elle' ? 'la' : 'le', " choisir sans rien dire : si ", who, " l'utilise, la potion est quand m\xEAme perdue."));
  };
  const SIMPLE_FIRST = ['VILLAGEOIS', 'ANCIEN', 'CHASSEUR', 'ANGE', 'CHEVALIER', 'BOUC', 'PETITE_FILLE', 'IDIOT', 'MONTREUR_OURS', 'JUGE_BEGUE', 'LOUP_BLANC', 'MARIONNETTISTE', 'SERVANTE', 'COLOSSE'];
  const isSimpleFirstNight = isFirstNight && SIMPLE_FIRST.includes(role);
  const cur = getAssigned(role);
  const NEED_ACTOR = ['CUPIDON', 'SORCIERE', 'SALVATORE', 'TRAPPEUR', 'CORBEAU', 'VOYANTE', 'RENARD', 'NOCTAMBULE', 'SINGE_SAVANT', 'PUISSANTE_MERE', 'INFECT_PERE', 'GRAND_MECHANT_LOUP', 'LOUP_VEGAN', 'JOUEUR_FLUTE', 'PETITE_FILLE', 'LOUP'];
  const lbActif = slide.actif !== false;
  const assignedForRole = role === 'LOUP' || role === 'LOVER' || role === 'CHARMED' ? null : actor(players, role);
  const FIRST_CHOICE = ['CUPIDON', 'CHIEN_LOUP', 'ENFANT_SAUVAGE', 'ANGE_DECHU', ...(hasVar('PETITE_FILLE', variants) ? ['PETITE_FILLE'] : []), ...(hasVar('VOLEUR', variants) ? [] : ['VOLEUR'])];
  const NO_NIGHT_POWER = ['VOLEUR', 'VILLAGEOIS', 'ANGE', 'BOUC', 'IDIOT', 'SERVANTE', 'JUGE_BEGUE', 'DEUX_SOEURS', 'TROIS_FRERES', 'MONTREUR_OURS'];
  const noctHere = !!assignedForRole && na.noctTarget === assignedForRole.id && !assignedForRole.powerless;
  const noctFree = noctHere && isFirstNight && (FIRST_CHOICE.includes(role) || NO_NIGHT_POWER.includes(role) || role === 'CHASSEUR' && hasVar('CHASSEUR', variants) || role === 'ANCIEN' && hasVar('ANCIEN', variants));
  const blockedNow = !!assignedForRole && !assignedForRole.isInfected && !noctFree && isPowerless(assignedForRole, na);
  const rolePlayerInfected = assignedForRole?.isInfected === true || blockedNow;
  return React.createElement("div", {
    className: "nsw"
  }, React.createElement("div", {
    className: "nsprog"
  }, React.createElement("div", {
    className: "nspf",
    style: {
      width: `${(idx + 1) / slides.length * 100}%`
    }
  })), React.createElement("div", {
    className: "nshdr"
  }, React.createElement("span", {
    className: "nscnt"
  }, idx + 1, " / ", slides.length), React.createElement("span", {
    className: "nstit"
  }, title || '✦ Nuit ✦'), React.createElement("button", {
    className: "nscls",
    onClick: onClose
  }, "\u2715")), React.createElement("div", {
    className: "nsbody"
  }, isRecap && (na => {
    const out = computeNight(players, na);
    const P = id => players.find(x => x.id === id);
    const deadThisNight = out.dead.map(P).filter(Boolean);
    const mereT = P(na.mereTarget);
    return React.createElement("div", {
      className: "nscard tr",
      style: {
        gap: '12px'
      }
    }, React.createElement("div", {
      className: "nshero"
    }, React.createElement("span", {
      className: "nse"
    }, "\uD83D\uDCDC"), React.createElement("h2", {
      className: "nsn"
    }, "R\xE9cap de la Nuit")), React.createElement("div", {
      style: {
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      }
    }, React.createElement("div", {
      className: `deadbox ${deadThisNight.length === 0 ? 'ok' : 'ko'}`
    }, React.createElement("div", {
      className: "deadbox-n"
    }, deadThisNight.length), React.createElement("div", {
      className: "deadbox-l"
    }, "MORT", deadThisNight.length > 1 ? 'S' : '')), deadThisNight.length === 0 ? React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '15px',
        fontStyle: 'normal',
        color: 'var(--green)'
      }
    }, "Personne n'est mort cette nuit") : React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px'
      }
    }, deadThisNight.map(p => React.createElement("div", {
      key: p.id,
      style: {
        fontFamily: "inherit",
        fontSize: '15px',
        fontWeight: 'bold',
        color: 'var(--blood)'
      }
    }, "\u2022 ", p.name, " ", React.createElement("span", {
      style: {
        fontWeight: 'normal',
        opacity: .6,
        fontSize: '13px'
      }
    }, "(", roleName(p.role, variants), ")"))))), React.createElement("div", {
      className: "nsdiv"
    }), (() => {
      if (!isFirstNight) return null;
      const L = [],
        nm = l => l.map(p => p.name).join(', ');
      const none = players.filter(p => !p.role);
      if (none.length) L.push(`Sans rôle : ${nm(none)}`);
      const spare = activeRoles?.VOLEUR && !hasVar('VOLEUR', variants) || players.some(p => p.wasVoleur);
      if (none.length && !spare) {
        const miss = Object.keys(activeRoles || {}).map(rk => [rk, activeRoles[rk] * (rk === 'TROIS_FRERES' ? 3 : rk === 'DEUX_SOEURS' ? 2 : 1) - players.filter(p => p.role === rk).length]).filter(x => x[1] > 0);
        if (miss.length) L.push(`Rôles pas encore donnés : ${miss.map(([rk, k]) => roleName(rk, variants) + (k > 1 ? ` ×${k}` : '')).join(', ')}`);
      }
      const has = rk => players.find(p => p.role === rk);
      if (has('CUPIDON') && players.filter(p => p.lover).length < 2) L.push("Cupidon n'a pas désigné 2 amoureux");
      if (has('CHIEN_LOUP') && !['loups', 'village'].includes(has('CHIEN_LOUP').team)) L.push("Le Chien-Loup n'a pas choisi son camp");
      if (has('ENFANT_SAUVAGE') && !has('ENFANT_SAUVAGE').model) L.push("L'Enfant Sauvage n'a pas de modèle");
      if (has('ANGE_DECHU') && !has('ANGE_DECHU').angelTarget) L.push("L'Ange Déchu n'a pas désigné sa victime");
      if (has('PETITE_FILLE') && hasVar('PETITE_FILLE', variants) && !na.dollTo) L.push("Annabelle n'a pas donné sa poupée");
      return L.length ? React.createElement("div", {
        className: "nsblock check",
        style: {
          width: '100%'
        }
      }, React.createElement("div", {
        className: "nsblock-t"
      }, "\xC0 v\xE9rifier avant de terminer"), L.map(x => React.createElement("div", {
        key: x,
        className: "nsblock-s"
      }, x))) : null;
    })(), React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC3A Les loups ont d\xE9vor\xE9"), wolfVP ? React.createElement("div", null, React.createElement("div", {
      className: "rctx",
      style: {
        fontWeight: 'bold'
      }
    }, wolfVP.name, " ", React.createElement("span", {
      style: {
        opacity: .55,
        fontSize: '14px'
      }
    }, "(", roleName(wolfVP.role, variants), ")")), out.wolfTrapped && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83E\uDEA4 Sa maison \xE9tait pi\xE9g\xE9e \u2014 l'attaque \xE9choue, reste en vie"), out.saved && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83D\uDEE1\uFE0F Sauv\xE9 par le Salvateur \u2014 reste en vie"), out.psaved && !out.saved && !out.wolfTrapped && !out.infected && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83E\uDDEA Sauv\xE9 par la potion de vie \u2014 reste en vie"), out.psaved && lifeUseless(players, na, wolfVP.id) && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--amber)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83E\uDDEA Potion de vie g\xE2ch\xE9e : ", lifeUseless(players, na, wolfVP.id), ". Elle est perdue"), out.puppets.includes(wolfVP.id) && !(out.lbPuppet && na.loupBlancTarget === wolfVP.id) && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83E\uDE86 Sa marionnette meurt \xE0 sa place \u2014 il ne pourra plus parler"), out.infected && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--blood)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83E\uDDA0 Transform\xE9 en loup", out.dead.includes(wolfVP.id) ? ', mais il meurt quand même cette nuit (autre cause)' : ' — survit'), na.infectTransform && !out.infected && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--amber)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83E\uDDA0 Infection rat\xE9e : non transform\xE9. L'Infect P\xE8re perd quand m\xEAme son pouvoir"), out.dead.includes(wolfVP.id) && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--blood)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83D\uDC80 \xC9limin\xE9 cette nuit")) : React.createElement("div", {
      className: "rctx",
      style: {
        opacity: .4,
        fontStyle: 'normal'
      }
    }, wolvesHurt ? '🦔 Blessés par le Porc-Épic : aucune victime cette nuit' : "Personne n'a été ciblé")), out.quillHit && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDD94 Le Porc-\xC9pic a \xE9t\xE9 d\xE9vor\xE9"), React.createElement("div", {
      className: "rctx"
    }, "Ses piquants blessent les loups : ", React.createElement("strong", null, "aucune victime la nuit prochaine"))), out.rustyDead.length > 0 && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\u2694\uFE0F \xC9p\xE9e rouill\xE9e"), React.createElement("div", {
      className: "rctx"
    }, out.rustyDead.map(id => P(id)?.name).join(', '), " meurt du t\xE9tanos (bless\xE9 par le Chevalier la nuit derni\xE8re)")), out.rustyTarget && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\u2694\uFE0F Le Chevalier est d\xE9vor\xE9"), React.createElement("div", {
      className: "rctx"
    }, "Le premier loup \xE0 sa gauche mourra ", React.createElement("strong", null, "la nuit prochaine"), " :"), React.createElement(MultiPick, {
      swap: true,
      options: out.rustyCands.map(id => ({
        id,
        label: P(id)?.name
      })),
      selected: [out.rustyTarget],
      max: 1,
      onToggle: id => setNA({
        rustyWolf: id
      })
    }), React.createElement("div", {
      className: "rctx",
      style: {
        fontSize: '13px',
        opacity: .65,
        marginTop: '4px'
      }
    }, "Choisi automatiquement (le plus proche \xE0 sa gauche) : touchez un autre loup pour corriger.")), (() => {
      const c = P(out.hunter);
      return c && React.createElement("div", {
        className: "rc d",
        style: {
          width: '100%'
        }
      }, React.createElement("div", {
        className: "rct"
      }, "\uD83C\uDFF9 Le Chasseur meurt"), React.createElement("div", {
        className: "rctx"
      }, "Au r\xE9veil, ", c.name, " d\xE9signe un joueur qui meurt avec lui : l'appli vous le demandera"));
    })(), out.ancHit && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC74 Ancien"), React.createElement("div", {
      className: "rctx"
    }, P(out.ancHit)?.name, " est attaqu\xE9 par les Loups mais ", React.createElement("strong", null, "survit"), " : il perd une vie")), out.aurHit && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83C\uDF05 Loup de l'Aurore"), React.createElement("div", {
      className: "rctx"
    }, P(out.aurHit)?.name, " est attaqu\xE9 par les Loups mais ", React.createElement("strong", null, "survit"), " : il perd une vie")), na.pickTarget && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDE9E Miroir"), React.createElement("div", {
      className: "rctx"
    }, players.find(p => p.pickFrom === na.pickTarget)?.name, " devient ", roleName(players.find(p => p.pickFrom === na.pickTarget)?.role, variants), " (copi\xE9 sur ", P(na.pickTarget)?.name, ")")), (na.fouineTargets || []).filter(Boolean).length === 2 && (() => {
      const [a, b] = na.fouineTargets.filter(Boolean).map(P);
      const same = campOf(a) === campOf(b);
      return React.createElement("div", {
        className: "rc c",
        style: {
          width: '100%'
        }
      }, React.createElement("div", {
        className: "rct"
      }, "\uD83E\uDDA1 Fouine"), React.createElement("div", {
        className: "rctx"
      }, a?.name, " et ", b?.name, " : ", React.createElement("strong", {
        style: {
          color: same ? 'var(--green)' : 'var(--blood)'
        }
      }, same ? 'même camp' : 'camps différents')));
    })(), out.infected && wolfVP && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDDA0 Infect\xE9 par l'Infect P\xE8re"), React.createElement("div", {
      className: "rctx",
      style: {
        fontWeight: 'bold'
      }
    }, wolfVP.name, " ", React.createElement("span", {
      style: {
        opacity: .55,
        fontSize: '14px'
      }
    }, "(", roleName(wolfVP.role, variants), ")")), React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--blood)',
        fontSize: '14px',
        marginTop: '2px'
      }
    }, out.dead.includes(wolfVP.id) ? 'Infecté, mais il meurt quand même cette nuit' : 'Rejoint les loups — ne meurt pas')), na.gmgVictim && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC79 Grand M\xE9chant Loup"), React.createElement("div", {
      className: "rctx",
      style: {
        fontWeight: 'bold'
      }
    }, P(na.gmgVictim)?.name), out.puppets.includes(na.gmgVictim) && !(out.lbPuppet && na.loupBlancTarget === na.gmgVictim) && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px'
      }
    }, "\uD83E\uDE86 Sa marionnette meurt \xE0 sa place"), out.gmgHealed && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px'
      }
    }, out.trapTriggered && out.trapAt === na.gmgVictim ? '🪤 Sa maison était piégée — survit' : na.alchLife === na.gmgVictim ? '⚗️ Sauvé par la potion de vie' : (na.healTargets || []).includes(na.gmgVictim) ? '💚 Sauvé par la Guérisseuse' : '🛡️ Protégé par le Salvateur — survit')), na.loupBlancTarget && !(out.trapTriggered && out.trapAt === na.loupBlancTarget && !out.dead.includes(na.loupBlancTarget)) && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, roleEmoji('LOUP_BLANC', variants), " ", roleName('LOUP_BLANC', variants)), React.createElement("div", {
      className: "rctx",
      style: {
        fontWeight: 'bold'
      }
    }, P(na.loupBlancTarget)?.name), out.lbPuppet && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px'
      }
    }, "\uD83E\uDE86 Sa marionnette meurt \xE0 sa place \u2014 il ne pourra plus parler"), out.lbSaved && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px'
      }
    }, "\uD83D\uDEE1\uFE0F Prot\xE9g\xE9 par le Salvateur \u2014 survit"), out.ancHit === na.loupBlancTarget && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--green)',
        fontSize: '14px'
      }
    }, "\uD83D\uDC74 L'Ancien survit (il perd une vie)")), out.trapTriggered && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDEA4 Le pi\xE8ge se referme !"), React.createElement("div", {
      className: "rctx"
    }, "Devant la maison de ", React.createElement("strong", null, P(out.trapAt)?.name)), out.trapTies.length > 1 && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "rctx",
      style: {
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\u2696\uFE0F ", out.trapTies.length, " loups sont \xE0 \xE9gale distance : choisissez, pour le bien du jeu, celui qui tombe dans le pi\xE8ge"), React.createElement(MultiPick, {
      swap: true,
      options: out.trapTies.map(id => ({
        id,
        label: P(id)?.name
      })),
      selected: out.trapWolf ? [out.trapWolf] : [],
      max: 1,
      onToggle: id => setNA({
        trapWolf: id
      })
    }), React.createElement("button", {
      type: "button",
      className: "chs-o dim",
      style: {
        width: '100%',
        justifyContent: 'center',
        marginTop: '8px'
      },
      onClick: () => setNA({
        trapWolf: out.trapTies[Math.floor(Math.random() * out.trapTies.length)]
      })
    }, React.createElement("span", null, "\uD83C\uDFB2 Al\xE9atoire"))), out.trapWolf ? React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--blood)',
        fontSize: '14px',
        marginTop: '4px'
      }
    }, "\uD83D\uDC80 ", P(out.trapWolf)?.name, " ", React.createElement("span", {
      style: {
        opacity: .6
      }
    }, "(", roleName(P(out.trapWolf)?.role, variants), ")"), " meurt dans le pi\xE8ge") : React.createElement("div", {
      className: "rctx",
      style: {
        fontSize: '14px',
        marginTop: '4px',
        opacity: .7
      }
    }, "Aucun loup n'a pu \xEAtre pris"), React.createElement("div", {
      className: "rctx",
      style: {
        fontSize: '13px',
        opacity: .6,
        marginTop: '2px'
      }
    }, "Le Trappeur n'a plus de pi\xE8ge")), !out.trapTriggered && na.trapTarget && players.some(p => p.role === 'TRAPPEUR' && p.alive && !p.trapUsed) && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDEA4 Trappeur"), React.createElement("div", {
      className: "rctx"
    }, out.trapAt ? `Piège devant ${P(na.trapTarget)?.name} — personne n'est tombé dedans` : "Privé de pouvoir : aucun piège posé cette nuit")), out.colosseKill && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDCAA Riposte du Colosse"), React.createElement("div", {
      className: "rctx"
    }, P(out.colosse)?.name, " emporte ", React.createElement("strong", null, P(out.colosseKill)?.name))), na.singeOut && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC12 Singe Savant"), React.createElement("div", {
      className: "rctx"
    }, "A visit\xE9 : ", (na.singeTargets || []).map(t => P(t.id)?.name).join(', ') || 'personne'), out.singeDied && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--blood)',
        fontSize: '14px'
      }
    }, "A d\xE9couvert un Loup \u2014 il meurt")), mereT && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC51 M\xE8re des Loups"), React.createElement("div", {
      className: "rctx"
    }, mereT.name, " \u2014 ", hasVillagePower(mereT) ? 'perd son pouvoir' : 'aucun effet')), na.potionDeathTarget && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDDEA Sorci\xE8re \u2014 potion de mort"), React.createElement("div", {
      className: "rctx"
    }, P(na.potionDeathTarget)?.name, " meurt cette nuit")), (na.poisonTargets || []).filter(Boolean).length > 0 && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\u2620\uFE0F Empoisonneuse"), React.createElement("div", {
      className: "rctx"
    }, (na.poisonTargets || []).filter(Boolean).map(id => P(id)?.name).join(' et '))), (na.healTargets || []).filter(Boolean).length > 0 && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC9A Gu\xE9risseuse \u2014 potion de vie"), React.createElement("div", {
      className: "rctx"
    }, (na.healTargets || []).filter(Boolean).map(id => P(id)?.name).join(' et ')), (na.healTargets || []).filter(id => lifeUseless(players, na, id)).map(id => React.createElement("div", {
      key: id,
      className: "rctx",
      style: {
        color: 'var(--amber)',
        fontSize: '14px'
      }
    }, "Potion g\xE2ch\xE9e sur ", P(id)?.name, " : ", lifeUseless(players, na, id)))), (na.alchLife || na.alchDeath || na.alchSleep || na.alchTruth) && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\u2697\uFE0F Alchimiste"), na.alchLife && React.createElement("div", {
      className: "rctx"
    }, "\uD83D\uDC9A Vie : ", lifeUseless(players, na, na.alchLife) ? `${P(na.alchLife)?.name} — potion gâchée (${lifeUseless(players, na, na.alchLife)})` : `${P(na.alchLife)?.name} survit`), na.alchDeath && React.createElement("div", {
      className: "rctx",
      style: {
        color: 'var(--blood)'
      }
    }, "\u2620\uFE0F Mort : ", P(na.alchDeath)?.name), na.alchSleep && React.createElement("div", {
      className: "rctx"
    }, "\uD83D\uDCA4 Sommeil : ", P(na.alchSleep)?.name, " ne votera pas demain"), na.alchTruth && React.createElement("div", {
      className: "rctx"
    }, "\uD83D\uDD0D V\xE9rit\xE9 : ", P(na.alchTruth)?.name, " est ", roleName(P(na.alchTruth)?.role, variants) || '?')), na.salvateurTarget && hasVar('SALVATORE', variants) && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDCBC Avocat"), React.createElement("div", {
      className: "rctx"
    }, P(na.salvateurTarget)?.name, " ne pourra pas \xEAtre \xE9limin\xE9 au vote demain")), na.noctTarget && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83C\uDF19 Noctambule"), React.createElement("div", {
      className: "rctx"
    }, "A dormi chez ", P(na.noctTarget)?.name, " (pouvoir supprim\xE9 cette nuit)")), na.vegLick && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDD6C Loup Vegan"), React.createElement("div", {
      className: "rctx"
    }, "A l\xE9ch\xE9 ", P(na.vegLick)?.name)), na.dollTo && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83E\uDDF8 Poup\xE9e"), React.createElement("div", {
      className: "rctx"
    }, "Elle est maintenant chez ", P(na.dollTo)?.name)), (() => {
      const ann = hasVar('PETITE_FILLE', variants) ? players.find(p => p.role === 'PETITE_FILLE' && p.alive) : null;
      const holderId = na.dollTo || players.find(p => p.doll)?.id;
      if (!ann || !holderId || !out.dead.includes(holderId) || out.dead.includes(ann.id)) return null;
      return React.createElement("div", {
        className: "rc c",
        style: {
          width: '100%',
          borderColor: 'rgba(196,181,255,.7)',
          background: 'rgba(196,181,255,.14)'
        }
      }, React.createElement("div", {
        className: "rct",
        style: {
          color: '#e6ddff'
        }
      }, "\uD83E\uDDF8 Annabelle gagne !"), React.createElement("div", {
        className: "rctx"
      }, "Le porteur de la poup\xE9e (", P(holderId)?.name, ") meurt et ", ann.name, " est en vie."));
    })(), out.divorceLoser && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC94 Divorce des amoureux"), React.createElement("div", {
      className: "rctx"
    }, React.createElement("strong", null, P(out.divorceLoser)?.name), " perd le pierre-feuille-ciseaux et meurt"), (() => {
      const w = out.divorcedIds.find(id => id !== out.divorceLoser);
      return w && React.createElement("div", {
        className: "rctx",
        style: {
          fontSize: '14px',
          opacity: .7
        }
      }, P(w)?.name, " n'est plus amoureux", out.dead.includes(w) ? ' (pas de mort de chagrin)' : ' et survit');
    })()), out.loverDeaths.length > 0 && React.createElement("div", {
      className: "rc d",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, "\uD83D\uDC94 Mort de chagrin"), React.createElement("div", {
      className: "rctx"
    }, out.loverDeaths.map(id => P(id)?.name).join(', '))), corbP && React.createElement("div", {
      className: "rc c",
      style: {
        width: '100%'
      }
    }, React.createElement("div", {
      className: "rct"
    }, hasVar('CORBEAU', variants) ? '✉️ Corbeau Messager' : '🦅 Corbeau'), React.createElement("div", {
      className: "rctx"
    }, hasVar('CORBEAU', variants) ? React.createElement(React.Fragment, null, corbP.name, " ", React.createElement("strong", null, "ne votera pas"), " demain") : React.createElement(React.Fragment, null, corbP.name, " aura ", React.createElement("strong", null, "+2 voix"), " au prochain vote"))));
  })(cleanNA(players, na)), !isRecap && React.createElement("div", {
    className: `nscard ${tc}${isFirstNight && NEED_ACTOR.includes(role) && !cur.length ? ' noactor' : ''}`
  }, React.createElement("div", {
    className: "nshero"
  }, React.createElement("span", {
    className: "nse"
  }, role === 'LOUP' ? '🐺' : role === 'LOVER' ? '💘' : role === 'CHARMED' ? '🎵' : role === 'LEURRE_INFECT' ? '🦠' : role === 'COLOSSE_RIPOSTE' ? '💪' : role === 'POUPEE' ? '🧸' : roleEmoji(role, variants) || '❓'), React.createElement("h2", {
    className: "nsn"
  }, getVar(role, variants)?.rename || slide.name)), hasVar(role, variants) && React.createElement("span", {
    className: "vtag"
  }, "\u2726 Variante : ", getVar(role, variants).label), React.createElement("p", {
    className: "nsnote"
  }, getVar(role, variants)?.note || slide.note), roleDesc(role, variants) && React.createElement("p", {
    className: `nsdesc${descOpen ? ' open' : ''}`,
    onClick: () => setDescOpen(o => !o)
  }, roleDesc(role, variants)), React.createElement("div", {
    className: "nsdiv"
  }), (() => {
    if (slide.pick || role === 'RECAP' || packRoles().includes(role)) return null;
    const mi = players.find(p => p.alive && p.pickFrom && p.role === role);
    const orig = mi && players.find(p => p.alive && p.role === role && p.id !== mi.id);
    if (!mi || !orig) return null;
    return React.createElement("div", {
      className: "nscfm a",
      style: {
        width: '100%',
        marginBottom: '6px'
      }
    }, "\uD83E\uDE9E ", mi.name, " (Miroir) joue aussi ce r\xF4le et se r\xE9veille avec ", orig.name, ". Notez ici l'action de ", orig.name, " ; appliquez celle du Miroir \xE0 la main sur la table. Leurs pouvoirs sont compt\xE9s s\xE9par\xE9ment.");
  })(), (() => {
    const assignedPlayer = assignedForRole;
    if (noctFree) return FIRST_CHOICE.includes(role) ? React.createElement("div", {
      className: "nscfm a",
      style: {
        width: '100%'
      }
    }, "\uD83C\uDF19 Le Noctambule dort chez lui, mais il garde son choix de la 1re nuit") : null;
    if (blockedNow) return React.createElement("div", {
      className: "nsblock"
    }, React.createElement("div", {
      style: {
        fontSize: '30px'
      }
    }, na.noctTarget === assignedPlayer.id && !assignedPlayer.powerless ? '🌙' : assignedPlayer.powerlessBy === 'ancien' ? '👴' : '👑'), React.createElement("div", {
      className: "nsblock-t"
    }, "POUVOIR SUPPRIM\xC9", na.noctTarget === assignedPlayer.id && !assignedPlayer.powerless ? ' CETTE NUIT' : ''), React.createElement("div", {
      className: "nsblock-s"
    }, na.noctTarget === assignedPlayer.id && !assignedPlayer.powerless ? `Le Noctambule dort chez ${assignedPlayer.name} : pas de pouvoir cette nuit.` : assignedPlayer.powerlessBy === 'ancien' ? `L'Ancien a été éliminé par le village : ${assignedPlayer.name} a perdu son pouvoir.` : `La Puissante Mère des Loups a retiré son pouvoir à ${assignedPlayer.name}.`, " Appelez-le quand m\xEAme pour ne rien trahir, puis rendormez-le."), isFirstNight && React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        marginTop: '10px'
      }
    }, React.createElement("div", {
      className: "nslbl"
    }, "Mauvais joueur ? Touchez \xAB Changer \xBB"), rolePicker(role)));
    if (assignedPlayer && assignedPlayer.isInfected) return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        padding: '12px',
        background: 'rgba(255,107,129,.11)',
        border: '2px solid rgba(255,107,129,.36)',
        borderRadius: '16px'
      }
    }, React.createElement("div", {
      style: {
        fontSize: '32px'
      }
    }, "\uD83D\uDC3A"), React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '15px',
        fontWeight: '700',
        color: 'var(--blood)',
        letterSpacing: '.05em',
        textAlign: 'center'
      }
    }, "TRANSFORM\xC9 EN LOUP-GAROU"), React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '14px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.69)',
        textAlign: 'center'
      }
    }, assignedPlayer.name, " joue d\xE9sormais dans le camp des loups \u2014 ce r\xF4le est inactif."));
    return null;
  })(), !rolePlayerInfected && React.createElement(React.Fragment, null, isSimpleFirstNight && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, maxFor(role) > 1 ? `Qui sont les ${maxFor(role)} joueurs ?` : 'Qui joue ce rôle ?'), rolePicker(role)), role === 'CHIEN_LOUP' && isFirstNight && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('CHIEN_LOUP'), cur.length > 0 && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("div", {
    className: "nslbl"
  }, "Quel camp choisit-il ?"), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px'
    }
  }, React.createElement("button", {
    onClick: () => setPlayers(prev => prev.map(p => p.id === cur[0].id ? {
      ...p,
      team: 'village'
    } : p)),
    style: {
      flex: 1,
      padding: '12px 8px',
      borderRadius: '16px',
      border: `2px solid ${cur[0].team === 'village' ? 'var(--green)' : 'rgba(var(--ink-rgb),.21)'}`,
      background: cur[0].team === 'village' ? 'rgba(94,234,169,.12)' : 'rgba(var(--ink-rgb),.06)',
      fontFamily: "inherit",
      fontSize: '14px',
      color: cur[0].team === 'village' ? 'var(--green)' : 'rgba(var(--ink-rgb),.62)',
      cursor: 'pointer',
      transition: 'all .15s',
      textAlign: 'center'
    }
  }, "\uD83C\uDF3F", React.createElement("br", null), "Village"), React.createElement("button", {
    onClick: () => setPlayers(prev => prev.map(p => p.id === cur[0].id ? {
      ...p,
      team: 'loups'
    } : p)),
    style: {
      flex: 1,
      padding: '12px 8px',
      borderRadius: '16px',
      border: `2px solid ${cur[0].team === 'loups' ? 'var(--blood)' : 'rgba(var(--ink-rgb),.21)'}`,
      background: cur[0].team === 'loups' ? 'rgba(255,107,129,.14)' : 'rgba(var(--ink-rgb),.06)',
      fontFamily: "inherit",
      fontSize: '14px',
      color: cur[0].team === 'loups' ? 'var(--blood)' : 'rgba(var(--ink-rgb),.62)',
      cursor: 'pointer',
      transition: 'all .15s',
      textAlign: 'center'
    }
  }, "\uD83D\uDC3A", React.createElement("br", null), "Loups")), cur[0].team === 'village' && React.createElement("div", {
    className: "nscfm g"
  }, "\uD83C\uDF3F Rejoint le Village"), cur[0].team === 'loups' && React.createElement("div", {
    className: "nscfm r"
  }, "\uD83D\uDC3A Rejoint les Loups \u2014 il est maintenant un loup !"))), role === 'ANGE_DECHU' && isFirstNight && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('ANGE_DECHU'), cur.length > 0 && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("div", {
    className: "nslbl"
  }, "Sa victime secr\xE8te (meurt au 1er tour = victoire)"), React.createElement(ChipSelect, {
    className: "nssel",
    value: cur[0].angelTarget || '',
    onChange: e => {
      const id = parseInt(e.target.value);
      setPlayers(prev => prev.map(p => p.id === cur[0].id ? {
        ...p,
        angelTarget: id || null
      } : p));
    }
  }, React.createElement("option", {
    value: ""
  }, "\u2014 Choisir secr\xE8tement \u2014"), players.filter(p => p.alive && p.id !== cur[0]?.id).map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name, p.role ? ` (${roleName(p.role, variants)})` : ''))), cur[0].angelTarget && React.createElement("div", {
    className: "nscfm r"
  }, "\uD83C\uDFAF Cible : ", players.find(p => p.id === cur[0].angelTarget)?.name, " (secret !)"))), role === 'COMEDIEN' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('COMEDIEN')), !isFirstNight && cur[0] && React.createElement("div", {
    className: "nscfm g"
  }, "\uD83C\uDFAD ", cur[0].name), cur.length > 0 && (cur[0].comedienCards || []).length >= 3 && React.createElement("div", {
    className: "nsoff"
  }, "Ses 3 cartes sont jou\xE9es (", cur[0].comedienCards.join(', '), ") : plus de pouvoir. Appelez-le quand m\xEAme, puis rendormez-le."), cur.length > 0 && (cur[0].comedienCards || []).length < 3 && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.62)',
      textAlign: 'center',
      lineHeight: 1.4
    }
  }, "Le Com\xE9dien choisit une des 3 cartes pos\xE9es au centre et utilise son pouvoir jusqu'\xE0 la nuit suivante."), React.createElement("div", {
    className: "nslbl"
  }, "Carte choisie cette nuit"), React.createElement("input", {
    style: {
      width: '100%',
      background: 'rgba(var(--ink-rgb),.07)',
      border: '1px solid rgba(255,255,255,.17)',
      borderRadius: '14px',
      fontFamily: "inherit",
      fontSize: '15px',
      color: 'var(--ink)',
      padding: '8px 12px',
      outline: 'none'
    },
    placeholder: "ex: Voyante, Chasseur...",
    value: cur[0].comedienCard || '',
    onChange: e => {
      const v = e.target.value.slice(0, 40);
      setPlayers(prev => prev.map(x => x.id === cur[0].id ? {
        ...x,
        comedienCard: v
      } : x));
    }
  }), (cur[0].comedienCards || []).length > 0 && React.createElement("div", {
    style: {
      fontSize: '13px',
      color: 'var(--muted)'
    }
  }, "D\xE9j\xE0 jou\xE9 : ", cur[0].comedienCards.join(', ')))), role === 'RENARD' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui est le Renard ?"), rolePicker('RENARD'), React.createElement("div", {
    className: "nsdiv"
  })), cur.length > 0 && hasVar('RENARD', variants) ? (() => {
    const ft = (na.fouineTargets || []).filter(Boolean);
    const same = ft.length === 2 ? campOf(players.find(p => p.id === ft[0])) === campOf(players.find(p => p.id === ft[1])) : null;
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "D\xE9signe 2 joueurs"), React.createElement(MultiPick, {
      options: players.filter(p => p.alive).map(p => ({
        id: p.id,
        label: p.name,
        sub: p.role ? roleName(p.role, variants) : null
      })),
      selected: ft,
      max: 2,
      onToggle: id => setNA({
        fouineTargets: toggleIn(na.fouineTargets, id, 2)
      })
    }), same !== null && React.createElement("div", {
      className: `nscfm ${same ? 'g' : 'r'}`
    }, same ? '👍 Même camp' : '👎 Camps différents'), same !== null && React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)'
      }
    }, hasVar('LOUP_BLANC', variants) ? "Le Loup Vegan compte comme un loup, le Loup de l'Aurore comme un villageois (indétectable). Chaque autre rôle solo est seul dans son camp." : 'Loup Vegan et Loup Blanc comptent comme des loups. Chaque rôle solo est seul dans son camp.'));
  })() : cur.length > 0 && cur[0].foxPower !== false ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Inspecter 3 joueurs c\xF4te \xE0 c\xF4te"), React.createElement(MultiPick, {
    options: players.filter(p => p.alive).map(p => ({
      id: p.id,
      label: p.name,
      sub: p.role ? roleName(p.role, variants) : null
    })),
    selected: na.renardTargets.filter(Boolean),
    max: 3,
    onToggle: id => setNA({
      renardTargets: toggleIn(na.renardTargets, id, 3, 3)
    })
  }), na.renardTargets.every(t => t !== null) && (() => {
    const hasWolf = na.renardTargets.some(id => {
      const t = players.find(p => p.id === id);
      return t && isWolf(t);
    });
    return React.createElement("div", {
      className: `nscfm ${hasWolf ? 'r' : 'g'}`
    }, hasWolf ? '🦊 Au moins un loup parmi ces joueurs !' : '🦊 Aucun loup — le Renard perdra son pouvoir');
  })()) : React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '10px',
      background: 'rgba(var(--ink-rgb),.08)',
      borderRadius: '16px',
      border: '1px dashed rgba(var(--ink-rgb),.28)'
    }
  }, React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      color: 'rgba(var(--ink-rgb),.47)',
      letterSpacing: '.1em'
    }
  }, "Pouvoir \xE9puis\xE9 \u2014 le Renard a d\xE9j\xE0 utilis\xE9 et rat\xE9 son inspection"))), role === 'VOLEUR' && isFirstNight && hasVar('VOLEUR', variants) && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui est le Miroir ?"), rolePicker('VOLEUR'), React.createElement("div", {
    style: {
      fontSize: '13px',
      color: 'var(--muted)'
    }
  }, "Aucun pouvoir pour l'instant : il sera r\xE9veill\xE9 la 3e nuit pour copier un r\xF4le.")), role === 'VOLEUR' && !isFirstNight && slide.pick && (() => {
    const pp = players.find(p => p.alive && (p.pickNight === 3 || p.role === 'VOLEUR'));
    if (!pp) return null;
    const done = pp.pickNight === 3;
    if (!done && isPowerless(pp, na)) return React.createElement("div", {
      className: "nsoff"
    }, "\u26D4 Le Miroir est priv\xE9 de pouvoir cette nuit : il ne copie aucun r\xF4le (pouvoir perdu).");
    const copy = tid => {
      const tg = players.find(p => p.id === tid);
      if (!tg) return;
      const pick = o => Object.fromEntries(CARD_FIELDS.map(k => [k, o[k]]));
      const blank = mkP(0);
      const team = tg.role === 'CHIEN_LOUP' ? tg.team : ROLES[tg.role]?.team === 'loups' ? 'loups' : roleTeam(tg.role, variants) === 'solo' ? 'solo' : 'village';
      setNA({
        pickTarget: tid,
        pickUndo: {
          pp: {
            ...pick(pp),
            wasVoleur: pp.wasVoleur || false
          }
        }
      });
      setPlayers(prev => prev.map(p => p.id === pp.id ? {
        ...p,
        ...pick(blank),
        role: tg.role,
        team,
        pickNight: 3,
        pickFrom: tid,
        wasVoleur: true
      } : p));
    };
    const undo = () => {
      const u = na.pickUndo;
      if (!u) return;
      setPlayers(prev => prev.map(p => p.id === pp.id ? {
        ...p,
        ...u.pp,
        pickNight: null,
        pickFrom: null
      } : p));
      setNA({
        pickTarget: null,
        pickUndo: null
      });
    };
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, React.createElement("div", {
      className: "nscfm g",
      style: {
        marginBottom: '2px'
      }
    }, "\uD83E\uDE9E ", pp.name), React.createElement("div", {
      className: "nslbl"
    }, "Quel joueur copie-t-il ?"), React.createElement(MultiPick, {
      options: players.filter(p => p.alive && p.id !== pp.id).map(p => ({
        id: p.id,
        label: p.name,
        sub: p.role ? roleName(p.role, variants) : null
      })),
      selected: na.pickTarget ? [na.pickTarget] : [],
      max: 1,
      onToggle: id => {
        if (na.pickTarget === id) undo();else if (!na.pickTarget) copy(id);
      }
    }), done && na.pickTarget && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "vtbox"
    }, React.createElement("div", {
      className: "vtlbl"
    }, "Montrez-lui la carte"), React.createElement("div", {
      className: "vtnm"
    }, pp.name, " devient ", roleEmoji(pp.role, variants), " ", roleName(pp.role, variants) || '?')), React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)'
      }
    }, players.find(p => p.id === na.pickTarget)?.name, " garde son r\xF4le. Si ce r\xF4le agit plus tard cette nuit, le Miroir se r\xE9veillera aussi \xE0 ce moment-l\xE0. Ses pouvoirs sont neufs.")));
  })(), role === 'VOLEUR' && isFirstNight && !hasVar('VOLEUR', variants) && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), (() => {
    const vp = players.find(p => (p.role === 'VOLEUR' || p.wasVoleur) && p.alive);
    return React.createElement(MultiPick, {
      options: players.filter(p => p.alive).map(p => ({
        id: p.id,
        label: p.name,
        sub: p.role && p.id !== vp?.id ? roleName(p.role, variants) : p.wasVoleur && p.role !== 'VOLEUR' ? `→ ${roleName(p.role, variants)}` : null,
        disabled: !!p.role && p.id !== vp?.id
      })),
      selected: vp ? [vp.id] : [],
      max: 1,
      onToggle: id => {
        if (vp && vp.id === id) {
          setVoleurChosenRole(null);
          setPlayers(prev => prev.map(p => p.id === id ? {
            ...p,
            role: null,
            team: null,
            wasVoleur: false
          } : p));
        } else if (!vp) setPlayers(prev => prev.map(p => p.id === id ? {
          ...p,
          role: 'VOLEUR',
          team: 'village'
        } : p));
      }
    });
  })(), players.find(p => (p.role === 'VOLEUR' || p.wasVoleur) && p.alive) && (() => {
    const voleurP = players.find(p => (p.role === 'VOLEUR' || p.wasVoleur) && p.alive);
    const bonusRoles = Object.keys(activeRoles || {}).filter(rk => rk !== 'VOLEUR');
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nsdiv"
    }), React.createElement("div", {
      className: "nslbl"
    }, "Quel r\xF4le a-t-il choisi ?"), React.createElement("p", {
      style: {
        fontFamily: "inherit",
        fontSize: '13px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.56)',
        textAlign: 'center',
        lineHeight: 1.4,
        marginTop: '-4px'
      }
    }, "Parmi les 2 cartes retourn\xE9es, il prend ce r\xF4le pour toute la partie."), React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(90px,1fr))',
        gap: '6px',
        maxHeight: '200px',
        overflowY: 'auto'
      }
    }, bonusRoles.map(rk => {
      const r = ROLES[rk];
      if (!r) return null;
      const chosen = voleurChosenRole === rk;
      const borderC = {
        loups: 'var(--blood)',
        village: 'var(--green)',
        solo: 'var(--purple)',
        variable: 'var(--amber)'
      }[r.team] || 'rgba(var(--ink-rgb),.28)';
      return React.createElement("div", {
        key: rk,
        onClick: () => {
          setVoleurChosenRole(rk);
          setPlayers(prev => prev.map(p => p.id === voleurP.id ? {
            ...p,
            role: rk,
            team: roleTeam(rk, variants) || r.team,
            wasVoleur: true
          } : p));
        },
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3px',
          padding: '8px 4px',
          borderRadius: '16px',
          border: `2px solid ${chosen ? borderC : 'rgba(var(--ink-rgb),.20)'}`,
          background: chosen ? 'rgba(var(--ink-rgb),.11)' : 'rgba(var(--ink-rgb),.04)',
          cursor: 'pointer',
          transition: 'all .15s'
        }
      }, React.createElement("span", {
        style: {
          fontSize: '22px'
        }
      }, roleEmoji(rk, variants)), React.createElement("span", {
        style: {
          fontFamily: "inherit",
          fontSize: '13px',
          color: chosen ? 'var(--ink)' : 'rgba(var(--ink-rgb),.69)',
          textAlign: 'center',
          lineHeight: 1.2
        }
      }, roleName(rk, variants)));
    })), voleurChosenRole && ROLES[voleurChosenRole] && React.createElement("div", {
      className: "nscfm g"
    }, "\u2713 ", voleurP.name, " devient ", roleEmoji(voleurChosenRole, variants), " ", roleName(voleurChosenRole, variants)));
  })()), role === 'ENFANT_SAUVAGE' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('ENFANT_SAUVAGE')), players.find(p => p.role === 'ENFANT_SAUVAGE' && p.alive) && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("div", {
    className: "nslbl"
  }, "\uD83C\uDF3F Qui est son mod\xE8le ?"), React.createElement(ChipSelect, {
    className: "nssel",
    value: players.find(p => p.role === 'ENFANT_SAUVAGE' && p.alive)?.model || '',
    onChange: e => {
      const mid = parseInt(e.target.value) || null;
      const esId = players.find(p => p.role === 'ENFANT_SAUVAGE' && p.alive)?.id;
      if (esId) setPlayers(prev => prev.map(p => p.id === esId ? {
        ...p,
        model: mid
      } : p));
    }
  }, React.createElement("option", {
    value: ""
  }, "\u2014 Choisir un mod\xE8le \u2014"), players.filter(p => p.alive && p.role !== 'ENFANT_SAUVAGE').map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name, p.role ? ` (${roleName(p.role, variants)})` : ''))), players.find(p => p.role === 'ENFANT_SAUVAGE' && p.alive)?.model && React.createElement("div", {
    className: "nscfm g"
  }, "\uD83C\uDF3F Mod\xE8le : ", players.find(p => p.id === players.find(x => x.role === 'ENFANT_SAUVAGE' && x.alive)?.model)?.name))), role === 'SINGE_SAVANT' && (() => {
    const singe = actor(players, 'SINGE_SAVANT');
    const tg = na.singeTargets || [];
    const found = tg.some(t => t.wolf === true);
    const pending = tg.some(t => t.wolf === null);
    const setWolf = (i, w) => setNA({
      singeTargets: tg.map((t, j) => j === i ? {
        ...t,
        wolf: w
      } : t)
    });
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui joue ce r\xF4le ?"), rolePicker('SINGE_SAVANT'), React.createElement("div", {
      className: "nsdiv"
    })), !isFirstNight && singe && React.createElement("div", {
      className: "nscfm g"
    }, "\uD83D\uDC12 ", singe.name), !singe ? React.createElement("div", {
      className: "nsoff"
    }, "Singe Savant non identifi\xE9") : singe.singeUsed ? React.createElement("div", {
      className: "nsoff"
    }, "Pouvoir d\xE9j\xE0 utilis\xE9 \u2014 appelez-le quand m\xEAme, puis rendormez-le") : React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Sort-il de sa cage cette nuit ?"), React.createElement("div", {
      className: "nschoice"
    }, React.createElement("button", {
      className: `nsopt${!na.singeOut ? ' on g' : ''}`,
      onClick: () => setNA({
        singeOut: false,
        singeTargets: []
      })
    }, "Reste dans sa cage"), React.createElement("button", {
      className: `nsopt${na.singeOut ? ' on a' : ''}`,
      onClick: () => setNA({
        singeOut: true
      })
    }, "Sort cette nuit")), na.singeOut && React.createElement(React.Fragment, null, tg.map((t, i) => {
      const tp = players.find(p => p.id === t.id);
      return React.createElement("div", {
        key: t.id,
        className: "srow"
      }, React.createElement("div", {
        className: "srow-n"
      }, i + 1, ". ", tp?.name, " ", React.createElement("span", null, "(", tp?.role ? roleName(tp.role, variants) : 'rôle pas encore attribué', ")")), t.wolf === null ? React.createElement("div", {
        className: "srow-q"
      }, React.createElement("button", {
        onClick: () => setWolf(i, false)
      }, "Villageois"), React.createElement("button", {
        onClick: () => setWolf(i, true)
      }, "Loup")) : React.createElement("div", {
        className: `srow-r ${t.wolf ? 'r' : 'g'}`
      }, t.wolf ? 'Loup-Garou' : 'Villageois'), i === tg.length - 1 && React.createElement("button", {
        className: "srow-x",
        onClick: () => setNA({
          singeTargets: tg.slice(0, -1)
        }),
        "aria-label": "Annuler"
      }, "\u2715"));
    }), found ? React.createElement("div", {
      className: "nscfm r"
    }, "\uD83D\uDC3A Il a d\xE9couvert un Loup-Garou \u2014 le Singe Savant meurt") : !pending && React.createElement(ChipSelect, {
      className: "nssel",
      value: "",
      onChange: e => {
        const id = parseInt(e.target.value);
        if (!id) return;
        const tp = players.find(p => p.id === id);
        setNA({
          singeTargets: [...tg, {
            id,
            wolf: tp?.role ? isWolf(tp) : null
          }]
        });
      }
    }, React.createElement("option", {
      value: ""
    }, tg.length === 0 ? '— Quelle maison visite-t-il ? —' : '— Visiter une autre maison (facultatif) —'), players.filter(p => p.alive && p.id !== singe.id && !tg.some(t => t.id === p.id)).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name))))));
  })(), role === 'PUISSANTE_MERE' && (() => {
    const mere = actor(players, 'PUISSANTE_MERE');
    const tgt = players.find(p => p.id === na.mereTarget);
    const eff = hasVillagePower(tgt);
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui joue ce r\xF4le ?"), rolePicker('PUISSANTE_MERE'), React.createElement("div", {
      className: "nsdiv"
    })), !isFirstNight && mere && React.createElement("div", {
      className: "nscfm r"
    }, "\uD83D\uDC51 ", mere.name), !mere ? React.createElement("div", {
      className: "nsoff"
    }, "M\xE8re des Loups non identifi\xE9e") : React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Quel joueur d\xE9signe-t-elle ?"), React.createElement(ChipSelect, {
      className: "nssel",
      value: na.mereTarget || '',
      onChange: e => setNA({
        mereTarget: parseInt(e.target.value) || null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Ne d\xE9signe personne \u2014"), players.filter(p => p.alive && p.id !== mere.id).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name, p.role ? ` (${roleName(p.role, variants)})` : ''))), tgt && (eff ? React.createElement("div", {
      className: "nscfm r"
    }, "\u26D4 ", tgt.name, " perd son pouvoir \u2014 r\xE9veillez-le discr\xE8tement pour le lui signaler") : !tgt.role ? React.createElement("div", {
      className: "nscfm a"
    }, "R\xF4le pas encore attribu\xE9 : il perdra son pouvoir si c'est un Villageois \xE0 pouvoir") : React.createElement("div", {
      className: "nscfm a"
    }, "Aucun effet (", isWolf(tgt) ? "c'est un Loup" : 'pas de pouvoir à retirer', ")"))));
  })(), role === 'COLOSSE_RIPOSTE' && (() => {
    const out = computeNight(players, na);
    const col = players.find(p => p.role === 'COLOSSE' && p.alive);
    if (!col) return React.createElement("div", {
      className: "nsoff"
    }, "Colosse non identifi\xE9");
    if (isPowerless(col, na)) return React.createElement("div", {
      className: "nsoff"
    }, "Pouvoir supprim\xE9 \u2014 pas de riposte");
    if (!out.colosseDevoured) return React.createElement("div", {
      className: "nsoff"
    }, col.name, " n'a pas \xE9t\xE9 d\xE9vor\xE9 cette nuit \u2014 ne pas le r\xE9veiller");
    const wolves = players.filter(p => p.alive && isWolf(p));
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, React.createElement("div", {
      className: "vtbox"
    }, React.createElement("div", {
      className: "vtlbl"
    }, "D\xE9vor\xE9 cette nuit"), React.createElement("div", {
      className: "vtnm"
    }, col.name)), React.createElement("div", {
      className: "nslbl"
    }, "Montrez-lui les Loups-Garous"), React.createElement("div", {
      className: "nstags"
    }, wolves.map(p => React.createElement("span", {
      key: p.id,
      className: "nstag wf"
    }, ROLES[p.role]?.emoji, " ", p.name))), React.createElement("div", {
      className: "nslbl"
    }, "Lequel emporte-t-il ?"), React.createElement(ChipSelect, {
      className: "nssel",
      value: na.colosseTarget || '',
      onChange: e => setNA({
        colosseTarget: parseInt(e.target.value) || null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Choisir un Loup \u2014"), wolves.map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name))), na.colosseTarget && React.createElement("div", {
      className: "nscfm r"
    }, "\uD83D\uDCAA ", players.find(p => p.id === na.colosseTarget)?.name, " meurt avec lui"));
  })(), role === 'INFECT_PERE' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('INFECT_PERE'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && actor(players, 'INFECT_PERE') && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, "\uD83E\uDDA0 ", actor(players, 'INFECT_PERE').name), (() => {
    const infectP = actor(players, 'INFECT_PERE');
    if (infectP?.infectUsed) return React.createElement("div", {
      style: {
        padding: '10px',
        borderRadius: '16px',
        background: 'rgba(var(--ink-rgb),.08)',
        border: '1px dashed rgba(var(--ink-rgb),.28)',
        textAlign: 'center',
        fontFamily: "inherit",
        fontSize: '13px',
        color: 'rgba(var(--ink-rgb),.47)',
        letterSpacing: '.08em'
      }
    }, "\uD83E\uDDA0 Pouvoir d\xE9j\xE0 utilis\xE9 cette partie");
    const victim = players.find(p => p.id === na.wolfVictim);
    if (!victim) return React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '14px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.56)',
        textAlign: 'center'
      }
    }, "Aucune victime d\xE9sign\xE9e par les loups");
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "vtbox"
    }, React.createElement("div", {
      className: "vtlbl"
    }, "Victime des loups cette nuit"), React.createElement("div", {
      className: "vtnm"
    }, victim.name, victim.role && React.createElement("span", {
      style: {
        fontSize: '15px',
        opacity: .6
      }
    }, " (", roleName(victim.role, variants), ")"))), infectBlock(players, na) && React.createElement("div", {
      className: "nsblock"
    }, React.createElement("div", {
      className: "nsblock-t"
    }, victim.name, " ne peut pas \xEAtre transform\xE9"), React.createElement("div", {
      className: "nsblock-s"
    }, parceQue(infectBlock(players, na)), ". Laissez quand m\xEAme l'Infect P\xE8re choisir, sans rien lui dire, puis rendormez-le. S'il dit oui, son pouvoir est quand m\xEAme perdu.")), React.createElement("div", {
      className: "nslbl"
    }, "Transformer en loup ?"), React.createElement("div", {
      style: {
        display: 'flex',
        gap: '8px'
      }
    }, React.createElement("button", {
      onClick: () => setNA({
        infectTransform: true
      }),
      style: {
        flex: 1,
        padding: '12px 8px',
        borderRadius: '16px',
        border: `2px solid ${na.infectTransform ? 'var(--blood)' : 'rgba(var(--ink-rgb),.21)'}`,
        background: na.infectTransform ? 'rgba(255,107,129,.16)' : 'rgba(var(--ink-rgb),.06)',
        fontFamily: "inherit",
        fontSize: '13px',
        color: na.infectTransform ? 'var(--blood)' : 'rgba(var(--ink-rgb),.50)',
        cursor: 'pointer',
        textAlign: 'center',
        transition: 'all .15s'
      }
    }, "\uD83E\uDDA0 OUI", React.createElement("br", null), React.createElement("span", {
      style: {
        fontSize: '12px',
        letterSpacing: '.08em'
      }
    }, "devient loup")), React.createElement("button", {
      onClick: () => setNA({
        infectTransform: false
      }),
      style: {
        flex: 1,
        padding: '12px 8px',
        borderRadius: '16px',
        border: `2px solid ${!na.infectTransform ? 'var(--green)' : 'rgba(var(--ink-rgb),.21)'}`,
        background: !na.infectTransform ? 'rgba(94,234,169,.10)' : 'rgba(var(--ink-rgb),.06)',
        fontFamily: "inherit",
        fontSize: '13px',
        color: !na.infectTransform ? 'var(--green)' : 'rgba(var(--ink-rgb),.50)',
        cursor: 'pointer',
        textAlign: 'center',
        transition: 'all .15s'
      }
    }, "\uD83D\uDC80 NON", React.createElement("br", null), React.createElement("span", {
      style: {
        fontSize: '12px',
        letterSpacing: '.08em'
      }
    }, "meurt normalement"))), na.infectTransform && !infectBlock(players, na) && React.createElement("div", {
      className: "nscfm r"
    }, "\uD83E\uDDA0 ", victim.name, " rejoindra les loups !"));
  })()), role === 'GRAND_MECHANT_LOUP' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('GRAND_MECHANT_LOUP'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && actor(players, 'GRAND_MECHANT_LOUP') && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, "\uD83D\uDC79 ", actor(players, 'GRAND_MECHANT_LOUP').name), (() => {
    if (wolvesHurt) return React.createElement("div", {
      className: "nsoff"
    }, "\uD83E\uDD94 Bless\xE9 par le Porc-\xC9pic : pas de 2\xE8me victime cette nuit.");
    const aWolfDied = players.some(p => !p.alive && isRealWolf(p));
    if (aWolfDied) return React.createElement("div", {
      style: {
        padding: '10px',
        borderRadius: '16px',
        background: 'rgba(var(--ink-rgb),.08)',
        border: '1px dashed rgba(var(--ink-rgb),.28)',
        textAlign: 'center',
        fontFamily: "inherit",
        fontSize: '13px',
        color: 'rgba(var(--ink-rgb),.47)',
        letterSpacing: '.08em'
      }
    }, "\uD83D\uDC79 Pouvoir perdu \u2014 un loup est mort");
    return React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "2\xE8me victime (optionnel)"), React.createElement(ChipSelect, {
      className: "nssel",
      value: na.gmgVictim || '',
      onChange: e => setNA({
        gmgVictim: parseInt(e.target.value) || null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Ne pas utiliser \u2014"), players.filter(p => p.alive && !isWolf(p) && p.id !== na.wolfVictim).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name, " (", roleName(p.role, variants) || '?', ")"))), na.gmgVictim && React.createElement("div", {
      className: "nscfm r"
    }, "\uD83D\uDC79 ", players.find(p => p.id === na.gmgVictim)?.name, " sera aussi tu\xE9"), trapOn(na.gmgVictim) && React.createElement("div", {
      className: "nscfm a"
    }, "\uD83E\uDEA4 Maison pi\xE9g\xE9e ! Le Grand M\xE9chant Loup tombera dans le pi\xE8ge"));
  })()), role === 'LOUP_BLANC' && !isFirstNight && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, !lbActif ? React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '12px',
      background: 'rgba(var(--ink-rgb),.08)',
      borderRadius: '16px',
      border: '1px solid rgba(var(--ink-rgb),.17)'
    }
  }, React.createElement("div", {
    style: {
      fontSize: '32px',
      marginBottom: '6px'
    }
  }, "\uD83D\uDE34"), React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      color: 'rgba(var(--ink-rgb),.50)',
      letterSpacing: '.1em'
    }
  }, roleName('LOUP_BLANC', variants), " ne se r\xE9veille pas cette nuit")) : React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '8px',
      background: 'rgba(255,107,129,.07)',
      borderRadius: '16px',
      border: '1px solid rgba(255,107,129,.18)'
    }
  }, React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '13px',
      color: 'var(--blood)',
      letterSpacing: '.1em',
      marginBottom: '4px'
    }
  }, "NUIT ACTIVE \u2014 peut tuer")), React.createElement("div", {
    className: "nslbl"
  }, "Tuer un joueur (optionnel)"), React.createElement(ChipSelect, {
    className: "nssel",
    value: na.loupBlancTarget || '',
    onChange: e => setNA({
      loupBlancTarget: parseInt(e.target.value) || null
    })
  }, React.createElement("option", {
    value: ""
  }, "\u2014 Ne pas tuer \u2014"), players.filter(p => p.alive && p.role !== 'LOUP_BLANC').map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name, " (", roleName(p.role, variants) || '?', ")"))), na.loupBlancTarget && React.createElement("div", {
    className: "nscfm r"
  }, "\uD83D\uDDE1\uFE0F ", players.find(p => p.id === na.loupBlancTarget)?.name), hasVar('LOUP_BLANC', variants) && (() => {
    const a = actor(players, 'LOUP_BLANC');
    return a && React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)'
      }
    }, "\uD83C\uDF05 ", a.name, " : ", a.aurLifeUsed ? 'plus qu\'une vie' : 'deux vies contre les Loups');
  })(), trapOn(na.loupBlancTarget) && na.wolfVictim !== na.loupBlancTarget && na.gmgVictim !== na.loupBlancTarget && React.createElement("div", {
    className: "nscfm a"
  }, "\uD83E\uDEA4 Maison pi\xE9g\xE9e ! Le ", roleName('LOUP_BLANC', variants), " tombera dans le pi\xE8ge"))), role === 'LOUP' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }
  }, React.createElement("div", null, !(isFirstNight && packMax > 0) && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Loups dans la partie"), getAssigned('LOUP').length > 0 ? React.createElement("div", {
    className: "nstags",
    style: {
      marginTop: '6px'
    }
  }, getAssigned('LOUP').map(p => React.createElement("span", {
    key: p.id,
    className: `nstag ${p.role === 'LOUP_VEGAN' ? 'pk' : 'wf'}`,
    style: p.role === 'LOUP_VEGAN' ? {
      borderColor: 'rgba(94,234,169,.55)',
      background: 'rgba(94,234,169,.12)',
      color: '#a8f3d1'
    } : null
  }, ROLES[p.role]?.emoji, " ", p.name, p.role === 'LOUP_VEGAN' ? ' (vegan)' : ''))) : React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.50)',
      textAlign: 'center',
      marginTop: '6px'
    }
  }, "Aucun loup assign\xE9")), isFirstNight && packMax > 0 && (() => {
    const pk = players.filter(p => packRoles().includes(p.role));
    if (pk.length >= packMax && editRole !== 'PACK') return React.createElement("div", null, React.createElement("div", {
      className: "nslbl",
      style: {
        marginBottom: '6px'
      }
    }, "\uD83D\uDC3A La meute"), React.createElement("div", {
      className: "nspicked"
    }, React.createElement("span", null, "\u2713 ", pk.map(p => p.name).join(', ')), React.createElement("button", {
      type: "button",
      onClick: () => setEditRole('PACK')
    }, "Changer")));
    return React.createElement("div", null, React.createElement("div", {
      className: "nslbl",
      style: {
        marginBottom: '6px'
      }
    }, "\uD83D\uDC3A Qui se r\xE9veille avec la meute ?"), React.createElement(MultiPick, {
      options: players.filter(p => p.alive).map(p => ({
        id: p.id,
        label: p.name,
        sub: p.role && !packRoles().includes(p.role) ? roleName(p.role, variants) : p.role && p.role !== 'LOUP' ? roleName(p.role, variants) : null,
        disabled: !!p.role && !packRoles().includes(p.role)
      })),
      selected: players.filter(p => packRoles().includes(p.role)).map(p => p.id),
      max: packMax,
      onToggle: togglePack
    }));
  })()), isFirstNight && (() => {
    const x = players.filter(p => p.alive && isWolf(p) && !packRoles().includes(p.role));
    return x.length > 0 && React.createElement("div", {
      className: "nscfm a"
    }, "\uD83D\uDC15 Se r\xE9veille aussi avec la meute : ", x.map(p => `${p.name} (${roleName(p.role, variants)})`).join(', '));
  })(), React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("div", null, React.createElement("div", {
    className: "nslbl"
  }, "\uD83E\uDE78 Qui les loups d\xE9vorent ?"), wolvesHurt ? React.createElement("div", {
    className: "nsblock",
    style: {
      marginTop: '6px'
    }
  }, React.createElement("div", {
    style: {
      fontSize: '30px'
    }
  }, "\uD83E\uDD94"), React.createElement("div", {
    className: "nsblock-t"
  }, "LES LOUPS SONT BLESS\xC9S"), React.createElement("div", {
    className: "nsblock-s"
  }, "Les piquants du Porc-\xC9pic les ont bless\xE9s : ils ne tuent personne cette nuit. R\xE9veillez-les quand m\xEAme, puis rendormez-les.")) : (() => {
    const veg = players.find(p => p.role === 'LOUP_VEGAN' && p.alive);
    const hunt = !!veg && !veg.vegHuntUsed;
    return React.createElement(React.Fragment, null, players.some(p => p.role === 'LOUP_VEGAN') && React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)',
        margin: '4px 0 2px'
      }
    }, "\uD83E\uDD6C D\xE9vorer l'un des leurs (pour d\xE9masquer le Loup Vegan) : ", hunt ? 'possible une fois' : 'déjà utilisé'), React.createElement(ChipSelect, {
      className: "nssel",
      style: {
        marginTop: '6px'
      },
      value: na.wolfVictim || '',
      onChange: e => setNA({
        wolfVictim: parseInt(e.target.value) || null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Choisir une victime \u2014"), players.filter(p => p.alive && (!isWolf(p) || hunt)).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name, hunt && isWolf(p) ? ' (un des leurs)' : ''))));
  })(), na.wolfVictim && React.createElement("div", {
    className: "nscfm r"
  }, "\uD83E\uDE78 ", players.find(p => p.id === na.wolfVictim)?.name), React.createElement(TrapHint, {
    id: na.wolfVictim
  }))), role === 'PETITE_FILLE' && isFirstNight && hasVar('PETITE_FILLE', variants) && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("div", {
    className: "nslbl"
  }, "\uD83E\uDDF8 \xC0 qui Annabelle donne-t-elle la poup\xE9e ?"), React.createElement(ChipSelect, {
    value: na.dollTo || '',
    onChange: e => setNA({
      dollTo: parseInt(e.target.value) || null
    })
  }, React.createElement("option", {
    value: ""
  }, "\u2014"), players.filter(p => p.alive && p.id !== cur[0]?.id).map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name))), na.dollTo && React.createElement("div", {
    className: "nscfm a"
  }, "\uD83E\uDDF8 ", players.find(p => p.id === na.dollTo)?.name, " re\xE7oit la poup\xE9e \u2014 touchez-lui l'\xE9paule")), role === 'POUPEE' && (() => {
    const holder = players.find(p => p.doll && p.alive);
    const ann = players.find(p => p.role === 'PETITE_FILLE');
    if (!holder) return React.createElement("div", {
      className: "nsoff"
    }, "Personne n'a la poup\xE9e.");
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, React.createElement("div", {
      className: "nscfm a"
    }, "\uD83E\uDDF8 Porteur actuel : ", holder.name), React.createElement("div", {
      className: "nslbl"
    }, "\xC0 qui donne-t-il la poup\xE9e ?"), React.createElement(ChipSelect, {
      value: na.dollTo || '',
      onChange: e => setNA({
        dollTo: parseInt(e.target.value) || null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014"), players.filter(p => p.alive && p.id !== holder.id).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name, p.id === ann?.id ? ' (Annabelle)' : ''))), na.dollTo && React.createElement("div", {
      className: "nscfm g"
    }, "\uD83E\uDDF8 ", players.find(p => p.id === na.dollTo)?.name, " re\xE7oit la poup\xE9e \u2014 touchez-lui l'\xE9paule"));
  })(), role === 'NOCTAMBULE' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui est le Noctambule ?"), rolePicker('NOCTAMBULE'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && cur[0] && React.createElement("div", {
    className: "nscfm g"
  }, "\uD83C\uDF19 ", cur[0].name), React.createElement("div", {
    className: "nslbl"
  }, "Chez qui dort-il cette nuit ?"), React.createElement(ChipSelect, {
    value: na.noctTarget || '',
    onChange: e => setNA({
      noctTarget: parseInt(e.target.value) || null
    })
  }, React.createElement("option", {
    value: ""
  }, "\u2014"), players.filter(p => p.alive && p.id !== cur[0]?.id).map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name, p.role ? ` (${roleName(p.role, variants)})` : ''))), na.noctTarget && React.createElement("div", {
    className: "nscfm a"
  }, "\uD83C\uDF19 Montrez le Noctambule \xE0 ", players.find(p => p.id === na.noctTarget)?.name, " : il perd ses pouvoirs cette nuit")), role === 'LOUP_VEGAN' && (() => {
    const vegan = cur[0];
    const alive = players.filter(p => p.alive);
    let hint = null;
    if (na.vegLick) {
      const i = alive.findIndex(p => p.id === na.vegLick),
        n = alive.length;
      let left = null,
        right = null;
      for (let k = 1; k < n && !left; k++) {
        const q = alive[(i + k) % n];
        if (isRealWolf(q)) left = {
          p: q,
          d: k
        };
      }
      for (let k = 1; k < n && !right; k++) {
        const q = alive[(i - k + n) % n];
        if (isRealWolf(q)) right = {
          p: q,
          d: k
        };
      }
      if (!left && !right) hint = {
        t: 'Aucun loup vivant : pas d\'indication'
      };else if (left && right && left.d === right.d && left.p.id !== right.p.id) hint = {
        t: `Égalité : ${left.p.name} à gauche et ${right.p.name} à droite (${left.d} place${left.d > 1 ? 's' : ''})`,
        side: 'les deux mains'
      };else if (!right || left && left.d <= right.d) hint = {
        side: 'GAUCHE',
        t: `Loup le plus proche : ${left.p.name}, ${left.d} place${left.d > 1 ? 's' : ''} sur sa gauche`
      };else hint = {
        side: 'DROITE',
        t: `Loup le plus proche : ${right.p.name}, ${right.d} place${right.d > 1 ? 's' : ''} sur sa droite`
      };
    }
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui est le Loup Vegan ?"), rolePicker('LOUP_VEGAN'), React.createElement("div", {
      className: "nsdiv"
    })), !isFirstNight && vegan && React.createElement("div", {
      className: "nscfm g"
    }, "\uD83E\uDD6C ", vegan.name), React.createElement("div", {
      className: "nslbl"
    }, "Qui l\xE8che-t-il ?"), React.createElement(ChipSelect, {
      value: na.vegLick || '',
      onChange: e => setNA({
        vegLick: parseInt(e.target.value) || null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014"), players.filter(p => p.alive && p.id !== vegan?.id).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name))), hint && React.createElement("div", {
      className: "vtbox",
      style: {
        background: 'rgba(94,234,169,.1)',
        borderColor: 'rgba(94,234,169,.45)'
      }
    }, React.createElement("div", {
      className: "vtlbl",
      style: {
        color: 'var(--green)'
      }
    }, "Touchez la main de ", players.find(p => p.id === na.vegLick)?.name), hint.side && React.createElement("div", {
      className: "vtnm",
      style: {
        color: '#a8f3d1'
      }
    }, hint.side === 'les deux mains' ? 'Les deux mains' : `Main ${hint.side}`), React.createElement("div", {
      style: {
        fontSize: '14px',
        color: 'var(--muted)',
        marginTop: '4px'
      }
    }, hint.t)));
  })(), role === 'SORCIERE' && sv === 'ALCHIMISTE' && (() => {
    const sorc = actor(players, 'SORCIERE');
    const past = sorc?.alchUsed || [];
    const tonight = ALCH_POTIONS.filter(x => na[x.f]);
    const left = Math.max(0, 2 - past.length - tonight.length);
    const victims = [...new Set([na.wolfVictim, na.gmgVictim].filter(Boolean))];
    const optsFor = x => x.k === 'VIE' ? players.filter(p => victims.includes(p.id)) : players.filter(p => p.alive && p.id !== sorc?.id);
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui est l'Alchimiste ?"), rolePicker('SORCIERE'), React.createElement("div", {
      className: "nsdiv"
    })), React.createElement("div", {
      className: "nscfm r"
    }, "\uD83E\uDE78 Victime", victims.length > 1 ? 's' : '', " des loups : ", victims.length ? victims.map(id => players.find(p => p.id === id)?.name).join(' et ') : 'aucune'), React.createElement("div", {
      className: "nscfm a"
    }, "\u2697\uFE0F ", !isFirstNight && sorc ? `${sorc.name} · ` : '', "Potions encore \xE0 boire : ", left, " / 2", past.length ? ` · déjà bu : ${past.map(alchLabel).join(', ')}` : ''), React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '6px'
      }
    }, ALCH_POTIONS.map(x => {
      const usedBefore = past.includes(x.k),
        chosen = !!na[x.f],
        lost = !usedBefore && !chosen && left === 0,
        open = editRole === 'ALCH_' + x.k;
      const sub = usedBefore ? 'déjà bue' : lost ? 'perdue' : chosen ? players.find(p => p.id === na[x.f])?.name : x.k === 'VIE' && !victims.length ? 'aucune victime' : 'non utilisée';
      return React.createElement("button", {
        key: x.k,
        type: "button",
        "data-potion": x.k,
        disabled: usedBefore || lost,
        className: `nsopt${chosen ? ' on g' : open ? ' on a' : ''}`,
        style: {
          minHeight: '50px',
          padding: '6px 8px',
          opacity: usedBefore || lost ? .4 : 1
        },
        onClick: () => setEditRole(open ? null : 'ALCH_' + x.k)
      }, x.e, " ", x.l, React.createElement("div", {
        style: {
          fontSize: '12.5px',
          fontWeight: 500,
          opacity: .85
        }
      }, sub));
    })), !past.includes('VIE') && (left > 0 || na.alchLife) && victims.map(id => uselessWarn(id)).filter(Boolean), ALCH_POTIONS.map(x => {
      const usedBefore = past.includes(x.k),
        chosen = !!na[x.f];
      const lost = !usedBefore && !chosen && left === 0;
      const open = editRole === 'ALCH_' + x.k;
      if (usedBefore || lost || !open && (!chosen || String(editRole).startsWith('ALCH_'))) return null;
      const opts = optsFor(x);
      return React.createElement("div", {
        key: x.k
      }, open && React.createElement(React.Fragment, null, React.createElement("div", {
        className: "nslbl"
      }, x.e, " Potion de ", x.l, x.k === 'VIE' ? ' (sauve une victime des loups)' : x.k === 'MORT' ? ' (tue un joueur)' : x.k === 'SOMMEIL' ? ' (ne vote pas demain)' : ' (découvre un rôle)'), x.k === 'VIE' && !opts.length ? React.createElement("div", {
        style: {
          fontSize: '14px',
          opacity: .55,
          marginTop: '4px'
        }
      }, "Aucune victime \xE0 sauver") : React.createElement(ChipSelect, {
        className: "nssel",
        style: {
          marginTop: '6px'
        },
        value: na[x.f] || '',
        onChange: e => {
          const v = parseInt(e.target.value) || null;
          setNA({
            [x.f]: v
          });
          if (v) setEditRole(null);
        }
      }, React.createElement("option", {
        value: ""
      }, "\u2014 Ne pas boire \u2014"), opts.map(p => React.createElement("option", {
        key: p.id,
        value: p.id
      }, p.name)))), x.k === 'VERITE' && na.alchTruth && React.createElement("div", {
        className: "vtbox",
        style: {
          marginTop: '6px'
        }
      }, React.createElement("div", {
        className: "vtlbl"
      }, "Montrez-lui la carte"), React.createElement("div", {
        className: "vtnm"
      }, roleEmoji(players.find(p => p.id === na.alchTruth)?.role, variants), " ", roleName(players.find(p => p.id === na.alchTruth)?.role, variants) || 'Rôle inconnu')), x.k === 'MORT' && na.alchDeath && React.createElement("div", {
        className: "nscfm r"
      }, "\u2620\uFE0F ", players.find(p => p.id === na.alchDeath)?.name, " meurt cette nuit"), x.k === 'SOMMEIL' && na.alchSleep && React.createElement("div", {
        className: "nscfm a"
      }, "\uD83D\uDCA4 ", players.find(p => p.id === na.alchSleep)?.name, " ne votera pas demain"), x.k === 'VIE' && na.alchLife && !lifeUseless(players, na, na.alchLife) && React.createElement("div", {
        className: "nscfm g"
      }, "\uD83D\uDC9A ", players.find(p => p.id === na.alchLife)?.name, " est sauv\xE9"));
    }), left === 0 && past.length < 2 && React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)'
      }
    }, "2 potions choisies : les autres seront perdues."));
  })(), role === 'SORCIERE' && sv && sv !== 'ALCHIMISTE' && (() => {
    const sorc = actor(players, 'SORCIERE');
    const left = Math.max(0, 2 - (sorc?.potionsUsed || 0));
    const victims = [...new Set([na.wolfVictim, na.gmgVictim].filter(Boolean))];
    const heals = na.healTargets || [],
      pois = na.poisonTargets || [];
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui est ", sv === 'EMPOISONNEUSE' ? "l'Empoisonneuse" : 'la Guérisseuse', " ?"), rolePicker('SORCIERE'), React.createElement("div", {
      className: "nsdiv"
    })), React.createElement("div", {
      className: "nscfm a"
    }, sv === 'EMPOISONNEUSE' ? '☠️' : '💚', " Potions restantes : ", left, " / 2"), left === 0 && React.createElement("div", {
      className: "nsoff"
    }, "Toutes les potions ont \xE9t\xE9 utilis\xE9es."), sv === 'EMPOISONNEUSE' && left > 0 && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "\u2620\uFE0F Qui empoisonne-t-elle ? (optionnel)"), React.createElement(MultiPick, {
      options: players.filter(p => p.alive && p.id !== sorc?.id).map(p => ({
        id: p.id,
        label: p.name
      })),
      selected: pois.filter(Boolean),
      max: left,
      onToggle: id => setNA({
        poisonTargets: toggleIn(pois, id, left)
      })
    }), pois.filter(Boolean).length > 0 && React.createElement("div", {
      className: "nscfm r"
    }, "\u2620\uFE0F ", pois.filter(Boolean).map(id => players.find(p => p.id === id)?.name).join(' et '), " ", pois.filter(Boolean).length > 1 ? 'meurent' : 'meurt', " cette nuit")), sv === 'GUERISSEUSE' && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "vtbox"
    }, React.createElement("div", {
      className: "vtlbl"
    }, "Victime", victims.length > 1 ? 's' : '', " des loups cette nuit"), React.createElement("div", {
      className: "vtnm"
    }, victims.length ? victims.map(id => players.find(p => p.id === id)?.name).join(' et ') : React.createElement("span", {
      style: {
        opacity: .5,
        fontSize: '15px'
      }
    }, "Aucune victime"))), left > 0 && victims.map(id => uselessWarn(id)).filter(Boolean), left > 0 && victims.map(id => {
      const on = heals.includes(id),
        full = !on && heals.length >= left;
      return React.createElement("button", {
        key: id,
        className: `ptog ${on ? 'on' : 'off'}`,
        disabled: full,
        style: full ? {
          opacity: .4
        } : null,
        onClick: () => setNA({
          healTargets: on ? heals.filter(x => x !== id) : [...heals, id]
        })
      }, on ? lifeUseless(players, na, id) ? `💚 Potion utilisée sur ${players.find(p => p.id === id)?.name} — perdue pour rien` : `💚 ${players.find(p => p.id === id)?.name} est sauvé` : `Sauver ${players.find(p => p.id === id)?.name}`);
    })));
  })(), role === 'CUPIDON' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui est Cupidon ?"), rolePicker('CUPIDON'), React.createElement("div", {
    className: "nsdiv"
  }), React.createElement("div", {
    className: "nslbl"
  }, "D\xE9signe les 2 amoureux"), React.createElement(MultiPick, {
    options: players.filter(p => p.alive).map(p => ({
      id: p.id,
      label: p.name
    })),
    selected: players.filter(p => p.lover).map(p => p.id),
    max: 2,
    onToggle: id => setPlayers(prev => {
      const L = prev.filter(p => p.lover).map(p => p.id);
      const n = L.includes(id) ? L.filter(x => x !== id) : L.length < 2 ? [...L, id] : L;
      return prev.map(p => ({
        ...p,
        lover: n.includes(p.id),
        loverId: n.length === 2 && n.includes(p.id) ? n.find(x => x !== p.id) : null
      }));
    })
  }), players.filter(p => p.lover).length === 2 && React.createElement("div", {
    className: "nscfm a"
  }, "\uD83D\uDC98 ", players.filter(p => p.lover).map(p => p.name).join(' & '))), role === 'SORCIERE' && !sv && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui est la Sorci\xE8re ?"), rolePicker('SORCIERE'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && actor(players, 'SORCIERE') && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, "\uD83E\uDDEA ", actor(players, 'SORCIERE').name), React.createElement("div", {
    className: "vtbox"
  }, React.createElement("div", {
    className: "vtlbl"
  }, "Victime des loups cette nuit"), React.createElement("div", {
    className: "vtnm"
  }, na.wolfVictim ? players.find(p => p.id === na.wolfVictim)?.name : React.createElement("span", {
    style: {
      opacity: .38,
      fontFamily: "inherit",
      fontStyle: 'normal',
      fontSize: '15px'
    }
  }, "Aucune victime"))), (() => {
    const sorc = actor(players, 'SORCIERE');
    const alreadyUsed = sorc?.potionLifeUsed;
    if (alreadyUsed) return React.createElement("div", {
      style: {
        padding: '8px 12px',
        borderRadius: '14px',
        background: 'rgba(var(--ink-rgb),.11)',
        border: '1px dashed rgba(var(--ink-rgb),.28)',
        textAlign: 'center',
        fontFamily: "inherit",
        fontSize: '13px',
        color: 'rgba(var(--ink-rgb),.47)',
        letterSpacing: '.08em'
      }
    }, "\uD83E\uDDEA Potion de vie \u2014 d\xE9j\xE0 utilis\xE9e");
    if (!na.wolfVictim) return null;
    return React.createElement(React.Fragment, null, uselessWarn(na.wolfVictim), React.createElement("button", {
      className: `ptog ${na.potionLifeUsed ? 'on' : 'off'}`,
      onClick: () => setNA({
        potionLifeUsed: !na.potionLifeUsed
      })
    }, na.potionLifeUsed ? lifeUseless(players, na, na.wolfVictim) ? '🧪 Potion de vie utilisée — perdue pour rien' : '🧪 Potion de vie utilisée — joueur sauvé' : 'Utiliser la potion de vie'));
  })(), React.createElement("div", null, React.createElement("div", {
    className: "nslbl"
  }, "\u2620\uFE0F Potion de mort"), (() => {
    const sorc = actor(players, 'SORCIERE');
    if (sorc?.potionDeathUsed) return React.createElement("div", {
      style: {
        padding: '8px 12px',
        borderRadius: '14px',
        background: 'rgba(var(--ink-rgb),.11)',
        border: '1px dashed rgba(var(--ink-rgb),.28)',
        textAlign: 'center',
        fontFamily: "inherit",
        fontSize: '13px',
        color: 'rgba(var(--ink-rgb),.47)',
        letterSpacing: '.08em',
        marginTop: '6px'
      }
    }, "\u2620\uFE0F Potion de mort \u2014 d\xE9j\xE0 utilis\xE9e");
    if (editRole !== 'MORT') return na.potionDeathTarget ? React.createElement("div", {
      className: "nspicked bad",
      style: {
        marginTop: '6px'
      }
    }, React.createElement("span", null, "\u2620\uFE0F ", players.find(p => p.id === na.potionDeathTarget)?.name, " meurt cette nuit"), React.createElement("button", {
      type: "button",
      onClick: () => setEditRole('MORT')
    }, "Changer")) : React.createElement("button", {
      type: "button",
      className: "ptog off",
      "data-potion": "MORT",
      style: {
        marginTop: '6px'
      },
      onClick: () => setEditRole('MORT')
    }, "Utiliser la potion de mort");
    return React.createElement(React.Fragment, null, React.createElement(ChipSelect, {
      className: "nssel",
      style: {
        marginTop: '6px'
      },
      value: na.potionDeathTarget || '',
      onChange: e => {
        const v = parseInt(e.target.value) || null;
        setNA({
          potionDeathTarget: v
        });
        setEditRole(null);
      }
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Ne pas utiliser \u2014"), players.filter(p => p.alive).map(p => React.createElement("option", {
      key: p.id,
      value: p.id
    }, p.name))));
  })())), role === 'SALVATORE' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui est ", avoc ? "l'Avocat" : 'le Salvateur', " ?"), rolePicker('SALVATORE'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && actor(players, 'SALVATORE') && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, avoc ? '💼' : '🛡️', " ", actor(players, 'SALVATORE').name), React.createElement("div", {
    className: "nslbl"
  }, avoc ? 'Qui défend-il pour le vote de demain ?' : 'Qui protège-t-il cette nuit ?'), lastSalvateurTarget && React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.62)',
      marginBottom: '2px'
    }
  }, "\u26D4 ", players.find(p => p.id === lastSalvateurTarget)?.name || '?', " ne peut pas \xEAtre ", avoc ? 'défendu' : 'protégé', " deux nuits de suite"), React.createElement(ChipSelect, {
    className: "nssel",
    value: na.salvateurTarget || '',
    onChange: e => setNA({
      salvateurTarget: parseInt(e.target.value) || null
    })
  }, React.createElement("option", {
    value: ""
  }, "\u2014 Choisir un joueur \u2014"), players.filter(p => p.alive).map(p => React.createElement("option", {
    key: p.id,
    value: p.id,
    disabled: p.id === lastSalvateurTarget,
    style: {
      color: p.id === lastSalvateurTarget ? 'rgba(255,107,129,.45)' : 'inherit'
    }
  }, p.name, p.id === lastSalvateurTarget ? ' (impossible ce tour-ci)' : ''))), na.salvateurTarget && na.salvateurTarget !== lastSalvateurTarget && React.createElement("div", {
    className: "nscfm g"
  }, avoc ? '💼' : '🛡️', " ", players.find(p => p.id === na.salvateurTarget)?.name, avoc ? ' ne pourra pas être éliminé au vote demain' : ''), na.salvateurTarget && na.salvateurTarget === lastSalvateurTarget && React.createElement("div", {
    className: "nscfm r"
  }, "\u26D4 Impossible \u2014 m\xEAme joueur que le tour pr\xE9c\xE9dent !")), role === 'TRAPPEUR' && (() => {
    const tp = actor(players, 'TRAPPEUR');
    const off = tp && isPowerless(tp, na);
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui est le Trappeur ?"), rolePicker('TRAPPEUR'), React.createElement("div", {
      className: "nsdiv"
    })), !isFirstNight && tp && React.createElement("div", {
      className: "nscfm g",
      style: {
        marginBottom: '4px'
      }
    }, "\uD83E\uDEA4 ", tp.name), off ? React.createElement("div", {
      className: "nsoff"
    }, "\u26D4 Le Trappeur est priv\xE9 de pouvoir cette nuit : il ne pose pas de pi\xE8ge.") : React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Devant quelle maison pose-t-il son pi\xE8ge ?"), tp?.lastTrap && React.createElement("div", {
      style: {
        fontSize: '14px',
        color: 'rgba(var(--ink-rgb),.62)',
        marginBottom: '2px'
      }
    }, "\u26D4 Pas devant ", players.find(p => p.id === tp.lastTrap)?.name || '?', " (d\xE9j\xE0 la nuit derni\xE8re)"), React.createElement(ChipSelect, {
      className: "nssel",
      value: na.trapTarget || '',
      onChange: e => setNA({
        trapTarget: parseInt(e.target.value) || null,
        trapWolf: null
      })
    }, React.createElement("option", {
      value: ""
    }, "\u2014 Choisir une maison \u2014"), players.filter(p => p.alive).map(p => React.createElement("option", {
      key: p.id,
      value: p.id,
      disabled: p.id === tp?.lastTrap
    }, p.name, p.id === tp?.id ? ' (sa propre maison)' : ''))), na.trapTarget && React.createElement("div", {
      className: "nscfm a"
    }, "\uD83E\uDEA4 Pi\xE8ge devant la maison de ", players.find(p => p.id === na.trapTarget)?.name), React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)'
      }
    }, "Si les Loups attaquent cette maison, la victime survit et le loup assis le plus pr\xE8s d'elle meurt. Le pi\xE8ge ne sert qu'une fois.")));
  })(), role === 'CORBEAU' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui est le Corbeau ?"), rolePicker('CORBEAU'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && actor(players, 'CORBEAU') && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, "\uD83E\uDD85 ", actor(players, 'CORBEAU').name), React.createElement("div", {
    className: "nslbl"
  }, hasVar('CORBEAU', variants) ? 'Qui ne pourra pas voter demain ?' : 'Curseur +2 votes sur qui ?'), React.createElement(ChipSelect, {
    className: "nssel",
    value: na.corbeauTarget || '',
    onChange: e => setNA({
      corbeauTarget: parseInt(e.target.value) || null
    })
  }, React.createElement("option", {
    value: ""
  }, "\u2014 Choisir un joueur \u2014"), players.filter(p => p.alive).map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name))), na.corbeauTarget && React.createElement("div", {
    className: "nscfm a"
  }, hasVar('CORBEAU', variants) ? `✉️ ${players.find(p => p.id === na.corbeauTarget)?.name} ne votera pas demain` : `🦅 ${players.find(p => p.id === na.corbeauTarget)?.name} +2 votes`)), role === 'VOYANTE' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui est la Voyante ?"), rolePicker('VOYANTE'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && actor(players, 'VOYANTE') && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, "\uD83D\uDD2E ", actor(players, 'VOYANTE').name), React.createElement("div", {
    className: "nslbl"
  }, "Qui espionne-t-elle ?"), React.createElement(ChipSelect, {
    className: "nssel",
    value: na.voyanteTarget || '',
    onChange: e => setNA({
      voyanteTarget: parseInt(e.target.value) || null
    })
  }, React.createElement("option", {
    value: ""
  }, "\u2014 Choisir un joueur \u2014"), players.filter(p => p.alive).map(p => React.createElement("option", {
    key: p.id,
    value: p.id
  }, p.name))), na.voyanteTarget && (() => {
    const t = players.find(p => p.id === na.voyanteTarget),
      wolf = t && isWolf(t);
    if (isAurore(t)) return React.createElement("div", {
      style: {
        borderRadius: '16px',
        padding: '10px',
        textAlign: 'center',
        background: 'rgba(94,234,169,.08)',
        border: '1px solid rgba(94,234,169,.22)'
      }
    }, React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'rgba(var(--ink-rgb),.47)',
        marginBottom: '4px'
      }
    }, "visible meneur uniquement"), React.createElement("div", {
      style: {
        fontSize: '15px',
        color: 'var(--green)',
        fontWeight: '700'
      }
    }, "\uD83C\uDF05 Loup de l'Aurore \u2014 ind\xE9tectable"), React.createElement("div", {
      style: {
        fontSize: '13px',
        color: 'var(--muted)',
        marginTop: '4px'
      }
    }, "Montrez-lui une carte Simple Villageois."));
    return React.createElement("div", {
      style: {
        borderRadius: '16px',
        padding: '10px',
        textAlign: 'center',
        background: wolf ? 'rgba(255,107,129,.11)' : 'rgba(94,234,169,.08)',
        border: `1px solid ${wolf ? 'rgba(255,107,129,.29)' : 'rgba(94,234,169,.22)'}`
      }
    }, React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '13px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.47)',
        marginBottom: '4px'
      }
    }, "visible meneur uniquement"), React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '15px',
        color: wolf ? 'var(--blood)' : 'var(--green)',
        fontWeight: '700'
      }
    }, roleEmoji(t?.role, variants), " ", roleName(t?.role, variants) || 'Rôle pas encore attribué', " \u2014 ", wolf ? '🐺 LOUP' : '✅ VILLAGE'));
  })()), role === 'TROIS_FRERES' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui sont les ", maxFor('TROIS_FRERES'), " fr\xE8res ?"), rolePicker('TROIS_FRERES')), role === 'DEUX_SOEURS' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, React.createElement("div", {
    className: "nslbl"
  }, "Qui sont les ", maxFor('DEUX_SOEURS'), " s\u0153urs ?"), rolePicker('DEUX_SOEURS')), role === 'LEURRE_INFECT' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      alignItems: 'center'
    }
  }, React.createElement("p", {
    style: {
      fontFamily: "inherit",
      fontSize: '15px',
      fontStyle: 'normal',
      color: 'rgba(var(--ink-rgb),.75)',
      textAlign: 'center',
      lineHeight: 1.6
    }
  }, "R\xE9veil infect\xE9 : Si une personne a \xE9t\xE9 infect\xE9e, lui faire comprendre qu'elle a \xE9t\xE9 transform\xE9e."), (() => {
    const failed = na.infectTransform && infectBlock(players, na);
    const currentInfectId = na.infectTransform && na.wolfVictim && !failed ? na.wolfVictim : null;
    const currentInfect = currentInfectId ? players.find(p => p.id === currentInfectId) : null;
    if (failed) return React.createElement("div", {
      className: "nsblock"
    }, React.createElement("div", {
      className: "nsblock-t"
    }, "Personne n'est transform\xE9 cette nuit"), React.createElement("div", {
      className: "nsblock-s"
    }, players.find(p => p.id === na.wolfVictim)?.name, " n'est pas infect\xE9 : ", failed, ". Ne r\xE9veillez personne (faites juste une pause pour ne rien trahir)."));
    if (!currentInfect) return React.createElement("div", {
      style: {
        padding: '12px 20px',
        borderRadius: '16px',
        background: 'rgba(var(--ink-rgb),.07)',
        border: '1px dashed rgba(var(--ink-rgb),.28)',
        textAlign: 'center',
        width: '100%'
      }
    }, React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '15px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.50)'
      }
    }, "Personne n'a \xE9t\xE9 infect\xE9 ce tour-ci"));
    return React.createElement("div", {
      style: {
        padding: '12px 20px',
        borderRadius: '16px',
        background: 'rgba(255,107,129,.09)',
        border: '2px solid rgba(255,107,129,.32)',
        textAlign: 'center',
        width: '100%'
      }
    }, React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '12px',
        letterSpacing: '.2em',
        color: 'var(--blood)',
        textTransform: 'uppercase',
        marginBottom: '6px'
      }
    }, "\uD83E\uDDA0 Infect\xE9 ce tour"), React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '20px',
        fontWeight: 'bold',
        color: 'var(--ink)'
      }
    }, currentInfect.name), currentInfect.role && React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '14px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.62)',
        marginTop: '3px'
      }
    }, "(", roleName(currentInfect.role, variants), ")"));
  })()), role === 'JOUEUR_FLUTE' && React.createElement("div", {
    style: {
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }
  }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "nslbl"
  }, "Qui joue ce r\xF4le ?"), rolePicker('JOUEUR_FLUTE'), React.createElement("div", {
    className: "nsdiv"
  })), !isFirstNight && cur.length > 0 && React.createElement("div", {
    className: "nscfm g",
    style: {
      marginBottom: '4px'
    }
  }, "\uD83C\uDFB5 ", cur[0].name), players.filter(p => p.enchanted && p.alive).length > 0 && React.createElement("div", {
    style: {
      background: 'rgba(196,181,255,.08)',
      border: '1px solid rgba(196,181,255,.20)',
      borderRadius: '16px',
      padding: '8px 10px'
    }
  }, React.createElement("div", {
    className: "nslbl",
    style: {
      marginBottom: '4px',
      color: 'var(--purple)'
    }
  }, "\uD83C\uDFB5 D\xE9j\xE0 enchant\xE9s"), React.createElement("div", {
    style: {
      fontFamily: "inherit",
      fontSize: '14px',
      color: 'rgba(var(--ink-rgb),.75)'
    }
  }, players.filter(p => p.enchanted && p.alive).map(p => p.name).join(', '))), React.createElement("div", {
    className: "nslbl"
  }, "2 nouveaux joueurs \xE0 enchanter cette nuit"), React.createElement(MultiPick, {
    options: players.filter(p => p.alive && !p.enchanted).map(p => ({
      id: p.id,
      label: p.name,
      sub: p.role ? roleName(p.role, variants) : null
    })),
    selected: na.newEnchanted.filter(Boolean),
    max: 2,
    onToggle: id => setNA({
      newEnchanted: toggleIn(na.newEnchanted, id, 2, 2)
    })
  }), na.newEnchanted.filter(Boolean).length > 0 && React.createElement("div", {
    className: "nscfm a"
  }, "\uD83C\uDFB5 ", na.newEnchanted.filter(Boolean).map(id => players.find(p => p.id === id)?.name).filter(Boolean).join(' & '), " seront enchant\xE9s"), (() => {
    const camp = new Set(players.filter(p => p.alive && p.role === 'JOUEUR_FLUTE').flatMap(p => [p.id, p.lover ? p.loverId : null]).filter(Boolean));
    const others = players.filter(p => p.alive && !camp.has(p.id));
    const allDone = camp.size > 0 && others.length > 0 && others.every(p => p.enchanted || na.newEnchanted.includes(p.id));
    if (allDone) return React.createElement("div", {
      style: {
        background: 'rgba(196,181,255,.16)',
        border: '2px solid var(--purple)',
        borderRadius: '16px',
        padding: '10px',
        textAlign: 'center',
        fontFamily: "inherit",
        fontSize: '15px',
        color: 'var(--purple)'
      }
    }, "\uD83C\uDFB5 TOUS ENCHANT\xC9S \u2014 VICTOIRE DU JOUEUR DE FL\xDBTE !");
    return null;
  })()), role === 'LOVER' && getAssigned(role).length > 0 && React.createElement("div", {
    className: "nstags"
  }, getAssigned(role).map(p => React.createElement("span", {
    key: p.id,
    className: "nstag pk"
  }, p.name))), role === 'LOVER' && hasVar('CUPIDON', variants) && (() => {
    const lv = getAssigned('LOVER');
    if (lv.length < 2) return React.createElement("div", {
      className: "nsoff"
    }, "Les deux amoureux doivent \xEAtre d\xE9sign\xE9s par Cupidon.");
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }
    }, isFirstNight && React.createElement(React.Fragment, null, React.createElement("div", {
      className: `ltimer${tLeft === 0 ? ' end' : tLeft !== null ? ' run' : ''}`
    }, React.createElement("div", {
      className: "ltimer-n"
    }, tLeft === null ? '30' : tLeft === 0 ? '⏰' : tLeft), React.createElement("div", {
      className: "ltimer-l"
    }, tLeft === null ? 'secondes de gestes, sans bruit' : tLeft === 0 ? 'Temps écoulé — rendormez-vous' : 'secondes restantes'), React.createElement("button", {
      className: "ltimer-b",
      onClick: () => setTLeft(tLeft !== null && tLeft > 0 ? null : 30)
    }, tLeft !== null && tLeft > 0 ? '■ Stop' : tLeft === 0 ? '↺ Relancer' : '▶ Lancer')), React.createElement("div", {
      className: "nsdiv"
    })), React.createElement("div", {
      className: "nslbl"
    }, "Divorce\xA0? (l'un fait une croix avec ses mains)"), React.createElement("div", {
      className: "nschoice"
    }, React.createElement("button", {
      className: `nsopt${!na.divorce ? ' on g' : ''}`,
      onClick: () => setNA({
        divorce: false,
        divorceLoser: null
      })
    }, "\uD83D\uDC98 Pas de divorce"), React.createElement("button", {
      className: `nsopt${na.divorce ? ' on r' : ''}`,
      onClick: () => setNA({
        divorce: true
      })
    }, "\uD83D\uDC94 Divorce")), na.divorce && React.createElement(React.Fragment, null, React.createElement("div", {
      className: "nslbl"
    }, "Qui perd le pierre-feuille-ciseaux\xA0?"), React.createElement("div", {
      className: "nschoice"
    }, lv.map(p => React.createElement("button", {
      key: p.id,
      className: `nsopt${na.divorceLoser === p.id ? ' on r' : ''}`,
      onClick: () => setNA({
        divorceLoser: p.id
      })
    }, p.name))), na.divorceLoser ? React.createElement("div", {
      className: "nscfm r"
    }, "\uD83D\uDC80 ", lv.find(p => p.id === na.divorceLoser)?.name, " meurt cette nuit \u2014 ", lv.find(p => p.id !== na.divorceLoser)?.name, " n'est plus amoureux") : React.createElement("div", {
      className: "nscfm a"
    }, "S\xE9lectionnez le perdant")));
  })(), role === 'CHARMED' && (() => {
    const permanent = players.filter(p => p.enchanted && p.alive);
    const newOnes = (na.newEnchanted || []).filter(id => id && players.find(p => p.id === id)?.alive && !players.find(p => p.id === id)?.enchanted).map(id => players.find(p => p.id === id));
    const allCharmed = [...permanent, ...newOnes];
    if (allCharmed.length === 0) return React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '15px',
        fontStyle: 'normal',
        color: 'rgba(var(--ink-rgb),.50)',
        textAlign: 'center'
      }
    }, "Aucun joueur charm\xE9 pour l'instant");
    return React.createElement("div", {
      style: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }
    }, React.createElement("div", {
      className: "nstags"
    }, permanent.map(p => React.createElement("span", {
      key: p.id,
      className: "nstag pk"
    }, "\uD83C\uDFB5 ", p.name)), newOnes.map(p => React.createElement("span", {
      key: p.id,
      style: {
        padding: '4px 10px',
        borderRadius: '20px',
        fontFamily: "inherit",
        fontSize: '14px',
        border: '1px solid var(--purple)',
        background: 'rgba(196,181,255,.12)',
        color: 'var(--purple)'
      }
    }, "\u2728 ", p.name, " ", React.createElement("span", {
      style: {
        fontSize: '13px',
        opacity: .7
      }
    }, "(cette nuit)")))), React.createElement("div", {
      style: {
        fontFamily: "inherit",
        fontSize: '13px',
        letterSpacing: '.1em',
        color: 'rgba(var(--ink-rgb),.56)',
        textAlign: 'center'
      }
    }, allCharmed.length, " joueur", allCharmed.length > 1 ? 's' : '', " charm\xE9", allCharmed.length > 1 ? 's' : '', " au total"));
  })()))), React.createElement("div", {
    className: "nsnav"
  }, React.createElement("button", {
    className: "nsbtn pv",
    disabled: idx === 0,
    onClick: () => setIdx(idx - 1)
  }, "\u2190 Pr\xE9c."), !isRecap ? React.createElement("button", {
    className: "nsbtn nx",
    onClick: () => setIdx(idx + 1)
  }, "Suivant \u2192") : React.createElement("button", {
    className: "nsbtn fn",
    onClick: onFinish
  }, "\u2713 Appliquer & Terminer")));
}
ReactDOM.render(React.createElement(App, null), document.getElementById('root'));
