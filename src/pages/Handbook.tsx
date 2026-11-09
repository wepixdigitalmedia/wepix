import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Eyebrow } from "@/components/offer/OfferBlocks";
import { BookOpen, Clock, Calendar, Shield, Lock, MessageSquare, TrendingUp, Users, AlertTriangle, Handshake, Trophy, Ticket, Flame, Scale } from "lucide-react";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-border py-3 last:border-0 sm:flex-row sm:justify-between sm:gap-6">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-[0.9375rem] font-medium sm:max-w-[60%] sm:text-right">{value}</span>
    </div>
  );
}

function ContentCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 md:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
          <Icon size={18} aria-hidden="true" />
        </span>
        <h3 className="font-display text-lg font-semibold leading-snug">{title}</h3>
      </div>
      <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}

const CHAPTERS = [
  { id: "who-we-are", title: "Who we are" },
  { id: "first-day", title: "Your first day" },
  { id: "communication", title: "Communication" },
  { id: "feedback", title: "Feedback" },
  { id: "attendance", title: "Attendance and leave" },
  { id: "conduct", title: "Conduct" },
  { id: "growth", title: "Growth" },
  { id: "clubhouse", title: "Clubhouse" },
  { id: "the-deal", title: "The deal" },
];

function ChapterTitle({ id }: { id: string }) {
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return (
    <div className="pb-2">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-text">Chapter {String(i + 1).padStart(2, "0")}</p>
      <h2 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.15] tracking-tight md:text-4xl">{CHAPTERS[i].title}</h2>
    </div>
  );
}

export default function Handbook() {
  return (
    <Layout>
      <section className="py-10 sm:py-12 md:py-20 lg:py-28">
        <div className="container max-w-4xl">
          <Eyebrow>Employee Handbook · version 1.6</Eyebrow>
          <h1 className="font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight [text-wrap:balance] sm:text-5xl">
            How we work at <span className="text-brand-text">WePix.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            How we work, how we talk to each other, what we expect from you, and what you can expect from us. Read it once properly, then come back when you need it.
          </p>

          <nav aria-label="Chapters" className="mt-10 rounded-2xl border border-border bg-card p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">Chapters</p>
            <ol className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {CHAPTERS.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="flex min-h-11 items-center gap-3 border-b border-border text-[0.9375rem] font-medium hover:text-brand-text">
                    <span className="w-6 text-sm tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    {c.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-4">
            {/* CHAPTER 01 - WHO WE ARE */}
            <section id="who-we-are" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="who-we-are" />
              <ContentCard icon={BookOpen} title="WePix Is Not Just Another Agency">
                <p>Founded in 2022 by Abdul Navas (CEO) and Santhosh (CFO), WePix was created with one clear belief: fashion e-commerce brands in India deserve better digital marketing. Not generic strategies. Not templated solutions. And certainly not the same-old copy-paste strategy that fails to stand out.</p>
                <p>So, we built something different. A team that truly understands fashion, understands e-commerce, and genuinely cares about whether our clients’ campaigns drive results or just look good on paper.</p>
              </ContentCard>

              <ContentCard icon={Users} title="The Mission">
                <p>We aim to be the first digital partner fashion brands turn to, not because we are the biggest agency, but because we deliver results that matter. Better digital presence. More conversions. Campaigns that actually get things done.</p>
              </ContentCard>

              <ContentCard icon={Shield} title="The Six Things WePix Stands For">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground">Innovation and Creativity</h4>
                    <p>We don’t recycle outdated strategies. Every client gets a custom approach, tailored just for them. No generic templates with their logo on it.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Collaboration and Teamwork</h4>
                    <p>The best work at WePix doesn’t come from one person working alone. It comes from people talking, sharing ideas, challenging each other, and building on one another’s thinking.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Commitment to Learning</h4>
                    <p>Digital marketing moves at lightning speed. What worked six months ago could be outdated today. Staying curious and informed isn’t optional at WePix. It’s built into the job.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Customer Focus</h4>
                    <p>Our clients aren’t just accounts. They are brands with real goals. Real budgets, sales targets, and pressure. When we treat their challenges as our own, everyone wins.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Fun and Passion</h4>
                    <p>We take our work seriously, but not ourselves. Enjoy what you do. If the passion’s gone, speak up. Don’t just quietly stop caring.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Integrity and Transparency</h4>
                    <p>We’re honest with our clients and each other. If something goes wrong, we own up and fix it. Honesty is easier and more effective than pretending everything is fine.</p>
                  </div>
                </div>
              </ContentCard>
            </section>

            {/* CHAPTER 02 - YOUR FIRST DAY */}
            <section id="first-day" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="first-day" />
              <ContentCard icon={Clock} title="Before Day One">
                <p>You should already have your WePix Projects and Zoho People logins, your email credentials, and a basic brief about your role. If you don't, ping HR at hr@wepix.in before you show up. Starting Day 1 without system access is a completely avoidable waste of everyone's morning.</p>
              </ContentCard>

              <ContentCard icon={Calendar} title="The Actual Day One Schedule">
                <InfoRow label="9:30 AM" value="Check in. Find your desk. Don't panic." />
                <InfoRow label="9:30 to 10:30 AM" value="Meet your team lead and get a proper onboarding walkthrough." />
                <InfoRow label="10:30 AM to 12:00 PM" value="System setup: WePix Projects, Zoho People, Zoho Cliq and email." />
                <InfoRow label="Lunch" value="Go with someone. Don't eat alone at your desk on Day 1." />
                <InfoRow label="Afternoon" value="Shadow your team. Watch. Ask questions. Don't go silent." />
                <InfoRow label="Before you leave" value="Check if there's anything you need for tomorrow. Confirm." />
              </ContentCard>

              <ContentCard icon={BookOpen} title="The First Week Goal">
                <p>Your first week is not about impressing everyone. It is about understanding how things work here. Where do decisions get made? How does feedback flow? What is the team's rhythm?</p>
                <p>Ask questions. Take notes. Say hello to people you don't know. And if something feels confusing or unclear, speak up. Staying silent and guessing is how misunderstandings start on Day 3 and explode on Day 30.</p>
              </ContentCard>
            </section>

            {/* CHAPTER 03 - COMMUNICATION */}
            <section id="communication" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="communication" />
              <ContentCard icon={MessageSquare} title="Communication Tools">
                <p>Bad communication is the root cause of at least 70% of agency problems. Not bad design. Not bad strategy. Bad communication.</p>
                <InfoRow label="WePix Projects" value="Task management (projects.wepix.in). Where work lives. If it's not in WePix Projects, it doesn't exist." />
                <InfoRow label="Zoho People" value="Attendance: check-in, leave and permissions." />
                <InfoRow label="Zoho Cliq" value="Team chat. Quick coordination and updates. Not for approvals or decisions." />
                <InfoRow label="WhatsApp" value="Quick updates when Cliq isn't handy. Never for approvals or decisions." />
                <InfoRow label="Email" value="Formal communication. Client-facing updates. Anything that needs a paper trail." />
                <InfoRow label="In-Person / Calls" value="Complex discussions, feedback sessions, anything that needs real back-and-forth." />
              </ContentCard>

              <ContentCard icon={AlertTriangle} title="Giving Updates Without Being Asked">
                <p>If you are working on something with a deadline and you hit a blocker - say something. Don't go quiet and hope it sorts itself out.</p>
                <p>The rule is simple: if you are more than 30% behind on something, your team lead needs to know before they have to ask.</p>
              </ContentCard>

              <Card className="border-border/50 bg-muted/30">
                <CardContent className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                      <h4 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">Communication That Causes Chaos</h4>
                      <p className="text-xs text-muted-foreground">"I told Hari on WhatsApp to resize the banner." Nobody else knows. Task not in WePix Projects. Hari thought it was optional. Banner is not ready. Client is waiting.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <h4 className="text-sm font-semibold text-primary mb-2">Communication That Works</h4>
                      <p className="text-xs text-muted-foreground">Task created in WePix Projects. Hari is the owner. Description says what, why, and when. WhatsApp is only used to say "just added a task for you in Zoho, check it." Everyone knows. Work happens.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* CHAPTER 04 - FEEDBACK */}
            <section id="feedback" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="feedback" />
              <ContentCard icon={MessageSquare} title="How Feedback Works Here">
                <p>Feedback at agencies usually goes one of two ways. Either it is so brutally blunt it feels like a personal attack. Or it is so softened and padded with compliments that the actual issue never gets addressed. Both are useless.</p>
                <p>At WePix, feedback is how the work gets better. It is not an evaluation of your worth as a human being. It is information about the output.</p>
              </ContentCard>

              <ContentCard icon={Users} title="Receiving Feedback">
                <p>When someone gives you feedback on your work, your first job is to listen. Not to explain. Not to defend. Not to immediately tell them why you made that decision. Listen first. Ask one clarifying question if needed. Then go fix it.</p>
                <p>If you genuinely disagree with feedback, that is okay. But you disagree through conversation, not passive-aggressive silence or doing it your way anyway without saying anything.</p>
              </ContentCard>

              <ContentCard icon={Calendar} title="Quarterly Voice of Team">
                <p>Every quarter, we run a Voice of Team segment in our review meetings. This is not a venting session. It is a structured space to flag recurring issues, suggest improvements, and recognize things that are genuinely working well.</p>
                <p>You can also submit feedback anytime at feedback@wepix.in. It is confidential. It goes to HR and management, not to your entire team group chat.</p>
              </ContentCard>

              <ContentCard icon={AlertTriangle} title="Grievance Process">
                <InfoRow label="Step 1" value="Talk directly to your immediate supervisor or team lead." />
                <InfoRow label="Step 2" value="If unresolved, submit a formal written grievance to hr@wepix.in" />
                <InfoRow label="Step 3" value="If still unresolved, escalate to the management board (CEO, Co-founder, CFO)." />
                <InfoRow label="Timeline" value="Acknowledged within 2 working days. Resolved within 7-10 working days." />
                <InfoRow label="Confidentiality" value="Everything is treated with strict confidentiality. No retaliation. Ever." />
              </ContentCard>

              <Card className="border-border/50 bg-muted/30">
                <CardContent className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                      <h4 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">Feedback That Doesn't Help</h4>
                      <p className="text-xs text-muted-foreground">"This doesn't look right." "The design is off." "Not what I wanted." - All feeling, no direction. The designer now has to guess what wrong means and what right looks like.</p>
                    </div>
                    <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                      <h4 className="text-sm font-semibold text-primary mb-2">Feedback That Actually Helps</h4>
                      <p className="text-xs text-muted-foreground">"The font feels too casual for this brand's tone. Can we try something more structured? Here's a reference." Now there is a direction. Now revision is possible.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* CHAPTER 05 - ATTENDANCE & LEAVE */}
            <section id="attendance" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="attendance" />
              <ContentCard icon={Clock} title="Work Hours">
                <InfoRow label="Working Days" value="Monday to Saturday" />
                <InfoRow label="Work Hours" value="9:30 AM to 7:00 PM" />
                <InfoRow label="Lunch Break" value="1:15 PM to 2:00 PM" />
                <InfoRow label="Tea Break" value="4:00 PM to 4:15 PM" />
                <InfoRow label="Grace Period" value="Check-in until 9:45 AM is fine. After that = late." />
                <InfoRow label="Late Check-in" value="One per week, no penalty. Second one onwards = 0.5 day deducted." />
                <InfoRow label="Work Hour Shortfall" value="Up to 15 min short = acceptable. More than twice a week = 0.5 casual leave deducted." />
              </ContentCard>

              <ContentCard icon={Calendar} title="Leave Types">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-medium text-foreground">Type</th>
                        <th className="text-left py-2 font-medium text-foreground">Paid</th>
                        <th className="text-left py-2 font-medium text-foreground">Days</th>
                        <th className="text-left py-2 font-medium text-foreground">Key Rule</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr className="border-b border-border/50"><td className="py-2">Casual Leave</td><td>Paid</td><td>12/year</td><td>Apply 2 days in advance. Max 1 day per request. 10-day gap between requests.</td></tr>
                      <tr className="border-b border-border/50"><td className="py-2">Sick Leave</td><td>Paid</td><td>12/year</td><td>Inform by 10 AM same day. Medical cert needed if Saturday or beyond 1 day.</td></tr>
                      <tr className="border-b border-border/50"><td className="py-2">Menstrual Flex Day</td><td>Paid / OD</td><td>12/year</td><td>For women only. WFH with reduced load. Must remain reachable. 25-day gap.</td></tr>
                      <tr className="border-b border-border/50"><td className="py-2">Leave Without Pay</td><td>Unpaid</td><td>As needed</td><td>When CL/SL are exhausted. Apply 2 days ahead. Unapproved = Absent.</td></tr>
                      <tr className="border-b border-border/50"><td className="py-2">Wedding Leave</td><td>Paid</td><td>5 days (once)</td><td>Self-marriage only. Apply 10 days ahead. Proof may be requested.</td></tr>
                      <tr><td className="py-2">Absent</td><td>Unpaid</td><td>Avoid this</td><td>No prior approval or intimation. May result in disciplinary action.</td></tr>
                    </tbody>
                  </table>
                </div>
              </ContentCard>

              <ContentCard icon={AlertTriangle} title="The Sandwich Rule">
                <p>If you take leave on either side of a weekend or public holiday, the days in between also count as leave. This is the rule that catches everyone off guard the first time. Read it. Understand it. Don't learn about it the hard way.</p>
              </ContentCard>

              <ContentCard icon={Clock} title="Permissions (Short Time Off)">
                <InfoRow label="Monthly Limit" value="4 hours maximum per month" />
                <InfoRow label="Minimum Block" value="30 minutes at a time" />
                <InfoRow label="How to Apply" value="Through the HR system or your manager, in advance" />
                <InfoRow label="Exceeding 4 Hours" value="Treated as unpaid leave or deducted from casual leave" />
              </ContentCard>

              <ContentCard icon={Calendar} title="Other Leave Rules">
                <InfoRow label="Backdated Leave" value="Can be applied retroactively for up to 10 days with valid reason and manager approval." />
                <InfoRow label="Leave Reset Date" value="All paid leave balances reset on December 31 annually." />
                <InfoRow label="Carry Forward" value="Not allowed unless approved in writing by HR." />
                <InfoRow label="Unapproved Leave" value="Marked as Absent. Unpaid. May lead to disciplinary action." />
                <InfoRow label="Regularization" value="Allowed once per week for genuine emergencies. Not for routine late check-ins." />
                <InfoRow label="Overtime" value="Beyond standard hours, eligible for compensation as per legal norms. Must be pre-approved." />
              </ContentCard>

              <Card className="border-primary/30 bg-primary/5">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Remote work is not a default perk. It is available to selected people approved by the board. All remote team members must complete 15 days in-office during induction regardless.</p>
                </CardContent>
              </Card>
            </section>

            {/* CHAPTER 06 - CONDUCT */}
            <section id="conduct" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="conduct" />
              <ContentCard icon={Shield} title="Professional Conduct">
                <p>Show up as someone who respects the people around them. Respect means different things in different contexts, but at minimum it means: you don't talk over people, you don't undermine colleagues in client meetings, you don't ghost your team when there is a deadline in two hours.</p>
                <p>Dress code: professional attire at all times. If uniforms are provided, wear them. This is not negotiable. It is about representing a brand that clients need to trust.</p>
              </ContentCard>

              <ContentCard icon={Lock} title="Protecting Company Information">
                <p>`When you join WePix, you sign a confidentiality agreement. This is not bureaucracy. It protects real business interests. Client data, campaign strategies, creative work, and company financials are confidential. They don't leave the office and they don't get shared outside proper channels.</p>`
                <p>Company assets: devices, software, equipment are for work. Using them for personal projects or unrelated activity is not okay.</p>
              </ContentCard>

              <ContentCard icon={Shield} title="Non-Solicitation and Non-Compete">
                <p>During your employment and for 6 months after leaving WePix, you may not solicit WePix clients, employees, or business partners for yourself or any other party. The non-compete clause details will be in your specific agreement. Read it.</p>
              </ContentCard>

              <ContentCard icon={AlertTriangle} title="Disciplinary Process">
                <p>Violations of company policy lead to a graduated response: verbal warning, written warning, suspension, or termination depending on severity. Serious violations (harassment, data breach, gross misconduct) can result in immediate termination.</p>
              </ContentCard>

              <Card className="border-primary/30 bg-primary/5">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground">Salary and compensation details are strictly confidential. You do not discuss your pay in group chats, WhatsApp groups, or team meetings. Take it to HR directly if there is a concern.</p>
                </CardContent>
              </Card>
            </section>

            {/* CHAPTER 07 - GROWTH */}
            <section id="growth" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="growth" />
              <ContentCard icon={TrendingUp} title="How People Move Up Here">
                <p>Growth at WePix is not a mystery. It is not based on who is the loudest in meetings or who has been here the longest. It is based on actual output, actual ownership, and actual impact.</p>
                <p>But it also doesn't happen automatically. Sitting at your desk delivering average work for 12 months straight and then being surprised that nothing changed is not a WePix problem. That is a you problem.</p>
              </ContentCard>

              <ContentCard icon={BookOpen} title="The Commitment to Learning Is Mutual">
                <p>WePix will support your learning. That means access to tools, exposure to diverse campaigns, and feedback that actually helps you develop.</p>
                <p>But the initiative has to come from you. We can create the environment. We can't want it more than you do.</p>
              </ContentCard>
            </section>

            {/* CHAPTER 08 - CLUBHOUSE (from the vault "Clubhouse Handbook" for HR, draft 1, 4 Nov 2026; Abdul chose to publish it 9 Nov 2026).
                Wording rule: "team members", "WePix Superheroes", never "player". Every number is a default admins can change. */}
            <section id="clubhouse" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="clubhouse" />
              <ContentCard icon={Trophy} title="What the Clubhouse is">
                <p>The Clubhouse is the recognition and rewards area inside WePix Projects. It rewards the habits that make client work go well: a clear plan, steady work and clean delivery. Good days build streaks, good weeks and months earn passes, and all of us, the WePix Superheroes, climb a ladder of team rewards together.</p>
                <p>It never scores hours worked, number of tasks or number of comments. Only things you control.</p>
              </ContentCard>

              <ContentCard icon={Flame} title="The three rings: a Perfect Day">
                <InfoRow label="Plan" value="Your FN or AN plan is set before 11:00 AM, and at least 60% of planned tasks are closed or carried forward with a Delay Code." />
                <InfoRow label="Flow" value="You're checked in, no Project SLA alert, no task left In Progress for 90 minutes with no time logged, and no more than 2 unverified pauses." />
                <InfoRow label="Deliver" value="You close a task with at least 15 minutes logged that passes its first hygiene review." />
                <p>All three on the same day is a <span className="font-semibold text-foreground">Perfect Day</span>. Days are scored at 8:05 PM, so you usually see your result the next morning. A Deliver ring waiting for review is pending and never breaks a streak.</p>
              </ContentCard>

              <ContentCard icon={TrendingUp} title="Points, streaks and the freeze">
                <InfoRow label="Each ring closed" value="+10" />
                <InfoRow label="Perfect Day" value="+5" />
                <InfoRow label="Inbox Zero at 7 PM" value="+5 (+5 more on a Perfect Day)" />
                <InfoRow label="Live Timer day" value="+5 (2+ hours logged, 80% from the live timer)" />
                <InfoRow label="Most in one day" value="50" />
                <p>A streak is Perfect Days in a row. You get one freeze a month: the first missed day keeps your streak alive. Streaks last across seasons. Sundays, holidays, full-day leave and days you didn't check in are simply not counted, so they never break a streak.</p>
              </ContentCard>

              <ContentCard icon={Calendar} title="Weeks and months">
                <InfoRow label="Perfect Week" value="Perfect Days on 80% or more of counted days: late regularization pass, 1-hour permission pass and a medal" />
                <InfoRow label="Good Week" value="Perfect Days on 50% or more of counted days: late regularization pass" />
                <InfoRow label="Month" value="Your Perfect Days divided by your counted days. Months are released on the 8th after a quality check" />
                <InfoRow label="Performer of the Month" value="Highest month % with at least 15 counted days: +100 points, a signed certificate and the Wall of fame" />
              </ContentCard>

              <ContentCard icon={Ticket} title="Passes you can earn">
                <InfoRow label="Late regularization" value="Good or Perfect Week · valid 14 days" />
                <InfoRow label="1-hour permission" value="Perfect Week · valid 14 days" />
                <InfoRow label="Bonus permission hour" value="10-day Perfect Day streak · valid 60 days" />
                <InfoRow label="Bonus late regularization" value="Inbox Zero 20 days in a row · valid 60 days" />
                <InfoRow label="Work from home day" value="Month at 80% or more · team lead approves" />
                <InfoRow label="Birthday half day" value="60% or more in the month before your birthday" />
                <InfoRow label="Sandwich vacation" value="A Perfect Month · Friday and Saturday off · Abdul approves · once in 3 months" />
                <p>Book passes in Clubhouse, Rewards, Passes. A pass can't fall on a leave day, a blackout week or a day you have a client task due, and passes don't stack. Unused passes don't carry over; you get a reminder 3 days before one expires.</p>
              </ContentCard>

              <ContentCard icon={Scale} title="Fair play">
                <p>New joiners are scored from their first counted day, on their own days only. The leaderboard shows only the top five in each role group, plus your own place; nobody is shown at the bottom. If the app can't record something, an admin pauses that rule so nobody loses a Perfect Day for it.</p>
                <p>All numbers here are the current defaults and can change. Season 1, Ignite, runs from 1 Dec 2026 to 28 Feb 2027.</p>
              </ContentCard>
            </section>

            {/* CHAPTER 09 - THE DEAL */}
            <section id="the-deal" className="scroll-mt-28 space-y-4 pt-14">
              <ChapterTitle id="the-deal" />
              <ContentCard icon={Handshake} title="What WePix Commits to You">
                <p>Employment relationships work because both sides hold up their end. Here is what WePix commits to you:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>A respectful, growth-oriented work environment</li>
                  <li>Access to tools, learning, and diverse project exposure</li>
                  <li>Feedback that actually helps you develop</li>
                  <li>Fair and transparent policies</li>
                  <li>Confidential grievance handling</li>
                </ul>
              </ContentCard>

              <ContentCard icon={Users} title="What WePix Needs From You">
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Ownership of your work and deadlines</li>
                  <li>Honest communication, especially when things are going wrong</li>
                  <li>Respect for your teammates, clients, and company assets</li>
                  <li>Curiosity and initiative in learning</li>
                  <li>Adherence to company policies and confidentiality</li>
                </ul>
              </ContentCard>

              <Card className="border-border/50 bg-muted/30">
                <CardContent className="p-5 text-center">
                  <p className="text-xs text-muted-foreground">Version 1.6 · 9 Nov 2026 &middot; hr@wepix.in &middot; feedback@wepix.in</p>
                  <p className="text-xs text-muted-foreground mt-1">WePix Digital Media LLP, Sheriff Colony, Tirupur (HQ)</p>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </section>
    </Layout>
  );
}
