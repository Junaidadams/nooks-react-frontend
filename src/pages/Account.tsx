import { ButtonLink } from '@/components/Button'
import { Page } from '@/components/Page'
import { Switch } from '@/components/Switch'
import { useLikeSettings, useUpdateLikeSettings } from '@/features/likes/hooks'

export default function Account() {
  const settings = useLikeSettings()
  const updateSettings = useUpdateLikeSettings()

  const showMyName = settings.data ? !settings.data.isAnonymous : false

  return (
    <Page title="Your profile" narrow>
      <div className="flex flex-col gap-10">
        <section>
          <h2 className="text-xl">Likes</h2>
          <div className="mt-4 flex flex-col gap-4">
            {settings.isError && (
              <p role="alert" className="text-sm text-danger">
                We could not load your settings.
              </p>
            )}
            <Switch
              label="Show my name on likes"
              description="When this is off, your likes still count but your name is never shown."
              checked={showMyName}
              disabled={!settings.data || updateSettings.isPending}
              onChange={(show) => updateSettings.mutate(!show)}
            />
            {updateSettings.isError && (
              <p role="alert" className="text-sm text-danger">
                We could not save that change. Please try again.
              </p>
            )}
            <ButtonLink to="/account/likes" variant="secondary" className="self-start">
              View my likes
            </ButtonLink>
          </div>
        </section>
      </div>
    </Page>
  )
}
