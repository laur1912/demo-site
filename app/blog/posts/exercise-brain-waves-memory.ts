import type { Post } from "./types";

const NEWS = "https://www.sciencedaily.com/releases/2026/11/261129061037.htm";
const PAPER = "https://doi.org/10.1093/braincomms/fcag041";
const CDC = "https://www.cdc.gov/physical-activity-basics/guidelines/adults.html";

export const exerciseMemory: Post = {
  slug: "exercise-brain-waves-memory",
  title: "Can 20 Minutes of Exercise Boost Your Memory? What a New Brain Study Found",
  seoTitle: "Does 20 Minutes of Exercise Help Memory? New Study",
  description:
    "A University of Iowa study recorded memory-linked brain waves increasing after 20 minutes on a bike. What it found, what it did not test, and how movement fits into therapy.",
  category: "Mind and body",
  published: "2026-12-04",
  updated: "2026-12-05",
  readMinutes: 9,
  author: "theo",
  reviewer: "imani",
  art: "ripple",
  heroAlt: "A row of stationary exercise bikes in a gym",
  photo: {
    src: "https://images.unsplash.com/photo-1760031670160-4da44e9596d0",
    credit: "Amari Shutters",
    creditUrl: "https://unsplash.com/photos/9FBx4LwGpFc",
  },
  summary:
    "Researchers watched memory-related brain waves pick up after one short bike ride. A therapist explains the findings, the limits, and why we talk about movement in session.",
  intro: [
    "A small University of Iowa study published in Brain Communications recorded activity from inside the human brain before and after 20 minutes on a stationary bike. After the ride, the hippocampus, a region central to memory, produced more frequent bursts called ripples, and those bursts linked up more with other memory areas.",
    "Theo Lindqvist, LCSW, uses movement as part of therapy for depression, ADHD and burnout. In this post he explains what the study measured, why it got attention, what it cannot tell us yet, and how to use the idea without turning exercise into another chore.",
  ],
  takeaways: [
    "One 20-minute bike session increased memory-linked brain waves called ripples in the hippocampus.",
    "The ripples also coordinated more with cortical areas tied to learning and memory.",
    "The authors call it the first direct recording of this effect in humans after exercise.",
    "The study had 14 participants, all with epilepsy, and it did not test memory itself.",
    "The findings fit with years of indirect research linking exercise to brain health.",
    "In therapy, short bouts of movement are a practical tool for mood and focus, and 20 minutes is a realistic place to start.",
  ],
  sections: [
    {
      id: "what-did-the-study-find",
      title: "What did the University of Iowa exercise study find?",
      answer:
        "After 20 minutes of moderate cycling, 14 participants showed more frequent ripples, brief high-frequency brain waves, in the hippocampus. Those ripples also interacted more with cortical regions involved in learning and memory. The researchers say it is the first time this memory-related activity has been seen directly in people after exercise.",
      blocks: [
        {
          type: "stats",
          title: "The study at a glance",
          sub: "Exercise enhances hippocampal-cortical ripple interactions in the human brain",
          items: [
            { value: "20", unit: "min", label: "of stationary cycling at a pace participants could sustain" },
            { value: "14", label: "participants, ages 17 to 50" },
            { value: "1st", label: "direct recording of this effect in humans, according to the authors" },
            { value: "0", label: "memory tests in this study. That comes next." },
          ],
          source: `Source: Cardenas, Ramirez-Villegas, Voss et al., [Brain Communications, 2026](${PAPER}).`,
        },
        {
          type: "p",
          text: "The participants were patients at University of Iowa Health Care who already had electrodes placed in their brains as part of epilepsy treatment. That gave the team a rare chance to use intracranial EEG, which records electrical activity from inside the brain instead of through the scalp. Each person warmed up, rode a stationary bike for 20 minutes, and had brain activity recorded before and after.",
        },
        {
          type: "p",
          text: "Corresponding author Michelle Voss said the pattern closely matched changes her team had seen in healthy adults using fMRI scans, which is why the authors believe the response reflects how human brains in general react to exercise.",
        },
      ],
    },
    {
      id: "what-are-hippocampal-ripples",
      title: "What are hippocampal ripples?",
      answer:
        "Ripples are very brief bursts of fast, synchronized activity in the hippocampus. Research in mice and rats has linked them to memory, and they are thought to help the hippocampus share information with the rest of the brain. Seeing more of them after exercise suggests a short workout may prime memory networks.",
      blocks: [
        {
          type: "p",
          text: "Think of the hippocampus as a sorting room for new experiences. Ripples are short bursts of coordinated firing that appear to help pass that information to the cortex, where longer-term memories are stored. Until now, the link between ripples and memory came mostly from rodent studies, and evidence of exercise changing the human brain came from indirect measures such as blood-oxygen imaging.",
        },
        {
          type: "table",
          caption: "How this study differs from earlier exercise research",
          head: ["", "Earlier human studies", "This study"],
          rows: [
            ["What was measured", "Blood flow and oxygen (fMRI)", "Electrical activity from inside the brain (iEEG)"],
            ["Where ripple evidence came from", "Mice and rats", "People"],
            ["Timing", "Often after weeks of training", "Before and after a single 20-minute session"],
          ],
        },
      ],
    },
    {
      id: "limits-of-the-study",
      title: "Does this prove exercise improves memory?",
      answer:
        "No. The study showed brain activity linked to memory increased after exercise, but it did not test whether participants remembered anything better. It was also small, with 14 people who all had epilepsy. The team plans follow-up research that pairs brain recordings with memory tests after exercise.",
      blocks: [
        {
          type: "myth",
          title: "One workout will sharpen my memory for the day",
          problem: "The headline says exercise triggers memory brain waves, so a quick ride before an exam should help me remember more.",
          fix:
            "Maybe, but this study cannot say. It measured ripples, not recall. Whether the extra ripple activity turns into better memory is the open question the researchers want to test next.",
        },
        {
          type: "myth",
          title: "Results from people with epilepsy don't apply to me",
          problem: "Everyone in the study had epilepsy, so it tells us nothing about a typical brain.",
          fix:
            "That is a real limit, and the authors acknowledge it. Their case for wider relevance rests on how closely the results matched fMRI findings in healthy adults. Larger studies in other groups would make it stronger.",
        },
        {
          type: "note",
          label: "Reading health headlines:",
          text: "A good habit is to ask three questions: how many people were studied, who they were, and what was measured. Here the answers are 14, people with epilepsy, and brain waves.",
        },
      ],
    },
    {
      id: "exercise-and-mental-health",
      title: "What does exercise have to do with therapy?",
      answer:
        "Movement is one of the most practical tools in mental health care. Therapists use it in behavioral activation for depression, to burn off anxious energy, and to help people with ADHD focus. This study adds a possible reason short bouts help: they change activity in brain networks tied to memory and learning.",
      blocks: [
        {
          type: "p",
          text: "Behavioral activation is a well-studied part of cognitive behavioral therapy for depression. The idea is simple: when mood is low, waiting to feel motivated rarely works, so you schedule small, doable activities and let mood follow. A 20-minute walk is a common first assignment because it is short, free and easy to repeat.",
        },
        {
          type: "tabs",
          id: "move-tabs",
          items: [
            {
              label: "Depression",
              body: [
                "Start smaller than you think you need to. Ten minutes outside counts. In session we track what you did and how you felt after, so you can see the pattern for yourself.",
              ],
            },
            {
              label: "Anxiety",
              body: [
                "Exercise raises heart rate and breathing, the same sensations anxiety produces. Practicing them on purpose, in a safe setting, can make those sensations feel less alarming when they show up uninvited.",
              ],
            },
            {
              label: "ADHD and focus",
              body: [
                "Many clients with ADHD find a short burst of movement before study or deep work makes it easier to start. This new study does not test that directly, but it fits with what they describe.",
              ],
            },
            {
              label: "Burnout",
              body: [
                "When you are exhausted, a hard workout can feel like one more demand. Gentle movement, like a walk with no goal or stretching between meetings, tends to help more than pushing through.",
              ],
            },
          ],
        },
        {
          type: "pull",
          quote: "I would rather a client walk 20 minutes three times a week than plan an hour at the gym they dread and skip.",
          cite: "Theo Lindqvist, LCSW, Saltbox Counseling",
        },
      ],
    },
    {
      id: "how-to-start-moving",
      title: "How much exercise do you need for brain and mental health benefits?",
      answer:
        "The CDC recommends adults get 150 minutes of moderate activity a week, plus muscle strengthening on two days. That works out to about 20 minutes a day, the same length as the ride in this study. If that feels like a lot, start with less. Some movement is better than none.",
      blocks: [
        {
          type: "pick",
          title: "Find a 20-minute option that fits your day",
          hint: "Pick the one that sounds most like you.",
          options: [
            { label: "I sit all day", out: "Split it up: two 10-minute walks, one at lunch and one after work. Put them on your calendar like meetings." },
            { label: "I have no energy", out: "Try an easy pace you could hold a conversation at, like the sustainable pace in the study. Gentle still counts." },
            { label: "I hate the gym", out: "Pick something that does not feel like exercise: walking the Eastern Prom, dancing in the kitchen, biking to errands." },
            { label: "I need structure", out: "Use a set route or a 20-minute video and do it at the same time each day. Track it for two weeks and bring the log to therapy." },
          ],
        },
        {
          type: "steps",
          items: [
            { title: "Pick a time you already have", text: "Attach movement to something that happens every day, like after coffee or before dinner." },
            { title: "Keep the pace sustainable", text: "The study used a pace people could keep up, not an all-out sprint. You should be able to talk." },
            { title: "Notice the after", text: "Jot down your mood or focus before and after. That evidence keeps you going on low-motivation days." },
            { title: "Check with a doctor if needed", text: "If you have a heart condition, are pregnant, or have been inactive a long time, ask your doctor what is safe." },
          ],
        },
        {
          type: "cta",
          title: "Want help building habits that stick?",
          text: "Our therapists use behavioral activation and CBT for depression, ADHD and burnout. Walking sessions available in good weather.",
          button: "Book a free consult",
          href: "#contact",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does exercise improve memory?",
      a: "Exercise is linked to better brain health in many studies. This 2026 study showed one 20-minute bike ride increased memory-related brain waves, but it did not test memory itself. Follow-up research will pair brain recordings with memory tests.",
    },
    {
      q: "What is the hippocampus?",
      a: "A seahorse-shaped structure deep in each side of the brain that is central to forming new memories and to learning.",
    },
    {
      q: "How hard do I need to exercise to see a benefit?",
      a: "Participants in this study cycled at a pace they could sustain for 20 minutes, not at maximum effort. For general health, the CDC recommends 150 minutes a week of moderate activity.",
    },
    {
      q: "Can exercise replace therapy or medication for depression?",
      a: "For most people it works best alongside treatment. Movement is a common part of therapy for depression, but talk with your therapist or doctor before changing any treatment.",
    },
    {
      q: "Why did the study only include people with epilepsy?",
      a: "Recording from inside the brain requires implanted electrodes. Patients being monitored for epilepsy already have them, which makes this kind of study possible without extra surgery.",
    },
  ],
  sources: [
    {
      title: "Exercise enhances hippocampal-cortical ripple interactions in the human brain",
      publisher: "Brain Communications (Cardenas, Ramirez-Villegas, Voss et al.)",
      date: "2026",
      url: PAPER,
    },
    {
      title: "Just 20 minutes of exercise triggers a burst of brain waves linked to memory",
      publisher: "University of Iowa via ScienceDaily",
      date: "December 2026",
      url: NEWS,
    },
    {
      title: "Adult Activity: An Overview",
      publisher: "Centers for Disease Control and Prevention",
      date: "accessed December 2026",
      url: CDC,
    },
  ],
  keywords: ["exercise and memory", "hippocampal ripples", "20 minutes of exercise brain", "exercise and depression", "behavioral activation"],
};
