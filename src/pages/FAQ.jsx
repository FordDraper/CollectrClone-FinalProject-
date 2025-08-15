import React from "react";

export default function FAQ() {
  return (
    <div className="container my-4">
      <h1>FAQ</h1>

      <h3 className="mt-4">What does this app do?</h3>
      <p>
        Track your sealed Pokémon packs. Add each pack with quantity, purchase
        price, current value, and purchase date. The dashboard sums your
        portfolio and shows a simple chart of <em>then</em> vs <em>now</em>.
      </p>

      <h3 className="mt-4">How is the chart calculated?</h3>
      <p>The dashboard chart shows two points:</p>
      <ul>
        <li>
          <strong>Earliest purchase date:</strong> total cost is the sum of each
          pack’s quantity multiplied by its purchase price.
        </li>
        <li>
          <strong>Today:</strong> total value is the sum of each pack’s quantity
          multiplied by its current value.
        </li>
      </ul>

      <p>
        The area under the line is filled. It turns <strong>green</strong> if
        your total value is higher than your total cost, and{" "}
        <strong>red</strong> if it’s lower.
      </p>

      <h3 className="mt-4">How is gain calculated?</h3>
      <p>
        Per pack: <code>gain = qty × (currentValue − purchasePrice)</code>.
        <br />
        Portfolio totals sum those across all packs.
      </p>

      <h3 className="mt-4">Where is my data stored?</h3>
      <p>
        In a Firebase Realtime Database. This demo uses open read/write rules
        for the class. Don’t store anything sensitive.
      </p>

      <h3 className="mt-4">How do I edit or delete a pack?</h3>
      <p>
        Use the <strong>Edit</strong> button on a card to change quantity,
        prices, or date. Use <strong>Remove</strong> to delete it (this also
        removes it from Firebase).
      </p>

      <h3 className="mt-4">How do I find a current market price?</h3>
      <p>
        Click the green “Find out what your pack is worth” button to open
        TCGplayer and search. Enter that price in the modal as the{" "}
        <em>Current Value</em>.
      </p>
    </div>
  );
}
