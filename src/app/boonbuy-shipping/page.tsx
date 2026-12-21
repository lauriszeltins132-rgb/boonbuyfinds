import VolumetricWeightCalculator from "@/components/VolumetricWeightCalculator";
import { createAuthorityHubPage } from "@/lib/create-authority-hub-page";

export const revalidate = 300;

const { generateMetadata, Page } = createAuthorityHubPage("boonbuy-shipping", <VolumetricWeightCalculator />);
export { generateMetadata };
export default Page;
