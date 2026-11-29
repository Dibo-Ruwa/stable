import VerifyMail from "@/containers/verifyMail/VerifyMail";

interface PageProps {
  params: Promise<{
    token: string;
  }>;
}

async function Page({ params }: PageProps) {
  const { token } = await params;
  
  return (
    <div>
      <VerifyMail token={token} />
    </div>
  );
}

export default Page;
