import type { Route } from './+types/_app.admin';
import { ChartAreaInteractive } from '~/components/chart-area-interactive';
import { DataTable } from '~/components/data-table';
import { SectionCards } from '~/components/section-cards';
import chapters from '~/data';

export function meta() {
  return [
    { title: 'Admin - OIDC Playground' },
    {
      name: 'description',
      content: 'Admin page of OIDC Playground - OpenID Connect Playground'
    }
  ];
}

export function loader() {
  return { data: { chapters } };
}

export default function DashboardPage({ loaderData }: Route.ComponentProps) {
  let {
    data: { chapters }
  } = loaderData;

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards />
          <div className="px-4 lg:px-6">
            <ChartAreaInteractive />
          </div>
          <DataTable data={chapters} />
        </div>
      </div>
    </div>
  );
}
