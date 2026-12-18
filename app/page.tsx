import HomePage from '@/components/HomePage';
import { getGitHubStats } from '@/lib/github';

/* Server wrapper for the (client) home page. It exists only to read the GitHub
   stats on the server: the page is static, regenerated at most every 6 hours
   (ISR), so visitors never call GitHub and the numbers stay current on their own.
   Keep in step with REVALIDATE_SECONDS in lib/github.ts. */
export const revalidate = 21600;

export default async function Page() {
  const github = await getGitHubStats();
  return <HomePage github={github} />;
}
