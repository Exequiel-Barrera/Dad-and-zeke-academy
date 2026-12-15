import type {
  LearningSkill,
} from '../data/learningProfile'

import type {
  ReadingMissionSpecification,
} from './getReadingMissionSpecification'

import type {
  GeneratedReadingMission,
  GeneratedReadingQuestion,
  GeneratedStoryPage,
} from './validateReadingMission'

import type { MissionHistoryEntry } from '../data/missionHistory'

import {
  rankAdventures,
  rankQuestions,
} from './missionRepetition'

/*
  --------------------------------
  LOCAL READING MISSION GENERATOR V2
  --------------------------------

  V2 supports:

  - multiple adventure packs
  - grounded question banks
  - adaptive question mixes
  - duplicate-question protection
  - different mission selection

  Later an AI generator can use the
  same GeneratedReadingMission shape.
*/

/*
  --------------------------------
  ADVENTURE PACK TYPE
  --------------------------------
*/

type AdventurePack = {
  id: string
  title: string
  storyPages: GeneratedStoryPage[]
  questionBank: Record<
    LearningSkill,
    GeneratedReadingQuestion[]
  >
}

/*
  --------------------------------
  ADVENTURE 1
  REX AND THE MISSING BACKPACK
  --------------------------------
*/

const missingBackpackAdventure: AdventurePack = {
  id: 'missing-backpack',

  title: 'Rex and the Missing Backpack',

  storyPages: [
    {
      pageNumber: 1,
      text:
        'Rex walks through the forest and notices small footprints beside the trail.',
    },
    {
      pageNumber: 2,
      text:
        'The footprints lead Rex toward a quiet river. A little blue dinosaur is standing beside the water.',
    },
    {
      pageNumber: 3,
      text:
        'The dinosaur looks worried because its red backpack is missing. Rex decides to help search for it.',
    },
    {
      pageNumber: 4,
      text:
        'Rex finds the red backpack under a fallen branch near the river. The little dinosaur smiles and thanks him.',
    },
  ],

  questionBank: {
   vocabulary: [
  {
    id: 'backpack-vocabulary-1',
    skill: 'vocabulary',
    question:
      'What does worried mean in the story?',
    choices: [
      'Feeling concerned about something',
      'Feeling very sleepy',
      'Feeling excited about a game',
    ],
    correctAnswerIndex: 0,
    evidence: {
      storyPage: 3,
      excerpt:
        'The dinosaur looks worried because its red backpack is missing.',
      explanation:
        'The missing backpack helps explain why the dinosaur feels worried.',
    },
  },
  {
    id: 'backpack-vocabulary-2',
    skill: 'vocabulary',
    question:
      'What does quiet mean when describing the river?',
    choices: [
      'Not making much noise',
      'Very crowded',
      'Flying through the sky',
    ],
    correctAnswerIndex: 0,
    evidence: {
      storyPage: 2,
      excerpt:
        'The footprints lead Rex toward a quiet river.',
      explanation:
        'Quiet describes something that is not making much noise.',
    },
  },
  {
    id: 'backpack-vocabulary-3',
    skill: 'vocabulary',
    question:
      'What does footprints mean in the story?',
    choices: [
      'Marks left by feet on the ground',
      'Small trees beside a river',
      'Sounds made by dinosaurs',
    ],
    correctAnswerIndex: 0,
    evidence: {
      storyPage: 1,
      excerpt:
        'Rex walks through the forest and notices small footprints beside the trail.',
      explanation:
        'Footprints are marks left on the ground by feet.',
    },
  },
],

    'reading-comprehension': [
      {
        id: 'backpack-comprehension-1',
        skill: 'reading-comprehension',
        question:
          'What did Rex find under the fallen branch?',
        choices: [
          'The red backpack',
          'A yellow ball',
          'A green hat',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 4,
          excerpt:
            'Rex finds the red backpack under a fallen branch near the river.',
          explanation:
            'Page 4 directly tells us what Rex found.',
        },
      },
      {
        id: 'backpack-comprehension-2',
        skill: 'reading-comprehension',
        question:
          'Where was the little blue dinosaur standing?',
        choices: [
          'Beside the water',
          'Inside a cave',
          'On a mountain',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 2,
          excerpt:
            'A little blue dinosaur is standing beside the water.',
          explanation:
            'Page 2 directly gives the dinosaur’s location.',
        },
      },
    ],

    sequencing: [
      {
        id: 'backpack-sequencing-1',
        skill: 'sequencing',
        question:
          'What happened before Rex found the backpack?',
        choices: [
          'Rex decided to help search for it',
          'The dinosaur thanked Rex',
          'Rex went home',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 3,
          excerpt:
            'Rex decides to help search for it.',
          explanation:
            'Rex decides to search on page 3 before finding the backpack on page 4.',
        },
      },
      {
        id: 'backpack-sequencing-2',
        skill: 'sequencing',
        question:
          'What did Rex notice first?',
        choices: [
          'Small footprints',
          'The red backpack',
          'A fallen branch',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 1,
          excerpt:
            'Rex walks through the forest and notices small footprints beside the trail.',
          explanation:
            'The footprints are the first clue Rex notices.',
        },
      },
    ],

    inference: [
      {
        id: 'backpack-inference-1',
        skill: 'inference',
        question:
          'Why did the little dinosaur smile at the end?',
        choices: [
          'Because Rex found the missing backpack',
          'Because it started raining',
          'Because Rex lost the footprints',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 4,
          excerpt:
            'The little dinosaur smiles and thanks him.',
          explanation:
            'The dinosaur smiles after Rex finds its missing backpack, so we can infer that it is happy.',
        },
      },
      {
        id: 'backpack-inference-2',
        skill: 'inference',
        question:
          'Why did Rex follow the footprints?',
        choices: [
          'They could lead him to something',
          'He wanted to erase them',
          'He was looking for a place to sleep',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 2,
          excerpt:
            'The footprints lead Rex toward a quiet river.',
          explanation:
            'The footprints act as a clue that leads Rex farther into the forest.',
        },
      },
      {
  id: 'backpack-inference-3',
  skill: 'inference',
  question:
    'Why did Rex decide to help the little dinosaur?',
  choices: [
    'Because the dinosaur was worried about its missing backpack',
    'Because Rex wanted to go swimming',
    'Because the dinosaur wanted to race',
  ],
  correctAnswerIndex: 0,
  evidence: {
    storyPage: 3,
    excerpt:
      'The dinosaur looks worried because its red backpack is missing. Rex decides to help search for it.',
    explanation:
      'The dinosaur is worried about its missing backpack, which gives Rex a reason to help.',
  },
},
    ],

    'sentence-building': [
      {
        id: 'backpack-sentence-1',
        skill: 'sentence-building',
        question:
          'Which sentence correctly describes what Rex found?',
        choices: [
          'Rex found the red backpack.',
          'Rex backpack red found.',
          'Found Rex backpack the red.',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 4,
          excerpt:
            'Rex finds the red backpack under a fallen branch near the river.',
          explanation:
            'The story gives the information needed to build the sentence correctly.',
        },
      },
      {
        id: 'backpack-sentence-2',
        skill: 'sentence-building',
        question:
          'Which sentence correctly describes the dinosaur?',
        choices: [
          'The dinosaur looks worried.',
          'Dinosaur worried the looks.',
          'Looks the dinosaur worried the.',
        ],
        correctAnswerIndex: 0,
        evidence: {
          storyPage: 3,
          excerpt:
            'The dinosaur looks worried because its red backpack is missing.',
          explanation:
            'The story provides the words needed to form a clear sentence.',
        },
      },
    ],
  },
}

/*
  --------------------------------
  ADVENTURE 2
  REX AND THE RIVER CROSSING
  --------------------------------
*/

const riverCrossingAdventure: AdventurePack = {
  id: 'river-crossing',

  title: 'Rex and the River Crossing',

  storyPages: [
    {
      pageNumber: 1,
      text:
        'Rex follows a forest path until he reaches a wide river blocking the trail.',
    },
    {
      pageNumber: 2,
      text:
        'Rex looks carefully and notices three flat stones rising above the water.',
    },
    {
      pageNumber: 3,
      text:
        'Rex steps slowly from one stone to the next. He keeps his balance and reaches the other side.',
    },
    {
      pageNumber: 4,
      text:
        'Across the river, Rex discovers a sunny meadow filled with yellow flowers. He is proud that he crossed safely.',
    },
  ],

  questionBank: {
  vocabulary: [
    {
      id: 'river-vocabulary-1',
      skill: 'vocabulary',
      question:
        'What does wide mean when describing the river?',
      choices: [
        'Stretching a long way from side to side',
        'Very tiny',
        'Completely dry',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'Rex follows a forest path until he reaches a wide river blocking the trail.',
        explanation:
          'Wide describes how far the river stretches from one side to the other.',
      },
    },
    {
      id: 'river-vocabulary-2',
      skill: 'vocabulary',
      question:
        'What does balance mean in the story?',
      choices: [
        'Staying steady without falling',
        'Running very quickly',
        'Making a loud sound',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'He keeps his balance and reaches the other side.',
        explanation:
          'Balance means staying steady without falling.',
      },
    },
    {
      id: 'river-vocabulary-3',
      skill: 'vocabulary',
      question:
        'What does flat mean when describing the stones?',
      choices: [
        'Having a level surface',
        'Covered with tall spikes',
        'Moving very quickly',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex looks carefully and notices three flat stones rising above the water.',
        explanation:
          'Flat describes the level surface of the stones.',
      },
    },
  ],

  'reading-comprehension': [
    {
      id: 'river-comprehension-1',
      skill: 'reading-comprehension',
      question:
        'What did Rex use to cross the river?',
      choices: [
        'Three flat stones',
        'A wooden boat',
        'A rope bridge',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex looks carefully and notices three flat stones rising above the water.',
        explanation:
          'The stones provide Rex with a way across the river.',
      },
    },
    {
      id: 'river-comprehension-2',
      skill: 'reading-comprehension',
      question:
        'What did Rex do as he moved across the stones?',
      choices: [
        'He stepped slowly from one stone to the next',
        'He jumped into the water',
        'He ran back into the forest',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'Rex steps slowly from one stone to the next.',
        explanation:
          'Page 3 directly tells us how Rex moved across the stones.',
      },
    },
    {
      id: 'river-comprehension-3',
      skill: 'reading-comprehension',
      question:
        'What was blocking the forest trail?',
      choices: [
        'A wide river',
        'A fallen tree',
        'A large dinosaur',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'Rex follows a forest path until he reaches a wide river blocking the trail.',
        explanation:
          'Page 1 directly tells us that the river was blocking the trail.',
      },
    },
  ],

  sequencing: [
    {
      id: 'river-sequencing-1',
      skill: 'sequencing',
      question:
        'What did Rex do before stepping onto the stones?',
      choices: [
        'He noticed the stones',
        'He reached the meadow',
        'He picked the flowers',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex looks carefully and notices three flat stones rising above the water.',
        explanation:
          'Rex notices the stones before he begins crossing them.',
      },
    },
    {
      id: 'river-sequencing-2',
      skill: 'sequencing',
      question:
        'What happened after Rex noticed the stones?',
      choices: [
        'He stepped from one stone to the next',
        'He found the river for the first time',
        'He walked back home',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'Rex steps slowly from one stone to the next.',
        explanation:
          'Rex notices the stones on page 2 and begins crossing them on page 3.',
      },
    },
    {
      id: 'river-sequencing-3',
      skill: 'sequencing',
      question:
        'What happened first in the story?',
      choices: [
        'Rex reached a river blocking the trail',
        'Rex crossed the stepping stones',
        'Rex reached the other side',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'Rex follows a forest path until he reaches a wide river blocking the trail.',
        explanation:
          'Finding the river is the first of these events in the story.',
      },
    },
  ],

  inference: [
    {
      id: 'river-inference-1',
      skill: 'inference',
      question:
        'Why did Rex step slowly across the stones?',
      choices: [
        'He wanted to cross safely',
        'He wanted to make a big splash',
        'He wanted to move the stones',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'Rex steps slowly from one stone to the next. He keeps his balance and reaches the other side.',
        explanation:
          'Moving slowly and keeping his balance suggest that Rex is trying to cross safely.',
      },
    },
    {
      id: 'river-inference-2',
      skill: 'inference',
      question:
        'Why did Rex look carefully at the river?',
      choices: [
        'He was looking for a safe way across',
        'He wanted to find a place to sleep',
        'He was trying to hide the river',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex looks carefully and notices three flat stones rising above the water.',
        explanation:
          'Looking carefully before noticing the stones suggests Rex was searching for a way across.',
      },
    },
    {
      id: 'river-inference-3',
      skill: 'inference',
      question:
        'Why were the flat stones useful to Rex?',
      choices: [
        'They gave him a way across the water',
        'They made the river disappear',
        'They showed him where to sleep',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex looks carefully and notices three flat stones rising above the water.',
        explanation:
          'Because the stones rise above the water, Rex can use them to cross the river.',
      },
    },
  ],

  'sentence-building': [
    {
      id: 'river-sentence-1',
      skill: 'sentence-building',
      question:
        'Which sentence correctly describes Rex crossing?',
      choices: [
        'Rex steps across the stones.',
        'Rex stones across steps the.',
        'Steps the Rex stones across.',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'Rex steps slowly from one stone to the next.',
        explanation:
          'The story gives us the words needed to make a clear sentence about Rex crossing.',
      },
    },
    {
      id: 'river-sentence-2',
      skill: 'sentence-building',
      question:
        'Which sentence correctly describes what Rex noticed?',
      choices: [
        'Rex noticed three flat stones.',
        'Three Rex noticed stones flat.',
        'Flat noticed Rex stones three.',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex looks carefully and notices three flat stones rising above the water.',
        explanation:
          'The story provides the information needed to build the sentence correctly.',
      },
    },
    {
      id: 'river-sentence-3',
      skill: 'sentence-building',
      question:
        'Which sentence correctly describes the river?',
      choices: [
        'A wide river blocked the trail.',
        'River wide the trail blocked a.',
        'Blocked river a the wide trail.',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'Rex follows a forest path until he reaches a wide river blocking the trail.',
        explanation:
          'The story gives us the information needed to form a clear sentence.',
      },
    },
  ],
},
}
/*
  --------------------------------
  ADVENTURE 3
  REX AND THE HIDDEN DINOSAUR TRACKS
  --------------------------------
*/

const dinosaurTracksAdventure: AdventurePack = {
  id: 'dinosaur-tracks',

  title: 'Rex and the Hidden Dinosaur Tracks',

  storyPages: [
    {
      pageNumber: 1,
      text:
        'After the rain, Rex explores the forest and spots large footprints pressed into the soft mud.',
    },
    {
      pageNumber: 2,
      text:
        'Rex follows the tracks past tall ferns. Some tracks are deep, while others are faint and difficult to see.',
    },
    {
      pageNumber: 3,
      text:
        'The tracks lead Rex to a peaceful clearing. He hears leaves rustling behind a large bush.',
    },
    {
      pageNumber: 4,
      text:
        'A friendly triceratops walks out from behind the bush. Rex realizes that he has discovered who made the tracks.',
    },
  ],

  questionBank: {
  vocabulary: [
    {
      id: 'tracks-vocabulary-1',
      skill: 'vocabulary',
      question:
        'What does faint mean when describing the tracks?',
      choices: [
        'Difficult to see clearly',
        'Extremely loud',
        'Brightly glowing',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Some tracks are deep, while others are faint and difficult to see.',
        explanation:
          'The story explains faint by saying those tracks are difficult to see.',
      },
    },
    {
      id: 'tracks-vocabulary-2',
      skill: 'vocabulary',
      question:
        'What does peaceful mean when describing the clearing?',
      choices: [
        'Calm and quiet',
        'Busy and noisy',
        'Cold and frozen',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'The tracks lead Rex to a peaceful clearing.',
        explanation:
          'Peaceful describes a place that feels calm and quiet.',
      },
    },
    {
      id: 'tracks-vocabulary-3',
      skill: 'vocabulary',
      question:
        'What does pressed mean when describing the footprints?',
      choices: [
        'Pushed firmly into something',
        'Flying above the ground',
        'Washed completely away',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'After the rain, Rex explores the forest and spots large footprints pressed into the soft mud.',
        explanation:
          'Pressed means the footprints were pushed firmly into the soft mud.',
      },
    },
  ],

  'reading-comprehension': [
    {
      id: 'tracks-comprehension-1',
      skill: 'reading-comprehension',
      question:
        'Where did Rex first see the footprints?',
      choices: [
        'In the soft mud',
        'On a wooden bridge',
        'Inside a cave',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'After the rain, Rex explores the forest and spots large footprints pressed into the soft mud.',
        explanation:
          'Page 1 directly tells us where Rex sees the footprints.',
      },
    },
    {
      id: 'tracks-comprehension-2',
      skill: 'reading-comprehension',
      question:
        'What did Rex follow past the tall ferns?',
      choices: [
        'The tracks',
        'A river',
        'A butterfly',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex follows the tracks past tall ferns.',
        explanation:
          'Page 2 directly tells us that Rex follows the tracks.',
      },
    },
    {
      id: 'tracks-comprehension-3',
      skill: 'reading-comprehension',
      question:
        'What did Rex hear behind the large bush?',
      choices: [
        'Leaves rustling',
        'Water splashing',
        'A bell ringing',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'He hears leaves rustling behind a large bush.',
        explanation:
          'Page 3 directly tells us what Rex hears behind the bush.',
      },
    },
  ],

  sequencing: [
    {
      id: 'tracks-sequencing-1',
      skill: 'sequencing',
      question:
        'What did Rex do after seeing the footprints?',
      choices: [
        'He followed the tracks',
        'He crossed a river',
        'He went to sleep',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex follows the tracks past tall ferns.',
        explanation:
          'Following the tracks happens after Rex first discovers them.',
      },
    },
    {
      id: 'tracks-sequencing-2',
      skill: 'sequencing',
      question:
        'What happened after Rex followed the tracks past the ferns?',
      choices: [
        'The tracks led him to a clearing',
        'He found a red backpack',
        'He returned home',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'The tracks lead Rex to a peaceful clearing.',
        explanation:
          'The clearing comes after Rex follows the tracks past the ferns.',
      },
    },
    {
      id: 'tracks-sequencing-3',
      skill: 'sequencing',
      question:
        'What happened first in the story?',
      choices: [
        'Rex spotted footprints in the mud',
        'Rex heard leaves rustling',
        'Rex reached the clearing',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'After the rain, Rex explores the forest and spots large footprints pressed into the soft mud.',
        explanation:
          'Spotting the footprints is the first of these events.',
      },
    },
  ],

  inference: [
    {
      id: 'tracks-inference-1',
      skill: 'inference',
      question:
        'Why were the footprints easy to make after the rain?',
      choices: [
        'The mud was soft',
        'The ground was made of stone',
        'The forest had disappeared',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'After the rain, Rex explores the forest and spots large footprints pressed into the soft mud.',
        explanation:
          'Soft mud can easily hold footprints, so the rain helped create visible tracks.',
      },
    },
    {
      id: 'tracks-inference-2',
      skill: 'inference',
      question:
        'Why might some tracks be difficult for Rex to follow?',
      choices: [
        'Some of the tracks were faint',
        'The tracks were flying',
        'There were no tracks at all',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Some tracks are deep, while others are faint and difficult to see.',
        explanation:
          'Faint tracks are harder to see, so they would be harder to follow.',
      },
    },
    {
      id: 'tracks-inference-3',
      skill: 'inference',
      question:
        'Why might Rex look toward the large bush?',
      choices: [
        'He heard leaves rustling behind it',
        'He wanted to plant a flower',
        'He forgot where the tracks were',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'He hears leaves rustling behind a large bush.',
        explanation:
          'Hearing the leaves move gives Rex a reason to pay attention to the bush.',
      },
    },
  ],

  'sentence-building': [
    {
      id: 'tracks-sentence-1',
      skill: 'sentence-building',
      question:
        'Which sentence correctly describes the tracks?',
      choices: [
        'Rex follows the tracks.',
        'Rex tracks follows the.',
        'Tracks the Rex follows.',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 2,
        excerpt:
          'Rex follows the tracks past tall ferns.',
        explanation:
          'The story gives us the information needed to make a clear sentence.',
      },
    },
    {
      id: 'tracks-sentence-2',
      skill: 'sentence-building',
      question:
        'Which sentence correctly describes what Rex found?',
      choices: [
        'Rex found large footprints.',
        'Large Rex footprints found.',
        'Footprints found Rex large.',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 1,
        excerpt:
          'After the rain, Rex explores the forest and spots large footprints pressed into the soft mud.',
        explanation:
          'The story provides the information needed to build the sentence correctly.',
      },
    },
    {
      id: 'tracks-sentence-3',
      skill: 'sentence-building',
      question:
        'Which sentence correctly describes the clearing?',
      choices: [
        'Rex reached a peaceful clearing.',
        'Peaceful Rex clearing a reached.',
        'Clearing reached peaceful Rex a.',
      ],
      correctAnswerIndex: 0,
      evidence: {
        storyPage: 3,
        excerpt:
          'The tracks lead Rex to a peaceful clearing.',
        explanation:
          'The story gives us the information needed to form a clear sentence.',
      },
    },
  ],
},
}
/*
  --------------------------------
  AVAILABLE ADVENTURES
  --------------------------------
*/

const adventurePacks: AdventurePack[] = [
  missingBackpackAdventure,
  riverCrossingAdventure,
  dinosaurTracksAdventure,
]

/*
  --------------------------------
  SELECT ADVENTURE
  --------------------------------

  For now we rotate through the local
  adventure packs using the learner's
  completed-reading count represented
  by the specification's reading level
  and requested structure.

  A mission number can be added later
  when we connect generated missions
  directly to Reading Forest.

  Using a deterministic value here
  also keeps React renders stable.
*/

function selectAdventure(
  seed: number,
  specification: ReadingMissionSpecification,
  history: MissionHistoryEntry[],
): AdventurePack {
  const eligibleAdventures = adventurePacks.filter(
    (adventure) => {
      if (
        adventure.storyPages.length <
        specification.storyPages
      ) {
        return false
      }

      return specification.questionRules.every((rule) => {
        const eligibleQuestions = adventure.questionBank[
          rule.skill
        ].filter(
          (question) =>
            question.evidence.storyPage <=
            specification.storyPages,
        )

        return eligibleQuestions.length >= rule.count
      })
    },
  )

  if (eligibleAdventures.length === 0) {
    throw new Error(
      'No adventure can satisfy the mission specification.',
    )
  }

  const safeSeed = Number.isFinite(seed)
    ? Math.abs(Math.floor(seed))
    : 0

  const index = safeSeed % eligibleAdventures.length

  const rotatedAdventures = [
    ...eligibleAdventures.slice(index),
    ...eligibleAdventures.slice(0, index),
  ]

  const rankedAdventures = rankAdventures(
    rotatedAdventures,
    history,
  )

  return rankedAdventures[0]
}
/*
  --------------------------------
  CREATE STORY PAGES
  --------------------------------
*/

function createStoryPages(
  adventure: AdventurePack,
  specification: ReadingMissionSpecification,
): GeneratedStoryPage[] {
  /*
    Only use the number of pages
    requested by the specification.
  */

  return adventure.storyPages
    .slice(0, specification.storyPages)
    .map((page, index) => ({
      pageNumber: index + 1,
      text: page.text,
    }))
}

/*
  --------------------------------
  CREATE QUESTIONS
  --------------------------------
*/

function createQuestions(
  adventure: AdventurePack,
  specification: ReadingMissionSpecification,
  history: MissionHistoryEntry[],
): GeneratedReadingQuestion[] {
  const questions: GeneratedReadingQuestion[] = []

  const selectedQuestionIds = new Set<string>()

  const availableStoryPages = specification.storyPages

  for (const rule of specification.questionRules) {
    const skillQuestions =
      adventure.questionBank[rule.skill]

    const eligibleQuestions = skillQuestions.filter(
      (question) =>
        question.evidence.storyPage <= availableStoryPages &&
        !selectedQuestionIds.has(question.id),
    )

    const rankedQuestions = rankQuestions(
      eligibleQuestions,
      history,
    )

    const selectedQuestions = rankedQuestions.slice(
      0,
      rule.count,
    )

    for (const question of selectedQuestions) {
      selectedQuestionIds.add(question.id)

      questions.push({
        ...question,

        choices: [...question.choices],

        evidence: {
          ...question.evidence,
        },
      })
    }
  }

  return questions
}
/*
  --------------------------------
  GENERATE READING MISSION
  --------------------------------
*/

export function generateReadingMission(
  specification: ReadingMissionSpecification,
  seed = 0,
  history: MissionHistoryEntry[] = [],
): GeneratedReadingMission {
  const adventure = selectAdventure(
    seed,
    specification,
    history,
  )

  const storyPages = createStoryPages(
    adventure,
    specification,
  )

  const questions = createQuestions(
    adventure,
    specification,
    history,
  )

  return {
    title: adventure.title,
    storyPages,
    questions,
  }
}