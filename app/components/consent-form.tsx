import { AppWindowIcon, CheckCircle2Icon, ShieldHalfIcon } from 'lucide-react';

import { cn } from '~/lib/utils';
import { Button } from '~/components/ui/button';

export function ConsentForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <form>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2">
            <a href="#" className="flex items-center gap-2 font-medium">
              <div className="flex size-8 items-center justify-center rounded-md">
                <AppWindowIcon className="size-12" />
              </div>
              <div className="relative">
                <CheckCircle2Icon className="absolute size-6 text-white bg-green-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
                <div
                  className="h-1 bg-gray-200 rounded-full w-40 mx-auto"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, #e5e7eb 0 3px, #0000 0 7px)'
                  }}
                />
              </div>
              <div className="flex size-8 items-center justify-center rounded-md">
                <ShieldHalfIcon className="size-12" />
              </div>
              <span className="sr-only">OIDC Play.</span>
            </a>
            <h1 className="text-xl font-bold text-center">
              An application is requesting access to your OIDC Play account.
            </h1>
            <p className="text-sm text-muted-foreground text-center">
              jeandoe@domain.provider
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="h-1 bg-gray-200 rounded-full w-20 mx-auto" />
            <p className="font-medium text-muted-foreground">
              Granting access will allow this application to:
            </p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>
                <CheckCircle2Icon className="inline size-4 text-green-500" />
                <span className="ml-1">
                  Access your <b>email address</b>
                </span>
              </li>
              <li>
                <CheckCircle2Icon className="inline size-4 text-green-500" />
                <span className="ml-1">
                  Read your <b>profile</b> information
                </span>
              </li>
            </ul>
            <p className="font-medium text-muted-foreground">
              Make sure you trust this application
            </p>
            <p className="text-sm text-muted-foreground text-balance *:[a]:underline *:[a]:underline-offset-4 *:[a]:hover:text-primary">
              Review its <a href="#">Terms of Service</a> and{' '}
              <a href="#">Privacy Policy</a> to learn more about how your data
              is handled. You can view or remove access any time in your{' '}
              <a href="#">account settings</a>.
            </p>
            <div className="h-1 bg-gray-200 rounded-full w-20 mx-auto" />
            <Button type="submit" className="w-full">
              Grant Access
            </Button>
            <Button variant="outline" type="button" className="w-full">
              Deny
            </Button>
          </div>
        </div>
      </form>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{' '}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
