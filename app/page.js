import Link from "next/link";
export default function Home({ params }) {
  return (
    <main>
      <h1 style={{ color: "white", textAlign: "center" }}>
        Time to get started!
      </h1>
      <p>
        <Link href="./meals">View Meal Details</Link>
      </p>
      <p>
        <Link href="./meals">View Meal Details</Link>
      </p>
      <p>
        <Link href="./community">View Community</Link>
      </p>
    </main>
  );
}
