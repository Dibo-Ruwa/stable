import SingleOrderPage from "@/containers/order/Order";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  return (
    <div>
      <SingleOrderPage id={id} />
    </div>
  );
};

export default page;
