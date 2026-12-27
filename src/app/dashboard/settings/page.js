import GoogleButton from "@/components/auth/GoogleButton";
import DeleteAccount from "@/components/settings/DeleteAccount";
import NameForm from "@/components/settings/NameForm";
import PasswordForm from "@/components/settings/PasswordForm";
import Panel from "@/components/ui/Panel";
import { auth } from "@/lib/auth";
import { getAuthMessage, getGoogleErrorCode } from "@/lib/auth-errors";
import { getShownEmail } from "@/lib/demo";
import { getGoogleKeys } from "@/lib/google";
import { getT } from "@/lib/language";
import { requireUser } from "@/lib/session";
import { getLoginMethods } from "@/lib/user";

export async function generateMetadata() {
  const t = await getT();
  return { title: t("Settings") };
}

export default async function SettingsPage({ searchParams }) {
  const user = await requireUser();
  const t = await getT();
  const email = getShownEmail(user, t);
  const { internalAdapter } = await auth.$context;
  const { hasPassword, hasGoogle } = getLoginMethods(await internalAdapter.findAccounts(user.id));
  const isGoogleOn = getGoogleKeys() !== null;
  const googleErrorCode = getGoogleErrorCode((await searchParams).error); // after connecting failed

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{t("Settings")}</h1>
      <p className="mt-1 text-muted">{t("Your name, password and account.")}</p>
      <div className="mt-6 flex max-w-xl flex-col gap-4">
        <Panel title={t("Profile")} description={<span className="wrap-anywhere">{email}</span>}>
          <NameForm name={user.name} />
        </Panel>
        {hasPassword ? (
          <Panel title={t("Password")} description={t("Changing it logs you out on your other devices.")}>
            <PasswordForm />
          </Panel>
        ) : (
          <Panel title={t("Password")} description={t("You log in with Google, so you have no password.")} />
        )}
        {(hasGoogle || isGoogleOn) && (
          <Panel
            title="Google"
            description={
              hasGoogle
                ? t("Connected. You can log in with Google.")
                : t("Connect the Google account that has the same email, to log in with it too.")
            }
          >
            {!hasGoogle && (
              <div className="flex flex-col items-start gap-4">
                <GoogleButton
                  connect
                  callbackURL="/dashboard/settings"
                  errorCallbackURL="/dashboard/settings"
                >
                  {t("Connect Google")}
                </GoogleButton>
                {googleErrorCode && (
                  <p role="alert" className="text-sm text-danger">
                    {getAuthMessage(googleErrorCode, t)}
                  </p>
                )}
              </div>
            )}
          </Panel>
        )}
        <Panel
          title={t("Delete account")}
          description={t("Deletes your account, tasks, daily tasks, plans, time entries and projects for good.")}
        >
          <DeleteAccount email={email} hasPassword={hasPassword} hasGoogle={isGoogleOn} />
        </Panel>
      </div>
    </>
  );
}
