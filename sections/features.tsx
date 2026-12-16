import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Genuine Parts",
    description: "We source authentic, warranty-backed products you can rely on.",
  },
  {
    title: "Expert Installation",
    description: "Precision-driven fitting by trained automotive specialists.",
  },
  {
    title: "Customer Guidance",
    description: "Professional advice to help you choose the right upgrades.",
  },
];

export function Features() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 font-heading text-3xl tracking-tight text-warm-white">
          Why Choose Us
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>{feature.description}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
