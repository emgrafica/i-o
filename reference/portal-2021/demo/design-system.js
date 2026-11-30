// The 2021 portal imported named components from @i-o/design-system.
// The design system (packages/design-system) exposes them on one object, so re-export them by name.
import { IoComponent } from '../../../packages/design-system/src/component/index.js';
import '../../../packages/design-system/src/index.css';

export const {
  ButtonComponent, HlxButton, IoAccordion, IoAcknowledgeDialog, IoAnnouncementsCard, IoAttachment, IoCard, IoComment,
  IoComments, IoConfirmDevice, IoContactCard, IoDateTimePicker, IoDeleteAttachment, IoDeleteCommentDialog, IoDeliveryCard,
  IoDetailLostAndStolen, IoDevice, IoDevices, IoDxcGear, IoFlagHelpful, IoFooter, IoGeneralDialog, IoInput, IoItemDevice,
  IoKBDetail, IoLoadingWithBackdrop, IoMultipleSelect, IoMydevicesDetail, IoOverlay, IoPCAddress, IoPilotMode, IoReopen,
  IoResolved, IoShortcut, IoSupportCard, IoTicketDetail, IoTicketRequest, IoTicketRequestMini, IoTimeLine, IoTopNav,
  IoUpload, IoYourSoftware,
} = IoComponent;
export default IoComponent;
