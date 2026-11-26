export interface BlogItem {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword?: string;
  keywords: string[];
  dateOfPosting: string;
  publishDateFormatted?: string;
  readTime: string;
  image: string;
  imageAlt?: string;
  writerName: string;
  writerRole?: string;
  writerImage?: string;
  content: string;
  faqs?: { question: string; answer: string }[];
  internalLinks?: string[];
}

export const staticBlogs: BlogItem[] = [
  {
    id: "cold-vs-flu-uae-pharmacist-or-doctor",
    slug: "cold-vs-flu-uae-pharmacist-or-doctor",
    title: "Cold or Flu? When to See a Pharmacist and When to See a Doctor",
    seoTitle: "Cold vs Flu in the UAE: Pharmacist or Doctor? | Pharm C",
    metaDescription:
      "Not sure if it’s a cold or the flu? Learn the symptoms, what a UAE pharmacist can help with, and the warning signs that mean you should see a doctor.",
    primaryKeyword: "cold vs flu UAE",
    keywords: [
      "cold vs flu UAE",
      "when to see a doctor for flu",
      "pharmacist advice for cold",
      "flu season UAE",
      "UAE pharmacy cold remedies",
      "flu symptoms Dubai",
    ],
    dateOfPosting: "2026-11-12T00:00:00.000Z",
    publishDateFormatted: "Thursday 12 November 2026",
    readTime: "6 min read",
    image: "/blog/pharmacist-cold-flu-advice.webp",
    imageAlt: "Pharm C pharmacist advising a customer about cold and flu symptoms",
    writerName: "Pharm C Clinical Team",
    writerRole: "Licensed UAE Clinical Pharmacist",
    writerImage: "/about/team.webp",
    internalLinks: ["/services", "/branches", "/about/team"],
    faqs: [
      {
        question: "Can I go to work with a cold?",
        answer:
          "If you only have mild symptoms and no fever, many people do, but cover coughs, wash your hands often, and avoid close contact. With a fever or flu, it is much better and safer to stay home to rest and prevent transmission.",
      },
      {
        question: "How long is the flu contagious?",
        answer:
          "People are generally most contagious in the first three to four days, and can pass the virus on from about a day before symptoms start to roughly five to seven days after.",
      },
      {
        question: "Can I take cold medicine with my regular tablets?",
        answer:
          "Not always. Always consult a pharmacist first because some over-the-counter ingredients (such as oral decongestants or combined analgesics) can interact with medicines for high blood pressure, diabetes, heart conditions, and other prescriptions.",
      },
    ],
    content: `
      <p class="lead text-lg text-gray-700 leading-relaxed mb-8">
        You wake up with a scratchy throat and a heavy head, and the first question is always the same: <strong>is this just a cold, or is it the flu?</strong> The answer changes what you should do next, and it also tells you whether a quick chat with a pharmacist is enough or whether you need to see a doctor.
      </p>

      <h2>How can you tell a cold from the flu?</h2>
      <p>
        A <strong>cold</strong> usually starts slowly with a runny nose, sneezing and a sore throat, and you can generally carry on with your day. The <strong>flu</strong> usually hits fast, with fever, body aches and real exhaustion. Both are caused by viruses, and they can feel similar in the first day or two.
      </p>

      <!-- Comparison Table -->
      <div class="my-8 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
        <table class="w-full text-left border-collapse bg-white">
          <thead>
            <tr class="bg-primary-navy text-white text-sm md:text-base">
              <th class="py-4 px-5 font-semibold">Symptom</th>
              <th class="py-4 px-5 font-semibold">Cold</th>
              <th class="py-4 px-5 font-semibold">Flu</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 text-sm md:text-base text-gray-700">
            <tr class="hover:bg-gray-50/80 transition-colors">
              <td class="py-3.5 px-5 font-semibold text-gray-900">Start</td>
              <td class="py-3.5 px-5">Gradual, over a day or two</td>
              <td class="py-3.5 px-5 text-red-600 font-medium">Sudden, within hours</td>
            </tr>
            <tr class="hover:bg-gray-50/80 transition-colors">
              <td class="py-3.5 px-5 font-semibold text-gray-900">Fever</td>
              <td class="py-3.5 px-5">Uncommon or mild</td>
              <td class="py-3.5 px-5 text-red-600 font-medium">Common, can be high (38°C+)</td>
            </tr>
            <tr class="hover:bg-gray-50/80 transition-colors">
              <td class="py-3.5 px-5 font-semibold text-gray-900">Body aches</td>
              <td class="py-3.5 px-5">Mild</td>
              <td class="py-3.5 px-5 text-red-600 font-medium">Strong, widespread aches</td>
            </tr>
            <tr class="hover:bg-gray-50/80 transition-colors">
              <td class="py-3.5 px-5 font-semibold text-gray-900">Tiredness</td>
              <td class="py-3.5 px-5">Mild</td>
              <td class="py-3.5 px-5 text-red-600 font-medium">Heavy, can last for weeks</td>
            </tr>
            <tr class="hover:bg-gray-50/80 transition-colors">
              <td class="py-3.5 px-5 font-semibold text-gray-900">Runny or blocked nose</td>
              <td class="py-3.5 px-5 text-primary-blue font-medium">Very common</td>
              <td class="py-3.5 px-5">Sometimes</td>
            </tr>
            <tr class="hover:bg-gray-50/80 transition-colors">
              <td class="py-3.5 px-5 font-semibold text-gray-900">Usual recovery</td>
              <td class="py-3.5 px-5">About 7 to 10 days</td>
              <td class="py-3.5 px-5">About a week, tiredness may linger</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What can a pharmacist help with?</h2>
      <p>
        For mild symptoms, a community pharmacist is often the fastest, most convenient place to start. A pharmacist can suggest targeted over-the-counter medicines to ease a fever, body aches, a blocked nose, a sore throat, or a cough, and can carefully match the product to whether your cough is dry or chesty.
      </p>
      <p>
        Just as importantly, they check that what you take is completely safe alongside your regular prescriptions. That last part matters much more than people think:
      </p>
      <ul>
        <li>Some oral decongestants (like pseudoephedrine or phenylephrine) are <strong>not suitable</strong> if you have high blood pressure or glaucoma.</li>
        <li>Many multi-symptom cold products already contain paracetamol. Taking a separate paracetamol tablet on top can accidentally double your dose, risking liver strain.</li>
      </ul>
      <p>
        Always tell your pharmacist about any long-term medical conditions, pregnancy, or other daily medications before buying any cold or flu remedies.
      </p>

      <h2>What about antibiotics?</h2>
      <p>
        <strong>Colds and the flu are caused by viruses, and antibiotics do not work on viruses.</strong> In the UAE, antibiotics are strictly prescription-only under Ministry of Health and Prevention (MOHAP) and Dubai Health Authority (DHA) regulations, so a pharmacist will not dispense them for a common cold.
      </p>
      <p>
        This regulation protects your health: taking antibiotics when you do not need them will not make you recover faster and can lead to antibiotic resistance, making them less effective when you truly face a bacterial infection.
      </p>

      <h2>When should you see a doctor?</h2>
      <p>
        A pharmacist is trained to recognize when symptoms go beyond what can be treated at the pharmacy counter. <strong>See a doctor promptly</strong> if you or a family member experience any of the following warning signs:
      </p>
      <div class="my-6 p-6 bg-red-50/70 border border-red-200 rounded-2xl">
        <ul class="space-y-2 text-red-950 font-medium m-0">
          <li>• Trouble breathing, shortness of breath, wheezing or chest pain</li>
          <li>• A fever that lasts more than three consecutive days, or an unusually high fever</li>
          <li>• Symptoms that initially improve and then suddenly become significantly worse</li>
          <li>• Confusion, unusual drowsiness, or signs of dehydration (e.g. very little urine, dry tongue, dizziness)</li>
          <li>• Persistent vomiting where fluids cannot be kept down</li>
          <li>• A baby with a fever, especially infants under three months old</li>
        </ul>
      </div>
      <p>
        People with asthma, diabetes, heart disease, chronic kidney disease, or a weakened immune system, as well as pregnant women and older adults, should get checked by a doctor earlier rather than waiting.
      </p>
      <p class="font-bold text-red-600">
        In an emergency in the UAE, call 998 immediately.
      </p>

      <h2>What about children?</h2>
      <p>
        Children’s doses depend strictly on their age and weight, and adult products are often dangerous for young bodies. Please consult a pharmacist before giving any medication to a child and follow the package label exactly.
      </p>
      <ul>
        <li><strong>Aspirin is never recommended</strong> for children and teenagers due to the risk of Reye's syndrome.</li>
        <li><strong>Honey</strong> is a proven natural soother for coughs in children over 1 year of age, but it must <em>never</em> be given to infants under 12 months due to infant botulism risk.</li>
      </ul>

      <h2>Simple things that help at home</h2>
      <p>
        Supporting your body's immune system remains the best route to recovery:
      </p>
      <ul>
        <li><strong>Rest &amp; Hydration:</strong> Get plenty of sleep, drink plenty of water, and keep warm herbal teas and broth on hand.</li>
        <li><strong>Hygiene:</strong> Wash your hands frequently with soap, sneeze or cough into your elbow, and stay home while you have a fever so you do not spread the virus to colleagues or classmates.</li>
        <li><strong>Prevention:</strong> A yearly influenza vaccine is your best defense against seasonal flu strains. Ask your doctor or clinic about receiving the flu shot early before peak flu season in the UAE.</li>
      </ul>

      <h2>How Pharm C can help</h2>
      <p>
        Our licensed pharmacists are here to support you every step of the way. We can assess your symptoms, recommend suitable remedies, and give you honest, reliable advice on whether you need a doctor's consultation.
      </p>
      <p>
        Want to learn more about our healthcare professionals? Visit our <a href="/about/team" class="text-primary-blue font-semibold underline">Pharm C Team</a> page or explore our full range of wellness and prescription <a href="/services" class="text-primary-blue font-semibold underline">pharmacy services</a>.
      </p>

      <!-- Express Delivery Feature Card -->
      <div class="my-10 p-6 md:p-8 bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE]/50 rounded-3xl border border-[#BAE6FD] shadow-lg shadow-sky-900/5 flex flex-col md:flex-row gap-6 md:gap-8 items-center not-prose">
        <div class="w-full md:w-56 h-48 md:h-44 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-sky-100 bg-sky-950/5 flex items-center justify-center">
          <img 
            src="/blog/express-delivery-card.svg" 
            alt="Pharm C Free Express 24/7 Delivery across Dubai, Sharjah and Ajman" 
            class="w-full h-full object-cover"
          />
        </div>
        <div class="flex-1 space-y-3.5 text-left">
        

          <h3 class="text-xl md:text-2xl font-bold text-primary-navy tracking-tight leading-snug m-0">
            Feeling Unwell? Let Us Bring It to You
          </h3>

          <p class="text-sm md:text-base text-gray-600 leading-relaxed m-0">
            If you do not feel well enough to leave your home, take advantage of our <strong>24/7 online pharmacy with free express delivery</strong> directly to your front door across <strong>Dubai, Sharjah, and Ajman</strong>.
          </p>

          <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs md:text-sm text-gray-700 font-medium pt-0.5">
            <span class="inline-flex items-center gap-1.5 text-sky-900">
              <span class="w-1.5 h-1.5 rounded-full bg-primary-blue"></span> Under 60 Mins Dispatch
            </span>
            <span class="inline-flex items-center gap-1.5 text-sky-900">
              <span class="w-1.5 h-1.5 rounded-full bg-primary-blue"></span> Temperature-Controlled
            </span>
            <span class="inline-flex items-center gap-1.5 text-sky-900">
              <span class="w-1.5 h-1.5 rounded-full bg-primary-blue"></span> Pharmacist Verified
            </span>
          </div>

          <div class="pt-2 flex flex-wrap gap-3 items-center">
            <a 
              href="tel:800722335" 
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-navy text-white text-xs md:text-sm font-bold rounded-xl hover:bg-primary-blue transition-all shadow-md shadow-primary-navy/10 group"
            >
              <svg class="w-4 h-4 text-primary-blue group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.72 11.72 0 003.68.59 1 1 0 011 1v3.48a1 1 0 01-1 1A17.93 17.93 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.72 11.72 0 00.59 3.68 1 1 0 01-.24 1.02l-2.23 2.09z"/>
              </svg>
              <span>Call Toll Free 800 722 335</span>
            </a>
            <a 
              href="/branches" 
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-gray-300 text-primary-navy text-xs md:text-sm font-bold rounded-xl hover:border-primary-blue hover:text-primary-blue transition-all shadow-sm"
            >
              <span>Find Nearest Branch</span>
              <span class="text-xs font-bold">→</span>
            </a>
          </div>
        </div>
      </div>

      <h2>Frequently asked questions</h2>
      <div class="space-y-4 my-6">
        <div class="p-5 rounded-xl border border-gray-100 bg-gray-50/60">
          <h3 class="text-base font-bold text-gray-900 m-0 mb-2">Can I go to work with a cold?</h3>
          <p class="text-sm text-gray-600 m-0">
            If you only have mild symptoms and no fever, many people do, but make sure to cover coughs, wash your hands often, and avoid close contact. With a fever or full-blown flu, it is safer for you and your colleagues to stay home.
          </p>
        </div>
        <div class="p-5 rounded-xl border border-gray-100 bg-gray-50/60">
          <h3 class="text-base font-bold text-gray-900 m-0 mb-2">How long is the flu contagious?</h3>
          <p class="text-sm text-gray-600 m-0">
            People are generally most contagious in the first three to four days of illness, and can spread the virus from about a day before symptoms start up to five to seven days after.
          </p>
        </div>
        <div class="p-5 rounded-xl border border-gray-100 bg-gray-50/60">
          <h3 class="text-base font-bold text-gray-900 m-0 mb-2">Can I take cold medicine with my regular tablets?</h3>
          <p class="text-sm text-gray-600 m-0">
            Not always. Always ask a pharmacist first, because active ingredients like pseudoephedrine or NSAIDs can interact with blood pressure, heart, diabetes, and other medications.
          </p>
        </div>
      </div>

      <!-- Medical Disclaimer -->
      <div class="mt-12 p-4 bg-gray-100/80 rounded-xl border border-gray-200 text-xs text-gray-500 leading-relaxed italic">
        <strong>Medical Disclaimer:</strong> This article is provided for general health information and educational purposes only, and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified healthcare provider with any questions you may have regarding a medical condition.
      </div>
    `,
  },
];
