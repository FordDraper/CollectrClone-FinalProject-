function About() {
  return (
    <div className="container my-4">
      <h1>About Collectr Clone</h1>
      <p className="mt-3">
        Collectr Clone is a React app to track sealed Pokémon booster packs you
        own. You can add packs with quantity, purchase price,
        and a manually-entered current value. The app totals your portfolio and
        visualizes purchase vs. current values.
      </p>
      <h2 className="mt-4">Tech Stack</h2>
      <ul>
        <li>Vite + React + React Router</li>
        <li>Firebase Realtime Database (test mode)</li>
        <li>Bootstrap 5 + CSS Modules</li>
        <li>Recharts for charts</li>
      </ul>
    </div>
  );
}
export default About;
