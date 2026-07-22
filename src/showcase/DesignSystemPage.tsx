import { ShowcaseLayout } from './ShowcaseLayout'
import { TokensSection } from './sections/TokensSection'
import { ButtonsSection } from './sections/ButtonsSection'
import { FormsSection } from './sections/FormsSection'
import { SelectionSection } from './sections/SelectionSection'
import { TabsSection } from './sections/TabsSection'
import { CardsSection } from './sections/CardsSection'
import { DialogSection } from './sections/DialogSection'
import { BadgeAvatarSection } from './sections/BadgeAvatarSection'
import { NavItemSection } from './sections/NavItemSection'
import { DataListSection } from './sections/DataListSection'

export function DesignSystemPage() {
  return (
    <ShowcaseLayout>
      <TokensSection />
      <ButtonsSection />
      <FormsSection />
      <SelectionSection />
      <TabsSection />
      <CardsSection />
      <DialogSection />
      <BadgeAvatarSection />
      <NavItemSection />
      <DataListSection />
    </ShowcaseLayout>
  )
}
