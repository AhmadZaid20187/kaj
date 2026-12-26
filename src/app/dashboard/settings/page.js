import GoogleButton from "@/components/auth/GoogleButton";
import DeleteAccount from "@/components/settings/DeleteAccount";
import NameForm from "@/components/settings/NameForm";
import PasswordForm from "@/components/settings/PasswordForm";
import Panel from "@/components/ui/Panel";
import { auth } from "@/lib/auth";
import { getGoogleError } from "@/lib/auth-errors";
import { getGoogleKeys } from "@/lib/google";
import { requireUser } from "@/lib/session";
import { getLoginMethods } from "@/lib/user";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }) {
  const { id, name, email } = await requireUser();
  const { internalAdapter } = await auth.$context;
  const { hasPassword, hasGoogle } = getLoginMethods(await internalAdapter.findAccounts(id));
  const isGoogleOn = getGoogleKeys() !== null;
  const googleError = getGoogleError((await searchParams).error); // after connecting failed

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <p className="mt-1 text-muted">Your name, password and account.</p>
      <div className="mt-6 flex max-w-xl flex-col gap-4">
        <Panel title="Profile" description={<span className="wrap-anywhere">{email}</span>}>
          <NameForm name={name} />
        </Panel>
        {hasPassword ? (
          <Panel title="Password" description="Changing it logs you out on your other devices.">
            <PasswordForm />
          </Panel>
        ) : (
          <Panel title="Password" description="You log in with Google, so you have no password." />
        )}
        {(hasGoogle || isGoogleOn) && (
          <Panel
            title="Google"
            description={
              hasGoogle
                ? "Connected. You can log in with Google."
                : "Connect the Google account that has the same email, to log in with it too."
            }
          >
            {!hasGoogle && (
              <div className="flex flex-col items-start gap-4">
                <GoogleButton
                  connect
                  callbackURL="/dashboard/settings"
                  errorCallbackURL="/dashboard/settings"
                >
                  Connect Google
                </GoogleButton>
                {googleError && (
                  <p role="alert" className="text-sm text-danger">
                    {googleError}
                  </p>
                )}
              </div>
            )}
          </Panel>
        )}
        <Panel
          title="Delete account"
          description="Deletes your account, tasks, daily tasks, plans and projects for good."
        >
          <DeleteAccount email={email} hasPassword={hasPassword} hasGoogle={isGoogleOn} />
        </Panel>
      </div>
    </>
  );
}
