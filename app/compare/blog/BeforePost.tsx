// A typical older therapy-practice blog post: the "before" half of /compare/blog.
// Flaws are on purpose: two H1s, "admin" byline, dates that disagree, topic
// headings, a buried answer, an unsourced stat, no FAQ, no schema.

export function BeforePost() {
  return (
    <div className="ob">
      <header className="ob-top">
        <h1 className="ob-site-title">Saltbox Counseling Services, LLC</h1>
        <p className="ob-tag">Caring Counseling for Individuals, Couples &amp; Families in Portland, ME</p>
      </header>
      <nav className="ob-nav" aria-label="Old site menu">
        <span>Home</span>
        <span>About Us</span>
        <span>Services</span>
        <span>Blog</span>
        <span>Contact</span>
      </nav>
      <div className="ob-cols">
        <article className="ob-post">
          <h1>Postpartum Depression</h1>
          <p className="ob-byline ob-dates">Posted on March 3, 2019 by admin | Leave a comment</p>
          <svg className="ob-img" viewBox="0 0 600 260" aria-hidden="true">
            <defs>
              <linearGradient id="ob-g" x1="0" x2="1">
                <stop offset="0" stopColor="#d9d4cf" />
                <stop offset="1" stopColor="#bfb8b1" />
              </linearGradient>
            </defs>
            <rect width="600" height="260" fill="url(#ob-g)" />
            <circle cx="250" cy="120" r="46" fill="#cfc8c1" />
            <ellipse cx="330" cy="190" rx="120" ry="60" fill="#c7c0b9" />
            <text x="590" y="250" textAnchor="end" fontSize="13" fill="#8d8680">mother-baby-stock-photo.jpg</text>
          </svg>
          <p>
            Having a baby is supposed to be one of the happiest times in a woman&apos;s life. But for many new moms, the weeks and
            months after giving birth can bring feelings they never expected. If you are a new mom in Portland, Maine and you are
            struggling, you are not alone.
          </p>
          <p>
            At Saltbox Counseling Services we have worked with many mothers over the years. We know how hard it can be to reach
            out, especially when everyone around you expects you to be happy. Postpartum depression is more common than most people
            think.
          </p>
          <p className="ob-stat">Studies show that as many as 1 in 7 women experience postpartum depression after having a baby.</p>
          <h2 className="ob-h2">What Is It?</h2>
          <p>
            Postpartum depression is a type of depression. It is something that many women go through and it is nothing to be
            ashamed of. Hormones, lack of sleep and the big changes that come with a new baby can all play a part.
          </p>
          <p className="ob-buried">
            There is a lot of confusion about the difference between the &quot;baby blues&quot; and postpartum depression. Many new
            moms feel tearful or moody in the first couple of weeks, and this usually passes. Postpartum depression is when these
            feelings are stronger, last longer and make it hard to take care of yourself or your baby. It can happen anytime in the
            first year.
          </p>
          <h2>Signs</h2>
          <ul>
            <li>Feeling sad or hopeless</li>
            <li>Crying a lot</li>
            <li>Trouble sleeping</li>
            <li>Not feeling connected to your baby</li>
            <li>Feeling anxious or worried</li>
            <li>Losing interest in things you used to enjoy</li>
          </ul>
          <h2>Treatment</h2>
          <p>
            The good news is that postpartum depression is very treatable. Counseling can help you understand what you are going
            through and learn ways to cope. Some women also benefit from medication, which you can talk to your doctor about.
            Support groups can be helpful too.
          </p>
          <p>
            Self care is also important. Try to sleep when the baby sleeps, eat healthy meals, get outside for a walk when you can,
            and accept help from family and friends.
          </p>
          <h2>Contact Us</h2>
          <p className="ob-cta ob-local">
            If you think you may be experiencing postpartum depression, please don&apos;t wait. Call us today at (207) 555-0136 to
            schedule an appointment with one of our caring therapists in Portland. We look forward to hearing from you!
          </p>
          <p className="ob-tags">
            Tags: postpartum depression, postpartum depression Portland Maine, new moms, depression counseling, therapy Portland ME
          </p>
          <div className="ob-reply">
            <h3>Leave a Reply</h3>
            <p>Your email address will not be published. Required fields are marked *</p>
            <span className="ob-field" />
            <span className="ob-field ob-field-tall" />
            <span className="ob-submit">Post Comment</span>
          </div>
        </article>
        <aside className="ob-side" aria-label="Old sidebar">
          <div className="ob-widget">
            <span className="ob-search">Search …</span>
          </div>
          <div className="ob-widget">
            <h3>Recent Posts</h3>
            <ul>
              <li>5 Tips for Managing Holiday Stress</li>
              <li>What Is EMDR?</li>
              <li>Welcome to Our New Website!</li>
            </ul>
          </div>
          <div className="ob-widget">
            <h3>Categories</h3>
            <ul>
              <li>Anxiety (4)</li>
              <li>Depression (6)</li>
              <li>Uncategorized (12)</li>
            </ul>
          </div>
          <div className="ob-widget">
            <h3>Archives</h3>
            <ul>
              <li>June 2021</li>
              <li>March 2019</li>
              <li>December 2018</li>
            </ul>
          </div>
        </aside>
      </div>
      <footer className="ob-foot">
        <p>© 2021 Saltbox Counseling Services, LLC. All Rights Reserved. | Last updated: June 14, 2021</p>
      </footer>
    </div>
  );
}
