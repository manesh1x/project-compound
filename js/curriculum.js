// Lesson content: three phases, with quizzes and scenarios for each lesson.
export const PHASES = [
  {
    n: 1,
    title: "Phase 1: Money Foundations",
    sub: "Spending, budgeting, banking, earning, and saving. The habits everything else rests on.",
  },
  {
    n: 2,
    title: "Phase 2: Credit and Debt",
    sub: "Borrow on purpose, build a score that works for you, and know what debt really costs.",
  },
  {
    n: 3,
    title: "Phase 3: Grow and Protect",
    sub: "Let time work for you, understand your paycheck, and keep what you earn safe.",
  },
];
export const LESSONS = [
  {
    id: "1.1",
    phase: 1,
    title: "Your Money Mindset",
    mins: 35,
    blurb: "Needs, wants, spending triggers, and the habit that makes saving automatic.",
    vid: "ULmynkMo5TI",
    vidTitle: "Money Mindset for Teens",
    body: [
      {
        h: "Money is a tool, not a score",
        p: [
          "Every dollar you earn has three jobs: cover your needs, pay for your wants, and build your future. People who feel in control of money decide that split on purpose instead of finding out at the end of the month.",
        ],
      },
      {
        h: "Your money story",
        p: [
          'Everyone grows up with beliefs about money, picked up from family, friends, and social media. Some help ("save a little every week") and some hurt ("you only live once, so spend it"). Noticing your beliefs is the first step to choosing your habits on purpose.',
        ],
      },
      {
        h: "Needs, wants, and the gray area",
        ul: [
          "Needs are what you cannot function without: food, housing, transport to work or school, a basic phone plan.",
          "Wants make life nicer: takeout, subscriptions, new shoes, concert tickets.",
          "The gray area is real. A phone plan is a need. The newest phone is a want.",
        ],
      },
      {
        h: "Spending triggers",
        ul: [
          "Stress or boredom: shopping to feel better.",
          "Social pressure: not wanting to miss out when friends spend.",
          "Sales and countdown timers designed to rush you.",
          "Seeing influencers show off purchases all day.",
        ],
        p: [
          "A simple defense is the 24-hour rule: wait a day before any non-essential purchase over about $20. Many wants disappear overnight.",
        ],
      },
      {
        h: "Pay yourself first",
        p: [
          'Move a set amount into savings the moment money arrives, before you spend any of it. Saving "whatever is left" rarely works because there is rarely anything left.',
        ],
      },
    ],
    body2: [
      {
        h: "Spend on what you love",
        p: [
          "Pick the two or three things that really matter to you and spend generously there. Cut the rest without guilt. Someone who loves live music might spend on tickets and skip daily takeout. The goal is not to spend less on everything. It is to stop spending on things you do not care about.",
        ],
      },
    ],
    vocab: [
      ["Income", "Money you earn or receive, such as wages, tips, or gifts."],
      ["Opportunity cost", "What you give up when you pick one choice over another."],
      ["Delayed gratification", "Waiting for a bigger reward instead of taking a smaller one now."],
    ],
    take: [
      "Decide your money split on purpose, before the month starts.",
      "Notice what triggers your spending and add a 24-hour pause.",
      "Pay yourself first so saving is automatic, not leftover.",
    ],
    quiz: [
      {
        q: 'What does "pay yourself first" mean?',
        o: [
          "Spend on wants before paying bills",
          "Move money into savings as soon as you get paid",
          "Borrow money from your own account",
          "Keep all your cash at home",
        ],
        a: 1,
        why: "Saving first turns it into a habit instead of a leftover.",
      },
      {
        q: "You see a $60 jacket you want, but it was not in your plan. What does the 24-hour rule suggest?",
        o: [
          "Buy it now before it sells out",
          "Wait a day, then decide if you still want it",
          "Put it on a credit card",
          "Ask friends to vote",
        ],
        a: 1,
        why: "Waiting breaks the urgency and filters out impulse buys.",
      },
    ],
    scen: {
      setup:
        "You get $200 for your birthday. You want a $60 concert ticket and you have no savings yet. What do you do?",
      o: [
        {
          t: "Spend all $200 on the concert and new clothes.",
          ok: false,
          fb: "Fun now, but you would have nothing set aside if your phone breaks next week.",
        },
        {
          t: "Save $60 first, buy the ticket, and keep the rest as flexible spending money.",
          ok: true,
          fb: "You paid yourself first and still got the thing you wanted. That balance is what makes a plan last.",
        },
        {
          t: "Save every cent and skip the concert.",
          ok: false,
          fb: "Safe, but a plan with zero fun tends to collapse. A small planned treat keeps you consistent.",
        },
      ],
    },
  },
  {
    id: "1.2",
    phase: 1,
    title: "Smart Spending",
    mins: 40,
    blurb: "Beat impulse buys, compare prices, and spot the tricks built to make you spend.",
    sim: "subs",
    vid: "aRcXutXvfmM",
    vidTitle: "Financial Literacy: Needs and Wants",
    body: [
      {
        h: "Every purchase has a real price",
        p: [
          "The price tag is only part of the cost. The rest is what you could have done with that money instead. Spending $80 on shoes means not putting $80 toward a goal, and that trade is called opportunity cost.",
        ],
      },
      {
        h: "Compare before you buy",
        ul: [
          "Check the unit price (cost per ounce, per item, per use) instead of the sticker price.",
          "Compare at least three sellers, and look at the total after tax and shipping.",
          "Ask whether used, refurbished, or a store brand does the same job.",
          "Wait for a planned sale on things you were going to buy anyway.",
        ],
      },
      {
        h: "Tricks built to make you spend",
        ul: [
          'Countdown timers and "only 2 left" banners create fake urgency.',
          "Free shipping minimums nudge you to add items you did not want.",
          '"Buy now, pay later" splits a price into pieces, which makes it feel smaller and makes overspending easier.',
          "Free trials that quietly turn into monthly charges.",
        ],
      },
      {
        h: "Subscriptions add up quietly",
        p: [
          "A $9 plan feels tiny, but five of them cost $540 a year. Review your subscriptions every few months and cancel anything you did not use in the last 30 days. Use the console below to see your own numbers.",
        ],
      },
    ],
    body2: [
      {
        h: "Spend with a plan, not a mood",
        p: [
          'Keep a "wants list" of things you would like. Add price and date. When you reach the date and still want it, buy it from your wants budget. This keeps your wants happy without wrecking your plan.',
        ],
      },
    ],
    vocab: [
      ["Impulse buy", "An unplanned purchase made on emotion, usually fast."],
      ["Unit price", "The cost per single unit, used to compare different sizes fairly."],
      ["Subscription", "A repeating charge, usually monthly or yearly, for ongoing access."],
    ],
    take: [
      "The real cost of a purchase includes what you give up.",
      "Compare unit prices and total costs, not sticker prices.",
      "Review subscriptions regularly. Small charges add up to big ones.",
    ],
    quiz: [
      {
        q: "What is opportunity cost?",
        o: [
          "The sales tax on a purchase",
          "What you give up when you choose one option over another",
          "The fee a store charges for returns",
          "The interest on a loan",
        ],
        a: 1,
        why: "Spending on one thing means not spending that money on something else.",
      },
      {
        q: "Five streaming and app subscriptions cost $9 each per month. About how much is that per year?",
        o: ["$45", "$108", "$540", "$900"],
        a: 2,
        why: "5 x $9 = $45 a month, and $45 x 12 = $540.",
      },
    ],
    scen: {
      setup:
        "A shopping app shows a $120 jacket with a countdown timer that says the sale ends in 10 minutes. You like it, but it was not in your plan.",
      o: [
        {
          t: "Buy it right now so you do not miss out.",
          ok: false,
          fb: "The timer is designed to stop you from thinking. Sales like this come back often.",
        },
        {
          t: "Close the app, add it to your wants list, and decide after 24 hours.",
          ok: true,
          fb: "You took away the pressure. If you still want it tomorrow and it fits your wants budget, you can buy it calmly.",
        },
        {
          t: "Use buy now, pay later so the price feels smaller.",
          ok: false,
          fb: "Splitting the cost does not make it cheaper, and missed payments can add fees.",
        },
      ],
    },
  },
  {
    id: "1.3",
    phase: 1,
    title: "Budgeting That Works",
    mins: 45,
    blurb: "The 50/30/20 split, tracking, and how to adjust a budget to your real life.",
    sim: "budget",
    vid: "OZQQMYfaBT4",
    vidTitle: "The 50-30-20 Rule: Budgeting for Needs, Wants, and Savings",
    body: [
      {
        h: "A budget is a plan, not a punishment",
        p: [
          "A budget simply tells your money where to go before it disappears. It gives you permission to spend on wants without guilt, because that spending is already in the plan.",
        ],
      },
      {
        h: "The 50/30/20 starting point",
        ul: [
          "50% to needs",
          "30% to wants",
          "20% to savings and paying down debt",
          "It is a starting line, not a law. If rent takes 60% of your pay, shrink wants first and keep saving something.",
        ],
      },
      {
        h: "Track before you tweak",
        p: [
          "For one month, write down everything you spend, in an app or a notes file. Most people find two or three categories quietly eating the budget. Group spending into needs, wants, and savings, then compare to your targets.",
        ],
      },
      { h: "Common budgeting methods" },
    ],
    cards: [
      ["📊 50/30/20", "Split take-home pay into needs, wants, and savings.", "Best for: your first budget"],
      [
        "✉️ Envelope",
        "Give each category its own pot. When a pot is empty, you stop.",
        "Best for: overspending",
      ],
      [
        "🧮 Zero-based",
        "Give every dollar a job until income minus plans equals zero.",
        "Best for: tight budgets",
      ],
    ],
    body2: [
      {
        h: "Irregular income",
        p: [
          "If your pay changes week to week (tips, babysitting, gigs), build your budget from your lowest typical month. When you earn more, send the extra straight to savings or goals instead of raising your spending.",
        ],
      },
      {
        h: "Review monthly",
        p: [
          "Spend ten minutes at the end of each month. What went over? What went under? Adjust next month. A budget that never changes is usually a budget nobody uses.",
        ],
      },
    ],
    vocab: [
      ["Take-home pay", "Your pay after taxes and deductions. Also called net pay."],
      ["Fixed expense", "A cost that stays the same each month, like a phone plan."],
      ["Variable expense", "A cost that changes, like food or entertainment."],
    ],
    take: [
      "Start with 50/30/20, then adjust to your situation.",
      "Track a full month of spending before judging your habits.",
      "Budget from your lowest typical income, and save the extra.",
    ],
    quiz: [
      {
        q: "On $2,000 a month, how much does the 50/30/20 rule send to savings and debt?",
        o: ["$200", "$400", "$600", "$1,000"],
        a: 1,
        why: "20% of $2,000 is $400.",
      },
      {
        q: "Your income changes every week. What is a smart way to budget?",
        o: [
          "Budget from your highest week",
          "Budget from your lowest typical month and save the extra",
          "Skip budgeting",
          "Spend first, then see what is left",
        ],
        a: 1,
        why: "Planning around your low month keeps you safe, and extra money becomes a bonus for savings.",
      },
    ],
    scen: {
      setup:
        "Your wants budget is $240 and you have spent $230 by the 12th. A friend invites you to dinner for $35.",
      o: [
        {
          t: "Put it on a credit card and sort it out later.",
          ok: false,
          fb: '"Later" usually means interest. It also teaches the budget can be ignored.',
        },
        {
          t: "Suggest a cheaper plan, or skip another want this month to cover it.",
          ok: true,
          fb: "You kept the total the same and still showed up. That is budgeting working as designed.",
        },
        {
          t: "Pull $35 out of savings.",
          ok: false,
          fb: "Raiding savings turns into a habit. If you ever do it, make it a one-time swap and replace it right away.",
        },
      ],
    },
  },
  {
    id: "1.4",
    phase: 1,
    title: "Banking Basics",
    mins: 40,
    blurb: "Checking, savings, debit cards, fees, and how to keep your money insured.",
    sim: "grow-bank",
    vid: "guAaA1-CxT4",
    vidTitle: "What is a Bank Account? Checking and Savings for Beginners",
    body: [
      {
        h: "Why use a bank at all",
        p: [
          "A bank or credit union keeps your money safe, makes it easy to receive pay by direct deposit, and lets you pay without carrying cash. Money in your pocket can be lost or stolen. Money in an insured account is protected.",
        ],
      },
      {
        h: "Checking versus savings",
        ul: [
          "Checking is for money you will spend soon. It comes with a debit card, checks, and easy transfers.",
          "Savings is for money you want to keep. It usually earns interest and may limit how often you can withdraw.",
          "Most people use both: checking for spending, savings for goals and emergencies.",
        ],
      },
      {
        h: "How your money is protected",
        p: [
          "In the United States, the FDIC insures deposits at banks, and the NCUA does the same at credit unions, up to $250,000 per depositor, per institution, per ownership category. If the institution fails, your insured money is covered.",
        ],
      },
      {
        h: "Fees to watch for",
        ul: [
          "Monthly maintenance fees, which many accounts waive with direct deposit or a minimum balance.",
          "Overdraft fees, which can cost around $30 or more each time at some banks.",
          "Out-of-network ATM fees.",
          "Check the fee schedule before you open an account, and ask for one with no monthly fee.",
        ],
      },
      {
        h: "Debit cards and safety",
        p: [
          "A debit card pulls money straight from your checking account. Check your balance often, turn on text alerts, and report a lost card right away. Never share your PIN or one-time codes with anyone.",
        ],
      },
    ],
    cards: [
      ["🧾 Checking", "Everyday spending, debit card, bill pay.", "Best for: money you will use soon"],
      ["🐷 Savings", "Earns interest, discourages spending.", "Best for: goals and emergencies"],
      ["🤝 Credit union", "Member-owned, often lower fees and better rates.", "Best for: low-fee accounts"],
    ],
    body2: [
      {
        h: "Interest and APY",
        p: [
          "APY, or annual percentage yield, tells you how much a savings account pays in a year after compounding. A higher APY means more growth. Try the console below to compare 0.5% and 4% on the same savings.",
        ],
      },
    ],
    vocab: [
      ["FDIC", "The agency that insures bank deposits up to $250,000 per depositor, per institution."],
      ["Overdraft", "Spending more than you have in checking, which can trigger a fee."],
      ["APY", "Annual percentage yield, the yearly growth rate of a savings account including compounding."],
    ],
    take: [
      "Use checking for spending and savings for goals.",
      "Choose an insured bank or credit union with low fees.",
      "Set up alerts and check your balance so you avoid overdrafts.",
    ],
    quiz: [
      {
        q: "What does the FDIC do?",
        o: [
          "Sets your credit score",
          "Insures bank deposits up to the legal limit",
          "Lends money to students",
          "Collects income taxes",
        ],
        a: 1,
        why: "FDIC insurance protects deposits if a bank fails.",
      },
      {
        q: "Which account is best for money you plan to spend this month?",
        o: ["A long-term CD", "Checking", "A retirement account", "A brokerage account"],
        a: 1,
        why: "Checking is built for easy access and everyday spending.",
      },
    ],
    scen: {
      setup:
        "Your checking balance is $40 and a $55 streaming and phone bill is about to be charged automatically.",
      o: [
        {
          t: "Ignore it and hope the bank approves it.",
          ok: false,
          fb: "The charge could overdraft your account and add a fee on top of the bill.",
        },
        {
          t: "Transfer money from savings to checking before the charge hits.",
          ok: true,
          fb: "You covered the bill and avoided a fee. Then adjust your budget so checking has a buffer next month.",
        },
        {
          t: "Close your checking account.",
          ok: false,
          fb: "The bill will still try to charge, and you would lose a tool you need.",
        },
      ],
    },
  },
  {
    id: "1.5",
    phase: 1,
    title: "Earning Income",
    mins: 40,
    blurb: "First jobs, side income, and what you actually keep from what you earn.",
    sim: "hustle",
    vid: "RgZ_pirtL80",
    vidTitle: "8 Side Hustles Teens Can Start This Summer",
    body: [
      {
        h: "Where income comes from",
        ul: [
          "Wages: you are paid for your time, hourly or by salary.",
          "Self-employment: you sell a service or product, such as lawn care or tutoring.",
          "Gifts and allowance: helpful, but not something you can count on.",
          "Investments: earnings from money you already have. This comes later.",
        ],
      },
      {
        h: "Employee or self-employed",
        p: [
          "An employee has taxes taken out of each paycheck by the employer. A self-employed person gets paid in full but has to set money aside for taxes. In general, if you earn $400 or more from self-employment in a year you may owe self-employment tax and need to file a return. Ask a parent or tax professional to check your situation.",
        ],
      },
      {
        h: "Think in hourly rate",
        p: [
          "The pay that matters is your real hourly rate after costs. A $15 an hour job with a $5 commute cost per shift pays less than it looks. A side gig with supplies and fees can pay less per hour than a regular job. Compare opportunities by profit per hour.",
        ],
      },
      {
        h: "Start small, grow skills",
        ul: [
          "Pick something you already do well: tutoring, pet care, design, editing, lawn care.",
          "Charge fairly and show up reliably. Repeat customers are worth more than one big job.",
          "Keep simple records of money in and money out.",
          "Reinvest a little into tools or skills that raise your rate.",
        ],
      },
      {
        h: "Use the console",
        p: [
          "Try the side hustle calculator below. Change your rate, hours, and costs to see profit and what you take home after setting money aside for taxes.",
        ],
      },
    ],
    body2: [
      {
        h: "Money is not the only payoff",
        p: [
          "A first job also teaches reliability, teamwork, and how to handle customers. Those skills raise your future pay more than almost any single paycheck.",
        ],
      },
    ],
    vocab: [
      ["Gross income", "Total money earned before taxes or costs."],
      ["Net income", "What is left after taxes and costs."],
      ["Self-employment", "Working for yourself instead of an employer."],
    ],
    take: [
      "Compare opportunities by profit per hour, not by headline pay.",
      "Self-employed income means you set aside money for taxes.",
      "Reliable work builds skills that raise future income.",
    ],
    quiz: [
      {
        q: "You earn $400 mowing lawns and spent $60 on gas and supplies. What is your profit before taxes?",
        o: ["$460", "$400", "$340", "$60"],
        a: 2,
        why: "Profit is income minus costs: $400 - $60 = $340.",
      },
      {
        q: "Why should self-employed workers set money aside from each payment?",
        o: [
          "To pay for taxes later",
          "Because banks require it",
          "To pay customers back",
          "Because it lowers their rate",
        ],
        a: 0,
        why: "No employer withholds tax for you, so you need to set money aside yourself.",
      },
    ],
    scen: {
      setup:
        "You are offered a babysitting gig for $15 an hour, but it needs a 30-minute drive each way that costs $6 in gas per trip. The job is only 2 hours.",
      o: [
        {
          t: "Take it. $30 is $30.",
          ok: false,
          fb: "Gas costs $12 round trip and the drive takes an hour, so your real pay per hour is much lower than $15.",
        },
        {
          t: "Work out profit per hour including travel time and gas before deciding, or ask for a longer shift.",
          ok: true,
          fb: "Your real profit is $18 for about 3 hours, or about $6 an hour. A longer shift or closer gig would pay better.",
        },
        {
          t: "Refuse all small jobs forever.",
          ok: false,
          fb: "Small jobs can be great. The point is to check the real numbers each time.",
        },
      ],
    },
  },
  {
    id: "1.6",
    phase: 1,
    title: "Saving and Emergency Funds",
    mins: 40,
    blurb: "Build a cushion so surprises do not become debt.",
    sim: "grow-save",
    vid: "GpQwvHndPMs",
    vidTitle: "How Much Emergency Fund Do You Really Need?",
    body: [
      {
        h: "Why an emergency fund",
        p: [
          "A cracked phone screen, a car repair, a lost shift. Without cash set aside, surprises land on credit cards that often charge 20% or more.",
        ],
      },
      {
        h: "How much",
        ul: [
          "Starter goal: $500 to $1,000.",
          "Full goal: three to six months of essential expenses.",
          "Keep it separate from your everyday spending money.",
        ],
      },
      {
        h: "Where to keep it",
        p: [
          "A savings account at an FDIC-insured bank or an NCUA-insured credit union. Coverage is up to $250,000 per depositor, per institution. Compare your options:",
        ],
      },
    ],
    cards: [
      ["🏦 Savings account", "Easy access, earns interest, insured.", "Best for: emergency fund"],
      [
        "📅 CD",
        "Lock money for a set term at a fixed rate. Early withdrawal costs a penalty.",
        "Best for: goals with a date",
      ],
      [
        "💵 Money market",
        "Savings-like, with some check-writing perks. Rates vary.",
        "Best for: larger balances",
      ],
    ],
    body2: [
      {
        h: "Make it automatic",
        p: [
          "Set up an automatic transfer to savings on payday. Even $20 a week becomes $1,040 in a year, before any interest. Automatic beats willpower every time.",
        ],
      },
      {
        h: "Goals beyond emergencies",
        p: [
          "Once your emergency fund is started, add separate savings goals: a car, a laptop, a trip. Give each goal a target amount and a date. Dividing the target by the number of months tells you what to save each month.",
        ],
      },
    ],
    vocab: [
      ["Emergency fund", "Cash set aside for unexpected, necessary costs."],
      ["Liquidity", "How quickly you can turn money into cash without losing value."],
      ["Sinking fund", "Money saved in advance for a planned future cost."],
    ],
    take: [
      "Start with $500 to $1,000, then build toward 3 to 6 months of needs.",
      "Keep emergency money insured, separate, and easy to reach.",
      "Automate saving so it happens before you can spend it.",
    ],
    quiz: [
      {
        q: "Where should an emergency fund live?",
        o: [
          "In individual stocks",
          "In a separate insured savings account",
          "In your checking account with spending money",
          "In cryptocurrency",
        ],
        a: 1,
        why: "Insured, separate, and easy to reach is the whole job description.",
      },
      {
        q: "You want a $600 laptop in 6 months. How much should you save each month?",
        o: ["$50", "$100", "$150", "$600"],
        a: 1,
        why: "$600 divided by 6 months is $100 per month.",
      },
    ],
    scen: {
      setup: "Your laptop dies right before finals. The repair is $180. Your emergency fund holds $400.",
      o: [
        {
          t: "Use the emergency fund, then rebuild it over the next few paychecks.",
          ok: true,
          fb: "This is exactly what the fund is for. Schoolwork is a need, and you avoided card interest.",
        },
        {
          t: "Put it on a credit card so the fund stays untouched.",
          ok: false,
          fb: "Then the fund is just sitting there while you pay interest. Use it, then refill it.",
        },
        {
          t: "Skip the repair and borrow a friend’s laptop for months.",
          ok: false,
          fb: "School is a need. Delaying the fix puts your grades at risk to protect a balance.",
        },
      ],
    },
  },
  {
    id: "2.1",
    phase: 2,
    title: "How Credit Scores Work",
    mins: 40,
    blurb: "The five factors behind your number, and the one you control most.",
    sim: "util",
    vid: "W_ZL1KED52Q",
    vidTitle: "How Credit Scores Work, Explained Simply",
    body: [
      {
        h: "What a score is",
        p: [
          "A three-digit number, usually 300 to 850, that tells lenders how likely you are to repay. A better score can mean lower interest on loans, easier apartment approvals, and sometimes cheaper insurance.",
        ],
      },
      {
        h: "The five factors (FICO weights)",
        ul: [
          "Payment history, about 35%: paying on time.",
          "Amounts owed, about 30%: how much of your limit you use.",
          "Length of credit history, about 15%.",
          "New credit, about 10%.",
          "Credit mix, about 10%.",
        ],
      },
      {
        h: "Utilization",
        p: [
          "Utilization is your balance divided by your limit. Staying under 30% is a common guideline, and under 10% is stronger. Try the console below.",
        ],
      },
      {
        h: "What is on your credit report",
        ul: [
          "Your accounts: cards, loans, and when you opened them.",
          "Your payment history, including any late payments.",
          "Hard inquiries, which appear when you apply for new credit.",
          "Public records, such as some collections.",
        ],
      },
      {
        h: "What is not in your score",
        p: [
          "Your income, savings, age, and where you live are not part of your credit score. Checking your own score does not hurt it. That check is called a soft inquiry.",
        ],
      },
    ],
    body2: [
      {
        h: "Why a good score saves real money",
        p: [
          "On a $20,000 loan, a lower score can mean a rate several points higher. That can add thousands of dollars in interest over the life of the loan. A good score is a discount you earn by paying on time.",
        ],
      },
    ],
    vocab: [
      ["Credit report", "A record of your borrowing and repayment history."],
      ["Utilization", "The share of your available credit that you are using."],
      [
        "Hard inquiry",
        "A lender check when you apply for credit, which can lower your score slightly for a short time.",
      ],
    ],
    take: [
      "Paying on time matters most, then keeping balances low.",
      "Checking your own score never hurts it.",
      "A strong score saves real money on loans.",
    ],
    quiz: [
      {
        q: "Which factor has the biggest weight in a FICO score?",
        o: ["Payment history", "Credit mix", "Number of cards you own", "Your income"],
        a: 0,
        why: "Paying on time is about 35% of the score. Income is not part of it.",
      },
      {
        q: "Does checking your own credit score lower it?",
        o: [
          "Yes, by about 50 points",
          "Yes, but only on weekends",
          "No, a soft inquiry does not hurt your score",
          "Only if you check twice",
        ],
        a: 2,
        why: "Checking your own score is a soft inquiry and does not affect it.",
      },
    ],
    scen: {
      setup: "You have a card with a $1,000 limit and a $700 balance. Your statement closes in three days.",
      o: [
        {
          t: "Pay it down below $300 before the statement closes.",
          ok: true,
          fb: "That brings utilization under 30% at the moment it gets reported. Pay the rest on time too.",
        },
        {
          t: "Open three new cards to spread the spending around.",
          ok: false,
          fb: "New credit is about 10% of your score, and more cards make overspending easier.",
        },
        {
          t: "Close the card to start fresh.",
          ok: false,
          fb: "Closing cuts your available credit, which can push utilization up, and it can shorten your history over time.",
        },
      ],
    },
  },
  {
    id: "2.2",
    phase: 2,
    title: "Credit Cards and Interest",
    mins: 45,
    blurb: "How interest works, why minimums are a trap, and how to use a card safely.",
    sim: "payoff",
    vid: "g_H6KVVuC7M",
    vidTitle: "How Credit Card Interest Actually Works",
    body: [
      {
        h: "APR",
        p: [
          "Annual percentage rate is the yearly cost of carrying a balance. Many cards charge 20% or more. If you pay the full statement balance every month, you typically pay no interest at all.",
        ],
      },
      { h: "Know your card types" },
    ],
    cards: [
      [
        "💳 Debit card",
        "Spends money you already have. No interest, but it does not build credit.",
        "Best for: everyday spending",
      ],
      [
        "🧾 Credit card",
        "Borrow now, pay later. Builds credit when paid on time.",
        "Best for: building credit",
      ],
      [
        "🔒 Secured card",
        "Your deposit becomes your limit. Easier to qualify for.",
        "Best for: first-time credit",
      ],
    ],
    body2: [
      {
        h: "How interest builds",
        p: [
          "Card issuers turn your APR into a daily rate and add interest to your balance. Unpaid interest then earns interest too. That compounding is why a card balance can grow even when you stop spending.",
        ],
      },
      {
        h: "The minimum payment trap",
        p: [
          "Minimums are set low so the debt lasts a long time. Move the payment slider below and watch the months and the interest change.",
        ],
      },
      {
        h: "Grace period",
        p: [
          "If you pay your full statement balance by the due date, most cards charge no interest on new purchases. Carrying a balance usually ends that grace period.",
        ],
      },
      {
        h: "Habits that work",
        ul: [
          "Turn on autopay for at least the minimum so you are never late.",
          "Pay the full balance whenever you can.",
          "Treat a credit card like a debit card: only spend money you already have.",
        ],
      },
    ],
    vocab: [
      ["APR", "Annual percentage rate. The yearly cost of borrowing on a card."],
      ["Minimum payment", "The smallest amount you must pay each month to stay in good standing."],
      [
        "Grace period",
        "Time between a statement and its due date when new purchases do not accrue interest if you paid in full.",
      ],
    ],
    take: [
      "Pay the full statement balance and you avoid interest.",
      "Minimum payments stretch debt out for years.",
      "Use autopay for at least the minimum to protect your score.",
    ],
    quiz: [
      {
        q: "You carry a balance. Which approach costs you the least overall?",
        o: [
          "Paying only the minimum",
          "Paying more than the minimum each month",
          "Paying the minimum when you remember",
          "Paying only the interest",
        ],
        a: 1,
        why: "Every extra dollar goes to principal, which shrinks the balance that interest is charged on.",
      },
      {
        q: "What usually happens if you pay your full statement balance by the due date?",
        o: [
          "You pay a bigger fee",
          "You typically pay no interest on purchases",
          "Your limit goes down",
          "Your score drops",
        ],
        a: 1,
        why: "Paying in full during the grace period avoids interest on new purchases.",
      },
    ],
    scen: {
      setup: "You owe $1,500 at 24% APR and you have an extra $100 a month.",
      o: [
        {
          t: "Keep paying the minimum and spend the extra.",
          ok: false,
          fb: "The balance barely moves while interest keeps adding up.",
        },
        {
          t: "Add the $100 to your payment every month until the card is gone.",
          ok: true,
          fb: "Paying off a 24% balance is a guaranteed 24% return, better than any savings account.",
        },
        {
          t: "Put the $100 in savings and ignore the card.",
          ok: false,
          fb: "Savings may earn around 4%, the card costs 24%. After a small starter emergency fund, the card comes first.",
        },
      ],
    },
  },
  {
    id: "2.3",
    phase: 2,
    title: "Building Credit Young",
    mins: 40,
    blurb: "Safe ways to start a credit history, even before you have a job.",
    vid: "5Zw6ZeKKZRM",
    vidTitle: "How to Establish Credit as a Young Person",
    body: [
      {
        h: "Why start early",
        p: [
          "Length of credit history is part of your score, and landlords, lenders, and sometimes employers look at it. Starting small and safely in your late teens gives you a head start.",
        ],
      },
      {
        h: "The rules for young applicants",
        p: [
          "You generally need to be 18 to sign a credit agreement on your own. Under 21, federal rules require you to show your own income or have a co-signer to get a credit card. That is why many people begin with the options below.",
        ],
      },
      {
        h: "Safe ways to begin",
        ul: [
          "Become an authorized user on a parent or guardian’s card, if their issuer reports it to the credit bureaus.",
          "Open a secured card, where your deposit becomes your limit.",
          "Try a credit-builder loan from a credit union, where payments are saved for you and reported.",
          "Keep a bank account in good standing, which makes later approvals easier.",
        ],
      },
      {
        h: "The three habits that build a score",
        ul: [
          "Pay every bill on time, every time. Set up autopay.",
          "Keep balances low, ideally under 30% of your limit.",
          "Do not open lots of accounts at once.",
        ],
      },
      {
        h: "Check your reports",
        p: [
          "You can get free credit reports from each of the three bureaus (Equifax, Experian, and TransUnion) at AnnualCreditReport.com. Look for accounts you do not recognize, since those can be a sign of identity theft.",
        ],
      },
    ],
    cards: [
      [
        "👪 Authorized user",
        "Piggyback on an adult’s account history, if the issuer reports it.",
        "Best for: under 18",
      ],
      ["🔒 Secured card", "Deposit becomes your limit. Pay in full each month.", "Best for: first card"],
      [
        "🏦 Credit-builder loan",
        "Payments are held for you and reported to bureaus.",
        "Best for: no income yet",
      ],
    ],
    body2: [
      {
        h: "What to avoid",
        ul: [
          'Carrying a balance to "build credit." You do not need to pay interest to build a score.',
          "Co-signing for friends. If they miss payments, you are responsible.",
          "Maxing out a new card, which hurts utilization right away.",
        ],
      },
    ],
    vocab: [
      [
        "Authorized user",
        "Someone added to another person’s card who can use it but is not responsible for the debt in most cases.",
      ],
      ["Secured card", "A credit card backed by a cash deposit you make up front."],
      ["Co-signer", "A person who agrees to repay a loan if you do not."],
    ],
    take: [
      "You can start building credit safely before or at 18.",
      "On-time payments and low balances matter most.",
      "You never need to carry a balance to build credit.",
    ],
    quiz: [
      {
        q: "Do you need to carry a balance and pay interest to build credit?",
        o: [
          "Yes, interest builds the score",
          "No, paying on time and keeping balances low is enough",
          "Only for the first year",
          "Yes, but only on debit cards",
        ],
        a: 1,
        why: "Paying the full balance on time builds credit without any interest.",
      },
      {
        q: "What is a secured credit card?",
        o: [
          "A card with no limit",
          "A card backed by a cash deposit you make up front",
          "A card only for employees",
          "A debit card with a PIN",
        ],
        a: 1,
        why: "Your deposit becomes your credit limit, which lowers the lender’s risk.",
      },
    ],
    scen: {
      setup:
        "A friend asks you to co-sign on their car loan because they cannot qualify alone. They promise they will always pay on time.",
      o: [
        {
          t: "Sign it. They are a good friend.",
          ok: false,
          fb: "If they miss a payment, the lender can come to you and your credit takes the hit.",
        },
        {
          t: "Politely decline, and offer to help them find another option like a larger down payment.",
          ok: true,
          fb: "Co-signing makes you legally responsible for the whole loan. Helping in other ways protects both the friendship and your credit.",
        },
        {
          t: "Sign it, but keep it a secret from your parents.",
          ok: false,
          fb: "Hiding it does not change the risk, and the debt would still appear on your report.",
        },
      ],
    },
  },
  {
    id: "2.4",
    phase: 2,
    title: "Loans and Student Debt",
    mins: 45,
    blurb: "Principal, rate, term, and the real price of borrowing for school.",
    sim: "loan",
    vid: "--DV1w4IEgs",
    vidTitle: "Federal vs. Private Student Loans",
    body: [
      {
        h: "Principal, rate, term",
        p: [
          "Principal is what you borrow. The interest rate is the price. The term is how long you take to repay. A longer term lowers the monthly payment but raises the total interest.",
        ],
      },
      {
        h: "Student loans",
        ul: [
          "Federal loans usually have fixed rates and protections such as income-driven repayment.",
          "Subsidized federal loans do not charge interest while an eligible undergraduate is in school at least half-time.",
          "Private loans vary a lot and offer fewer protections.",
          "Use grants and scholarships first, then federal loans, and borrow only what you need.",
        ],
      },
      {
        h: "Apply for free money first",
        p: [
          "Complete the FAFSA, the Free Application for Federal Student Aid, every year you are in school. It unlocks federal grants, work-study, and federal loans. Also apply for scholarships, since every dollar of free money is a dollar you do not borrow.",
        ],
      },
      {
        h: "Fixed versus variable rates",
        p: [
          "A fixed rate stays the same for the life of the loan. A variable rate can change over time, so your payment can rise. Variable rates may start lower, but you carry the risk.",
        ],
      },
      {
        h: "Total cost",
        p: ["Use the console below and compare a 5 year term with a 10 year term at the same rate."],
      },
    ],
    body2: [
      {
        h: "Questions to ask before you borrow",
        ul: [
          "What will my total repayment be, not just the monthly payment?",
          "What income do I realistically expect after I finish?",
          "Is there a cheaper path, such as community college first or in-state tuition?",
          "Can I get a grant, scholarship, or work-study instead?",
        ],
      },
    ],
    vocab: [
      ["Principal", "The amount you borrow."],
      ["Subsidized loan", "A federal loan where the government pays interest while you are in school."],
      ["Origination fee", "A fee a lender may take from the loan amount up front."],
    ],
    take: [
      "Look at total cost, not only the monthly payment.",
      "Use free money and federal loans before private loans.",
      "Borrow only what you need.",
    ],
    quiz: [
      {
        q: "What happens when you stretch the same loan over a longer term?",
        o: [
          "Higher monthly payment, less total interest",
          "Lower monthly payment, more total interest",
          "Nothing changes",
          "The principal shrinks faster",
        ],
        a: 1,
        why: "Smaller payments spread over more months mean more months of interest.",
      },
      {
        q: "Which should you complete before borrowing for college?",
        o: ["A private loan application", "The FAFSA", "A credit card application", "A car loan"],
        a: 1,
        why: "The FAFSA opens federal grants, work-study, and federal loans.",
      },
    ],
    scen: {
      setup:
        "You need to borrow $6,000 for school. One offer is a federal loan with a fixed rate. Another is a private loan with a slightly lower variable rate.",
      o: [
        {
          t: "Take the federal loan with the fixed rate.",
          ok: true,
          fb: "A fixed rate cannot rise on you, and federal loans come with repayment protections.",
        },
        {
          t: "Take the private loan because it is cheaper today.",
          ok: false,
          fb: "A variable rate can climb, and the savings today may disappear. Private loans also have fewer protections.",
        },
        {
          t: "Borrow the maximum offered, just in case.",
          ok: false,
          fb: "Every extra dollar borrowed is a dollar plus interest to repay. Borrow what you need.",
        },
      ],
    },
  },
  {
    id: "3.1",
    phase: 3,
    title: "Compound Interest",
    mins: 40,
    blurb: "Interest on interest, and why starting early beats starting big.",
    sim: "grow",
    vid: "MCBMoOl4Lxw",
    vidTitle: "Compound Interest Explained",
    body: [
      {
        h: "Interest on interest",
        p: [
          "Compounding means your earnings start earning too. Year one you earn on your deposits. Year ten you earn on your deposits plus all the earnings so far.",
        ],
      },
      {
        h: "Simple versus compound",
        p: [
          "Simple interest is paid only on your original amount. Compound interest is paid on your original amount plus earlier interest. Over short periods they look similar. Over decades, compounding pulls far ahead.",
        ],
      },
      {
        h: "Time beats amount",
        p: [
          "Starting early matters more than starting big. In the console below, keep the monthly amount the same and compare 20 years with 30 years.",
        ],
      },
      {
        h: "The rule of 72",
        p: [
          "Divide 72 by the annual return to estimate years to double your money. At 6%, that is about 12 years. Returns are never guaranteed, so treat any number in the simulator as an example.",
        ],
      },
      {
        h: "Compounding works against you too",
        p: [
          "The same math makes credit card debt grow fast. A 24% card balance can double in about three years if you stop paying it. Compounding is a force. Make sure it is working for you, not against you.",
        ],
      },
    ],
    body2: [
      {
        h: "Make it a habit",
        p: [
          "Compounding rewards consistency. A small monthly deposit that never stops will usually beat a big deposit made once and forgotten. Automate it, and let time do the heavy lifting.",
        ],
      },
    ],
    vocab: [
      ["Compounding", "Earning returns on both your original money and your past returns."],
      ["Rule of 72", "A shortcut: 72 divided by your rate estimates years to double."],
      ["Time horizon", "How long you plan to keep money invested."],
    ],
    take: [
      "Compounding rewards time, so start early even if small.",
      "Use the rule of 72 for quick estimates.",
      "Compounding also makes high-interest debt grow fast.",
    ],
    quiz: [
      {
        q: "Using the rule of 72, about how long does it take money to double at 8% a year?",
        o: ["4 years", "9 years", "12 years", "18 years"],
        a: 1,
        why: "72 divided by 8 is 9.",
      },
      {
        q: "Which is true about compound interest?",
        o: [
          "It is paid only on your first deposit",
          "It earns on your deposit plus past interest",
          "It only applies to loans",
          "It never works against you",
        ],
        a: 1,
        why: "Compounding adds earlier interest to the base. It applies to debt as well as savings.",
      },
    ],
    scen: {
      setup: "You can start investing $50 a month now, or wait until you can invest a big lump sum.",
      o: [
        {
          t: "Start now with $50 and raise it as your income grows.",
          ok: true,
          fb: "Time is the one input you cannot buy back later. A small start keeps compounding.",
        },
        {
          t: "Wait until I have a big chunk to invest.",
          ok: false,
          fb: "Waiting means giving up years of growth. There is no minimum amount of money that makes starting worthwhile.",
        },
        {
          t: "Wait until I am earning a lot more.",
          ok: false,
          fb: "Income rises slowly and spending rises fast. Starting small builds the habit before the money shows up.",
        },
      ],
    },
  },
  {
    id: "3.2",
    phase: 3,
    title: "Investing Basics",
    mins: 45,
    blurb: "Stocks, bonds, index funds, risk, and how to start with a parent or guardian.",
    sim: "grow-invest",
    vid: "mIOEMLAc-bo",
    vidTitle: "Index Funds and ETFs Explained",
    body: [{ h: "Stocks, bonds, funds" }],
    cards: [
      [
        "📈 Stocks",
        "A small ownership share of one company. Prices can swing a lot.",
        "Example: shares of a single business",
      ],
      [
        "🏛️ Bonds",
        "Loans to a government or company that pay interest. Usually steadier.",
        "Example: government bonds",
      ],
      [
        "🧺 Index funds",
        "Hundreds of stocks in one fund, usually with low fees.",
        "Example: S&P 500 index funds",
      ],
    ],
    body2: [
      {
        h: "Risk and reward",
        p: [
          "Higher potential returns come with bigger swings. A stock fund can drop 20% or more in a bad year and recover over time. Your time horizon matters: money you need within about five years generally does not belong in stocks.",
        ],
      },
      {
        h: "Diversification",
        p: [
          "Spreading money across many companies is called diversification. If one company fails, it hurts less when it is a tiny slice of a broad fund. An index fund does this for you automatically.",
        ],
      },
      {
        h: "Fees matter",
        p: [
          "Funds charge an expense ratio, a yearly percentage taken from your balance. A 1% fee on a long investment can eat a big share of your growth. Many broad index funds charge a small fraction of that.",
        ],
      },
      {
        h: "Dollar-cost averaging",
        p: [
          "Investing the same amount on a schedule, such as $50 every month, means you buy more shares when prices are low and fewer when they are high. It also removes the pressure of trying to time the market.",
        ],
      },
      {
        h: "Accounts",
        p: [
          "You generally need to be 18 to open your own brokerage account, but a custodial account lets an adult open one for you. Ask a parent or guardian to help you set it up.",
        ],
      },
    ],
    vocab: [
      ["Diversification", "Spreading money across many investments to reduce risk."],
      ["Expense ratio", "The yearly fee a fund charges, as a percentage of your balance."],
      ["Index fund", "A fund that tracks a market index like the S&P 500."],
    ],
    take: [
      "Broad index funds give instant diversification at low cost.",
      "Match investments to your time horizon.",
      "Keep fees low and invest on a regular schedule.",
    ],
    quiz: [
      {
        q: "Why do many beginners choose broad index funds?",
        o: [
          "They guarantee returns",
          "Instant diversification at low cost",
          "They never lose value",
          "Only professionals can buy them",
        ],
        a: 1,
        why: "One fund spreads your money across many companies, and fees are usually low. Nothing guarantees returns.",
      },
      {
        q: "You will need money for a down payment in two years. Where does it belong?",
        o: [
          "All in one stock",
          "A stable, insured place like savings",
          "A friend’s startup",
          "Cryptocurrency",
        ],
        a: 1,
        why: "Short-term money should avoid big swings. Stocks can drop right when you need cash.",
      },
    ],
    scen: {
      setup:
        "A friend swears a tiny stock will 10x by next month and wants you to put your whole savings in.",
      o: [
        {
          t: "Put everything in before it takes off.",
          ok: false,
          fb: "Hype with a deadline is a classic warning sign. You could lose all of it.",
        },
        {
          t: "Pass, build a diversified base first, and never invest money you will need soon.",
          ok: true,
          fb: "Boring and steady beats a gamble with your emergency money.",
        },
        {
          t: "Borrow money from family to invest even more.",
          ok: false,
          fb: "Investing borrowed money doubles the risk. If it drops, you still owe everything.",
        },
      ],
    },
  },
  {
    id: "3.3",
    phase: 3,
    title: "Retirement and the Roth IRA",
    mins: 40,
    blurb: "Why retirement money is worth starting at 16, and how a custodial Roth works.",
    sim: "grow-roth",
    vid: "KTTqyQ8DKQg",
    vidTitle: "Custodial Roth IRA for Teens Explained",
    body: [
      {
        h: "Why think about retirement now",
        p: [
          "Retirement is decades away, which is exactly why it is powerful. Money invested at 16 has 40 or more years to compound. Waiting ten years to start can cut the final amount by roughly half or more.",
        ],
      },
      {
        h: "What a Roth IRA is",
        p: [
          "A Roth IRA is an investment account with a tax benefit. You put in money you already paid tax on, and the growth can come out tax-free in retirement if you follow the rules.",
        ],
      },
      {
        h: "The rules in plain words",
        ul: [
          "You need earned income, meaning money from a job or self-employment.",
          "You can only contribute up to what you earned, or the yearly IRS limit, whichever is lower. Check the current limit each year.",
          "Minors can have a custodial Roth IRA run by a parent or guardian.",
          "You can take out your contributions at any time, but taking out earnings early usually comes with taxes and penalties.",
        ],
      },
      {
        h: "Employer retirement plans",
        p: [
          "Many employers offer a retirement plan such as a 401(k). Some match part of what you put in. A match is part of your pay, so if one is offered, contributing enough to get it is usually a smart first step.",
        ],
      },
      {
        h: "Use the console",
        p: [
          "Try the Roth console below. Notice how much of the final balance comes from growth, not deposits, when you start early.",
        ],
      },
    ],
    body2: [
      {
        h: "Talk it through with an adult",
        p: [
          "Opening any investment account needs a parent or guardian for teens. Bring your income records, since earned income is what makes a Roth possible.",
        ],
      },
    ],
    vocab: [
      ["Earned income", "Money from working, such as wages or self-employment."],
      ["Roth IRA", "A retirement account where qualified withdrawals can be tax-free."],
      ["Employer match", "Money an employer adds to your retirement account when you contribute."],
    ],
    take: [
      "Starting retirement savings early gives compounding decades to work.",
      "A Roth IRA requires earned income.",
      "If an employer match is offered, it is free money worth capturing.",
    ],
    quiz: [
      {
        q: "What do you need to contribute to a Roth IRA?",
        o: ["A college degree", "Earned income", "A credit score of 800", "A stock portfolio"],
        a: 1,
        why: "You can only contribute up to what you earned, up to the IRS yearly limit.",
      },
      {
        q: "What is an employer match?",
        o: [
          "A free lunch program",
          "Money an employer adds when you contribute to a retirement plan",
          "A tax the employer charges",
          "A penalty fee",
        ],
        a: 1,
        why: "It is extra compensation that boosts your retirement savings.",
      },
    ],
    scen: {
      setup:
        "You earned $2,400 at your summer job and want to start investing. A relative says you should wait until you are 30 because retirement is far away.",
      o: [
        {
          t: "Wait until 30. There is plenty of time.",
          ok: false,
          fb: "Waiting 14 years gives up the most powerful years of compounding.",
        },
        {
          t: "Talk with a parent about opening a custodial Roth IRA and start with a portion of your earnings.",
          ok: true,
          fb: "You have earned income, which qualifies you, and time is on your side. Keep some cash aside for near-term needs too.",
        },
        {
          t: "Put all $2,400 into a single stock.",
          ok: false,
          fb: "Retirement investing works best with diversification, not one bet.",
        },
      ],
    },
  },
  {
    id: "3.4",
    phase: 3,
    title: "Taxes and Your Paycheck",
    mins: 40,
    blurb: "Gross vs. net pay, the W-4, and what happens at tax time.",
    sim: "paycheck",
    vid: "Ws2-_pDgwvM",
    vidTitle: "How to Read a Paycheck: Gross vs. Net Pay",
    body: [
      {
        h: "Your first paycheck",
        p: [
          "Gross pay is what you earn. Net pay is what lands in your account after taxes (federal income tax, Social Security, Medicare, and maybe state tax). You fill out a W-4 so your employer withholds the right amount, and at year end you file a return that may bring a refund.",
        ],
      },
      {
        h: "What comes out of a paycheck",
        ul: [
          "Federal income tax withholding, based on your W-4.",
          "Social Security and Medicare, together called FICA, which is 7.65% of your pay for employees.",
          "State and local taxes, where they exist.",
          "Optional deductions such as health insurance or a retirement plan.",
        ],
      },
      {
        h: "Key tax forms",
        ul: [
          "W-4: you fill it out when you start a job so your employer withholds the right amount.",
          "W-2: your employer sends it in January showing what you earned and what was withheld.",
          "1099: used when you are paid as a contractor rather than an employee.",
          "1040: the main federal tax return.",
        ],
      },
      {
        h: "Do teens have to file",
        p: [
          "It depends on how much you earned, whether it was from a job or self-employment, and whether anyone can claim you as a dependent. Many teens with small wages owe no federal income tax and may get withholding back as a refund by filing. Ask a parent or a tax professional before you claim exempt on a W-4.",
        ],
      },
      {
        h: "Use the console",
        p: [
          "Try the paycheck console below. Change the hourly wage, hours, and withholding rate to see what lands in your account.",
        ],
      },
    ],
    body2: [
      {
        h: "Keep your records",
        p: [
          "Save pay stubs, W-2s, and any records of self-employment income and costs. If you ever have a question, records make it simple to answer.",
        ],
      },
    ],
    vocab: [
      ["Gross pay", "Pay before taxes and deductions."],
      ["Withholding", "Money an employer takes from each paycheck to cover income tax."],
      ["FICA", "Payroll taxes for Social Security and Medicare."],
    ],
    take: [
      "Net pay is always smaller than gross pay. Budget from net.",
      "Know your W-4, W-2, and 1099.",
      "Ask a parent or tax professional about your filing situation.",
    ],
    quiz: [
      {
        q: "What is net pay?",
        o: ["Pay before taxes", "Pay after taxes and deductions", "A bonus", "Overtime"],
        a: 1,
        why: "Net pay is what actually hits your account, so budget from it.",
      },
      {
        q: "Which form do you fill out when you start a job so your employer withholds the right tax?",
        o: ["W-2", "W-4", "1099", "1040"],
        a: 1,
        why: "The W-4 tells your employer how much federal income tax to withhold.",
      },
    ],
    scen: {
      setup:
        "Your first paycheck is $380 for 40 hours at $12 an hour, but you expected $480. You are confused and a little upset.",
      o: [
        {
          t: "Assume your employer made a mistake and quit.",
          ok: false,
          fb: "Check the pay stub first. Taxes and deductions explain the gap in most cases.",
        },
        {
          t: "Read the pay stub, find each deduction, and ask your employer or a parent if anything looks wrong.",
          ok: true,
          fb: "Gross is $480 before deductions. The stub shows where the rest went, and you can confirm it matches your W-4.",
        },
        {
          t: "Ignore the stub and keep spending like it was $480.",
          ok: false,
          fb: "Budget from net pay, not gross, or you will run short each month.",
        },
      ],
    },
  },
  {
    id: "3.5",
    phase: 3,
    title: "Scams, Identity, and Insurance",
    mins: 45,
    blurb: "Spot scams before they work, protect your identity, and understand insurance basics.",
    vid: "dlraDY4c5-Q",
    vidTitle: "Protecting Yourself Against Identity Theft",
    body: [
      {
        h: "Scams use pressure",
        p: [
          "Almost every scam tries to make you act fast, stay quiet, and skip checking. Slowing down is your strongest defense.",
        ],
      },
      {
        h: "Scam red flags",
        ul: [
          "Pressure to act right now.",
          "Payment by gift card, wire transfer, or crypto.",
          'A "job" that sends you a check and asks you to send money back.',
          "Anyone asking for a one-time code or your password.",
        ],
      },
      {
        h: "Scams aimed at young people",
        ul: [
          "Fake job offers that send a check and ask you to return part of it.",
          'Messages from "support" asking you to log in through a link.',
          'Game or social accounts "for sale" that take your money and disappear.',
          "Payment apps: money sent to a stranger is very hard to get back.",
        ],
      },
      {
        h: "Protect yourself",
        ul: [
          "Use a unique password for each account, plus two-factor authentication.",
          "Check your bank statements monthly.",
          "You can freeze your credit for free at each of the three credit bureaus.",
          "Never share your Social Security number unless you know exactly who needs it and why.",
        ],
      },
      {
        h: "If something goes wrong",
        p: [
          "Tell a trusted adult right away, contact your bank, change passwords, and report scams to the Federal Trade Commission at ReportFraud.ftc.gov. The faster you act, the more you can often protect.",
        ],
      },
    ],
    cards: [
      ["💰 Premium", "What you pay for coverage, monthly or yearly.", "Example: $120 a month"],
      ["🧾 Deductible", "What you pay before insurance pays.", "Example: $500 deductible"],
      ["🛡️ Coverage", "What the policy will pay for, and how much.", "Example: up to $50,000"],
    ],
    body2: [
      {
        h: "Insurance in one idea",
        p: [
          "Insurance trades a small, predictable cost (the premium) for protection from a huge, unpredictable one. You hope never to use it, but it keeps one bad event from becoming financial disaster.",
        ],
      },
      {
        h: "Types you will meet",
        ul: [
          "Health: often covered on a parent’s plan until age 26 in the United States.",
          "Auto: required in most states if you drive.",
          "Renters: usually inexpensive and covers your belongings and some liability.",
          "Higher deductible usually means a lower premium, but a bigger bill if you make a claim.",
        ],
      },
    ],
    vocab: [
      ["Phishing", "Fake messages that try to trick you into giving up passwords or money."],
      ["Two-factor authentication", "A second proof, like a code, in addition to your password."],
      ["Premium", "The regular payment you make to keep insurance active."],
    ],
    take: [
      "Scams rely on urgency. Pause and verify through a trusted channel.",
      "Freeze your credit and use strong, unique passwords.",
      "Insurance protects you from rare, expensive events.",
    ],
    quiz: [
      {
        q: "Which of these is a classic scam red flag?",
        o: [
          "Paying a bill in your bank’s app",
          "A caller demanding payment in gift cards",
          "Paying by card at a store you know",
          "Splitting a bill with a friend in an app",
        ],
        a: 1,
        why: "Legitimate businesses and agencies do not demand gift cards.",
      },
      {
        q: "What is an insurance deductible?",
        o: [
          "The monthly price of the policy",
          "What you pay before insurance starts paying",
          "A tax on your claim",
          "The maximum payout",
        ],
        a: 1,
        why: "A higher deductible usually lowers the premium but raises your out-of-pocket cost on a claim.",
      },
    ],
    scen: {
      setup: "A text says your bank account is locked and includes a link to log in.",
      o: [
        {
          t: "Tap the link and log in quickly.",
          ok: false,
          fb: "That is how phishing steals logins. The page can look exactly like your bank.",
        },
        {
          t: "Ignore the link, then open the bank’s app or call the number on your card.",
          ok: true,
          fb: "You went to the real source yourself. If the account is fine, it was a scam.",
        },
        {
          t: "Reply STOP to make the texts go away.",
          ok: false,
          fb: "Replying tells the sender your number is active, which can bring more messages.",
        },
      ],
    },
  },
];
