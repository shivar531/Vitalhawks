import React from "react";
import GuidePage from "./GuidePage";

// Route: /how-to-test-a-b2b-data-provider
// Query targets: "how to test a B2B data provider before buying", "B2B data
// sample test", "B2B data vendor evaluation", "how to check phone number
// accuracy in a B2B list".
// Rival advice comes only from the vendors' own guides linked on the page
// (read as copies stored on 21 December 2026). The sample-size table is plain
// probability: with 0 wrong in n, the 95% upper limit is 1 - 0.05^(1/n), and
// the chance of at least one wrong in 10 at a 5% error rate is 1 - 0.95^10.
// The cost example uses made-up numbers and says so. No connect-rate promise.

const APOLLO_URL =
  "https://www.apollo.io/insights/how-do-i-validate-the-quality-of-a-b2b-contact-database-before-purchasing-access";
const COGNISM_URL = "https://www.cognism.com/blog/data-vendor-quality-evaluation";
const BITSCALE_URL = "https://bitscale.ai/blogs/b2b-contact-data-accuracy";

const faqs = [
  {
    q: "How do I test a B2B data provider before buying?",
    a: "Send every provider the same written brief, ask for a sample built to it, then call every mobile number yourself. Log each call as right person, right person's voicemail, no answer, switchboard, or wrong or dead number. Run the emails through your own verifier, check each person's current job, and compare providers on cost per right person reached.",
  },
  {
    q: "Are 10 free leads enough to judge a provider?",
    a: "They are enough to see whether the provider understood your brief and whether the numbers are direct mobiles. They are too few to prove an accuracy rate. Even if all 10 are right, the true error rate could still be as high as about 26%. Use 10 leads to rule a provider in or out, then test a larger batch before a big order.",
  },
  {
    q: "How many records should I test before a large order?",
    a: "Aim for 100 or more phone numbers if you can. If none of 100 are wrong, you can be 95% confident that the true error rate is about 3% or lower. Apollo's guide suggests a random sample of 200 to 500 records when you are testing a database subscription.",
  },
  {
    q: "Does an unanswered call mean the number is wrong?",
    a: "No. A correct mobile can ring out. Count it as no answer, try again at a different time of day, and only mark a number wrong if it is disconnected or someone else confirms it is theirs.",
  },
  {
    q: "What if one of the 10 numbers is wrong?",
    a: "One wrong number in 10 does not settle it either way. A list where 95% of numbers are right will still show at least one wrong number in about 4 out of 10 samples of this size. Ask the provider what happened and what they do about wrong numbers. VitalHawks replaces wrong mobile numbers free on paid plans.",
  },
  {
    q: "Can a provider hand-pick a good sample?",
    a: "Yes, and that is why you should write the brief yourself rather than accept a ready-made sample file. After your first order, repeat the test on records you pick at random from the delivered file.",
  },
  {
    q: "Do cold-calling rules apply when I am only testing numbers?",
    a: "Yes, a test call to a prospect is still a sales call. Check US numbers against the National Do Not Call Registry and UK numbers against TPS and CTPS first. VitalHawks checks US and UK mobiles against those lists before delivery. This is general information, not legal advice.",
  },
  {
    q: "What do I get in the VitalHawks free sample?",
    a: "10 decision-makers matched to your target role, industry and location, each with a direct mobile number, work email, title and company. It is built the same way as a paid list, with no card and no contract.",
  },
];

export default function HowToTestDataProvider() {
  return (
    <GuidePage
      path="/how-to-test-a-b2b-data-provider"
      h1="How to test a B2B data provider"
      h1Accent="before you pay for a list"
      shortAnswer="Send every provider the same brief, ask for a sample built to it, and call every mobile number yourself. Log who picks up, check the emails and job titles, then compare cost per right person reached, not cost per record. Ten leads will show you how a provider works; test 100 or more before a large order."
      sections={[
        {
          h2: "Has a good-looking sample let you down before?",
          paras: [
            "The sample file was clean. The names were right and the emails passed. Then your reps started dialing, and reached reception desks, old colleagues and dead lines.",
            "Most tests stop at the spreadsheet. If your team sells by phone, the only test that counts is the one where somebody dials.",
          ],
        },
        {
          h2: "The test, step by step",
          steps: [
            { title: "Write one brief and send it to everyone.", text: "Role, industry, company size, country, and anyone to leave out. If the briefs differ, the results can't be compared." },
            { title: "Ask for a sample built to that brief.", text: "A ready-made demo file shows the provider's best records, not yours." },
            { title: "Ask what each phone number is.", text: "Direct mobile, desk line or company main line. If the provider can't say, that is a result in itself." },
            { title: "Check the person before you dial.", text: "Do they still work there, in the role you asked for? Look at LinkedIn and the company website." },
            { title: "Call every number, up to three times.", text: "Try different times of day in the contact's own time zone. Log each result using the table below." },
            { title: "Run the emails through your own verifier.", text: "Note invalid and catch-all addresses separately, because a catch-all result is a maybe." },
            { title: "Score every provider on the same sheet.", text: "Same brief, same callers, same week." },
          ],
        },
        {
          h2: "How to log each call",
          paras: ["\"Connected\" can mean almost anything. Use these five results instead, so that everyone on your team counts the same way."],
          table: {
            head: ["Result", "Is the number good?", "What to do next"],
            rows: [
              ["Right person answers", "Yes", "Count it as a right person reached"],
              ["Voicemail with the right name", "Yes", "Try again at another time"],
              ["Rings out, or voicemail with no name", "Not known yet", "Try up to three times, then log it as unknown"],
              ["Switchboard or reception", "Not if you asked for a direct mobile", "Count it against the provider"],
              ["Someone else, or a dead line", "No", "Report it and ask what the provider does about it"],
            ],
          },
        },
        {
          h2: "How many leads do you need to test?",
          paras: [
            "A small sample can flatter a poor list or be unkind to a good one. This table shows how much a perfect result really proves. It is simple probability, and it is the same for every provider, including us.",
          ],
          table: {
            head: ["Numbers tested", "If none are wrong, the true error rate could still be up to", "Good for"],
            rows: [
              ["10", "About 26%", "Checking the brief was understood and the numbers are direct mobiles"],
              ["50", "About 6%", "Choosing between two or three providers"],
              ["100", "About 3%", "Deciding on a large order"],
              ["200", "About 1.5%", "Deciding on a yearly contract"],
            ],
          },
        },
        {
          h2: "What the 10 leads can't tell you",
          paras: [
            "The limits above are at 95% confidence and assume the records were picked at random. It works the other way too: a list where 95% of numbers are right will show at least one wrong number in about 4 out of 10 samples of ten.",
            "So treat our 10 free leads as a first look, not as proof. If they look right, start with an order you are comfortable testing, then check a random 100 from the file before you order more.",
          ],
        },
        {
          h2: "Compare cost per right person reached",
          paras: [
            "Divide what you paid by the number of right people who answered. Here is the sum with made-up numbers, not results from any real provider:",
          ],
          table: {
            head: ["Example", "Provider A", "Provider B"],
            rows: [
              ["Numbers bought", "100", "100"],
              ["Price per record", "$0.60", "$1.20"],
              ["Total paid", "$60", "$120"],
              ["Right people who answered", "4", "10"],
              ["Cost per right person reached", "$15", "$12"],
            ],
          },
        },
        {
          h2: "When the cheaper list is the better buy",
          paras: [
            "In that example the list that costs twice as much per record works out cheaper. It can just as easily go the other way: if Provider A had reached six people, it would have won at $10 each. That is why you run the test instead of trusting the price, or the sales page. Add your reps' time as well if calling hours are your biggest cost.",
          ],
        },
        {
          h2: "A one-page scorecard",
          paras: ["Copy this into a sheet and add one column for each provider."],
          table: {
            head: ["What to score", "How to measure it"],
            rows: [
              ["Fit to your brief", "Leads that match the role, industry, size and country, out of the total"],
              ["Current job", "People still in that role at that company, out of the total"],
              ["Direct mobiles", "Numbers that are the person's own mobile, out of the total"],
              ["Wrong or dead numbers", "Count, out of the numbers you dialed"],
              ["Emails", "Valid, catch-all and invalid, counted separately"],
              ["Cost per right person reached", "Total paid divided by right people who answered"],
              ["Wrong-number rule", "Refund, credit or replacement, and the time limit, in writing"],
              ["What you keep", "Whether the file is yours if you stop paying"],
            ],
          },
        },
        {
          h2: "What other guides suggest",
          paras: [
            "Apollo's guide (April 2026) asks for a random sample of 200 to 500 records that match your target customers. Cognism (updated October 2026) suggests a different test: give the vendor 500 to 1,000 records you already know are right and see how many it matches. Bitscale (updated December 2026) suggests calling 10 to 15 numbers from the sample.",
            "Those tests suit a database subscription. They are harder to run on a list that is built for you after you order, which is why this guide starts with a small sample made to your brief. All three companies sell data or data tools, and so do we, so run your own numbers.",
          ],
          links: [
            { name: "Apollo: validating a contact database", path: APOLLO_URL },
            { name: "Cognism: data vendor evaluation", path: COGNISM_URL },
            { name: "Bitscale: testing contact data accuracy", path: BITSCALE_URL },
          ],
        },
        {
          h2: "Before you dial",
          paras: [
            "A test call to a prospect is still a sales call, so the usual calling rules apply. US and UK mobiles on our lists are checked against the National Do Not Call Registry, and TPS and CTPS, before delivery. For any other provider, ask who does that check.",
          ],
          links: [
            { name: "US cold-calling rules for mobiles", path: "/b2b-cold-calling-mobile-rules" },
            { name: "UK B2B data and TPS checks", path: "/b2b-data-uk" },
            { name: "What 95% verified accuracy means", path: "/verified-email-accuracy" },
          ],
        },
      ]}
      faqs={faqs}
      ctaHeading="Would it be a bad idea to run this test on us first?"
      ctaText="Send us the same brief you send everyone else. We build 10 verified leads to it for free, each with a direct mobile number and a work email. Call them, score them, then decide."
      related={[
        { name: "Mobile number providers compared", path: "/mobile-number-providers-compared" },
        { name: "Direct dial vs mobile number", path: "/direct-dial-vs-mobile" },
        { name: "Buy a B2B mobile number list", path: "/b2b-mobile-number-list" },
        { name: "B2B lead list pricing", path: "/b2b-lead-list-pricing" },
        { name: "Custom list vs B2B database", path: "/custom-lead-list-vs-database" },
      ]}
    />
  );
}
