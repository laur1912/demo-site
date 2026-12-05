import type { Post } from "./types";

const STUDY = "https://doi.org/10.1016/j.whi.2026.10.003";
const RELEASE = "https://www.eurekalert.org/news-releases/1152803";
const NEWS = "https://www.usnews.com/news/health-news/articles/2026-11-24/why-so-many-us-women-cant-get-postpartum-mental-health-care";
const HOTLINE = "https://mchb.hrsa.gov/national-maternal-mental-health-hotline";

export const postpartumGap: Post = {
  slug: "postpartum-mental-health-care-gap",
  title: "Why So Many New Mothers Can't Get Postpartum Mental Health Care, and What Helps",
  seoTitle: "Why New Moms Can't Get Postpartum Mental Health Care",
  description:
    "About 3 in 10 new mothers say they needed mental health care after birth. Many never got it. The barriers, the warning signs, and how therapy can fit around a newborn.",
  category: "Pregnancy and parenting",
  published: "2026-11-30",
  updated: "2026-12-05",
  readMinutes: 13,
  author: "rosa",
  reviewer: "imani",
  art: "cradle",
  heroAlt: "A mother holding her baby close",
  photo: {
    src: "https://images.unsplash.com/photo-1535571393765-ea44927160be",
    credit: "Zach Lucero",
    creditUrl: "https://unsplash.com/photos/woman-holding-baby-fwjsBPbRm4g",
  },
  summary:
    "A new study of 13,000 mothers found far more needed mental health care than screening suggests, and most who missed out were blocked by time, child care and cost.",
  intro: [
    "In a University of Maryland study of more than 13,000 women published in November 2026, 28.8% said they needed mental health care during or after pregnancy. That is well above the 10% to 20% that screening and diagnosis numbers usually suggest. Many of the women who needed help did not get it, and the reasons were mostly practical.",
    "Rosa Delgado, LCPC, PMH-C, sees new and expecting parents at Saltbox. Below she walks through what the study found, how to tell ordinary newborn exhaustion from something that needs care, and the ways we make therapy workable when you have a baby on your hip.",
  ],
  takeaways: [
    "28.8% of new mothers in 16 states said they needed mental health care during or after pregnancy.",
    "Screening and diagnosis catch fewer people. Earlier estimates put postpartum mood and anxiety disorders at 10% to 20%.",
    "Three in four women who could not get needed care named a logistical barrier. Lack of time was the biggest.",
    "Women on Medicaid or without insurance had a harder time getting care.",
    "Mental health conditions are the leading cause of pregnancy-related death in the U.S., and the CDC considers nearly all of those deaths preventable.",
    "Postpartum psychosis is a medical emergency. Call 911 or 988.",
    "Telehealth, babies-welcome sessions and evening hours remove many of the barriers in the study.",
  ],
  sections: [
    {
      id: "how-many-new-mothers-need-care",
      title: "How many new mothers need mental health care after giving birth?",
      answer:
        "About 3 in 10. In a 2026 study of more than 13,000 women across 16 states, 28.8% said they needed mental health care during or after pregnancy. Screening-based estimates of postpartum mood and anxiety disorders are lower, at 10% to 20%, which suggests many women with real needs are being missed.",
      blocks: [
        {
          type: "stats",
          title: "Postpartum mental health care, by the numbers",
          sub: "From the 2022 Pregnancy Risk Assessment Monitoring System (PRAMS)",
          items: [
            { value: "28.8", unit: "%", label: "of new mothers said they needed mental health care" },
            { value: "13,000", unit: "+", label: "women surveyed across 16 states" },
            { value: "3 in 4", label: "who could not get care named a logistical barrier" },
            { value: "10–20", unit: "%", label: "earlier estimate of postpartum mood and anxiety disorders from screening" },
          ],
          source: `Source: Gourevitch, Thoma and Pinamang, [Women's Health Issues, 2026](${STUDY}).`,
        },
        {
          type: "p",
          text: "The study, led by Rebecca Gourevitch of the University of Maryland School of Public Health and published in [Women's Health Issues](" + STUDY + "), used survey data from the CDC's Pregnancy Risk Assessment Monitoring System. It asked three simple questions: did you need mental health care, did you get it, and if not, why not.",
        },
        {
          type: "p",
          text: "Asking women directly turned up more need than screening tools do. Gourevitch noted that even 28.8% may be an undercount, since some women do not recognize their own symptoms, some have had bad experiences with the health system, and some are held back by stigma.",
        },
        {
          type: "note",
          label: "Why this matters:",
          text: "CDC data from 2017 to 2019 show mental health conditions are the leading cause of pregnancy-related death in the United States, and nearly all of those deaths are considered preventable with screening and a connection to care.",
        },
      ],
    },
    {
      id: "why-new-mothers-cant-get-care",
      title: "Why can't new mothers get the mental health care they need?",
      answer:
        "Mostly logistics. Three in four women who could not get needed care named a practical barrier, and lack of time topped the list. Others could not find child care, could not afford it, or did not know where to go. Women on Medicaid or without insurance had lower access.",
      blocks: [
        {
          type: "p",
          text: "Senior author Marie Thoma, who studies family science at the University of Maryland, put it simply: new mothers tend to put their own care last. The study found the barriers were economic and structural far more than personal.",
        },
        {
          type: "cards",
          items: [
            {
              title: "No time",
              text: "The most common barrier. Feeding, recovery and newborn care fill the day, and many parents are back at work within weeks.",
            },
            {
              title: "No child care",
              text: "Getting to an appointment often means finding someone to watch the baby, plus any older kids.",
            },
            {
              title: "Cost and coverage",
              text: "Women covered by Medicaid or without insurance had a harder time getting care.",
            },
            {
              title: "Not knowing where to go",
              text: "Many women did not know what treatment was available near them, or who takes their insurance.",
            },
          ],
        },
        {
          type: "p",
          text: "The study also found that some groups, including women on Medicaid, uninsured women, Hispanic women and Asian and Pacific Islander women, were less likely to report a need for care at all. Lower reported need does not have to mean lower need. The authors point out that stigma and unrecognized symptoms can both keep women from saying they need help.",
        },
        {
          type: "myth",
          title: "If something were wrong, my OB would have caught it",
          problem: "I filled out the depression questionnaire at my checkup and nobody said anything.",
          fix:
            "Screening helps, but it misses people. In this study, asking women about their own sense of need found more women who needed help than screening-based estimates do. If you feel you need support, that is reason enough to ask for it, whatever your score was.",
        },
      ],
    },
    {
      id: "baby-blues-or-postpartum-depression",
      title: "Is it the baby blues or postpartum depression?",
      answer:
        "The baby blues are common mood swings, tearfulness and worry that start in the first days after birth and fade within about two weeks. Postpartum depression and anxiety last longer, feel heavier and get in the way of daily life. They can start any time in the first year. Postpartum psychosis is rare and is an emergency.",
      blocks: [
        {
          type: "tabs",
          id: "pmad-tabs",
          items: [
            {
              label: "Baby blues",
              body: [
                "Most new parents feel weepy, irritable or overwhelmed in the first week or two. Hormones shift fast, sleep disappears and life changes overnight.",
                "The blues come and go, and they ease on their own within about two weeks. Rest, food and help from others make a difference. If they hang on or get worse, check in with a provider.",
              ],
            },
            {
              label: "Postpartum depression",
              body: [
                "Sadness, emptiness or numbness that lasts more than two weeks, loss of interest in things you used to enjoy, feeling disconnected from the baby, or thinking your family would be better off without you.",
                "It can start during pregnancy or any time in the first year after birth. It is treatable, and therapy is one of the main treatments.",
              ],
            },
            {
              label: "Postpartum anxiety and OCD",
              body: [
                "Constant worry, racing thoughts, trouble sleeping even when the baby sleeps, or a tight chest that does not let up.",
                "Some parents have sudden, upsetting thoughts about harm coming to the baby and feel driven to check or avoid. These intrusive thoughts are frightening, they are common, and they do not mean you want to act on them. Specialized therapy helps a great deal.",
              ],
            },
            {
              label: "Postpartum psychosis",
              body: [
                "Rare and serious. Signs include seeing or hearing things others do not, believing things that are not true, extreme confusion, or going days without sleep while feeling energized.",
                "This is a medical emergency. Call 911 or go to the nearest emergency room. It is treatable, and getting help fast keeps parent and baby safe.",
              ],
            },
          ],
        },
        {
          type: "crisis",
          text: `Call or text the [National Maternal Mental Health Hotline](${HOTLINE}) at [1-833-TLC-MAMA](tel:18338526262) (1-833-852-6262), free and open 24/7 in English and Spanish. For thoughts of suicide, call or text [988](tel:988). For psychosis or immediate danger, call 911.`,
        },
      ],
    },
    {
      id: "when-to-reach-out",
      title: "When should a new parent reach out for help?",
      answer:
        "Reach out if low mood or worry lasts longer than two weeks, if it keeps you from sleeping when you could or from caring for yourself, or if you feel disconnected from your baby. Any thoughts of harming yourself or your baby need same-day help. You do not need to meet a cutoff to ask.",
      blocks: [
        {
          type: "check",
          title: "A gentle check-in for the past two weeks",
          hint: "Tap anything that sounds like you. This is not a diagnosis. It can help you decide whether to talk with someone.",
          items: [
            "I feel sad, empty or numb most days",
            "I worry constantly, even when things are fine",
            "I can't sleep even when the baby is sleeping",
            "I feel disconnected from my baby or like I am faking it",
            "I have scary thoughts I can't shake",
            "I have stopped eating regularly or taking care of myself",
            "I feel like my family would be better off without me",
          ],
          label: "checked",
          high: 2,
          low: "Keep checking in with yourself. If anything changes or a single item feels heavy, it is fine to reach out.",
          highMsg: "This is a good time to talk with a perinatal therapist or your OB or midwife. If you have thoughts of harming yourself, call or text 988 now.",
        },
        {
          type: "p",
          text: "The study authors encourage providers to pair screening tools with a simpler question: do you feel you need support? We ask both at Saltbox, and your answer counts even if a questionnaire score looks fine.",
        },
      ],
    },
    {
      id: "therapy-with-a-newborn",
      title: "How can therapy fit into life with a newborn?",
      answer:
        "Therapy can bend around a baby's schedule. Telehealth removes the drive and the need for child care, babies are welcome in session, and shorter or evening appointments fit between feeds. A perinatal-certified therapist also knows the specific ways depression and anxiety show up after birth.",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Start with a 15-minute call",
              text: "Tell us what is going on and what your days look like. No forms or diagnosis needed first.",
            },
            {
              title: "Pick a format that fits",
              text: "Telehealth from the couch, or in person at our Old Port office with the baby along. Feeding, rocking or pausing mid-session is normal here.",
            },
            {
              title: "Choose a time that works",
              text: "We keep early morning and evening slots for parents, plus 30-minute sessions when 50 minutes is too much.",
            },
            {
              title: "Bring in your support people",
              text: "A partner or family member can join a session to talk about sharing night feeds, protecting sleep and spotting warning signs.",
            },
          ],
        },
        {
          type: "pick",
          title: "What is your biggest barrier right now?",
          hint: "Pick one to see what helps.",
          options: [
            { label: "No time", out: "Try a 30-minute telehealth session during a nap or after bedtime. Many parents start with every other week." },
            { label: "No child care", out: "Bring the baby to session, or use telehealth so the baby can stay with you. You will not be the first parent to nurse on camera." },
            { label: "Cost", out: "MaineCare and most major plans cover therapy for postpartum depression and anxiety. Ask us to check your benefits before your first visit." },
            { label: "Not sure I need it", out: "That is what the free call is for. You can also call or text the National Maternal Mental Health Hotline at 1-833-TLC-MAMA to talk it through." },
          ],
        },
      ],
    },
    {
      id: "what-would-close-the-gap",
      title: "What would close the postpartum mental health care gap?",
      answer:
        "The researchers point to policies that free up time and remove practical barriers: paid family leave, paid sick leave, affordable child care and telemedicine. They also recommend asking women directly whether they need support, alongside standard screening, since self-reported need catches people screening misses.",
      blocks: [
        {
          type: "p",
          text: "Most current federal and state efforts focus on insurance coverage, costs and screening. Those matter. The Maryland team argues they are not enough on their own, because the most common reasons women missed care were time and child care, which insurance does not fix.",
        },
        {
          type: "compare",
          left: {
            title: "Policy changes the study supports",
            items: ["Paid family leave", "Paid sick leave", "Affordable child care", "Telemedicine coverage", "Asking about self-reported need, not only screening scores"],
          },
          right: {
            title: "What partners and family can do today",
            items: [
              "Take a night feed so the parent can sleep a stretch",
              "Watch the baby during appointments",
              "Ask how they are doing, and wait for the real answer",
              "Help find a therapist and make the first call",
            ],
          },
        },
        {
          type: "cta",
          title: "Support for new and expecting parents",
          text: "Rosa and our perinatal team see parents in Portland and by telehealth anywhere in Maine. Babies welcome.",
          button: "Book a free consult",
          href: "#contact",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How common is postpartum depression?",
      a: "Screening-based studies estimate 10% to 20% of women have a postpartum mood or anxiety disorder. When women are asked directly, more report a need for care: 28.8% in a 2026 study of over 13,000 women.",
    },
    {
      q: "How long after birth can postpartum depression start?",
      a: "Any time in the first year, and symptoms can begin during pregnancy. If low mood or anxiety lasts more than two weeks, talk with a provider.",
    },
    {
      q: "Can I bring my baby to therapy?",
      a: "At Saltbox, yes. Babies are welcome at in-person sessions, and telehealth lets you meet from home with the baby nearby.",
    },
    {
      q: "Does insurance cover postpartum therapy?",
      a: "Most plans, including Medicaid, cover therapy for postpartum depression and anxiety, though access can still be harder on Medicaid. Ask the practice to verify your benefits before your first session.",
    },
    {
      q: "What is the National Maternal Mental Health Hotline?",
      a: "A free, confidential line run by the U.S. Health Resources and Services Administration for pregnant and new parents. Call or text 1-833-TLC-MAMA (1-833-852-6262) any time, in English or Spanish.",
    },
    {
      q: "Can fathers and partners get postpartum depression?",
      a: "Yes. Partners can also develop depression and anxiety after a baby arrives. The study discussed here focused on mothers, but therapy is open to any parent who is struggling.",
    },
  ],
  sources: [
    {
      title: "Self-Reported Need for, Use of, and Barriers to Postpartum Mental Health Treatment",
      publisher: "Women's Health Issues (Gourevitch, Pinamang and Thoma)",
      date: "November 2026",
      url: STUDY,
    },
    {
      title: "Why a third of postpartum women who need mental health care don't get it",
      publisher: "University of Maryland via EurekAlert!",
      date: "November 20, 2026",
      url: RELEASE,
    },
    {
      title: "Why So Many U.S. Women Can't Get Postpartum Mental Health Care",
      publisher: "U.S. News and World Report (HealthDay)",
      date: "November 24, 2026",
      url: NEWS,
    },
    {
      title: "National Maternal Mental Health Hotline",
      publisher: "Health Resources and Services Administration",
      date: "accessed December 2026",
      url: HOTLINE,
    },
  ],
  keywords: ["postpartum mental health", "postpartum depression", "baby blues", "perinatal therapy Portland Maine", "maternal mental health hotline"],
};
