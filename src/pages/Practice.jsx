import { Link, NavLink, Outlet } from "react-router-dom";

// Practice Exercises 1–4 from the Week 13 Friday Study Guide
export default function Practice() {
  return (
    <div className="page narrow">
      <p className="eyebrow">Study Guide · Week 13 Friday</p>
      <h1 className="page-title">Practice Exercises</h1>

      <section className="exercise">
        <h2>Exercise 1: Link vs a href</h2>
        <p>
          <code>&lt;Link to="/profile"&gt;</code> changes the URL inside React. Only the matching page
          component changes, the page does not reload, and React state is kept.
          A normal <code>&lt;a href&gt;</code> makes the browser load the whole page again from the
          server, so all React state is lost.
        </p>
        <p className="try">
          Try it: the menu at the top uses <code>NavLink</code>, so moving between pages is instant.
        </p>
      </section>

      <section className="exercise">
        <h2>Exercise 2: Reading two URL parameters</h2>
        <p>For the route <code>/products/:productId/reviews/:reviewId</code>:</p>
        <pre><code>{`const { productId, reviewId } = useParams();`}</code></pre>
        <p className="try">Try it (this is a real nested route in this app):</p>
        <div className="try-links">
          <NavLink to="products/42/reviews/7">Product 42, review 7</NavLink>
          <NavLink to="products/3/reviews/15">Product 3, review 15</NavLink>
        </div>
        {/* The child route renders here */}
        <Outlet />
      </section>

      <section className="exercise">
        <h2>Exercise 3: Redirect after a form</h2>
        <pre><code>{`navigate("/success", { replace: true });`}</code></pre>
        <p>
          <code>replace: true</code> swaps the current history entry instead of adding a new one, so the
          Back button skips the form.
        </p>
        <p className="try">
          Try it: send a message on the <Link to="/contact">Contact page</Link>. It goes to a thank-you page,
          and pressing Back doesn't return to the form.
        </p>
      </section>

      <section className="exercise">
        <h2>Exercise 4: What &lt;Outlet /&gt; does</h2>
        <p>
          <code>&lt;Outlet /&gt;</code> is a placeholder inside a parent (layout) route. It marks where the
          matching child route's page should appear. In this app, <code>Layout.jsx</code> has the menu,
          then <code>&lt;Outlet /&gt;</code>, then the footer, so every page shares the same menu and footer.
          This page uses one too, for the Exercise 2 example.
        </p>
      </section>
    </div>
  );
}
