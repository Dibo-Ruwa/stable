import GroceriesDetail from "@/containers/groceriesDetails/GroceriesDetail";

export type IpageProps = {
  params: Promise<{
    id: string;
  }>;
};


export const metadata = {
  title: "Grocery Details",
};

const page = async ({ params }: IpageProps) => {
  const { id } = await params;

  return (
    <div>
      <GroceriesDetail id={id} />
    </div>
  );
};

export default page;
