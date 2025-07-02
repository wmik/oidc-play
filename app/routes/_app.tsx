import { getKindeSession } from '@kinde-oss/kinde-remix-sdk';
import { Organizations, init } from '@kinde/management-api-js';
import type { Route } from './+types/_app';
import { data, Outlet, redirect } from 'react-router';
import { AppSidebar } from '~/components/app-sidebar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '~/components/ui/breadcrumb';
import { Separator } from '~/components/ui/separator';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger
} from '~/components/ui/sidebar';
import { CommandIcon } from 'lucide-react';

export async function loader({ request }: Route.LoaderArgs) {
  let {
    headers,
    getUserProfile,
    getUserOrganizations,
    getOrganization,
    getToken
  } = await getKindeSession(request);
  let user = await getUserProfile();

  if (user === null) {
    throw redirect('/kinde-auth/login');
  }

  let { orgCode } = (await getOrganization()) ?? {};
  let { orgCodes } = await getUserOrganizations();

  init();

  let organizations = await Promise.all(
    orgCodes.map(code => Organizations.getOrganization({ code }))
  );
  let organization = organizations.find(org => org.code === orgCode);
  let token = await getToken();
  let url = new URL(
    `https://${process.env.KINDE_DOMAIN}/api/v1/account_api/portal_link`
  );

  url.searchParams.set('subnav', 'profile');
  url.searchParams.set('return_url', request.url);

  let subnavs = [
    'profile',
    'organization_details',
    'organization_payment_details',
    'organization_plan_selection',
    'payment_details',
    'plan_details',
    'plan_selection'
  ];

  let urls = await Promise.all(
    subnavs.map(async subnav => {
      let url = new URL(
        `https://${process.env.KINDE_DOMAIN}/account_api/v1/portal_link`
      );

      url.searchParams.set('subnav', subnav);
      url.searchParams.set('return_url', request.url);

      let response = await fetch(url.toString(), {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      let result = (await response.json()) as { url: string };

      return { [subnav]: result };
    })
  );

  return data({ user, organizations, organization, urls }, { headers });
}

export default function ApplicationLayout({
  loaderData
}: Route.ComponentProps) {
  let { user, organizations, urls } = loaderData;

  return (
    <SidebarProvider>
      <AppSidebar
        data={{
          teams: organizations.map(org => ({
            name: `${org.name} `,
            logo: CommandIcon,
            plan: 'Free'
          })),
          user: {
            name: `${user.given_name} ${user.family_name}`,
            avatar: user.picture || '',
            email: user.email
          },
          urls: urls.reduce((acc, curr) => ({ ...acc, ...curr }), {})
        }}
      />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    Building Your Application
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
