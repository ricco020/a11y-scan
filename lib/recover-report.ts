// A Checkout session is a bearer credential: never grant access from its ID alone.
export function isPaidReport(session: any, scanId: string, price: string): boolean {
  const items = session?.line_items;
  return !!price && session?.status === "complete" && session?.payment_status === "paid" &&
    session?.mode === "payment" && session?.metadata?.projet === "a11y-scan" &&
    session?.metadata?.plan === "report" && session?.metadata?.scanId === scanId &&
    items?.has_more === false && items?.data?.length === 1 &&
    items.data[0]?.price?.id === price && items.data[0]?.quantity === 1;
}
