import SingleOrderPage from "@/containers/order/Order";
import QuotePage from "@/containers/request/Request";
import SingleSubscriptionPage from "@/containers/subscription/Subscription";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return (
    <div>
      <SingleSubscriptionPage id={id} />
    </div>
  );
};

export default page;
