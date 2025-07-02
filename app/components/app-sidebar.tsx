import * as React from "react"
import {
  AudioWaveform,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  SettingsIcon,
  DatabaseIcon,
} from "lucide-react"

import { NavMain } from "~/components/nav-main"
// import { NavProjects } from "~/components/nav-projects"
import { NavUser } from "~/components/nav-user"
import { TeamSwitcher } from "~/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "~/components/ui/sidebar"

// This is sample data.
const data = {
  user: {
    name: "Jean Doe",
    email: "jeandoe@provider.domain",
    avatar: "https://avatar.iran.liara.run/public/42",
  },
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ]
};

const navMain =  [
  {
    title: "Database",
    url: "/admin",
    icon: DatabaseIcon,
    isActive: true,
    items: [
      {
        title: "Overview",
        url: "/admin",
      },
      {
        title: "Roles",
        url: "/admin/roles",
      },
      {
        title: "Users",
        url: "/admin/users",
      },
      {
        title: "Organizations",
        url: "/admin/organizations",
      },
    ],
  },
  {
    title: "Settings",
    url: "/admin/settings",
    icon: SettingsIcon,
    items: [
      {
        title: "General",
        url: "/admin/settings/general",
      },
      {
        title: "Team",
        url: "/admin/settings/team",
      },
      {
        title: "Integrations",
        url: "/admin/settings/integrations",
      },
    ],
  },
];

const projects = [
  {
    name: "Design Engineering",
    url: "#",
    icon: Frame,
  },
  {
    name: "Sales & Marketing",
    url: "#",
    icon: PieChart,
  },
  {
    name: "Travel",
    url: "#",
    icon: Map,
  },
];

type AppSidebarProps = React.ComponentProps<typeof Sidebar> & {
  data: typeof data & {
    urls?: {
      [key: string]: { url: string }
    }
  }
}

export function AppSidebar({ data, ...props }: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navMain} />
        {/* <NavProjects projects={projects} /> */}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} urls={data.urls} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
