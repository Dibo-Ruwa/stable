import SingleOrderPage from "@/containers/order/Order";
import QuotePage from "@/containers/request/Request";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return (
    <div>
      <QuotePage id={id} />
    </div>
  );
};

export default page;


