import SpreadsheetTable from "@/components/SpreadsheetTable";
import { createAuthorityHubPage } from "@/lib/create-authority-hub-page";

export const revalidate = 300;

const { generateMetadata, Page } = createAuthorityHubPage("boonbuy-spreadsheet", <SpreadsheetTable />);
export { generateMetadata };
export default Page;
