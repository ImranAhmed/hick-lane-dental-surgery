import type { Faq } from "./treatments";
import { PHONE_DISPLAY } from "../siteConfig";

export const HOME_FAQS: readonly Faq[] = [
  {
    q: "Are you accepting new patients?",
    a: `Availability for new patients changes from time to time, including NHS places. The quickest way to find out is to call us on ${PHONE_DISPLAY} or send an appointment request, and we will tell you honestly what we can offer.`,
  },
  {
    q: "What are your opening hours?",
    a: "We are open Monday, Wednesday and Thursday 9am to 5:30pm, Tuesday 9am to 6:30pm and Friday 9am to 12:30pm. We are closed at weekends.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: `Call us on ${PHONE_DISPLAY} as early as you can during opening hours and we will do our best to help. Outside those hours, call NHS 111. If you have swelling that is spreading, difficulty breathing or swallowing, uncontrolled bleeding or a serious facial injury, go to A&E or call 999.`,
  },
  {
    q: "I am nervous about going to the dentist. Can you help?",
    a: "Yes, and you are in good company. Tell us when you book. We will explain every step before we do it, go at your pace and stop whenever you need a break.",
  },
  {
    q: "How often do I need a check-up?",
    a: "It depends on you. National guidance says the gap between check-ups should be tailored to your oral health and risk of problems, anywhere from every three months to every two years for adults. We will recommend an interval and explain why.",
  },
  {
    q: "How much will my treatment cost?",
    a: "Costs depend on what you need. We explain your options and the cost of treatment before you agree to anything, so you can make the decision with the full picture.",
  },
  {
    q: "How do I book an appointment?",
    a: `Call us on ${PHONE_DISPLAY} or fill in the appointment request form on this page and we will get back to you to arrange a time. Please do not send detailed medical information through the form. We will go through that when we speak.`,
  },
];
