// Cosmic Horror list builder data. Edit this file to apply errata.
// Extracted from the Cosmic Horror rulebook (Rules V1.0). Page numbers refer to that book.
window.CH_DATA = {
 "source": "Cosmic Horror rulebook, Rules V1.0 (Spectre Miniatures, 2026)",
 "safeCapacity": 8,
 "assemblies": [
  {
   "id": "fbst",
   "name": "Federal Bureau of Special Threats",
   "short": "F.B.S.T.",
   "page": 103,
   "rules": [
    "Classified Special Threats",
    "Disposition Protocol",
    "Field Autopsy",
    "Black Budget Clearance – Directive: Do Not Use"
   ],
   "categories": [
    {
     "id": "standard-field-equipment",
     "name": "Standard Field Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Notebook and Pencil",
       "cc": 1,
       "page": 112
      },
      {
       "name": "Field First-Aid Satchel",
       "cc": 2,
       "page": 112
      },
      {
       "name": "Fragment Containment Canister",
       "cc": 2,
       "page": 112
      },
      {
       "name": "Quicklime and Lye Satchel",
       "cc": 1,
       "page": 112
      },
      {
       "name": "Cordon Kit",
       "cc": 1,
       "page": 112,
       "type": "Control"
      },
      {
       "name": "Black-Bag Evidence Shroud",
       "cc": 1,
       "page": 112,
       "type": "Concealment"
      },
      {
       "name": "Portable Arc Lamp",
       "cc": 2,
       "page": 112
      },
      {
       "name": "Warrant Seal",
       "cc": 0,
       "page": 112
      }
     ]
    },
    {
     "id": "counter-mythos-items",
     "name": "Counter-Mythos Items",
     "aliases": [
      "Counter Mythos Items"
     ],
     "items": [
      {
       "name": "Resonance Meter – Halsey Pattern",
       "cc": 1,
       "page": 113
      },
      {
       "name": "Chalk of Angles",
       "cc": 1,
       "page": 113
      },
      {
       "name": "Salt-Lime Canister",
       "cc": 2,
       "page": 113,
       "use": "Once per Incident"
      },
      {
       "name": "Specimen Isolation Kit",
       "cc": 1,
       "page": 113
      },
      {
       "name": "Evidence Tag Set",
       "cc": 1,
       "page": 113
      },
      {
       "name": "Incident Camera",
       "cc": 2,
       "page": 113,
       "use": "Once per Incident"
      },
      {
       "name": "Memory Recalibrator",
       "cc": 1,
       "page": 113
      },
      {
       "name": "Bureau Hypno-Cards – Mk II",
       "cc": 1,
       "page": 113,
       "use": "Once per Incident"
      },
      {
       "name": "Portable Dictaphone",
       "cc": 2,
       "page": 113,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "black-budget-items",
     "name": "Black Budget Items",
     "aliases": [
      "Black Budget"
     ],
     "items": [
      {
       "name": "Tillinghast Resonator – Portable Variant",
       "cc": 2,
       "page": 114,
       "use": "Once per Incident"
      },
      {
       "name": "Soapstone Ammunition",
       "cc": 0,
       "page": 114
      },
      {
       "name": "Fragmented Equation Tablet",
       "cc": 1,
       "page": 114,
       "use": "Once per Incident"
      },
      {
       "name": "Sealed Relic 14-A – The Black Equation",
       "cc": 2,
       "page": 114,
       "use": "Once per Incident"
      },
      {
       "name": "Deep Storage Vial – Water Sample 12-A",
       "cc": 1,
       "page": 114,
       "use": "Once per Incident"
      },
      {
       "name": "Restricted Photoplate",
       "cc": 0,
       "page": 115,
       "use": "Once per Incident"
      },
      {
       "name": "Null-Cant Compass – Vane Pattern",
       "cc": 1,
       "page": 115
      },
      {
       "name": "The Black Tape – Magnetic Tape Recordings",
       "cc": 1,
       "page": 115,
       "use": "Once per Incident"
      }
     ]
    }
   ],
   "subjects": [
    {
     "id": "esoteric-auditor",
     "name": "Esoteric Auditor",
     "page": 105,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 5,
      "W": 5,
      "H": 1,
      "CR": 0
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Case Authority",
      "Federal Geometry"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "Directive: Cleanse",
       "Directive: Contain",
       "Directive: Interrogate"
      ]
     },
     "protagonist": true,
     "cats": [
      "standard-field-equipment",
      "counter-mythos-items",
      "black-budget-items"
     ]
    },
    {
     "id": "field-agent-containment-specialist",
     "name": "Field Agent – Containment Specialist",
     "page": 106,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 7,
      "W": 7,
      "H": 1,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Containment Training",
      "Suppression of Witness"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Trench Gun",
       "cc": 2
      },
      {
       "name": "Bolt Action Rifle",
       "cc": 2
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "cats": [
      "standard-field-equipment"
     ]
    },
    {
     "id": "heavy-operative-elimination-specialist",
     "name": "Heavy Operative – Elimination Specialist",
     "page": 107,
     "stats": {
      "M": 5,
      "C": 5,
      "A": 4,
      "W": 7,
      "H": 2,
      "CR": 1
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Eradication Specialist",
      "Heavy Weapons Training"
     ],
     "weapons": [
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "BAR",
       "cc": 3
      },
      {
       "name": "Flamethrower",
       "cc": 3
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "cats": [
      "standard-field-equipment",
      "counter-mythos-items",
      "black-budget-items"
     ]
    },
    {
     "id": "forensic-analyst",
     "name": "Forensic Analyst",
     "page": 108,
     "stats": {
      "M": 4,
      "C": 8,
      "A": 4,
      "W": 5,
      "H": 2,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Evidence Recovery",
      "Shared Analysis"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "cats": [
      "standard-field-equipment",
      "counter-mythos-items"
     ]
    },
    {
     "id": "reality-cartographer",
     "name": "Reality Cartographer",
     "page": 108,
     "stats": {
      "M": 4,
      "C": 8,
      "A": 4,
      "W": 5,
      "H": 3,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Map the Untrue",
      "Changing Geometries"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "cats": [
      "standard-field-equipment",
      "counter-mythos-items"
     ]
    },
    {
     "id": "cognitive-auditor",
     "name": "Cognitive Auditor",
     "page": 109,
     "stats": {
      "M": 4,
      "C": 8,
      "A": 7,
      "W": 5,
      "H": 3,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Red Flag",
      "Compulsory Statement"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "cats": [
      "standard-field-equipment",
      "counter-mythos-items"
     ]
    },
    {
     "id": "clean-up-operative",
     "name": "Clean-Up Operative",
     "page": 110,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 7,
      "W": 4,
      "H": 4,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Terminal Conditioning",
      "Burn the File"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      }
     ],
     "cats": [
      "standard-field-equipment",
      "counter-mythos-items"
     ]
    }
   ]
  },
  {
   "id": "afc",
   "name": "The Arkham Freight Company",
   "short": "Freight Co.",
   "page": 116,
   "rules": [
    "Courier Network",
    "Cargo",
    "Living Cargo",
    "Company Hand-Off",
    "Stash or Recover Cargo",
    "Secured Cargo",
    "Delivery Guaranteed",
    "The Black Market"
   ],
   "categories": [
    {
     "id": "company-equipment",
     "name": "Company Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Field Dressing Tin",
       "cc": 1,
       "page": 127,
       "use": "Once per Incident"
      },
      {
       "name": "Cargo Sling and Oilcloth",
       "cc": 1,
       "page": 127
      },
      {
       "name": "Bolt Cutters and Pry Bar",
       "cc": 2,
       "page": 127,
       "use": "Once per Incident"
      },
      {
       "name": "Ammunition Bag",
       "cc": 1,
       "page": 127,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "smuggler-s-gear",
     "name": "Smuggler’s Gear",
     "aliases": [
      "Smugglers Gear"
     ],
     "items": [
      {
       "name": "False-Bottom Satchel",
       "cc": 1,
       "page": 127
      },
      {
       "name": "False Manifest",
       "cc": 0,
       "page": 127,
       "use": "Once per Incident"
      },
      {
       "name": "Roll of Bribe Money",
       "cc": 0,
       "page": 127,
       "use": "Once per Incident"
      },
      {
       "name": "Smoke Canister",
       "cc": 1,
       "page": 127,
       "use": "Once per Incident"
      },
      {
       "name": "Concealed Holster",
       "cc": 1,
       "page": 128
      },
      {
       "name": "Grapnel and Line",
       "cc": 1,
       "page": 128,
       "use": "Once per Incident"
      },
      {
       "name": "Bootlegger’s Flask",
       "cc": 1,
       "page": 128,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "occult-contraband",
     "name": "Occult Contraband",
     "aliases": [],
     "items": [
      {
       "name": "Curwen Lead Casket",
       "cc": 4,
       "page": 129
      },
      {
       "name": "Marsh Gold Coin",
       "cc": 1,
       "page": 129,
       "use": "Once per Incident"
      },
      {
       "name": "Bottle of Black Water",
       "cc": 1,
       "page": 129,
       "use": "Once per Incident"
      },
      {
       "name": "The Misaddressed Parcel",
       "cc": 2,
       "page": 129,
       "use": "Once per Incident"
      },
      {
       "name": "Manifest in Green",
       "cc": 3,
       "page": 129,
       "use": "Once per Incident"
      },
      {
       "name": "Carpathian Manifest",
       "cc": 1,
       "page": 129,
       "use": "Once per Incident",
       "unique": true
      }
     ]
    }
   ],
   "subjects": [
    {
     "id": "the-freight-boss",
     "name": "The Freight Boss",
     "page": 123,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 6,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Keep It Moving",
      "The Route Is Paid For"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Trench Gun",
       "cc": 2
      },
      {
       "name": "Sawn-off Shotgun",
       "cc": 1
      },
      {
       "name": "Machine Pistol",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "The Getaway Is Planned",
       "Armed Insurance"
      ]
     },
     "protagonist": true,
     "cats": [
      "company-equipment",
      "smuggler-s-gear",
      "occult-contraband"
     ]
    },
    {
     "id": "route-gunner",
     "name": "Route Gunner",
     "page": 124,
     "stats": {
      "M": 5,
      "C": 5,
      "A": 7,
      "W": 5,
      "H": 2,
      "CR": 1
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Tailboard Fire"
     ],
     "weapons": [
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "BAR",
       "cc": 3
      },
      {
       "name": "Lewis Gun",
       "cc": 3
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "company-equipment",
      "smuggler-s-gear"
     ]
    },
    {
     "id": "ordnance-broker",
     "name": "Ordnance Broker",
     "page": 124,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 5,
      "W": 7,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Feed the Gun"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Submachine Gun",
       "cc": 1
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Cut-Down BAR",
       "cc": 2
      },
      {
       "name": "Trench Gun",
       "cc": 2
      },
      {
       "name": "Trench Broom",
       "cc": 2
      },
      {
       "name": "Machine Pistol",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "company-equipment",
      "smuggler-s-gear"
     ]
    },
    {
     "id": "black-bag-courier",
     "name": "Black-Bag Courier",
     "page": 125,
     "stats": {
      "M": 6,
      "C": 8,
      "A": 7,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Sign Here",
      "Snatch and Run"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "company-equipment",
      "smuggler-s-gear",
      "occult-contraband"
     ]
    },
    {
     "id": "company-fixer",
     "name": "Company Fixer",
     "page": 126,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 7,
      "W": 4,
      "H": 2,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Bought Testimony",
      "Strong-Arm the Witness"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Club",
       "cc": 1
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "company-equipment",
      "smuggler-s-gear",
      "occult-contraband"
     ]
    },
    {
     "id": "bootlegger",
     "name": "Bootlegger",
     "page": 126,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 7,
      "W": 7,
      "H": 2,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Expendable"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Trench Gun",
       "cc": 2
      },
      {
       "name": "Sawn-off Shotgun",
       "cc": 1
      },
      {
       "name": "Bolt Action Rifle",
       "cc": 2
      },
      {
       "name": "Lever Action Rifle",
       "cc": 1
      },
      {
       "name": "Club",
       "cc": 1
      },
      {
       "name": "Axe",
       "cc": 2
      },
      {
       "name": "Crowbar",
       "cc": 1
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "company-equipment",
      "smuggler-s-gear"
     ]
    }
   ]
  },
  {
   "id": "armitage",
   "name": "The Armitage Society",
   "short": "Armitage",
   "page": 134,
   "rules": [
    "Rationalise the Impossible",
    "Counter-Sign",
    "The Dunwich Method (Equation of Dismissal)"
   ],
   "categories": [
    {
     "id": "society-field-equipment",
     "name": "Society Field Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Field Notebook and Index Cards",
       "cc": 0,
       "page": 144
      },
      {
       "name": "Waxed Map Case",
       "cc": 1,
       "page": 144
      },
      {
       "name": "Expedition Medical Roll",
       "cc": 1,
       "page": 144,
       "use": "Once per Incident"
      },
      {
       "name": "Hurricane Lantern",
       "cc": 1,
       "page": 144,
       "type": "Light Source"
      },
      {
       "name": "Phonograph Recorder",
       "cc": 2,
       "page": 144,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "ward-instruments",
     "name": "Ward Instruments",
     "aliases": [],
     "items": [
      {
       "name": "Chalk of Sentinel Hill",
       "cc": 1,
       "page": 145,
       "use": "Once per Incident"
      },
      {
       "name": "Iron and Rowan Charm",
       "cc": 0,
       "page": 145
      },
      {
       "name": "Counter-Sign Lens",
       "cc": 1,
       "page": 145,
       "use": "Once per Incident"
      },
      {
       "name": "Witch Nails",
       "cc": 1,
       "page": 145
      }
     ]
    },
    {
     "id": "restricted-library-items",
     "name": "Restricted Library Items",
     "aliases": [],
     "items": [
      {
       "name": "Annotated Dunwich Diary Extracts",
       "cc": 1,
       "page": 146,
       "unique": true
      },
      {
       "name": "Restricted Annex Key",
       "cc": 0,
       "page": 146,
       "unique": true
      },
      {
       "name": "Armitage’s Marginalia",
       "cc": 0,
       "page": 146,
       "unique": true
      },
      {
       "name": "Black Catalogue Slip",
       "cc": 0,
       "page": 146,
       "use": "Once per Incident"
      },
      {
       "name": "Sealed Translation Folio",
       "cc": 1,
       "page": 146,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "experimental-apparatus",
     "name": "Experimental Apparatus",
     "aliases": [],
     "items": [
      {
       "name": "Resonance Frame",
       "cc": 2,
       "page": 143,
       "type": "Experimental Apparatus"
      },
      {
       "name": "Thaumometric Coil",
       "cc": 2,
       "page": 147,
       "use": "Once per Incident"
      },
      {
       "name": "Tillinghast Frequency Lantern",
       "cc": 2,
       "page": 147,
       "use": "Once per Incident"
      },
      {
       "name": "Psychical Grounding Rod",
       "cc": 1,
       "page": 147,
       "use": "Once per Incident"
      },
      {
       "name": "Probability Plate Camera",
       "cc": 2,
       "page": 147,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "expeditionary-equipment",
     "name": "Expeditionary Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Silver-Nitrate Cartridges",
       "cc": 1,
       "page": 148,
       "use": "Once per Incident"
      },
      {
       "name": "Map of the Forgotten",
       "cc": 1,
       "page": 148
      }
     ]
    },
    {
     "id": "society-tomes",
     "name": "Society Tomes",
     "aliases": [
      "Forbidden Tomes"
     ],
     "items": [
      {
       "name": "The Dunwich Working Papers",
       "cc": 1,
       "page": 149,
       "equation": "Equation of Fraternal Refusal"
      },
      {
       "name": "Folklore of the Miskatonic Valley",
       "cc": 1,
       "page": 149,
       "equation": "Equation of the Old Boundary"
      },
      {
       "name": "A Partial Concordance of Gates",
       "cc": 1,
       "page": 150,
       "equation": "Equation of the Closed Angle"
      },
      {
       "name": "The Necronomicon, Latin Extracts",
       "cc": 2,
       "page": 150,
       "unique": true,
       "equation": "Equation of Terrible Correspondence"
      }
     ]
    }
   ],
   "subjects": [
    {
     "id": "senior-fellow",
     "name": "Senior Fellow",
     "page": 137,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 4,
      "W": 4,
      "H": 2,
      "CR": 1
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Chair of Inquiry",
      "Authoritative Correction",
      "Gaze into the Abyss"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Sword Cane",
       "cc": 1
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "Sentinel Hill Doctrine",
       "Key to the Restricted Annex",
       "Terrible Clarity"
      ]
     },
     "protagonist": true,
     "cats": [
      "society-field-equipment",
      "ward-instruments",
      "restricted-library-items",
      "society-tomes"
     ]
    },
    {
     "id": "field-scholar",
     "name": "Field Scholar",
     "page": 138,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 4,
      "W": 5,
      "H": 2,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Field Notes",
      "Footnoted Terror"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "society-field-equipment",
      "restricted-library-items",
      "society-tomes"
     ]
    },
    {
     "id": "restricted-archivist",
     "name": "Restricted Archivist",
     "page": 139,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 6,
      "H": 3,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Cross-Reference the Forbidden",
      "Controlled Access"
     ],
     "weapons": [
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "society-field-equipment",
      "restricted-library-items",
      "society-tomes"
     ]
    },
    {
     "id": "folklorist",
     "name": "Folklorist",
     "page": 140,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 4,
      "W": 4,
      "H": 3,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Oral Histories",
      "Local Charms",
      "The Story Was True"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "society-field-equipment",
      "ward-instruments",
      "restricted-library-items",
      "society-tomes"
     ]
    },
    {
     "id": "expeditionary-fellow",
     "name": "Expeditionary Fellow",
     "page": 141,
     "stats": {
      "M": 5,
      "C": 5,
      "A": 6,
      "W": 6,
      "H": 3,
      "CR": 2
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Field Naturalist",
      "Steady the Line"
     ],
     "weapons": [
      {
       "name": "Bolt-Action Rifle",
       "cc": 1
      },
      {
       "name": "Elephant Gun",
       "cc": 2
      },
      {
       "name": "Hunting Knife",
       "cc": 1
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "society-field-equipment",
      "expeditionary-equipment"
     ]
    },
    {
     "id": "experimental-metaphysician",
     "name": "Experimental Metaphysician",
     "page": 142,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 6,
      "H": 3,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Controlled Experiment",
      "Instrumental Proof",
      "Unsafe Methodology"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "society-field-equipment",
      "ward-instruments",
      "restricted-library-items",
      "experimental-apparatus"
     ]
    },
    {
     "id": "graduate-assistant",
     "name": "Graduate Assistant",
     "page": 143,
     "stats": {
      "M": 5,
      "C": 10,
      "A": 6,
      "W": 7,
      "H": 3,
      "CR": 1
     },
     "cap": {
      "first": 0,
      "next": 1
     },
     "carry": 3,
     "rules": [
      "Carry the Notes",
      "Eager Footnote"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "society-field-equipment",
      "ward-instruments",
      "restricted-library-items",
      "society-tomes"
     ]
    }
   ]
  },
  {
   "id": "concord",
   "name": "The Concord of the Sacred Rhythm",
   "short": "Concord",
   "page": 152,
   "rules": [
    "Performers of the Sacred Rhythm",
    "Solo Improvisation",
    "Call and Response",
    "The Full Arrangement"
   ],
   "categories": [
    {
     "id": "field-instruments",
     "name": "Field Instruments",
     "aliases": [],
     "items": [
      {
       "name": "Resonator Guitar",
       "cc": 1,
       "page": 164
      },
      {
       "name": "Fiddle",
       "cc": 1,
       "page": 164
      },
      {
       "name": "Hand Drum and Snare",
       "cc": 1,
       "page": 164,
       "type": "Percussion Field Instrument"
      },
      {
       "name": "Trumpet",
       "cc": 1,
       "page": 164,
       "type": "Brass Field Instrument"
      },
      {
       "name": "Double-Row Concertina",
       "cc": 1,
       "page": 164
      },
      {
       "name": "Five-String Banjo",
       "cc": 1,
       "page": 164
      }
     ]
    },
    {
     "id": "performance-gear",
     "name": "Performance Gear",
     "aliases": [],
     "items": [
      {
       "name": "Sheet Music and Grease Pencil",
       "cc": 0,
       "page": 165,
       "use": "Once per Incident"
      },
      {
       "name": "Reinforced Stage Case",
       "cc": 2,
       "page": 165
      },
      {
       "name": "Musician’s Flask",
       "cc": 1,
       "page": 165,
       "use": "Once per Incident"
      },
      {
       "name": "Railroad Token",
       "cc": 0,
       "page": 165,
       "use": "Once per Incident"
      },
      {
       "name": "Revival Prayer Cloth",
       "cc": 1,
       "page": 165,
       "use": "Once per Incident"
      },
      {
       "name": "Hooded Stage Lantern",
       "cc": 1,
       "page": 165,
       "type": "Light Source"
      },
      {
       "name": "Waxed Cotton Earplugs",
       "cc": 0,
       "page": 165
      }
     ]
    },
    {
     "id": "recordings",
     "name": "Recordings",
     "aliases": [],
     "items": [
      {
       "name": "Portable Phonograph",
       "cc": 2,
       "page": 166
      },
      {
       "name": "Cylinder of the Empty Church",
       "cc": 1,
       "page": 166,
       "use": "Once per Incident"
      },
      {
       "name": "Calming Sermon, Kingsport Pressing",
       "cc": 1,
       "page": 166,
       "use": "Once per Incident"
      },
      {
       "name": "The Black Train Blues",
       "cc": 1,
       "page": 166,
       "use": "Once per Incident"
      },
      {
       "name": "Shellac of the Reversed Hymn",
       "cc": 1,
       "page": 166,
       "use": "Once per Incident"
      },
      {
       "name": "The Missing Forty-Seven Seconds",
       "cc": 1,
       "page": 166,
       "use": "Once per Incident",
       "unique": true
      }
     ]
    },
    {
     "id": "esoteric-instruments",
     "name": "Esoteric Instruments",
     "aliases": [],
     "items": [
      {
       "name": "Silver Tuning Fork of Arkham",
       "cc": 1,
       "page": 167,
       "use": "Once per Incident"
      },
      {
       "name": "Bell of the Low Chord",
       "cc": 1,
       "page": 167,
       "use": "Once per Incident"
      },
      {
       "name": "The Maestro’s Baton",
       "cc": 1,
       "page": 167,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Prism Bell Spotlight",
       "cc": 2,
       "page": 167,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "restricted-scores",
     "name": "Restricted Scores",
     "aliases": [],
     "items": [
      {
       "name": "The Kingsport Low Chord",
       "cc": 1,
       "page": 168
      },
      {
       "name": "The Blackout Rag",
       "cc": 1,
       "page": 168
      },
      {
       "name": "The Second-Line Procession",
       "cc": 1,
       "page": 168
      },
      {
       "name": "Needlework Variations",
       "cc": 1,
       "page": 169
      }
     ]
    }
   ],
   "subjects": [
    {
     "id": "the-bandleader",
     "name": "The Bandleader",
     "page": 157,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 5,
      "H": 2,
      "CR": 2
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Count Them In",
      "Conduct the Arrangement"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "The Great Session",
       "House Band",
       "The Second Line"
      ]
     },
     "protagonist": true,
     "cats": [
      "field-instruments",
      "performance-gear",
      "recordings",
      "esoteric-instruments",
      "restricted-scores"
     ]
    },
    {
     "id": "the-bluesman",
     "name": "The Bluesman",
     "page": 158,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 5,
      "W": 7,
      "H": 3,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Crossroads Progression",
      "Walk the Line"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "field-instruments",
      "performance-gear",
      "esoteric-instruments",
      "restricted-scores"
     ]
    },
    {
     "id": "the-gospel-singer",
     "name": "The Gospel Singer",
     "page": 159,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 4,
      "H": 2,
      "CR": 1
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Call the Congregation",
      "Testimony"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "performance-gear",
      "recordings",
      "esoteric-instruments",
      "restricted-scores"
     ]
    },
    {
     "id": "the-rhythm-keeper",
     "name": "The Rhythm Keeper",
     "page": 160,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 5,
      "W": 5,
      "H": 2,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Hold the Beat",
      "Off Beat"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "field-instruments",
      "performance-gear",
      "recordings",
      "esoteric-instruments",
      "restricted-scores"
     ]
    },
    {
     "id": "the-brass-soloist",
     "name": "The Brass Soloist",
     "page": 161,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 5,
      "W": 5,
      "H": 3,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Raise the Roof",
      "Cutting Note"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "field-instruments",
      "performance-gear",
      "recordings",
      "esoteric-instruments",
      "restricted-scores"
     ]
    },
    {
     "id": "the-ethnomusicologist",
     "name": "The Ethnomusicologist",
     "page": 162,
     "stats": {
      "M": 4,
      "C": 9,
      "A": 5,
      "W": 7,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Field Recording",
      "Comparative Listening"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "recordings",
      "restricted-scores"
     ]
    },
    {
     "id": "the-street-musician",
     "name": "The Street Musician",
     "page": 163,
     "stats": {
      "M": 6,
      "C": 8,
      "A": 6,
      "W": 6,
      "H": 2,
      "CR": 1
     },
     "cap": {
      "first": 0,
      "next": 1
     },
     "carry": 3,
     "rules": [
      "Familiar Tune",
      "Keep Moving"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "field-instruments",
      "performance-gear",
      "esoteric-instruments"
     ]
    }
   ]
  },
  {
   "id": "order",
   "name": "The Order of the Salted Tongue",
   "short": "Salted Tongue",
   "page": 170,
   "rules": [
    "Unseal the Jar",
    "Recalled Husk",
    "Question the Recalled Dead",
    "The Ashen Codex"
   ],
   "categories": [
    {
     "id": "mundane-items",
     "name": "Mundane Items",
     "aliases": [],
     "items": [
      {
       "name": "Doctor’s Bag",
       "cc": 2,
       "page": 178,
       "use": "Once per Incident"
      },
      {
       "name": "Flashlight",
       "cc": 1,
       "page": 178
      },
      {
       "name": "Chloroform Rag and Ether Ampoule",
       "cc": 1,
       "page": 178,
       "use": "Once per Incident"
      },
      {
       "name": "Notebook of Correspondences",
       "cc": 1,
       "page": 178,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "occult-curiosities",
     "name": "Occult Curiosities",
     "aliases": [],
     "items": [
      {
       "name": "Jar of Salts",
       "cc": 0,
       "page": 178,
       "use": "Once per Incident"
      },
      {
       "name": "The Providence Urn",
       "cc": 2,
       "page": 178
      },
      {
       "name": "Curwen’s Retort",
       "cc": 1,
       "page": 178,
       "use": "Once per Incident"
      },
      {
       "name": "Pawtuxet Mirror-Script Fragment",
       "cc": 1,
       "page": 179,
       "use": "Once per Incident"
      },
      {
       "name": "The Silver Key",
       "cc": 1,
       "page": 179
      },
      {
       "name": "Wax Cylinder of the Last Breath",
       "cc": 1,
       "page": 179,
       "use": "Once per Incident"
      },
      {
       "name": "Trapezohedron Shard",
       "cc": 2,
       "page": 179,
       "use": "Once per Incident"
      },
      {
       "name": "Flute of Leng",
       "cc": 1,
       "page": 179,
       "use": "Once per Incident"
      },
      {
       "name": "Astrolabe of Nineveh",
       "cc": 1,
       "page": 179,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "forbidden-tomes",
     "name": "Forbidden Tomes",
     "aliases": [],
     "items": [
      {
       "name": "The Treatise on Living Dust",
       "cc": 1,
       "page": 180,
       "equation": "Equation of the Preserved Moment"
      },
      {
       "name": "Leaves from the Whateley Diary",
       "cc": 1,
       "page": 180,
       "equation": "Equation of the Crooked Passage"
      },
      {
       "name": "Wormius’s Lesser Dismissals",
       "cc": 1,
       "page": 180,
       "equation": "Equation of Angled Dismissal"
      },
      {
       "name": "The Book of the Unheard Word",
       "cc": 1,
       "page": 181,
       "equation": "Equation of the Stolen Syllable"
      },
      {
       "name": "Concordance of Ash and Star",
       "cc": 1,
       "page": 181,
       "equation": "Equation of the Revealed Thread"
      }
     ]
    }
   ],
   "subjects": [
    {
     "id": "the-resurrectionist",
     "name": "The Resurrectionist",
     "page": 174,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 6,
      "W": 4,
      "H": 4,
      "CR": 5
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Ancient Sorceries",
      "Unholy Authority"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Sword Cane",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "Curwen’s Discipline",
       "Nine Angled Prayers",
       "The Ashen Ledger"
      ]
     },
     "protagonist": true,
     "cats": [
      "occult-curiosities",
      "forbidden-tomes"
     ]
    },
    {
     "id": "alchemical-physician",
     "name": "Alchemical Physician",
     "page": 175,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 6,
      "W": 5,
      "H": 3,
      "CR": 4
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Stitch the Pattern",
      "Experimental Surgical Kit"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "mundane-items",
      "occult-curiosities",
      "forbidden-tomes"
     ]
    },
    {
     "id": "the-archivist-of-ash",
     "name": "The Archivist of Ash",
     "page": 175,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 6,
      "W": 6,
      "H": 3,
      "CR": 3
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Two Pages Open",
      "Catalogue the Fallen"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "mundane-items",
      "occult-curiosities",
      "forbidden-tomes"
     ]
    },
    {
     "id": "the-curator-museum-scientist",
     "name": "The Curator – Museum Scientist",
     "page": 176,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Mislabelling",
      "Exhibit of the Unnameable"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "mundane-items",
      "occult-curiosities",
      "forbidden-tomes"
     ]
    },
    {
     "id": "the-phoneme-scholar",
     "name": "The Phoneme Scholar",
     "page": 176,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 6,
      "W": 6,
      "H": 6,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Dictaphone of Residue",
      "The Deep Language"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "mundane-items",
      "occult-curiosities",
      "forbidden-tomes"
     ]
    },
    {
     "id": "the-unmade",
     "name": "The Unmade",
     "page": 177,
     "stats": {
      "M": 5,
      "C": 5,
      "A": 9,
      "W": 9,
      "H": 5,
      "CR": 6
     },
     "cap": 2,
     "carry": 0,
     "rules": [
      "Golem of Yog-Sothoth",
      "Stitched Bulk",
      "Ashen Bodyguard"
     ],
     "weapons": [],
     "note": "Carries no equipment.",
     "cats": []
    }
   ]
  },
  {
   "id": "dreamtide",
   "name": "The Dreamtide of Cthulhu",
   "short": "Dreamtide",
   "page": 186,
   "rules": [
    "Patrons and Entourage",
    "Linked",
    "Disposable Followers",
    "Pass the Burden",
    "Harvest the Vision",
    "Insignificant"
   ],
   "categories": [
    {
     "id": "salon-and-expedition-equipment",
     "name": "Salon and Expedition Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Expedition Journal",
       "cc": 1,
       "page": 198
      },
      {
       "name": "Laudanum Case",
       "cc": 0,
       "page": 198
      },
      {
       "name": "Watertight Dispatch Case",
       "cc": 2,
       "page": 198
      },
      {
       "name": "Celestial Tide Charts",
       "cc": 1,
       "page": 198
      }
     ]
    },
    {
     "id": "oneiric-instruments",
     "name": "Oneiric Instruments",
     "aliases": [],
     "items": [
      {
       "name": "Bowl of Black Water",
       "cc": 2,
       "page": 198
      },
      {
       "name": "Hypnotic Metronome",
       "cc": 1,
       "page": 198
      },
      {
       "name": "Greenland Death Mask",
       "cc": 1,
       "page": 198,
       "use": "Once per Incident"
      },
      {
       "name": "Dreamland Compass",
       "cc": 1,
       "page": 199
      },
      {
       "name": "Wax Cylinder of Shared Sleep",
       "cc": 1,
       "page": 199,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "relics-of-r-lyeh",
     "name": "Relics of R’lyeh",
     "aliases": [
      "Relics of the Drowned God"
     ],
     "items": [
      {
       "name": "The Horror in Clay",
       "cc": 1,
       "page": 199
      },
      {
       "name": "The Greenland Fetish",
       "cc": 1,
       "page": 199
      },
      {
       "name": "The Legrasse Idol",
       "cc": 2,
       "page": 199
      },
      {
       "name": "The Castro Fragment",
       "cc": 1,
       "page": 199
      },
      {
       "name": "R’lyeh Masonry Shard",
       "cc": 2,
       "page": 200
      }
     ]
    },
    {
     "id": "dream-manuscripts",
     "name": "Dream Manuscripts",
     "aliases": [],
     "items": [
      {
       "name": "Fragments of Pytheas – On the Night Ocean",
       "cc": 1,
       "page": 200,
       "equation": "Equation of the Dreaming Latitude"
      },
      {
       "name": "De Somno Astrorum",
       "cc": 1,
       "page": 200,
       "equation": "Equation of the Phantom Constellation"
      },
      {
       "name": "The R’lyeh Codex – Salon Transcript",
       "cc": 1,
       "page": 201,
       "equation": "Equation of the Drowned Word"
      },
      {
       "name": "Wilcox’s Dream Sketches",
       "cc": 1,
       "page": 201,
       "equation": "Equation of the Shared Image"
      },
      {
       "name": "The Kingsport Sermons",
       "cc": 1,
       "page": 201,
       "equation": "Equation of the Common Tide"
      }
     ]
    }
   ],
   "entourage": {
    "protagonist": 2,
    "patron": 1
   },
   "subjects": [
    {
     "id": "the-heiress-of-the-deep",
     "name": "The Heiress of the Deep",
     "page": 190,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 5,
      "W": 5,
      "H": 5,
      "CR": 5
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Court of Dreams",
      "Dream Vampire"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Sword Cane",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "The Favoured Muse",
       "Feast of Dreams",
       "The Green Idol"
      ]
     },
     "protagonist": true,
     "cats": [
      "salon-and-expedition-equipment",
      "oneiric-instruments",
      "relics-of-r-lyeh",
      "dream-manuscripts"
     ]
    },
    {
     "id": "somnarch",
     "name": "Somnarch",
     "page": 191,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 6,
      "W": 6,
      "H": 5,
      "CR": 4
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Threadkeeper",
      "Discipline of the Sink"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "salon-and-expedition-equipment",
      "oneiric-instruments",
      "dream-manuscripts"
     ]
    },
    {
     "id": "the-somniatrist",
     "name": "The Somniatrist",
     "page": 192,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 5,
      "W": 7,
      "H": 3,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Clinical Sedation",
      "Clinical Fascination"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Match/lighter",
       "cc": 0
      }
     ],
     "cats": [
      "salon-and-expedition-equipment",
      "oneiric-instruments",
      "dream-manuscripts"
     ]
    },
    {
     "id": "the-relic-broker",
     "name": "The Relic Broker",
     "page": 193,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 4,
      "W": 8,
      "H": 4,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Watertight Reliquary",
      "Two-Faced Provenance"
     ],
     "weapons": [
      {
       "name": "Semi-Automatic",
       "cc": 1
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "cats": [
      "salon-and-expedition-equipment",
      "relics-of-r-lyeh"
     ]
    },
    {
     "id": "the-pilgrim-of-leng",
     "name": "The Pilgrim of Leng",
     "page": 194,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 6,
      "W": 6,
      "H": 3,
      "CR": 4
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Guardian of the Sleeper",
      "Interpreter of the Black Sea"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Sword",
       "cc": 2
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "fixed": [
      "Dreaming Reliquary"
     ],
     "note": "Must be equipped with the Dreaming Reliquary (p.195).",
     "cats": [
      "salon-and-expedition-equipment",
      "relics-of-r-lyeh",
      "dream-manuscripts"
     ]
    },
    {
     "id": "dreamer",
     "name": "Dreamer",
     "page": 197,
     "stats": {
      "M": 5,
      "C": 10,
      "A": 8,
      "W": 8,
      "H": 5,
      "CR": 4
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Inspired Inquiry"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Dagger",
       "cc": 0
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Matches/Lighter",
       "cc": 0
      }
     ],
     "entourage": true,
     "cats": []
    },
    {
     "id": "asylum-escapee",
     "name": "Asylum Escapee",
     "page": 197,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 8,
      "W": 8,
      "H": 5,
      "CR": 5
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Fractured Sight",
      "Delusional Fury"
     ],
     "weapons": [
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Axe",
       "cc": 1
      },
      {
       "name": "Match/Lighter",
       "cc": 0
      }
     ],
     "entourage": true,
     "cats": []
    }
   ]
  },
  {
   "id": "church",
   "name": "The Church of the Eternal Baptism",
   "short": "Church",
   "page": 206,
   "rules": [
    "The Three Oaths of Dagon",
    "The Congregation Watches",
    "Conversions",
    "Controlled Deep Ones",
    "Dagon’s Favoured Children"
   ],
   "categories": [
    {
     "id": "chapel-items",
     "name": "Chapel Items",
     "aliases": [],
     "items": [
      {
       "name": "Hymnal of the Returning Blood",
       "cc": 1,
       "page": 218
      },
      {
       "name": "Locked Chapel Ledger",
       "cc": 1,
       "page": 218
      },
      {
       "name": "Funeral Pall",
       "cc": 1,
       "page": 218,
       "use": "Once per Incident"
      },
      {
       "name": "Chapel Candles",
       "cc": 1,
       "page": 218,
       "type": "Light Source"
      }
     ]
    },
    {
     "id": "baptismal-implements",
     "name": "Baptismal Implements",
     "aliases": [],
     "items": [
      {
       "name": "Tide-Bowl",
       "cc": 1,
       "page": 219
      },
      {
       "name": "Baptismal Cord",
       "cc": 0,
       "page": 219,
       "use": "Once per Incident"
      },
      {
       "name": "Salted Veil",
       "cc": 1,
       "page": 219
      },
      {
       "name": "The Third Cup",
       "cc": 1,
       "page": 219,
       "use": "Once per Incident",
       "unique": true
      }
     ]
    },
    {
     "id": "lure-items",
     "name": "Lure Items",
     "aliases": [],
     "items": [
      {
       "name": "Kelp Prayer Sheet",
       "cc": 0,
       "page": 219,
       "use": "Once per Incident"
      },
      {
       "name": "Wedding Photograph",
       "cc": 0,
       "page": 219
      },
      {
       "name": "Kind Voice",
       "cc": 0,
       "page": 219
      }
     ]
    },
    {
     "id": "signal-items",
     "name": "Signal Items",
     "aliases": [],
     "items": [
      {
       "name": "Shuttered Lantern",
       "cc": 1,
       "page": 220,
       "type": "Light Source"
      },
      {
       "name": "Prismatic Lamp",
       "cc": 2,
       "page": 220,
       "use": "Once per Incident"
      },
      {
       "name": "Signal Whistle",
       "cc": 0,
       "page": 220,
       "use": "Once per Incident"
      },
      {
       "name": "Fog Bell",
       "cc": 1,
       "page": 220,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "wrecker-s-tools",
     "name": "Wrecker’s Tools",
     "aliases": [
      "Wreckers Tools"
     ],
     "items": [
      {
       "name": "False-Lantern Kit",
       "cc": 1,
       "page": 220,
       "use": "Once per Incident"
      },
      {
       "name": "Weighted Net",
       "cc": 1,
       "page": 220,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "church-relics",
     "name": "Church Relics",
     "aliases": [],
     "items": [
      {
       "name": "Idol of Father Dagon",
       "cc": 1,
       "page": 221,
       "unique": true
      },
      {
       "name": "Innsmouth Wedding Ring",
       "cc": 0,
       "page": 221,
       "unique": true
      },
      {
       "name": "The Esoteric Order Ledger",
       "cc": 1,
       "page": 221,
       "unique": true
      },
      {
       "name": "Gospel of the Abyss",
       "cc": 1,
       "page": 221,
       "unique": true
      },
      {
       "name": "Innsmouth Tiara",
       "cc": 0,
       "page": 221,
       "unique": true
      }
     ]
    },
    {
     "id": "dagonite-tomes",
     "name": "Dagonite Tomes",
     "aliases": [],
     "items": [
      {
       "name": "Chapel Book of the Returning Blood",
       "cc": 1,
       "page": 222,
       "unique": true
      },
      {
       "name": "Ledger of Bloodlines, Marriages and Disappearances",
       "cc": 1,
       "page": 223,
       "unique": true
      },
      {
       "name": "Instructions for the Second Immersion",
       "cc": 1,
       "page": 224
      },
      {
       "name": "Stone Fragments of the Father Below",
       "cc": 2,
       "page": 225,
       "unique": true
      }
     ]
    }
   ],
   "subjects": [
    {
     "id": "priest-of-dagon",
     "name": "Priest of Dagon",
     "page": 210,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 5,
      "W": 4,
      "H": 3,
      "CR": 6
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Hybrid",
      "Keeper of the Oaths",
      "Voice from Below"
     ],
     "weapons": [
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "Words of Return",
       "The Chapel Doors Are Closed",
       "Dagon Remembers His Own",
       "The Old Families Answer"
      ]
     },
     "protagonist": true,
     "cats": [
      "chapel-items",
      "baptismal-implements",
      "church-relics",
      "dagonite-tomes"
     ]
    },
    {
     "id": "the-shorelight",
     "name": "The Shorelight",
     "page": 211,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 4,
      "W": 5,
      "H": 2,
      "CR": 2
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Come Down to the River to Pray",
      "Irresistible Gaze"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Ritual Dagger",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": [
      "chapel-items",
      "lure-items",
      "church-relics"
     ]
    },
    {
     "id": "lamplighter",
     "name": "Lamplighter",
     "page": 212,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 6,
      "W": 6,
      "H": 2,
      "CR": 1
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Shore Signal",
      "Drown the Light",
      "Show Them What Waits"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Sawn-Off Shotgun",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "chapel-items",
      "signal-items"
     ]
    },
    {
     "id": "wrecker",
     "name": "Wrecker",
     "page": 213,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 6,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "False Lantern",
      "Knife in the Dark",
      "Scavenge the Lost"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Sawn-Off Shotgun",
       "cc": 1
      },
      {
       "name": "Trench Gun",
       "cc": 2
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Club",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "chapel-items",
      "wrecker-s-tools"
     ]
    },
    {
     "id": "initiate",
     "name": "Initiate",
     "page": 214,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 8,
      "W": 8,
      "H": 3,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "New Recruits",
      "Hymn Line"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Sawn-Off Shotgun",
       "cc": 1
      },
      {
       "name": "Crowbar",
       "cc": 2
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Club",
       "cc": 1
      },
      {
       "name": "Axe",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      }
     ],
     "cats": []
    },
    {
     "id": "deep-one",
     "name": "Deep One",
     "page": 215,
     "stats": {
      "M": 4,
      "C": 5,
      "A": 7,
      "W": 5,
      "H": 10,
      "CR": 10
     },
     "cap": 2,
     "carry": 2,
     "rules": [
      "Controlled Entity",
      "Hard to Kill",
      "Cannot Pass for Human",
      "Dagon’s Favoured Child",
      "Drag Away"
     ],
     "weapons": [],
     "natural": true,
     "note": "Cannot carry equipment, Investigate or carry Fragments. Fights with its natural weapons (p.215).",
     "cats": []
    }
   ]
  },
  {
   "id": "ninehorn",
   "name": "The Nine-Horn Circle",
   "short": "Nine-Horn",
   "page": 226,
   "rules": [
    "Celebrants",
    "Fervour",
    "Frantic Dance",
    "Offerings",
    "Sacrifice as Celebration",
    "Wicker Frames"
   ],
   "categories": [
    {
     "id": "ritual-implements",
     "name": "Ritual Implements",
     "aliases": [],
     "items": [
      {
       "name": "Wicker Effigy",
       "cc": 1,
       "page": 240,
       "use": "Once per Incident"
      },
      {
       "name": "Milk-and-Blood Bowl",
       "cc": 1,
       "page": 240,
       "use": "Once per Incident"
      },
      {
       "name": "Bone Rattle",
       "cc": 1,
       "page": 240
      },
      {
       "name": "Nine-Horn Staff",
       "cc": 2,
       "page": 240
      },
      {
       "name": "Processional Bell",
       "cc": 1,
       "page": 240,
       "use": "Once per Incident"
      },
      {
       "name": "Cord of the Chosen",
       "cc": 0,
       "page": 240,
       "use": "Once per Incident"
      }
     ]
    },
    {
     "id": "folk-charms",
     "name": "Folk Charms",
     "aliases": [],
     "items": [
      {
       "name": "Black Pollen Pouch",
       "cc": 0,
       "page": 241,
       "use": "Once per Incident"
      },
      {
       "name": "Blessing Seed",
       "cc": 0,
       "page": 241,
       "use": "Once per Incident"
      },
      {
       "name": "Soil-Ward Poppit",
       "cc": 0,
       "page": 241,
       "use": "Once per Incident"
      },
      {
       "name": "Child’s Tooth Garland",
       "cc": 0,
       "page": 241
      }
     ]
    },
    {
     "id": "sacramental-garb",
     "name": "Sacramental Garb",
     "aliases": [],
     "items": [
      {
       "name": "Crown of the Horned God",
       "cc": 1,
       "page": 241,
       "unique": true
      },
      {
       "name": "Sackcloth Veil",
       "cc": 1,
       "page": 241
      },
      {
       "name": "Hide of the Blessed",
       "cc": 2,
       "page": 241
      }
     ]
    },
    {
     "id": "relics-of-the-black-goat",
     "name": "Relics of the Black Goat",
     "aliases": [],
     "items": [
      {
       "name": "Venus of Maine",
       "cc": 1,
       "page": 242,
       "use": "Once per Incident"
      },
      {
       "name": "The Mother’s Loam",
       "cc": 1,
       "page": 242,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Wicker Child",
       "cc": 1,
       "page": 242,
       "unique": true
      }
     ]
    },
    {
     "id": "festive-consumables",
     "name": "Festive Consumables",
     "aliases": [],
     "items": [
      {
       "name": "Milk and Bone Remedy",
       "cc": 0,
       "page": 242,
       "use": "Once per Incident"
      },
      {
       "name": "Goat’s Blood Tincture",
       "cc": 0,
       "page": 242,
       "use": "Once per Incident"
      },
      {
       "name": "Ashes of the Goat",
       "cc": 0,
       "page": 242,
       "use": "Once per Incident"
      }
     ]
    }
   ],
   "celebrants": {
    "protagonist": 3,
    "other": 1,
    "max": 6
   },
   "subjects": [
    {
     "id": "the-barrow-mother",
     "name": "The Barrow-Mother",
     "page": 231,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 5,
      "W": 5,
      "H": 4,
      "CR": 4
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Mother of the Rite",
      "Nothing Wasted",
      "Blessed Excess"
     ],
     "weapons": [
      {
       "name": "Ritual Sickle",
       "cc": 1
      },
      {
       "name": "Sword",
       "cc": 2
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "The Harvest Accepts All",
       "The Merry Sacrifice",
       "Mother Knows Best"
      ]
     },
     "protagonist": true,
     "cats": [
      "ritual-implements",
      "folk-charms",
      "sacramental-garb",
      "relics-of-the-black-goat",
      "festive-consumables"
     ]
    },
    {
     "id": "the-furrow-keeper",
     "name": "The Furrow-Keeper",
     "page": 232,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 6,
      "W": 6,
      "H": 3,
      "CR": 2
     },
     "cap": 2,
     "carry": 3,
     "rules": [
      "Open the Ground",
      "Boundary Song"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Shotgun",
       "cc": 2
      },
      {
       "name": "Ritual Sickle",
       "cc": 1
      },
      {
       "name": "Pitchfork",
       "cc": 2
      },
      {
       "name": "Flail",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "ritual-implements",
      "folk-charms",
      "sacramental-garb",
      "relics-of-the-black-goat",
      "festive-consumables"
     ]
    },
    {
     "id": "the-herdshaper",
     "name": "The Herdshaper",
     "page": 233,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 6,
      "W": 5,
      "H": 3,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Marked for Increase",
      "Blessed Rupture"
     ],
     "weapons": [
      {
       "name": "Sawn-off Shotgun",
       "cc": 1
      },
      {
       "name": "Ritual Sickle",
       "cc": 1
      },
      {
       "name": "Pitchfork",
       "cc": 2
      },
      {
       "name": "Flail",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "ritual-implements",
      "folk-charms",
      "sacramental-garb",
      "relics-of-the-black-goat",
      "festive-consumables"
     ]
    },
    {
     "id": "the-horn-bearer",
     "name": "The Horn-Bearer",
     "page": 234,
     "stats": {
      "M": 6,
      "C": 8,
      "A": 7,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Pipe the Spiral",
      "Fever of the Rite"
     ],
     "weapons": [
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Shotgun",
       "cc": 2
      },
      {
       "name": "Ritual Sickle",
       "cc": 1
      },
      {
       "name": "Pitchfork",
       "cc": 2
      },
      {
       "name": "Flail",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "cats": [
      "ritual-implements",
      "folk-charms",
      "sacramental-garb",
      "festive-consumables"
     ]
    },
    {
     "id": "celebrant",
     "name": "Celebrant",
     "page": 235,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 8,
      "W": 8,
      "H": 3,
      "CR": 2
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Frantic Dance",
      "Ecstatic Body",
      "Accepted Sacrifice"
     ],
     "weapons": [
      {
       "name": "Club",
       "cc": 1
      },
      {
       "name": "Pitchfork",
       "cc": 2
      },
      {
       "name": "Flail",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Axe",
       "cc": 1
      },
      {
       "name": "Sword",
       "cc": 2
      },
      {
       "name": "Burning Torch",
       "cc": 1
      }
     ],
     "celebrant": true,
     "cats": [
      "festive-consumables"
     ]
    }
   ]
  },
  {
   "id": "reanimator",
   "name": "The Reanimator’s League",
   "short": "Reanimators",
   "page": 244,
   "rules": [
    "The Reagent Protocol",
    "Fresh Cadavers",
    "Administer Reagent",
    "Reagent Saturation",
    "Harvest the Dead"
   ],
   "mini": {
    "others": [
     2,
     3
    ],
    "uniqueSubjects": true,
    "deploy": "4–6",
    "page": 246
   },
   "categories": [
    {
     "id": "field-medical-equipment",
     "name": "Field Medical Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Portable Autopsy Kit",
       "cc": 2,
       "page": 257
      },
      {
       "name": "Refrigerated Cadaver Sheet",
       "cc": 1,
       "page": 257,
       "use": "Once per Incident"
      },
      {
       "name": "Operating Theatre Lamp",
       "cc": 1,
       "page": 257,
       "type": "Light Source"
      },
      {
       "name": "Restraint Harness",
       "cc": 1,
       "page": 258,
       "use": "Once per Incident"
      },
      {
       "name": "Bone Saw",
       "cc": 1,
       "page": 258
      },
      {
       "name": "Morphia and Ether Case",
       "cc": 1,
       "page": 258,
       "use": "Once per Incident"
      }
     ],
     "perSubject": 2
    },
    {
     "id": "reagent-compounds",
     "name": "Reagent Compounds",
     "aliases": [],
     "items": [
      {
       "name": "Concentrated Reagent Ampoule",
       "cc": 0,
       "page": 258,
       "use": "Once per Incident"
      },
      {
       "name": "Black Serum",
       "cc": 1,
       "page": 258,
       "use": "Once per Incident"
      },
      {
       "name": "Reptile Embryo Culture",
       "cc": 1,
       "page": 258,
       "use": "Once per Incident"
      },
      {
       "name": "Adrenal Phosphate",
       "cc": 0,
       "page": 259,
       "use": "Once per Incident"
      },
      {
       "name": "Counter-Reagent",
       "cc": 0,
       "page": 259,
       "use": "Once per Incident"
      }
     ],
     "perSubject": 2
    },
    {
     "id": "suppressed-instruments",
     "name": "Suppressed Instruments",
     "aliases": [],
     "items": [
      {
       "name": "West’s Field Notebook",
       "cc": 1,
       "page": 260,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "The St. Eloi Head Vessel",
       "cc": 2,
       "page": 260,
       "unique": true
      },
      {
       "name": "Chapman Farm Injector",
       "cc": 1,
       "page": 260,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Bolton Death Certificate",
       "cc": 0,
       "page": 260,
       "unique": true
      },
      {
       "name": "Clinical Record of Subject Seventeen",
       "cc": 1,
       "page": 260,
       "use": "Once per Incident",
       "unique": true
      }
     ],
     "perSubject": 1,
     "perAssembly": 2
    }
   ],
   "subjects": [
    {
     "id": "dr-alton-graves",
     "name": "Dr. Alton Graves",
     "page": 252,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 4,
      "W": 4,
      "H": 3,
      "CR": 5
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Adjust the Dose",
      "Absent Vital Signs"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Automatic",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Sword Cane",
       "cc": 1
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "Freshest Possible Material",
       "The Moreland Principle",
       "West’s Final Formula"
      ]
     },
     "protagonist": true,
     "cats": [
      "field-medical-equipment",
      "reagent-compounds",
      "suppressed-instruments"
     ]
    },
    {
     "id": "nurse-evangeline-dross",
     "name": "Nurse Evangeline Dross",
     "page": 253,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 6,
      "W": 6,
      "H": 2,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Keeper of the Black Serum",
      "Triage Without Consent"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "field-medical-equipment",
      "reagent-compounds",
      "suppressed-instruments"
     ]
    },
    {
     "id": "anatomical-reformer",
     "name": "Anatomical Reformer",
     "page": 254,
     "stats": {
      "M": 5,
      "C": 8,
      "A": 4,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Efficient Harvest",
      "Useful Pathology"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "field-medical-equipment",
      "reagent-compounds"
     ]
    },
    {
     "id": "corporal-hume",
     "name": "Corporal Hume",
     "page": 255,
     "stats": {
      "M": 5,
      "C": 6,
      "A": 7,
      "W": 8,
      "H": 10,
      "CR": 10
     },
     "cap": 2,
     "carry": 2,
     "rules": [
      "Obedient Orderly",
      "Carry the Patient",
      "Borrowed Education",
      "Second Death"
     ],
     "weapons": [
      {
       "name": "Club",
       "cc": 1
      },
      {
       "name": "Axe",
       "cc": 2
      },
      {
       "name": "Shovel",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      }
     ],
     "cats": []
    }
   ]
  },
  {
   "id": "pickman",
   "name": "The Pickman Society",
   "short": "Pickman",
   "page": 262,
   "rules": [
    "Studies from Life",
    "Complete the Work",
    "Artworks",
    "Ghouls and the Society"
   ],
   "mini": {
    "others": [
     2,
     3
    ],
    "uniqueSubjects": false,
    "deploy": "4–6",
    "page": 264,
    "ghoulMax": 1
   },
   "categories": [
    {
     "id": "studio-equipment",
     "name": "Studio Equipment",
     "aliases": [],
     "items": [
      {
       "name": "Prepared Canvas and Charnel Charcoal",
       "cc": 1,
       "page": 273,
       "use": "Once per Incident"
      },
      {
       "name": "Plate Camera and Flash Powder",
       "cc": 2,
       "page": 273,
       "use": "Once per Incident"
      },
      {
       "name": "Sculptor’s Wax and Wire Armature",
       "cc": 1,
       "page": 273
      },
      {
       "name": "Graveyard Overcoat",
       "cc": 1,
       "page": 274
      },
      {
       "name": "Palette Knife",
       "cc": 0,
       "page": 274
      },
      {
       "name": "Red Darkroom Lantern",
       "cc": 1,
       "page": 274,
       "type": "Light Source"
      }
     ],
     "perSubject": 2
    },
    {
     "id": "charnel-works",
     "name": "Charnel Works",
     "aliases": [],
     "items": [
      {
       "name": "The Feeding in the Subway",
       "cc": 1,
       "page": 274,
       "use": "Once per Incident"
      },
      {
       "name": "Wax Model with Warm Teeth",
       "cc": 1,
       "page": 274,
       "use": "Once per Incident"
      },
      {
       "name": "The Stair beneath Copp’s Hill",
       "cc": 1,
       "page": 274,
       "use": "Once per Incident"
      }
     ],
     "perSubject": 1
    },
    {
     "id": "ghoul-relics",
     "name": "Ghoul Relics",
     "aliases": [],
     "items": [
      {
       "name": "Pickman’s Final Photograph",
       "cc": 1,
       "page": 275,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "North End Cellar Key",
       "cc": 0,
       "page": 275,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Parcel for the Models",
       "cc": 1,
       "page": 275,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Bottle of Tunnel Air",
       "cc": 0,
       "page": 275,
       "use": "Once per Incident",
       "unique": true
      }
     ],
     "perAssembly": 2
    }
   ],
   "subjects": [
    {
     "id": "curator-of-the-last-gallery",
     "name": "Curator of the Last Gallery",
     "page": 268,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 7,
      "H": 4,
      "CR": 4
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Hanging Committee",
      "Private Viewing"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Burning Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "Keys to the North End",
       "Patron of the Unclean",
       "A Photograph from Life"
      ]
     },
     "protagonist": true,
     "cats": [
      "studio-equipment",
      "charnel-works",
      "ghoul-relics"
     ]
    },
    {
     "id": "charnel-painter",
     "name": "Charnel Painter",
     "page": 269,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 7,
      "H": 3,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "No Imagination",
      "Still Wet"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Burning Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "studio-equipment",
      "charnel-works"
     ]
    },
    {
     "id": "graveyard-poet",
     "name": "Graveyard Poet",
     "page": 270,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 6,
      "W": 7,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Elegy for the Unburied",
      "Verse for the Hungry"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Shovel",
       "cc": 1
      },
      {
       "name": "Burning Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "studio-equipment",
      "charnel-works",
      "ghoul-relics"
     ]
    },
    {
     "id": "plate-photographer",
     "name": "Plate Photographer",
     "page": 271,
     "stats": {
      "M": 5,
      "C": 10,
      "A": 4,
      "W": 6,
      "H": 3,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Proof from Life",
      "Magnesium Exposure"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Burning Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "studio-equipment",
      "charnel-works"
     ]
    },
    {
     "id": "recruited-ghoul",
     "name": "Recruited Ghoul",
     "page": 272,
     "stats": {
      "M": 6,
      "C": 5,
      "A": 5,
      "W": 8,
      "H": 2,
      "CR": 6
     },
     "cap": 2,
     "carry": 0,
     "rules": [
      "Carrion Eater",
      "Grave-Reek Presence",
      "Gallery Model"
     ],
     "weapons": [],
     "ghoul": true,
     "natural": true,
     "note": "Up to one recruited Ghoul (p.264). Fights with Teeth and Claws.",
     "cats": []
    }
   ]
  },
  {
   "id": "providence",
   "name": "The Providence Circle",
   "short": "Providence",
   "page": 278,
   "rules": [
    "Source Material",
    "Pass the Manuscript",
    "Revise the Scene",
    "Narrative Strain",
    "Redact the Passage",
    "Recast the Actor"
   ],
   "categories": [
    {
     "id": "writer-s-tools",
     "name": "Writer’s Tools",
     "aliases": [
      "Writers Tools"
     ],
     "items": [
      {
       "name": "Portable Typewriter",
       "cc": 2,
       "page": 287,
       "use": "Once per Incident"
      },
      {
       "name": "Carbon Paper",
       "cc": 0,
       "page": 287,
       "use": "Once per Incident"
      },
      {
       "name": "Iron-Gall Fountain Pen",
       "cc": 0,
       "page": 287,
       "use": "Once per Incident"
      },
      {
       "name": "Dictionary of Unreliable Words",
       "cc": 1,
       "page": 288,
       "use": "Once per Incident"
      },
      {
       "name": "Street Directory of Vanished Providence",
       "cc": 1,
       "page": 288,
       "use": "Once per Incident"
      },
      {
       "name": "Mourning Locket",
       "cc": 0,
       "page": 288,
       "use": "Once per Incident"
      }
     ],
     "perSubject": 2
    },
    {
     "id": "printed-matter",
     "name": "Printed Matter",
     "aliases": [],
     "items": [
      {
       "name": "Galley Proof of The House at the Last Turning",
       "cc": 1,
       "page": 288,
       "use": "Once per Incident"
      },
      {
       "name": "Black-Border Broadside",
       "cc": 1,
       "page": 288,
       "use": "Once per Incident"
      },
      {
       "name": "Errata Sheet",
       "cc": 0,
       "page": 289,
       "use": "Once per Incident"
      },
      {
       "name": "Obituary Written Early",
       "cc": 0,
       "page": 289,
       "use": "Once per Incident"
      },
      {
       "name": "The Lantern Below, Issue Thirteen",
       "cc": 1,
       "page": 289,
       "use": "Once per Incident"
      }
     ],
     "perSubject": 1
    },
    {
     "id": "black-correspondence",
     "name": "Black Correspondence",
     "aliases": [],
     "items": [
      {
       "name": "Packet from a Dead Correspondent",
       "cc": 1,
       "page": 290,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Black Feather Bookmark",
       "cc": 0,
       "page": 290,
       "use": "Once per Incident",
       "unique": true
      },
      {
       "name": "Seal of the Unnamed Press",
       "cc": 0,
       "page": 290,
       "unique": true
      },
      {
       "name": "The Story That Came True",
       "cc": 1,
       "page": 290,
       "use": "Once per Incident",
       "unique": true
      }
     ],
     "perAssembly": 2
    }
   ],
   "subjects": [
    {
     "id": "the-corresponding-editor",
     "name": "The Corresponding Editor",
     "page": 282,
     "stats": {
      "M": 5,
      "C": 10,
      "A": 5,
      "W": 5,
      "H": 3,
      "CR": 4
     },
     "cap": 0,
     "carry": 3,
     "rules": [
      "Editorial Authority",
      "Send to Press"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "strengths": {
      "choose": 1,
      "options": [
       "The Amateur Press",
       "Vast Correspondence",
       "The Corrected Ending"
      ]
     },
     "protagonist": true,
     "cats": [
      "writer-s-tools",
      "printed-matter",
      "black-correspondence"
     ]
    },
    {
     "id": "the-antiquarian-essayist",
     "name": "The Antiquarian Essayist",
     "page": 284,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 5,
      "W": 6,
      "H": 3,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Local Precedent",
      "Footnote the Unnatural"
     ],
     "weapons": [
      {
       "name": "Snub Nose Revolver",
       "cc": 0
      },
      {
       "name": "Revolver",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Sword Cane",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "writer-s-tools",
      "printed-matter",
      "black-correspondence"
     ]
    },
    {
     "id": "the-morbid-poet",
     "name": "The Morbid Poet",
     "page": 285,
     "stats": {
      "M": 5,
      "C": 9,
      "A": 6,
      "W": 8,
      "H": 5,
      "CR": 3
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Elegy in Black",
      "Refrain"
     ],
     "weapons": [
      {
       "name": "Derringer",
       "cc": 1
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "writer-s-tools",
      "printed-matter",
      "black-correspondence"
     ]
    },
    {
     "id": "the-pulp-fantasist",
     "name": "The Pulp Fantasist",
     "page": 286,
     "stats": {
      "M": 5,
      "C": 7,
      "A": 7,
      "W": 6,
      "H": 2,
      "CR": 2
     },
     "cap": 1,
     "carry": 3,
     "rules": [
      "Action Prose",
      "Write Through the Gunfire"
     ],
     "weapons": [
      {
       "name": "Trench Shotgun",
       "cc": 2
      },
      {
       "name": "Automatic",
       "cc": 1
      },
      {
       "name": "Tommy Gun",
       "cc": 2
      },
      {
       "name": "Axe",
       "cc": 1
      },
      {
       "name": "Sword",
       "cc": 2
      },
      {
       "name": "Knife",
       "cc": 0
      },
      {
       "name": "Burning Torch",
       "cc": 1
      },
      {
       "name": "Lantern",
       "cc": 1
      },
      {
       "name": "Lighter/Matches",
       "cc": 0
      }
     ],
     "cats": [
      "writer-s-tools",
      "printed-matter",
      "black-correspondence"
     ]
    }
   ]
  }
 ],
 "unaligned": [
  {
   "id": "hired-muscle",
   "name": "Hired Muscle",
   "page": 294,
   "stats": {
    "M": 5,
    "C": 7,
    "A": 8,
    "W": 8,
    "H": 2,
    "CR": 1
   },
   "rules": [
    "Paid Violence"
   ],
   "carry": 0,
   "group": {
    "1": 0,
    "2": 1,
    "4": 2
   },
   "packages": [
    "Revolver and Club",
    "Revolver and Knife",
    "Shotgun and Knife",
    "Lever Action Rifle and Knife"
   ]
  },
  {
   "id": "police-officers",
   "name": "Police Officers",
   "page": 295,
   "stats": {
    "M": 5,
    "C": 7,
    "A": 7,
    "W": 7,
    "H": 1,
    "CR": 1
   },
   "rules": [
    "Badge and Whistle",
    "Scene Examination",
    "Detain"
   ],
   "carry": 0,
   "group": {
    "1": 0,
    "2": 1,
    "4": 2
   },
   "favoured": [
    "fbst"
   ],
   "packages": [
    "Revolver and Club",
    "Shotgun and Club",
    "Thompson SMG (one model in a four-officer Group)"
   ],
   "packageLimits": {
    "Thompson SMG (one model in a four-officer Group)": {
     "need": 4,
     "max": 1
    }
   }
  },
  {
   "id": "cultists",
   "name": "Cultists",
   "page": 296,
   "stats": {
    "M": 4,
    "C": 8,
    "A": 7,
    "W": 6,
    "H": 3,
    "CR": 3
   },
   "rules": [
    "Devoted Intercession",
    "Proof of Devotion"
   ],
   "carry": 0,
   "group": {
    "1": 0,
    "2": 1,
    "4": 2
   },
   "favoured": [
    "ninehorn",
    "church",
    "dreamtide"
   ],
   "packages": [
    "Automatic and Knife",
    "Revolver and Knife",
    "Thompson SMG and Knife (one per Group)",
    "Priest: Ritual Dagger (one in a group of four)",
    "Priest: Sword (one in a group of four)"
   ],
   "packageLimits": {
    "Thompson SMG and Knife (one per Group)": {
     "max": 1
    },
    "Priest: Ritual Dagger (one in a group of four)": {
     "need": 4,
     "max": 1,
     "pool": "priest"
    },
    "Priest: Sword (one in a group of four)": {
     "need": 4,
     "max": 1,
     "pool": "priest"
    }
   }
  },
  {
   "id": "bootleggers",
   "name": "Bootleggers",
   "page": 297,
   "stats": {
    "M": 5,
    "C": 7,
    "A": 6,
    "W": 8,
    "H": 2,
    "CR": 2
   },
   "rules": [
    "Back Route",
    "Contraband Hands"
   ],
   "carry": 0,
   "group": {
    "1": 0,
    "2": 1,
    "4": 2
   },
   "favoured": [
    "afc"
   ],
   "packages": [
    "Revolver and Knife",
    "Sawn-Off Shotgun",
    "Submachine Gun",
    "Thompson SMG (one per Gang)",
    "Cut-Down BAR (one per Gang)"
   ],
   "packageLimits": {
    "Thompson SMG (one per Gang)": {
     "max": 1,
     "pool": "heavy"
    },
    "Cut-Down BAR (one per Gang)": {
     "max": 1,
     "pool": "heavy"
    }
   }
  },
  {
   "id": "g-men",
   "name": "G-Men",
   "page": 298,
   "stats": {
    "M": 5,
    "C": 6,
    "A": 6,
    "W": 6,
    "H": 1,
    "CR": 1
   },
   "rules": [
    "Coordinated Entry",
    "Official Pressure"
   ],
   "carry": 0,
   "group": {
    "1": 1,
    "2": 2,
    "4": 3
   },
   "favoured": [
    "fbst"
   ],
   "packages": [
    "Revolver",
    "Semi-Automatic Pistol",
    "Thompson SMG",
    "Bolt Action Rifle",
    "BAR (one in a Group of four)"
   ],
   "packageLimits": {
    "BAR (one in a Group of four)": {
     "need": 4,
     "max": 1
    }
   }
  },
  {
   "id": "the-explorer",
   "name": "The Explorer",
   "page": 298,
   "stats": {
    "M": 6,
    "C": 7,
    "A": 5,
    "W": 5,
    "H": 2,
    "CR": 1
   },
   "rules": [
    "Field Survey",
    "Lure of the Forbidden"
   ],
   "carry": 0,
   "cap": 1,
   "favoured": [
    "armitage"
   ],
   "fixedKit": "Revolver, Hunting Knife and Lantern"
  },
  {
   "id": "witness",
   "name": "Witness",
   "page": 299,
   "stats": {
    "M": 5,
    "C": 9,
    "A": 6,
    "W": 8,
    "H": 4,
    "CR": 4
   },
   "rules": [
    "First-Hand Account",
    "Needs Protection",
    "Physical Evidence"
   ],
   "carry": 0,
   "cap": 1,
   "packages": [
    "Derringer",
    "Revolver"
   ]
  },
  {
   "id": "pinkerton-agent",
   "name": "Pinkerton Agent",
   "page": 299,
   "stats": {
    "M": 5,
    "C": 6,
    "A": 5,
    "W": 6,
    "H": 2,
    "CR": 2
   },
   "rules": [
    "Private Investigator",
    "Professional Suspicion",
    "Hired Nerve"
   ],
   "carry": 0,
   "cap": 1,
   "packages": [
    "Knife",
    "Revolver",
    "Torch",
    "Automatic",
    "Shotgun"
   ]
  },
  {
   "id": "photographer-of-the-unseen",
   "name": "Photographer of the Unseen",
   "page": 300,
   "stats": {
    "M": 5,
    "C": 9,
    "A": 5,
    "W": 7,
    "H": 4,
    "CR": 2
   },
   "rules": [
    "Expose the Unknown",
    "Flash Plate"
   ],
   "carry": 0,
   "cap": 1,
   "capAssumed": true,
   "favoured": [
    "pickman",
    "providence"
   ],
   "fixedKit": "Plate Camera"
  },
  {
   "id": "grave-digger",
   "name": "Grave Digger",
   "page": 300,
   "stats": {
    "M": 5,
    "C": 9,
    "A": 6,
    "W": 7,
    "H": 2,
    "CR": 1
   },
   "rules": [
    "Unquiet Familiarity",
    "Soft Ground"
   ],
   "carry": 0,
   "cap": 1,
   "favoured": [
    "pickman",
    "reanimator",
    "order"
   ],
   "fixedKit": "Shovel and Lantern"
  },
  {
   "id": "thralls",
   "name": "Thralls",
   "page": 301,
   "stats": {
    "M": 4,
    "C": 6,
    "A": 7,
    "W": 8,
    "H": 5,
    "CR": 6
   },
   "rules": [
    "Hollow Obedience",
    "Slack Obedience"
   ],
   "carry": 0,
   "group": {
    "1": 0,
    "2": 1,
    "4": 2
   },
   "favoured": [
    "ninehorn",
    "church",
    "dreamtide",
    "order"
   ],
   "packages": [
    "Revolver and Club",
    "Revolver and Knife",
    "Lever Action Rifle",
    "Bolt Action Rifle (one in a Group of four)"
   ],
   "packageLimits": {
    "Bolt Action Rifle (one in a Group of four)": {
     "need": 4,
     "max": 1
    }
   }
  },
  {
   "id": "witch-of-arkham",
   "name": "Witch of Arkham",
   "page": 302,
   "stats": {
    "M": 5,
    "C": 8,
    "A": 5,
    "W": 4,
    "H": 4,
    "CR": 5
   },
   "rules": [
    "Familiar",
    "Bound Familiar",
    "Familiar Sight",
    "Arcane Companion",
    "Small and Unnoticed"
   ],
   "carry": 0,
   "cap": 2,
   "favoured": [
    "ninehorn",
    "order",
    "providence"
   ],
   "fixedKit": "Ritual Dagger, Lantern; Equations: The Keziah Angle, Ancestral Curse",
   "note": "Comes with a Bound Familiar (M7 C8 A4 W8 H0 CR3)."
  }
 ],
 "animals": [
  {
   "id": "dog",
   "name": "Dog",
   "page": 304,
   "stats": {
    "M": 6,
    "C": 6,
    "A": 5,
    "W": 8,
    "H": 0,
    "CR": 0
   },
   "rules": [
    "Animal",
    "Bound to an Owner",
    "Scent Hound",
    "Loyal Guardian",
    "Fierce Loyalty"
   ],
   "carry": 0,
   "animal": true
  },
  {
   "id": "cat",
   "name": "Cat",
   "page": 305,
   "stats": {
    "M": 8,
    "C": 9,
    "A": 4,
    "W": 8,
    "H": 0,
    "CR": 1
   },
   "rules": [
    "Animal",
    "Bound to an Owner",
    "Dream-Sight",
    "Small and Sure-Footed",
    "Nine Lives"
   ],
   "carry": 0,
   "animal": true
  }
 ],
 "coteries": [
  {
   "id": "the-terrible-old-man",
   "name": "The Terrible Old Man",
   "page": 308,
   "stats": {
    "M": 4,
    "C": 7,
    "A": 5,
    "W": 3,
    "H": 4,
    "CR": 6
   },
   "cap": 0,
   "carry": 3,
   "protagonist": true,
   "rules": [
    "The Leaden Council"
   ],
   "burden": "He Should Not Have Left the House",
   "design": "No One Robs Water Street",
   "strengths": {
    "choose": 2,
    "options": [
     "The Stone Gods in the Yard",
     "Centuried Spanish Gold",
     "The Old Shipmates"
    ]
   },
   "kit": {
    "choose": 1,
    "options": [
     "Revolver",
     "Derringer",
     "Trench Club",
     "Knife"
    ]
   },
   "signature": "Three Leaden Bottles, a pouch of Old Spanish Gold",
   "carryAssumed": false
  },
  {
   "id": "the-warden-of-the-high-house",
   "name": "The Warden of the High House",
   "page": 310,
   "stats": {
    "M": 5,
    "C": 8,
    "A": 4,
    "W": 4,
    "H": 2,
    "CR": 4
   },
   "cap": 0,
   "carry": 3,
   "protagonist": true,
   "rules": [
    "Paths of Sea Mist"
   ],
   "burden": "A Light Has Gone from the Eyes",
   "design": "A Guest Returns Changed",
   "strengths": {
    "choose": 2,
    "options": [
     "The Door in the Cliff",
     "Lantern in the Eaves",
     "Revels Behind the Door"
    ]
   },
   "kit": {
    "choose": 2,
    "options": [
     "Derringer",
     "Revolver",
     "Knife",
     "Walking Stick"
    ]
   },
   "signature": "The Key of the Seaward Door",
   "carryAssumed": true
  },
  {
   "id": "the-emissary",
   "name": "The Emissary",
   "page": 312,
   "stats": {
    "M": 6,
    "C": 7,
    "A": 4,
    "W": 5,
    "H": 3,
    "CR": 8
   },
   "cap": 0,
   "carry": 3,
   "protagonist": true,
   "rules": [
    "Terms of Exchange"
   ],
   "burden": "No Charity in the Stars",
   "design": "A Specimen Worth Transporting",
   "strengths": {
    "choose": 2,
    "options": [
     "Resonator of the Outer Air",
     "Braincase Transit",
     "Fungal Surgery"
    ]
   },
   "kit": {
    "choose": 2,
    "options": [
     "Semi-Automatic Pistol",
     "Derringer",
     "Revolver",
     "Knife"
    ]
   },
   "signature": "Alien Instruments",
   "carryAssumed": false,
   "note": "Heading on p.312 is misprinted as “Warden the High House”; this is the Emissary profile."
  },
  {
   "id": "the-necromancer",
   "name": "The Necromancer",
   "page": 316,
   "stats": {
    "M": 5,
    "C": 8,
    "A": 5,
    "W": 4,
    "H": 4,
    "CR": 6
   },
   "cap": 0,
   "carry": 3,
   "protagonist": true,
   "rules": [
    "The Two Black Bottles"
   ],
   "burden": "The Glass Must Not Break",
   "design": "Both Bottles Opened",
   "strengths": {
    "choose": 2,
    "options": [
     "A Third Black Bottle",
     "Memory in the Glass",
     "The Sexton’s Forgotten Formula"
    ]
   },
   "kit": {
    "choose": 2,
    "options": [
     "Revolver",
     "Derringer",
     "Ritual Dagger",
     "Knife"
    ]
   },
   "signature": "Two Black Bottles",
   "carryAssumed": true
  },
  {
   "id": "the-witch-of-walpurgis-street",
   "name": "The Witch of Walpurgis Street",
   "page": 318,
   "stats": {
    "M": 5,
    "C": 8,
    "A": 4,
    "W": 3,
    "H": 4,
    "CR": 7
   },
   "cap": 0,
   "carry": 3,
   "protagonist": true,
   "rules": [
    "Crooked Geometry"
   ],
   "burden": "Non-Euclidean Angles",
   "design": "Complete the Crooked Figure",
   "strengths": {
    "choose": 2,
    "options": [
     "The Man-Faced Familiar",
     "The Room Beyond the Wall",
     "Walpurgis Conjunction"
    ]
   },
   "kit": {
    "choose": 1,
    "options": [
     "Walking Stick",
     "Ritual Dagger"
    ]
   },
   "signature": "The Chalk of the Crooked Room",
   "carryAssumed": true
  }
 ],
 "weapons": {
  "ranged": [
   [
    "Derringer",
    "0–4\"",
    "5–8\"",
    "9+",
    "Compact, Concealed"
   ],
   [
    "Snub Nose Revolver",
    "0–6\"",
    "7–10\"",
    "7+",
    "Reload, Concealed, Compact"
   ],
   [
    "Automatic",
    "0–8\"",
    "9–16\"",
    "7+",
    "Semi-Auto"
   ],
   [
    "Revolver",
    "0–8\"",
    "9–14\"",
    "6+",
    "Reload"
   ],
   [
    "Bolt Action Rifle",
    "0–12\"",
    "13–30\"",
    "6+",
    "Accurate"
   ],
   [
    "Lever Action Rifle",
    "0–12\"",
    "13–24\"",
    "7+",
    "Reload"
   ],
   [
    "Tommy Gun",
    "0–8\"",
    "9–20\"",
    "6+",
    "Automatic, Suppressing"
   ],
   [
    "Submachine Gun",
    "0–6\"",
    "7–14\"",
    "7+",
    "Automatic, Compact"
   ],
   [
    "Trench Shotgun",
    "0–6\"",
    "7–12\"",
    "6+",
    "Brutal"
   ],
   [
    "Shotgun",
    "0–6\"",
    "7–15\"",
    "7+",
    "Brutal, Reload"
   ],
   [
    "Sawn-Off Shotgun",
    "0–4\"",
    "5–8\"",
    "6+",
    "Brutal, Reload, Compact"
   ],
   [
    "BAR",
    "0–12\"",
    "13–24\"",
    "5+",
    "Heavy, Automatic"
   ],
   [
    "Lewis Gun",
    "0–12\"",
    "13–30\"",
    "6+",
    "Heavy, Sustained, Suppressing"
   ],
   [
    "Machine Pistol",
    "0–8\"",
    "9–12\"",
    "8+",
    "Street Sweep"
   ],
   [
    "Cut-Down BAR",
    "0–10\"",
    "11–18\"",
    "6+",
    "Brutal, Street Sweep"
   ],
   [
    "Trench Broom",
    "0–8\"",
    "9–16\"",
    "7+",
    "Automatic, Suppressing, Unreliable"
   ],
   [
    "Elephant Gun",
    "0–12\"",
    "13–24\"",
    "4+",
    "Heavy, Stopping Power"
   ],
   [
    "Flamethrower",
    "0–6\"",
    "8–14\"",
    "7+",
    "Heavy, Flame"
   ]
  ],
  "melee": [
   [
    "Unarmed",
    "+0",
    "-",
    "10+",
    "Non-Lethal"
   ],
   [
    "Knife",
    "+1",
    "-",
    "7+",
    "Concealed"
   ],
   [
    "Hunting Knife",
    "+2",
    "-",
    "7+",
    "-"
   ],
   [
    "Club",
    "+1",
    "-",
    "8+",
    "Bludgeon"
   ],
   [
    "Crowbar",
    "+0",
    "-",
    "9+",
    "Bludgeon"
   ],
   [
    "Axe",
    "+2",
    "1\"",
    "6+",
    "Brutal"
   ],
   [
    "Flail",
    "+1",
    "1\"",
    "8+",
    "Bludgeon, Brutal"
   ],
   [
    "Ritual Dagger / Sickle",
    "+2",
    "-",
    "6+",
    "Sacrificial"
   ],
   [
    "Lantern",
    "+0",
    "-",
    "10+",
    "Improvised"
   ],
   [
    "Burning Torch",
    "+1",
    "-",
    "10",
    "Improvised, Flaming"
   ],
   [
    "Pitchfork",
    "+1",
    "2\"",
    "8+",
    "-"
   ],
   [
    "Shovel",
    "+0",
    "-",
    "8+",
    "-"
   ],
   [
    "Sword",
    "+3",
    "1\"",
    "5+",
    "Brutal"
   ],
   [
    "Sword Cane",
    "+1",
    "1\"",
    "6+",
    "Concealed"
   ]
  ],
  "light": [
   [
    "Torch",
    "8\"",
    "AoP",
    "+1 Investigation, bearer easier to target"
   ],
   [
    "Lantern",
    "6\"",
    "360°",
    "May be placed down"
   ],
   [
    "Burning Torch",
    "4\"",
    "360°",
    "Also a Melee weapon"
   ],
   [
    "Match/Lighter",
    "2\"",
    "360°",
    "Lasts only for current Activation"
   ]
  ],
  "aliases": {
   "Semi-Automatic": "Automatic",
   "Semi-Automatic Pistol": "Automatic",
   "Trench Gun": "Trench Shotgun",
   "Thompson SMG": "Tommy Gun",
   "Ritual Dagger": "Ritual Dagger / Sickle",
   "Ritual Sickle": "Ritual Dagger / Sickle",
   "Lighter/Matches": "Match/Lighter",
   "Matches/Lighter": "Match/Lighter",
   "Match/lighter": "Match/Lighter",
   "Bolt-Action Rifle": "Bolt Action Rifle",
   "Sawn-off Shotgun": "Sawn-Off Shotgun",
   "Cut-down BAR": "Cut-Down BAR",
   "Dagger": "Knife"
  }
 }
};
