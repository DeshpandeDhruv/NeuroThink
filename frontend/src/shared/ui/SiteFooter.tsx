import { contactDetails } from '@/shared/config/contactDetails'

const footerCellClassName = 'flex min-h-11 items-center justify-center gap-3'

export function SiteFooter() {
  return (
    <footer>
      <address className="mx-auto grid max-w-6xl items-center px-4 py-2 text-sm not-italic sm:grid-cols-3 sm:px-6">
        <p className={`${footerCellClassName} font-semibold sm:justify-start`}>Contact us</p>
        <p className={footerCellClassName}>
          <span className="text-ink-muted">Email</span>
          <a
            href={`mailto:${contactDetails.email}`}
            className="flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            {contactDetails.email}
          </a>
        </p>
        <p className={`${footerCellClassName} sm:justify-end`}>
          <span className="text-ink-muted">Phone</span>
          {contactDetails.phoneNumber}
        </p>
      </address>
    </footer>
  )
}
