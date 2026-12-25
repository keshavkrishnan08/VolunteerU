/* ==========================================================================
   Blog.jsx, the blog index and its posts
   Same chrome as the landing page. The Congressional App Challenge post
   shows the email from Rep. Carson's office. The copy in public/blog has the
   families' addresses and the staff member's direct contact details covered
   or cropped; never publish the original.
   ========================================================================== */

import Link from 'next/link';
import { C, F } from '../../lib/tokens.js';
import { POSTS, CAC_POST } from '../../lib/posts.js';
import { MarketingHeader, MarketingFooter } from '../Marketing.jsx';

const EMAIL_IMG = '/blog/carson-app-challenge-email.png';

const BLOG_CSS = `
.mk-wrap.bl-main { padding-top:72px; outline:none; }
.bl-col { max-width:760px; margin:0 auto; }
.bl-h1 { margin:0; font:700 52px/1.04 ${F.display}; letter-spacing:-0.035em; color:${C.ink}; text-wrap:balance; }
.bl-date { display:block; margin-top:20px; font:400 15px/1.4 ${F.body}; color:${C.ink2}; }
.bl-body { margin-top:36px; font:400 18px/1.65 ${F.body}; color:${C.ink}; text-wrap:pretty; }
.bl-body p { margin:0 0 22px; }
.bl-body h2 { margin:44px 0 12px; font:650 28px/1.15 ${F.display}; letter-spacing:-0.022em; }
.bl-body a, .bl-fig a { color:${C.ink}; font-weight:600; text-decoration:underline; text-underline-offset:3px; text-decoration-thickness:1px; }
.bl-body blockquote { margin:0 0 22px; font:600 24px/1.4 ${F.display}; letter-spacing:-0.015em; }
.bl-fig { max-width:1040px; margin:44px auto; }
.bl-fig img { display:block; width:100%; height:auto; border:1px solid ${C.line}; border-radius:12px; }
.bl-fig figcaption { margin-top:12px; font:400 14px/1.5 ${F.body}; color:${C.ink2}; }
.bl-list { list-style:none; margin:40px 0 0; padding:0; border-top:1px solid ${C.line}; }
.bl-list li { padding:28px 0; border-bottom:1px solid ${C.line}; }
.bl-list h2 { margin:0; font:650 28px/1.15 ${F.display}; letter-spacing:-0.022em; text-wrap:balance; }
.bl-list h2 a { color:${C.ink}; }
.bl-list p { margin:10px 0 0; font:400 17px/1.5 ${F.body}; color:${C.ink2}; }
.bl-list time { display:block; margin-top:10px; font:400 14px/1.4 ${F.body}; color:${C.ink2}; }
@media (hover:hover) {
  .bl-list h2 a:hover { text-decoration:underline; text-underline-offset:4px; text-decoration-thickness:2px; }
  .bl-body a:hover, .bl-fig a:hover { text-decoration-thickness:2px; }
}
@media (max-width: 719px) {
  .mk-wrap.bl-main { padding-top:36px; }
  .bl-h1 { font-size:34px; }
  .bl-body { margin-top:28px; font-size:17px; }
  .bl-body blockquote { font-size:21px; }
  .bl-body h2, .bl-list h2 { font-size:23px; }
  .bl-fig { margin:32px auto; }
}
`;

function BlogShell({ children }) {
  return (
    <div className="vu-screen" style={{ width: '100%', overflowX: 'clip', background: C.white }}>
      <style dangerouslySetInnerHTML={{ __html: BLOG_CSS }} />
      <MarketingHeader />
      <main id="vu-main" tabIndex={-1} className="mk-wrap bl-main">
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}

export function BlogIndex() {
  return (
    <BlogShell>
      <div className="bl-col">
        <h1 className="bl-h1">Blog</h1>
        <ul className="bl-list">
          {POSTS.map((p) => (
            <li key={p.slug}>
              <h2><Link href={p.href}>{p.title}</Link></h2>
              <p>{p.summary}</p>
              <time dateTime={p.date}>{p.dateLabel}</time>
            </li>
          ))}
        </ul>
      </div>
    </BlogShell>
  );
}

export function AppChallengePost() {
  return (
    <BlogShell>
      <article>
        <div className="bl-col">
          <h1 className="bl-h1">{CAC_POST.title}</h1>
          <time className="bl-date" dateTime={CAC_POST.date}>{CAC_POST.dateLabel}</time>
          <div className="bl-body">
            <p>
              We won! VolunteerU is the 2026 winner of the Congressional App Challenge in Indiana’s 7th
              Congressional District, which is represented by Congressman André Carson. His office
              emailed our team on December 17 with the news:
            </p>
            <blockquote>
              “It is my absolute pleasure to tell you all that your app ‘VolunteerU’ is this year’s winner of
              the 7th Congressional District App Challenge.”
            </blockquote>
          </div>
        </div>

        <figure className="bl-fig">
          <a href={EMAIL_IMG} target="_blank" rel="noopener" aria-label="Open the email at full size">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={EMAIL_IMG}
              width={2292}
              height={892}
              alt="Email dated December 17, 2026 from Felicity Fitzpatrick, Constituent Services Liaison in the Office of Congressman André Carson, telling the team that VolunteerU is this year’s winner of the 7th Congressional District App Challenge."
            />
          </a>
          <figcaption>
            The email from Congressman Carson’s office. We covered email addresses and cropped the direct
            contact details below the signature. Select the image to see it at full size.
          </figcaption>
        </figure>

        <div className="bl-col">
          <div className="bl-body">
            <h2>The team</h2>
            <p>Derek Ai, Aryav Das, Eli Fisch and Keshav Krishnan built VolunteerU together.</p>
            <h2>About the challenge</h2>
            <p>
              The <a href="https://www.congressionalappchallenge.us" target="_blank" rel="noopener">Congressional App Challenge</a> is
              a coding competition for middle and high school students. Members of the U.S. House host it
              in their own districts, and each participating district picks its own winner. Ours
              is <a href="https://carson.house.gov" target="_blank" rel="noopener">Indiana’s 7th</a>, in Indianapolis.
            </p>
            <h2>What we built</h2>
            <p>
              VolunteerU helps students find volunteer opportunities and nonprofits near them. Students can
              sign up for shifts, log their hours, and have the organizer confirm them. They can also start
              a volunteer project of their own and run it in the app. It’s free for students 13 and up.
            </p>
            <p>
              Thank you to Congressman Carson, Felicity Fitzpatrick and everyone in the Indianapolis office
              who ran the challenge this year.
            </p>
            <p><Link href="/">Find somewhere to volunteer</Link></p>
          </div>
        </div>
      </article>
    </BlogShell>
  );
}
