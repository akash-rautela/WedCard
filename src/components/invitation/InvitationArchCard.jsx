import { ArchFrame, Monogram, OrnamentDivider } from '../common'
import { CoupleNames } from './CoupleNames'
import { FamilyNames } from './FamilyNames'
import { InvitationCopy } from './InvitationCopy'

/**
 * Tall stepped Mughal cusped-arch wedding invitation tome card.
 */
export function InvitationArchCard({ sealData, coupleCopy, formalCard }) {
  return (
    <ArchFrame
      variant="tome"
      aspectClass=""
      className="max-w-[400px]"
      innerClassName="bg-[radial-gradient(ellipse_at_top,rgba(212,175,106,0.08)_0%,#0b0e19_52%,#080a12_100%)]"
    >
      <div className="flex flex-col items-center px-11 pt-28 pb-12 text-center sm:px-12 sm:pt-32">
        <Monogram
          variant="seal"
          sealMonogram={sealData.sealMonogram}
          sealTopText={sealData.sealTopText}
          sealBottomText={sealData.sealBottomText}
        />

        <FamilyNames
          invocation={formalCard.invocation}
          inviteLead={formalCard.inviteLead}
          inviteLine={formalCard.inviteLine}
        />

        <OrnamentDivider size="sm" className="my-3.5" />

        <CoupleNames
          partnerOneFull={coupleCopy.partnerOneFull}
          partnerTwoFull={coupleCopy.partnerTwoFull}
          brideRelation={formalCard.brideRelation}
          parentsBrideLineOne={formalCard.parentsBrideLineOne}
          parentsBrideLineTwo={formalCard.parentsBrideLineTwo}
          connectorWord={formalCard.connectorWord}
          groomRelation={formalCard.groomRelation}
          parentsGroomLineOne={formalCard.parentsGroomLineOne}
          parentsGroomLineTwo={formalCard.parentsGroomLineTwo}
          headingId="invitation-heading"
        />

        <InvitationCopy
          dateDisplay={formalCard.dateDisplay}
          venueLine={formalCard.venueLine}
        />
      </div>
    </ArchFrame>
  )
}
