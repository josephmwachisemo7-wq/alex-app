import type {LessonItem} from '../types';

export const LESSONS: LessonItem[] = [
  {
    id: 'lesson-listening',
    number: '01',
    title: 'Listening to understand, not to perform',
    summary: 'Calm conversations come from tracking what the other person actually meant instead of rehearsing your next clever line.',
    duration: '3 min read',
    keyTakeaways: [
      'Mirror one specific detail before adding your own story.',
      'Resist jumping in immediately with advice unless they ask for it.',
      'A short pause before replying signals presence rather than hesitation.',
    ],
    avoidClaimNote: 'Listening does not guarantee chemistry—it simply helps you connect honestly with people who are a good fit.',
    dialogueComparison: {
      instead: [
        {speaker: 'them', text: 'I’ve been exhausted lately trying to switch careers.'},
        {speaker: 'you', text: 'Oh yeah, I switched jobs once too. You should definitely update your portfolio first.'},
      ],
      tryThis: [
        {speaker: 'them', text: 'I’ve been exhausted lately trying to switch careers.'},
        {speaker: 'you', text: 'That sounds draining. What part of the switch has been taking the most energy?'},
      ],
      explanation: 'The second reply keeps the spotlight on their experience and gives them room to share what actually feels heavy.',
    },
    rolePlay: {
      prompt: 'You’re texting someone you enjoy talking to. They mention feeling overwhelmed by family plans this weekend.',
      theirLine: 'Honestly I love them, I just don’t have the social battery for three full days together.',
      options: [
        {
          id: 'l1-opt-a',
          label: 'Reflect first',
          message: 'That makes complete sense—caring about people and still needing quiet time can both be true. Hope you get a pocket of calm in there.',
          outcome: 'warm',
          theirReply: 'Yes! Exactly that. It feels good to say it out loud without feeling guilty.',
          feedback: 'Validating their mixed feelings without lecturing makes conversation feel safe and unhurried.',
        },
        {
          id: 'l1-opt-b',
          label: 'Fix it immediately',
          message: 'You should just tell them you’re busy and skip Sunday.',
          outcome: 'neutral',
          theirReply: 'Ha, not really that simple for me, but thanks.',
          feedback: 'Unsolicited advice can feel dismissive when someone just wanted to be heard.',
        },
        {
          id: 'l1-opt-c',
          label: 'Turn it back to yourself',
          message: 'Same, my cousins always stress me out too. Wait until you hear what happened last month.',
          outcome: 'neutral',
          theirReply: 'Oh wow, sounds rough.',
          feedback: 'Sharing briefly can build rapport later, but jumping straight to your story cuts theirs short.',
        },
      ],
    },
  },
  {
    id: 'lesson-open-questions',
    number: '02',
    title: 'Asking open-ended questions naturally',
    summary: 'Replace interview-style yes/no checks with light invitations to share stories, opinions, and preferences.',
    duration: '3 min read',
    keyTakeaways: [
      'Prefer “what” or “how” over rapid-fire yes/no checklists.',
      'Ask one question at a time so replying feels effortless.',
      'Share a tiny detail of your own so it feels mutual, not like an interrogation.',
    ],
    avoidClaimNote: 'Good questions open doors; they never force someone who isn’t interested to open up.',
    dialogueComparison: {
      instead: [
        {speaker: 'you', text: 'Did you have a good trip?'},
        {speaker: 'them', text: 'Yeah it was great!'},
        {speaker: 'you', text: 'Nice. Was the weather good?'},
      ],
      tryThis: [
        {speaker: 'you', text: 'What ended up surprising you most about the trip?'},
        {speaker: 'them', text: 'Honestly how peaceful the mornings were—I’m usually not a morning person.'},
      ],
      explanation: 'Specific curiosity invites a story instead of a one-word confirmation.',
    },
    rolePlay: {
      prompt: 'They just mentioned they started learning to draw on weekends.',
      theirLine: 'Picked up a cheap sketchbook last month and I’ve been doodling at the park.',
      options: [
        {
          id: 'l2-opt-a',
          label: 'Ask about what they enjoy',
          message: 'I love that. What kinds of things do you find yourself drawing most often?',
          outcome: 'warm',
          theirReply: 'Mostly weird tree shapes and coffee cups—way harder than I thought!',
          feedback: 'Invites a playful, concrete answer while showing genuine interest in their choice.',
        },
        {
          id: 'l2-opt-b',
          label: 'Closed yes/no question',
          message: 'Cool, are you good at it?',
          outcome: 'neutral',
          theirReply: 'Not really haha.',
          feedback: 'Evaluating ability too early creates pressure instead of curiosity.',
        },
        {
          id: 'l2-opt-c',
          label: 'Too many questions at once',
          message: 'Nice! What kind of pencils do you use? How long do you go? Have you taken a class? Can I see?',
          outcome: 'neutral',
          theirReply: 'Just a regular pen, haven’t thought that much about it.',
          feedback: 'Stacking four questions turns a relaxed chat into homework.',
        },
      ],
    },
  },
  {
    id: 'lesson-social-cues',
    number: '03',
    title: 'Reading social cues without guessing wildly',
    summary: 'Notice steady patterns of warmth and reciprocity—not single delayed texts or imaginary hidden codes.',
    duration: '4 min read',
    keyTakeaways: [
      'Mutual effort shows up through follow-up questions and alternative plans, not just politeness.',
      'One busy afternoon means nothing; a consistent pattern of one-word replies signals low availability.',
      'When unsure, calm clarity beats hours of over-analyzing punctuation.',
    ],
    avoidClaimNote: 'Nobody can read minds from a screen. Look gently at patterns, and respect people’s words.',
    dialogueComparison: {
      instead: [
        {speaker: 'them', text: 'Sorry, crazy week—can’t make Thursday.'},
        {speaker: 'you', text: 'Are you sure? We could do Wednesday, Friday, Saturday, or late Sunday?'},
      ],
      tryThis: [
        {speaker: 'them', text: 'Sorry, crazy week—can’t make Thursday.'},
        {speaker: 'you', text: 'No worries at all! Let me know if another day feels better once things calm down.'},
      ],
      explanation: 'Leaving the ball kindly in their court tells you whether interest is mutual without crowding them.',
    },
    rolePlay: {
      prompt: 'You invited someone to hang out twice. Both times they said they were busy and didn’t propose another time.',
      theirLine: 'Ah sorry, this weekend is packed too!',
      options: [
        {
          id: 'l3-opt-a',
          label: 'Graceful step back',
          message: 'No problem at all—hope it’s a good weekend. Feel free to reach out whenever your schedule opens up.',
          outcome: 'boundary',
          theirReply: 'Thanks for understanding, I appreciate it!',
          feedback: 'Dignified, warm, and zero pressure. If they’re interested, they now have a clear opening to initiate.',
        },
        {
          id: 'l3-opt-b',
          label: 'Keep proposing dates',
          message: 'What about next Tuesday? Or Thursday night? Even just 20 minutes?',
          outcome: 'neutral',
          theirReply: 'Hmm maybe, I’ll have to see.',
          feedback: 'Repeatedly narrowing options puts someone who may be trying to say no softly in an uncomfortable spot.',
        },
        {
          id: 'l3-opt-c',
          label: 'Sarcastic remark',
          message: 'Guess you’re just way too popular for me haha.',
          outcome: 'neutral',
          theirReply: 'Sorry you feel that way.',
          feedback: 'Guilt-tinged humor pushes people further away and rarely reflects the calm confidence you want to bring.',
        },
      ],
    },
  },
  {
    id: 'lesson-respectful-flirting',
    number: '04',
    title: 'Respectful flirting in your own voice',
    summary: 'Flirting works best as light, honest warmth—letting someone know you enjoy them without pressure or exaggerated lines.',
    duration: '3 min read',
    keyTakeaways: [
      'Start subtle: a sincere compliment plus steady eye contact or a warm tone.',
      'Stay proportional to how well you know each other.',
      'You never need to act like a louder or slicker version of yourself.',
    ],
    avoidClaimNote: 'Respectful interest won’t appeal to everyone—and it isn’t supposed to. It filters kindly for mutual enthusiasm.',
    dialogueComparison: {
      instead: [
        {speaker: 'you', text: 'You’re honestly the most attractive person I’ve ever seen, I bet everyone tries to talk to you.'},
      ],
      tryThis: [
        {speaker: 'you', text: 'I’ve been really looking forward to catching up with you today—you always make things feel brighter.'},
      ],
      explanation: 'Personal, grounded warmth feels trustworthy and easy to smile at.',
    },
    rolePlay: {
      prompt: 'You’ve had two great coffee chats with someone and want to express gentle romantic interest.',
      theirLine: 'I always lose track of time when we talk!',
      options: [
        {
          id: 'l4-opt-a',
          label: 'Match the warmth plainly',
          message: 'Same here—I really enjoy being around you. Would love to make our next one an actual dinner date if you’re into that.',
          outcome: 'warm',
          theirReply: 'I’d genuinely like that. Let’s plan something for next week.',
          feedback: 'Clear, grounded, and honors the moment without turning it into a rehearsed speech.',
        },
        {
          id: 'l4-opt-b',
          label: 'Hide behind cynicism',
          message: 'Yeah well I’m pretty entertaining, hard to avoid.',
          outcome: 'neutral',
          theirReply: 'Haha sure.',
          feedback: 'Self-focused bravado misses a genuine chance to express real appreciation.',
        },
        {
          id: 'l4-opt-c',
          label: 'Leap too far ahead',
          message: 'Honestly I think we’re basically soulmates already.',
          outcome: 'neutral',
          theirReply: 'Oh—that feels a little fast for me.',
          feedback: 'Oversized claims early on create pressure instead of calm curiosity.',
        },
      ],
    },
  },
  {
    id: 'lesson-boundaries',
    number: '05',
    title: 'Accepting boundaries and rejection gracefully',
    summary: 'How you respond to a “no” is one of the clearest reflections of your self-respect and care for others.',
    duration: '3 min read',
    keyTakeaways: [
      'A polite “no” is not a puzzle to solve or a debate to win.',
      'Thank them for honesty, keep it short, and do not demand a reason.',
      'Give yourself private kindness afterward—disappointment is normal, taking it out on them isn’t.',
    ],
    avoidClaimNote: 'Feeling stung after rejection is human. Maturity is pausing long enough to respond with steadiness.',
    dialogueComparison: {
      instead: [
        {speaker: 'them', text: 'I’ve enjoyed chatting, but I don’t feel a romantic spark.'},
        {speaker: 'you', text: 'Are you sure? We haven’t even hung out enough yet. What did I do wrong?'},
      ],
      tryThis: [
        {speaker: 'them', text: 'I’ve enjoyed chatting, but I don’t feel a romantic spark.'},
        {speaker: 'you', text: 'Thank you for telling me honestly. I’ve enjoyed getting to know you too—take good care!'},
      ],
      explanation: 'Accepting their answer cleanly preserves dignity for both people and avoids pressure.',
    },
    rolePlay: {
      prompt: 'After a date you felt good about, they send an honest message declining a second one.',
      theirLine: 'Hey, I had a nice time on Friday, but I don’t think we’re the right romantic fit. Wishing you the best.',
      options: [
        {
          id: 'l5-opt-a',
          label: 'Steady, kind closure',
          message: 'Thanks for letting me know clearly—I enjoyed meeting you too. Wishing you all the best as well.',
          outcome: 'boundary',
          theirReply: 'Thank you, I really appreciate your kindness.',
          feedback: 'Calm, respectful closure. You protect both their comfort and your own self-respect.',
        },
        {
          id: 'l5-opt-b',
          label: 'Ask them to explain',
          message: 'Can you at least tell me specifically why? I really felt a connection.',
          outcome: 'neutral',
          theirReply: 'There isn’t a specific flaw, it’s just a feeling.',
          feedback: 'Pressing for justification rarely gives peace and asks the other person to comfort you through rejecting you.',
        },
        {
          id: 'l5-opt-c',
          label: 'Insult or minimize',
          message: 'Honestly I wasn’t that into it either.',
          outcome: 'neutral',
          theirReply: 'Okay, take care.',
          feedback: 'Pretending you didn’t care can feel protective in the moment, but honesty and grace feel better later.',
        },
      ],
    },
  },
];
