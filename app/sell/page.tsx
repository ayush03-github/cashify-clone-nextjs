import ConditionWizard from "@/components/ConditionWizard";

export default function SellPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Sell Your Phone</h1>
      <p className="text-gray-700">Get an instant quote based on your phone’s condition. We’ll verify IMEI and device state at pickup.</p>
      <ConditionWizard />
    </section>
  );
}
