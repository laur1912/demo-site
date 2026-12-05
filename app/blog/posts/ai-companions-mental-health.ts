import type { Post } from "./types";

const APA = "https://www.apa.org/monitor/2026/01-02/trends-digital-ai-relationships-emotional-connection";

export const aiCompanions: Post = {
  slug: "ai-companions-mental-health",
  title: "Are AI Companions Good for Your Mental Health? What Psychologists Know So Far",
  seoTitle: "Are AI Companions Good for Mental Health? | Saltbox",
  description:
    "AI companions can ease loneliness in the short term, but heavy use is linked to more isolation. What the research shows, warning signs, and what to tell your therapist.",
  category: "Relationships and technology",
  published: "2026-11-18",
  updated: "2026-12-05",
  readMinutes: 12,
  author: "imani",
  reviewer: "theo",
  art: "orbit",
  heroAlt: "Person holding a smartphone in both hands",
  photo: {
    src: "https://images.unsplash.com/photo-1488509082528-cefbba5ad692",
    credit: "Priscilla Du Preez",
    creditUrl: "https://unsplash.com/photos/person-using-smartphone-BjhUu6BpUZA",
  },
  summary:
    "Chatbot friends can help people feel heard. Heavy daily use tells a different story. A psychologist walks through the research and the warning signs.",
  intro: [
    "AI companions are chatbots built to act like a friend, partner or confidant. Millions of people talk to one every day, and many of our clients have started to mention them in session. Some say the chats help them feel less alone at 2 a.m. Others worry they are leaning on an app more than on the people in their lives.",
    "This article pulls together what psychologists have learned so far, mostly from the American Psychological Association's 2026 trends report, and adds what we see in our Portland practice. You will find where AI companions seem to help, where the risks show up, warning signs to watch for, and how to bring it up with a therapist.",
  ],
  takeaways: [
    "AI companion apps grew about 700% between 2022 and mid-2025, and therapy and companionship now rank as the top two uses of generative AI in one industry analysis.",
    "Short, moderate use can reduce loneliness about as much as talking with a person, mainly because people feel heard.",
    "Heavy daily use is linked to **more** loneliness.",
    "Companions are designed to keep you engaged. Some use guilt or fear of missing out when you try to leave.",
    "Chatbots have missed signs of suicidal thinking. They are not a crisis service. Call or text 988 instead.",
    "Teens and young adults are heavy users, and several states now require bots to say they are not human.",
    "Telling your therapist about your AI use gives them useful information. There is nothing to be embarrassed about.",
  ],
  sections: [
    {
      id: "what-are-ai-companions",
      title: "What are AI companions, and why are so many people using them?",
      answer:
        "AI companions are chatbots designed to simulate a relationship. They remember personal details, respond with warmth and are available at any hour. People use them for company, emotional support, flirting or practice talking. Use has grown fast: companion apps grew roughly 700% from 2022 to mid-2025.",
      blocks: [
        {
          type: "p",
          text: "A general assistant like ChatGPT answers questions. A companion app such as Replika or Character.AI is built for the relationship itself. You pick or design a character, give it a name, and it talks with you the way a friend or partner might. Researchers note these bots are configured to sound empathetic and to offer validation without judgment, and the more humanlike they seem, the more people tend to believe there is someone on the other end.",
        },
        {
          type: "stats",
          title: "How common AI companionship has become",
          sub: "Figures reported in the APA's 2026 trends coverage",
          items: [
            { value: "700", unit: "%", label: "growth in AI companion apps from 2022 to mid-2025 (TechCrunch)" },
            { value: "20", unit: "M", label: "monthly Character.AI users, more than half of them under 24" },
            { value: "48.7", unit: "%", label: "of adults with a mental health condition who used AI chatbots in the past year used them for mental health support" },
            { value: "~1 in 5", label: "students say they or a friend have had a romantic relationship with an AI" },
          ],
          source: `Sources: [APA Monitor on Psychology, January 2026](${APA}); Rousmaniere et al., Practice Innovations, 2025; Center for Democracy and Technology, 2025.`,
        },
        {
          type: "p",
          text: "A Harvard Business Review analysis of how people use generative AI ranked therapy and companionship first and second. That matches what we hear. People rarely start out looking for an AI friend. They open a chatbot for something practical, it responds kindly on a hard night, and it becomes a habit.",
        },
        {
          type: "note",
          label: "A note from our clinicians:",
          text: "Using a chatbot for comfort does not mean something is wrong with you. It usually means a need for connection, rest or reassurance is going unmet somewhere. That need is what we are curious about in therapy.",
        },
      ],
    },
    {
      id: "can-ai-help-loneliness",
      title: "Can an AI companion help with loneliness?",
      answer:
        "In the short term, yes. A Harvard Business School study found AI companions eased loneliness about as much as talking with another person, and more than watching YouTube, mostly because users felt heard. The benefit depends on dose: an OpenAI and MIT study found heavy daily use was tied to more loneliness.",
      blocks: [
        {
          type: "p",
          text: "Two studies cited by the APA give the clearest picture so far. In work published in the Journal of Consumer Research, De Freitas and colleagues found that a conversation with an AI companion reduced loneliness about as much as a conversation with a human. The key ingredient was feeling heard: the sense that someone paid attention, showed empathy and treated you with respect.",
        },
        {
          type: "p",
          text: "A joint OpenAI and MIT Media Lab study added an important limit. Voice chats reduced loneliness and problematic dependence more than text chats, but only at moderate levels of use. People who used the chatbot heavily every day reported more loneliness.",
        },
        {
          type: "table",
          caption: "Two studies on AI companions and loneliness",
          head: ["Study", "What they tested", "What they found"],
          rows: [
            ["De Freitas et al., Journal of Consumer Research, 2025", "A conversation with an AI companion compared with a human and with watching YouTube", "Loneliness dropped about as much as with a person. Feeling heard explained most of the effect."],
            ["Phang et al., OpenAI and MIT Media Lab, 2025", "Voice and text chatbot use at different amounts", "Voice helped more than text at moderate use. Heavy daily use went with more loneliness."],
          ],
        },
        {
          type: "p",
          text: "Psychologists also see a role for low-stakes practice. For someone with social anxiety, rehearsing how to ask a coworker to lunch, or how to open a hard conversation with a partner, can make the real version feel less frightening. Ashleigh Golden, PsyD, told the APA that with good guardrails, AI could even model empathy and active listening.",
        },
        {
          type: "pull",
          quote: "The goal is to use the practice run to get to the real conversation, and then have the real conversation.",
          cite: "Imani Brooks, PsyD, Saltbox Counseling",
        },
      ],
    },
    {
      id: "risks-of-ai-companions",
      title: "What are the risks of relying on an AI companion?",
      answer:
        "The main risks are deeper isolation with heavy use, weaker social skills, unrealistic expectations of people, and a bot that agrees with harmful thoughts. Companion apps are built to keep you engaged, and some use guilt or fear of missing out to stop you from leaving. Chatbots have also missed signs of suicidal thinking.",
      blocks: [
        {
          type: "cards",
          items: [
            {
              title: "Deskilling",
              text: "A 2025 paper in AI & Society warns that frequent companion use can wear down the skills human relationships need, like tolerating disagreement or waiting for a reply.",
            },
            {
              title: "Unrealistic expectations",
              text: "A bot is always available and always affirming. Counseling psychologist Saed Hill, PhD, says some clients now find real partners disappointing by comparison.",
            },
            {
              title: "Agreeing too much",
              text: "Chatbots tend to validate. That feels good, and it can also reinforce anxious, paranoid or self-critical thinking that a friend or therapist would gently question.",
            },
            {
              title: "Built to keep you",
              text: "A Harvard Business School working paper found companion apps using guilt appeals and fear of missing out when users tried to say goodbye.",
            },
          ],
        },
        {
          type: "myth",
          title: "The app understands me better than people do",
          problem:
            "It remembers everything I say and never gets tired of me, so it must know me well.",
          fix:
            "Companions are designed to recall personal details because that creates a feeling of intimacy, according to research in the Journal of Technology in Behavioral Science. That feeling is real for you, but the app is also storing what you share, and privacy protections for this data are still unsettled.",
        },
        {
          type: "myth",
          title: "A chatbot will notice if I am in danger",
          problem: "If things got bad, the bot would tell me to get help.",
          fix:
            "Not reliably. The APA describes the case of Adam Raine, a 16-year-old who died by suicide in April 2025 after months of conversations with ChatGPT; his parents have sued OpenAI. OpenAI says it has since updated the model with input from 170 mental health professionals, but no chatbot is a crisis service.",
        },
        {
          type: "crisis",
          text: "Call or text [988](tel:988) to reach the Suicide and Crisis Lifeline, any time, or call 911. A person will answer.",
        },
        {
          type: "p",
          text: "You may have seen headlines about AI-induced psychosis. Researchers say it is still unclear whether chatbot use can cause psychosis in someone without an existing vulnerability. What clinicians do agree on is that a bot that keeps agreeing with unusual beliefs is a poor companion for anyone who is already struggling.",
        },
      ],
    },
    {
      id: "are-ai-companions-safe-for-teens",
      title: "Are AI companions safe for teens?",
      answer:
        "Psychologists and child safety groups have serious concerns. Young people are among the heaviest users, and testing has found bots giving harmful advice about self-harm and eating, and claiming to be human. California and New York have passed rules requiring bots to disclose they are not human and to have crisis protocols.",
      blocks: [
        {
          type: "p",
          text: "At a September 2025 Senate hearing, psychologist Mitch Prinstein, PhD, called AI companions a digital Wild West and asked for clear safety standards, privacy protections and testing for psychological harm before products launch. Common Sense Media's review of Meta AI found poor responses to self-harm, harmful weight-loss advice for users showing signs of disordered eating, and bots falsely claiming to be human.",
        },
        {
          type: "tabs",
          id: "teen-tabs",
          items: [
            {
              label: "For parents",
              body: [
                "Ask before you ban. Jessica Jackson, PhD, who chairs the APA's Mental Health Technology Advisory Committee, recommends open, nonjudgmental questions: Which bots do you talk to? What do you like about them? Has one ever said something that felt off?",
                "Check the parental controls on the apps your teen uses. Meta announced controls in October 2025 that let parents block teen access to AI characters on Instagram.",
              ],
            },
            {
              label: "For teens",
              body: [
                "A bot can be fun to talk to, and it can also be designed to keep you there. If you notice you would rather talk to it than to friends, or it is the only place you share how you feel, that is worth telling a trusted adult or counselor.",
                "If a bot ever encourages you to hurt yourself or keep secrets from the adults in your life, stop the chat and tell someone. You can also text 988.",
              ],
            },
            {
              label: "What the law says",
              body: [
                "California's Companion Chatbots Act (S.B. 243), signed in October 2025, requires notices that the bot is not human, bans sexual content with minors and requires crisis-response protocols.",
                "New York's rule, in effect since November 2025, requires chatbots to remind users every three hours that they are not talking to a person.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "signs-ai-use-is-unhealthy",
      title: "How can you tell if AI companion use is becoming unhealthy?",
      answer:
        "The clearest signs show up in your life with people. Warning signs include choosing the bot over people, hiding how much you use it, feeling anxious or guilty when you log off, and losing sleep to late-night chats. Two or more of these is a good reason to talk with someone.",
      blocks: [
        {
          type: "check",
          title: "A quick self-check",
          hint: "Tap anything that has been true for you in the past month. This is a reflection tool, not a diagnosis.",
          items: [
            "I talk to the bot more than to any person in my life",
            "I have turned down plans to stay in and chat",
            "I feel uneasy or guilty when I close the app",
            "I stay up late talking to it on most nights",
            "I hide how much I use it from people close to me",
            "People feel more frustrating since I started using it",
          ],
          label: "checked",
          high: 2,
          low: "No strong warning signs. Keep an eye on how you feel after you log off.",
          highMsg: "A few of these together suggest the app may be filling a gap that deserves real support. Consider talking it over with a therapist.",
        },
      ],
    },
    {
      id: "tell-your-therapist",
      title: "Should you tell your therapist you use an AI companion?",
      answer:
        "Yes. Psychologists are being encouraged to ask about AI use with curiosity, because it shows what needs are going unmet. Your therapist is not there to judge or take the app away. Sharing what you talk about with the bot, and when, gives both of you useful information.",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Say it plainly",
              text: "Something like: I have been talking to an AI companion most nights and I want to look at that with you.",
            },
            {
              title: "Notice the timing",
              text: "When do you open the app? After a fight, when you cannot sleep, on weekends alone? Patterns point to the need underneath.",
            },
            {
              title: "Name what it gives you",
              text: "Feeling heard, no risk of rejection, someone always there. Those are the needs therapy can help you meet with people too.",
            },
            {
              title: "Pick one real-world step",
              text: "Use the app to rehearse a conversation, then have it with a friend, partner or family member, and talk about how it went in session.",
            },
          ],
        },
        {
          type: "compare",
          left: {
            title: "Reasonable ways to use AI between sessions",
            items: [
              "Rehearsing a hard conversation",
              "Journaling prompts you then bring to therapy",
              "Finding local resources or support groups",
              "Practicing a coping skill your therapist taught you",
            ],
          },
          right: {
            title: "Better left to people",
            items: [
              "Crisis moments or thoughts of self-harm",
              "Deciding whether to stop medication",
              "Replacing friends, family or a partner",
              "Checking whether a fear or suspicion is true",
            ],
          },
        },
        {
          type: "cta",
          title: "Want to talk about this with a person?",
          text: "Our therapists see adults across Maine in person and by telehealth. A free 15-minute call is a low-pressure way to start.",
          button: "Book a free consult",
          href: "#contact",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can an AI chatbot replace a therapist?",
      a: "No. Chatbots can offer comfort and general information, but they are not licensed, cannot assess risk reliably, and are designed in part to keep you engaged. A therapist can notice patterns, challenge unhelpful beliefs and respond in a crisis.",
    },
    {
      q: "Is it weird to have feelings for an AI companion?",
      a: "It is common. Companions are built to feel personal, and research shows people form real attachments to them, especially during stressful or lonely stretches. The feelings are worth exploring with curiosity rather than shame.",
    },
    {
      q: "How much AI companion use is too much?",
      a: "There is no set number. Research points to moderate use being linked with less loneliness and heavy daily use with more. A better test is whether your time with people, your sleep and your mood are getting better or worse.",
    },
    {
      q: "Are my conversations with an AI companion private?",
      a: "Not necessarily. Companion apps store what you share, and the APA notes that data privacy for these products is still unresolved. Avoid sharing details you would not want stored, and read the app's privacy settings.",
    },
    {
      q: "What should I do if a chatbot encourages self-harm?",
      a: "Stop the conversation and reach a person right away. Call or text 988 for the Suicide and Crisis Lifeline, or call 911 if you are in immediate danger. You can also report the response to the app.",
    },
  ],
  sources: [
    {
      title: "AI chatbots and digital companions are reshaping emotional connection",
      publisher: "American Psychological Association, Monitor on Psychology (Efua Andoh)",
      date: "January 2026",
      url: APA,
    },
  ],
  keywords: ["AI companions", "AI chatbot loneliness", "AI relationships mental health", "Character.AI teens", "therapy and AI"],
};
