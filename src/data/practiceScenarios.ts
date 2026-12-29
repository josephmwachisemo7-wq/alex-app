import type {PracticeModeId, PracticeScenario, ToneId} from '../types';

export const TONE_OPTIONS: {id: ToneId; label: string; summary: string}[] = [
  {id: 'warm', label: 'Warm', summary: 'Approachable and appreciative without overdoing it.'},
  {id: 'playful', label: 'Playful', summary: 'Light humor and ease, keeping things grounded.'},
  {id: 'direct', label: 'Direct', summary: 'Clear, simple, and respectful of their time.'},
  {id: 'calm', label: 'Calm', summary: 'Unrushed, steady, and low-pressure.'},
];

export const PRACTICE_MODES: {id: PracticeModeId; label: string; description: string}[] = [
  {id: 'starting', label: 'Starting a conversation', description: 'Open naturally from shared context.'},
  {id: 'keeping', label: 'Keeping it going', description: 'Move past small talk with genuine curiosity.'},
  {id: 'asking-out', label: 'Asking someone out', description: 'Express clear interest with an easy exit.'},
  {id: 'replying', label: 'Replying to messages', description: 'Respond thoughtfully without overthinking.'},
  {id: 'awkward', label: 'Handling awkward moments', description: 'Recover gracefully or accept a “no.”'},
];

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'start-shared-event',
    mode: 'starting',
    title: 'After meeting briefly at an event',
    context: 'You chatted for a few minutes at a friend’s gathering or local meetup and exchanged numbers.',
    placeholderNote: 'Swap in the specific detail you genuinely remember about their story or interest.',
    variants: {
      warm: {
        tone: 'warm',
        template: 'Hey [Name], it was really nice meeting you at [event]. I kept thinking about what you said about [topic]—how did that turn out?',
        whyItWorks: 'Refers to a real detail from your conversation instead of sending a vague “hey,” which makes replying effortless.',
        gentleNote: 'Sending once and leaving space shows quiet confidence.',
      },
      playful: {
        tone: 'playful',
        template: 'Hey [Name] — good meeting you at [event]. Still deciding if your take on [topic] was brave or brilliant.',
        whyItWorks: 'Adds a light smile while staying anchored in a real shared moment.',
        gentleNote: 'Only use teasing if you already felt an easy rapport in person.',
      },
      direct: {
        tone: 'direct',
        template: 'Hi [Name], really enjoyed talking with you at [event]. Would love to continue that conversation about [topic] sometime.',
        whyItWorks: 'Clear, honest, and respectful of their energy—no guessing games.',
        gentleNote: 'A warm, straightforward opener stands out because it is easy to answer.',
      },
      calm: {
        tone: 'calm',
        template: 'Hey [Name], hope your week is off to an easy start. It was great catching up with you at [event].',
        whyItWorks: 'No pressure to write a long reply right away; simply keeps the door open.',
        gentleNote: 'Pair with a small question only if you genuinely want to hear their answer.',
      },
    },
    practiceFollowUps: [
      {
        id: 'start-fu-1',
        label: 'They reply enthusiastically',
        theirReply: 'Hey! So nice hearing from you—it actually went really well, better than I expected!',
        coachNote: 'Match their energy and ask one open-ended question about the highlight.',
        suggestedReply: 'That’s great to hear! What ended up being the best part of it?',
      },
      {
        id: 'start-fu-2',
        label: 'They give a brief, polite reply',
        theirReply: 'Hey, nice meeting you too! Been a pretty busy week.',
        coachNote: 'Stay warm and light without pressing for more conversation right now.',
        suggestedReply: 'Totally get that. Hope things ease up for you this week—take care!',
      },
    ],
  },
  {
    id: 'keep-open-thread',
    mode: 'keeping',
    title: 'Moving beyond “How was your day?”',
    context: 'You’ve exchanged a few pleasant texts, and the conversation is starting to drift toward repetitive updates.',
    theirMessage: 'Pretty good day, just finished work and making dinner.',
    placeholderNote: 'Pick a topic you’re genuinely curious about, not a script you feel forced to ask.',
    variants: {
      warm: {
        tone: 'warm',
        template: 'Nice to be done for the day. What are you making—anything you especially look forward to cooking?',
        whyItWorks: 'Turns a routine line into a small, vivid window into what they enjoy.',
        gentleNote: 'Remembering small preferences is much warmer than rapid-fire questions.',
      },
      playful: {
        tone: 'playful',
        template: 'Serious question: is tonight a “real recipe” dinner or a creative snack-plate evening?',
        whyItWorks: 'Easy to answer in five seconds and invites a fun, low-effort detail.',
        gentleNote: 'If they reply lightly, share your own honest answer too.',
      },
      direct: {
        tone: 'direct',
        template: 'Glad work wrapped up. By the way, I’ve been curious—what’s something you’ve been enjoying outside of work lately?',
        whyItWorks: 'Gently invites a more meaningful topic while letting them choose what to share.',
        gentleNote: 'Follow up on their answer before asking a second question.',
      },
      calm: {
        tone: 'calm',
        template: 'Sounds like a relaxing evening. Enjoy dinner—what usually helps you unwind after a long day?',
        whyItWorks: 'Gives space for a thoughtful answer without interrupting their meal.',
        gentleNote: 'No need to text again until they reply.',
      },
    },
    practiceFollowUps: [
      {
        id: 'keep-fu-1',
        label: 'They share something personal',
        theirReply: 'Honestly, making pasta from scratch when I have time—it forces me to slow down.',
        coachNote: 'Reflect what they shared before pivoting to your own story.',
        suggestedReply: 'I love that reason for cooking. Having something hands-on that slows the pace down makes a big difference.',
      },
      {
        id: 'keep-fu-2',
        label: 'They keep it short',
        theirReply: 'Just leftovers tonight, pretty tired.',
        coachNote: 'Respect low energy. Warmth means letting the conversation pause comfortably.',
        suggestedReply: 'Rest up—sounds well earned. Catch up another day.',
      },
    ],
  },
  {
    id: 'ask-out-coffee',
    mode: 'asking-out',
    title: 'Inviting someone for coffee or a walk',
    context: 'You’ve enjoyed chatting and want to ask them out clearly while making it comfortable to say no.',
    placeholderNote: 'Use a specific day and place you actually want to visit, and add zero pressure.',
    variants: {
      warm: {
        tone: 'warm',
        template: 'I’ve really enjoyed talking with you lately. Would you like to grab coffee at [place] on [day]? No worries at all if your schedule is full.',
        whyItWorks: 'Names the interest, offers a concrete idea, and explicitly protects their comfort to decline.',
        gentleNote: 'A genuine “no worries” means you truly accept whichever answer they give.',
      },
      playful: {
        tone: 'playful',
        template: 'I think we’ve earned a real-life coffee chat after all these texts. Free sometime [day/weekend] to test out [place]?',
        whyItWorks: 'Light and confident while still giving a clear, easy-to-answer invitation.',
        gentleNote: 'If they suggest another day, lock it in simply without over-negotiating.',
      },
      direct: {
        tone: 'direct',
        template: 'Would you be interested in going out for coffee with me on [day]? Completely fine if you’re not feeling it or prefer to stay friends.',
        whyItWorks: 'Removes ambiguity so they know your genuine intent and feel safe responding honestly.',
        gentleNote: 'Honest clarity saves both people from guessing.',
      },
      calm: {
        tone: 'calm',
        template: 'If you’re up for it sometime this week, I’d love to grab tea or take a walk near [place]. Let me know what feels right for you.',
        whyItWorks: 'Low-stakes setting and unhurried phrasing leave plenty of room for a comfortable yes or no.',
        gentleNote: 'If they answer vaguely twice without offering an alternative, take that kindly as a soft no.',
      },
    },
    practiceFollowUps: [
      {
        id: 'ask-fu-1',
        label: 'They say yes',
        theirReply: 'I’d love that! Saturday afternoon works well for me.',
        coachNote: 'Confirm the exact time and place cleanly so the plan feels easy and reliable.',
        suggestedReply: 'Great—how does 2:00 PM at [place] sound? Looking forward to it.',
      },
      {
        id: 'ask-fu-2',
        label: 'They politely decline',
        theirReply: 'Thank you for asking, that’s really kind—I’m not really looking to date right now.',
        coachNote: 'Handle rejection gracefully: thank them, accept it immediately, do not debate or guilt-trip.',
        suggestedReply: 'Totally respect that, and thanks for being honest with me. Wishing you all the best!',
      },
    ],
  },
  {
    id: 'reply-slow-text',
    mode: 'replying',
    title: 'Replying after a quiet gap',
    context: 'They replied a day or two later after apologizing for being slow, or you took a while to write back.',
    theirMessage: 'Sorry for the slow reply—things got hectic! How has your week been?',
    placeholderNote: 'Keep your tone relaxed; avoid keeping score on response times.',
    variants: {
      warm: {
        tone: 'warm',
        template: 'No apology needed at all—life gets busy! My week’s been steady so far. Hope you get a chance to catch your breath this weekend.',
        whyItWorks: 'Immediately removes guilt and keeps the tone kind and grounded.',
        gentleNote: 'Healthy texting has breathing room on both sides.',
      },
      playful: {
        tone: 'playful',
        template: 'Zero penalties for having a real life. My week’s been good—anything fun lined up once the dust settles?',
        whyItWorks: 'Turns an apology into warmth and pivots forward effortlessly.',
        gentleNote: 'Keep humor welcoming, never sarcastic about the wait.',
      },
      direct: {
        tone: 'direct',
        template: 'No worries at all. My week has been good—glad to hear from you. How are things holding up on your end?',
        whyItWorks: 'Simple, genuine, and reassuring without over-explaining.',
        gentleNote: 'You don’t need to match their delay artificially to look “cool.”',
      },
      calm: {
        tone: 'calm',
        template: 'All good, really. Take your time whenever things are full. My week’s been quiet—hope yours feels lighter soon.',
        whyItWorks: 'Signals emotional steadiness and patience.',
        gentleNote: 'If slow replies bother you over time, pay attention calmly rather than reacting harshly.',
      },
    },
    practiceFollowUps: [
      {
        id: 'rep-fu-1',
        label: 'They appreciate the understanding',
        theirReply: 'Thank you for being so chill about it! Honestly Saturday can’t come fast enough.',
        coachNote: 'Respond with ease—build on the relief they just shared.',
        suggestedReply: 'Always. Any small plan that helps make Saturday feel like a real reset?',
      },
    ],
  },
  {
    id: 'awkward-recovery',
    mode: 'awkward',
    title: 'Recovering from an awkward pause or misstep',
    context: 'A joke didn’t land quite right, you sent a slightly clumsy text, or you realized you came on too strong.',
    placeholderNote: 'Own it simply once, apologize if warranted, and move on without spiraling.',
    variants: {
      warm: {
        tone: 'warm',
        template: 'Rereading that, it came out clumsier than I meant—sorry about that. What I actually meant was [clear intention].',
        whyItWorks: 'Brief honesty restores comfort quickly without turning it into a dramatic apology.',
        gentleNote: 'One calm correction is enough; repeating “sorry” keeps the awkwardness alive.',
      },
      playful: {
        tone: 'playful',
        template: 'Well, that sounded much smoother in my head! Let me try that again: [simple message].',
        whyItWorks: 'Light self-awareness works well for harmless phrasing blunders.',
        gentleNote: 'Use a straightforward apology instead of humor if the other person felt genuinely hurt.',
      },
      direct: {
        tone: 'direct',
        template: 'I want to clarify that last message—I didn’t mean to put pressure on you. Please feel free to respond however feels honest.',
        whyItWorks: 'Shows accountability and immediately gives control back to the other person.',
        gentleNote: 'Accountability without defensiveness is rare and deeply respected.',
      },
      calm: {
        tone: 'calm',
        template: 'I realized my last comment landed awkwardly. I appreciate your patience—no need to make it a big thing.',
        whyItWorks: 'Steadies the moment and lets both people move forward naturally.',
        gentleNote: 'If they need space after a boundary moment, honor it quietly.',
      },
    },
    practiceFollowUps: [
      {
        id: 'awk-fu-1',
        label: 'They accept and move on',
        theirReply: 'Haha no worries, I figured you didn’t mean it that way!',
        coachNote: 'Smile internally, say thanks once, and return to the real topic.',
        suggestedReply: 'Appreciate that. Anyway, back to what you were saying about [topic]—',
      },
      {
        id: 'awk-fu-2',
        label: 'They ask for space',
        theirReply: 'Thanks for saying that. I’d rather step back from texting for now.',
        coachNote: 'Respecting a boundary immediately is the strongest sign of maturity.',
        suggestedReply: 'Understood. Thanks for telling me clearly—I’ll respect that and wish you well.',
      },
    ],
  },
];
