import Card from "./components/Card";
import Section from "./components/Section";
import ProductList from "./components/ProductList";

export default function App() {
  return (
    <>
      <Card title="Welcome">
        <p>This is the first card.</p>
      </Card>

      <Card title="Info">
        <p>This is the second card.</p>
      </Card>

      <hr />

      <Section title="Products">
        <ProductList />
      </Section>
    </>
  );
}
