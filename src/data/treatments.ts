import type { ImageKey } from "./imageManifest";
import type { IconName } from "../components/Icon";

export type Faq = { q: string; a: string };

export type Treatment = {
  slug: string;
  name: string;
  /** One-liner shown on cards. */
  blurb: string;
  icon: IconName;
  image: ImageKey;
  /** CSS object-position so each crop of a shared photo feels different. */
  imagePosition: string;
  /** <title> (aim ≤ 60 chars). */
  seoTitle: string;
  /** Meta description (aim ≤ 160 chars). */
  seoDescription: string;
  h1: string;
  lead: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  steps: { title: string; body: string }[];
  faqs: Faq[];
  related: string[];
};

export const TREATMENTS: readonly Treatment[] = [
  {
    slug: "check-ups",
    name: "Check-ups & examinations",
    blurb: "A thorough look at your teeth, gums and mouth, so small problems stay small.",
    icon: "search",
    image: "checkup",
    imagePosition: "50% 40%",
    seoTitle: "Dental Check-ups in Batley | Hick Lane Dental Surgery",
    seoDescription:
      "Routine dental check-ups and examinations at Hick Lane Dental Surgery, Batley WF17. Catch problems early and keep your smile healthy. Call 01924 474929.",
    h1: "Dental check-ups in Batley",
    lead: "A regular check-up is the simplest way to protect your teeth. We look for problems early, when treatment is usually quicker, simpler and more comfortable.",
    sections: [
      {
        heading: "What happens at a check-up",
        bullets: [
          "We ask about your general health, medication and any worries or discomfort you have noticed.",
          "We examine your teeth, gums, tongue, cheeks and the soft tissues of your mouth, including a check for early signs of oral disease.",
          "Where it is clinically justified, we take X-rays to see what cannot be seen by eye, such as decay between teeth.",
          "We talk through what we found in plain English and agree what, if anything, needs doing next.",
          "You get tailored advice on brushing, cleaning between your teeth and diet.",
        ],
      },
      {
        heading: "How often should you come?",
        paragraphs: [
          "There is no single answer. Current national guidance is that the gap between check-ups should be set for each person, anywhere from every three months to every two years for adults, depending on how healthy your mouth is and your risk of problems. We will recommend an interval that fits you and explain why.",
          "Many dental problems, including early decay and gum disease, cause no pain at first. By the time something hurts, it often needs more involved treatment. Regular examinations are how we spot trouble before that point.",
        ],
      },
      {
        heading: "Nervous about visiting?",
        paragraphs: [
          "You are not alone. Tell us when you book, or at the start of your appointment, and we will go at your pace, explain each step before we do it and pause whenever you need to.",
        ],
      },
    ],
    steps: [
      { title: "Book", body: "Call us or send a request. Tell us if you have any worries or need extra time." },
      { title: "Your examination", body: "We check your teeth, gums and mouth and take X-rays only where they are needed." },
      { title: "Your plan", body: "We explain our findings, your options and the cost of any treatment before you decide." },
    ],
    faqs: [
      {
        q: "Does a check-up hurt?",
        a: "A routine examination should not be painful. If something is sore or you feel anxious, tell us and we will adjust what we do.",
      },
      {
        q: "Will I need X-rays every time?",
        a: "No. We only take X-rays when there is a clinical reason, for example to look for decay between teeth or to assess a particular problem.",
      },
      {
        q: "I have not been to a dentist for years. Is that a problem?",
        a: "Not at all. We will not lecture you. We will have a look, explain where things stand and help you make a sensible plan from here.",
      },
    ],
    related: ["hygiene", "fillings", "emergency"],
  },
  {
    slug: "hygiene",
    name: "Hygiene & scale and polish",
    blurb: "Professional cleaning that lifts plaque, tartar and surface stains, and supports healthy gums.",
    icon: "sparkle",
    image: "checkup",
    imagePosition: "62% 55%",
    seoTitle: "Scale & Polish Hygienist in Batley | Hick Lane Dental",
    seoDescription:
      "Professional scale and polish and gum care at Hick Lane Dental Surgery, Batley. Fresher breath, healthier gums, cleaner teeth. Call 01924 474929 to book.",
    h1: "Hygiene and scale and polish in Batley",
    lead: "Even with excellent brushing, plaque hardens into tartar in places a toothbrush cannot reach. A professional clean removes it and helps keep your gums healthy.",
    sections: [
      {
        heading: "What a scale and polish does",
        paragraphs: [
          "Scaling uses specialist instruments to remove plaque and hardened tartar (calculus) from your teeth, including just under the gum line. Polishing then smooths the surface and lifts staining from things like tea, coffee and tobacco, making it harder for plaque to cling on.",
          "A polish removes surface stains. It does not change the natural shade of your teeth. If you would like them lighter, ask us about teeth whitening.",
        ],
      },
      {
        heading: "Why gum health matters",
        paragraphs: [
          "Bleeding, red or swollen gums are early signs of gum inflammation (gingivitis), which is reversible with good cleaning at home and professional care. Left alone, it can progress to periodontitis, which damages the bone that supports your teeth and is a leading cause of tooth loss in adults.",
        ],
        bullets: [
          "Gums that bleed when you brush or floss",
          "Persistent bad breath or an unpleasant taste",
          "Gums that look red, swollen or are pulling away from the teeth",
          "Teeth that feel loose or look longer than they used to",
        ],
      },
      {
        heading: "Getting more from your clean",
        paragraphs: [
          "We will show you how to brush effectively and how to clean between your teeth with interdental brushes or floss, because the work you do at home matters just as much as the clean you have with us.",
        ],
      },
    ],
    steps: [
      { title: "Assessment", body: "We check your gums and teeth and talk about anything you have noticed." },
      { title: "Scale and polish", body: "Plaque and tartar are removed, then your teeth are polished smooth." },
      { title: "Home care plan", body: "Practical tips matched to your mouth, plus when we would like to see you next." },
    ],
    faqs: [
      {
        q: "Does a scale and polish hurt?",
        a: "Most people find it comfortable. Sensitive teeth or inflamed gums can feel tender, so tell us and we will go gently or adjust the approach.",
      },
      {
        q: "Why did my gums bleed afterwards?",
        a: "Slight bleeding is common if gums were inflamed. It usually settles within a few days of good home cleaning. If it persists, let us know.",
      },
      {
        q: "How often do I need a hygiene appointment?",
        a: "It depends on your gum health and how quickly tartar builds up. We will recommend a gap that suits you.",
      },
    ],
    related: ["check-ups", "whitening", "crowns-bridges"],
  },
  {
    slug: "fillings",
    name: "Fillings & tooth repair",
    blurb: "Natural-looking repairs for decayed, worn or chipped teeth.",
    icon: "shield",
    image: "imaging",
    imagePosition: "30% 50%",
    seoTitle: "Dental Fillings in Batley | Hick Lane Dental Surgery",
    seoDescription:
      "Tooth-coloured fillings and tooth repair in Batley. Gentle, clearly explained treatment at Hick Lane Dental Surgery, WF17. Call 01924 474929.",
    h1: "Dental fillings and tooth repair in Batley",
    lead: "A filling stops decay in its tracks and restores the shape and strength of your tooth. Caught early, it is a quick, routine treatment.",
    sections: [
      {
        heading: "When might you need a filling?",
        bullets: [
          "Tooth decay (a cavity) has formed",
          "A tooth has chipped, cracked or worn down",
          "An old filling has broken, leaked or fallen out",
          "You feel sensitivity to hot, cold or sweet things",
        ],
      },
      {
        heading: "What to expect",
        paragraphs: [
          "We numb the area with local anaesthetic so you should feel no pain. We then remove the decayed part of the tooth, clean the cavity and place the filling material in layers, shaping it to fit your bite. Where suitable, we use tooth-coloured materials that blend in with your natural teeth, and we will talk through the options for your tooth.",
          "Your dentist will explain what is involved and the cost before any treatment starts, so there are no surprises.",
        ],
      },
      {
        heading: "Aftercare",
        bullets: [
          "Your lip, cheek or tongue may stay numb for a few hours. Take care not to bite them, and avoid hot drinks until sensation returns.",
          "Mild sensitivity can follow a filling and usually settles over a few days or weeks.",
          "Contact us if your bite feels high, the filling feels rough or sharp, or the pain gets worse rather than better.",
        ],
      },
      {
        heading: "Preventing the next one",
        paragraphs: [
          "Cutting down how often you have sugary food and drinks, brushing twice a day with fluoride toothpaste and cleaning between your teeth all help protect your fillings and your remaining natural tooth.",
        ],
      },
    ],
    steps: [
      { title: "Numb", body: "Local anaesthetic makes sure the area is comfortable before we begin." },
      { title: "Clean and prepare", body: "Decay is removed and the tooth is cleaned ready for the filling." },
      { title: "Fill and finish", body: "The filling is placed, shaped and polished, then your bite is checked." },
    ],
    faqs: [
      {
        q: "Will it hurt?",
        a: "You will have local anaesthetic, so you should not feel pain during the treatment. You may feel pressure or vibration. Tell us at any point if something is uncomfortable.",
      },
      {
        q: "How long does a filling last?",
        a: "It varies with the size of the filling, the material, your bite and how well the tooth is looked after. We check fillings at your regular examinations.",
      },
      {
        q: "Can I eat straight afterwards?",
        a: "Wait until the numbness has worn off so you do not bite your cheek or tongue. Your dentist will advise on any particular care for your filling.",
      },
    ],
    related: ["check-ups", "root-canal", "crowns-bridges"],
  },
  {
    slug: "emergency",
    name: "Emergency dental care",
    blurb: "Toothache, broken teeth, lost fillings or swelling. Call us as early as you can.",
    icon: "bolt",
    image: "imaging",
    imagePosition: "70% 40%",
    seoTitle: "Emergency Dentist in Batley | Hick Lane Dental Surgery",
    seoDescription:
      "Toothache, broken tooth or swelling? Call Hick Lane Dental Surgery in Batley on 01924 474929 as early as you can. Out of hours advice included.",
    h1: "Emergency dentist in Batley",
    lead: "Dental pain is miserable and rarely gets better by itself. If you are in pain, have broken a tooth or have swelling, call us as early in the day as you can.",
    sections: [
      {
        heading: "Problems we can help with",
        bullets: [
          "Toothache or pain when biting",
          "A broken, chipped or cracked tooth",
          "A lost filling or crown",
          "Swelling in the gum or face, or a suspected abscess",
          "Injury to the mouth or teeth",
        ],
      },
      {
        heading: "What to do right now",
        paragraphs: [
          "Call us on 01924 474929 during opening hours and tell us what has happened. We will do our best to see people who are in pain. If we cannot see you ourselves, we will tell you straight away and point you to the right urgent care.",
        ],
        bullets: [
          "Take over-the-counter pain relief that you can normally take, and follow the instructions on the packet. Do not put aspirin directly on the gum.",
          "Rinse gently with warm salty water and keep the area clean.",
          "Keep any broken pieces of tooth and bring them with you.",
        ],
      },
      {
        heading: "If an adult tooth has been knocked out",
        paragraphs: [
          "Time matters. Handle the tooth by the crown (the white part), never the root. If it is dirty, rinse it very briefly in milk or saline, not tap water. If you can, gently put it back in its socket and bite on a clean cloth to hold it, otherwise keep it in a little milk. Then call a dentist immediately. Do not try to put a knocked-out baby tooth back in.",
        ],
      },
      {
        heading: "When we are closed",
        paragraphs: [
          "Outside opening hours, call NHS 111 or use the NHS 111 website, which can arrange urgent dental care. Go to A&E or call 999 if you have swelling spreading towards your eye or neck, trouble breathing or swallowing, bleeding that will not stop, or a significant injury to the head or face.",
        ],
      },
    ],
    steps: [
      { title: "Call early", body: "Ring as soon as we open and describe your symptoms." },
      { title: "Assessment", body: "We find the cause of the problem and relieve pain where we can." },
      { title: "Next steps", body: "We explain what is needed and the cost, and book any follow-up treatment." },
    ],
    faqs: [
      {
        q: "Can you see me today?",
        a: "Call as early as you can and we will do our best. We cannot promise a same-day slot, but if we cannot fit you in we will help you find urgent care elsewhere.",
      },
      {
        q: "What counts as a dental emergency?",
        a: "Severe or worsening pain, swelling, a knocked-out tooth, bleeding after an injury, or a broken tooth with sharp edges are all reasons to call us promptly.",
      },
      {
        q: "Who do I contact at weekends or in the evening?",
        a: "Call NHS 111. They can assess you and arrange out-of-hours dental care. For severe swelling affecting breathing or swallowing, call 999.",
      },
    ],
    related: ["root-canal", "fillings", "check-ups"],
  },
  {
    slug: "whitening",
    name: "Teeth whitening",
    blurb: "Dentist-supervised whitening for a brighter smile, done safely.",
    icon: "sun",
    image: "whitening",
    imagePosition: "70% 50%",
    seoTitle: "Teeth Whitening in Batley | Hick Lane Dental Surgery",
    seoDescription:
      "Safe, dentist-supervised teeth whitening in Batley. Book a consultation at Hick Lane Dental Surgery, WF17 5TD. Call 01924 474929.",
    h1: "Teeth whitening in Batley",
    lead: "Whitening can lift the natural shade of your teeth, and doing it under a dentist's care keeps your teeth and gums safe while you do.",
    sections: [
      {
        heading: "Why have it done by a dental professional?",
        paragraphs: [
          "In the UK, teeth whitening is only legal when it is carried out by, or under the supervision of, a dentist or other registered dental professional. Beauty salons and kiosks that offer it are breaking the law, and over-the-counter kits are limited to levels too low to be effective.",
          "A dental check comes first. We make sure your teeth and gums are healthy enough to whiten, treat any decay or gum problems beforehand, and explain what to expect.",
        ],
      },
      {
        heading: "What whitening can and cannot do",
        bullets: [
          "It can lighten natural tooth enamel that has darkened or stained over time.",
          "It cannot change the colour of fillings, crowns, veneers or dentures, so you may need those replaced to match afterwards.",
          "Results vary from person to person, and the shade will gradually fade, depending on diet and habits.",
          "Whitening is not suitable for everyone, including under 18s and during pregnancy or breastfeeding.",
        ],
      },
      {
        heading: "Possible side effects",
        paragraphs: [
          "Temporary sensitivity and mild gum irritation are the most common side effects and normally settle soon after treatment finishes. Tell us if you notice either and we will adjust the approach.",
        ],
      },
      {
        heading: "Keeping your smile bright",
        paragraphs: [
          "Brush twice a day, clean between your teeth and keep tea, coffee, red wine and tobacco to a minimum, particularly in the first couple of days after whitening. Regular hygiene visits remove surface stains between treatments.",
        ],
      },
    ],
    steps: [
      { title: "Consultation", body: "We check your teeth and gums and talk through the options that suit you." },
      { title: "Treatment", body: "Whitening is carried out with clear instructions and professional guidance throughout." },
      { title: "Aftercare", body: "Advice on keeping your results, and a review if you have any concerns." },
    ],
    faqs: [
      {
        q: "Is teeth whitening safe?",
        a: "When it is assessed and supervised by a dentist, yes. That is why it is regulated in the UK. We check your teeth and gums first.",
      },
      {
        q: "How white will my teeth go?",
        a: "It depends on your natural shade and the cause of the staining. We will give you a realistic idea at your consultation rather than overpromise.",
      },
      {
        q: "Will whitening make my teeth sensitive?",
        a: "Some people notice temporary sensitivity. It is usually mild and short-lived, and we can suggest ways to ease it.",
      },
    ],
    related: ["hygiene", "check-ups", "crowns-bridges"],
  },
  {
    slug: "crowns-bridges",
    name: "Crowns & bridges",
    blurb: "Strong, natural-looking restorations for damaged or missing teeth.",
    icon: "crown",
    image: "imaging",
    imagePosition: "55% 60%",
    seoTitle: "Dental Crowns & Bridges in Batley | Hick Lane Dental",
    seoDescription:
      "Crowns and bridges to restore damaged or missing teeth in Batley. Clear advice and costs upfront at Hick Lane Dental Surgery. Call 01924 474929.",
    h1: "Dental crowns and bridges in Batley",
    lead: "When a tooth is too damaged for a filling, or a gap needs closing, crowns and bridges restore your bite, your comfort and the look of your smile.",
    sections: [
      {
        heading: "Crowns",
        paragraphs: [
          "A crown is a custom-made cap that fits over a tooth to restore its shape, size, strength and appearance. We might recommend one to protect a weak or cracked tooth, to restore a heavily filled tooth, to cover a tooth after root canal treatment or to improve the look of a misshapen or discoloured tooth.",
        ],
      },
      {
        heading: "Bridges",
        paragraphs: [
          "A bridge replaces one or more missing teeth by joining a false tooth to crowns or supports on the neighbouring teeth. Filling a gap helps you chew and speak comfortably, and stops teeth either side from drifting into the space.",
        ],
      },
      {
        heading: "What the treatment involves",
        bullets: [
          "At the first visit we prepare the tooth under local anaesthetic and take an impression or digital scan.",
          "A temporary crown or bridge protects the area while the permanent one is made by a dental laboratory.",
          "At the second visit we check the fit, colour and bite, then fit the permanent restoration.",
        ],
      },
      {
        heading: "Looking after them",
        paragraphs: [
          "Crowns and bridges need the same care as natural teeth: brush twice a day and clean between your teeth. With a bridge we will show you how to clean underneath the false tooth. Avoid biting on very hard objects, and keep up your regular check-ups so we can spot any problems early.",
        ],
      },
    ],
    steps: [
      { title: "Plan", body: "We examine the tooth, explain the options and agree a plan and cost." },
      { title: "Prepare and record", body: "The tooth is shaped and a precise record is taken for the laboratory." },
      { title: "Fit", body: "Your permanent crown or bridge is checked and fitted for comfort and bite." },
    ],
    faqs: [
      {
        q: "How long does a crown take?",
        a: "Usually two appointments, a couple of weeks apart, while the laboratory makes your crown. A temporary crown protects the tooth in between.",
      },
      {
        q: "Will it look natural?",
        a: "We discuss material and shade with you so the restoration blends in with your other teeth as closely as possible.",
      },
      {
        q: "How long do crowns and bridges last?",
        a: "It depends on the material, your bite, your oral hygiene and habits such as grinding. Good care and regular check-ups give them the best chance of lasting.",
      },
    ],
    related: ["root-canal", "fillings", "dentures"],
  },
  {
    slug: "root-canal",
    name: "Root canal treatment",
    blurb: "Save an infected or badly damaged tooth and relieve the pain.",
    icon: "pulse",
    image: "imaging",
    imagePosition: "45% 35%",
    seoTitle: "Root Canal Treatment in Batley | Hick Lane Dental",
    seoDescription:
      "Root canal treatment to relieve tooth pain and save your natural tooth, at Hick Lane Dental Surgery, Batley. Call 01924 474929 to book.",
    h1: "Root canal treatment in Batley",
    lead: "Root canal treatment removes infection from inside a tooth so that you can keep it, rather than losing it. It is often what ends the toothache, not what causes it.",
    sections: [
      {
        heading: "Why might you need one?",
        paragraphs: [
          "Inside every tooth is soft tissue called the pulp. If decay, a crack or an injury lets bacteria reach the pulp, it can become inflamed or infected. Without treatment this can lead to severe pain and an abscess.",
        ],
        bullets: [
          "Severe toothache, particularly when biting or at night",
          "Lingering sensitivity to hot or cold",
          "Swelling or tenderness in the gum near the tooth",
          "A tooth that has darkened in colour",
        ],
      },
      {
        heading: "What happens during treatment",
        paragraphs: [
          "Under local anaesthetic, we open the tooth, remove the infected pulp, and clean and shape the root canals. The space is then filled and sealed to stop bacteria returning. Most root-filled teeth are then protected with a crown, because they can be more brittle afterwards.",
          "With modern anaesthetic, the treatment should feel similar to having a filling. Tell us straight away if anything is sore. Some teeth have complicated canals, and in those cases we may recommend referral to a specialist.",
        ],
      },
      {
        heading: "The alternative",
        paragraphs: [
          "The alternative is usually to remove the tooth. Where a tooth can be saved, keeping your natural tooth is generally preferable, but we will talk through both options so you can choose what suits you.",
        ],
      },
    ],
    steps: [
      { title: "Diagnose", body: "We examine the tooth and take an X-ray to see what is going on." },
      { title: "Clean the canals", body: "Infected tissue is removed under local anaesthetic and the canals are cleaned." },
      { title: "Seal and protect", body: "The tooth is sealed, then usually restored with a filling or crown." },
    ],
    faqs: [
      {
        q: "Is root canal treatment painful?",
        a: "It should not be. With local anaesthetic, most people find it comparable to having a filling. The treatment usually relieves the pain you came in with.",
      },
      {
        q: "How many visits will I need?",
        a: "Many teeth can be treated in one or two visits, but it depends on the tooth and the infection. We will explain what to expect.",
      },
      {
        q: "Will I need a crown afterwards?",
        a: "Often, yes. A root-filled tooth can be weaker, and a crown helps protect it. We will advise for your particular tooth.",
      },
    ],
    related: ["emergency", "crowns-bridges", "fillings"],
  },
  {
    slug: "dentures",
    name: "Dentures",
    blurb: "Comfortable, well-fitting full or partial dentures to restore your smile and your bite.",
    icon: "smile",
    image: "checkup",
    imagePosition: "40% 70%",
    seoTitle: "Dentures in Batley | Hick Lane Dental Surgery",
    seoDescription:
      "Full and partial dentures made to fit comfortably, at Hick Lane Dental Surgery in Batley WF17. Call 01924 474929 to arrange a consultation.",
    h1: "Dentures in Batley",
    lead: "Dentures replace missing teeth so you can eat, speak and smile with confidence. Properly made and fitted, they should feel secure and look natural.",
    sections: [
      {
        heading: "Types of denture",
        bullets: [
          "Partial dentures replace some teeth and clip on to your remaining natural teeth.",
          "Complete dentures replace all the teeth in the upper or lower jaw (or both).",
        ],
      },
      {
        heading: "How they are made",
        paragraphs: [
          "Dentures are made to measure over several appointments. We take impressions, check your bite, and usually have a try-in stage so you can see the shape and shade before the final denture is made. Adjustments afterwards are normal, and we are happy to make them.",
        ],
      },
      {
        heading: "Getting used to them",
        paragraphs: [
          "Expect a short adjustment period. New dentures can feel bulky, and speaking and eating may take some practice. Starting with soft foods and cutting food into small pieces helps. If anything rubs or hurts, come and see us rather than putting up with it.",
        ],
      },
      {
        heading: "Caring for dentures",
        bullets: [
          "Clean them every day with a soft brush and denture cleaner, not toothpaste, which can scratch them.",
          "Take them out for a while each day, and as your dentist advises overnight, and keep them in water or cleaner when out.",
          "Keep having regular check-ups. Your mouth changes over time, and dentures may need adjusting or replacing.",
        ],
      },
    ],
    steps: [
      { title: "Consultation", body: "We discuss your options, check your mouth and agree a plan and cost." },
      { title: "Impressions and try-in", body: "We take measurements and check the shape, shade and bite before finishing." },
      { title: "Fit and review", body: "Your dentures are fitted, then adjusted at follow-up visits until they are comfortable." },
    ],
    faqs: [
      {
        q: "How long does it take to get dentures?",
        a: "Usually several appointments over a few weeks. We will give you a timeline once we have examined you.",
      },
      {
        q: "Will people be able to tell I have dentures?",
        a: "Well-made dentures are designed to look natural. We plan the shape and shade with you to get a result you are happy with.",
      },
      {
        q: "Do dentures need replacing?",
        a: "Over time your gums and jaw change shape, and dentures wear. We will check the fit at your regular appointments and advise when adjustments or replacements are needed.",
      },
    ],
    related: ["crowns-bridges", "check-ups", "emergency"],
  },
];

export const getTreatment = (slug: string) =>
  TREATMENTS.find((t) => t.slug === slug);
